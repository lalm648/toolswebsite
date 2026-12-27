/*
  Everyday phrases, settled with the owner on the "Please check" page, 26 December 2026.

  A phrase is matched whole, before the translator takes a sentence apart, because people
  do not say these word by word. `typed` is exactly what the owner wrote; the spelling
  beside it is the one the source texts use. Without `typed`, the owner chose or left
  standing what the texts or the app already had. "I have a fever" is not here yet: its
  word (typed "illh") is in no source, so its spelling is still to be asked.
*/
export type Phrase = { en: string[]; ur: string[]; brahui: string[]; typed?: string };

export const phrases: Phrase[] = [
  { en: ["how are you"], ur: ["آپ کیسے ہیں", "تم کیسے ہو"], brahui: ["ní amar us"] },
  { en: ["I am fine", "I am well"], ur: ["میں ٹھیک ہوں"], brahui: ["í juán uŧ"], typed: "I jowan ot" },
  { en: ["welcome"], ur: ["خوش آمدید"], brahui: ["ba xaeraŧ"] },
  { en: ["goodbye"], ur: ["خدا حافظ"], brahui: ["xudá háfiz"] },
  { en: ["peace be upon you", "hello", "hi", "greetings"], ur: ["السلام علیکم"], brahui: ["salám alek", "salám alekum"] },
  { en: ["and upon you peace"], ur: ["وعلیکم السلام"], brahui: ["válekum salám"] },
  { en: ["God be with you"], ur: ["اللہ آپ کے ساتھ ہو"], brahui: ["alláh madat ná"] },
  // The owner, in chat on 27 December 2026: "mannning kake" and "maning kappak". The texts: ant mannińg kek? "what can happen?", and mannińg kek "it may be", seven times.
  // Bray, 1934: kasas neton mon-pa-mon mannińg kappak, "no one can stand up to you".
  { en: ["possible", "it is possible", "it's possible", "can be", "it can be"], ur: ["ممکن", "ممکن ہے", "ہو سکتا ہے"], brahui: ["mann-ińg ke-k"] },
  { en: ["impossible", "it is impossible", "it's impossible", "not possible", "it is not possible", "cannot be", "can not be", "it cannot be"], ur: ["ناممکن", "ناممکن ہے", "ممکن نہیں", "ممکن نہیں ہے", "نہیں ہو سکتا"], brahui: ["mann-ińg ka-ppak"] },
  { en: ["God willing"], ur: ["ان شاء اللہ"], brahui: ["inşálá"] },
  { en: ["congratulations"], ur: ["مبارک ہو"], brahui: ["mubárak mar-e ne"], typed: "mubarak marene" },
  // The texts: kaná randaŧ barisa kareka, he kept following me; hin randaŧ tá, follow them!
  { en: ["follow me"], ur: ["میرے پیچھے پیچھے آؤ"], brahui: ["kan-á rand-aŧ bar"] },
  { en: ["see you tomorrow"], ur: ["کل ملیں گے"], brahui: ["pagga mill-ina"], typed: "pagga millina" },
  { en: ["thank you", "thanks", "thank you very much", "many thanks"], ur: ["شکریہ"], brahui: ["minnatvár"], typed: "minnatwar" },
  { en: ["excuse me", "I am sorry", "sorry", "forgive me"], ur: ["معاف کریں"], brahui: ["başx-is"], typed: "bushxis" },
  { en: ["do you speak Brahui"], ur: ["کیا آپ براہوی بولتے ہیں"], brahui: ["ní bráhuí pá-sa", "ní bráhuí hít ke-sa"], typed: "ni brahui pasa or ni brahui heet kesa" },
  { en: ["I speak Brahui"], ur: ["میں براہوی بولتا ہوں"], brahui: ["í bráhuí pá-va", "í bráhuí ke-va"], typed: "i brahui pawa, or i brahui keva" },
  { en: ["what is this"], ur: ["یہ کیا ہے"], brahui: ["dá ant-as e"], typed: "da ant ase" },
  { en: ["what do you call this in Brahui"], ur: ["اسے براہوی میں کیا کہتے ہیں"], brahui: ["dád-e bráhuí-ŧí ant pá-ra"], typed: "dade brahui ti ant para" },
  { en: ["I understand", "I understood"], ur: ["میں سمجھ گیا"], brahui: ["í po mass-uŧ"], typed: "i po massot" },
  { en: ["I don't understand", "I didn't understand"], ur: ["میں نہیں سمجھا"], brahui: ["í po ma-tavaŧ"], typed: "i po matawt" },
  { en: ["say it again"], ur: ["پھر سے کہیں"], brahui: ["padí pár"], typed: "phadi paar or paar" },
  { en: ["speak slowly"], ur: ["آہستہ بولیں"], brahui: ["áhista pár"] },
  { en: ["come in"], ur: ["اندر آئیں", "اندر آؤ"], brahui: ["tahŧí bar"], typed: "teti bar" },
  { en: ["sit down"], ur: ["بیٹھ جائیں", "بیٹھ جاؤ"], brahui: ["túļ"] },
  { en: ["come and sit", "come and sit down"], ur: ["آئیں بیٹھیں", "آؤ بیٹھو"], brahui: ["bar túļ"], typed: "bar tul" },
  { en: ["where are you going"], ur: ["آپ کہاں جا رہے ہیں", "تم کہاں جا رہے ہو"], brahui: ["ní aráŕe ká-sa", "ní aráŕe hin-issa us"], typed: "ni is in begining" },
  { en: ["let's go"], ur: ["چلیں", "چلو"], brahui: ["ká-n", "kán-bo"] },
  { en: ["go slowly"], ur: ["آہستہ چلیں", "آہستہ چلو"], brahui: ["karár hin", "madán hin"], typed: "karar in or mada in" },
  { en: ["hurry up", "hurry"], ur: ["جلدی کریں", "جلدی کرو"], brahui: ["zú kar"], typed: "zoo kar or zoo kar" },
  { en: ["stand up"], ur: ["کھڑے ہو جائیں", "کھڑے ہو جاؤ"], brahui: ["jik sal"], typed: "jhikk sall, jhik mean stand" },
  { en: ["stop here", "wait here"], ur: ["یہاں رکیں", "یہاں رکو"], brahui: ["dáŕe sal"] },
  { en: ["eat with us"], ur: ["ہمارے ساتھ کھائیں", "ہمارے ساتھ کھاؤ"], brahui: ["nan-ton iraģ kun"], typed: "nan ton irag kon" },
  { en: ["I have eaten"], ur: ["میں نے کھا لیا"], brahui: ["í kuńg-uŧ"], typed: "i kongot ak" },
  { en: ["I have two children"], ur: ["میرے دو بچے ہیں"], brahui: ["kan-e irá zehzád ar-e", "kan-e irá cuná ar-e"], typed: "correct cuna can be used too" },
  { en: ["how many children do you have"], ur: ["آپ کے کتنے بچے ہیں"], brahui: ["ná aŧ cuná o"], typed: "naa att cuna o" },
  { en: ["how old are you"], ur: ["آپ کی عمر کتنی ہے"], brahui: ["ná umar axxas e"], typed: "naa umar axas e" },
  { en: ["are you married"], ur: ["کیا آپ شادی شدہ ہیں"], brahui: ["ní barámí us"], typed: "ni barami os" },
  { en: ["open the door"], ur: ["دروازہ کھولیں", "دروازہ کھولو"], brahui: ["darváza-e mal", "darga-e mal"], typed: "darwaza or darga e mall" },
  { en: ["close the door"], ur: ["دروازہ بند کریں", "دروازہ بند کرو"], brahui: ["darváza-e band ka", "darga-e band ka"], typed: "darwaza or darga e band ka" },
  { en: ["I am tired"], ur: ["میں تھک گیا ہوں"], brahui: ["í dam dareńg-ánuŧ"], typed: "i dam darengan ot" },
  { en: ["my head hurts", "I have a headache"], ur: ["میرے سر میں درد ہے"], brahui: ["kan-á káŧum-aŧí xaļ e"], typed: "kana kaatom ti xall e" },
  { en: ["call the doctor"], ur: ["ڈاکٹر کو بلائیں", "ڈاکٹر کو بلاؤ"], brahui: ["đáksar-e xuáif"], typed: "daksar e xuahif" },
  { en: ["help me"], ur: ["میری مدد کریں", "میری مدد کرو"], brahui: ["kan-á madat kar"], typed: "kana not kane" },
  { en: ["how much is this"], ur: ["یہ کتنے کا ہے"], brahui: ["dá ná bahá ant e", "dá aŧŧ-áŧ e"] },
  { en: ["make it cheaper"], ur: ["سستا کریں", "سستا کرو"], brahui: ["arzán kar"], typed: "arzan kar" },
  { en: ["I like it"], ur: ["مجھے پسند ہے"], brahui: ["kan-e xuaş e"], typed: "kane xuash e" },
  { en: ["give it to me"], ur: ["مجھے دیں", "مجھے دو"], brahui: ["kan-e et"], typed: "kane et" },
  { en: ["what time is it"], ur: ["کیا وقت ہوا ہے"], brahui: ["ŧem axxas e", "aŧ baja e"], typed: "time axas e or att baja e" },
  { en: ["I will come in the evening"], ur: ["میں شام کو آؤں گا"], brahui: ["í şám-e bar-eva"], typed: "sham e bareva" },
  { en: ["i have a fever", "i have fever"], ur: ["مجھے بخار ہے"], brahui: ["kan-e iļ e"], typed: "kane illh e with uniq brahui sound" },
  { en: ["it is cold"], ur: ["سردی ہے"], brahui: ["yax e"], typed: "yax e" },
  { en: ["it is hot"], ur: ["گرمی ہے"], brahui: ["básuní e"], typed: "basoni e" },
  { en: ["it is raining"], ur: ["بارش ہو رہی ہے"], brahui: ["pʰir kar-sá e"], typed: "phir kar sae" },
  { en: ["I love you"], ur: ["میں تم سے پیار کرتا ہوں", "میں تم سے پیار کرتی ہوں"], brahui: ["í ne-ton mehr ke-va"], typed: "i neton mehar keva" },
  { en: ["I miss you"], ur: ["تمہاری یاد آتی ہے"], brahui: ["ná yát bar-ek kan-e"], typed: "na yaat barek kane" },
  { en: ["don't be afraid"], ur: ["ڈرو مت", "مت ڈرو"], brahui: ["xul-pa"] },
  { en: ["don't cry"], ur: ["رو مت", "مت رو"], brahui: ["hoģ-ipa"], typed: "hoghipa" },
  { en: ["don't do that"], ur: ["ایسا مت کرو"], brahui: ["don ka-ppa"], typed: "don kappa" },
  { en: ["be quiet"], ur: ["چپ رہو"], brahui: ["cup mar"], typed: "cup mar" },
  { en: ["what happened"], ur: ["کیا ہوا"], brahui: ["ant mas"] },
  { en: ["okay"], ur: ["ٹھیک ہے"], brahui: ["saí e"] },
  { en: ["no problem"], ur: ["کوئی بات نہیں"], brahui: ["hicc-o hít-as af"], typed: "hic o heet as aff" },
  // The grammar questions, the same day. Spelled as the texts spell the same words.
  { en: ["even if I die"], ur: ["چاہے میں مر جاؤں"], brahui: ["kah-ev ham"] },
  { en: ["although he is sick he came"], ur: ["حالانکہ وہ بیمار ہے وہ آیا"], brahui: ["o bímár e ham bas", "o bímár e ham bass-ak"], typed: "O bemare hamm bass, or bassak" },
  { en: ["both you and I"], ur: ["تم اور میں دونوں"], brahui: ["í o ní haŕtomá-k"], typed: "i O ni arthomak" },
  { en: ["I will have come", "I will have arrived"], ur: ["میں آ چکا ہوں گا", "میں پہنچ چکا ہوں گا"], brahui: ["í sar mar-oŧ"], typed: "I sar marot" },
  { en: ["having eaten he went", "he ate and went"], ur: ["وہ کھا کر گیا"], brahui: ["o kuńg-ak hin-á"], typed: "O kungak hina" },
  { en: ["the one who eats"], ur: ["کھانے والا"], brahui: ["kun-ok-á"], typed: "konoka" },
];
