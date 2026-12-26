/*
  The list of verbs in Denys Bray, The Brahui Language, Part I (Calcutta, 1909), §265,
  pp. 160–170: for each verb the command, "he did", and "do not". Out of copyright.

  In our spelling: his ē ō are e o, ṭ ḍ ṛ are ŧ đ ŕ, and his underlined kh gh lh are x ģ ļ.
  Where he writes chūsh(a), both cúş and cúşa are said, and the short one is given here;
  for "do not", chūsh(i)pa, the long one, as the owner says hoģipa.

  With his endings (src/lib/tools/brahui-conjugate.ts) these parts give the rest of the verb.
*/
export type BrayVerb = { latin: string; gloss: string; imperative: string; past: string; not: string };

const list = (text: string) => text.split(";").map((item) => item.trim()).filter(Boolean).map((item) => {
  const at = item.indexOf(" ");
  return [item.slice(0, at), item.slice(at + 1)] as const;
});
const single = (stem: string) => stem.replace(/([^aeiouáíú])\1$/, "$1");

/** cikka, cikká, cikkipa */
const WITH_A = `bel devastate; birr distinguish; buđđ drown; búx bellow; bur crumble; cakk taste; cal crack; call be current;
canđ shake; caŧŧ lick; cikk pull; ciŕ be annoyed; conđ gobble up; curr drip; cuŧŧ drip; dass give a fall; durr make an onslaught;
duzz steal; đakk hide; đoh carry; đúmb cover up; gagall bleat like a goat; gárr bleat like a sheep; gárt belch; gaŕ flatten; giđđ nod with sleep;
girr drag along; go lose; goŧ pound; gúrr gurgle like a camel; gúrt low like cattle; guŕ be scared; ģakk bark; ģánđ muddle; ģapp bark; ģaźź swell;
ģurr growl; harr tear; hiccán sneeze; híj be alarmed; hikk hiccough; híź whistle; jakk cough; jall herd; jupp jump over;
karr scrape out; kaşş eject; kaŧŧ win; kávár poison; kitt groan; konđ bore out; koŧ cut in pieces; kurr keep back; kuŧŧ pound; xass throw;
xull pierce; xutt dig; lagg climb; lakk lap up; larz tremble; licc stick; loj smear; loŕ root up; mann obey; mukk stammer; narr flee; paŧŧ seek;
peh enter; peŕ roll up; pinđ beg; pinn be broken; pirr blink; piŧŧ curse; porr hatch; rabaŕ be delirious; rapaŧ talk in one's sleep; ras arrive;
sambar get ready; sírr recoil; siŧŧ hop; şír smooth out; şurr scratch; takk covet; tass pant; trađđ prance; trikk sprout; trujj choke; trukk pluck up;
ŧaģal be displaced; ŧah agree; ŧańg hang; ŧok hammer; vadd increase; vah flow; vakk bark; zumbur squat; źúńg buzz`;

/** max, maxxá, maxxipa */
const PLAIN = `áván yawn; başx present; beģ knead; coş soak; cumm kiss; cúş suck; dáģ measure grain; daŕ descend; drańj hang; dráz throw up; drikk jump;
đal gnaw; hakkal drive; haŕs turn; hel spread out; húl howl; huş burn; karģ shear; kişk pluck off; kúr roll up; xác sleep; xasál chew; xoşk rub; xuán read;
láńc gird up; leŧ lie down; maxx laugh; mal open; maş wash the head; miŕ drive out; múģ sew; múşk rub; nál groan; nus grind corn; pác peel; pákál strain through cloth;
piļ squeeze; pirģ break; poş suck; prińc squeeze; pul rob; raģám instruct; raŧ grumble; res spin; rús pluck; rút reap; saģ pound; sill wash; síŕ wait for; sur move;
şaláp wash clothes; şírşír neigh; şol throw; şúl hem; tar spin; tráş plane; tus faint; traxx burst; hoģ weep`;

/** taf, tafe, tafpa */
const WITH_E = `bis bake; biŧ throw; harf lift up; harrif ask; hef lift up; muríf stretch out; palef boil; soŧef provoke; taf bind; taŕ cut`;

/** raseńg, raseńgá, raseńgpa */
const NASAL = `aŕeńg be entangled; aorazeńg get excited; avaleńg get confused; baŧińg summon; birvińg be sifted; cirreńg roam; ciŕeńg be annoyed; cuŧŧeńg be rid of;
daŕińg descend; dudeńg run; gidreńg pass over; guŕeńg be scared; híjeńg be alarmed; húreńg break out; putreńg enter; raseńg arrive; sambareńg get ready;
sańgareńg filtrate; saŕeńg rot; tuseńg faint; tuŕeńg get unhemmed; ŧaģaleńg be displaced; ŧanđareńg be numbed; zumbureńg squat`;

/** Those that go their own way: command, "he did", "do not". */
const OTHERS = `bárr become dry: bárra bárris bárripa; bás become hot: bása básis básipa; ben wear: ben bená bempa; bin hear: bin bińg bimpa; bin pick: bin biná bimpa;
bíŕ milk: bíŕ bíŕe bíŕipa; das sow: dasa dase dasipa; guaf weave: guaf guafe guafipa; hamp load: hamp hampe hampipa; ref cheat: ref refe refipa; rof sweep up: rof rofe rofipa;
hall take: haļ halk halpa; hat bring: hata hes hatipa; hin go: hin hiná himpa; hunn look: hur hurá huppa; ill leave: illa illá illipa; kah die: kah kask kaspa; kun eat: kun kuńg kumpa;
xall strike: xaļ xalk xalpa; xan see: xan xaná xampa; xarr proceed: xarre xarrá xarripa; xul fear: xul xulís xulpa; pál become wet: pála pális pálipa; pir swell: pira piris piripa;
sarr grow up: sarra sarris sarripa; sal stand: sal salís salpa; şáģ pour: şáģ şáģá şáģpa; tamm fall: tamma tammá tammipa; tix place: tix tixá tixpa; tin give: ete tis tifa;
ton hold: to tore topa; túl sit: túļ tús túlpa; bann come: ba bas bafa; mann become: ma mas mafa; kann do: ka kare kappa; dann take away: da dare dappa; pán say: pá páre pápa`;

const verb = (stem: string, gloss: string, imperative: string, past: string, not: string): BrayVerb => ({ latin: `${stem}-ińg`, gloss: `to ${gloss}`, imperative, past, not });
export const brayVerbs: BrayVerb[] = [
  ...list(WITH_A).map(([stem, gloss]) => verb(stem, gloss, `${stem}a`, `${stem}á`, `${stem}ipa`)),
  ...list(PLAIN).map(([stem, gloss]) => verb(stem, gloss, single(stem), `${stem}á`, `${stem}ipa`)),
  ...list(WITH_E).map(([stem, gloss]) => verb(stem, gloss, stem, `${stem}e`, `${stem}pa`)),
  ...list(NASAL).map(([stem, gloss]) => ({ ...verb(stem, gloss, stem, `${stem}á`, `${stem}pa`), latin: `${stem}-ing` })),
  ...list(OTHERS).map(([stem, rest]) => {
    const [gloss, parts] = rest.split(": ");
    const [imperative, past, not] = parts.split(" ");
    return verb(stem, gloss, imperative, past, not);
  }),
];

/** The dictionary's spelling, where it is the same verb written a little differently. */
export const brayAlias: Record<string, string> = {
  "bíŕ-ińg": "bʰíŕ-ińg", "jakk-ińg": "jʰakk-ińg", "larz-ińg": "laŕz-ińg", "guaf-ińg": "guaff-ińg", "xasál-ińg": "xalás-ińg", "traxx-ińg": "tarx-ińg",
  "raģám-ińg": "ruģám-ińg", "xuáh-ińg": "xuá-ińg",
};

/*
  Small words from the same grammar, each read off the page itself: adverbs of time (§393),
  place (§387), "still" (§396), and the prepositions and conjunctions (§§381–383, 436). Only
  what the dictionary did not have, or had with another meaning.
*/
export const brayWords: Array<[latin: string, pos: string, meanings: string, urdu: string, section: number]> = [
  ["begái", "adv.", "tonight", "آج رات", 393], ["enaxo", "adv.", "this year", "اس سال,امسال", 393], ["xado", "adv.", "last year", "پچھلے سال,گزشتہ سال", 393], ["losál", "adv.", "next year", "اگلے سال,آئندہ سال", 393],
  ["mustirxado", "adv.", "year before last", "پچھلے سے پچھلے سال", 393], ["mulxudo", "adv.", "day before yesterday", "پرسوں (گزرا ہوا)", 393], ["kúde", "adv.", "in three days; three days hence", "ترسوں", 393], ["dávadí", "adv.", "today", "آج", 393],
  ["dare nan", "adv.", "night before last", "پرسوں رات", 393], ["hastín", "adv.", "everywhere", "ہر جگہ", 387], ["pentín", "adv.", "elsewhere", "کہیں اور", 387], ["hictín", "adv.", "nowhere", "کہیں نہیں", 387],
  ["anná", "adv.", "still; not yet", "ابھی تک", 396], ["baģair", "prep.", "except; without", "سوائے", 381], ["savá", "prep.", "except", "سوا", 383], ["juániaŧ", "adv.", "properly; well", "اچھی طرح", 386],
  ["deán", "adv.", "by day", "دن کو", 386], ["nanikán", "adv.", "by night", "رات کو", 386],
];

/** Times of day as the texts say them: soba-ná 7 times, şám-aná 15; and şáme, the owner's own word. */
export const timeWords: Array<[latin: string, pos: string, meanings: string, urdu: string]> = [
  ["sobaná", "adv.", "in the morning", "صبح کو"], ["şáme", "adv.", "in the evening", "شام کو"], ["şámaná", "adv.", "in the evening", "شام کو"], ["nemrocná", "adv.", "at noon", "دوپہر کو"],
];
