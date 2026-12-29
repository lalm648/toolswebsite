/*
  Small words of Brahui as "Brahui Texts" glosses them, word under word, for reading Brahui only.
  Counted 26 December 2026 in its 3,594 glossed sentences. None of these changes what an English
  or an Urdu word gives: the dictionary leaves them out, or has another word that looks the same.
*/
export const readings: Array<[latin: string, english: string, urdu: string, glossed: string]> = [
  ["ta", "his, her, its; him, her, it", "اس کا", "3SG, 318 times, leaning on the word before it"], ["te", "his, her, its; him, her, it", "اس کا", "3SG, 68 times"], ["ti", "his, her, its; him, her, it", "اس کا", "3SG, 7 times"],
  ["tá", "their; them", "ان کا", "3PL, 112 times"],
  ["are", "is; there is", "ہے", "be-PRS.3SG, 47 times; husband twice"], ["assura", "were; used to be", "تھے", "COP-IPF.3PL, 30 times"], ["assak", "was", "تھا", "COP-PST.3SG, 7 times"], ["am", "too", "بھی", "too, 14 times"],
  ["dáná", "of this; his, her, its", "اس کا", "this-GEN 25 times, he- and she-GEN 9; wise twice"], ["dáde", "this; him, her", "اسے", "this-D/A 21 times, he- and she-D/A 12; look! once"],
  ["e", "is", "ہے", "COP.PRS.3SG, 423 times of 454"],
  ["nume", "you (several people)", "تم لوگوں کو", "2PL-D/A, 15 times"], ["kanton", "with me", "میرے ساتھ", "1SG-COM, 11 times"], ["neto", "with you", "تمہارے ساتھ", "2SG-COM, 9 times"], ["kanki", "for me", "میرے لیے", "1SG-BEN, 4 times"],
  ["ariŧ", "two", "دو", "asiŧ ariŧ, one or two, in Barjasteh Delforooz 2020"],
  ["de", "day", "دن", "day 39 times, sun 9; who 11, before a verb"], ["vá", "again; then", "پھر", "again 6 times, then 3; never once"],
];

/*
  Written without vowel marks, several words look the same. Inside a sentence the texts mean this one:
  اس is as "was" 265 times and us "you are" 65; تو is to "then" 136 and tú "month" 6; مس is mas "became" 190 and mus "before" once.
*/
export const written: Record<string, string> = {
  اس: "as", تہ: "ta", مس: "mas", تو: "to", نے: "ne", اف: "af", ہچ: "hic", وارس: "váras", مسٹ: "massuŧ", بسٹ: "bassuŧ", بسوٹ: "bassuŧ", مسوٹ: "massuŧ", کنتو: "kanto", کنتون: "kanton", دون: "don", مشتا: "maştá", چٹ: "caŧ",
  مرو: "maro", پر: "pur", ننتون: "nanton", خلکنا: "xalkaná", بسن: "bassun", جوان: "juán", جوانو: "juáno",
};
