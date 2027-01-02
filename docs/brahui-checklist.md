# Brahui: what is done, what is next

Handover written 24 December 2026. If you are an AI continuing this work, read this file first, then `brahui-studio/README.md`.

The owner is a Brahui speaker. Their goal is a large, trustworthy Brahui dataset (words, Urdu and English meanings, their own voice) that a Brahui AI can later be built from. The website is one use of it.

## Rules the owner has set

- **Never invent Brahui.** Use the source texts, the dictionary, or the owner's word. If none has it, leave a gap and say so.
- **The owner decides what is Brahui.** Their verdicts are in `brahui-studio/data/decisions.json`. Apply them; do not re-judge them. `suspects.txt` is only a list of guesses.
- **When an answer is unclear, match it with the sources** (the glossed texts, and the real writing in `studio-data.js`) before asking again.
- **Trust good sources; ask only about real doubts.** The owner said on 25 December that words from a valid source are mostly right. Do not ask them to go through nouns. Ask about verbs, pronouns, conjunctions, interjections and grammar, and only where the texts disagree or have nothing.
- **Borrowed words:** if Brahui has its own word, that word is preferred. If it has none, the borrowed word stays, labelled as borrowed.
- **Never remove or replace a word because of its English meaning.** The owner said on 24 December that the English glosses are often wrong or out of context. Two words that share a gloss are not the same word. `data/brahui-loan-removals.tsv` pairs words by gloss alone: it is an old suggestion list, nothing uses it, and it must not be applied.
- **Possession:** *ná* is "your". *Ní* is only "you". My *kaná*, our *naná*, your (several people) *numá*, his or her *oná*, their *oftá*, own *tená*, whose *dinná*. A noun owner takes *-ná* or *-aná*: *ílumná urá*, *maşaná*. The owner says the internet usually gets this wrong.
- **The verb goes last**, in statements, questions and commands: *ní ode xanissa*, *dír hata*, *kane dír et*. In a question the one it is about comes first, then the question word: *ní aráŕe kása*. (The owner first left questions alone, then corrected ten phrases this way on 26 December. The texts agree.)
- **And** is *o* (*e* second). **He** and **she** are *o* (*dá* second), **they** is *ofk*. "I will go" is *í káva*. **Work** is *kárem*, and "to work" is *kárem kannińg*; *kár* is not Brahui. "It will be" is *maroe*.
- **Verbs are named with *-ińg***, and without it you have the command: *max* "laugh!". "Do not" is *-pa*, or *-fa* for come, become and give. An *-f-* before *-ińg* is making someone do it: *maxxińg*, *maxfińg*. "I made him laugh" is *í ode maxfeŧ*. From the paper by Abdul Qayyum Sosan Brahui (Al-Burz 11, 2019) the owner gave on 26 December; its forms are in `src/lib/data/brahui-verb-paper.ts`, and fill gaps only.
- **A describing word before its thing** takes *-á* in ordinary talk: *bʰallá urá, cuńká cuná*. *-ińgá* picks one out, in answer to "which one?", and a colour takes it by itself: *xísunińgá kús* (the owner, by voice, 26 December). The texts have *bʰallá* 27 times and *cuńká* 16, and only *-ińgá* for a few short words (*juánińgá, yaxińgá*); the owner confirmed *juánińgá hullí* for ordinary talk too, so those keep it. After "is" nothing changes (*urá bʰallun e*), and beside "a" it is *bʰallo urás*. In `placeDescribing`, `src/lib/tools/brahui-translate.ts`.
- **Grammar list, answered.** The owner answered all 96 questions on 26 December (`brahui-studio/grammar.mjs`; tests in `tests/brahui-owner-joining.test.mjs`). In the translator now:
  - Their word comes first: *vale* but, *aga* if, *guŕá* then, *handá xátirán* therefore (typed "handa khatiran"; the texts have it), *navá* maybe, *tán ki* until, *asul* never.
  - Words that stand after their thing. With *-ná*: *draxtná keraģán* under the tree, *uráná moná*, *uráná padí*, *uráná xuŕká*, *urátá niyámaŧí*, *kaná jágaģá*. With *-án*: *şámán pad* after evening, *şámán must*, *dírán bedis*, *kucakkaseán bár* like a dog. The endings are counted in the texts.
  - *í barsá assuŧ* is "I was coming" at that moment; *í bassuŧa* is "I used to come".
  - *í kunińgkin bassuŧ* I came to eat. *kunoká* the one who eats. *o bímár e ham bas* although he is ill he came. *í o ní haŕtomák* both you and I.
  - Kept as whole phrases, not made into a rule: *o kuńgak hiná* having eaten he went; *í sar maroŧ* I will have come.
- **"If" is shown both ways** (the owner, 26 December), the one without *aga* first: *o bas guŕá í káva*, then *aga o barek í káva*. The condition goes into the past, "is" becomes *mas* (*o nájoŕ mas guŕá í káva*), and it comes first. The texts and Ali & Kobayashi's paper on these sentences agree. Where the condition cannot be put so, *aga* stands alone. `tests/brahui-if.test.mjs`.
- **Everyday sentences** (the owner, 26 December: put in all the books and grammar have). `src/lib/tools/brahui-everyday.ts`, `src/lib/data/brahui-similar.ts`, tests in `tests/brahui-everyday.test.mjs`.
  - Of 1,715 short sentences with a published translation, 910 now come out whole without looking the sentence up, against 570 before. The words we give agree with the text's about as often as before (0.44), so this is wider, not looser. It is still not the way a speaker would always say it.
  - Everyday English and Urdu words are led to a word the dictionary has: "tale" to "story", کھڑکی to "window". Only true synonyms. "Eagle" and "computer" stay gaps ("tiger" was one until 28 December, when the 2020 paper gave *rastar*).
  - From Bray's grammar, read off the pages: *enaxo* this year, *xado* last year, *losál* next year, *begái* tonight, *mulxudo* the day before yesterday, *hastín* everywhere, *anná* still, *baģair* and *savá* except, *-aŧ* for "by" (§63), *hamo … ki* for "who" and "which" (§§425–429).
  - *tená* when the owner is the one the sentence is about: *o tená hullíe bahá kare* (Bray §120; the texts 74 times against 16).
  - From the texts: *kane zar bakár e* I need money, *dúnaŧí dír af* there is no water in the well, *kas batav* nobody came, *navá o bare* he may come.
  - A whole sentence the texts have is given as they have it, with ours beside it.
  - Not known, and left empty: touch, feel, rest, swim, breathe, refuse, most wild animals, and new things such as computers.
- **You, he, we, they: answered.** The same eleven verbs in seven tenses and five persons, 385 forms, on `verbs.html?who=others`. The owner said the whole page is right (26 December), so the 251 made by rule now say that a speaker confirmed them. It was one answer for the page, not a mark on each form.
- **Brahui into Urdu and English** (the owner typed نی انت کیسہ in the Urdu box and got nothing, 26 December). `src/lib/tools/brahui-back.ts`, `tests/brahui-back.test.mjs`.
  - Brahui typed under another language is read as Brahui when every word of it is.
  - Every verb form is read, those from the texts, the owner and the regular endings, and nouns with their endings.
  - A short sentence is put into Urdu and English, and shown only if this translator turns it back into the same Brahui. Otherwise it stays word by word. Of 1,188 short sentences from the texts, 77 come out in Urdu and 29 in English, so this is for simple talk and not for stories.
- **The one spoken to stays last** (the owner): "how are you brother" is *ní amar us ílum*. The texts have it so too: *xaer e ílum?* Said first, it stays first (57 times against 19).
- **In the owner's list** وہ، یہ، اس، ان، وہ لوگ are *o, dá, o, ofk, ofk*. They typed four answers for five words, "o , da, o ofk", so ان as *ofk* is our reading. اس alone was *e* before.
- **Urdu for every word** (the owner: take it from the English, which is right). Below `#later` in `src/lib/data/brahui-urdu.ts`, about 2,200 lines. 3,568 of 3,584 words have Urdu now, 1,637 before. **Not read by a speaker**, except the words answered in the studio. A later line never puts another Brahui word before the one an earlier line gives. No Urdu yet, because the English itself is not clear to us: *betábírí, cúáv, guancuk, kas o vas, píxor, puf, raxeb, şabbal, sajla, sijla, ŧuŕuk, xer*.
- **From the missing words** (the owner, 30 December): آٹا is *nut* (نُت), typed "nuth with pesh"; the glossary had it only as dough, and Bray's *nutí* is "of flour". اردو is *urdú*, and "from Urdu" is *urdúán*: the texts have *dúán* after *ú*, not *-ģán*. The other missing words are still open in the tick list.
- **85 Urdu answers from the review page** are in. For *asi* they wrote اسٹ, which is Brahui, *asiŧ*: "one" on its own.
- **The translator by itself: waiting for the owner.** `brahui-studio/translator.html`, for trying sentences and marking them. Not part of the website. Redesigned on 26 December 2026 at the owner's request: `translator.html` (structure), `translator.css` (look, light and dark), `translator-page.js` (behaviour). Words, Verbs, Record and Please check followed the same day: `studio.css` holds the colours and controls and `studio-top.js` the header for all five, and their own scripts and saved answers were left as they were. Marks keep their old keys. It has word recordings, copying, turning the translation round, and lines from the texts.
- **Verb list, answered.** Eleven verbs from their commands in 22 ways each (`brahui-studio/verbs.html`). The owner called 237 of 242 forms right, among them every form made by the regular endings, so those endings can be trusted for these verbs. New from them: *hurifińg* make someone look, *darifińg* make someone take away, *baş karifińg* make someone get up. Left empty: number 88, "make someone come"; they typed "binefing", which is "make someone hear, tell".
- **No word is labelled as coming from Urdu.** Brahui is older than Urdu (the owner, 26 December). "Urdu" and "Hindi-Urdu" went from 130 words; Sanskrit, Turkic, Arabic, Farsi, Balochi and the others stay. `scripts/apply-brahui-verdicts.mjs` keeps it so.
- **Xalk is two words:** خلک with kaf is "struck", خلق with qaf is the home, the village and its people (the owner, 26 December). Latin is *xalk* for both. In `src/lib/data/brahui-two-spellings.ts`, and `data-s` on the app's row.
- **Comparing:** what it is compared with takes *-án*, then *báz*: *o kaneán báz buŕz e* "he is taller than me". The stories leave out *báz* (*zindán mark gicen e*), and so does the translator from Urdu without زیادہ. "The best" is *kullán juán*, and before a thing *kullán juánińgá hullí*. An older person is *bʰallun*, an old thing *mutkun*.
- **More than one:** *hullí, hullík; draxt, draxták; lumma, lummaģák; masiŕ, masink*. After a number the word stays single: *irá hullí*.
- **Happening now** is *-sá* and "is": *o barsá e*. **In general** it is *o barek*. The *-ińg* form only names the verb. With *-aŧí* it is the answer to "what is he doing?": *kunińgaŧí*, *xuánińgaŧí e*. The books give that for "is reading"; the owner decided on 26 December that *xuánisá e* stays first and the other beside it.
- **"Is" ends the sentence:** *ná pin ant e*, not *ant e ná pin*.
- **Script:** ں and ے are only written at the end of a word. *Elo* is ایلو, *antae* is اَنتَے.
- **Never show a half translation.** A sentence with a missing word is not shown as Brahui.

## Next, in this order

The owner asked for the first two on 24 December. Both are built.

- [x] **1. Urdu alignment tab in the studio.** It is the "Urdu meanings" tab in `brahui-studio/review.html`: 3,585 words, most used first. 1,635 start with a guess and 1,950 start empty.
  - Answers are saved as `u:<word id>` in `decisions.json`, with `v` set to `correct`, `change` or `skip`. Word verdicts are not touched.
  - `src/lib/data/brahui-source.ts` reads them at build. A checked answer replaces the guess for that one Brahui word, in both directions and in the everyday table. A skipped word keeps its guess.
  - The guesses come from `src/lib/data/brahui-urdu.ts`, were written by an AI, and belong to an English meaning. After changing that file or the dictionary, run `node brahui-studio/build_urdu.mjs`.
- [x] **2. From Urdu on to other languages.** A single-word result on the translator shows "In other languages": 600 meanings, reaching 1,081 Brahui words, in 12 languages.
  - NorthEuraLex gives Hindi, Northern Pashto, Western Farsi, Standard Arabic, Bengali, Tamil, Telugu, Kannada, Malayalam and Burushaski. DravLex gives Kurukh and Malto, for about 90 meanings. **Neither has Urdu, Balochi, Sindhi or Punjabi.** Do not fill those in by guessing.
  - Meaning and word class are matched together, in `src/lib/tools/brahui-languages.ts`. Where the source has two meanings under one word ("nail", "to burn"), it is left out. Words that mean something else in the source ("support" is a prop, "game" a board game) are listed in `DIFFERENT` in `brahui-studio/build_languages.mjs`.
  - To rebuild `src/lib/data/brahui-other-languages.json`: `node brahui-studio/build_languages.mjs <folder with nel/ and dravlex/>`. Add `--check` to see what was left out.
- [x] **3. Verb endings in the translator**, from English. "You see her" gives *ní ode xanissa*.
  - `src/lib/tools/brahui-verbs.ts` reads who and when from the English. `src/lib/data/brahui-verb-forms.ts` collects the forms from the glossed texts. Nothing is built from a rule: "I see" is not in the texts, so *xanińg* stays and the page says why.
  - The source has slips: *bas* (he came) is three times labelled "you came". Forms outvoted five to one, or with an ending no other verb has, are dropped.
  - "Will" gives the present form first (*í káva*, I will go), because the texts do so 50 times against 20. The future (*hinoŧ*) is offered beside it.
  - Verbs with *kannińg* and the like use that verb's forms: *bahá keva*, I sell.
- [x] **3b. The same from Urdu.** میں جاتا ہوں gives *í káva*. `src/lib/tools/brahui-verbs-urdu.ts` reads the Urdu; the Brahui forms are the same ones as for English.
  - It reads جاتا ہوں، جا رہا ہوں، گیا، گیا ہے، جاتا تھا، جاؤں گا، نہیں جاتا، مت جاؤ and joined verbs such as مر گیا and کام کرنا. Not yet: سکنا، چاہیے، and "have to" (جانا ہے).
  - کل is *daro* with a past verb and *pagga* otherwise. تو after اگر is *to*, as in the texts.
- [x] **3c. The verb at the end of the sentence**, in statements. Decided by the owner on 25 December: *ní ode xanissa*. Questions and commands followed on 26 December.
  - Each clause ends with its own verb. "To go" stands before the verb it hangs on: *í hinińg xuáva*, 39 times out of 39 in the texts.
  - A sentence with a verb the reader does not understand ("he made me laugh") is left in English order.
- [x] **3d. In, to, from, with and for as endings on the noun.** "He is in the house" is *o uráŧí e*. `caseOf` in `src/lib/tools/brahui-translate.ts` holds the rules, counted over the glossed texts; words the texts write differently are carried as exceptions, and pronouns (*kanto*, *neton*, *oŕkin*) come only from the texts.
  - "To" is *-á* or *-ģá* for a place, but *-e* for someone given or told something. "At home" is *uráŧí*, "home" with a verb of going is *uráģá*.
  - "For them" (*oftekin*) and "with whom" (*derton*) are not in the texts. They came from the 2020 paper on 28 December.
- [x] **3e. The ending -e on the thing something is done to.** Checked against the texts on 26 December: a certain thing takes it (**the** bucket *caŕah-e*, **his** hand *oná dú-e*, **this** X, and *dád-e* for "this" alone); something not pointed out stays plain (*dír kuńg*, drank water). Of two joined by "and", only the last takes it (22 against 2).
  - From Urdu it follows کو, and میری / یہ before the noun. میں کتاب پڑھتا ہوں stays plain, because Urdu does not say which book.
- [x] **3f. "A something" with -as.** Decided by the owner on 26 December: *í şohánas uŧ*. The texts have it about 620 times. It is *-s* after *á*, and other endings follow it on *-ase-*: *uráseŧí*, "in a house". A describing word beside it takes *-o* where the texts show that form (85 words): *bʰallo bandaģas*. Urdu ایک gives *asi … -as*.
- [x] **3g. "Where is" is *aráŕek e***, corrected by the owner on 26 December and the same in the texts. "Where" with a verb stays *aráŕe*, and so do "where are" and "where was".
- [x] **3h. Can, must, should and have**, from the texts, 26 December.
  - **Can** is the verb and a form of *kannińg*: *í hinińg keva*. "Could not" is *kattav*.
  - **Must, have to** is a form in *-oí*, and the one who must takes *-e*: *kane hinoí e*. The texts have it for go, do/make, see, take and put only (and once "something to eat", *kunoío*, which is not used). Other verbs show the dictionary form.
  - **Should** is a form of its own: *o káe*.
  - **Have** is *are*, by the owner on 26 December, and *assaka* for "had". A thing is with one: *kanto urás are* (the texts: gold, water, a handkerchief). A person or work is to one: *kane ílumas are* (the texts: friends, work, rights). "Not" is *af* and *allavaka*. The texts also say *kaná irá már o*, "my two sons are"; the owner on 26 December: both are right for several people. *Kane irá ílum are* comes first, and *kaná irá ílum o* (the texts: *dá bádşáná irá záífa assur*) is shown beside it.
- [x] **3i. All of "is" and "was"**: *uŧ, us, e, un, ure, o; assuŧ, assus, as, assun, assur*, and for "not" *affuŧ, affes, af, affas, allav, allavas*. The texts have no "I was not", "you were not" or "we are not"; those come from the 2020 paper (28 December): *allavaŧ, allaves, affan*.
- [x] **4. Common phrases.** The owner went through 111 on 26 December and corrected about 50. `src/lib/data/brahui-phrases.ts` holds those said as a whole, each beside what the owner typed; the translator matches them before it takes a sentence apart. A skipped phrase that was already filled in was taken as nothing to correct.
  - Learnt from them: food is *iraģ*, door is *darváza*, speak is *hít kannińg* (or *pánińg* for a language), love is *mehr kannińg* with *-ton*.
  - Still empty: good morning, good night.
- [x] **4b. "Is coming".** The owner on 26 December: *-sá* with "is" is what is happening now (*o barsá e*, *í kárem karsá uŧ*), and *-ińg* is the verb in general (*kunińg, binińg, hinińg*). The translator uses it for "is … -ing" and Urdu رہا ہے, with the general form (*barek*) beside it. *Karsá* and *barsá* are the owner's; the others are as the texts spell them (*hinissa*, *halissá*). A verb with no such form in the texts keeps the general one.
  - "Was coming" still gives *hináka*, as the texts mostly do; they also have *karissá as* a few times.
- [ ] **5. Missing Urdu words.** جملہ، ترجمہ، ممکن، لاطینی and خانہ have no Brahui match. They need the owner.
- [x] **7. The owner's own Brahui PDFs** (read 26 December; the files are in Downloads on the Mac).
  - **Brahui Texts**: 571 more explained sentences, in `src/lib/data/brahui-more-sentences.json`. The 1,564 that could be compared with ours were the same word for word.
  - **Bray 1909** (out of copyright): his endings are `src/lib/tools/brahui-conjugate.ts`, his 227 verbs `src/lib/data/brahui-bray.ts`. Hiding each known form and working it out again gives the same form about nine times in ten; most of the rest are two forms that are both said (*likkik*, *likkeva*). A form made this way has `verb: "rule"` and says so. Known forms always come first.
  - **Sosan Brahui 2019**: `brahui-verb-paper.ts`. **Ahmadzai's grammar**: words in `brahui-ahmadzai.ts`, plurals in `src/lib/tools/brahui-plural.ts`, and "started to", "let", "keeps", "was seen" in `brahui-translate.ts`.
  - **Barjasteh Delforooz 2020** and the texts: verbs with a noun in `brahui-text-verbs.ts` (*bál kannińg*, "to fly").
  - Nothing taken from the Quran (its text comes out broken, and the translation is its publisher's), nor from the papers on Johar, spelling and Tamil.
  - Ahmadzai's book has rights: only words and rules were taken, no passages.
  - [x] Added the same day (`tests/brahui-more-verbs.test.mjs`): "would have" *barosus*, to several people *babo, tixpabo*, the one who does it *xuánok*, "should have" *báyad xuánáka*, "make someone do it" for nearly every verb *kunifińg*, and Jhalawan's *karofaŧ* beside *kappara*. The texts are followed where Bray differs: *marosus* (he: *-osas*) and *cikkabo* (he: *cikkibo*).
  - [x] "Better than" and "best" (`tests/brahui-compare.test.mjs`).
- [x] **6. Pages for common words** (26 December). One address per word, such as `/tools/dictionary/brahui-dictionary/badsha-king`, for the 196 words marked Brahui. Meaning, script, Urdu, up to five sentences, sound, and the forms of a verb.
  - A newly marked word gets its page at the next build. Nothing needs to be typed. An unmarked word has none, and its address is "not found".
  - `src/lib/data/brahui-word-pages.ts` picks the sentences by the book's own word-by-word notes, because the app lists them by spelling alone: *xalk* "village" came with *xalk* "struck".
  - Five words have no sentence with their meaning, and the page says so: *kar* (deaf), *kʰaŧ* (winning), *mír* (rich), *nimik* (salt), *şakar* (sweet).
  - [x] The dictionary app itself no longer does either (26 December): 24 words mended by `scripts/fix-brahui-examples.mjs`, which can be run again. No sentence was lost; those without a place moved to `brahui-more-sentences.json`.

- [x] **Denys Bray's dictionary of 1934** (27 December 2026, on the branch `brahui-verbs-and-word-pages`, not live). *The Brahui Language*, Part III, archive.org `TheBrahuiLanguagePart2`, marked public domain there. The owner asked for more words from online books.
  - **3,126 words added**, 6,599 in the app now. They are in `src/lib/data/brahui-bray-1934.json` with the page and Bray's own spelling; `scripts/add-bray-words.mjs` puts them in the app (rows with `data-q="BRAY"`), and can be run again.
  - **1,499 of them are words Bray marks as Persian, Arabic or English**, labelled so in `from`. The owner asked for all of them on 27 December 2026; they come after Brahui's own words.
  - The book has no usable text, so an AI read pictures of its 5,173 entries. Letters were checked against two computer readings, doubtful ones were read a second time, and only what agreed went in. **No speaker has read them.** A few may miss a nasal mark (*ā̃*): 7 of the 309 looked at twice did, and those wait.
  - They come after every word we had. All but the verbs stay out of sentences, because Bray does not say what is a noun; they answer a word asked for by itself.
  - Urdu for them, about 3,600 lines at the end of `brahui-urdu.ts`, is an AI's and unread. They are not on the marking page.
  - The meanings are ours in short, and words we already had under other English were left out.
- [x] **Possible, mind, without** (the owner, 27 December). *Majál* is "possible": Bray and all three sentences have it in questions that mean nobody could; "impossible" is gone. For "can be, possible" the owner gave *mannińg kek* (the texts: seven times), and for "cannot be, impossible" *mannińg kappak* (word for word in Bray, 1934). *Ust* now comes first for ذہن. *Be*, *biná* and *baģair* are labelled as borrowed; *bedis* stays first.
- [x] **Grammar from "Two Brahui Texts"** (Barjasteh Delforooz 2020), 28 December 2026. The owner sent the PDF and asked for what the translator still lacked. All 34 pages were read. Forms and single words only, in `src/lib/data/brahui-two-texts.ts`; tests in `tests/brahui-two-texts.test.mjs`. **No speaker has read them.**
  - "Was not", "are not" and "had been" for the persons the texts lacked; "exist"; endings on *who, what* and the pronouns ("with whom" *derton*, "until", "at my place" *kaneisk*).
  - Numbers as figures or words, and "twenty-first", "fortieth" (`src/lib/tools/brahui-numbers.ts`). An ordinal made by the rule says so.
  - *Asiŧ, iraŧ, musiŧ* when no thing follows the number: *oftián asiŧ bas*.
  - This fills particular holes. It does not widen general coverage: of 1,597 sentences from the texts, 994 come out whole, 993 before.
- [x] **The website's translator page is an app** (the owner, 28 December 2026: it read like "a long book"). `src/components/tool/BrahuiTranslatorTool.tsx`: Translate, Phrases and Saved, a row of Brahui letters, recent translations, and a link to a translation. Saved ones stay in the browser (`src/lib/tools/brahui-kept.ts`), and the text of a shared link stands after the `#`, so no server sees it.
  - The long lists went to pages of their own, for searches with their own purpose: `/tools/dictionary/brahui-phrases` (phrases, numbers, first words) and `/tools/dictionary/urdu-to-brahui` (in Urdu). `src/lib/data/brahui-topics.ts` has the phrases by subject and the links between the pages; `BrahuiPage.tsx` the frame and structured data.
  - The Urdu prose on the Urdu page is an AI's. **The owner has not read it.**
  - No search volumes were found for any Brahui query. Google's suggestions (read 28 December 2026, Pakistan and US) say what people type, not how often: "brahui language translator" (also "in urdu", "app", "voice"), "brahui to urdu translation", "brahvi to urdu translation", "brahui language words", "brahui numbers", "how are you" and "i love you in brahui". The titles follow these. Typed too, with no page yet: "brahui keyboard", "brahui dictionary pdf". Search Console is the place for real numbers.
- [x] **The dictionary is a dictionary** (the owner, 30 December 2026: "professional dictionary based, organised and structured, easy to navigate, highly fast"). The page used to hold the learning app in a frame and all the words again below it.
  - One search box for English, Urdu and Brahui (`BrahuiLookup.tsx`, `src/lib/tools/brahui-lookup.ts`), on the dictionary, the letters and the word pages. It fetches `words.json` when it is used, or when the page is idle.
  - The words are on 24 pages, one for each letter (`brahui-dictionary/letter/[letter]`). A word with a page of its own is green there; the others are rows with an address (`#w-…`).
  - One menu on every Brahui page (`BrahuiBar.tsx`): Translator, Dictionary, Phrases, Tamil, Learn. The learning app stays at `/brahui/index.html`.
- [x] **Brahui and Tamil words** (the owner, 28 December 2026: "pick a huge number of them"), at `/tools/dictionary/brahui-tamil-words`. 22 related words from DravLex, then 2,930 with Tamil through their first English meaning, with search and sound. Data and its notes: `src/lib/data/brahui-tamil.json`; rules: `src/lib/data/brahui-tamil.ts`. The Tamil is an AI's: **no Tamil speaker has read it.** Only the 22 are called related.
- [x] **One clean Brahui voice** (the owner chose it by ear, 28 December 2026: "2 is a gem"). 5,299 words now use [qkhawaja's Brahui AI voice](https://huggingface.co/qkhawaja/brahui-tts-vits-browser); before, 6,676 clips were a Hindi computer voice. A word was made up to 12 times and kept only when a Brahui speech reader heard our spelling (4,950 letter for letter, 349 with letters that sound alike). The list is `src/lib/data/brahui-voice.json`. 
  - **Sentences too** (the owner: "you do it, in the translator and dictionary both apps", 29 December 2026). 3,749 of 3,787 example sentences, phrases and sayings use the same voice, with play buttons in the dictionary app, the translator (whole phrases, example sentences, Phrases tab), the word pages and the phrases page. The speech reader's text differed from our script in at most a quarter of the letters (typically one in twelve, mostly its own spelling); no speaker has checked them all. The others keep an older clip or have no button. A sentence's file is named by `src/lib/tools/brahui-sound.ts`; the dictionary app's `clipKey()` has the same rule. The older sentence clips are still in the folder but no longer played.
  - **Any other sentence is spoken when asked** (the owner: "make them fluently speakable with that voice", 29 December 2026). `/api/brahui-voice` runs the same model (`brahui-voice/`, 58 MB) on Vercel and sends a small MP3, so visitors download nothing big. The translator, its saved list and the dictionary app use it for everything without a clip. In a check of 24 new sentences the speech reader's text differed in one letter of eight (middle value), and one sentence differed in more than a quarter. The page tells visitors that the Brahui text of such a sentence goes to the site. It counts toward Vercel's monthly processor time; the same sentence is made once and then kept by Vercel. `.npmrc` stops onnxruntime from fetching graphics card files at every install.
  - **Long vowels** (the owner, 29 December 2026): *e*, *o* and *á* are always long and never change on the way, as in "they", "know" and "father" (*der, barer, kuner; kuno, baro, hamo; kaná, urá, báva*). The voice said *o* almost as *ú* (first resonance about 320 Hz in *kuno* and *hamo*, where *ú* is 315 and a real *o* 450 to 500) and held all three under a tenth of a second. Now each *o* is moved away from *ú*, each *e* away from *í*, and all three are held longer, inside the model (`src/lib/server/brahui-voice.ts`). Clips were measured and retaken until the vowels fell in range.
  - **No shaking** (the owner: "cartoonish alien feeling"): the pitch trembled and climbed about four semitones at the end of a word. `src/lib/server/brahui-steady.ts` lays the voice on a smooth melody that settles at the end; a question keeps its climb. The owner chose this version by ear ("sample 6").
  - **What the owner heard next** (29 December 2026), all in `src/lib/server/brahui-voice.ts`:
    - *kʰ* is a clear kaaf, never خ: "its khat tar, kaaf is very visible". The voice's own "kh" is *x*, so *kʰ* is given to it as plain "k", and *gʰ* as "g". A k with a separate breath was tried and heard as "hattar".
    - **Inside a word** a doubled consonant closes one part of it and opens the next: *guđ-đíko* ("good diko"), *kʰaŧ-ŧár, bʰal-lun, mas-sur*. **At the end of a word** it is one sound held a little longer, "purr" and "pull": *"not like two 2 consonants"* (the owner, 30 December). See `oneSound()` in `src/lib/server/brahui-voice.ts`.
    - Short *u* always has its pesh (*hur, kun, bun, hurbo*). The voice said *hur* as "har" (first resonance 780 Hz; now about 340).
    - *e* is "say" and "hey", most of all at the end of a word (*kare, taŕe*) and as a word of its own (*de e*), where the voice slid to "ee".
    - *ae* (اَے) is one long "aey", from *a* to *e*.
    - *túaŧí* ("in the month") is said "thoo-ati" or "thoo-ti".
    - Long vowels are relaxed, but speech is not slower: they are held longer and everything else is a little shorter.
    - From the first 235 ticks: *pʰ* is a plain "p" (*pʰul* is "pull"). *o* stays "know" but is opened less after *m* and *n* (*mon* is "mown", *elo* ends in a true *o*). Short *a* is a clear zabar, not a short *e* (*nan, parí*). A *u* after a first *h* has its full pesh (*hullí*). A doubled *c* is held like the other doubles (*macci*).
    - Words the owner says otherwise than they are spelled are in `SAID_AS`, `src/lib/tools/brahui-sound.ts`, for the sound only (*kar* is "karr", *laŧ* is "laŧŧ", *macci* is "mach chee").
    - **Two stops written side by side were let go twice** (30 December): the owner heard *miŧŧú* "reading three times" and *guđđíko* as "goded diko". The voice is now given one letter, with the mouth closed for about 130 ms before it. A first try that only silenced the extra tap missed the voiced ones (*đđ, dd, bb*). *gg* stays two letters: it was always let go once, and one long *g* turned soft. At the end of a word the vowel before is kept short, or *kadd* was heard as "kád". The 1,566 stored sounds with such doubles were made again; 13 that the owner had ticked Right were kept.
    - **No vowel after a last consonant** (30 December): *"dass not dassa"*. The AI voice lets go of a last letter with a small "a" of its own, in the pause after the word. `cleanEnd()` in `src/lib/server/brahui-voice.ts` stops the sound where the letter ends. 975 of the 4,100 stored sounds that end in a stop or a hiss had it.
    - More words from the tick list (30 December): *urá* is "o-raa", *eŕe* is "a-rhey", *ae* after a pause is "aey not thay" (it is given its hamza), *sob* is not "sawb", *laŧ* has a longer last *ŧ*. *hure* and *haerán* were ticked Unclear with the note "correct"; read as "please correct", they are given as "hurey" and "hayrán".
    - **A g before another consonant** (30 December): the owner heard *agŕí* without its g ("aŕí"). The voice drops a g in *agŕí, jagŕa, bagjat, degdán, lagdaŕ*, so `spelled()` lets it open for a very short moment first. *áhválakárí* is said "ahwaal kari".
    - **Short words are not hurried** (30 December): the owner heard *bagjat, đas, laŧ* and *ae* as "also shorter", and *agŕí* as "aag-ri". A word said by itself has a fewest number of beats (`unhurried()` in `src/lib/server/brahui-voice.ts`). Its consonants take most of the extra time, because a longer short vowel is heard as another vowel. Sentences keep their speed. The short stored words were made again this way.
    - *ļ* (*páļ, meļ, seļ, moļ*) has no voice, only breath past the side of the tongue. The AI voice never learned it, so `src/lib/server/brahui-side-l.ts` makes it out of a plain *l*. The owner chose the softest of three strengths ("its exact like sound") and asked for it joined: the breath begins mildly under the *l* and spreads louder as the voice fades. On 30 December they asked for it "softer and gentler", a little towards the strongest: the breath is now lower (its middle near 2,950 Hz, from 3,700), longer and slightly fuller, near to "llh".
    - *xuá* (خوا) is given to the voice as "khwā". Spelled out it slid to "qwá".
    - سے is *-án* after a consonant and *-ģán* after a vowel, always joined to the noun. `caseOf()` already does this.
    - A first *r* is held a little (*rum* was heard as "ŧum"). The same was tried for *p* and made it worse.
    - All 10,439 stored words and sentences were made again with these rules on 29 December 2026. What the owner ticked Right was kept as it was heard. The other clips were checked only by the speech reader; `unsure` in `src/lib/data/brahui-voice.json` lists where it heard something else.
  - **The owner's tick list**: https://claude.ai/artifact/KNWFWyrynNnScq2x82ndoc, 1,011 questions made from the dictionary and translator. The answers are in its database, collection `answers`: `{v: [ticks], note, label, part}`.
  - **The old Hindi computer voice no longer plays anywhere.** The words it still had, such as *inşállá* and *alláh*, had failed the check only because the speech reader writes them the Arabic way. The words the reader still heard differently are under `unsure` in `src/lib/data/brahui-voice.json`, for the owner to listen to first. The old files are still in the folder.
  - **Licence: CC BY-NC 4.0, non-commercial, with credit.** With ads or anything for sale on the site, its maker's permission is needed first. The site must keep calling it an AI voice.
  - BrahuiSpeech-70H-V2 (real speakers) was tried too: 578 words could be cut out cleanly. Not used: uneven, and its page leaves the rights to the source media open.
  - No speaker has listened to all of them.

- [x] **Grammar page** (the owner, 2 January 2027: parts of speech and tenses, English with Brahui in the next column), at `/tools/dictionary/brahui-grammar`. `src/lib/data/brahui-grammar.ts` holds the English only; the translator gives the Brahui, so correct a form there and the page follows.
  - A star marks a form made by the regular endings, or from the 2020 paper, that no speaker has read. Once the owner confirms one, add it to `confirmedForms`.
  - Gaps, to ask the owner: "I will be eating", "I will have eaten", "I will have been eating". "I have been eating" and "I had been eating" are given as the plain continuous, with a star.
  - Its sounds are in `src/lib/data/brahui-grammar-voice.json`, not in `AUDIOKEYS`. Run `node scripts/say-brahui-grammar.mjs` after a row changes, and with `--again` after the voice changes. Nobody has checked them by ear.

## Waiting for the owner

- [ ] **243 more of Bray's words**, in `data/brahui-bray-1934-waiting.json`, each with why it waits: 114 perhaps borrowed (Bray does not say), 55 where the two readings of the scan differ, 41 grammar words, 27 whose origin could not be read, 6 coarse.

- [x] **The "Please check" page** (`brahui-studio/check.html`): all 55 questions answered on 26 December and applied, in `src/lib/data/brahui-owner-grammar.ts`, each beside what the owner typed. Unclear ones were matched with the sources at the owner's request.
- [x] **Drink.** Decided on 26 December: "I drink" and "I drank" give the owner's *kaş keva* and *kaş kareŧ* first, with *kuneva* and *kuńguŧ* second. "He drinks" and "they drink" give *kunek* and *kunera* first, as the sources do, with *kaş* second.
- [ ] **Marking all words is optional now.** About 300 are marked Brahui; the marks up to 26 December are applied (82 words lost their borrowed label that day). "Not sure": *had kannińg*, *ser*, *moŧal*, *nizor*, *hisp cil kurraí*. *Nok* is the crescent and the new moon (ہلال); the dictionary's *hilál* is the other word: halal, and slaughtering, *hilál kannińg* (the owner, 26 December).
- [ ] **Check the Urdu.** 85 of 3,584 are answered by the owner, in the "Urdu meanings" tab. The rest was read through on 26 December 2026, at the owner's request ("do it yourself, from the books"), against the English gloss and, where the English has two senses, the sentence in the texts. About 165 meanings were corrected, each pinned to its own word in `src/lib/data/brahui-urdu.ts` (*istirí* is استری, not لوہا; *mafád* is مفاد, not دلچسپی). No speaker has read them, so do not call them checked by one.
  - From the same reading (`tests/brahui-book-check.test.mjs`): "the door opened" *malińgá* is not "he opened the door" *malá*, and so for break, burn, tear, start and stop; "bad" is *xaráb*; "sir" is *xuája*; "turned" by itself is *haŕseńgá*; نماز پڑھنا is *numáz kannińg*.
  - *dígar* is عصر, by the owner on 26 December 2026. The glossary's "evening prayer" is misleading; evening is *şám*.
- [x] **What we write, checked against the texts** (26 December 2026), `tests/brahui-everyday-verbs.test.mjs`. "Every day" and "always" take *bassaka*, what one used to do; "she sat crying" is *hoģisá tús*; "go and bring" is two commands; "hit" is *xallińg*, "shout" *hakkal kannińg*, "he left" *hiná*, "approach" *xuŕká bannińg*, "friends" *sańgatták*. A verb's second meaning ("miss" of *sikkińg*) now has all its forms if no other verb means it.
- [x] **Reading Brahui, checked against the texts word by word** (26 December 2026). The owner asked for more sentences to be checked "from the books", and typed ارا, which gave no Urdu.
  - "Brahui Texts" has a meaning under every word, so what the translator picks can be counted against it: 88.1% before, 92.6% now, of 11,581 words in sentences of up to nine; most of the rest are two English words for one thing. Words not found went from 235 to 10.
  - `src/lib/data/brahui-readings.ts`: the small words the dictionary leaves out (*ta, te, tá*, *are* "is", *dáde* "him"), and which word is meant when several are written alike, each with its count. `settled()` in `brahui-translate.ts` uses the place in the sentence: *bas* "came", *nan* "we", *o* "and" in the middle and "are" at the end.
  - One word now has its Urdu, and so has "my house". A sentence that is not certain is still given in Urdu, word by word, and labelled so.
  - `src/lib/tools/brahui-written.ts`: Brahui as people write it. Endings stand apart (ارا ٹی، کتاب آک، زبان نا) and vowels are spelled otherwise (داسہ، بھاز، ایلوم). On every eighth of 9,982 real lines the words known went from 60% to 74%. A spelling counts only if its letters can sound like the word, and an Urdu word only if it means the same: a wrong word is worse than none. This is for reading; what we write is unchanged.
  - Common words of real writing with no entry are in `src/lib/data/brahui-real-words.ts`, for reading only, each agreed on by several lines beside their English (a computer's). No speaker has read them. The same file has Urdu and English words that Brahui writing uses as they are. Known words went to 78%; most of the rest are names, English, and lines that are really Balochi or Sindhi.
  - Not settled, to ask the owner: ونے، ہنچ. Long sentences stay word by word.
- [ ] **Latin spelling of 13 words to add.** On 24 December the owner chose Add for اللہ، بھاز، اسکان، بابت، ادب، خوش، کوئٹہ، شوندار، کروئی، متل، خواست، ہڑتوم and لاک ("luck"). Their Latin spelling in `decisions.json` is a computer guess from the script (*alalh*, *koŧh*), so get the owner's spelling before adding them to the dictionary. *Lák* is also "hundred thousand" there already.
- [x] **Giant and fever** (26 December). Giant is *deb*, دیب with dál and a long *e*; *dev* stays, after it. Fever is *iļ*, اِڷ (the owner typed "illh"), and "I have a fever" is *kane iļ e*. Both are in the app's own list, marked SPKR.
- [ ] **Words with two vowels together.** *Xuaş* and every word with *xua* or *xuá* is settled (31 December): the owner says "khowash, waao has zabar", so it is خوَش and خوَاجہ, and the voice says "khwash". `isXua` in `public/brahui/index.html` writes it, and 35 clips were made again. Still to ask: *guan* گَُن (گوَن?) and *raís* رَِیس (رئیس?).
- [x] **The learning app has the site's design** (31 December). `public/brahui/index.html`, behind "Learn" and the app people install, has the site's menu, rows and colours. Its words show Urdu and its phrases are the settled ones by topic, both from `brahui-dictionary/app.json`, fetched late and kept offline. IPA, Devanagari and the like are under "For language experts". It played the voice at 0.9 of its speed; now at 1.
- [ ] **6,025 possible new words** in the "Words to add" tab. The meanings are computer guesses.
- [ ] **Recording.** The recorder was tested with a simulated microphone only, never with a real one or a real voice.
- [ ] **Google Search Console:** request indexing for `/tools/dictionary/brahui-translator`, and share the search data or the names of the rival sites. Semrush has no results data for "brahui dictionary".

## When the owner says to apply their marks

- [x] "Not Brahui" with a replacement: the replacement is offered first and the old word stays, labelled as borrowed. `scripts/apply-brahui-verdicts.mjs` does this when the replacement is exactly one word in the dictionary, and lists the ones that are not.
- [ ] "Not Brahui" without one: keep the word and label it as borrowed.
- [x] "Brahui" on a word tagged as borrowed: remove the tag. The owner's word outranks the source book here. Run `node scripts/apply-brahui-verdicts.mjs` after each page of marking; it can be run again safely. It keeps every word, and keeps which word a translation shows first.
- [ ] Edit the word rows in `public/brahui/index.html`, then run `node scripts/sync-brahui-script.mjs`.

## Putting the owner's recordings on the site

- [ ] Not built yet. Recordings are saved in `brahui-studio/recordings/` with an index. A script has to copy each clip to `public/brahui/audio/<key>.m4a`, where the key comes from the app's own `audioKey(canon(word))`, add the key to `AUDIOKEYS`, and change `AUDIOREV` when it replaces an existing clip. `scripts/render-words.mjs` shows all three steps.
- [ ] The current clips are AI voices, and the pages say so (`BrahuiVoiceCredit.tsx`). Change that text once real recordings are live.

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
node --test brahui-studio/test-dsp.mjs brahui-studio/test-server.mjs brahui-studio/test-urdu.mjs brahui-studio/test-check.mjs
npm run build
```

Pushing to `main` updates the live site within a few minutes.

## The spelling people read

- The site and the app show Brahui first in plain English letters: khaachis, tugh, kane khwash e. Long sounds are aa, ee and oo (the owner, 31 December 2026). `src/lib/tools/brahui-easy.ts` makes it, and `public/brahui/index.html` has a copy that `tests/brahui-easy.test.mjs` compares.
- It is for reading only. Data, search, sound names and page addresses keep the letters of the sources (xácis), which each word page also shows.
- A new screen shows Brahui with `easyLetters(...)`. A new play button is an empty `<button data-say="clip">` on a page that has `<BrahuiRowSounds />`.

## Sources that need permission

- The 2021 *Brahui English Dictionary* (Balochi Academy, Quetta) is all rights reserved. Do not copy from it.
- The three Mozilla Data Collective Brahui collections (Talar magazine, BECO literature, research work) are non-commercial only, and Talar also forbids training language models. Ask the owners first.

## One design (2 January 2027)

Every Brahui page has the same parts in the same order: the menu, the search box, the title with
one line under it, then cards of word rows. The title, the card and the heading are in
`BrahuiPage.tsx`, the search field is `BrahuiField.tsx`, a row is `.brahui-rows`, and every small play
button is the green disc on the left. The learning app (`public/brahui/index.html`) copies the site's
colours, letters, width and menu by hand, so a change to one of them is made in both.
