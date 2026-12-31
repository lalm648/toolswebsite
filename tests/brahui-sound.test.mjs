import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import vm from "node:vm";

import { buildTranslatorData, loadBrahuiEngine } from "../src/lib/data/brahui-translator-data.ts";
import { parseUrduMeanings } from "../src/lib/data/brahui-urdu.ts";
import { pitchOf, steady } from "../src/lib/server/brahui-steady.ts";
import { breaths, cleanEnd, oneSound, lengths, speakBrahui, spelled, unhurried } from "../src/lib/server/brahui-voice.ts";
import { asSaid, soundKey, typedInLetters, voiceAddress, voiceLetters } from "../src/lib/tools/brahui-sound.ts";

const app = path.join(path.resolve(import.meta.dirname, ".."), "public/brahui");
const html = readFileSync(path.join(app, "index.html"), "utf8");
const detail = JSON.parse(readFileSync(path.join(app, readdirSync(app).find((name) => /^lexdetail\./.test(name))), "utf8"));
const engine = loadBrahuiEngine(html);
const data = buildTranslatorData(html, detail, parseUrduMeanings());

test("a sentence has one name, however the book marks it", () => {
  assert.equal(asSaid("asi.eloŕ-á xan kaşş-ár."), "asi eloŕá xan kaşşár");
  assert.equal(asSaid("ant pá-v =ne?"), "ant páv ne");
  for (const text of ["dír", "asi eloŕá xan kaşşár"]) assert.equal(soundKey(text), engine.audioKey(text));
});

test("the dictionary app looks a sentence up under the same name", () => {
  const source = html.slice(html.indexOf("function saidAs(s){"), html.indexOf("function playClip("));
  const box = vm.createContext({ audioKey: engine.audioKey, canon: engine.canon, AUDIOSET: new Set(engine.AUDIOKEYS) });
  vm.runInContext(source, box);
  const listed = new Set(engine.AUDIOKEYS);
  for (const [text] of Object.values(detail).flatMap((item) => item.ex ?? []).slice(0, 400)) {
    const key = soundKey(asSaid(text));
    if (listed.has(key)) assert.equal(box.clipKey(text), key, text);
  }
});

test("phrases and whole sentences have their sound, but for the few listed as silent", () => {
  const silent = new Set(data.silent);
  const texts = [...data.phrases.map(([, latin]) => latin), ...data.sayings.flatMap(([, , , brahui]) => brahui.map(([latin]) => latin))];
  const missing = texts.filter((text) => !silent.has(soundKey(asSaid(text))) && !existsSync(path.join(app, "audio", `${soundKey(asSaid(text))}.m4a`)));
  assert.deepEqual(missing, []);
  assert.ok(silent.size < texts.length / 10, `${silent.size} of ${texts.length} are silent`);
});

test("our letters are written as the voice reads them, or not at all", () => {
  assert.equal(voiceLetters("í piŕíá daro hináŧ."), "ī piṛīā daro hināṭ");
  assert.equal(voiceLetters("Ant xan-ás?"), "ant khanās");
  // The owner: "not hattar, its khat tar, kaaf is very visible". "kh" would be said as x.
  assert.equal(voiceLetters("kʰaŧŧár gʰorí bʰallun"), "kaṭṭār gorī bhallun");
  // خوا is one sound: "khuā" was heard as "qwá".
  assert.equal(voiceLetters("xuája xurma"), "khwāja khurma");
  assert.equal(voiceLetters("kane xuaş e"), "kane khwash e");
  // Words from the owner's tick list are said as heard there, with their endings but not inside another word.
  assert.equal(voiceLetters("pʰur kʰuriyáná pʰursilá jʰaŧ."), "purr kurriyānā pursilā jhaṭṭ");
  for (const text of ["", "5 meļ", "نن مشا", "...", "a<b"]) assert.equal(voiceLetters(text), "", text);
  const cannot = [...data.phrases.map(([, latin]) => latin), ...data.entries.map(([latin]) => latin)].filter((text) => !voiceLetters(text));
  assert.deepEqual(cannot, []);
});

test("a question stays a question in the address", () => {
  assert.equal(voiceAddress("Ní antae bataves?"), `/api/brahui-voice?v=12&text=${encodeURIComponent("ní antae bataves?")}`);
  assert.equal(voiceAddress("dá kasar."), "/api/brahui-voice?v=12&text=d%C3%A1%20kasar");
});

test("Brahui typed without marks or in script is said as the dictionary writes it", () => {
  const picks = [{ latin: "ní", script: "نِی" }, { latin: "dír", script: "دِیر" }];
  assert.equal(typedInLetters([{ source: "ni" }, { source: "دیر", stop: "?" }], picks), "ní dír?");
  assert.equal(typedInLetters([{ source: "دیرے" }], [picks[1]]), "");
});

test("the voice speaks a new sentence", async () => {
  assert.deepEqual(breaths("ī bassuṭ. nī antae bataves?"), ["ī bassuṭ.", "nī antae bataves?"]);
  assert.ok(breaths("dā kasar ".repeat(40)).every((part) => part.length <= 140));
  const sound = await speakBrahui(voiceLetters("í piŕíá daro hináŧ"));
  assert.equal(sound[0], 0xff, "an MP3 frame");
  // 48 kbit/s: between one and four seconds.
  assert.ok(sound.length > 6000 && sound.length < 24000, String(sound.length));
});

test("long vowels and doubled consonants are held, and nothing else is", () => {
  const held = (text) => {
    const said = spelled(text);
    const { stretch, least } = lengths(said);
    return { said: said.join(""), least: said.map((letter, at) => [letter, least[at * 2 + 1]]).filter(([, beats]) => beats).map(([letter]) => letter).join(""), quick: stretch[1] < 1 };
  };
  assert.deepEqual(held("massur kallār nan ka hinā"), { said: " massur kallār nan ka hinā .", least: "slāā", quick: true });
  assert.equal(held("ae ki de e").said, " 'ae ki de 'e .");
});

test("a double is not two sounds: guđ-đíko closes once and opens once, and purr is one long r", () => {
  const one = (word) => {
    const { letters, held } = oneSound(spelled(voiceLetters(word)));
    const { least } = lengths(letters, held);
    return [letters.join("").replace(/[ .]/g, ""), held.map((at) => [letters[at], least[at * 2] > least[at * 2 + 1] ? "closed" : "held"].join(" ")).join()];
  };
  assert.deepEqual(one("guđđíko"), ["guḍīko", "ḍ closed"]);
  assert.deepEqual(one("macci"), ["machī", "c closed"]);
  assert.deepEqual(one("laŧ"), ["laṭ", "ṭ closed"]);
  assert.deepEqual(one("pʰur"), ["pur", "r held"]);
  assert.deepEqual(one("başş"), ["bash", "s held"]);
  // Inside a word the soft ones are still two (mas-sur), and so is gg.
  for (const word of ["massur", "hullí", "laggińg"]) assert.equal(one(word)[1], "", word);
});

test("a last consonant has no vowel after it: dass, not dassa", () => {
  const sound = new Float32Array(16000).fill(0.5);
  // Every place is 100 samples.
  const ends = Array.from({ length: 20 }, (_, at) => (at + 1) * 100);
  const quietFrom = (said) => cleanEnd(sound, [...said], ends).findIndex((value) => value === 0);
  assert.ok(quietFrom(" ḍas .") > 0 && quietFrom(" ḍas .") < 1100, String(quietFrom(" ḍas .")));
  // A stop keeps its puff, and a word that ends in a vowel is left alone.
  assert.ok(quietFrom(" kap .") > quietFrom(" ḍas ."));
  assert.equal(quietFrom(" urā ."), -1);
});

test("how the owner says a word: o-raa, a-rhey, and ae with its hamza after a pause", () => {
  assert.equal(voiceLetters("uráŧí"), "orāṭī");
  assert.equal(voiceLetters("eŕe"), "eṛhe");
  assert.equal(voiceLetters("haerán"), "hayrān");
  assert.equal(voiceLetters("áhválakárí"), "āhwāl kārī");
  assert.equal(spelled("ae ki tenā").join(""), " 'ae ki tenā .");
  assert.equal(spelled("dā ae").join(""), " dā ae .");
});

test("a trembling voice that climbs is made steady and settles", () => {
  const rate = 16000;
  let turn = 0;
  // Half a second at 200 Hz that trembles six times a second and climbs to 270 Hz.
  const sound = Float32Array.from({ length: rate * 0.8 }, (_, at) => {
    const now = at / rate;
    turn += (200 + 8 * Math.sin(2 * Math.PI * 9 * now) + 70 * Math.max(0, now - 0.4) / 0.4) / rate;
    return 0.3 * [1, 2, 3, 4].reduce((sum, n) => sum + Math.sin(2 * Math.PI * n * turn) / n, 0) * Math.min(1, now * 20, (0.8 - now) * 20);
  });
  const calm = steady(sound, rate, { keep: 0.65, settle: 1.5, move: 0 });
  assert.equal(calm.length, sound.length);
  assert.ok(calm.every(Number.isFinite));
  const heard = (voice) => [...pitchOf(voice, rate)].filter(Boolean);
  const [before, after] = [heard(sound), heard(calm)];
  assert.ok(before.at(-1) > 245, String(before.at(-1)));
  assert.ok(after.at(-1) < 215, String(after.at(-1)));
  const tremble = (track) => Math.max(...track.slice(10, 60)) - Math.min(...track.slice(10, 60));
  assert.ok(tremble(after) < tremble(before) / 2, `${tremble(before)} to ${tremble(after)}`);
});

test("silence is left alone", () => {
  assert.deepEqual(steady(new Float32Array(4000), 16000, { keep: 0.65, settle: 1.5, move: 0 }), new Float32Array(4000));
});

test("a g straight before another consonant opens for a moment, or the voice drops it", () => {
  for (const [word, said] of [["agŕí", " āgăṛī ."], ["jagŕa", " jagăṛa ."], ["laģor", " laghor ."], ["agar", " agar ."], ["búńgŕí", " būngṛī ."]]) {
    assert.equal(spelled(voiceLetters(word)).join(""), said);
  }
});

test("a short word by itself is not hurried, and its short vowel stays short", () => {
  const said = spelled(voiceLetters("tak"));
  const beats = new Array(said.length * 2 + 1).fill(2);
  const slower = unhurried(said, beats);
  const at = said.indexOf("t");
  assert.ok(slower[at * 2 + 1] > 2, "its consonants take longer");
  const vowel = said.indexOf("a") * 2 + 1;
  assert.ok(slower[vowel] <= slower[at * 2 + 1], "its vowel does not become a long one");
  assert.equal(unhurried(said, new Array(said.length * 2 + 1).fill(9)), undefined, "a word that is long enough is left alone");
  assert.equal(unhurried(spelled(voiceLetters("tak tak")), beats), undefined, "a sentence keeps its speed");
});
