# Brahui: what is done, what is next

Handover written 24 December 2026. If you are an AI continuing this work, read this file first, then `brahui-studio/README.md`.

The owner is a Brahui speaker. Their goal is a large, trustworthy Brahui dataset (words, Urdu and English meanings, their own voice) that a Brahui AI can later be built from. The website is one use of it.

## Rules the owner has set

- **Never invent Brahui.** Use the source texts, the dictionary, or the owner's word. If none has it, leave a gap and say so.
- **The owner decides what is Brahui.** Their verdicts are in `brahui-studio/data/decisions.json`. Apply them; do not re-judge them. `suspects.txt` is only a list of guesses.
- **Borrowed words:** if Brahui has its own word, that word is preferred. If it has none, the borrowed word stays, labelled as borrowed.
- **Possession:** *ná* is "your". *Ní* is only "you". My *kaná*, our *naná*, your (several people) *numá*, his or her *oná*, their *oftá*, own *tená*, whose *dinná*. A noun owner takes *-ná* or *-aná*: *ílumná urá*, *maşaná*. The owner says the internet usually gets this wrong.
- **"Is" ends the sentence:** *ná pin ant e*, not *ant e ná pin*.
- **Script:** ں and ے are only written at the end of a word. *Elo* is ایلو, *antae* is اَنتَے.
- **Never show a half translation.** A sentence with a missing word is not shown as Brahui.

## Next, in this order

The first two were requested by the owner on 24 December and nothing has been built for them yet.

- [ ] **1. Urdu alignment tab in the studio.** The owner wants to line up each Brahui word with its Urdu.
  - Add a tab to `brahui-studio/review.html`: Brahui word, script, English, and an editable Urdu field filled with the current guess. Buttons: correct, change, skip. Most-used words first.
  - The 844 Urdu meanings in `src/lib/data/brahui-urdu.ts` were written by an AI. None has been checked. They belong to an English meaning; the owner's answers should belong to a Brahui word, which is more exact.
  - Save under their own prefix in `decisions.json`, for example `u:w-balla`, so word verdicts are not disturbed. The server already merges by newest time.
  - Have `src/lib/data/brahui-source.ts` read the checked answers at build, so a checked Urdu word replaces the guess on the live translator after the next push.
- [ ] **2. From Urdu on to other languages.** The path is Urdu, then the Brahui word, then its English meaning, then other languages.
  - NorthEuraLex (CC BY 4.0, about 1,000 meanings each) covers Hindi, Northern Pashto, Western Farsi, Standard Arabic, Bengali, Tamil, Telugu, Kannada, Malayalam and Burushaski. DravLex adds Kurukh and Malto. **Neither has Urdu, Balochi, Sindhi or Punjabi.** Do not fill those in by guessing.
  - Match on meaning and word class together. The data has "water" twice: the noun, and the verb "to water".
  - `brahui-studio/build_data.py` already does this for six languages (592 meanings). Extend it, write a small data file for the site, and show an "In other languages" list under a single-word result. Say on the page that speakers of those languages have not checked it, and credit both sources.
- [ ] **3. Verb endings in the translator.** "I see her" still gives *í xanińg ode*, with the verb in dictionary form. The source texts show 5,104 inflected forms with their person and tense. Use only forms that are attested there; 60 verbs have four or more. `scripts/course/paradigms.mjs` already extracts them.
- [ ] **4. Common phrases.** List about 100 everyday phrases in English and Urdu and ask the owner for the Brahui. Do not guess any.
- [ ] **5. Missing Urdu words.** جملہ، ترجمہ، ممکن، لاطینی and خانہ have no Brahui match. They need the owner.
- [ ] **6. Pages for common words**, one address per word with meaning, sentences and sound. Only words the owner has marked as Brahui.

## Waiting for the owner

- [ ] **Keep marking words.** 50 of 2,281 are answered. *Kar* and *ki* were cleared because they were test clicks.
- [ ] **Two spellings.** For *bíbí* the owner described *niyáŕí* ("with rhey not ra"), and for *dev* something like *déb* with a long vowel. Confirm the exact spelling before replacing.
- [ ] **Their:** the texts have both *oftá* (24 times) and *otá* (14 times). The site shows *oftá*. Is that right?
- [ ] **91 words with two vowels together.** *Xuája* is written خَُاجہ, *guan* گَُن and *raís* رَِیس. Suggested: خواجہ، گوَن، رئیس. Needs a decision, then a change to `toUrdu` in `public/brahui/index.html`.
- [ ] **6,025 possible new words** in the "Words to add" tab. The meanings are computer guesses.
- [ ] **Recording.** The recorder was tested with a simulated microphone only, never with a real one or a real voice.
- [ ] **Google Search Console:** request indexing for `/tools/dictionary/brahui-translator`, and share the search data or the names of the rival sites. Semrush has no results data for "brahui dictionary".

## When the owner says to apply their marks

- [ ] "Not Brahui" with a replacement: prefer the replacement and label the old word as borrowed.
- [ ] "Not Brahui" without one: keep the word and label it as borrowed.
- [ ] "Brahui" on a word tagged as borrowed: remove the tag. The owner's word outranks the source book here.
- [ ] Edit the word rows in `public/brahui/index.html`, then run `node scripts/sync-brahui-script.mjs`.

## Putting the owner's recordings on the site

- [ ] Not built yet. Recordings are saved in `brahui-studio/recordings/` with an index. A script has to copy each clip to `public/brahui/audio/<key>.m4a`, where the key comes from the app's own `audioKey(canon(word))`, add the key to `AUDIOKEYS`, and change `AUDIOREV` when it replaces an existing clip. `scripts/render-words.mjs` shows all three steps.
- [ ] The current clips are computer voices. The translator page says so. Change that text once real recordings are live.

## Done

- [x] Marking page, voice recorder with noise removal, and speech reading (`brahui-studio/`)
- [x] Translator page for English, Urdu and Brahui, live
- [x] Possession, the place of "is", and names in sentences
- [x] Long text handled one sentence at a time, with missing words listed
- [x] Script spelling corrected in 953 words, with a test that keeps it correct

## Setting up the other computer

1. Install Node 24 (the version this was tested with) and Git, then:

   ```
   git clone https://github.com/lalm648/toolswebsite.git
   cd toolswebsite
   npm install
   ```

2. Marking words works straight away: run `node brahui-studio/server.mjs` and open <http://localhost:4310/review.html>. The 50 answers load by themselves.

3. **Git does not carry these, so copy them by hand if you need them:**
   - `data/source-scans/`: scanned pages of someone else's book
   - `brahui-studio/recordings/`: the owner's voice, once there are any
   - `brahui-studio/models/` and `brahui-studio/vendor/`: about 530 MB, only for speech reading. Or download them again; the README lists what to get.

4. **Before switching computers, commit and push.** Answers are saved in `brahui-studio/data/decisions.json` when the page is opened through the studio. If the page was opened by double-clicking it, the answers are only in that browser: press **Save a copy of my answers** there and **Open a saved copy** on the other computer.

## Rebuilding the studio data

Only needed when the dictionary changes. Put the downloads in one folder outside the project:

| Folder | Files | From |
|---|---|---|
| `dravlex/` | `forms.csv`, `cognates.csv`, `languages.csv`, `parameters.csv` | `lexibank/dravlex` on GitHub, `cldf/` |
| `nel/` | `forms.csv`, `languages.csv`, `parameters.csv` | `lexibank/northeuralex` on GitHub, `cldf/` |
| `brh/` | `retranslated.jsonl`, `fineweb.jsonl`, `finepdfs.jsonl` (each is `<name>/train.jsonl`) | `qkhawaja/brahui-synthetic-parallel` on Hugging Face |

```
python brahui-studio/find_missing.py <that folder>
python brahui-studio/build_data.py <that folder>
```

On Windows, set `PYTHONUTF8=1` first or printing Brahui fails.

## Checks before every push

```
npx tsc --noEmit
npx eslint src tests scripts
npm test
node --test brahui-studio/test-dsp.mjs brahui-studio/test-server.mjs
npm run build
```

Pushing to `main` updates the live site within a few minutes.

## Sources that need permission

- The 2021 *Brahui English Dictionary* (Balochi Academy, Quetta) is all rights reserved. Do not copy from it.
- The three Mozilla Data Collective Brahui collections (Talar magazine, BECO literature, research work) are non-commercial only, and Talar also forbids training language models. Ask the owners first.
