/*
  Puts the words and the sounds of the phrases inside the app, from the website's own files in this repository.
  Run before every start and build (npm run data). Nothing it writes is kept in git.
*/
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import path from "node:path";
import { buildAppData } from "../../src/lib/data/brahui-app-data.ts";

const root = path.resolve(import.meta.dirname, "../..");
const site = path.join(root, "public/brahui");
const out = path.join(root, "brahui-app/data");
const read = (file) => readFileSync(file, "utf8");
const { words, more } = buildAppData(
  read(path.join(site, "index.html")),
  JSON.parse(read(path.join(site, readdirSync(site).find((name) => /^lexdetail\..*\.json$/.test(name))))),
  JSON.parse(read(path.join(root, "brahui-studio/data/decisions.json"))),
);

rmSync(out, { recursive: true, force: true });
mkdirSync(path.join(out, "clips"), { recursive: true });
const text = { words: JSON.stringify(words), more: JSON.stringify(more) };
const made = createHash("sha256").update(text.words).update(text.more).digest("hex").slice(0, 12);
// One string each, because the phone reads JSON text faster than the same thing written as code.
for (const [name, json] of Object.entries(text)) writeFileSync(path.join(out, `${name}.js`), `module.exports = ${JSON.stringify(json)};\n`);
writeFileSync(path.join(out, "made.js"), `module.exports = ${JSON.stringify(made)};\n`);

const keys = [...new Set([...words.topics, ...words.first].flatMap(({ rows }) => rows.map((row) => row[4])))].filter((key) => key && existsSync(path.join(site, "audio", `${key}.m4a`)));
for (const key of keys) copyFileSync(path.join(site, "audio", `${key}.m4a`), path.join(out, "clips", `s${key}.m4a`));
writeFileSync(path.join(out, "clips.js"), `module.exports = {\n${keys.map((key) => `  "${key}": require("./clips/s${key}.m4a"),`).join("\n")}\n};\n`);
console.log(`${words.rows.length} words, ${more.sentences.length} sentences, ${keys.length} sounds, ${(text.words.length / 1e6).toFixed(2)} + ${(text.more.length / 1e6).toFixed(2)} million letters, ${made}`);
