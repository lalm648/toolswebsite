/* The first words a learner wants, on the phrases page and in the Android app. */
import { urduForMeaning, type TranslatorData } from "../tools/brahui-translate.ts";

export const everydayWords: Array<[heading: string, words: string[]]> = [
  ["Family", ["mother:lumma", "father:báva", "brother:ílum", "sister:íŕ", "son:maļ", "daughter:masiŕ", "husband:ariģ", "grandmother:balla", "grandfather:píra", "child:cuná"]],
  ["Body", ["head:káŧum", "eye:xan", "ear:xaf", "nose:bámus", "mouth:bá", "tongue:duví", "hand:dú", "knee:gođ", "heart:ust", "blood:ditar"]],
  ["Food and water", ["water:dír", "bread:iraģ", "meat:sú", "wheat:xolum", "milk:páļ", "fish:mací", "sweet:hanen", "bitter:xaren"]],
  ["Animals", ["horse:hullí", "donkey:bíş", "camel:huc", "sheep:meļ", "cat:pişşí", "wolf:xarmá", "fox:şok", "bird:cuk", "snake:dúşa"]],
  ["Nature", ["sun:de", "moon:túbe", "rain:pir", "wind:taho", "fire:xáxar", "stone:xal", "mountain:maş", "cloud:jammar"]],
  ["Time", ["today:aeno", "yesterday:daro", "tomorrow:pagga", "day:de", "night:nan", "month:tú", "now:dásá"]],
  ["Colours", ["black:maon", "white:píhun", "red:xísun", "green:xarrun", "yellow:púşkun"]],
  ["Useful words", ["yes:hao", "no:áxá", "what:ant", "who:der", "where:aráŕe", "when:arátam", "why:antae", "good:juán", "name:pin", "house:urá"]],
];

export function resolveEverydayWords(data: TranslatorData) {
  const urdu = new Map(data.urdu.map(([sense, words, headword]) => [`${sense}|${headword}`, words[0]]));
  const checked = new Map(data.checked.map(([at, words]) => [data.entries[at], words]));
  return everydayWords.map(([heading, words]) => ({
    heading,
    rows: words.map((item) => {
      const [english, latin] = item.split(":");
      const entry = data.entries.find((row) =>
        row[0] === latin && row[3].split(/[;,]/).some((sense) => sense.trim().replace(/[!?.]$/, "") === english));
      if (!entry) throw new Error(`Everyday word not in the dictionary: ${item}`);
      const guess = urdu.get(`${english}|${latin}`) ?? urdu.get(`${english}|`) ?? "";
      return { english, latin, script: entry[1], urdu: urduForMeaning(guess, checked.get(entry)) };
    }),
  }));
}
