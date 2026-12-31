/* The translator. The rules are the website's own (src/lib/tools/brahui-translate.ts); this is only how it looks on a phone. */
import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { Keyboard, Pressable, ScrollView, Share, TextInput, View, type ScrollViewInstance, type TextInputInstance } from "react-native";
import { router } from "expo-router";
import { easyLetters, easyNote } from "@site/tools/brahui-easy.ts";
import { sharedLink } from "@site/tools/brahui-kept.ts";
import { sentenceLines } from "@site/tools/brahui-sentences.ts";
import { asSaid, typedInLetters } from "@site/tools/brahui-sound.ts";
import { isArabicScript, type Direction, type Match } from "@site/tools/brahui-translate.ts";
import { onAsked } from "@/lib/asked";
import { clearRecent, keepTranslation, useMine, type Kept } from "@/lib/kept";
import { soundOf, useSoundState, type Sound } from "@/lib/sound";
import { more, rowOf, SITE, spoken, translate, words } from "@/lib/words";
import { Icon } from "@/ui/Icon";
import { Card, Chip, CopyButton, Heading, IconButton, Listen, NO_SOUND, Script, StarButton, T, Top } from "@/ui/parts";
import { openWord, PhraseRow, WordRow } from "@/ui/Rows";
import { TranslationRow } from "@/ui/TranslationRow";
import { font, space, useColors, WIDE } from "@/ui/theme";

const LANGUAGES: Array<{ id: Direction; name: string; hint: string; examples: string[] }> = [
  { id: "en", name: "English", hint: "Type in English", examples: ["where is your house", "I was not ill"] },
  { id: "ur", name: "اردو", hint: "اردو میں لکھیں", examples: ["آپ کا نام کیا ہے", "میں گھر جا رہا ہوں"] },
  { id: "brh", name: "Brahui", hint: "Type in Brahui", examples: ["kanaa eelum", "naa pin ant e"] },
];
const LETTERS = [..."ڷٹڈڑغخگچپژںےáíúŧđŕģļşźń"];
const LIMIT = 400;

/** A word of the day: one in common use, a different one each day, the same for everybody. */
function wordOfTheDay() {
  const good = words().rows.filter((row) => row[5] >= 8 && row[6] && row[4] && !row[7].startsWith("#"));
  return good.length ? good[(Math.floor(Date.now() / 86_400_000) * 37) % good.length] : undefined;
}

export default function Translate() {
  const colors = useColors();
  const { translations } = useMine();
  const [from, setFrom] = useState<Direction>("en");
  const [text, setText] = useState("");
  const [ready, setReady] = useState(false);
  const [letters, setLetters] = useState(false);
  const [chosen, setChosen] = useState<Record<number, number>>({});
  const [opened, setOpened] = useState<number | null>(null);
  const [today] = useState(wordOfTheDay);
  const field = useRef<TextInputInstance>(null);
  const page = useRef<ScrollViewInstance>(null);
  const cursor = useRef({ start: 0, end: 0 });
  const language = LANGUAGES.find((item) => item.id === from)!;

  // The screen is drawn first. The translator is made a moment later, before most people have typed a word.
  useEffect(() => { let wait = setTimeout(() => { more(); wait = setTimeout(() => { translate(); setReady(true); }, 30); }, 250); return () => clearTimeout(wait); }, []);

  const show = (value: string, direction: Direction) => { setText(value.slice(0, LIMIT)); setFrom(direction); setChosen({}); setOpened(null); page.current?.scrollTo({ y: 0, animated: true }); };
  useEffect(() => onAsked((asked) => show(asked.text, asked.from)), []);
  const type = (value: string) => {
    setText(value); setChosen({}); setOpened(null);
    // Urdu typed into the English box can only be Urdu, and the reverse. Brahui has both scripts.
    if (from === "en" && isArabicScript(value)) setFrom("ur");
    if (from === "ur" && /[a-z]/i.test(value) && !isArabicScript(value)) setFrom("en");
  };
  const insert = (letter: string) => {
    const { start, end } = cursor.current;
    const next = text.slice(0, start) + letter + text.slice(end);
    if (next.length > LIMIT) return;
    cursor.current = { start: start + letter.length, end: start + letter.length };
    type(next);
  };

  // Typing stays smooth while a long sentence is worked out.
  const settled = useDeferredValue(text);
  const result = useMemo(() => (ready && settled.trim() ? translate()(settled, from) : null), [ready, settled, from]);
  const picks = result?.words.map((word, at) => word.matches[chosen[at] ?? 0]) ?? [];
  const found = picks.filter((pick): pick is Match => Boolean(pick));
  const toBrahui = (result?.read ?? from) !== "brh";
  const several = (result?.words.length ?? 0) > 1;
  const lines = result ? sentenceLines(result, picks, toBrahui) : [];
  const whole = lines.length > 0 && lines.every((line) => line.latin);
  const now: Kept | null = whole ? { text: settled.trim(), from, latin: lines.map((line) => line.latin).join(" "), script: lines.map((line) => line.script).join(" ").trim(), star: false } : null;
  const starred = translations.some((item) => item.star && item.text === now?.text && item.from === now?.from);

  // Recent: what stood still for two seconds, so half-typed words are not kept.
  const keep = now && now.text === text.trim() ? JSON.stringify(now) : "";
  useEffect(() => { if (!keep) return; const wait = setTimeout(() => keepTranslation(JSON.parse(keep)), 2000); return () => clearTimeout(wait); }, [keep]);

  const turned = lines.length && lines.every((line) => line.script && (toBrahui || !line.byWord || !several)) ? lines.map((line) => line.script).join(" ") : "";
  const swap = () => show(turned, toBrahui ? "brh" : turned ? "ur" : "en");

  let sound: Sound | null = null;
  if (now) {
    if (!several && found[0]?.audio) sound = { clip: found[0].audio };
    else {
      const said = !toBrahui ? typedInLetters(result!.words, picks) : spoken().has(asSaid(now.latin)) ? now.latin : lines.map((line) => line.latin).join(" ");
      sound = said ? soundOf(said) : null;
    }
  }
  const listening = useSoundState("answer");
  const share = () => {
    if (!now) return;
    const answer = toBrahui ? `${easyLetters(now.latin)}\n${now.script}` : `${now.latin}\n${now.script}`;
    Share.share({ message: `${now.text}\n${answer}\n\n${sharedLink(`${SITE}/tools/dictionary/brahui-translator`, now)}` }).catch(() => {});
  };
  const rule = several && toBrahui && found.some((pick) => pick.verb === "rule" || pick.verb === "dictionary");
  const word = opened === null ? undefined : result?.words[opened];

  return (
    <View style={{ flex: 1, backgroundColor: colors.page }}>
      <Top title="Brahui" right={<IconButton name="settings" label="Settings" color={colors.onBrand} onPress={() => router.push("/settings")} />}>
        <View style={{ flexDirection: "row", alignItems: "center", paddingLeft: space, paddingRight: 4, paddingBottom: 12, gap: 4 }}>
          <View accessibilityLabel="Translate from" style={{ flex: 1, flexDirection: "row", backgroundColor: "#00000033", borderRadius: 16, padding: 4 }}>
            {LANGUAGES.map((item) => {
              const on = item.id === from;
              return (
                <Pressable key={item.id} accessibilityRole="button" accessibilityState={{ selected: on }} accessibilityLabel={`From ${item.id === "ur" ? "Urdu" : item.name}`} onPress={() => { if (!on) show("", item.id); }}
                  style={{ flex: 1, minHeight: 44, borderRadius: 12, alignItems: "center", justifyContent: "center", backgroundColor: on ? "#FFFFFF" : "transparent" }}>
                  {item.id === "ur" ? <Script size={17} bold={on} style={{ lineHeight: 30, textAlign: "center" }} color={on ? "#8E1B34" : colors.onBrand}>{item.name}</Script> : <T weight="semi" color={on ? "#8E1B34" : colors.onBrand}>{item.name}</T>}
                </Pressable>
              );
            })}
          </View>
          <IconButton name="swap" label="Swap languages" color={colors.onBrand} onPress={swap} />
        </View>
      </Top>

      <ScrollView ref={page} keyboardShouldPersistTaps="handled" contentContainerStyle={{ padding: 12, paddingBottom: 32, gap: 12, width: "100%", maxWidth: WIDE, alignSelf: "center" }}>
        <Card style={{ padding: 0, overflow: "hidden" }}>
          <TextInput
            ref={field} value={text} onChangeText={type} multiline maxLength={LIMIT} accessibilityLabel={`${from === "ur" ? "Urdu" : language.name} text`}
            onSelectionChange={({ nativeEvent }) => { cursor.current = nativeEvent.selection; }}
            placeholder={language.hint} placeholderTextColor={colors.soft} autoCapitalize="none" autoCorrect={false} spellCheck={false} selectionColor={colors.accent}
            maxFontSizeMultiplier={1.3}
            style={[{ minHeight: 104, paddingHorizontal: 18, paddingTop: 16, paddingBottom: 4, color: colors.ink, textAlignVertical: "top" },
              isArabicScript(text) || (!text && from === "ur") ? { fontFamily: font.script, fontSize: 24, lineHeight: 44, textAlign: "right", writingDirection: "rtl" } : { fontFamily: font.text, fontSize: 24, lineHeight: 33, textAlign: "left" }]}
          />
          {letters ? (
            <ScrollView horizontal keyboardShouldPersistTaps="always" showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6, paddingHorizontal: 14, paddingBottom: 8 }}>
              {LETTERS.map((letter) => <Chip key={letter} onPress={() => insert(letter)} label={`Letter ${letter}`}>{letter}</Chip>)}
            </ScrollView>
          ) : null}
          <View style={{ flexDirection: "row", alignItems: "center", paddingHorizontal: 6, paddingBottom: 4 }}>
            <IconButton name="keys" label="Brahui letters" selected={letters} color={letters ? colors.accent : undefined} onPress={() => setLetters(!letters)} />
            <View style={{ flex: 1 }} />
            {text.length > LIMIT - 60 ? <T size={13} color={colors.soft}>{`${text.length} of ${LIMIT}`}</T> : null}
            {text ? <IconButton name="close" label="Clear the text" onPress={() => { show("", from); field.current?.focus(); }} /> : null}
          </View>

          {settled.trim() ? (
            <View accessibilityLiveRegion="polite" style={{ borderTopWidth: 1, borderTopColor: colors.line, paddingTop: 14, paddingHorizontal: 18, paddingBottom: 6, gap: 8, backgroundColor: colors.card }}>
              <T size={13} weight="semi" color={colors.accent}>{toBrahui ? "Brahui" : "Urdu and English"}</T>
              {result?.read ? <T size={14} color={colors.soft}>This is Brahui, so here it is in Urdu and English.</T> : null}
              {!result ? <T color={colors.soft}>Opening the words…</T> : !found.length ? <T>No match yet. Try a simpler word.</T> : lines.map((line, at) => line.latin ? (
                <View key={at} style={{ gap: 2 }}>
                  <T selectable weight="bold" size={26}>{toBrahui ? easyLetters(line.latin) : line.latin}</T>
                  {line.script ? <Script selectable size={26}>{line.script}</Script> : null}
                  {!toBrahui && line.byWord && several ? <T size={14} color={colors.soft}>Word by word, not a whole sentence yet.</T> : null}
                  {line.other ? (
                    <View style={{ marginTop: 6, padding: 12, borderRadius: 14, backgroundColor: colors.sunk }}>
                      <T size={13} color={colors.soft}>{easyNote(line.other.note)}</T>
                      <T weight="semi" size={18}>{easyLetters(line.other.latin)}{line.mark}</T>
                      <Script size={18}>{line.other.script}</Script>
                    </View>
                  ) : null}
                </View>
              ) : <T key={at}>{`${lines.length > 1 ? `Sentence ${at + 1}: n` : "N"}o whole translation, because only ${line.known} of ${line.words} words are known.`}</T>)}
              {result?.missing.length ? <T size={14} color={colors.soft}>Not in the dictionary: <T size={14} weight="semi">{result.missing.join(", ")}</T></T> : null}
              {rule ? <T size={13} color={colors.soft}>Some verb forms here are made by rule. Ask a speaker before you rely on it.</T> : null}
              {listening === "failed" ? <T size={14}>{NO_SOUND}</T> : null}
              {now ? (
                <View style={{ flexDirection: "row", alignItems: "center", marginTop: 4, marginRight: -12 }}>
                  <Listen id="answer" sound={sound} word="the translation" big="Listen" />
                  <View style={{ flex: 1 }} />
                  <CopyButton text={toBrahui ? `${now.script}\n${easyLetters(now.latin)}` : `${now.script}\n${now.latin}`} />
                  <StarButton on={starred} what="this translation" onPress={() => keepTranslation(now, true)} />
                  <IconButton name="share" label="Share" onPress={share} />
                </View>
              ) : null}
            </View>
          ) : (
            <ScrollView horizontal keyboardShouldPersistTaps="handled" showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8, paddingHorizontal: 14, paddingBottom: 14 }}>
              {language.examples.map((example) => <Chip key={example} onPress={() => show(example, from)}>{from === "ur" ? <Script size={16} style={{ lineHeight: 28 }}>{example}</Script> : example}</Chip>)}
            </ScrollView>
          )}
        </Card>

        {result && found.length && settled.trim() ? (
          several ? (
            <Card style={{ paddingTop: 4 }}>
              <Heading>Word by word</Heading>
              <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
                {result.words.map((item, at) => picks[at] ? (
                  <Chip key={at} on={opened === at} label={`${item.source}: ${easyLetters(picks[at]!.latin)}`} onPress={() => { Keyboard.dismiss(); setOpened(opened === at ? null : at); }}>
                    <T size={13} color={opened === at ? colors.softOnBrand : colors.soft}>{toBrahui ? item.source : picks[at]!.english.split(/[;,]/)[0]}</T>
                    <T weight="semi" color={opened === at ? colors.onBrand : colors.ink}>{easyLetters(picks[at]!.latin)}</T>
                  </Chip>
                ) : null)}
              </View>
              {word && picks[opened!] ? (
                <View style={{ marginTop: 12, borderTopWidth: 1, borderTopColor: colors.line }}>
                  {word.matches.slice(0, 5).map((match, choice) => (
                    <Meaning key={`${match.id}-${match.latin}-${choice}`} match={match} id={`meaning-${opened}-${choice}`} last={choice === Math.min(word.matches.length, 5) - 1}
                      on={choice === (chosen[opened!] ?? 0)} use={word.matches.length > 1 ? () => setChosen((before) => ({ ...before, [opened!]: choice })) : undefined} />
                  ))}
                </View>
              ) : <T size={14} color={colors.soft} style={{ marginTop: 10 }}>Press a word to hear it, or to choose another meaning.</T>}
            </Card>
          ) : (
            <Card style={{ paddingTop: 4 }}>
              <Heading>Meanings</Heading>
              {result.words[0].matches.slice(0, 6).map((match, at, all) => <Meaning key={`${match.id}-${match.latin}-${at}`} match={match} id={`meaning-${at}`} last={at === all.length - 1} />)}
            </Card>
          )
        ) : null}

        {result?.phrases.length && found.length && settled.trim() ? (
          <Card style={{ paddingTop: 4, paddingHorizontal: 0, paddingBottom: 4 }}>
            <View style={{ paddingHorizontal: space }}><Heading>From Brahui stories</Heading></View>
            {result.phrases.slice(0, 3).map(([english, latin, script], at, all) => {
              const heard = soundOf(latin);
              return <PhraseRow key={latin} id={`story-${at}`} last={at === all.length - 1} phrase={[latin, script, english, "", heard && "clip" in heard ? heard.clip : ""]} />;
            })}
          </Card>
        ) : null}

        {!settled.trim() ? (
          <>
            {today ? (
              <View>
                <Heading>Word of the day</Heading>
                <View style={{ borderRadius: 20, overflow: "hidden" }}><WordRow row={today} last /></View>
              </View>
            ) : null}
            <View>
              <Heading>Everyday phrases</Heading>
              <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
                {words().topics.map((topic) => <Chip key={topic.id} onPress={() => router.push({ pathname: "/topic", params: { id: topic.id } })}>{topic.title}</Chip>)}
              </View>
            </View>
            <Recent open={(item) => show(item.text, item.from)} />
          </>
        ) : null}
      </ScrollView>
    </View>
  );
}

function Meaning({ match, id, last, on, use }: { match: Match; id: string; last: boolean; on?: boolean; use?: () => void }) {
  const colors = useColors();
  const row = rowOf(match.latin, match.script);
  const sound = match.audio ? { clip: match.audio } : null;
  return (
    <View style={{ flexDirection: "row", alignItems: "center", borderBottomWidth: last ? 0 : 1, borderBottomColor: colors.line, marginLeft: -10 }}>
      <Listen id={id} sound={sound} word={easyLetters(match.latin)} />
      <Pressable disabled={!row} accessibilityRole={row ? "button" : undefined} onPress={() => { if (row) openWord(row[7]); }} style={{ flex: 1, paddingVertical: 10, paddingLeft: 6 }}>
        <View style={{ flexDirection: "row", gap: 10, alignItems: "center" }}>
          <T weight="semi" size={17} style={{ flexShrink: 1, flexGrow: 1 }}>{easyLetters(match.latin)}</T>
          <Script size={18}>{match.script}</Script>
        </View>
        <T size={15} color={colors.soft}>{match.english}</T>
        {match.urdu ? <Script size={14} color={colors.soft} style={{ textAlign: "left" }}>{match.urdu}</Script> : null}
        {match.note ? <T size={13} color={colors.soft}>{easyNote(match.note)}</T> : null}
      </Pressable>
      {use ? <View style={{ paddingLeft: 10 }}>{on ? <Icon name="done" color={colors.accent} /> : <Chip onPress={use} label={`Use ${easyLetters(match.latin)}`}>Use</Chip>}</View> : row ? <Icon name="next" size={18} color={colors.soft} /> : null}
    </View>
  );
}

function Recent({ open }: { open: (item: Kept) => void }) {
  const colors = useColors();
  const recent = useMine().translations.filter((item) => !item.star).slice(0, 6);
  if (!recent.length) return null;
  return (
    <View>
      <Heading right={<Pressable accessibilityRole="button" onPress={clearRecent} style={{ minHeight: 48, justifyContent: "center", paddingHorizontal: 8 }}><T weight="semi" size={15} color={colors.accent}>Clear</T></Pressable>}>Recent</Heading>
      <Card style={{ padding: 0, overflow: "hidden" }}>
        {recent.map((item, at) => <TranslationRow key={item.from + item.text} item={item} open={() => open(item)} last={at === recent.length - 1} />)}
      </Card>
    </View>
  );
}
