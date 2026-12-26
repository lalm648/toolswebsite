import { wordByWord } from "./brahui-back.ts";
import type { Match, Translation, WordResult } from "./brahui-translate";

export type SentenceLine = { words: number; known: number; mark: string; other?: WordResult["other"]; latin: string; script: string; byWord: boolean };

/**
 * The chosen words put together, one line for each sentence.
 *
 * A sentence is shown only when every word in it was found. With gaps it would be
 * Urdu and Brahui mixed on one line, which reads like a translation and is not one.
 */
export function sentenceLines(result: Translation, picks: Array<Match | undefined>, toBrahui: boolean): SentenceLine[] {
  const sentences: Array<{ words: number; known: Match[]; first: Match[]; mark: string; other?: WordResult["other"]; back?: WordResult["back"]; commas: Set<Match> }> = [];
  result.words.forEach((word, index) => {
    if (index === 0 || result.words[index - 1].stop !== undefined) sentences.push({ words: 0, known: [], first: [], mark: "", other: word.other, back: word.back, commas: new Set() });
    const now = sentences[sentences.length - 1];
    now.words++;
    if (picks[index]) { now.known.push(picks[index]!); now.first.push(word.matches[0]); }
    if (word.comma && picks[index]) now.commas.add(picks[index]!);
    if (word.stop) now.mark = word.stop;
  });
  return sentences.map(({ words, known, mark, other, back, commas, first }) => {
    const whole = words === known.length;
    const script = whole && toBrahui && known.every((pick) => pick.script);
    const line = (say: (pick: Match) => string, comma: string) => known.map((pick) => say(pick) + (commas.has(pick) ? comma : "")).join(" ");
    /* Brahui read back: all of it in Urdu and in English. Without that it is word by word. */
    const chosen = !toBrahui && whole && known.every((pick, index) => pick === first[index]) ? back : undefined;
    const each = !toBrahui && whole && known.length ? wordByWord(known) : undefined;
    const urdu = chosen?.urdu ?? each?.urdu;
    return {
      words, known: known.length, mark, other: whole ? other : undefined,
      latin: whole ? (toBrahui ? line((pick) => pick.latin, ",") : chosen?.english ?? each?.english ?? "") + mark : "",
      script: script || urdu ? (urdu ?? line((pick) => pick.script, "،")) + (mark === "?" ? "؟" : mark ? "۔" : "") : "",
      /* One word alone is only its meaning. */
      byWord: !toBrahui && words > 1 && !(chosen?.english && (chosen.urdu || !urdu)),
    };
  });
}
