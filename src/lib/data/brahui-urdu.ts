/*
  Urdu for the English meanings the Brahui glossary uses.

  The source book glosses Brahui in English only, so these are NOT from it. They
  were written for this site, one line per English sense, and the page says so.
  The left side must match a sense in the lexicon exactly: a line that matches
  nothing would be dead weight, and tests/brahui-translator.test.mjs fails on it.

  `spring=hatam` pins a line to one headword, for English words with two meanings
  that Urdu keeps apart: بہار is the season, never the spring water comes from. A word with
  a line of its own does not take the general one. A verb takes "to run" before "run",
  even where its gloss is only "run".

  Below #later are the meanings the owner asked for on 26 December 2026, for every word that had
  no Urdu: written from the English gloss, not yet read by them. They fill gaps, and never put
  another Brahui word before the one an earlier line gives. The last 3,600 or so, each pinned to its
  word, are for the words of Bray's dictionary of 1934, written by an AI on 27 December 2026 and not
  read by a speaker.
*/
export const urduMeanings = `
she|وہ
he|وہ
it|یہ,وہ
and|اور
this|یہ,اس
that|وہ,اس
they|وہ,وہ لوگ
those|وہ,ان
these|یہ,ان
I|میں
you|تم,آپ,تو
shirt|قمیض,قمیص
king|بادشاہ
owner|مالک
bridegroom|دولہا,دلہا
bride|دلہن
to go|جانا
to come|آنا
to become|ہونا,بننا
to see|دیکھنا
to give|دینا
to take|لینا
to eat|کھانا
to do|کرنا
to make|بنانا
to say|کہنا,بولنا
to hear|سننا
to ask|پوچھنا
to put|رکھنا
to leave|چھوڑنا
to stand|کھڑا ہونا
to sit|بیٹھنا
to sleep|سونا
to climb|چڑھنا
to bring|لانا
to fall|گرنا
to pull|کھینچنا
to strike|مارنا
to kill|قتل کرنا,مار ڈالنا
to die|مرنا
to know|جاننا
to understand|سمجھنا
to think|سوچنا
to read|پڑھنا
teach|پڑھانا,سکھانا
to write|لکھنا
to laugh|ہنسنا
to cry|رونا
to run away|بھاگنا
to open|کھولنا
to close|بند کرنا
to wash|دھونا
to break|توڑنا,ٹوٹنا
to tie|باندھنا
to search|ڈھونڈنا,تلاش کرنا
to return|واپس آنا,لوٹنا
to arrive|پہنچنا
to send|بھیجنا
to hide|چھپانا
to show|دکھانا
to want|چاہنا
to burn|جلنا
to flow|بہنا
to jump|کودنا
to move|ہلنا
to tremble|کانپنا
to lie down|لیٹنا
to forgive|معاف کرنا
to put on|پہننا
to pour|ڈالنا
to meet|ملنا
to shake|ہلانا
to prepare|تیار کرنا
to lose|کھونا,ہارنا
to live|رہنا
to enter|داخل ہونا
to swell|سوجنا
to bark|بھونکنا
to bite|کاٹنا
to pick up|چننا,اٹھانا
to tell|بتانا
to speak|بولنا
to dig|کھودنا
to win|جیتنا
to sew|سینا
to weave|بننا
to count|گننا
to walk around|گھومنا
to shiver|کانپنا
buy|خریدنا
sell|بیچنا
start|شروع
begin|شروع کرنا
call|آواز,پکار
then|پھر,تب
now|اب,ابھی
why|کیوں
what|کیا
who|کون
where|کہاں
when|کب
how|کیسے,کس طرح
how much|کتنا
how many|کتنے
which|کون سا,کونسا
here|یہاں,ادھر
there|وہاں,ادھر
from here|یہاں سے
from there|وہاں سے
from where|کہاں سے
this way|اس طرح
like this|ایسے,ایسا
because|کیونکہ
because of|کی وجہ سے
but|لیکن,مگر
or|یا
if|اگر
yes|ہاں,جی ہاں
no|نہیں
not|نہیں,نہ
all|سب,تمام,سارا
every|ہر
everyone|ہر کوئی,سب لوگ
someone|کوئی
something|کچھ
nothing|کچھ نہیں
some|کچھ,چند
much|زیادہ,بہت
very much|بہت,بہت زیادہ
a little|تھوڑا,تھوڑا سا
more|مزید,اور زیادہ
enough|بس,کافی
only|صرف
again|دوبارہ,پھر سے
always|ہمیشہ
never|کبھی نہیں
sometimes|کبھی کبھی
suddenly|اچانک
quickly|جلدی,جلد
slowly|آہستہ
maybe|شاید
certainly|ضرور,یقینا
together|ساتھ,اکٹھے
until|تک
without|بغیر
before|پہلے
after|بعد
near|قریب,پاس,نزدیک
far|دور
above|اوپر
below|نیچے
down|نیچے
inside|اندر
outside|باہر
in front|سامنے
back=baj|پیٹھ,کمر
back=padí|پیچھے
middle|درمیان,بیچ
side|طرف,جانب
right=rástíko|دایاں
straight|سیدھا
today|آج
yesterday|کل
tomorrow|کل,آنے والا کل
last night|کل رات
day|دن
night|رات
at night|رات کو
midnight|آدھی رات
morning|صبح
evening|شام
time|وقت
month|مہینہ,ماہ
year|سال
week|ہفتہ
Friday|جمعہ
Saturday|ہفتہ,سنیچر
every day|ہر روز,روزانہ
moment|لمحہ,پل
early|سویرے,جلدی
sun|سورج
moon|چاند
sky|آسمان
cloud|بادل
rain|بارش
wind|ہوا
snow|برف
ice|برف
storm|طوفان
rainbow|قوس قزح,دھنک
sunrise|طلوع آفتاب
shadow|سایہ
darkness|اندھیرا,تاریکی
dark|اندھیرا,تاریک
light|روشنی
winter|سردی,سردیاں
summer|گرمی,گرمیاں
spring=hatam|بہار
autumn|خزاں
heat|گرمی
coldness|ٹھنڈ
water|پانی
fire|آگ
smoke|دھواں
ash|راکھ
stone|پتھر
mountain|پہاڑ
river|دریا
river bank|دریا کا کنارہ
pond|تالاب
ground|زمین
earth|زمین
dust|گرد,دھول
road|راستہ,سڑک
bridge|پل
jungle|جنگل
tree|درخت
branch|شاخ,ٹہنی
leaf|پتا,پتہ
root|جڑ
flower|پھول
grass|گھاس
bush|جھاڑی
seed|بیج
firewood|لکڑی,ایندھن
charcoal|کوئلہ
field|کھیت,میدان
garden|باغ
wheat|گندم
grain|اناج,دانہ
rice|چاول
bread|روٹی
meal|کھانا
dough|گندھا ہوا آٹا
meat|گوشت
milk|دودھ
butter|مکھن
salt|نمک
raw sugar|گڑ
sweet|میٹھا
tea|چائے
egg|انڈا,انڈہ
fruit|پھل
grape|انگور
oil|تیل
hunger|بھوک
hungry|بھوکا
thirst|پیاس
thirsty|پیاسا
mother|ماں,امی,والدہ
father|باپ,ابو,والد
parents|ماں باپ,والدین
brother|بھائی
sister|بہن
son|بیٹا
daughter|بیٹی
child|بچہ
baby|بچہ,ننھا
boy|لڑکا
man|آدمی,مرد
woman|عورت
husband|شوہر,خاوند
wife|بیوی
grandmother|دادی,نانی
grandfather|دادا,نانا
aunt|پھوپھی,خالہ
uncle|چچا
maternal uncle|ماموں
son-in-law|داماد
father-in-law|سسر
friend|دوست,یار
friendship|دوستی
enemy|دشمن
guest|مہمان
person|شخص,انسان
people|لوگ
family|خاندان,کنبہ
village|گاؤں
city|شہر
country|ملک
youth|جوانی,نوجوان
old woman|بوڑھی عورت,بڑھیا
old age|بڑھاپا
orphan|یتیم
widow|بیوہ
wedding|شادی
marriage|شادی,نکاح
engagement|منگنی
name|نام
head|سر
hair|بال
face|چہرہ,منہ
forehead|پیشانی,ماتھا
eye|آنکھ
ear|کان
nose|ناک
mouth|منہ
tongue|زبان
lip|ہونٹ
tooth|دانت
throat|گلا,حلق
neck|گردن
shoulder|کندھا
arm|بازو
hand|ہاتھ
finger|انگلی
fingernail|ناخن
chest|سینہ,چھاتی
heart|دل
liver|جگر
lung|پھیپھڑا
kidney|گردہ
belly|پیٹ
leg|ٹانگ
knee|گھٹنا
foot|پاؤں,پیر
skin|کھال,جلد
blood|خون,لہو
brain|دماغ,مغز
tear|آنسو
sweat|پسینہ
moustache|مونچھ
body|جسم,بدن
life|زندگی,جان
breath|سانس
death|موت
sick|بیمار
healthy|صحت مند,تندرست
pain|درد
health|صحت
animal|جانور
horse|گھوڑا
donkey|گدھا
camel|اونٹ
cow|گائے
bull|بیل
she goat|بکری
sheep|بھیڑ
lamb|میمنہ,بھیڑ کا بچہ
ram|مینڈھا,دنبہ
dog|کتا
cat|بلی
wolf|بھیڑیا
fox|لومڑی
deer|ہرن
monkey|بندر
mouse|چوہا
bird|پرندہ,چڑیا
crow|کوا
cock|مرغا
hen|مرغی
frog|مینڈک
snake|سانپ
fly=híļ|مکھی
butterfly|تتلی
locust|ٹڈی
louse|جوں
horn=marģ|سینگ
tail|دم
flock|ریوڑ
shepherd|چرواہا
house|گھر,مکان
home|گھر
room|کمرہ
door|دروازہ
wall|دیوار
roof|چھت
tent|خیمہ
hut|جھونپڑی
bed|چارپائی,بستر
pillow|تکیہ
quilt|رضائی,لحاف
carpet|قالین
curtain|پردہ
mirror|آئینہ,شیشہ
comb|کنگھی
lamp|چراغ
rope|رسی
needle|سوئی
button|بٹن
clothes|کپڑے
shoe|جوتا
sandal|چپل
cap|ٹوپی
shawl|چادر,شال
handkerchief|رومال
ring=callav|انگوٹھی
bucket|بالٹی
bottle|بوتل
bowl|پیالہ
spoon|چمچ
knife|چاقو,چھری
sword|تلوار
gun|بندوق
bullet|گولی
stick|لاٹھی,ڈنڈا
bag|تھیلا
gold|سونا
silver|چاندی
money|پیسہ,پیسے,رقم
rupee|روپیہ
price|قیمت
wages|مزدوری,اجرت
work|کام
shop|دکان
market|بازار
school|اسکول,سکول
teacher|استاد
doctor|ڈاکٹر
soldier|سپاہی
thief|چور
judge|جج,قاضی
letter|خط
paper|کاغذ
book|کتاب
story|کہانی,قصہ
news|خبر,خبریں
message|پیغام
song|گانا,گیت
word|لفظ
words|باتیں,الفاظ
voice|آواز
question|سوال
reply|جواب
truth|سچ,سچائی
lie|جھوٹ
thought|خیال,سوچ
idea|خیال
dream|خواب
sleep|نیند
love|محبت,پیار
hope|امید
fear|خوف,ڈر
anger|غصہ
joy|خوشی
happiness|خوشی
sorrow|غم,دکھ
worry|فکر,پریشانی
laughter|ہنسی
silence|خاموشی
beauty|خوبصورتی,حسن
poverty|غربت
power|طاقت,قوت
help|مدد
gift|تحفہ
thing|چیز
place|جگہ
mistake|غلطی
journey|سفر
battle|جنگ,لڑائی
peace|امن,سلامتی
prayer|دعا
prayer=numáz|نماز
God|خدا,اللہ
world|دنیا
good|اچھا,اچھی
bad|برا,خراب
big|بڑا,بڑی
small|چھوٹا,چھوٹی
new|نیا,نئی
old|پرانا,پرانی
long|لمبا,لمبی
high|اونچا,بلند
deep|گہرا
heavy|بھاری
expensive|مہنگا
hot|گرم
cold|ٹھنڈا,سرد
cool|ٹھنڈا
dry|خشک,سوکھا
wet|گیلا
hard|سخت
soft|نرم
clean|صاف
dirty|گندا
full|بھرا ہوا,بھرا
empty|خالی
open|کھلا
closed|بند
bitter|کڑوا
black|کالا,سیاہ
white|سفید
red|لال,سرخ
green|سبز,ہرا
blue|نیلا
yellow|پیلا,زرد
beautiful|خوبصورت,حسین
happy|خوش
sad|اداس,غمگین
poor|غریب
rich|امیر,مالدار
strong|مضبوط
weak|کمزور
brave|بہادر
wise|عقلمند,دانا
mad|پاگل,دیوانہ
blind|اندھا
deaf|بہرا
lazy|سست
alone|اکیلا,تنہا
free|آزاد
helpless|بے بس,لاچار
angry|ناراض,غصے میں
to be tired|تھکنا,تھکا ہوا
awake|جاگتا,بیدار
one|ایک
two|دو
three|تین
four|چار
five|پانچ
six|چھ,چھے
seven|سات
eight|آٹھ
ten|دس
twenty|بیس
forty|چالیس
hundred|سو
half|آدھا
first|پہلا
second=iraŧŧamíko|دوسرا
third|تیسرا
fourth|چوتھا
fifth|پانچواں
both|دونوں
other|دوسرا,اور
each other|ایک دوسرے
nine|نو
eleven|گیارہ
twelve|بارہ
fifty|پچاس
sixty|ساٹھ
seventy|ستر
eighty|اسی
ninety|نوے
thousand|ہزار
Sunday|اتوار
Monday|سوموار,پیر
Tuesday|منگل
Wednesday|بدھ
Thursday|جمعرات
onion|پیاز
potato|آلو
apple|سیب
watermelon|تربوز
lentils|دال
yoghurt|دہی
farmer|کسان
mosque|مسجد
hospital|ہسپتال,اسپتال
table|میز
chair|کرسی
key|چابی
lock|تالا
pen|قلم
star|ستارہ,تارا
sand|ریت
fish|مچھلی
rabbit|خرگوش
pigeon|کبوتر
colour|رنگ
pink|گلابی
language|زبان
thank you|شکریہ
God willing|انشاءاللہ
to work|کام کرنا
to talk|بات کرنا
to begin|شروع کرنا
to help|مدد کرنا
to remember|یاد کرنا
to try|کوشش کرنا
to travel|سفر کرنا
to take up|اٹھانا
just|بس
future|مستقبل
lady|خاتون,بی بی
fairy|پری
sound|آواز
mind|ذہن
next|اگلا,اگلی
palace|محل
cover|ڈھکن
sir|جناب,صاحب
okay|ٹھیک,ٹھیک ہے
minister|وزیر
dear|پیارا,پیاری
to drop|گرانا
to come out|نکلنا,باہر آنا
kingdom|سلطنت,بادشاہت
fever|بخار
giant|دیو
corner|کونا,کونہ
gate|پھاٹک
town|قصبہ,شہر
condition|شرط
piece|ٹکڑا,ٹکڑے
to pass|گزرنا
society|معاشرہ,سماج
totally|بالکل
whole|پورا,پوری,پورے
log|لکڑی
share|حصہ
order|حکم
young person|نوجوان
look|نظر
situation|حالت,صورتحال
complete|مکمل
such a|ایسا,ایسی
forward|آگے
later|بعد میں
fight|لڑائی,جھگڑا
to reach|پہنچنا
meeting|ملاقات,اجلاس
shout|چیخ
grief|غم,دکھ
that way|اس طرف
spread|پھیلا ہوا
footstep|قدم
going|جا رہا
self|خود
instead of|کی جگہ,کے بجائے
afterwards|بعد میں
attention|توجہ,دھیان
decision|فیصلہ
so and so|فلاں
safe|محفوظ
advice|مشورہ,نصیحت
consciousness|ہوش
fast|تیز
way|طریقہ,طرح
merchant|تاجر,سوداگر
total|کل
former|سابق
mounted|سوار
finally|آخرکار
flight|پرواز,اڑان
kind|قسم
exactly|عین
faith|ایمان,عقیدہ
parrot|طوطا
in future|آئندہ
load|بوجھ
barber|حجام,نائی
powerful|طاقتور,زورآور
promise|وعدہ
compelled|مجبور
escape|فرار
vehicle|گاڑی
care|خیال,پروا
tight|تنگ
human|انسان,انسانی
regret|افسوس
heaven|جنت
wrong|غلط
bundle|گٹھڑی
luck|قسمت,نصیب
run|دوڑ
step|قدم
spirit|روح
feeling|احساس
tailor|درزی
aged|بوڑھا,بوڑھے
sacrifice|قربانی
smell|بو,خوشبو
hurry|جلدی
affected|متاثر
gathering|محفل,اجتماع
beforehand|پہلے سے
worried|پریشان,فکرمند
viewpoint|نقطہ نظر
extremely|انتہائی,بے حد
sense|سمجھ
eventually|آخر,بالآخر
smile|مسکراہٹ
clue|سراغ
area|علاقہ
around|آس پاس,ارد گرد
once|ایک بار,ایک دفعہ
several|کئی
last|آخری
permission|اجازت
well done|شاباش
poem|نظم,شعر
birth|پیدائش
unexpected|غیر متوقع
change|تبدیلی
greeting|سلام
delay|دیر,تاخیر
victim|شکار
ruins|کھنڈر
unhappy|ناخوش
fierce|تیز
protection|حفاظت,تحفظ
absolutely|قطعی,قطعا
beginning|آغاز,ابتدا
holy|پاک,مقدس
quiet|چپ,خاموش
until now|اب تک
handle=marģ|دستہ
surprised|حیران
state|حال
account|حساب
waiting|انتظار
qur'an|قرآن
desire|خواہش
leave|چھٹی
scene|منظر
helplessness|بے بسی
kiss|بوسہ
kick|لات
punishment|سزا
push|دھکا
to sow seeds|بونا
clock|گھڑی,گھنٹہ
labor|مزدوری
otherwise|ورنہ
dance|ناچ,رقص
to guard|حفاظت کرنا
wonderful|عجیب,کمال
comfort|آرام,سکون
instead|بجائے
except|سوائے,علاوہ
fun|مزہ
to finish|ختم کرنا
all day|سارا دن,دن بھر
drum|ڈھول
group|گروہ
prophet|نبی,رسول,پیغمبر
intention|ارادہ,نیت
injured|زخمی
innocent|معصوم,بے گناہ
nature|قدرت,فطرت
to obey|ماننا
distance|فاصلہ,دوری
good deed|نیکی
business|کاروبار
arrow|تیر
equal|برابر
distribute|تقسیم
difficulty|مشکل
hole|سوراخ
stream|ندی
minute|منٹ
congratulation|مبارک,مبارکباد
favorite|پسندیدہ
plan|منصوبہ
may peace be upon you|السلام علیکم
hobby|شوق
chief|سردار
successful|کامیاب
personality|شخصیت
finished|ختم
murder|قتل
alive|زندہ
immediately|فورا
bicycle|سائیکل
relative|رشتہ دار
trick|چال
season|موسم
to hang|لٹکنا
play|کھیل
if only|کاش
test|امتحان
oath|قسم
effort|کوشش
goal|مقصد
male|نر
sign|نشانی,علامت
damage|نقصان
old-man|بوڑھا آدمی
generation|نسل
present|موجود,حاضر
tune|دھن
hard work|محنت
hug|گلے
abuse|گالی
destruction|تباہی
to shine|چمکنا
fourteen|چودہ
fountain|چشمہ
to destroy|تباہ کرنا
crooked|ٹیڑھا
corpse|لاش
choice|انتخاب
so much|اتنا,اتنی,اتنے
therefore|اس لیے,لہذا
flame|شعلہ
document|دستاویز
support|سہارا
property|جائیداد
clear|واضح
drama|ڈراما,ڈرامہ
unlucky|بدنصیب
trade|تجارت
service|خدمت
justice|انصاف
fault|قصور,عیب
action|عمل
accepted|منظور,قبول
hidden|چھپا ہوا
busy|مصروف
learned man|عالم
tobacco|تمباکو
line|لکیر,قطار
medicine|دوا,دوائی
honor|عزت
loss|گھاٹا
attempt|کوشش
separate|الگ,جدا
swing|جھولا
size|ناپ,سائز
importance|اہمیت
destiny|تقدیر
dirt|مٹی
forever|ہمیشہ کے لیے
all night|ساری رات,رات بھر
midday|دوپہر
prince|شہزادہ
hunting|شکار
so that|تاکہ
asleep|سویا ہوا
tomb|مقبرہ,قبر
circle|دائرہ
office|دفتر
theft|چوری
female|مادہ
interest|دلچسپی
really|واقعی,سچ مچ
pocket|جیب
value|قدر
luggage|سامان
festival|میلہ
crowd|ہجوم,بھیڑ بھاڑ,رش
fist|مٹھی
employment|نوکری,ملازمت
leader|رہنما,لیڈر
game|کھیل
crown|تاج
speech|تقریر
tribe|قبیلہ
trouble|تکلیف,مصیبت
public|عوام
children|بچے
comfortable|آرام دہ
to hate|نفرت کرنا
to drink|پینا
we|ہم
Brahui|براہوی,براہوئی
justice=adal|عدل,انصاف
human=ádamí|آدمی,انسان,انسانی
human=ádamzát|آدم زاد,انسان,انسانی
fault=aeb|عیب,قصور
sense=áfáx|ہوش
sense=apáx|ہوش
sense=sár|ہوش,حواس
sense=ceŧ|ہوش
relative=birádarí|برادری,رشتہ دار
time=daor|دور,زمانہ,وقت
gate=darga|دروازہ,پھاٹک
light=đíva|دیا,روشنی
light=đívá|دیا,روشنی
lie=droģ|جھوٹ,دروغ
lie=duroģ|جھوٹ,دروغ
honor=ģaerat|غیرت,عزت
choice=gicen|چنا ہوا,منتخب
tent=gidán|گدان,خیمہ
thought=gumán|گمان,خیال,سوچ
prophet=hazrat|حضرت,نبی,پیغمبر,رسول
interest=hiŕs|حرص,لالچ
desire=lálec|لالچ,خواہش
interest=mafád|مفاد
interest=xuást|غرض,مفاد
promise=ikrár|اقرار,وعدہ
feeling=jaoza|جذبہ,احساس
gathering=kacárí|کچہری,محفل,اجتماع
judge=kází|قاضی,جج
story=kissa|قصہ,کہانی
story=nakil|نقل,قصہ,کہانی
field=maedán|میدان,کھیت
property=mál|مال,جائیداد
sheep=mál|مال مویشی,بھیڑ
intention=manşá|منشا,ارادہ,نیت
good=mazza|مزے دار,اچھا,اچھی
property=mírás|میراث,جائیداد
goal=murád|مراد,مقصد
scene=nadára|نظارہ,منظر
scene=nidára|نظارہ,منظر
sign=nişání|نشانی,ثبوت,علامت
prayer=niváz|نماز
cover=poş|غلاف,ڈھکن
sacrifice=sadxa|صدقہ,قربانی
animal=sáhdár|جاندار,جانور
advice=salá|صلاح,مشورہ,نصیحت
game=şikár|شکار
faith=sixt|عقیدت,عقیدہ,ایمان
fun=şugul|شغل,مزہ
health=tab|طبیعت,صحت
wages=tanxá|تنخواہ,اجرت
importance=xadar|قدر,اہمیت
public=xalkat|خلقت,عوام
murder=xon|خون,قتل
murder=xún|خون,قتل
time=zamána|زمانہ,وقت
power=zor|زور,طاقت,قوت
language=zubán|زبان
to hide=đakk-ińg|چھپانا
to hide=đhakk-ińg|چھپانا
to hide=jap kann-ińg|چھپنا,چھپانا
to hang=drańj-ińg|لٹکانا
to hang=ŧańg-ing|لٹکانا
to burn=huş-ińg|جلانا
to shake=luđđ-ińg|ہلنا,جھومنا
to break=pinn-ińg|ٹوٹنا
to break=pirģ-ińg|توڑنا
to pass=ter kann-ińg|گزارنا
to tremble=laŕz-ińg|لرزنا,کانپنا
to return=haŕseńg-ing|واپس آنا,لوٹنا,مڑنا,پلٹنا
#later
populated|آباد
cultivated|زیر کاشت,آباد
prosperous|خوشحال
settlement|آبادی,بستی
shelter|پناہ,سایہ
to take shelter|پناہ لینا
to fulfil|پورا کرنا
court|عدالت
Adam|آدم
say|کہو
alas|افسوس,ہائے
defective|عیب دار,ناقص
nowadays|آج کل
patch|پیوند
alas and cry|آہ و زاری
antelope|ہرن
publicity|تشہیر
press|پریس
oh|اوہ
Aladdin|الہ دین
panicked|گھبرایا ہوا
by God's will|اللہ کی مرضی سے
godly|خدائی
inevitable|ناگزیر
very long|بہت لمبا
to accept|قبول کرنا
consent|رضامندی
acceptance|قبولیت
what a|کیا,کیسا
as soon as|جیسے ہی,جونہی
in what manner|کس طرح
silly|احمق,بے وقوف
granary|غلہ خانہ,گودام
anna|آنہ
scout|مخبر,جاسوس
hiding|گھات
this much|اتنا
still|ابھی تک,اب بھی
boss|افسر,مالک
whither|کدھر,کہاں
arid|خشک,بنجر
water wheel|رہٹ
oh my|ہائے
to refrain|باز رہنا
to be stuck|پھنسنا,اٹکنا
divine throne|عرش
sigh|آہ
soul|روح
easy|آسان
dispersed|منتشر,بکھرا ہوا
sinner|گناہگار
at a burst|یک دم
in one breath|ایک سانس میں
lover|عاشق
crush|عاشق
unity|اتحاد,ایکا
vicinity|آس پاس,قرب و جوار
may peace be on you|السلام علیکم
cuff|آستین کا کف
rule|اصول
for how much|کتنے میں
how long|کتنی دیر,کب تک
to yawn|جمائی لینا
mixed|ملا جلا,مخلوط
companionship|ساتھ,رفاقت
engaged|مصروف
torture|عذاب,اذیت
suffering|تکلیف,اذیت
azan|اذان
cobra|ناگ
challenge|للکار,چیلنج
tested|آزمودہ
to reach an age|عمر کو پہنچنا
welcome|خوش آمدید
gaping|کھلا ہوا
string|ڈوری,رسی
intoxication|نشہ
to be left|بچنا,رہ جانا
to save|بچانا
almond|بادام
crane|کونج
bad deed|برا کام
villain|بدمعاش
bad luck|بدقسمتی
chiding|ڈانٹ
royal|شاہی
kingly|شاہانہ
talk|بات,گفتگو
grass and shrub|گھاس پھوس
banner|جھنڈا,علم
police cell|حوالات
camels|اونٹ
sale|فروخت
to sell|بیچنا
normal|عام,نارمل
paradise|جنت,بہشت
perplexed|حیران,پریشان
baffled|ہکا بکا
senseless|بے ہوش,بے حس
stupefied|حواس باختہ
refugee|پناہ گزین,مہاجر
mandatory|لازمی
necessary|ضروری
to be trapped|پھنسنا
required|درکار,ضروری
to talk to oneself|خود سے باتیں کرنا
goblin|بھوت
stature|قد
blood pressure|بلڈ پریشر,فشار خون
sturdy|مضبوط,تگڑا
to do a favor|احسان کرنا
indeed|بے شک,واقعی
bulb|بلب
Baloch|بلوچ
bomb|بم
to stop|روکنا
some treatment|علاج معالجہ
arrangement|بندوبست,انتظام
humanity|انسانیت
men|مرد,لوگ
prisoner|قیدی
collar cord|گریبان کی ڈوری
crow of a cock|مرغ کی بانگ
stable|اصطبل
seat|نشست
underwear|زیر جامہ
flute|بانسری
death throe|جان کنی,نزع
married|شادی شدہ
protest|احتجاج
regarding|بارے میں,متعلق
short-eared goat|چھوٹے کانوں والی بکری
fortitude|حوصلہ,برداشت
weight|وزن,بوجھ
ongoing|جاری
guarantee|ضمانت
Britain|برطانیہ
partridge|تیتر
opposed|مخالف
against|خلاف
to make someone stand up|کھڑا کرنا
to get up|اٹھنا
to be hot|گرم ہونا
to heat|گرم کرنا
be busy|مصروف ہونا
upper arm|بازو
tying and binding|باندھنا بوندھنا
to participate|حصہ لینا,شریک ہونا
division|تقسیم
resident|رہائشی,باشندہ
to summon|طلب کرنا,بلانا
invite|دعوت دینا
Hindu|ہندو
morsel|نوالہ,لقمہ
lucky|خوش قسمت
wilderness|بیابان
cultivator|کاشتکار
multitude|ہجوم,بہتات
to take a bath|نہانا
without-avarice|بے لالچ
without-fortune|بدنصیب
savage|وحشی
peril|خطرہ
worry-free|بے فکر
spotless|بے داغ
late afternoon|سہ پہر
early evening|سر شام
shameless|بے شرم,بے حیا
without sorrow|بے غم
kidnapped|اغوا شدہ
coma|بے ہوشی,کوما
brotherlessness|بے برادری
ailing|بیمار
pregnant|حاملہ
without dower|بغیر حق مہر
unknown|نامعلوم
kernelless|بے مغز
bench|بینچ
camp site|پڑاؤ
not praying|بے نمازی
harmless|بے ضرر
futureless|بے مستقبل
engrossed|محو,مگن
merciless|بے رحم
to clothe|کپڑے پہنانا
joblessness|بے روزگاری
bedding|بستر
unaware|بے خبر
overjoyed|بے حد خوش
trance|بے خودی,وجد
without a bet|بغیر شرط
supportless|بے سہارا
unsuccessful|ناکام
unconscious|بے ہوش
drowsy|اونگھتا ہوا
eager|مشتاق,بے تاب
soundless|بے آواز
sleepless|بے خواب
dues|واجبات
to occur|واقع ہونا,پیش آنا
unholed|بے سوراخ
faithless|بے وفا
to suffer|تکلیف اٹھانا,سہنا
ownerless|لاوارث
good for nothing|نکما
stupor|مدہوشی
desperate|مایوس,بے بس
disappointed|مایوس
unkempt|بکھرا ہوا,بے ترتیب
elder|بزرگ,بڑا
mayor|میئر
hemp|بھنگ
sweeper|بھنگی,خاکروب
mound|ٹیلہ
fruition|پھل لگنا
to stall|ٹالنا
dread|خوف,دہشت
scare|ڈر
wild|جنگلی
to milk|دودھ دوہنا
monkeyish|بندر جیسا
trunk|تنا
barilla|لانا بوٹی
plummeting|تیزی سے گرنا
stranger|اجنبی
drumroll|ڈھول کی تھاپ
slurring|گھونٹ بھرنا
rainbowy|رنگ برنگا
to cook|پکانا
in God's name|اللہ کے نام پر
to disgust|بیزار کرنا
firm|مضبوط,پکا
to make someone lay|لٹانا
Bolan Pass|درہ بولان
dialect|بولی
matress|گدا
brown|بھورا
what happened|کیا ہوا
to be drowned|ڈوبنا
to stiffen|اکڑنا
covered|ڈھکا ہوا
nightingale|بلبل
dwelling|رہائش,مکان
straw hut|جھونپڑی
height|اونچائی,بلندی
upper|اوپر والا
to hide among things|چیزوں میں چھپانا
face mask|نقاب
goats|بکریاں
saint|ولی
holy person|بزرگ
tea and tobacco|چائے تمباکو
riddle|پہیلی
tea kettle|چائے کی کیتلی
to detach|الگ کرنا
tuft|گچھا
circumstance|حالت,حالات
pleasant|خوشگوار
expert|ماہر
expertise|مہارت
familiarity|واقفیت
to taste|چکھنا
spring=cakkul|چشمہ
scream|چیخ
to drive|چلانا,ہانکنا
to operate|چلانا
start working|کام شروع کرنا
to be working|چلنا
be usable|قابل استعمال ہونا
lawn|سبزہ زار,چمن
deceit|دھوکا,فریب
mouth harp|چنگ
folk song|لوک گیت
square|چوک
threshold|چوکھٹ,دہلیز
clap|تالی
twisted|ٹیڑھا,مڑا ہوا
slap|تھپڑ
left=cappíko|بایاں
to stick|چپکنا
peon|چپڑاسی
single|اکیلا
unmarried|کنوارا,غیر شادی شدہ
washing face with scooped water|چلو سے منہ دھونا
gallop|سرپٹ دوڑ
dash|دوڑ
many times|کئی بار
scepter|عصا
in wait|گھات میں
quarter|چوتھائی
all four|چاروں
on four sides|چاروں طرف
anointing|تیل ملنا
to make someone walk|ٹہلانا
scan|نظر دوڑانا
hashish|چرس
to amuse|دل بہلانا
give fun|مزہ دینا
late morning|چاشت
joke|مذاق,لطیفہ
joking|مذاق کرنا
scattering|بکھیرنا
sprinkling|چھڑکاؤ
to be scattered|بکھرنا
to be destroyed|تباہ ہونا
to sprinkle|چھڑکنا
sow|بونا
to be sprinkled|چھڑکا جانا
to lick|چاٹنا
be finished|ختم ہونا
virgin|کنواری
virginity|کنوارپن
shoo|ہش
guan leaf|جنگلی پستے کا پتا
introspection|غور و فکر
imagination|تخیل,خیال
to dust|جھاڑنا
shake off|جھاڑ دینا
pick fruits|پھل توڑنا
shining|چمکتا ہوا
soaked|بھیگا ہوا
to sow|بونا
to puff on|کش لگانا
plait of hair|بالوں کی چوٹی
offal meat|اوجھڑی
chirp|چہچہاہٹ
little finger|چھنگلی
sob|سسکی
of slurring|سڑپ سڑپ کی آواز
queue|قطار
to blame|الزام لگانا
scold|ڈانٹنا
reproach|ملامت کرنا
to tear|پھاڑنا
breeze|ہلکی ہوا
to wander|گھومنا,پھرنا
walk around|گھومنا پھرنا
upright|سیدھا
away|دور
sloppy|بے ڈھنگا
what time|کس وقت
dog call|کتے کو بلانے کی آواز
back of neck|گدی
maidservant|نوکرانی,کنیز
chole masala|چھولے مصالحہ
to nibble|کترنا
term of abuse|گالی
childhood|بچپن
of young age|کم سن,کم عمر
younger|چھوٹا
younger brother|چھوٹا بھائی
to kiss|چومنا
to make something flow|بہانا
to become wet|بھیگنا
chick|چوزہ
urine|پیشاب
drop|قطرہ
boil=cuŧ|پھوڑا
holiday|چھٹی
this side|اس طرف
this-way|اس طرح
this-time|اس بار
to keep eating|کھاتے رہنا
she camel|اونٹنی
greatgrandfather|پردادا
of office|دفتر کا,دفتری
midwife|دائی
blow=dak|ضرب,وار
blow=dhak|ضرب,وار
cholera|ہیضہ
cleaver|ٹوکا,بغدا
reasoning|دلیل
logic|منطق
wealth|دولت,مال
to make someone tired|تھکانا
to be dead|مرا ہونا
kettledrum|نقارہ
basin|تسلا,لگن
fatigue|تھکن,تھکاوٹ
request|درخواست
pestle-mortar|ہاون دستہ
bite|کاٹنا,ڈنک
stabbing|چھرا گھونپنا
unless|جب تک نہ
grain parcher|دانے بھوننے والا
grumble|بڑبڑاہٹ
parched grain|بھنے ہوئے دانے
to be taken|لیا جانا
manner|طریقہ,ڈھنگ
to go down|اترنا,نیچے جانا
notice|نوٹس,اطلاع
threat|دھمکی
of gallop|سرپٹ دوڑنے کی آواز
royal court|دربار
council|مجلس
grief and sorrow|رنج و غم,دکھ درد
sorrowful|غمگین
fed up|بیزار,تنگ
bandit|ڈاکو
treatment|علاج
blame|الزام
derision|طنز,تمسخر
sight|نظر,نظارہ
medicine and treatment|دوا دارو
application|درخواست
address|پتا
direction and sign|اتا پتا
plateau|سطح مرتفع
Dasht|دشت
romance|رومانی داستان
long story|داستان
claim|دعویٰ
invitation|دعوت
this many|اتنے
a few days|چند دن
day and night|دن رات
let alone|تو درکنار
sunflower|سورج مکھی
after a while|تھوڑی دیر بعد
day to day|روز بروز
who knows|کیا پتا,خدا جانے
last part of the day|دن کا آخری حصہ
appearance|شکل,صورت
sunbathing|دھوپ سینکنا
country to country|ملک ملک
Dhadar rifle|ڈھاڈری بندوق
plain|میدان
heap|ڈھیر
to turn over|الٹنا,پلٹنا
washer|دھونے والا
container|برتن
iris of an eye|آنکھ کی پتلی
evening prayer|مغرب کی نماز
degree|ڈگری
palm|ہتھیلی
bold man|دلیر آدمی
whose|کس کا
to melt|پگھلنا
black tea|کالی چائے
chores|گھر کے کام
haircut|حجامت,بال کٹوانا
thud|دھم
sudden awakening|چونک کر جاگنا
skip|چھلانگ
to skip|اچھلنا,پھلانگنا
fiancee|منگیتر
bleeding|خون بہنا
blood and so on|خون وون
bloody|خونی,خون آلود
just a little|ذرا سا
tiny|ننھا,ذرا سا
two-hundred|دو سو
to carry|اٹھانا,لے جانا
convey|پہنچانا
fond|شوقین
attached|وابستہ
flounder|تڑپنا
to stand up|کھڑا ہونا
spell|جادو,منتر
to tell a lie|جھوٹ بولنا
feature|خد و خال
hand kissing|دست بوسی
salutation|سلام
to be obtained|حاصل ہونا
to beg|بھیک مانگنا
empty-handed|خالی ہاتھ
hand in hand|ہاتھ میں ہاتھ ڈالے
drowning|ڈوبنا
to make someone run|دوڑانا,بھگانا
control|قابو,اختیار
to acquire|حاصل کرنا
to be acquired|حاصل ہونا
sorrow and worry|غم و فکر
drought|قحط,خشک سالی
shopkeeper|دکاندار
miserable|بدحال,خستہ حال
cooperation|تعاون
holding shoulders|کندھے پکڑنا
well=dún|کنواں
well=kúh|کنواں
well=duráx|تندرست
well=joŕ|اچھی طرح
well=juán|ٹھیک
well=juáníká|اچھا
well=juání-aŧ|اچھی طرح
well=xaer|خیریت
as if|جیسے,گویا
a lot of|بہت سا,بہت سے
trash dump|کوڑے کا ڈھیر
betrayal|غداری,دھوکا
hand kiss|دست بوسی
salute|سلام
to rampage|تباہی مچانا
to recognize|پہچاننا
doll|گڑیا
to steal|چرانا,چوری کرنا
private henna party|مہندی کی نجی تقریب
theft and so on|چوری چکاری
that side|اس طرف,ادھر
here and there|ادھر ادھر
like that|ویسا,اس طرح
common|عام
deprived|محروم
skillful|ہنرمند,ماہر
what's more|مزید یہ کہ
secondly|دوسرا,دوسرے
day after tomorrow|پرسوں
day after|اگلے دن
luxury|عیش,عیش و عشرت
lying flat|چت لیٹا ہوا
even more|اور بھی زیادہ
end|آخر,اختتام
until that|تب تک
dependent|محتاج
revenge|بدلہ,انتقام
punch and kick|لات گھونسے
army|فوج,لشکر
concern|فکر,پرواہ
angel|فرشتہ
different|مختلف
complaint|شکایت
quarrel|جھگڑا
harvest|فصل,کٹائی
devoted|فدا,وفادار
broad|چوڑا
photo|تصویر
of growling|غرانے کی آواز
wild sheep|جنگلی بھیڑ
middle finger|درمیانی انگلی
wild bird|جنگلی پرندہ
to be lost|گم ہونا,کھو جانا
invisible|غائب,نظر نہ آنے والا
honorable|عزت دار,معزز
gas|گیس
air|ہوا
joyous and happy|خوش و خرم
joy and happiness|خوشی و مسرت
muskmelon|خربوزہ
kerosene|مٹی کا تیل
proud|مغرور
full of things|چیزوں سے بھرا
noisy chat|گپ شپ,شور شرابا
parcel|گٹھڑی
to pluck|توڑنا,نوچنا
corruption|بدعنوانی
rolled hem|مڑا ہوا کنارہ
perfume|خوشبو,عطر
plentiful|وافر,کثیر
treasure|خزانہ
success|کامیابی
mad person|پاگل
madness|پاگل پن,دیوانگی
hour|گھنٹہ
speaking|بولنا,بات کرنا
handful|مٹھی بھر
cave|غار
noise|شور
wild spinach|جنگلی پالک
of poor quality|گھٹیا
drowned|ڈوبا ہوا
mangey|خارش زدہ
mange|خارش
skin disease|جلد کی بیماری
cardboard|گتا
pressed|دبا ہوا
impasse|بند راستہ
guard|پہرہ,پہرے دار
guard person|چوکیدار,پہرے دار
to be pressed|دبنا
tattling|چغلی
hero|ہیرو,بہادر
enclosure|احاطہ,باڑا
brushwood hedge|جھاڑیوں کی باڑ
guarage|گیراج
too much|بہت زیادہ,حد سے زیادہ
excess|زیادتی
majority|اکثریت
hedge|باڑ
dizziness|چکر
slander|تہمت,بہتان
to make someone pass|گزارنا
to nod|سر ہلانا
nap|اونگھنا
to complain|شکایت کرنا
dragging|گھسیٹنا
old time|پرانا زمانہ
to drag off|گھسیٹ کر لے جانا
customer|گاہک
forgotten|بھولا ہوا
to forget|بھولنا
roundish|گول سا
olden times|پرانے وقت
thread ball|دھاگے کا گولا
knot|گرہ,گانٹھ
glitter|چمک
to drag|گھسیٹنا
race|دوڑ
winning|جیتنا,جیت
roaming|آوارہ گردی,گھومنا
egoistic|خود غرض
sacrificed|قربان
north wind|شمالی ہوا
to swallow|نگلنا
cattle herd|مویشیوں کا ریوڑ
reality|حقیقت
weaving|بنائی
testimony|گواہی
of cloth bag|کپڑے کے تھیلے کا
wild pistachio|جنگلی پستہ
cough and cold|کھانسی زکام
tulip|لالہ
shed|چھپر,سائبان
to cut|کاٹنا
to be butched|ذبح ہونا
final|آخری
plump|موٹا,گول مٹول
plump man|موٹا آدمی
slave|غلام
teary|آبدیدہ
peg|کھونٹی
laundry bat|کپڑے دھونے کا ڈنڈا
tying around|اردگرد باندھنا
sip|گھونٹ
lost|گم,کھویا ہوا
to be convinced|قائل ہونا
sin|گناہ
guilty|قصوروار,مجرم
small bell|گھنٹی,گھنگرو
grain sack|اناج کی بوری
of hissing|پھنکارنے کی آواز
need|ضرورت
to growl|غرانا
continuation|تسلسل
bathing|غسل,نہانا
bathhouse|غسل خانہ,حمام
stout man|تگڑا آدمی
livelihood|روزی,گزر بسر
bah|ہونہہ
grunt|ہنکارا
stunned|دنگ,حیران
tongue tied|گنگ
to be stunned|دنگ رہ جانا
excitement|جوش
frenzy|جنون
cry of triumph|فتح کا نعرہ
boundary|حد,سرحد
bone|ہڈی
surrounding|گردونواح,اردگرد
to wonder|حیران ہونا
be surprised|حیران ہونا
wonder|حیرت,تعجب
status|حیثیت
hafiz reciter|حافظ قرآن
seventh|ساتواں
to draw near|قریب آنا
fright|خوف,ڈر
hajji|حاجی
right=hak|حق
forgiveness|معافی
ruler|حاکم,حکمران
right and justice|حق و انصاف
genuine|اصلی,خالص
words and deed|قول و فعل
catching up|حال احوال
from|سے
exchange of news|حال احوال
in a hurry|جلدی میں
running|دوڑتے ہوئے
on other side|دوسری طرف
to pant|ہانپنا
to mate|جفتی کرنا
to be caught|پکڑا جانا
buddy|یار,دوست
from long before|بہت پہلے سے
thither|ادھر,وہاں
that time|اس وقت
migration and camping|کوچ اور پڑاؤ
packing|سامان باندھنا
migration|ہجرت,کوچ
to migrate|ہجرت کرنا,کوچ کرنا
neighbor|پڑوسی,ہمسایہ
hither|ادھر,یہاں
thereupon|اس پر,تب
occupying its place|اپنی جگہ پر
such|ایسا
as it is|جوں کا توں
free of charge|مفت
sweets|مٹھائی
to copulate with|ہمبستری کرنا
homeground|آبائی ٹھکانا
thus|یوں,اس طرح
water pool|پانی کا تالاب
pine|صنوبر
necklace|ہار
every-place|ہر جگہ
every-time|ہر بار,ہر وقت
from which|جس سے,کس سے
unlawful|حرام,ناجائز
horn|ہارن
wherever|جہاں کہیں
which one|کون سا
to make someone take up|اٹھوانا
to be taken up|اٹھایا جانا
to be torn|پھٹنا
to turn back|مڑنا,پلٹنا
extreme surprise|انتہائی حیرت
eighth|آٹھواں
to make someone bring|منگوانا
handcuffs|ہتھکڑی
water well|پانی کا کنواں
courtyard|صحن,آنگن
shame|شرم,حیا
modest|باحیا,شرمیلا
rich man|امیر آدمی
richness|امیری,دولت مندی
to study|پڑھنا
to teach|پڑھانا,سکھانا
to be taught|پڑھایا جانا
the other side|دوسری طرف
to sneeze|چھینکنا
sneeze|چھینک
to come to sense|ہوش میں آنا
device-means|حیلہ وسیلہ
halal|حلال
courage|ہمت,حوصلہ
diamond|ہیرا
dubious|مشکوک
cocaine|کوکین
cocaine addict|کوکین کا عادی
sheep call|بھیڑوں کو بلانے کی آواز
ash and dirt|راکھ اور مٹی
affairs|معاملات
mare with forty foals|چالیس بچھیروں والی گھوڑی
talkative|باتونی
hiss|پھنکار
goat skin|بکری کی کھال
skin bag|مشک
whizz|سنسناہٹ
nail|ناخن
hotel|ہوٹل
government|حکومت
thick|موٹا,گاڑھا
to suck|چوسنا
to get late|دیر ہونا
to bend down|جھکنا
shrewd|چالاک,ہوشیار
to be burnt|جلنا
to jump up|اچھلنا
to apply|لگانا
wear|پہننا
organization|تنظیم,ادارہ
divine|خدائی,الہی
to give up|چھوڑ دینا,ہار ماننا
brotherhood|بھائی چارہ
honest|ایماندار
reward|انعام
expectation|توقع,امید
female friend|سہیلی
Iranian|ایرانی
iron|لوہا
alfalfa|لوسن
newspaper|اخبار
authority|اختیار
option|اختیار
angel Izrail|عزرائیل
in bits|ٹکڑے ٹکڑے
positioning|جگہ پر رکھنا
argument|بحث
funeral|جنازہ
burial|تدفین
global|عالمی
international|بین الاقوامی
settled|آباد,طے شدہ
hangman|جلاد
spindle|تکلا
burnt|جلا ہوا
bonfire|الاؤ
procession|جلوس
revenge and fight|بدلہ اور لڑائی
problem|مسئلہ
widowhood|بیوگی
luster|چمک,رونق
broom|جھاڑو
to broom|جھاڑو دینا
time and again|بار بار
awhile|تھوڑی دیر
island|جزیرہ
jail|جیل
to cough|کھانسنا
riverbed|ندی کی تہہ
Jalawan|جھالاوان
to shelter someone from|بچانا
crouch|دبکنا
to grab|پکڑنا,جھپٹنا
to reflect|منعکس کرنا
kind of herb|ایک جڑی بوٹی
vow|منت
plea|التجا
cloth|کپڑا
devotion|عقیدت
experienced|تجربہ کار
mommy|امی
birds|پرندے
on the other hand|دوسری طرف
separation|جدائی
leaning back|ٹیک لگانا
to lean back|ٹیک لگانا
to be made|بننا
greetings|سلام دعا
outfit|لباس,جوڑا
set of dress|کپڑوں کا جوڑا
attire|لباس
death row|پھانسی گھاٹ
well and plump|صحت مند اور موٹا
goodness|اچھائی,نیکی
carefully|احتیاط سے
twin|جڑواں
couple|جوڑا
ruin|کھنڈر,بربادی
insect|کیڑا
attack|حملہ
to poke|چبھونا
jump|چھلانگ
to thicken|گاڑھا ہونا
envy|حسد کرنا
be dissatisfied|ناخوش ہونا
bodily power|جسمانی طاقت
please|مہربانی کر کے,براہ کرم
grave|قبر
cemetery|قبرستان
dirty man|گندا آدمی
made of mud|کچا,مٹی کا
trash|کوڑا,کچرا
confinement|قید
scissors|قینچی
Qaf|قاف
heretic|کافر
universe|کائنات
Greek partridge|چکور
barely|مشکل سے,بمشکل
kaldar|کلدار
small waterbag|چھوٹی مشک
surprising|حیران کن
bow|کمان
greyhaired|سفید بالوں والا
senior|بزرگ,عمر رسیدہ
shortage|کمی,قلت
trap|پھندا,جال
my|میرا
mine|میرا
let's go|چلو,چلیں
to be done|کیا جانا
treasury|خزانہ
canteen|کینٹین
law|قانون
nation|قوم
occupying|قبضہ
occupier|قابض
ragged|پھٹا پرانا
to be wounded|زخمی ہونا
car|گاڑی,کار
bangle|چوڑی,کنگن
to caw|کائیں کائیں کرنا
class|جماعت,کلاس
involved|ملوث,مصروف
curfew|کرفیو
connections|تعلقات
to make someone do|کروانا
agent|کارندہ,ایجنٹ
out of order|خراب
jerk|جھٹکا
administration|انتظامیہ
to set out|روانہ ہونا
stretch|پھیلانا
trying with difficulty|مشکل سے کوشش کرنا
to stretch|پھیلانا,تاننا
wayfaring|سفر
to be killed|مارا جانا
messenger|قاصد
embroidery|کشیدہ کاری,کڑھائی
to make someone pull|کھنچوانا
file a report|رپورٹ درج کرانا
begrudger|کینہ پرور
kind of grass|ایک قسم کی گھاس
cut|کٹا ہوا
unripe nut|کچا میوہ
income|آمدنی
to appeal|اچھا لگنا
allure|لبھانا
kebab|کباب
qaza-evening prayer|قضا عصر
hole and pit|گڑھے وڑھے
Adam's apple|ٹینٹوا
wedding feast|ولیمہ
to crack|چٹخنا
tuberculosis|تپ دق,ٹی بی
to sweep|جھاڑو دینا
to let win|جتوانا
to be cut short|مختصر ہونا
to drain|نچوڑنا,خشک کرنا
many|بہت سے,کئی
Mecca|مکہ
sidle|دبے پاؤں چلنا
rental|کرائے کا
crate|کریٹ,پیٹی
wrinkle|جھری,شکن
window|کھڑکی
tamarisk|جھاؤ
mucus|رینٹ,بلغم
skill|ہنر,مہارت
soft footsteps|ہلکے قدموں کی چاپ
to pull off|اتارنا,نوچنا
pluck|نوچنا
provided in books|کتابوں میں موجود
resurrection|قیامت
bent|جھکا ہوا,ٹیڑھا
hunched|کبڑا
saddle|زین,کاٹھی
mattock|کدال
low|نیچا,پست
base|کمینہ,گھٹیا
mean|کمینہ
peephole|جھروکا
course|کورس
to lead by hand|ہاتھ پکڑ کر لے جانا
unripe fruit|کچا پھل
crisis|بحران
inflation|مہنگائی
street|گلی
coop|ڈربہ
stall|باڑا
cry|چیخ,پکار
cock-a-doodle-do|ککڑوں کوں
cooler|کولر
supporter|حامی
protector|محافظ
pool|تالاب
to roll|لڑھکنا,لپیٹنا
great grandchild|پڑپوتا
furrow|ہل کی لکیر
sphere|گولا,کرہ
finish|ختم,اختتام
billionaire|ارب پتی
foal|بچھیرا
depth|گہرائی
jackass|گدھا
puppy|پلا,کتے کا بچہ
lap|گود
to pound|کوٹنا
be settled|طے ہونا
be cut short|مختصر ہونا
be short|کم پڑنا
to make something end|ختم کرنا
of car horn|گاڑی کے ہارن کی آواز
hired reaping|اجرت پر کٹائی
unsupported|بے سہارا
shrub|جھاڑی
harmony|ہم آہنگی
skinny|دبلا پتلا
to make someone climb|چڑھانا
cowardly|بزدل
suitable|مناسب,لائق
ability|لیاقت,قابلیت
lakh|لاکھ
lakhs of|لاکھوں
stammer|ہکلانا
ruby|لعل,یاقوت
hungry like an empty bag|بہت بھوکا
boiling|ابلتا ہوا
to boil|ابالنا,ابلنا
lorry|لاری,ٹرک
decorations|سجاوٹ
shiver|کپکپی,لرزہ
to make tremble|لرزانا
raise hair|رونگٹے کھڑے کرنا
to trample|روندنا
man of principle|بااصول آدمی
fat man|موٹا آدمی
stick whirling|لاٹھی گھمانا
reason|وجہ,سبب
meaning|مطلب,معنی
entreaty|منت سماجت
late|دیر سے
to lay down|لٹانا
plaster|پلستر
levy|لیویز
lament|نوحہ,ماتم
mud|کیچڑ,گارا
dung|گوبر
writhing|تڑپنا
footwear|جوتے,چپل
garment|لباس,کپڑا
drivel|رال
cauldron|دیگ
male camel|نر اونٹ
lullaby|لوری
to sweep away|بہا لے جانا
bare|ننگا
slippery|پھسلن والا
to sniff|سونگھنا
dust storm|گرد کا طوفان,آندھی
to bend|موڑنا,جھکانا
hanging|لٹکا ہوا
plunder|لوٹ
loot and plunder|لوٹ مار
to plunder|لوٹنا
affection|پیار,شفقت
slow|آہستہ,سست
fried wheat|بھنی ہوئی گندم
Madras-style red|مدراسی سرخ
intellect|عقل
udder|تھن
pardoned|معاف
waived|معاف
mug|مگ
reins|لگام
racing camel|دوڑ کا اونٹ
race camel|دوڑ کا اونٹ
possible|ممکن
compulsion|مجبوری
maize|مکئی
property and goods|مال و متاع
ridicule|مذاق اڑانا,تمسخر
jibe|طعنہ
ascetic|ملنگ,درویش
dominance|غلبہ
to be opened|کھلنا
death angel|موت کا فرشتہ
matter|معاملہ,بات
maund|من
cancel|منسوخ
approved|منظور
mansion|حویلی
wish|خواہش
infant|شیرخوار,بچہ
consultation|مشورہ
jest|مذاق
stepmother|سوتیلی ماں
big fart|زوردار پاد
good taste|اچھا ذائقہ
storey|منزل
worker|مزدور,کارکن
night show|رات کا شو
favor|احسان,مہربانی
benevolent|مہربان
host|میزبان
hospitality|مہمان نوازی
settlement of dispute|صلح صفائی
to collect|جمع کرنا
clay soap|ملتانی مٹی
mile|میل
grateful|شکرگزار
appreciation|قدردانی
ewe|بھیڑ
tribal title|قبائلی خطاب
to chase away|بھگانا
electricity|بجلی
useless|بے کار,فضول
example|مثال
soiled|میلا
machine|مشین
meow|میاؤں
going down|نیچے اترنا
downhill|ڈھلوان
mobile handset|موبائل فون
stain|داغ
shoes|جوتے
cobbler|موچی
at first|پہلے پہل,شروع میں
seeing off|رخصت کرنا
extension|توسیع
occasion|موقع
head cover|سر کی چادر
smoky|دھواں دھار
to start|شروع کرنا
set out|روانہ ہونا
to take a gloomy look|اداس نظر سے دیکھنا
washing face and hand|ہاتھ منہ دھونا
handmirror|ہاتھ کا آئینہ
assent|رضامندی,ہاں
face to face|آمنے سامنے
slight uphill|ہلکی چڑھائی
baby sling|بچے کا جھولا
seal=mor|مہر
to concede|مان لینا
weather|موسم
headman|مکھیا,سردار
motorcycle|موٹر سائیکل
congratulated|مبارک
blessed|بابرکت,مبارک
atmosphere|ماحول
claimant|دعویدار
gratis|مفت
opposition|مخالفت
from country to country|ملک بہ ملک
mullah|ملا
stump|ٹھنٹھ
sadly|افسوس سے
to end|ختم ہونا
far and near|دور و نزدیک
fail|ناکام,فیل
traveler|مسافر
pray mat|جائے نماز
Muslim|مسلمان
calamity|مصیبت,آفت
advisor|مشیر
to wringle|مروڑنا
rub|رگڑنا
to make someone rub|رگڑوانا
difficult|مشکل
old people|بوڑھے لوگ
waist|کمر
spy|جاسوس
laborer|مزدور
neither|نہ
nor|نہ
your|تمہارا,آپ کا
yours|تمہارا,آپ کا
disappointment|مایوسی
despair|ناامیدی
gain|فائدہ,نفع
nafl prayer|نفلی نماز
unjustly|ناحق
beast|درندہ,جانور
dangerous|خطرناک
deputy|نائب
sickness|بیماری
horse shoe|نعل
sewage|گندا پانی
number|نمبر,تعداد
our|ہمارا
ours|ہمارا
whole night|ساری رات
that very night|اسی رات
kitchen work|باورچی خانے کا کام
of various types|طرح طرح کے
being uncompleted|ادھورا پن
stallion|گھوڑا
manly|مردانہ
human being|انسان
tobacco case|تمباکو کی ڈبی
fortune|قسمت,دولت
cultivation work|کھیتی باڑی
bare footed|ننگے پاؤں
no way|ہرگز نہیں
governor|گورنر
pride|فخر,ناز
indulgence|لاڈ
indulgence and love|لاڈ پیار
to improvise a song|فی البدیہہ گیت کہنا
delicate|نازک
blessing|نعمت,برکت
half-crazy|نیم پاگل
half-dead|ادھ موا
incompletely|ادھورا
spur|مہمیز
exact|بالکل ٹھیک
poor man|غریب آدمی
actually|دراصل
belt loop|پیٹی کا حلقہ
sapling|پودا,نہال
young plant|چھوٹا پودا
breakfast|ناشتہ
marriage ceremony|نکاح
traitor|غدار
to stand one's ground|ڈٹے رہنا
insist|اصرار کرنا
education|تعلیم
written|لکھا ہوا
system|نظام
weakness|کمزوری
great favorite|بہت پسندیدہ
grandchild|پوتا,نواسا
small cloud|چھوٹا بادل
new moon|نیا چاند,ہلال
note|نوٹ
to dandle|بچے کو اچھالنا
palate|تالو
to wound|زخمی کرنا
handmill|ہاتھ کی چکی
offspring|اولاد
restaurant|ریستوران,ہوٹل
that much|اتنا
that day|اس دن
pants hem|شلوار کا پائنچہ
twilight near sahur|سحری کے وقت کا دھندلکا
babbler|بکواسی
rescue|بچاؤ,نجات
to inflate|ہوا بھرنا
continuously|مسلسل,لگاتار
in a queue|قطار میں
private eye|جاسوس
in reverse order|الٹی ترتیب سے
by foot|پیدل
to clean|صاف کرنا
benefit|فائدہ
let's say|فرض کرو
angelic|پری جیسا
razor|استرا
cement|سیمنٹ
fritter|پکوڑا
omen|شگون
plastic|پلاسٹک
melon patch|خربوزوں کا کھیت
melon patch owner|خربوزوں کے کھیت کا مالک
hem|دامن,کنارہ
peanut|مونگ پھلی
attentive|متوجہ
to be said|کہا جانا
defoliation|پت جھڑ
fifteen|پندرہ
fifteenth|پندرہواں
British|انگریز
Westerner|مغربی,انگریز
recommendation|سفارش
camping|پڑاؤ
report|رپورٹ
observing pardah|پردہ دار
foreigner|غیر ملکی,پردیسی
robe|چغہ
announcement|اعلان
wing|پر,بازو
difference|فرق
section|حصہ
visible|ظاہر,نمایاں
in pieces|ٹکڑوں میں
to be surrounded|گھیرے میں آنا
open henna party|مہندی کی کھلی تقریب
tiny piece|ذرہ,ریزہ
trust|بھروسا,اعتماد
flat|ہموار,چپٹا
width|چوڑائی
to spread|پھیلانا,بچھانا
swaddle|بچے کو لپیٹنے کا کپڑا
trousers|پتلون,شلوار
to collect firewood|لکڑیاں چننا
search|تلاش
nomadic|خانہ بدوش
wanderer|آوارہ
pity|افسوس,ترس
eye mucus|آنکھ کا کیچڑ
to enter into|داخل ہونا,گھسنا
other place|دوسری جگہ
to wrap|لپیٹنا
circuit|چکر
activity|سرگرمی
afternoon|دوپہر,سہ پہر
box|ڈبہ,صندوق
strict|سخت
quarrelsome|جھگڑالو
wrap around|لپیٹنا
to rain|برسنا
secure|محفوظ
maggot|کیڑا
flowery|پھول دار
to rob|لوٹنا
armed|مسلح
stool|پاخانہ
whiteness|سفیدی
to become famous|مشہور ہونا
famous|مشہور
notorious|بدنام
pension|پنشن
name of a tree|ایک درخت کا نام
halting place|پڑاؤ,منزل
temple|کنپٹی
rain and snow|بارش اور برف
old-lady|بوڑھی عورت
to dry up|سوکھنا
old man|بوڑھا
to make swell|سجانا,پھلانا
hurt feeling|دل دکھانا
millet|باجرہ
mischievous|شرارتی
to weep|رونا
pistol|پستول
to lament|ماتم کرنا,بین کرنا
mourn|سوگ منانا
cup|پیالہ,پیالی
to instruct|ہدایت دینا
post|عہدہ
position|عہدہ
to backbite|غیبت کرنا
to snatch|چھیننا
rob|لوٹنا
police|پولیس
bottom|تہہ,پیندا
tire|ٹائر
full of spring|پربہار
full of interest|دلچسپ
to bury|دفن کرنا
full of love|محبت بھرا
full of color|رنگین
full of fragrance|خوشبودار
wheel|پہیہ
fart|پاد
raw milk|کچا دودھ
snuffle|ناک سڑکنا
to gasp|ہانپنا
recently|حال ہی میں
cinder|انگارہ
spotty|دھبے دار
to mutter|بڑبڑانا
rubber|ربڑ
to make a mistake|غلطی کرنا
sending|بھیجنا
nerve|رگ
dominion|راج,حکومت
unit|یونٹ
thigh|ران
color|رنگ
cruelty|ظلم
to make someone reach|پہنچانا
upbringing|پرورش
to regret|پچھتانا
soliloquy|خود کلامی
tolerant|بردبار
rikshaw|رکشا
will|مرضی,ارادہ
able to decide|بااختیار
satisfied|راضی,مطمئن
to deceive|دھوکا دینا
roll|لپیٹ
tell a lie|جھوٹ بولنا
silken|ریشمی
price list|نرخ نامہ
about|بارے میں
local network|مقامی نیٹ ورک
blanket|کمبل
rag|چیتھڑا
strip|پٹی
beard|داڑھی
bearded|داڑھی والا
arrogance|غرور,تکبر
to act arrogantly|غرور کرنا
weeding|نلائی
rumination|جگالی
diarrhoea|دست,اسہال
bright|روشن
intestine|آنت
sustenance|رزق
mood|مزاج
to grow|اگنا,بڑھنا
to guide|راستہ دکھانا
muzzle loader|منہ سے بھری جانے والی بندوق
to become drowsy|اونگھنا
disgraceful|شرمناک
to reap|کاٹنا,فصل کاٹنا
farewell|الوداع,رخصت
calmness|سکون
lesson|سبق
soap|صابن
simple|سادہ
foolish|بے وقوف
pleasure|لطف,خوشی
vest|واسکٹ,بنیان
cell battery|سیل
to take a look|نظر ڈالنا
tourism|سیاحت
look over|جائزہ
Satan|شیطان
dawn|صبح سویرے,فجر
daybreak|پو پھٹنا
it's like|جیسے کہ
sanitation|صفائی
travel|سفر
patience|صبر
spinach|پالک
false accuser|جھوٹا الزام لگانے والا
to bear|برداشت کرنا
similar|ملتا جلتا
same|ایک جیسا
to be dispirited|دل ٹوٹنا
officer|افسر
mister|صاحب
martyr|شہید
witness|گواہ
moribundity|جان کنی
all right|ٹھیک ہے
acquaintance|جان پہچان
pair of scales|ترازو
to be put in|ڈالا جانا
barbecue|سجی
sweetie|پیاری
suspicious|مشکوک
ashamed|شرمندہ
to consult|مشورہ کرنا
to inquire|پوچھ گچھ کرنا
planned|طے شدہ
may peace be upon you too|وعلیکم السلام
hello and hi|سلام دعا
to make someone stand|کھڑا کرنا
year old|سال کا
to wake up|جاگنا
alert|ہوشیار,چوکس
sea|سمندر
to pet|پیار سے سہلانا
tame|سدھانا
watching|نگرانی,دیکھنا
cherished|عزیز
certificate|سند
candy throwing|مٹھائی نچھاور کرنا
engagement and marriage|منگنی اور شادی
engagement-wedding|منگنی شادی
panting|ہانپنا
harness|زین کسنا
to prepare a horse|گھوڑا تیار کرنا
horse tack|گھوڑے کا ساز
a bird|ایک پرندہ
heavy rain|تیز بارش
all nighter|شب بیداری
vegetable|سبزی
to make someone arrive|پہنچانا
deliver|پہنچانا
wisdom|دانائی,عقل
to make ready|تیار کرنا
to ramble|گھومنا پھرنا
to rot|سڑنا
city resident|شہری
Islamic law|شریعت
to load|لادنا
of jingling|چھن چھن کی آواز
to crouch|دبکنا
ascent|چڑھائی
tremor|لرزہ
bare headed|ننگے سر
topic|موضوع
satisfaction|تسلی
governmental|سرکاری
understood|سمجھا ہوا
to be successful|کامیاب ہونا
pass an exam|امتحان پاس کرنا
gambling|جوا
related to bet|شرط کا
gambler|جواری
ferocity|درندگی
sixth|چھٹا
namegiving|نام رکھنا
companion|ساتھی
slim|پتلا,دبلا
fervor|جوش,ولولہ
to gobble up|ہڑپ کرنا
to beat|مارنا,پیٹنا
with no ground|بے بنیاد
result|نتیجہ
generosity|سخاوت
relief|سکون,آرام
lowness|پستی
lower|نچلا
secretariat|سیکرٹریٹ
seer|سیر
lion|شیر
to be satisfied|سیر ہونا
full of children|بچوں سے بھرا
full of meal|پیٹ بھرا
abundant|وافر,بہت
well-fed|پیٹ بھرا
sound asleep|گہری نیند میں
brave-lady|شیر عورت
mustard|سرسوں
butter and milk|دودھ مکھن
reaction|ردعمل
praise|تعریف
praise and profit|تعریف اور فائدہ
cigarette|سگریٹ
pointed|نوکیلا
hunter|شکاری
to long for|ترسنا
miss|یاد کرنا
wait|انتظار کرنا
weapon|ہتھیار
border|سرحد
hair raising|رونگٹے کھڑے ہونا
hair bundle|بالوں کا جوڑا
Sindhi|سندھی
grooming|بناؤ سنگھار
intensity|شدت
grinning|دانت نکالنا
to fall off|گر جانا
glass|شیشہ,گلاس
tearing off a neck|گردن توڑنا
skewer|سیخ
silhouette|سایہ
relatives|رشتہ دار
wiseness|سمجھداری
since morning|صبح سے
shepherdness|چرواہا پن
familiar|واقف
inquiry|پوچھ گچھ
to shed|بہانا,گرانا
to fall out|جھڑنا
prosperity|خوشحالی
camel bell|اونٹ کی گھنٹی
horseman|گھڑ سوار,سوار
skillfully|مہارت سے
riding|سواری
glory to God|سبحان اللہ
aware|باخبر,خبردار
with|ساتھ
decoration carpet|سجاوٹی قالین
to occur to mind|ذہن میں آنا
smooth|ہموار,چکنا
whistle|سیٹی
thanksgiving|شکرانہ
Sulaiman's|سلیمان کا
to scoop|نکالنا,چلو بھرنا
shooting|گولی چلانا
desolate|ویران
tax|ٹیکس,محصول
beak|چونچ
movement|حرکت
to scratch|کھجانا,کھرچنا
parasite|طفیلیا
headline|سرخی
curling|بل کھانا
happening|واقعہ
incidence|واقعہ
to be tied|بندھنا
baking stone|روٹی پکانے کا پتھر
to endure|برداشت کرنا,سہنا
interior|اندرونی حصہ
consideration|خیال,لحاظ
to be panicked|گھبرانا
to be considered|سمجھا جانا
obligation|فرض
being spread|پھیلا ہوا
rocky peak|پتھریلی چوٹی
relationship|رشتہ,تعلق
hesitation|جھجک,ہچکچاہٹ
panic|گھبراہٹ
delicacy|لذیذ کھانا
feast|دعوت
rafter|شہتیر
station|اسٹیشن
hound|شکاری کتا
venture|جرات
no difficulty|کوئی مشکل نہیں
chapter|باب
part|حصہ
class politics|طبقاتی سیاست
sectionalism|گروہ بندی
bath|غسل
chance of attack|حملے کا موقع
tracking|پیچھا کرنا
watch=táŕ|تاک
to take bath|نہانا
to spin|کاتنا,گھومنا
to butch|ذبح کرنا
to watch|دیکھنا,نگرانی کرنا
have an eye on|نظر رکھنا
threadlike|دھاگے جیسا
confusion|الجھن
porch|برآمدہ
promotion|ترقی
explosion|دھماکا
date|تاریخ
compassion|ترس,رحم
to fear|ڈرنا
blasting|دھماکا کرنا
to burst|پھٹنا
explode|پھٹنا
crack|دراڑ
consolation|تسلی
convincing|قائل کرنا
persuasion|منانا
reparation|تلافی
ready|تیار
preparation|تیاری
fresh|تازہ
oil and grease|تیل اور چکنائی
own|اپنا
one's own|اپنا
among themselves|آپس میں
without reason|بلاوجہ
whichever way|جیسے بھی
thank|شکریہ
burning|جلن,جلتا ہوا
arrow and bow|تیر کمان
accusation|الزام
to make someone give|دلوانا
tripping|ٹھوکر کھانا
to be placed|رکھا جانا
towel|تولیہ
earlobe|کان کی لو
obedience|فرمانبرداری
inner part|اندرونی حصہ
to hold|پکڑنا,تھامنا
of bursting|پھٹنے کی آواز
footsteps|قدموں کی چاپ
to trot|دلکی چلنا
follow|پیچھے جانا
run after|پیچھے بھاگنا
spit|تھوک
hook|کنڈی,کانٹا
tornado|بگولا
sleepy|نیند میں
leftover milk and cream|بچا ہوا دودھ اور ملائی
social life|سماجی زندگی
to make someone sit|بٹھانا
to be frayed|گھسنا,ادھڑنا
hail|اولے
to be fainted|بے ہوش ہونا
tape|فیتہ,ٹیپ
robber|ڈاکو
to agree|راضی ہونا,متفق ہونا
settle|طے کرنا
smash|دھڑام
of scissors|قینچی کی آواز
firing|فائرنگ
tribesman|قبائلی
to knock|کھٹکھٹانا
to move away|ہٹنا
tap|تھپکی
thump|دھم
wounded|زخمی
of clashing|ٹکرانے کی آواز
of frog|مینڈک کی آواز
that was close|بال بال بچے
of gunshot|گولی چلنے کی آواز
strut|اکڑ کر چلنا
bough|شاخ,ٹہنی
wound|زخم
embroided|کڑھا ہوا
peak|چوٹی
spot|جگہ
point|نقطہ
to rise|اٹھنا,چڑھنا
of a clock|گھڑی کی آواز
square tin|ٹین
good mood|اچھا موڈ
to snap|چٹخانا
lookout|پہرہ,نگہبانی
on lookout|پہرے پر
watchman|چوکیدار
blunt sword|کند تلوار
flying sofa|اڑن کھٹولا
howl|چیخ
life sentence|عمر قید
assurance|یقین دہانی
encouragement|حوصلہ افزائی
sense of security|احساس تحفظ
exhausted|تھکا ہوا,نڈھال
possibly|شاید
wow|واہ
larger|زیادہ بڑا
extra|زائد,اضافی
habitat|مسکن
facility|سہولت
more or less|کم و بیش
bribe|رشوت
to be born|پیدا ہونا
anxious|پریشان,بے چین
anxiety|پریشانی,بے چینی
rein|لگام
moreover|مزید یہ کہ
flow|بہاؤ
age|عمر
try|کوشش
chancellor|وزیر
advocate|وکیل
twist|بل,موڑ
vine|بیل
to curve|مڑنا
all over|ہر طرف
to shout|چلانا,چیخنا
siren|سائرن
and upon you|اور تم پر بھی
and may peace be upon you|وعلیکم السلام
to eke out a living|مشکل سے گزارا کرنا
loan|قرض
in debt|مقروض
to try something|آزمانا
take a chance|قسمت آزمانا
to please|خوش کرنا
various|مختلف
to be worried|پریشان ہونا
hesitant|ہچکچاتا ہوا
saying|کہاوت,قول
abundance|بہتات,کثرت
cultivation|کاشت,کھیتی
home country|وطن
living room|بیٹھک
reception hall|مہمان خانہ
guesthouse|مہمان خانہ
stone slab inside a well|کنویں کے اندر کی سل
to plait|گوندھنا,چوٹی بنانا
hurrah|واہ واہ
time and section|وقت اور حصہ
some time|کچھ وقت
known|معلوم
scholarship|وظیفہ
to tangle|الجھانا
ensnare|پھنسانا
foreign|غیر ملکی
beware|خبردار
to put someone to sleep|سلانا
breast|چھاتی
to show affection|پیار جتانا
lowly|حقیر,ادنی
to listen|سننا
back of ear|کان کا پچھلا حصہ
to chew|چبانا
family and house|گھر بار
to make someone kill|مروانا
to be struck|مار کھانا
be killed|مارا جانا
to be dependent|محتاج ہونا
to act cruelly|ظلم کرنا
with eyes closed|آنکھیں بند کیے
goddamn|لعنت
sighted|دیکھنے والا,بینا
to be seen|دکھائی دینا,نظر آنا
dagger|خنجر
expense|خرچ
expenses|اخراجات
fine ghee|خالص گھی
hate|نفرت
greenness|ہریالی,سبزہ
green grass|ہری گھاس
plant|پودا
saddle bags|خرجین
especially|خاص طور پر,خاص کر
blissful|مبارک
fruitful|پھل دار
to fling|پھینکنا
lassi|لسی
wild olive|جنگلی زیتون
cause|سبب,وجہ
wide open|کھلا ہوا
leather bag|چمڑے کا تھیلا
kitchen|باورچی خانہ
to become dirty|گندا ہونا
to be reconciled|صلح ہونا
stole|شال
gasping|ہانپنا
to sob convulsively|ہچکیاں لے کر رونا
redness|سرخی
food|کھانا,خوراک
bunch|گچھا
to rub|رگڑنا,ملنا
to graze a herd|ریوڑ چرانا
necessity|ضرورت
protected|محفوظ
student|طالب علم,شاگرد
destitute|محتاج,مفلس
hardworking|محنتی
flock owner|ریوڑ کا مالک
goodbye|خدا حافظ
suicide|خودکشی
to scare|ڈرانا
to be joined|جڑنا
to moan|کراہنا
of blowing nose|ناک صاف کرنے کی آواز
saddle bag|خرجین
closely|غور سے
to snarl|غرانا
side of head|سر کا پہلو
single-layered|اکہرا
one-eyed|کانا
loneliness|تنہائی
averting face|منہ پھیرنا
to be released|رہا ہونا,چھوٹنا
tramp|آوارہ
fatigued|تھکا ہوا
memory|یاد,یادداشت
to learn|سیکھنا
memorable|یادگار
cold and cough|نزلہ کھانسی
excellent|بہترین,زبردست
fine=zabr|عمدہ
very|بہت
homesick|وطن کو یاد کرنے والا
longing|آرزو,یاد
homesickness|وطن کی یاد
poisonous|زہریلا
cruel|ظالم
tyrant|ظالم
women|عورتیں
popular in the era|اپنے زمانے میں مقبول
landlord|زمیندار
chain|زنجیر
rust|زنگ
ring of pigeon's feet|کبوتر کے پاؤں کا چھلا
rusty|زنگ آلود
chin|ٹھوڑی
extreme|انتہائی
poison|زہر
financial|مالی
jaundice|یرقان
ruthless|بے رحم
deeply|گہرائی سے
being|وجود
having children|بال بچے دار
importunity|اصرار,ضد
zikr chant|ذکر
slope|ڈھلوان
responsible|ذمہ دار
agriculture|زراعت
to waste|ضائع کرنا
paying visit|زیارت,ملاقات
yearly wages|سالانہ اجرت
of yearly wages|سالانہ اجرت کا
on yearly contract|سالانہ ٹھیکے پر
utility bill|بل
them|انہیں
to them|انہیں
me|مجھے
to me|مجھے
thirteen|تیرہ
sixteen|سولہ
seventeen|سترہ
eighteen|اٹھارہ
nineteen|انیس
hundred thousand|لاکھ
I am|ہوں
we are|ہیں
you are|ہو
they are|ہیں
I was|تھا
I am not|نہیں ہوں
is not|نہیں ہے
to graze|چرنا,چرانا
to tend|چرانا
to take away|لے جانا
to pull out|نکالنا
to take out|نکالنا
to throw|پھینکنا
to wait|انتظار کرنا
to be patient|صبر کرنا
to wait for|انتظار کرنا
apprentice|شاگرد
labourer|مزدور
cleric|ملا
fly|مکھی
forest|جنگل
fort|قلعہ
Kalat|قلات
chilli|مرچ
pepper|مرچ
dates|کھجور
grapes|انگور
khaki|خاکی
understanding|سمجھ
short|چھوٹا
young|جوان
gently|آہستہ
sour|کھٹا
cheap|سستا
due|حق
strength|طاقت
knowledge|علم
learning|علم
perhaps|شاید
for the sake of|کی خاطر
kindness|مہربانی
guys|یارو,لوگو
sense of touch|چھونے کی حس
safety|سلامتی,حفاظت
guy|آدمی,لڑکا
respectable|معزز,عزت دار
like|جیسا,جیسے,کی طرح
for what|کس لیے
yearning|آرزو,حسرت
aspiration|آرزو,تمنا
at once|ایک ساتھ,یک دم
for a while|تھوڑی دیر کے لیے
console|تسلی
surely|ضرور,یقینا
out of sight|نظروں سے اوجھل
preoccupied|مصروف,کھویا ہوا
fodder|چارہ
rather|بلکہ
used up|ختم
vital|اہم
bungalow|بنگلہ
correct|صحیح,درست
whisker|مونچھ
forgiving|معاف کرنا,بخشش
distribution|تقسیم
powerless|بے اختیار,کمزور
forced|مجبور
steam|بھاپ
lust|ہوس
company|ساتھ,صحبت
directly|سیدھا,براہ راست
tall|لمبا,اونچا
up|اوپر
muzzle|تھوتھنی
authoritative|بااختیار
throw|پھینک
visit|چکر,ملاقات
fine=caŧŧí|جرمانہ
fine=gicen|عمدہ,صاف,بہترین
to rush|جلدی کرنا,دوڑنا
interference|مداخلت
hookah|حقہ
to become popular|مشہور ہونا
which day|کس دن
little|چھوٹا,تھوڑا
to be finished|ختم ہونا
to escape|فرار ہونا,بچ نکلنا
to drip|ٹپکنا
fate|تقدیر,نصیب
whereabouts|اتا پتا
information|معلومات,اطلاع
slit|شگاف,درز
shade|سایہ
anyway|بہرحال
without purpose|بلا مقصد
boyfriend|یار,دوست
cheerful|خوش مزاج,خوش
crazy|پاگل,دیوانہ
use|استعمال,کام
portable house|خیمہ
pill|گولی
flower garden|گلزار,پھولوں کا باغ
guess|اندازہ
scolding|ڈانٹ
wondering|حیران
come=hala|آؤ
do it|کرو
I wish|کاش
in which|جس میں,کس میں
lunge|جھپٹ,حملہ
charge|حملہ
to make flat|چپٹا کرنا
count|گنتی
time lapse|وقفہ
real|اصلی,حقیقی
my dear|میرے پیارے
struggle|جدوجہد
resistance|مزاحمت
cradle|جھولا,پنگھوڑا
audience|حاضرین
pledge|عہد,وعدہ
court case|مقدمہ
act|عمل,فعل
deed|عمل,کام
anyone|کوئی,کوئی بھی
by the side of the head|سر کے پاس
herd|ریوڑ
goatherd|چرواہا,گڈریا
well=ki are|خیر
well=yańra|خیر
well=yańran|خیر
well=yarań|خیر
gossip|گپ شپ
to take the initiative|پہل کرنا
trample|روندنا
to hit|لگنا,ٹکرانا
to be felt|محسوس ہونا
to be played|بجنا
to be lit up|روشن ہونا
indiscriminately|بلا امتیاز
generally|عام طور پر
goods|سامان,مال
party|دعوت,محفل
grocery|سودا سلف
lord|مالک,آقا
beside|پاس,ساتھ
masjid|مسجد
equivalent|برابر,ہم پلہ
translation|ترجمہ
marrow|گودا
kernel of a nut|گری,مغز
to be available|ملنا,دستیاب ہونا
rich man and others|امیر وغیرہ
trivial thing|معمولی چیز
gathered|جمع,اکٹھا
period|مدت,عرصہ
ahead|آگے
further|اور آگے,مزید
isn't it|ہے نا
perspective|نقطہ نظر
view|منظر,نظارہ
showing|دکھانا
harm|نقصان
back=pad|پیچھے,واپس
back=padá|واپس,پیچھے
evident|ظاہر,واضح
determined|پکا,پرعزم
sour milk|کھٹا دودھ,لسی
wall side|دیوار کی طرف
travel by foot|پیدل سفر
mat|چٹائی
eardrum|کان کا پردہ
to show up|ظاہر ہونا
to be broken|ٹوٹنا
to crumble|ریزہ ریزہ ہونا
wage work|مزدوری
fulfilled|پورا
to stay|ٹھہرنا,رہنا
moving|چلتا ہوا
quarantine|الگ رکھنا
track|نشان,کھوج
frustration=rańg|جھنجھلاہٹ
right=rást|صحیح,درست
right=hakk|حق
right=saí|صحیح
righteousness|راستی,نیکی
active|سرگرم,رواں
up to|تک
pot|برتن,دیگچی
tempest|طوفان
to hurry|جلدی کرنا
I order|میرا حکم ہے
to put in|ڈالنا
second=sáhat|سیکنڈ,لمحہ
informed|باخبر
to fail a test|امتحان میں فیل ہونا
majesty|حضور
front|سامنے,اگلا حصہ
bet|شرط
cane|چھڑی,بید
horsewhip|چابک
pile|ڈھیر
as a result of|کے نتیجے میں
tough|سخت
toughness|سختی
melody|سر,دھن
to hop|اچھلنا,پھدکنا
to pop out|اچھل کر نکلنا
very young|کم سن
senses|ہوش,حواس
kind of bread|ایک قسم کی روٹی
whilst|جب کہ
crest|کلغی
land|زمین
as long as|جب تک
heat wave|لو
throne|تخت
loud|اونچا
beam of the roof|شہتیر
provision|زاد راہ,توشہ
quick|تیز,پھرتیلا
in company|مل کر
force|زور,طاقت
nonsense|بکواس
lifespan|عمر
obsession|وہم
existence|وجود
type|قسم
turn|باری
time=vár|دفعہ,بار
time=várí|دفعہ,بار
round|چکر,باری
mediator|ثالث
peace maker|صلح کرانے والا
memorial feast|خیرات,فاتحہ کا کھانا
released|رہا,آزاد
state of mind|ذہنی حالت
to make someone read|پڑھوانا,پڑھانا
arms|بازو,آغوش
close|قریب
fragrance|خوشبو
smell=gand|بدبو,بو
a while|تھوڑی دیر
reflection|عکس
felt coat|نمدے کا کوٹ
coming|آنا,آتا ہوا
eating|کھانا
to look|دیکھنا
to happen|ہونا,واقع ہونا
to place|رکھنا
fowl|مرغی
rat|چوہا
stomach|پیٹ,معدہ
soil|مٹی
ghee|گھی
charpoy|چارپائی
sheet|چادر
task|کام
noon|دوپہر
great|بڑا,عظیم
warm|گرم
so|اس لیے,تو
however|تاہم,لیکن
bravo|شاباش
light=subak|ہلکا
light=halka|ہلکا
cold=zukám|زکام
look=ba ki|دیکھو
look=bar ki|دیکھو
look=belí|دیکھو
look=dáde|دیکھو
look=ede|دیکھو
when=hamun|جب
may peace be upon you=válek salám|وعلیکم السلام
to call|بلانا,پکارنا
to distribute|بانٹنا,تقسیم کرنا
to swing|جھولنا
to run|دوڑنا,بھاگنا
whew|اف
of popping|پٹاخے کی آواز
back=puşt|پیٹھ
well=cáh|کنواں
well=tandurust|تندرست
pastry|پیسٹری
fun killing|رنگ میں بھنگ
friends|دوست
brothers|بھائی
to love|محبت کرنا,پیار کرنا
to make someone look|دکھانا
to make someone take away|لے جانے پر لگانا
to make someone get up|اٹھانا
to wither|مرجھانا
to make someone laugh|ہنسانا
to annoy|تنگ کرنا,ستانا
to crumble something|چورا کرنا
to fly|اڑنا
to ride|سواری کرنا,سوار ہونا
to mount|سوار ہونا
to smile|مسکرانا
to marry|شادی کرنا
to answer|جواب دینا
to reply|جواب دینا
to change|بدلنا,تبدیل ہونا
to gather|جمع ہونا
to fight|لڑنا
to push|دھکا دینا
to pray|دعا کرنا
to pray=numáz kann-ińg|نماز پڑھنا,نماز ادا کرنا
lamp=battí|بتی,چراغ
to shout=hakkal kann-ińg|چیخنا
to hit=xall-ińg|مارنا
to congratulate|مبارکباد دینا,مبارک دینا
to fill|بھرنا
to dance|ناچنا
to embroider|کڑھائی کرنا
to play|کھیلنا
to attack|حملہ کرنا
to borrow|ادھار لینا
to clap|تالی بجانا
to anoint|تیل ملنا
to decide|فیصلہ کرنا
to greet|سلام کرنا
to order|حکم دینا
to permit|اجازت دینا
to allow|اجازت دینا
to go mad|پاگل ہونا
to disappear|غائب ہونا
to decrease|کم ہونا
to cool|ٹھنڈا کرنا
to spoil|خراب کرنا
to free|آزاد کرنا
to spit|تھوکنا
to thank|شکریہ ادا کرنا
to smell|سونگھنا,بو آنا
to devastate|تباہ کرنا
to distinguish|فرق کرنا
to drown|ڈوبنا
to bellow|ڈکارنا
to give a fall|گرانا
to make an onslaught|حملہ کرنا
to cover up|ڈھانپنا
to bleat like a goat|بکری کی طرح ممیانا
to bleat like a sheep|بھیڑ کی طرح ممیانا
to belch|ڈکار لینا
to flatten|چپٹا کرنا
to gurgle like a camel|اونٹ کی طرح بلبلانا
to low like cattle|گائے کی طرح رانبھنا
to be scared|ڈر جانا
to muddle|گڈمڈ کرنا
to hiccough|ہچکی لینا
to whistle|سیٹی بجانا
to herd|ہانکنا
to scrape out|کھرچنا
to poison|زہر دینا
to groan|کراہنا
to bore out|سوراخ کرنا
to cut in pieces|ٹکڑے ٹکڑے کرنا
to keep back|روکے رکھنا
to lap up|لپ لپ کر پینا
to smear|لیپنا
to stammer|ہکلانا
to blink|پلک جھپکنا
to hatch|انڈوں سے بچے نکالنا
to talk in one's sleep|نیند میں بولنا
to get ready|تیار ہونا
to recoil|پیچھے ہٹنا
to smooth out|ہموار کرنا
to covet|لالچ کرنا
to prance|اچھلنا کودنا
to sprout|پھوٹنا,اگنا
to choke|گلا گھٹنا
to pluck up|اکھاڑنا
to be displaced|جگہ سے ہٹنا
to hammer|ٹھونکنا
to increase|بڑھنا
to squat|اکڑوں بیٹھنا
to buzz|بھنبھنانا
to knead|گوندھنا
to soak|بھگونا
to measure grain|اناج ناپنا
to throw up|قے کرنا
to howl|چیخنا,ہوکنا
to shear|اون کترنا
to gird up|کمر کسنا
to wash the head|سر دھونا
to grind corn|اناج پیسنا
to peel|چھیلنا
to strain through cloth|کپڑے سے چھاننا
to squeeze|نچوڑنا,دبانا
to wash clothes|کپڑے دھونا
to neigh|ہنہنانا
to hem|کنارہ سینا
to plane|رندہ کرنا
to faint|بے ہوش ہونا
to provoke|اکسانا
to get excited|جوش میں آنا
to get confused|الجھنا,گڑبڑانا
to be sifted|چھنا جانا
to be annoyed|تنگ ہونا,چڑنا
to be rid of|چھٹکارا پانا
to descend|اترنا
to be alarmed|گھبرانا
to break out|پھوٹ پڑنا
to filtrate|چھاننا
to get unhemmed|ادھڑنا
to be numbed|سن ہونا
to become dry|سوکھنا
to sweep up|جھاڑو سے سمیٹنا
to grow up|بڑا ہونا
rush=alma|جھپٹ,ہلہ
rush=gummut|جلد بازی,ہجوم
goblin=balá|بلا,بھوت
guarantee=barosa|بھروسا,ضمانت
senseless=besudd o samá|بے سدھ,بے ہوش
senseless=besud|بے سدھ,بے ہوش
shameless=beģaerat|بے غیرت,بے شرم,بے حیا
company=birádarí|ساتھی,صحبت
in God's name=bismilláh|بسم اللہ,اللہ کے نام پر
holy=buzurg|بزرگ,مقدس,پاک
basin=dámán|دامن
basin=diyámán|دامن
evening prayer=dígar|عصر,عصر کی نماز
honorable=ģaerattí|غیرت مند,عزت دار
hero=ģází|غازی,بہادر,ہیرو
guess=gumán|گمان,اندازہ
truth=hakíkat|حقیقت,سچ,سچائی
cocaine=hírvan|ہیروئن
cocaine addict=hírvaní|ہیروئن کا عادی
iron=istirí|استری
procession=jan|بارات
revenge and fight=jańg o jadal|جنگ و جدل
experienced=jihándída|جہاندیدہ,تجربہ کار
to appeal=káŧum harf-ińg|اچھا لگنا
Mecca=kilba|قبلہ,مکہ
supporter=kumakkár|مددگار,حامی
unsupported=lácár|لاچار,بے سہارا
suitable=láix|لائق,مناسب
boss=máí-báp|مائی باپ,مالک
possible=majál|مجال,ممکن
wish=marzí|مرضی,خواہش
infant=másúm|معصوم,بچہ,شیرخوار
good taste=mazza|مزہ,ذائقہ
favor=minnat|منت,احسان,مہربانی
headman=motabar|معتبر,سردار
claimant=muddaí|مدعی,دعویدار
blessing=nek-duá|دعا,نیک دعا,برکت
blessing=nek-duáí|دعا,نیک دعا,برکت
belt loop=nífa|نیفہ
plain=nilláí|سادہ
showing=nişán|دکھاوا,دکھانا
British=parańgí|انگریز,فرنگی
report=parca|پرچہ,رپورٹ
section=pás|پہر,حصہ
wanderer=paxír|فقیر,آوارہ
temple=pír|مزار,درگاہ
post=posŧ|اسامی,عہدہ
kind=raeşá|مہربان
upbringing=rasm|تربیت,پرورش
will=razá|رضا,مرضی
arrogance=rob|رعب,غرور,تکبر
to act arrogantly=rob kann-ińg|رعب جمانا,غرور کرنا
sustenance=rozí|روزی,رزق
calmness=sabar|صبر,سکون
to take a look=sael kann-ińg|سیر کرنا,نظر ڈالنا
tourism=sael o savádí|سیر و سیاحت,سیاحت
sale=saodá|سودا,فروخت
government=sarkár|سرکار,حکومت
reward=saváb|ثواب,انعام
guard=sipáí|سپاہی,پہرے دار
desolate=sun|سنسان,ویران
mood=tab|طبیعت,مزاج
obligation=taklíf|ذمہ داری,فرض,تکلیف
venture=taokal|توکل,جرات
persuasion=tassallí|تسلی,منانا
reparation=táván|تاوان,تلافی
tornado=túfán|طوفان,بگولا
tap=ŧap|نلکا,ٹونٹی
appearance=vadí|ظہور,نمودار ہونا
protector=váris|وارث,محافظ
foreign=viláyattí|ولایتی,غیر ملکی
compulsion=zorákí|زبردستی,مجبوری
up to=razáí|مرضی پر
press=áhválakárí|پریس,ذرائع ابلاغ
to stop=ađ kann-ińg|رکاوٹ بننا
to stop=band kann-ińg|بند کرنا,روکنا
to stop=kiŧ kann-ińg|روکنا
to operate=calleńg-ing|چلنا
to press=dab tin-ińg|زور سے دبانا
to melt=dír kann-ińg|پگھلانا
to turn back=haŕs-ińg|موڑنا,لوٹانا,واپس لانا
to stop=haŕs-ińg|روکنا
to glitter=jʰarakk-ińg|چمکنا,جھلکنا
to stretch=kaş kann-ińg|انگڑائی لینا,پھیلانا,تاننا
to roll=kúr-ińg|لپیٹنا,لڑھکانا
to promise=mann-ińg|وعدہ کرنا
to roll=pʰeŕ-ińg|لپیٹنا,لڑھکانا
to make swell=piriff-ińg|پھلانا
to grumble=raŧ-ińg|بڑبڑانا
to roll=reŕ tin-ińg|لڑھکانا,لپیٹنا
to stop=sal-ińg|رکنا
to start=sar hall-ińg|آغاز کرنا,شروع کرنا
to start=şurú mann-ińg|شروع ہونا
to wake up=ŧúh-ińg|جگانا
to carry=đoh-ińg|ڈھونا,اٹھانا,لے جانا
papa=abbá|ابا,باپ
simple-minded=aboj|بھولا بھالا
witless=aboj|بے وقوف
half-ripe ears of corn=ábos|مکئی کے ادھ پکے بھٹے
species of grass used as fodder=ađđina|چارے کی ایک گھاس
front picketing rope of a horse=agáŕí|گھوڑے کی اگاڑی
to tie up by the foreleg=agáŕí kann-ińg|اگلی ٹانگ سے باندھنا
grass  used as fodder=áģut|چارے کی ایک گھاس
midsummer=áhaŕ|وسط گرما
harvest payment in kind to menials=áhat|فصل پر کمیوں کا اناج
mustard seed=ahur|سرسوں کے بیج
spotted plum-coloured cloth made in sind=ajrak|سندھ کا چتی دار اودا کپڑا
crossness=aks|چڑچڑاپن
jealousy=aks|حسد,جلن
to be cross=aks kann-ińg|ناراض ہونا
to be jealous=aks kann-ińg|حسد کرنا,جلنا
certainly not=ala|ہرگز نہیں
not a bit=ala|ذرا بھی نہیں
certainly not=alavá|ہرگز نہیں
not a bit of it=alavá|بالکل بھی نہیں
sacrifice with patient smeared with blood=alej|خون لگا کر صدقہ
commotion=allá|ہنگامہ
heap of wheat and flour for domb=allá-đer|ڈوم کے لیے گندم آٹے کا ڈھیر
needlework pattern=alli|کڑھائی کا نمونہ
species of wild onion used for chewing gum=álŕo|ایک قسم کا جنگلی پیاز
the tree dodonaea viscosa=anár-trik|سنتھا کا درخت
one side of a pack-animal's load=ánđa|لدے جانور کے ایک طرف کا بوجھ
log-fire=ańgaŧáí|الاؤ
log-fire=ańgaŧí|الاؤ
to pile logs for a fire=ańgaŧí kann-ińg|الاؤ کے لیے لکڑیاں چننا
sprouting a few inches above ground=ańgúrí|زمین سے چند انچ اگا ہوا
to be=ann-ińg|ہونا
yet=anná-iská|ابھی
yet=annáská|ابھی
children's food=appá|بچوں کا کھانا
overcome with sorrow=appá|غم سے نڈھال
children's food=appo|بچوں کا کھانا
rabies=aŕ|باؤلا پن
which ones=arák|کون سے
whence=aráká|کہاں سے
by what way=aráká|کس راستے سے
towards what direction=aráńgáí|کس طرف
crushed grain=árdáva|دلا ہوا اناج
rabid=aŕí|باؤلا
ravenous=aŕí|ندیدہ
starving=aŕí|بھوک سے بے حال
obstacle=aŕí|رکاوٹ
obstruction=aŕí|اڑچن
manikin=ariģko|بونا
fellow=ariģko|آدمی,بندہ
manikin=ariko|بونا
fellow=ariko|آدمی,بندہ
cubit=ariş|ہاتھ بھر کا ناپ
fie=arro|تف,لعنت
looking at only one thing=asi-xaní|ایک ہی چیز کو دیکھنے والا
wantonly=áskár|بلاوجہ شرارت سے
intentionally=áskár|جان بوجھ کر
deliberately=áskár|دانستہ
for nothing=áskár|بے فائدہ,یونہی
the grass erysimum repandum=atam-bae|ایک جنگلی گھاس
wag-tail=atam-cuk|ممولا
a clematis used as vegetable and fodder=aveşk|ساگ اور چارے کی ایک بیل
powder flask=azģatí|بارود دان
spotted=bađđí|چتی دار
piebald=bađđí|چتکبرا
to steam=báf kann-ińg|بھاپ دینا
to smoke=báf kann-ińg|دھواں دینا
well-to-do=bágíá|خوشحال
camel-grazier=bagjat|ساربان
sheep-fold=bahán|بھیڑوں کا باڑا
camel-fold=bahán|اونٹوں کا باڑا
cow-pen=bahán|گائے کا باڑا
herd of donkeys=báhir|گدھوں کا ریوڑ
uncivilised=bahúş|غیر مہذب
bracelet of silver or ivory=báíńk|چاندی یا ہاتھی دانت کا کنگن
imperfectly dressed=baj-páş|ادھورے لباس والا
brother's wife=bájáí|بھابھی
camel-grazier=bajgat|ساربان
offering  to neighbours=bájí|پڑوسیوں کو کھانے کا تحفہ
wrestling=bak|کشتی
to wrestle=bak hall-ińg|کشتی لڑنا
withered grasses and crops=bál|سوکھی گھاس اور فصلیں
dry fodder=bál|سوکھا چارہ
accursed=balazír|ملعون
wretched=balazír|بدبخت
typhus=ballá-hiļ|ٹائفس بخار
thumb=ballá-hor|انگوٹھا
bigness=baluní|بڑائی
largeness=baluní|بڑا پن
full growth=baluní|پوری بڑھوتری
embankment=bannao|بند,پشتہ
to embank for irrigation=bannao kann-ińg|آبپاشی کے لیے بند باندھنا
whorl of the hair=baonrí|بالوں کا بھنور
in good health=baŕ|تندرست
proficient=baŕ|ماہر
pimp's wage=báŕ|دلال کی اجرت
pimp=báŕ-xor|دلال
fat calf=báŕao|موٹا بچھڑا
shoulder-blade=bardast|شانے کی ہڈی
pimp=báŕí|دلال
wall cupboard=bariála|دیوار کی الماری
to make dry=bárif-ińg|خشک کرنا
to dry=bárif-ińg|سکھانا
to hire=báŕo kann-ińg|کرائے پر لینا
belonging to the desert=barrí|صحرائی
enlistment=bartí|بھرتی
recruiting=bartí|فوج میں بھرتی
to recruit=bartí kann-ińg|بھرتی کرنا
quail=báŕú|بٹیر
trestle for household rugs=barúk|بستر رکھنے کی گھڑونچی
pimp=baŕva|دلال
pimping=baŕvaí|دلالی
to pimp=baŕvaí kann-ińg|دلالی کرنا
uprising and downsitting=baş-o-túļ|اٹھنا بیٹھنا
uprising and downsitting=baş-túļ|نشست و برخاست
consorting=baş-túļ|میل جول
intercourse=baş-túļ|میل ملاپ
to become hot=básińg-ing|گرم ہونا
summer rains=başşám|گرمیوں کی بارشیں
enteric fever=básun-hiļ|میعادی بخار
top=báŧaģ|چوٹی
summit=báŧaģ|چوٹی
whorl of the hair=baúrí|بالوں کا بھنور
tatters=báxo-búŧí|چیتھڑے
to tear to shreds=báxo-búŧí kann-ińg|چیتھڑے اڑانا
tenancy=bazģarí|مزارعت
tenant's share of produce=bazģarí|مزارع کا حصہ
to repel=baźź-ińg|دور ہٹانا
to fill with revulsion=baźź-ińg|متنفر کرنا
to step over=be-bál-ińg|پھلانگنا
to stride across=be-bál-ińg|لانگھنا
to hold cloth against body to measure=be-hall-ińg|کپڑا بدن سے لگا کر ناپنا
to make turn back=be-haŕsef-ińg|واپس پلٹانا
to recover=be-haŕsef-ińg|واپس حاصل کرنا
to bathe oneself=be-şol-ińg|خود نہانا
vagabond=bebáva|آوارہ
rogue=bebáva|بدمعاش
knuckle-bone=beđí|گھٹنے کی گٹی
ankle=beđí|ٹخنہ
to play knuckle-bones=beđí xall-ińg|گٹیاں کھیلنا
broth=bedir|یخنی
soup=bedir|شوربا
broth=bedirí|شوربا
relish=bedirí|سالن
vegetables taken with bread=bedirí|روٹی کے ساتھ کی ترکاری
half a day or night=belam|آدھا دن یا رات
one of two meals=belam|دو میں سے ایک وقت کا کھانا
patch in a river-bed=benŧ|دریا کی تہہ میں زمین کا ٹکڑا
nameless=bepin|بے نام
insignificant=bepin|معمولی,ناچیز
namelessness=bepiní|گمنامی
leaving no name behind=bepiní|بے نام و نشان رہنا
plum=ber|آلو بخارا
back again=ber|دوبارہ واپس
returned=ber|لوٹا ہوا
to surround=ber-ińg|گھیرنا
turning=berav|موڑ
return=berav|واپسی
knuckle-bone=beŕí|گھٹنے کی گٹی
boat=beŕí|کشتی
fetter=beŕí|بیڑی
wretch=beŕí-ģark|کم بخت
derelict=beŕí-ģark|لاوارث,دھتکارا ہوا
lifeless=besá|بے جان
patch of culturable land in river-bed=beŧ|دریا کی تہہ میں قابل کاشت زمین
cavern=bʰáđ|غار
enlistment=bʰartí|بھرتی
whorl of the hair=bʰáúnrí|بالوں کا بھنور
hillock=bʰuŧ|ٹیلہ
wild thorny plant pycnocycla aucheriana=bíbí-búŧao|ایک خاردار جنگلی پودا
mother's breast=biccí|ماں کی چھاتی
water-shed=bídrańg|پن دھارا
filly=biháń|بچھیری
contributions towards family expenditure like marriage=bijjár|شادی وغیرہ کے خرچ میں چندہ
bow and quiver=bil-jába|تیر کمان اور ترکش
responsibility=billa|ذمہ,سپردگی
responsibility=billav|ذمہ,سپردگی
small kid-pen=bilum|میمنوں کا چھوٹا باڑا
hunger and thirst=bín-o-malás|بھوک پیاس
rush=bíŕ|ہلہ,حملہ
to rush at=bíŕ kann-ińg|جھپٹنا
wildness=birrí|وحشی پن
sieve=birve|چھلنی
to sift=birve kann-ińg|چھاننا
to be baked=bisińg-ing|پکنا
to ripen=bisińg-ing|پک کر تیار ہونا
baked=bissun|سینکا ہوا
cooked=bissun|پکا ہوا
wild plant eremostachys vicaryi=bíşxaf|ایک جنگلی پودا
dusk=bitrappa|شام کا دھندلکا
dusk=bitrappa-şám|شام کا دھندلکا
hillock=biŧ|ٹیلہ
common-sense=bod|سوجھ بوجھ
to recover sense or strength=bod kann-ińg|ہوش یا طاقت بحال ہونا
to be covered with vermin=bođ kann-ińg|جوئیں پڑنا
simpleton=bodalá|بھولا,بدھو
foolishness=bodaláí|بے وقوفی
proprietary share of land produce=bohar|پیداوار میں مالکانہ حصہ
proprietary share of produce=boharí|پیداوار کا مالکانہ حصہ
sweepings=bohárí|کوڑا کرکٹ
cry of he-goat when covering=bokińg|جفتی کے وقت بکرے کی آواز
with white blaze and points=boláí|سفید ماتھے اور پیروں والا
power of nourishment=bom|غذائی قوت
nutritious=bomí|غذائیت بخش
vermin=boŕ|جوں
master=botár|مالک
landlord's share of produce=botárí|مالک کا حصہ
rent=botárí|لگان
rubbish=búc|کوڑا
mess=búc|گند
stumbling=budŕú|ٹھوکر کھانا
to stumble=budŕú hall-ińg|ٹھوکر کھانا
to fry=bugg-ińg|بھوننا
fried=buggí|تلا ہوا
to fry=buggí kann-ińg|بھوننا
proprietary share of land-produce=búháńgav|زمین کی پیداوار میں مالکانہ حصہ
irrigation water-divide=búharí|آبپاشی کے پانی کا بٹوارا بند
bunged up=buj|بند,ٹھسا ہوا
bung=bujjí|ڈاٹ
plug=bujjí|ڈٹا
stopper=bujjí|ڈاٹ
dog other than greyhound=búr|عام کتا
sheep-dog=búr|رکھوالی کا کتا
lump of sugar=búra|مصری کی ڈلی
within an ace=búraseŧi|بال بال
all but=búraseŧi|قریب قریب
murmuring=buŕbuŕ|کلکل
bubbling=buŕbuŕ|بلبلانے کی آواز
to murmur=buŕbuŕ kann-ińg|گنگنانا
to bubble=buŕbuŕ kann-ińg|بلبلے اٹھنا
to murmur=buŕbur-ińg|گنگنانا
to bubble=buŕbur-ińg|بلبلے اٹھنا
small bit=buruŧ|ذرا سا ٹکڑا
crumb=buruŧ|ریزہ
dusty=bus|گرد آلود
dusty=busi|گرد آلود
ducat=butkí|اشرفی
hillock=buŧ|ٹیلہ
ghee from fat-tailed sheep's tail=buŧor-sí|دنبے کی چکی کا گھی
doggy=buŧŧo|کتا,پلا
matted=búź|الجھے جمے ہوئے
tangled=búź|الجھا ہوا
shaggy=búźí|جھبرا
short grass=cáb|چھوٹی گھاس
scrub=cáb|جھاڑ جھنکاڑ
lisping=cac|تتلانے والا
mispronouncing=cac|غلط تلفظ کرنے والا
to lisp=cac kann-ińg|تتلانا
to mispronounce=cac kann-ińg|غلط تلفظ کرنا
dirty-face=caģaŧ-moní|گندے منہ والا
backward glance in running=cak|دوڑتے ہوئے پیچھے نظر
to look back in running=cak xall-ińg|دوڑتے ہوئے پیچھے دیکھنا
dice-box=cakkar-đabbí|پانسے کی ڈبیا
bead bracelet=cakmí|منکوں کا کنگن
spinning round=cal|چکر کھاتا ہوا
spin=cal|گھومنا,چکر
to be spun round=cal kun-ińg|گھمایا جانا
to whirl=cal kun-ińg|چکرانا
girl's whirling game=calako|لڑکیوں کا گھومنے والا کھیل
whirligig=calako|پھرکی
foot-rot=cálaŕí|کھر پکا مرض
to become cracked=caleńg-ing|تڑخنا
to split=caleńg-ing|پھٹنا
to pass current=call-ińg|رائج ہونا
hunt-the-ring game=callav-púc|انگوٹھی ڈھونڈنے کا کھیل
wrist=camba|کلائی
paw=camba|پنجہ
to shake hands=camba tin-ińg|ہاتھ ملانا
to join=camba tin-ińg|ملانا,جوڑنا
wall of fort or courtyard=cambar|قلعے یا صحن کی دیوار
cucumber=cambar-xiál|کھیرا
wild plant malcolmia africana=cambarak|ایک جنگلی ساگ
jasmine=cambelí|چنبیلی
stained=cambur|داغ دار
bead necklace=camklí|منکوں کی مالا
wink=cammuk|آنکھ کا اشارہ
to wink=cammuk kann-ińg|آنکھ مارنا
semi-circular gold or silver head ornament=caońk|سر کا نیم گول زیور
fly-flap=caorí|مورچھل
feather fan=caorí|پروں کا پنکھا
to smack tongue in eating=cap-cap kann-ińg|کھاتے ہوئے چٹخارے لینا
dancing-ground marked by circle of stones=cáp-jahí|پتھروں کے دائرے والا ناچ کا میدان
wooden bat for washing clothes=capońk|کپڑے دھونے کا ڈنڈا
weighted hurdle for threshing=cappar|گاہنے کا وزنی ٹٹر
topsy-turvydom=cappí-rástí|الٹ پلٹ
disorder=cappí-rástí|بدنظمی
to turn upside down=cappí-rástí kann-ińg|الٹ دینا
red-hot embers=cár|دہکتے انگارے
simply=caŕa|بس یونہی
merely=caŕa|محض,صرف
to spy out=cárí kann-ińg|جاسوسی کرنا
to scout=cárí kann-ińg|ٹوہ لینا
wild plant used as fodder=cárko|چارے کا ایک جنگلی پودا
wild plant used for cough mixture=carmáíńg|کھانسی کی دوا کا جنگلی پودا
canter=cárnála|پویا چال
shot=carra|چھرا
pellet=carra|چھرہ,گولی
wooden grindstone-pin holder=caşik|چکی کی کیلی کا لکڑی کا سہارا
a wild plant=caşşam|ایک جنگلی پودا
to mock at=cattar kann-ińg|مذاق اڑانا
ruined=caŧ|برباد
destroyed=caŧ|تباہ
good-for-nothing=caŧŧ|نکما
to impose fines on=caŧŧí şáģh-ińg|جرمانہ لگانا
split=cáx|دراڑ
to drive off=cax kann-ińg|بھگا دینا
to make to crack=cáx tin-ińg|تڑخانا
to split=cáx tin-ińg|پھاڑنا,چیرنا
cloven hoof=caxulk|چرا ہوا کھر
hoof of cloven animal=caxulk|چرے کھر والے جانور کا کھر
cloven-hoofed=caxulkí|چرے ہوئے کھروں والا
scratch=cáxur|خراش
memorial pile of stones=ceda|یادگاری پتھروں کا ڈھیر
cairn=ceda|پتھروں کا مینار
marsh=cʰáŕ|دلدل
meadow=cʰáŕ|چراگاہ
spring-cleaning of water-channels=cʰeŕ|نالیوں کی بہار کی صفائی
mirage=cʰol|سراب
grimace=cibí|منہ چڑانا
unripe melon=cibiŧ|کچا خربوزہ
house lizard=cicí|چھپکلی
sweeties=cící|مٹھائیاں
sound used to drive on a goat=cih|بکری ہانکنے کی آواز
right side up of a knuckle-bone=cik|گھٹنے کی گٹی کا سیدھا رخ
click expressing negation=cik|انکار کی ٹچ کی آواز
deadly enemies=cik-o-puŕz|جانی دشمن
gulley=cíl|کھائی
water-cut=cíl|پانی کا کٹاؤ
fissure=cíl|دراڑ
to load up in double bundles=cillí kann-ińg|دہرے گٹھوں میں لادنا
banquet=cíncoşa|ضیافت
strawberry roan=cíní|گلابی مائل سرنگ گھوڑا
twig for lighting a fire=cińjik|آگ جلانے کی ٹہنی
travelling bag=cinta|سفری تھیلا
lapse of time=cir|وقت کا گزرنا
ramble=cir|سیر
passage=cir|گزرگاہ
to pass by=cir xall-ińg|پاس سے گزرنا
spark=ciŕińg|چنگاری
matting=cittir|چٹائی
floor-covering=cittir|فرشی بچھونا
sound used in driving cattle=cíxánŧ|مویشی ہانکنے کی آواز
bark of tree=cođí|چھال
chip=cođí|لکڑی کا ٹکڑا
bark of tree=cođińk|چھال
chip=cođińk|لکڑی کا ٹکڑا
poke=cok|ٹہوکا
thrust=cok|دھکا
lucerne in its first or last stage=conđ|پہلی یا آخری کٹائی والا رجکا
short rib=corí-tark|چھوٹی پسلی
as much as four fingers will hold=coŕú|چار انگلیوں بھر
zigzagging=coŧ-rást|ٹیڑھا میڑھا
variable=coŧ-rást|بدلتا رہنے والا
skylark=coŧelí|چنڈول
top-knot=coŧí|چوٹی,کلغی
summit=coŧí|چوٹی
women's plaited hair=coŧil|عورتوں کے گندھے ہوئے بال
skylark=coŧolí|چنڈول
hide-and-seek=cúc|آنکھ مچولی
sucker=cúcik|پودے کی جڑ کی شاخ
tendril=cúcik|بیل کا تنتو
leveret=cuģuŕ|خرگوش کا بچہ
ravenous=cuh|سخت بھوکا
call to a dog=cuh|کتے کو بلانے کی آواز
steady run=cul|ہموار دوڑ
spilling=culuk|چھلکنا
overflow=culuk|طغیانی
to be spilled=culuk hall-ińg|چھلک جانا
lime=cún|چونا
slaked lime=cún|بجھا ہوا چونا
uvula=cuná-dúí|حلق کا کوا
walnut=cuná-jaoz|اخروٹ
lock of hair=cunđ|بالوں کی لٹ
top-knot=cunđ|چوٹی
tufted=cunđí|کلغی دار
pinch of something=cúnđí|چٹکی بھر
pinch=cúnđik|چٹکی
squeeze=cúnđik|دبانا
to be silent=cup kann-ińg|خاموش رہنا
secrecy=cup-cupátí|رازداری
calm=cup-cupátí|سکون
small hill-stream=cur|چھوٹی پہاڑی ندی
young branch=cúŕ|نئی ٹہنی
shoot=cúŕ|کونپل
to waste away=cuŕ-ińg|گھلتے جانا
tent-rope=cúŕí|خیمے کی رسی
streamlet=currí|ندی
to make water=curro kann-ińg|پیشاب کرنا
to make water=curro xall-ińg|پیشاب کرنا
bladder=curro-dán|مثانہ
as much as held in the palm=curú|ہتھیلی بھر
scallop shell=cúşáńk|گھونگھے کا خول
medicinal drops=cuŧŧok|دوا کے قطرے
short-bearded=cuŧuk-ríş|چھوٹی داڑھی والا
with a nanny-goat beard=cuŧuk-ríş|بکری جیسی داڑھی والا
condition of having a short beard=cuŧuk-ríşí|داڑھی کا چھوٹا پن
call to a sheep=đ-r-r-r|بھیڑ کو بلانے کی آواز
bird-trap=đab|پرندوں کا پھندا
pressure=đab|دباؤ
to set a trap=đab taf-ińg|پھندا لگانا
with hanging horns=đabbí|لٹکتے سینگوں والا
pouch for tobacco=đabbí|تمباکو کی تھیلی
snuff-box=dabulí|نسوار کی ڈبیا
highway=dag|شاہراہ
wild onion scorzonera=daģám|جنگلی پیاز
kid=daģar|بکری کا بچہ
small kid=daģú|بکری کا چھوٹا بچہ
warning=đáh|تنبیہ
alarm=đáh|خطرے کی اطلاع
war news=đáh|جنگ کی خبر
curds=đahí|دہی کے چھیچھڑے
witch=đáhinđ|چڑیل
in this manner=dahun|اس طرح
dowry=đáj|جہیز
incision=đak|چیرا
hereafter=dákáne guđ|آئندہ
after this=dákáne guđ|اس کے بعد
hereafter=dákáne pad|آئندہ
after this=dákáne pad|اس کے بعد
earthen pot=dakkí|مٹی کا برتن
gravelly ground along a hill skirt=đal|پہاڑ دامن کی کنکریلی زمین
large spade with long handle=đal|لمبے دستے والا بیلچہ
pulse=đál|دال
porridge=đál|دلیا
to divide irrigated land=đal kann-ińg|سیراب زمین تقسیم کرنا
not ground properly=đalida|ناقص پسا ہوا
fine=đanđ|جرمانہ
lake=đanđ|جھیل
to fine=đanđ kann-ińg|جرمانہ کرنا
thick stick=đanđa|موٹی لاٹھی
club=đanđa|ڈنڈا
to threaten=daŕaka tin-ińg|دھمکانا
to intimidate=daŕaka tin-ińg|ڈرانا
this one over here=dárako|ادھر والا یہ
pawing of the ground=daŕao|پاؤں سے زمین کھرچنا
to paw the ground=daŕao xall-ińg|زمین کھرچنا
up to here=dáŕeská|یہاں تک
up to here=dáŕeskán|یہاں تک
dusty=dází|گرد آلود
tired of=đehaŕá|اکتایا ہوا
disgusted with=đehaŕá|بیزار
muck-heap=đer|کوڑے کا ڈھیر
spilt=đer|گرا ہوا
borrowing milch-animals for their milk=deŕú|دودھ کے لیے مویشی ادھار لینا
herd of cattle=đʰág|مویشیوں کا ریوڑ
porringer=đʰáko|کٹورا
hill-top=đʰik|پہاڑ کی چوٹی
bit of thread=đí|دھاگے کا ٹکڑا
thrum=đí|دھاگے کا بچا سرا
any one=dirse|کوئی
early morning milking=đo|صبح سویرے کی دوہائی
custom=dod|رواج
cloddy=đokí|ڈھیلوں والا
neck ornament=đolań|گلے کا زیور
pendant=đolań|آویزہ
gipsy blacksmith or lori minstrel=đom|خانہ بدوش لوہار یا لوری گویا
gipsy blacksmith or lori minstrel=đomb|خانہ بدوش لوہار یا لوری گویا
water depression=đor|پانی کا گڑھا
halter for an animal=đorvág|جانور کی رسی
to be held dear=dost bann-ińg|عزیز رکھا جانا
rendezvous of a raiding party=dráhí|دھاڑ کی ملاقات گاہ
carpenter=drákán|بڑھئی
leather curd-bag=drańg|دہی کی چمڑے کی تھیلی
precipice=drańg|کھڑی چٹان
wild bush artemisia=dranna|جنگلی افسنتین کی جھاڑی
goat's hair=drassam|بکری کے بال
afterbirth of animals=dreģ|جانوروں کی آنول
leap=drik|چھلانگ
to leap=drik tin-ińg|چھلانگ لگانا
treachery=droh|غداری
fraud=droh|فریب
conjuration=drohá|جادو منتر
warning=drohá|تنبیہ
greed=drohuŕ|لالچ
setting of a ring=đroj|نگینے کا گھر
sealing wax=đroj|لاکھ
cash present to future mother-in-law=drotí|ہونے والی ساس کو نقدی
wild grass used as fodder=drug|چارے کی جنگلی گھاس
wooden frame for a new-born babe=druńgí|نوزائیدہ کا لکڑی کا چوکھٹا
to put arm round another's neck=dú-lixí kann-ińg|گلے میں بانہہ ڈالنا
ladybird=đúđik|بیر بہوٹی
noise of onrush=dúdúh|یلغار کا شور
eye of a needle=duk|سوئی کا ناکا
iron comb for carpet-making loom=đuk|قالین بننے کی لوہے کی کنگھی
somewhat uneven=đúk|قدرے ناہموار
to grieve=đuk kann-ińg|غم کرنا
to knock bridal couple's heads together=đúk tin-ińg|دولہا دلہن کے سر ٹکرانا
to come together=đukk-ińg|اکٹھے ہونا
carcase=đúnđ|لاش
raiding party=đuńg|دھاڑ
robber band=đuńg|ڈاکوؤں کا جتھا
hale and hearty=duráx-a-joŕ|ہٹا کٹا
sheep-shears=durkác|بھیڑ کی اون کترنے کی قینچی
to dare=durr-ińg|ہمت کرنا
to venture=durr-ińg|جرأت کرنا
to dare=durreńg-ing|ہمت کرنا
to venture=durreńg-ing|جرأت کرنا
small kind of wagtail=durúc|چھوٹا ممولا
sister-in-law=dusxíc|سالی
two-fold=dutal|دوہرا
double=dutal|دگنا
double-dealing=dutal|دوغلا پن
playing with dolls=duttuk-guází|گڑیوں سے کھیلنا
to raise=ef-ińg|اٹھانا
thereafter=ekáne guđ|اس کے بعد
after that=ekáne guđ|اس کے بعد
thereafter=ekáne pad|اس کے بعد
after that=ekáne pad|اس کے بعد
towards that direction=eńgáí|اس سمت کی طرف
in that direction=eńgí|اس طرف
thitherto=eńgí|وہاں تک
wind blowing from two directions at once=eráf|دو سمتوں سے چلتی ہوا
yon=erako|وہ ادھر
up to there=eŕeká|وہاں تک
up to there=eŕeská|وہاں تک
thitherto=eŕeská|اس وقت تک
up to there=eŕeskán|وہاں تک
thitherto=eŕeskán|اس وقت تک
south-west wind=erguát|جنوب مغربی ہوا
bush rhazya stricta=eşarg|ہرمل نما جھاڑی
up to then=eská|تب تک
bush rhazya stricta=eşvarg|ہرمل نما جھاڑی
as many as that=exa|اتنے ہی
as many as that=exar|اتنے ہی
as many as that=exas|اتنے ہی
flutter=firfir|پھڑپھڑاہٹ
fluttering=firfir|پھڑپھڑانا
bit=gac|ٹکڑا
number of=gac|کئی
mongrel=gađar|دوغلا
low-born=gađar|کم ذات
nomad woman's shift=gađar|خانہ بدوش عورت کا کرتا
pickaback=gađđo|پیٹھ کی سواری
to carry pickaback=gađđo kann-ińg|پیٹھ پر اٹھانا
small jug=gađđú|چھوٹی صراحی
bleating of goats=gagallára|بکریوں کا ممیانا
pawn=gaho|گروی
mortgage=gaho|رہن
to pledge=gaho kann-ińg|گروی رکھنا
to pawn=gaho kann-ińg|رہن رکھنا
to pledge=gaho tix-ińg|گروی رکھنا
to pawn=gaho tix-ińg|رہن رکھنا
froth=gaj|جھاگ
foam=gaj|پھین
spittle=gaj|تھوک
musk-melon=galao|خربوزہ
lane=galí|گلی
alley=galí|کوچہ
colic=ganđ|قولنج
entangled=gánđ|الجھا ہوا
plucked up=gánđ|اکھاڑا ہوا
plucked out=gánđ|نوچا ہوا
to pluck out=gánđ-ińg|اکھاڑنا
medicinal herb used for colds=gandarem|زکام کی جڑی بوٹی
large dam across a stream=ganđo|ندی پر بڑا بند
loafer=gappal-jap|آوارہ
gorge=gar|تنگ گھاٹی
frost-bite=garao|پالا مارنا
heap of stones as make-shift grave=garao|پتھروں کی عارضی قبر
cooking-pot=gaŕao|ہنڈیا
sowing by drill in dry-crop lands=garaŕ|بارانی زمین میں ڈرل بوائی
piebald=garaŕí|چتکبرا
roan=garaŕí|ابلق
to worry=gaŕatí kann-ińg|فکر کرنا
variety of wheat from garmsel=garmselí|گرمسیر کی گندم کی قسم
rough carpet of sheep or goats' hair=garrak|بھیڑ بکری کے بالوں کا کھردرا قالین
bleat=gárrára|ممیانا
bleating=gárrára|ممیاہٹ
west wind=garro|مغربی ہوا
inaccessible place=gaŧ|دشوار گزار جگہ
east-wind=gazgí|مشرقی ہوا
pent in=geŕaví|بند
to fashion=gʰaŕ-ińg|گھڑنا
troop=gʰoŕav|دستہ
shrike=giánc|لٹورا
butcher-bird=giánc|قصائی پرندہ
waistcoat=giđđí|واسکٹ
mucus discharge from the nose=gilg|ناک کی رطوبت
red stone=gilik|سرخ پتھر
red ochre=gilik|گیرو
catechu=gilkat|کتھا
half-ripe=gińjişk-xor|ادھ پکا
ripening=gińjişk-xor|پکتا ہوا
the whole=giŕ|سارا,سب
give and take=gir-o-dei|لین دین
dealings with=gir-o-dei|معاملات
traffic=gir-o-dei|آمدورفت
to escape the memory=girám hin-ińg|یاد سے نکل جانا
small shepherd's flute=girao|چرواہے کی چھوٹی بانسری
the whole=giŕe|سارا,سب
lightning=girok|آسمانی بجلی
stone used for ornaments=gissid|زیورات میں لگنے والا پتھر
threshing with oxen=gobaŧ|بیلوں سے گہائی
restlessness from worry=gobaŧ|فکر کی بے چینی
cabbage=gobí|بند گوبھی
cauliflower=gobí|پھول گوبھی
to double on one's tracks=goí kann-ińg|الٹے پاؤں پلٹنا
large lizard=goj|بڑی چھپکلی
iguana=goj|گوہ
silver tasselled ornament worn with scent-bottle=gojáva|عطردان کے ساتھ چاندی کا جھالر دار زیور
on hands and knees=gokalá|گھٹنوں اور ہاتھوں کے بل
turnip=gońglú|شلجم
badger=gor-paŧ|بجو
troop of horsemen=goŕao|گھڑسواروں کا دستہ
marble=goŕí|کنچا
game of marbles=goŕí-guází|کنچوں کا کھیل
wooden receptacle for snuff=goŧú|نسوار کی لکڑی کی ڈبیا
cowherd=govál|گوالا
threshing with oxen=govaŧ|بیلوں سے گہائی
commodities exported for barter=guácí|تبادلے کے لیے برآمدی اجناس
shrub whose leaves give a green dye=guanik|سبز رنگ دینے والی جھاڑی
'the caller'=guáńko|پکارنے والا
large blue-flowering wild plant=guárí-darnao|نیلے پھولوں والا بڑا جنگلی پودا
one who dies without heirs=guđ|لاولد مرنے والا
ceremonial cutting of clothes=gud-burrí|کپڑوں کی رسمی کٹائی
paper kite=guđđí|پتنگ
dove=gúgú|فاختہ
large dove=gúgú-kapot|بڑی فاختہ
bdellium=gugul|گوگل
dumb animal=guńgudám|بے زبان جانور
poor creature=guńgudám|بیچارہ
bird's crop=gúńjí|پرندے کا پوٹا
milk from one pressure of the udder=ģur|تھن کے ایک دباؤ کا دودھ
inner corner of the eye=ģur|آنکھ کا اندرونی کونا
growling=ģurráńk|غرانا
rebuke=ģurráńk|ڈانٹ
snuff box=gurŧú|نسوار دانی
to go astray=guss-ińg|بھٹکنا
to miss=guss-ińg|چوکنا
to go astray=gusseńg-ing|بھٹکنا
to miss=gusseńg-ing|چوکنا
prick=ģut|چبھن
tickling=ģutlú|گدگدی
ticklish=ģutlú|گدگدی والا
swollen gland=ģuŧŧ|سوجا ہوا غدود
sound implying assent=h-m|ہاں کی آواز
give and take=ha-tiss|لین دین
dealings=ha-tiss|معاملات
traffic=ha-tiss|آمدورفت
fancy price=habbaná bahá|منہ مانگی قیمت
argumentative=habbí|بحثی
self-opinionated=habbí|خود رائے
not at all=hađ|ہرگز نہیں
sheltered=hađ|محفوظ
tonsils=hađđí|ٹانسل
beater=haí|ہانکا کرنے والا
give and take=haļ-o-tiss|لین دین
dealings=haļ-o-tiss|معاملات
traffic=haļ-o-tiss|آمدورفت
hide-and-seek=hala-lolí|آنکھ مچولی
just in that manner=hamehun|بالکل اسی طرح
even so=hamohun|پھر بھی
just so much=hamoxa|بس اتنا ہی
starting=hamp|آغاز
to make to load=hampif-ińg|لدوانا
just now=handásá|ابھی ابھی
waterfowl=hańj|آبی پرندہ
duck=hańj|بطخ
goose=hańj|ہنس
with a neck like a goose=hańj-lixí|ہنس جیسی گردن والا
to say yes=hao kann-ińg|ہاں کہنا
to become inflamed=haorazeńg-ing|سوزش ہونا
rabies=haŕ|باؤلا پن
entanglement=haŕ|الجھاؤ
obstacle=haŕ|رکاوٹ
jawbone=haŕab|جبڑے کی ہڈی
every one=harasiŧ|ہر ایک
everybody=harasiŧ|ہر کوئی
whoever=harasiŧ|جو کوئی
any one=hardirse|کوئی بھی
whoever=hardirse|جو کوئی
hill goat=harraf|پہاڑی بکرا
markhor=harraf|مارخور
fie=harro|چھی
exclamation of surprise=harro|حیرت کا کلمہ
cry to make a donkey halt=haş-ş-ş|گدھے کو روکنے کی آواز
wantonly=háskár|شرارتاً
intentionally=háskár|جان بوجھ کر
fodder grass erysimum repandum=hatam-bae|چارے کی گھاس
wagtail=hatam-cuk|ممولا
accoutrements=hatyárbandí|ساز و سامان
grass cymbopogon iwarancusa=have|ایک جنگلی گھاس
bush rhazya stricta=heşvarg|ہرمل نما جھاڑی
high-pitched=híalo|اونچے سر والا
rush=híra|ریلا
onrush=híra|یلغار
rushing noise=hírára|سرسراہٹ کا شور
rush=hírra|ریلا
conversation=hít-mít|گپ شپ
stick with a heavy knob=hođáí|گانٹھ دار لاٹھی
entrails=hojarí|انتڑیاں
entrails=hojaríńk|انتڑیاں
public news=hoka|عوامی خبر
proclamation=hoka|منادی
to be celebrated=hol kann-ińg|منایا جانا
hindu spring festival=holí|ہندوؤں کا بہاری تہوار
old haunt=homán|پرانا ٹھکانا
plant periploca aphylla=hum|ایک جنگلی پودا
cry to set a dog on a wolf=húŕo|بھیڑیے پر کتا چھوڑنے کی آواز
to set a dog on=húŕo kann-ińg|کتا چھوڑنا
cry to make a camel kneel=huş-ş|اونٹ بٹھانے کی آواز
slender=huşkun|پتلا
blaze=húź|شعلہ
flare-up=húź|بھڑک
to flare up=húź kann-ińg|بھڑک اٹھنا
to put  into=í-xall-ińg|لقمہ ڈبونا
male cousin=illa-már|چچا زاد بھائی
the whole=iŕ|سب کا سب
to comb=iris kann-ińg|کنگھی کرنا
tongs=isxarzúr|چمٹا
aniseed=izbotk|سونف
thyme=izģand|جنگلی اجوائن
to examine=jác-ińg|جانچنا
to investigate=jác-ińg|تفتیش کرنا
to ponder=jác-ińg|غور کرنا
the tree dalbergia sissoo=jag|شیشم کا درخت
to wake=jág-ińg|جاگنا
wild plant salsola kali=jáģun|ایک جنگلی پودا
positively=jáhí|یقیناً
idle talk=jak|بکواس
boasting=jak|شیخی بگھارنا
midge that plays about water=jak|پانی پر منڈلاتا مچھر
cough=jakka|کھانسی
torrent-bed=jal|برساتی نالے کی تہہ
hill-torrent=jal|پہاڑی نالہ
dropsy=jalandar|استسقا
ear-ring worn above ear lobe=jálar|کان کے اوپری حصے کی بالی
well worked by a persian wheel=jálár|رہٹ والا کنواں
to parry=jall-ińg|وار روکنا
roughish riding camel=jambáz|کچھ کھردرا سواری اونٹ
a kind of oil-seed=jámbo|ایک قسم کا تلہن
cloudiness=jammarí|ابر آلودگی
lock of hair=janđ|بالوں کی لٹ
child's first tufts=janđ|بچے کے پہلے بال
hairy=janđí|بالوں والا
tufted=janđí|گچھے دار
sweet-scented oleander=jaor|خوشبودار کنیر
a wild grass=jaoŕal|ایک جنگلی گھاس
snare=jár|پھندا
net=jár|جال
web=jár|جالا
cobweb=jár|مکڑی کا جالا
to set a snare=jár şáģ-ińg|پھندا لگانا
large poisonous ground spider=jarramb|بڑی زہریلی زمینی مکڑی
camel driver=jat|ساربان
a jat=jat|جت
witch=játú|چڑیل
to run into=jaxx-ińg|ٹکرا جانا
to pierce=jaxx-ińg|چبھنا
to crouch down out of sight=jʰap kann-ińg|دبک کر چھپنا
wild plant indigofera pauciflora=jʰil|ایک جنگلی پودا
to rebuke=jʰiŕk-ińg|ڈانٹنا
to scold=jʰiŕk-ińg|جھڑکنا
covering of she-camels=jʰok|اونٹنیوں کی جھول
to stoop=jʰukk-ińg|جھکنا
to make  squat=jʰukkef-ińg|اونٹ بٹھانا
prick=jʰúm|چبھن
stab=jʰúm|وار
goad-wound=jʰúm|آنکس کا زخم
small hill-stream=jʰur|چھوٹی پہاڑی ندی
exclamation of entreaty=jigí jigí|منت کا کلمہ
mother's breast=jíjí|ماں کی چھاتی
to suckle=jíjí tin-ińg|دودھ پلانا
on end=jik|سیدھا کھڑا
whirlwind=jinnátá lúŕ|بگولا
to shy=jirk-ińg|بدکنا
to lean against=joka kann-ińg|ٹیک لگانا
to recline=joka kann-ińg|سہارا لینا
pair=joŕa|جوڑی
country-made cloth=joŕí|دیسی کپڑا
to jerk=jubí tin-ińg|جھٹکنا
avarice=júfa|لالچ
avaricious=júfaí|لالچی
to sit huddled up=jujureńg-ing|سکڑ کر بیٹھنا
to swing in a cradle=julúnŧ kun-ińg|جھولے میں جھولنا
prick=júm|چبھن
stab=júm|گھونپ
zinc=just|جست
knavish trick=juŧ|مکارانہ چال
persecution=juŧ|ایذا رسانی
the tree salvadora oleoides=kabaŕ|پیلو کا درخت
venereal disease=kacaŕao|جنسی بیماری
droppings=kad|مینگنیاں
manure=kad|کھاد
animal's collar=kađđan|جانور کا پٹا
tree with bark used as headache snuff=kaefal|سر درد کی نسوار والا درخت
the tree ehretia obtusifolia=kahero|ایک جنگلی درخت
wild grass=kaj|جنگلی گھاس
to waste away=kajjeńg-ing|گھلتے جانا
to cackle=kakár-ińg|کڑکڑانا
place where water collects=kal|پانی جمع ہونے کی جگہ
water-hold=kal|جوہڑ
washing soda=kál|کپڑے دھونے کا سوڈا
guardianship=kál-xuáhí|سرپرستی
with difficulty=kala-aŧ|مشکل سے
scarcely=kala-aŧ|بمشکل
hardly=kala-aŧ|مشکل ہی سے
broken earthen pot=kalanđ|ٹوٹا ہوا گھڑا
any old pot=kalanđ|کوئی پرانا برتن
the bush capparis aphylla=kaler|کریر کی جھاڑی
spinster=kalmánŧ|کنواری عورت
spinsterhood=kalmánŧ|کنوارپن
plant teucrium stocksianum=kalpora|ایک جنگلی پودا
ashes=kalúŕ|راکھ
spotted=kambar|دھبے دار
striped=kambar|دھاری دار
speckled=kambar|چتی دار
particoloured=kambar|رنگ برنگا
ploughshare=kamer|پھالا
to subject to an ordeal=kamer tin-ińg|کڑی آزمائش میں ڈالنا
sugar-cane=kamund|گنا
squinting=kánŧ|بھینگا
extortionate price=káo-bahá|ناجائز قیمت
grass fumaria parviflora=kapotkáva|شاہترہ
washing soda=kár|کپڑے دھونے کا سوڈا
potash=kár|پوٹاش
to boil down=káŕ-ińg|ابال کر گاڑھا کرنا
to decoct=káŕ-ińg|جوشاندہ بنانا
juwari stalk=kaŕab|جوار کا ڈنٹھل
ak plant=karag|آک کا پودا
large iron tub for washing clothes=kaŕáí|کپڑے دھونے کا بڑا لوہے کا ٹب
sword handle=karaŕá|تلوار کا دستہ
unripe musk melon=karaŧ|کچا خربوزہ
rough=kaŕbaŕ|ناہموار
rough road=kaŕbaŕ|ناہموار راستہ
frying-pan=karcú|کڑاہی
frying-pan=kaŕcú|کڑاہی
scattered=kard|بکھرا ہوا
to go bad=kareńg-ing|خراب ہونا
to get spoilt=kareńg-ing|بگڑ جانا
ak plant=kark|آک کا پودا
thorny plant used as fodder=kaŕkáva|چارے کا کانٹے دار پودا
interjection of surprise=karo|حیرت کا کلمہ
for ages to come=karoki|آنے والے زمانوں تک
ages ago=karoná|مدتوں پہلے
cotton=karpás|کپاس
early spring=karráí|ابتدائی بہار
bank=karrak|کنارہ
shore=karrak|ساحل
centre of outer ear=karrí|بیرونی کان کا درمیانی حصہ
cartridge=kártús|کارتوس
breech-loading=kártúsí|پیچھے سے بھرنے والی
wool=kás|اون
to make way for=kasar kann-ińg|راستہ دینا
to affect=kasar kann-ińg|اثر کرنا
to make way for=kasar tin-ińg|راستہ دینا
to admit as true=kasar tin-ińg|سچ مان لینا
wild tree pistacia mutica=kasúŕ|جنگلی پستے کا درخت
beckoning=kattí|ہاتھ کا اشارہ
to beckon=kattí kann-ińg|اشارے سے بلانا
winnings=kaŧ|جیتا ہوا مال
earnings=kaŧ|کمائی
stocks=káŧ|کاٹھ
a wild grass=kaŧal|ایک جنگلی گھاس
corn ears retaining grain after threshing=kaŧal|گہائی کے بعد دانوں والی بالیاں
sandgrouse=kaŧańgar|بھٹ تیتر
the great bear=kaŧŧák|دب اکبر
bare-headed=káŧum-páş|ننگے سر
basket=kaŧúr|ٹوکری
bilious attack=kaval|صفرا کا دورہ
bilious powder=kavalí|صفرا کا سفوف
also used for colic=kavalí|قولنج میں بھی مستعمل
young male camel up to three years=kavánŧ|تین سال تک کا نر اونٹ
lower end of embanked field=kável|بند والے کھیت کا نچلا سرا
big date-bag of dwarf-palm leaves=kazab|کھجور کے پتوں کا بڑا تھیلا
to stumble=ke-hall-ińg|ٹھوکر کھانا
to misappropriate=ke-haŕs-ińg|خرد برد کرنا
to usurp=ke-haŕs-ińg|غصب کرنا
nearness=kʰeb|نزدیکی
broadcast=kʰil|چھٹا بوائی
grain heap on threshing floor before division=kʰoŕí|تقسیم سے پہلے کھلیان کا ڈھیر
spurious=kʰoŧ|جعلی
to stumble=ki-hall-ińg|ٹھوکر کھانا
to stumble=kiball-ińg|ٹھوکر کھانا
to break off=kih-ińg|توڑ ڈالنا
the tree acacia arabica=kikkir|کیکر کا درخت
broadcast  generally double=kil|چھٹا بوائی
hill-track=kínđav|پہاڑی پگڈنڈی
scabbard=kip|نیام
sheath=kip|میان
iron-grey=kírg|سرمئی
blue-grey=kírg|نیلگوں سرمئی
the tree ceriops candolleana=kiriŕ|ایک ساحلی درخت
grudge=kirk|کینہ
rancour=kirk|بغض
iron-grey=kírk|سرمئی
blue-grey=kírk|نیلگوں سرمئی
sound of footsteps=kiŕká|قدموں کی آہٹ
creaking=kiŕká|چرچراہٹ
pattering=kiŕká|ٹپ ٹپ کی آواز
grudging=kirkí|کینہ ور
rancorous=kirkí|بغض رکھنے والا
swallow=kirkişí|ابابیل
outdoor lizard=kirrao|جنگلی چھپکلی
wild shrub peganum harmala=kisáńkúr|ہرمل
sown field=kişár|بویا ہوا کھیت
tillage=kişár|کاشتکاری
to cultivate=kişár kann-ińg|کاشت کرنا
untanned sheepskin bag for flour or bread=kít|بھیڑ کی کچی کھال کا تھیلا
inner corner of the eye=kok|آنکھ کا اندرونی کونا
pottage of uncrushed grain=kol|ثابت اناج کا دلیہ
on all fours=konđo|چاروں ہاتھ پاؤں پر
bent double=konđo|دہرا جھکا ہوا
fowl ailment=konđo|مرغیوں کی بیماری
tick disease of legs=konđo|ٹانگوں کی چیچڑی بیماری
old drugget=konŧí|پرانی دری
skull=koparí|کھوپڑی
species of acacia tree=kor|کیکر کی ایک قسم
heaps=koŕ|ڈھیروں
hopelessly entangled=kor-grińg|بری طرح الجھا ہوا
to reduce to confusion=kor-grińg kann-ińg|گڈمڈ کر دینا
hopelessly entangled=kor-muŧŧux|بری طرح الجھا ہوا
to reduce to confusion=kor-muŧŧux kann-ińg|گڈمڈ کر دینا
weaver=korí|جولاہا
hard and stony=kork|سخت اور پتھریلی
hard and stony=korkí|سخت اور پتھریلی
to brandish on all sides=koro-moro kann-ińg|چاروں طرف لہرانا
puckered=kos|شکن دار
pucker=kos|شکن
pea-pod=kosirk|مٹر کی پھلی
shalkot or quetta=koŧ|قلعہ
alloyed=koŧ|کھوٹ ملا
spurious=koŧ|جعلی
counterfeit=koŧ|کھوٹا
to shut up in a room=koŧí kann-ińg|کمرے میں بند کرنا
base-born=koŧikí|کم ذات
crore=kroŕ|کروڑ
whip=kroŕa|چابک
stooping=kub|جھکا ہوا
hunchbacked=kub|کبڑا
to bend oneself down=kub kann-ińg|خود کو جھکانا
dome=kubba|گنبد
vault=kubba|محراب دار چھت
lowland=kúca|نشیبی زمین
cowry=kuck|کوڑی
three nights hence=kúde begáí|تین راتوں بعد
small house=kuđí|چھوٹا گھر
cockadoodle-do=kukŕú-kú|ککڑوں کوں
gaze=kúkuŕú|ٹکٹکی
stare=kúkuŕú|گھور
sedge typha angustifolia=kul|ایک قسم کا سرکنڈا
sedge-thatched hut=kul|سرکنڈے کی جھونپڑی
to send a verbal message=kulao kann-ińg|زبانی پیغام بھیجنا
to send a verbal message=kulao tin-ińg|زبانی پیغام بھیجنا
mud corn-bin=kúlí|مٹی کی اناج کوٹھی
small mud corn-bin=kúliŧí|مٹی کی چھوٹی اناج کوٹھی
small earthen jar=kullik|مٹی کا چھوٹا مرتبان
coughing disease of camels and goats=kullok|اونٹوں بکریوں کی کھانسی کی بیماری
four nights hence=kúmáde-begáí|چار راتوں بعد
four nights ago=kúmulxo nan|چار راتیں پہلے
the tree zizyphus jujuba=kunar|بیری کا درخت
wild bush=kuncito|جنگلی جھاڑی
curl=kunnal|زلف کا خم
ringlet=kunnal|لٹ
curly=kunnalí|گھنگریالا
blunt=kunŧ|کند
small earthen pot=kupŕo|مٹی کا چھوٹا برتن
jar=kupŕo|مرتبان
small furnace for smelting=kúra|دھات پگھلانے کی چھوٹی بھٹی
inflamed swelling=kuráŕa|سوزش والی سوجن
jealousy=kuŕes|حسد
jealous=kuŕesí|حاسد
belonging to a flock=kurí|ریوڑ سے متعلق
heel=kuŕi|ایڑی
to shrink=kurreńg-ing|سکڑنا
stock=kurum|خاندان
fireplace made of three stones=kutaģ|تین پتھروں کا چولہا
nest=kutám|گھونسلا
ball or clew of cotton=kutk|روئی کا گولا
forage chopped small=kutr|کترا ہوا چارہ
to chop=kutr kann-ińg|چارہ کترنا
shaven=kúŧ|مونڈا ہوا
to shave=kúŧ kann-ińg|مونڈنا
shaving=kúŧí|حجامت
without horns=kúŧí|بے سینگ
hornless=kúŧí|بن سینگ
to be diminished=kuŧŧeńg-ing|کم ہو جانا
dissolution=kuŧŧí|تحلیل,موت
split=laccao|پھٹا ہوا
paper-kite=laģaŕ|پتنگ
hill-pass=lakk|پہاڑی درہ
multitudinous=lakki|بے شمار
mighty=lakki|زبردست
avarice=lálac|لالچ
avaricious=lálací|لالچی
to lisp=lall-ińg|تتلانا
to wag=lallaref-ińg|ہلانا
mimicry=lallikí|نقالی
to mimic=lallikí hall-ińg|نقل اتارنا
to burst into flames=lamba hall-ińg|بھڑک اٹھنا
stick bundle for carrying live embers=lambok|انگارے لے جانے کا لکڑیوں کا گٹھا
plough=lańgár|ہل
to plough=lańgár kann-ińg|ہل چلانا
to plough=lańgár xall-ińg|ہل چلانا
dish=lańgarí|تسلا
loin-cloth=láńk|لنگوٹ
loin-cloth=láńki|لنگوٹ
wooden button through camel's nose=lánŧí|اونٹ کی ناک کی لکڑی کی گھنڈی
rash=lappaŕ|پت
spots=lappaŕ|دھبے
row=laŕ|قطار
wave=lár|لہر
torrent=lár|ریلا
spate=lár|طغیانی
wild fodder plant=láŕa|چارے کا جنگلی پودا
spike on an ear of corn=laşşa|بالی کا ٹوک
buttermilk=lassi|چھاچھ
buttermilk and water=lassi|لسی
sickle=laşşi|درانتی
trampling=lattáŕ|روندائی
to trample upon=lattáŕ kann-ińg|روندنا
tenancy for reclaiming and embanking waste-land=laŧ-bandí|بنجر زمین آباد کرنے کی مزارعت
lat-band tenant=laŧ-bazģar|لٹھ بند مزارع
beggar's staff and scrip=laŧ-o-kit|فقیر کا عصا اور جھولی
to go begging=laŧ-o-kit kann-ińg|بھیک مانگنے جانا
compensation for hurt or wound=laŧ-o-ŧap|زخم کا ہرجانہ
compensation for hurt or wound=laŧ-ŧap|زخم کا ہرجانہ
of a full flock=laŧŧí|پورے ریوڑ والا
of lat-band cultivation=laŧŧí|لٹھ بندی کاشت کا
to let out land on lat-bandi=laŧŧí tin-ińg|لٹھ بندی پر زمین دینا
of lat-band cultivation=laŧŧoí|لٹھ بندی کاشت کا
chain nose-band=lavand|ناک کی زنجیر
standing martingale=lavand|گھوڑے کا سر روکنے والا تسمہ
clove=lavańg|لونگ
soldering=lem|ٹانکا لگائی
to solder=lem kann-ińg|ٹانکا لگانا
smooth-haired camel or greyhound=leŕí|چکنے بالوں والا اونٹ یا شکاری کتا
long-eared goat=leŕí|لمبے کانوں والی بکری
to plaster=lev kann-ińg|لیپنا,پلستر کرنا
to sing the pastoral dirge=liako xall-ińg|چرواہوں کا نوحہ گانا
auction=lilám|نیلام
sale by auction=lilám|نیلامی
rudimentary tail of fat-tailed sheep=lindav|دنبے کی ادھوری دم
convulsive struggling=litiŕi|تڑپ
to struggle convulsively=litiŕi xall-ińg|تڑپنا
rice straw=lizzí|پرالی
swinging motion=lođ|جھولتی حرکت
to swing along=lođ kann-ińg|جھومتے ہوئے چلنا
to swagger=lođ kann-ińg|اترا کر چلنا
swinging=lođa|جھولنا
shaking=lođa|ہلنا
oscillation=lođa|ڈولنا
to be swung=lođa kun-ińg|جھلایا جانا
to make to swing=lođef-ińg|جھلوانا
to make to swing=lođif-ińg|جھلوانا
blacksmith=lohár|لوہار
rock cavity where water collects=loí|چٹان میں پانی کا گڑھا
second time=lojár|دوبارہ
to hush to sleep=lolo kann-ińg|لوری دے کر سلانا
oval=lonđ|بیضوی
fold or bend in valley or river=lop|وادی یا دریا کا موڑ
folding=lopí|تہہ دار
winding=lopí|بل کھاتا
zigzagging=lopí|ٹیڑھا میڑھا
rolling=loŕ|لڑھکنا
second time=lovár|دوبارہ
miser=luģunz|کنجوس
flood=luŕ|سیلاب
floodwater=luŕ|سیلابی پانی
turbid=lurd|گدلا
muddy=lurd|مٹیالا
turbid=luŕd|گدلا
muddy=luŕd|مٹیالا
to burrow through=lús kann-ińg|سرنگ بنا کر گزرنا
to pierce=lús kann-ińg|چھیدنا
to nose about=lús-ińg|تھوتھنی سے ٹٹولنا
gluttonous=lúsí|پیٹو
glutton=lúsí|پیٹو آدمی
toddle=luŧú|ننھے قدموں کی چال
to toddle=luŧú kann-ińg|ڈگمگا کر چلنا
date-palm=mac|کھجور کا درخت
miser=macúŧ|کنجوس
poisonous variety of fly=madar-hiļ|زہریلی مکھی
wild bush used as fodder=maģembar|چارے کی جنگلی جھاڑی
wild grass=maģer|ایک جنگلی گھاس
sciatica=maģúm|عرق النسا
sciatic=maģúmí|عرق النسا کا
suffering from sciatica=maģúmí|عرق النسا کا مریض
intestinal worm=makí|پیٹ کا کیڑا
nipple of a gun=makkú|بندوق کی ٹوپی والی نلی
cross-beam=makŕi|آڑا شہتیر
strings connecting heddles to cross-beam=makŕi-band|کرگھے کی ڈوریاں
to cover with silt=mal tin-ińg|گاد سے ڈھانپنا
cream=maláí|ملائی
to jibe at=malanđ xall-ińg|طعنہ دینا
large sack=malav|بڑی بوری
ewe or she-goat gone dry=malenŧ|دودھ سے سوکھی بھیڑ یا بکری
wrestler=málú|پہلوان
cripple=manđ|اپاہج
churning staff=mándání|مدھانی
squat=mandar|ٹھگنا
dwarfish=mandar|بونا
tick=mańguŕ|چیچڑی
hurdle of branches=mańjav|ٹہنیوں کی ٹٹی
hurdle bier=mańjav|ٹہنیوں کی ارتھی
temporary summer shelter of matting=manna|چٹائی کا عارضی گرمائی سائبان
with black and white spots=maon-ablax|سیاہ سفید دھبوں والا
black-shift wearer=maon-gađarí|کالی قمیص پہننے والی
hill-woman=maon-gađarí|پہاڑی عورت
spotted or striped with black=maon-kambar|کالے دھبوں یا دھاریوں والا
blackness=maoní|سیاہی
pupil of the eye=maoní|آنکھ کی پتلی
wild oil seed used for sore eyes=maor|دکھتی آنکھوں کا جنگلی روغنی بیج
lads of the place=már-mator|بستی کے لڑکے
young bloods=már-mator|منچلے جوان
to make to become=marif-ińg|بنوانا
to make to curdle or congeal=marif-ińg|جموانا
to form into curds=marińg-ing|دہی جمنا
to curdle=marińg-ing|جمنا
to pay heed to=marr-ińg|دھیان دینا
domesticated=marrí|پالتو
foot of a hill=maş-más|پہاڑ کا دامن
matchlock part holding the match=máşáf|توڑے دار بندوق کا فتیلہ گیر
black medicinal substance=maşaná-curro|ایک سیاہ دوائی مادہ
scarred=maşáx|داغ دار
the tree prunus eburnea=maşmońk|ایک جنگلی درخت
back between the shoulder blades=massuk|کندھوں کے درمیان پیٹھ
he-goat=mat|بکرا
male mountain-goat or markhor=mat|نر مارخور
old felt used as foundation for new=mátí|نئے نمدے کی تہہ کا پرانا نمدہ
alluvial silt=maŧ|سیلابی مٹی
land liable to inundation=maŧ|سیلاب زدہ ہونے والی زمین
dense=maŧ|گھنا
pea=maŧar|مٹر
wild bush salvia nepeta=máŧeŧao|ایک جنگلی جھاڑی
red soil mixed with silt=maŧmál|گاد ملی سرخ مٹی
small water-pot=máŧo|پانی کا چھوٹا برتن
sluggish=maŧŧa|سست
hardly=maŧŧaseaŧ|مشکل ہی سے
scarcely=maŧŧaseaŧ|بمشکل
with difficulty=maŧŧaseaŧ|مشکل سے
to be changed=maŧŧeńg-ing|تبدیل ہونا
disgrace=mayár|رسوائی
censure=mayár|ملامت
shameful=mayárí|شرمناک
hill grass used as fodder=maź|چارے کی پہاڑی گھاس
the tree prunus eburnea=maźmońk|ایک جنگلی درخت
slaves and servants=me-o-mad|غلام اور نوکر
slaves and all=me-o-mad|غلاموں سمیت سب
flock of sheep=megaŕ|بھیڑوں کا ریوڑ
slavery=meí|غلامی
assembly=mel|مجمع
tribal war gathering=mel|قبائلی جنگی لشکر
to assemble for tribal fighting=mel kann-ińg|قبائلی لڑائی کے لیے اکٹھا ہونا
squabble=mel-mallákŕo|جھگڑا,تکرار
squabbling=mel-mallákŕo|جھگڑنا
the plant corylus colurna=melab|ترکی فندق
iron grinding-stone pin=mexal|چکی کی لوہے کی کیل
stone pestle=mexal|پتھر کا موسل
miau of a cat=miáú|بلی کی میاؤں
to miau=miáú kann-ińg|میاؤں کرنا
wild grass used as fodder=milińj|چارے کی جنگلی گھاس
female dog=minđ|کتیا
bitch=minđ|کتیا
fodder stack covered with mud=mińjár|گارے سے ڈھکا چارے کا ڈھیر
obstinate=mińkí|ضدی,اڑیل
pronged support of blanket-tent or hut=minuk|خیمے کی شاخہ دار ٹیک
to plaster=mir-ińg|لیپنا,پلستر کرنا
to brawl=miŕ-ińg|جھگڑنا,لڑنا
to get damp=mís-ińg|سیلنا,نم ہونا
to get damp=mísińg-ing|سیلنا,نم ہونا
sweetmeats=miŧáí|مٹھائی
to release pawned thing=mok-ińg|گروی چیز چھڑانا
to redeem=mok-ińg|فک رہن کرنا
to muffle up=mol kann-ińg|منہ سر لپیٹنا
hammock=mombíra|جھولا
white-faced=mon-píun|سفید چہرے والا
white face=mon-píun|سفید چہرہ
red-faced=mon-xísun|سرخ رو,خون آلود
foremost=moníko|سب سے آگے
peacock=mor|مور
gripes=moŕ|پیٹ کی مروڑ
colic=moŕ|قولنج
wisp of dry lucerne=moŕa|سوکھے لوسرن کا مٹھا
kind of pulse=moŧ|موٹھ
folly=moŧí|حماقت
disgrace=moŧí|رسوائی
folly=moŧoí|حماقت
disgrace=moŧoí|رسوائی
in a body=muccáí|سب مل کر
without exception=muccáí|بلا استثنا
altogether=muccáí|سراسر
loaf of unleavened dough with sugar=mucikí|میٹھی فطیری روٹی
leading=muhí|پیش پیش
in the front rank=muhí|اگلی صف میں
leading=muhíko|پیش رو
foremost=muhíko|سب سے آگے
radish=múlí|مولی
three nights ago=mulxo-nan|تین راتیں پہلے
stumpy=munđí|ٹھنٹھ
without a point=munđí|بے نوک
pulse phaseolus mungo=muńg|ماش
reed fibre for ropes=muńj|رسی کا سرکنڈے کا ریشہ
length=murís|لمبائی
stopper=múŕk|ڈاٹ
bung=múŕk|ڈاٹ
ear-ring=murkí|کان کی بالی
touch with the hand=musár|ہاتھ سے چھونا
handling=musára|ہاتھ لگانا
to handle=musára kann-ińg|ہاتھ میں لینا
to fondle=musára kann-ińg|سہلانا
thrice=musíka|تین بار
thrice=musíska|تین بار
ancestral=musko|آبائی
ancestor=musko|جد
forefather=muskoí|پرکھا
ancestor=muskoí|جد امجد
be unlucky=muss-ińg|بدقسمت ہونا
be unlucky=musseńg-ing|بدقسمت ہونا
shut=must|بند
face downwards=musun|اوندھے منہ
prone=musun|اوندھا
sorry-faced=mutkun-moní|افسردہ چہرے والا
sorry-face=mutkun-moní|افسردہ چہرہ
knotted=muŧŧux|گرہ دار
waist cloth=mux-taf|کمر بند کپڑا
belly-band=mux-taf|پیٹی
assistance=mux-tafí|مدد
fighting man of a tribe=mux-tafok|قبیلے کا جنگجو
to squeeze in the hands=múźģár-ińg|ہاتھوں میں بھینچنا
small caterpillar that eats woollens=muźúńg|اونی کپڑے کھانے والی سنڈی
walnut-bark for reddening lips=muzvák|دنداسہ
to redden the lips with walnut-bark=muzvák kann-ińg|دنداسے سے ہونٹ سرخ کرنا
nautch-dancer=nácú|ناچنے والی,رقاصہ
unwell=náduráx|ناساز
unsound=náduráx|بیمار
unsoundness=náduráxí|بیماری
late autumn=naft|پت جھڑ کا آخر
fall=naft|خزاں
sinister=nahs|منحوس
unlucky person=nahs|بدنصیب شخص
night-fever=nananá hiļ|رات کا بخار
ignorant=nápoh|جاہل,ناواقف
stubble=náŕ|فصل کی کھونٹی
umbilical cord=náŕ|ناف کی نال
womb of animals=náŕ|جانوروں کی بچہ دانی
to bemoan=nár-ińg|نوحہ کرنا
to bemoan=nard-ińg|نوحہ کرنا
drill-sowing tube=náŕí|بوائی کی نلکی
sowing by drill=náŕí|نلکی سے بوائی
to put stallion to mare=narián tin-ińg|گھوڑی پر سانڈ گھوڑا چھوڑنا
the plant ephedra pachyclada=naromb|ایک جنگلی پودا
to take snuff=nás kann-ińg|نسوار لینا
nose-ring of married women=nat|شادی شدہ عورتوں کی نتھ
disagreement=náŧáhí|اختلاف
incompatibility=náŧáhí|ناموافقت
sickly=nem-bandaģ|بیمار سا,کمزور
at last=neŧ|آخرکار
feebleness=nibbarí|کمزوری
mouldiness=nid|پھپھوندی
rations=nikán|راشن
purely=nillá|محض
simply=nillá|صرف
altogether=nillá|بالکل
land watered only by high flood=niorí|صرف سیلاب سے سیراب زمین
daughter-in-law=nişár|بہو
floodwater=nokáp|سیلابی پانی
flood=nokáp|سیلاب
mongoose=nor|نیولا
to snore=nurunđ-ińg|خراٹے لینا
of flour=nutí|آٹے کا
used for flour=nutí|آٹے والا
white ant=ođaí|دیمک
stick with heavy knob=ođáí|گرہ دار سر والی لاٹھی
cud=ogár|جگالی
to chew the cud=ogár kann-ińg|جگالی کرنا
ruminant's stomach=ojarí|اوجھڑی
entrails=ojarí|آنتیں
ruminant's stomach=ojaríńk|اوجھڑی
entrails=ojaríńk|آنتیں
from here or thereabouts=oká|یہاں کہیں سے
thereafter=okáne guđ|اس کے بعد
hereafter=okáne guđ|آئندہ
to stride over=oláńk kann-ińg|ایک ایک قدم سے پھلانگنا
towards this or that direction=ońgáí|اس یا اس طرف
from this or that direction=ońgán|اس یا اس طرف سے
from then=ońgán|تب سے
in this direction=ońgí|اس طرف
up to this time=ońgí|اب تک
yon=orako|وہ ادھر
up to here or there=oŕeká|یہاں یا وہاں تک
up to here or there=oŕeská|یہاں یا وہاں تک
hitherto=oŕeská|اب تک
up to here or there=oŕeskán|یہاں یا وہاں تک
hitherto=oŕeskán|اب تک
up to this or that time=oská|اس یا اس وقت تک
up to this or that time=oskán|اس یا اس وقت تک
to be digested=pabb-ińg|ہضم ہونا
back-biting=pacár|غیبت
tale-bearing=pacár|چغلی
small dwarf-palm leaf bag for dates=pácik|کھجور کا چھوٹا تھیلا
outer layer or crust from drying=pacírok|سوکھ کر بنی پپڑی
outer layer or crust from drying=pacírońk|سوکھ کر بنی پپڑی
wooden bat for washing clothes=pacońk|کپڑے دھونے کا ڈنڈا
old sword=páđ|پرانی تلوار
one behind the other=pad-o-mon|ایک کے پیچھے ایک
in single file=pad-o-mon|قطار میں
wooden peg=páđa|لکڑی کی میخ
distension=paddám|پھلاؤ
iron tripod used for cooking=pádeńk|پکانے کی لوہے کی تپائی
hinder=padíko|پچھلا
rear=padíko|عقبی
last look at the dead=padíko-dídár|میت کا آخری دیدار
latter part of the night=padíko-tuģ|رات کا پچھلا پہر
foot-ring=pádíńk|پازیب
anklet=pádíńk|پازیب
behind one's back=padipuşt|پیٹھ پیچھے
turban=pagaŕí|پگڑی
early morning=paggaí|صبح سویرے
pie=páí|پائی
small palmful or mouthful of grain=pak|دانوں کی چھوٹی پھنکی
to pop grain etc into the mouth=pakk-ińg|دانے پھانکنا
small palmful=pakkí|چھوٹی چٹکی
wooden frame of a camel-saddle=pákoŕa|اونٹ کی کاٹھی کا ڈھانچہ
to be boiling=paļ-ińg|ابل رہا ہونا
stewed=paļ-ińg|دم پخت
straw of wheat or barley=palál|گندم یا جو کا بھوسا
sitting with knees swathed round=palatrí|گھٹنے باندھ کر بیٹھنا
to sit with knees swathed round=palatrí kann-ińg|گھٹنے باندھ کر بیٹھنا
to wet=pálif-ińg|بھگونا
to moisten=pálif-ińg|تر کرنا
to add relish=pálif-ińg|سالن لگانا
name of a hill in jattak country=palkí|جتک علاقے کی ایک پہاڑی
to draw attention=pallav kann-ińg|توجہ دلانا
ally=pallav-şarík|حلیف
allied=pallaví|متحد
night of the day after tomorrow=palme bega|پرسوں کی رات
on the night after tomorrow=palme begáí|پرسوں رات
two nights hence=palme begáí|دو راتیں بعد
mediation=palsí|ثالثی
regiment=palŧan|رجمنٹ
regiment=palŧań|رجمنٹ
damp=pálun|گیلا
moist=pálun|نم
undried=pálun-sú|بغیر سکھایا ہوا
drop ear-ring=panaŕá|لٹکن والی بالی
wild bush withania coagulans=paner-band|پنیر ڈوڈی
indian rennet=paner-band|پنیر ڈوڈی
seedling=panerí|پنیری
to transplant=panerí xall-ińg|پنیری منتقل کرنا
twenty-five per cent=pańjotí|پچیس فیصد
orion's belt=paor|جبار کی پیٹی
species of date=pappo|کھجور کی ایک قسم
direction=pár|سمت
old sword=páŕ|پرانی تلوار
direction=pára|سمت
mercury=pára|پارہ
quick-silver=pára|پارہ
to recommend=párat tin-ińg|سفارش کرنا
matting made of dwarf-palm=parc|مزری کی چٹائی
camel-crupper=párdúca|اونٹ کی دمچی
to instigate=paŕef-ińg|اکسانا
kind of needlework=paŕívár|ایک قسم کی کشیدہ کاری
to test=park-ińg|آزمانا
to examine=park-ińg|جانچنا
hog-deer=páŕo|پاڑا ہرن
tribal section=páŕo|قبیلے کی شاخ
to proclaim=paŕo tin-ińg|اعلان کرنا
to announce=paŕo tin-ińg|منادی کرنا
you might almost say=páros ká|گویا
so to say=páros ká|یوں کہیے
flutter=paŕpaŕ|پھڑپھڑاہٹ
sound of fluttering=paŕpaŕ|پھڑپھڑانے کی آواز
wild tree tecoma undulata=parpuk|روہیڑا
smearing of animals=pás|جانوروں پر لیپ
plough rope=paset|ہل کی رسی
stone-marten=paşxoşa|سنگی نیولا
whipper-snapper=paşxoşa|چھچھورا
small sugar cake=patása|گڑ کی چھوٹی ٹکیا
sweetmeat=patása|مٹھائی
small sugar cake=patásk|گڑ کی چھوٹی ٹکیا
sweetmeat=patásk|مٹھائی
pulse pottage=pátí|دال کا دلیا
stunted=paŧak|ٹھگنا
biltong=paŧŧao|سکھایا ہوا گوشت
woman's head-band=paŧŧí|عورت کے سر کی پٹی
coarse woollen cloth=paŧŧú|موٹا اونی کپڑا
quarter of a rupee=pávalí|چوتھائی روپیہ
four annas=pávalí|چار آنے
fat=pazzor|موٹا
in good condition=pazzor|اچھی حالت میں
fatness=pazzorí|موٹاپا
well-being=pazzorí|خوشحالی
another time=peńjár|دوبارہ
another time=penvár|دوبارہ
descent=peŕí|نسب
extraction=peŕí|اصل
stock=peŕí|نسل
bactrian camel=pesirák|دو کوہان والا اونٹ
snook=pet|ناک پر انگوٹھا رکھ کر چڑانا
shooting-shelter=pʰád|شکاری کی کمین گاہ
old sword=pʰáđ|پرانی تلوار
wooden peg=pʰáđa|لکڑی کی میخ
wasted=pʰok|ضائع شدہ
pulse pottage=piátí|دال کا دلیا
rheum of the eyes=pic|آنکھوں کی کیچڑ
heel-rope=picáŕí|پچھاڑی
rheumy=piccí|کیچڑ بھری آنکھوں والا
wild plant used as vegetable=piclí|ساگ کا جنگلی پودا
animal's belly-band=piđ-kaş|جانور کا تنگ
board and clothing=piđ-puc|روٹی کپڑا
insolent=piđ-ser|گستاخ
insolence=piđ-serí|گستاخی
dropsy=piđ-vad|استسقا
lung disease among goats=pifuk|بکریوں کی پھیپھڑوں کی بیماری
buz-mark=pifuk|بکریوں کی پھیپھڑوں کی بیماری
goat dysentery with liver ulcers=pihí|بکریوں کی جگر کے زخم والی پیچش
small sheaf of corn=pílí|اناج کی چھوٹی پولی
poor child=pillota|بیچارہ بچہ
small child=pillota|چھوٹا بچہ
name and fame=pin-o-marrám|نام و نمود
renown=pin-o-marrám|شہرت
third finger=pinđí|تیسری انگلی
pedlar's bag=pińgí|پھیری والے کا تھیلا
to peddle=pińgí kann-ińg|پھیری لگانا
calf of leg=pinní|پنڈلی
shin bone=pinní|پنڈلی کی ہڈی
first thing put into newborn's mouth=pinz|نوزائیدہ کی گھٹی
tub=píp|ٹب
barrel=píp|پیپا
to screw up eyes before crying=pirpiŧef-ińg|رونے سے پہلے آنکھیں میچنا
wild plum=pissí|جنگلی بیر
shoulder-blade=pitaģ|شانے کی ہڈی
seer by shoulder-blade divination=pitaģ-bin|شانے کی ہڈی سے فال دیکھنے والا
wild edible plant=pítruk|کھانے کا جنگلی پودا
alum=piŧki|پھٹکڑی
curse=piŧŧ|بددعا,لعنت
knee-cap=pocí|گھٹنے کی چپنی
wild grass althaea ludwigii=pocko|چارے کی جنگلی گھاس
clod of earth=pođ|مٹی کا ڈھیلا
wild bush calligonum polygonoides=poģ|پھوگ
intelligent=poh|ذہین
intelligence=poh|ذہانت
sprinkle of powder=pok|سفوف کا چھڑکاؤ
hollow=polo|کھوکھلا
clod of earth=poŕ|مٹی کا ڈھیلا
to work as a labourer=poriá kann-ińg|مزدوری کرنا
hired labourer=poriágir|مزدور
to churn=porr-ińg|دودھ بلونا
cardamom=poŧá|الائچی
cardamom=poŧásk|الائچی
spark=prişk|چنگاری
red stone bead=pruńg|سرخ پتھر کا منکا
worm=pú|کیڑا
caterpillar=pú|سنڈی
ague=pudená hiļ|جاڑا بخار
hissing=puff|پھنکار
sound of hissing=puffára|پھنکارنے کی آواز
face-downwards=puk|اوندھا
on one's face=puk|منہ کے بل
to blow out=púk-ińg|پھونک مارنا
to blow oneself out with rage=púkeńg-ing|غصے سے پھولنا
tape-worm=pul-makkí|کدو دانہ
sheaf of corn=púli|اناج کی پولی
parched indian corn or juwari=pullá|بھنی ہوئی مکئی یا جوار
sugared pop-corn=pullá-şakar|میٹھے مکئی کے پھلے
nose side ornament=pullí|ناک کے پہلو کا زیور
cap of gun=pullí|بندوق کی ٹوپی
small-pox husks=pullur|چیچک کے کھرنڈ
nose-ring=pulo|نتھ
naked=punđú-páş|ننگا
nakedness=punđú-páşí|ننگا پن
reed instrument=púnzik|سرکنڈے کا ساز
reed instrument=púnzuk|سرکنڈے کا ساز
species of date=puppo|کھجور کی ایک قسم
hand-mill stone=puŕ|ہاتھ چکی کا پاٹ
drizzle=puŕpuŕ|پھوار
female calf=purráp|بچھیا
long male hair cut at shoulders=purruk|مردوں کے کندھوں تک بال
dainty of pounded pistachio and dates=pús|پستے اور کھجور کی سوغات
cold in the head=púşaŕ|زکام
just growing a beard=púskun-ríş|جس کی مسیں بھیگ رہی ہوں
condition of just growing a beard=púskun-ríşí|مسیں بھیگنا
pustule=puslak|پھنسی
whisper=puspus|سرگوشی
whispering=puspus|کانا پھوسی
to whisper=puspus kann-ińg|سرگوشی کرنا
damping=pussí|نم کرنا
to damp=pussí kann-ińg|نم کرنا
navel=pút|ناف
umbilical cord=pút|ناف کی نال
grass panicum jumentorum=pútár|ایک قسم کی گھاس
small goat-skin bag for liquids=putul|چھوٹا مشکیزہ
blister=pútuŕo|چھالا
spine=puŧŧí|ریڑھ کی ہڈی
loin=puŧŧí|کمر
cross-beam between loom pegs=puxtú|کرگھے کی آڑی لکڑی
reed instrument=púzik|سرکنڈے کا ساز
wild plant convolvulus microphyllus=puźo|چارے کا جنگلی پودا
betrothal deputation=rabbálav|منگنی کا وفد
species of panjgur date=rabbí|پنجگوری کھجور کی ایک قسم
chatterbox=raboda|باتونی
chattering=rabodaí|بکواس
tittle-tattle=rabodaí|گپ شپ
to chatter=rabodaí kann-ińg|بک بک کرنا
to babble=rabodaí kann-ińg|بڑبڑانا
subjects=ráj|رعایا
fellow-tribesmen=ráj|ہم قبیلہ
to protect=rakk-ińg|حفاظت کرنا
to keep=rakk-ińg|رکھنا
dark patches on pregnant woman=rám|حاملہ عورت کی چھائیاں
hoe=rambí|کدال
tracker=rand-bín|کھوجی
barren after one birth=ranŧ|ایک بچے کے بعد بانجھ
slice=ráŕ|قاش
torn=ráŕ-ráŕ|پھٹا ہوا
to sweep clear=ravaŕ-ińg|جھاڑو سے صاف کرنا
second watering after seed sprouts=razú|بیج پھوٹنے پر دوسرا پانی
bear=ric|ریچھ
short-tailed sheep=riđ|چھوٹی دم والی بھیڑ
vomiting disease of dogs and cats=riđ|کتے بلیوں کی قے کی بیماری
ricochet=rip|ٹپا کھا کر اچٹنا
to roll over or down=riŕ-ińg|لڑھکنا
torn=ríŕ-ríŕ|پھٹا ہوا
split=ríŕ-ríŕ|چرا ہوا
jealousy=rís|حسد
rivalry=rís|رقابت
to be jealous=rís kann-ińg|حسد کرنا
to envy=rís kann-ińg|رشک کرنا
wild plant euphorbia caeladenia=rítác|ایک جنگلی پودا
calf=roŕ|بچھڑا
hill-track=ruńg|پہاڑی پگڈنڈی
short cut=ruńg|مختصر راستہ
best quality drug from hemp=rup|اعلیٰ قسم کی چرس
wild plant sisymbrium sophia=rúş|چارے کا جنگلی پودا
to drop off=rúseńg-ing|جھڑنا
barley=sá|جو
wide=şábít|چوڑا
to suit=sác-ińg|راس آنا
to agree with=sác-ińg|متفق ہونا
plant haloxylon griffithii=sadaģ|ایک جنگلی پودا
meal on third evening after death=sae-şám|موت کے تیسرے دن کا کھانا
endurance=sagg|برداشت
self-control=sagg|ضبط نفس
bee=şahdaná hiļ|شہد کی مکھی
at point of death=sáhí|قریب المرگ
jewels=saht|زیورات
banker=şáhúkár|ساہوکار
to cough to attract attention=şákár-ińg|متوجہ کرنے کو کھانسنا
tombstone=şakkí|کتبہ,لوح مزار
four-month-old leveret=şakkoŕí|خرگوش کا چار ماہ کا بچہ
tamarisk gall used for dyeing=sákoŕ|رنگائی والا جھاؤ کا مازو
pray god=şala|خدا کرے
please god=şala|ان شاء اللہ
pray god=şála|خدا کرے
please god=şála|ان شاء اللہ
dusk=şám-bitrappa|شام کا دھندلکا
to look after=sambál kann-ińg|دیکھ بھال کرنا
simply=şanaģá|محض,صرف
joint=sand|جوڑ
knuckle=sand|انگلی کا پور
related by marriage=sáńg-band|سسرالی رشتہ دار
accomplice=sańgat|شریک جرم
accompanying=sańgat|ہمراہ
intercourse=sańgatí|صحبت
betrothed=sáńgí|منگنی شدہ
customary scattering of comfits=şanikí|رسمی بتاشوں کی بکھیر
twig=şańk|ٹہنی
shaggy greyhound=şańkí|جھبرا تازی کتا
barren=sanŧ|بانجھ
to pour in torrents=şanz-ińg|موسلا دھار برسنا
handful popped into mouth=şap|پھنکی
mouthful=şap|لقمہ
to keep=sár-ińg|رکھنا
to store=sár-ińg|ذخیرہ کرنا
to preserve=sár-ińg|محفوظ رکھنا
yearling=saral|ایک سالہ بچھیرا
condition of being a yearling=saralí|ایک سالہ ہونے کی حالت
to comb=sarand kann-ińg|کنگھی کرنا
stalking=saráp|گھات لگا کر پیچھا
gruel=şaŕdú|پتلا دلیا
mess=şaŕdú|لپسی
chill=saŕeńk|سردی لگنا
catarrh=saŕeńk|نزلہ
lying at head of water-channel=sarguaz|نالی کے سرے پر واقع
sensible=sárí|سمجھدار
sane=sárí|ہوشمند
leading goat of a flock=sarjalabí|ریوڑ کا اگوا بکرا
wooden bowl=sark|لکڑی کا پیالہ
tortoise=sarkuk|کچھوا
flash of light=şarox|روشنی کی چمک
to flash=şarox tin-ińg|چمکنا
married man=sarozán|شادی شدہ مرد
to bray=sarr-ińg|رینکنا
excelling=sars|ممتاز,عمدہ
thong or whip attached to reins=sarvág|لگام سے بندھا چابک
six months=şaş-tú|چھ مہینے
ceremony of doffing mourning=şaş-tú|سوگ اتارنے کی رسم
plough labourer=şat-bazģar|ہالی,ہلواہا
to look after=sát-ińg|نگہداشت کرنا
to cherish=sát-ińg|لاڈ سے پالنا
flour from parched unripe grain=sattú|بھنے کچے اناج کا آٹا
medical plaster=sáŧ|طبی لیپ
treating sick by divination or magic=sáŧ-o-sugun|ٹونے یا فال سے علاج
treating sick by divination or magic=sáŧ-sugun|ٹونے یا فال سے علاج
the month july-august=sávan|ساون
autumn or kharif crop=sávaní|خریف کی فصل
wool prepared for carpet making=seb|قالین بافی کے لیے تیار اون
cattle dysentery with liver ulcers=seđáí|مویشیوں کی جگر والی پیچش
fomentation=sek|ٹکور
to foment=sek tin-ińg|ٹکور کرنا
a wild plant used as camel fodder=şenalo|اونٹ کے چارے کا جنگلی پودا
small fleecy cloud=şeńk|بادل کا چھوٹا گالا
grazing before dawn=şeván|فجر سے پہلے کی چرائی
perennial water=siá-áp|سدا بہنے والا پانی
irrigated by it=siá-áp|سدا بہار پانی سے سیراب
to rival=siál kann-ińg|مقابلہ کرنا
equality=siálgírí|برابری
rivalry=siálgírí|رقابت
beard or awn of barley=sicak|جو کا ٹونڈ
beard or awn of barley=sicáńk|جو کا ٹونڈ
beard or awn of barley=sicok|جو کا ٹونڈ
hanging carpet used as a portiere=şifí|دروازے کا قالینی پردہ
worn down=şíkí|گھسا ہوا
small nail=şikkulí|چھوٹی کیل
curative use of fresh animal hide=sil-o-dáģ|تازہ کھال سے علاج
dried curds squeezed in cloth or boiled=şilánc|نچوڑا ہوا خشک دہی
white carrion kite=şílánc-duzz|سفید گدھ
egyptian vulture=şílánc-duzz|مصری گدھ
hair-parting=sím|مانگ
swoop=şimoş|جھپٹا
plant nepeta glomerulosa=simsok|ایک جڑی بوٹی
customary scattering of comfits=şinikí|رسمی بتاشوں کی بکھیر
not properly ripened=síńkuŧ|ادھ پکا
shrivelled up=síńkuŧ|مرجھایا ہوا,سکڑا ہوا
camel thorn=şinz|اونٹ کٹارا
lentil=şir|مسور
red pulse=şir|لال دال
to affect for ill=síŕ-ińg|برا اثر ڈالنا
stalking=siráp|گھات لگا کر پیچھا
oilseed brassica campestris=sireh|سرسوں
wild onion eremurus=sireşko|جنگلی پیاز
wild poisonous bush=şírgona|زہریلی جنگلی جھاڑی
woodpecker=şiríşap|ہدہد
flash of light=şirox|روشنی کی چمک
submerged=şit|ڈوبا ہوا
buried=şit|دفن شدہ
bread baked in hot ashes=şití|گرم راکھ میں پکی روٹی
ugly-face=şití-moní|بدصورت چہرہ
ugly-faced=şití-moní|بدشکل
victory=sob|فتح
to be victorious=sob kann-ińg|فتح یاب ہونا
to ponder=soc kann-ińg|غور کرنا
to hold fast=sogav kann-ińg|مضبوطی سے تھامنا
to keep safe=sogav kann-ińg|محفوظ رکھنا
land fallow for a year=soí|ایک سال سے پڑتی زمین
stampede=sońg|بھگدڑ
shying=sońg|بدکنا
red variety of maize=sor-bij|مکئی کی سرخ قسم
lecherous=sor-xan|شہوت پرست
late wheat variety from shorawak=şorávakí|شوراوک کی پچھیتی گندم
stalking after game=sráp|شکار کی گھات
to stalk game=sráp-ińg|شکار کی گھات لگانا
stalker=srápí|گھاتی شکاری
rendezvous of raiders=srápí|چھاپہ ماروں کی ملاقات گاہ
elbow=sroş|کہنی
elbow=sroşk|کہنی
pig=súar|سور
boar=súar|جنگلی سور
morning meal=suára|ناشتا
bard=sugguŕ|بھاٹ
balladmonger=sugguŕ|لوک گیت گانے والا
poet=sugguŕ|شاعر
treating sick by divination or magic=sugun|ٹونے یا فال سے علاج
treating sick by divination or magic=sugun-o-sáŧ|ٹونے یا فال سے علاج
seam=şúl|سلائی,سیون
tunnel=suluńg|سرنگ
to make a tunnel=suluńg xall-ińg|سرنگ بنانا
fresh milk with sour milk added=sumbár|کھٹا ملا تازہ دودھ
red lead=sundúr|سیندور
stampede=súńg|بھگدڑ
investigation=súńj-rúńj|تفتیش
to investigate=súńj-rúńj kann-ińg|تفتیش کرنا
ascertain=súńj-rúńj kann-ińg|معلوم کرنا
small bit of bread=şúnza|روٹی کا چھوٹا ٹکڑا
clay=şúr|چکنی مٹی
elbow=suroş|کہنی
darting=şutúl|لپک
dart=şutúl|جھپٹ
to dart=şutúl tin-ińg|لپکنا
dart up=şutúl tin-ińg|اچانک اچھلنا
a whippy kind of snake=şutúlí|لچکیلے سانپ کی قسم
variety of rice=suxdásí|چاول کی قسم
power to resist=tađ|قوت مزاحمت
dwarf-palm matting=tagird|مزری کی چٹائی
inner portion of a quilt inside the border=tak|حاشیے کے اندر رضائی کا حصہ
carpet-bag=takkí|قالینی تھیلا
hale and hearty=takŕa|ہٹا کٹا
open part of a fold=tal|باڑے کا کھلا حصہ
metal vessel=tál|دھات کا برتن
platter=tál|تھال
folded once and over again=tal-a-tok|دوہری تہہ کیا ہوا
shallow water=talaf-dír|اتھلا پانی
pole=tambav|بلی,ڈنڈا
prop=tambav|ٹیک,سہارا
piece of cloth=tán|کپڑے کا ٹکڑا
piece-goods=tán|پارچہ جات
to cover a corpse with cloth=tán şáģ-ińg|میت کو کفن اوڑھانا
ford=taŕ|پایاب گھاٹ
thread=tár|دھاگا
swim=tár|تیرنا
swimming=tár|تیراکی
saddle-felt=taŕao|زین کا نمدہ
dry juniper fuel=taŕí|صنوبر کا خشک ایندھن
rib=tark|پسلی
aqueduct=tarro|کاریز کی نالی
conduit=tarro|آبی نالی
swimmer=tárú|تیراک
swimming=tárú|تیراکی
saddle-cloth=tárú|زین پوش
to struggle convulsively=tatar-ińg|تڑپنا
to struggle convulsively=tatareńg-ing|تڑپنا
common lizard=tází-glúnt|عام چھپکلی
common lizard=tází-gulúnt|عام چھپکلی
common lizard=tází-klont|عام چھپکلی
scorpion=teļ|بچھو
splinter=tílí|کرچ
stalk=tílí|ڈنٹھل
spike=tílí|نوکیلی سیخ
match=tílí|دیا سلائی
splinter=tilíńk|کرچ
stalk=tilíńk|ڈنٹھل
spike=tilíńk|نوکیلی سیخ
spleen=tillí|تلی
scorching=tín|جھلسا دینے والا
shove=tirí|دھکا
spark=tirúńk|چنگاری
the whole=tíva|سارا,سب
altogether=tívaģáí|بالکل
entirely=tívaģáí|مکمل طور پر
species of tree=toģa|درخت کی ایک قسم
weighing=tol|تول,وزن
to weigh=tol kann-ińg|تولنا
jackal=tola|گیدڑ
ounce=tola|اونس
the tree zizyphus spina=tola-pissí|بیری کا درخت
skipping=trađ|پھدکنا
prance=trađ|کدکڑا
sudden start=trah|اچانک چونک
shy=trah|بدک
to change colour=trikk-ińg|رنگ بدلنا
fade=trikk-ińg|رنگ اڑنا
slice=trína|قاش
chicken-pox=trínzuk|چیچک خرد,لاکڑا کاکڑا
sweet jowari stalk=turí|جوار کا میٹھا ڈنٹھل
to become undone=tuŕińg-ing|ٹانکے ادھڑنا
fat=tuzmí|چربی
deceitfulness=ŧaggí|دغابازی
imposture=ŧaggí|فریب
to cheat=ŧaggí kann-ińg|دھوکا دینا
feign=ŧaggí kann-ińg|بہانہ کرنا
pretend=ŧaggí kann-ińg|ڈھونگ رچانا
goat's hair sack for grain=ŧáh|اناج کی بکری بالوں کی بوری
concord=ŧáh|میل ملاپ
agreement=ŧáh|اتفاق
to agree together=ŧaheńg-ing|باہم متفق ہونا
clan=ŧakkar|قبیلہ
tribal section=ŧakkar|قبیلے کی شاخ
butt=ŧakkar|سینگ کی ٹکر
butting=ŧakkar|سینگ مارنا
collision=ŧakkar|تصادم
twig by twig=ŧál-ŧál|تنکا تنکا
blade by blade=ŧál-ŧál|پتی پتی
dry millet stalks=ŧánđ|باجرے کے خشک ڈنٹھل
dak=ŧapál|ڈاک
to post=ŧapál kann-ińg|ڈاک میں ڈالنا
postman=ŧapálí|ڈاکیا
abraded=ŧappí-ŧorí|چھلا ہوا
felt=ŧappur|نمدہ
to stumble=ŧápur-ińg|ٹھوکر کھانا
trip=ŧápur-ińg|لڑکھڑانا
swagger=ŧaŧ|اکڑ
coxcombry=ŧaŧ|چھیلا پن
braggadocio=ŧaŧ|شیخی
coppersmith=ŧáŧár|ٹھٹھیرا
coxcomb=ŧaŧáú|چھیلا,بانکا
braggart=ŧaŧáú|شیخی خورا
eyeball=ŧela|آنکھ کا ڈھیلا
earthenware=ŧikkar|مٹی کے برتن
small round cake=ŧikkí|چھوٹی گول ٹکیا
sticking tight=ŧikkí|مضبوطی سے چپکا ہوا
ailment=ŧil|بیماری
tip-cat=ŧillí|گلی ڈنڈا
game of tip-cat=ŧillí-guází|گلی ڈنڈے کا کھیل
to spurt out=ŧíńg hall-ińg|دھار مار کر نکلنا
gush forth=ŧíńg hall-ińg|پھوٹ نکلنا
to spurt out=ŧíńg tin-ińg|دھار مار کر نکلنا
gush forth=ŧíńg tin-ińg|پھوٹ نکلنا
interjection of defiance=ŧirt|للکار کا کلمہ
sandpiper=ŧiŧí|ٹٹیری
jesting=ŧok|ٹھٹھا,چوٹ
to jest=ŧok kann-ińg|مذاق کرنا
basket=ŧokrí|ٹوکری
treetop=ŧol|درخت کی چوٹی
top branches=ŧol|اوپر کی شاخیں
band=ŧolá|ٹولی
shaven=ŧoŕ-páş|منڈا ہوا
bare-headed=ŧoŕ-páş|ننگے سر
fat=ŧú|موٹا
dive=ŧubbí|غوطہ
dip=ŧubbí|ڈبکی
plunge=ŧubbí|چھلانگ
ambuscade=ŧuk-jahí|کمین گاہ
ambush=ŧuk-jahí|گھات
holy man retained for inoculations=ŧuk-xor|ٹیکے اور بارش والا پیر
incise=ŧukk-ińg|چیرا لگانا
incision=ŧukka|چیرا
dependant=ŧukur-xor|دست نگر
hanger-on=ŧukur-xor|متوسل
sycophant=ŧukurí|خوشامدی,طفیلی
vent=ŧuńg|سوراخ
aperture=ŧuńg|روزن
without hands=ŧunŧ|بے دست
maimed=ŧunŧ|اپاہج
wooden cup=ŧúŧí|لکڑی کا پیالہ
from the very beginning=umrán|بالکل شروع سے
mistress of a household=urá-godí|گھر کی مالکن
housewife=urá-godí|گھر گرہستن
to swell up=úreńg-ing|سوج جانا
to swell up=úrińg-ing|سوج جانا
call to a dog to drive it on=úŕo|کتے کو ہانکنے کی آواز
slender=uşkun|پتلا
slenderness=uşkuní|پتلا پن
narrowness=uşkuní|تنگی
worrying affair=ust-xaļí|پریشان کن معاملہ
sick at heart=ust-xám|دل گرفتہ
dejected=ust-xám|اداس
wedding presents provided by bride's parents=vađđam|جہیز
to take bribes=vađđí hall-ińg|رشوت لینا
to bribe=vađđí tin-ińg|رشوت دینا
clan-leader=vađerá|قبیلے کا سردار
lying fallow=vakka|غیر مزروعہ,بنجر
barking=vakkára|بھونکنا
bark=vakkára|بھونک
ear-ring=válí|کان کی بالی
curving=vallí|خم دار
twisting=vallí|بل کھاتا ہوا
having a twisting pattern=vallí|بل دار نقش والا
partition=vanđ|تقسیم,حصہ
to divide up into shares=vanđí kann-ińg|حصوں میں بانٹنا
liquorice=vaşdár|ملیٹھی
wick of a lamp=vaŧ|چراغ کی بتی
vengeance=vaŧap|انتقام,بدلہ
encircling=veŕ|گھیرنے والا
one from whom blood revenge is due=verí|خون کا دشمن
mule=xacal|خچر
cloven hoof=xaculk|چرا ہوا کھر
to cut off ears and nose=xaf-bámus kann-ińg|ناک کان کاٹنا
to cut off ears and nose=xaf-o-bámus kann-ińg|ناک کان کاٹنا
shameless fellow=xaf-taŕ|بے شرم آدمی
tribute payer=xafí|خراج گزار
vassal=xafí|باج گزار
subject=xafí|رعایا
ferrous sulphate=xáģal|ہیرا کسیس
black substance of great medicinal quality=xal-moļ|سلاجیت
leopard=xaleģá|تیندوا
headman of village or encampment=xalk-xuája|گاؤں یا پڑاؤ کا مکھیا
stoned to death=xalxú|سنگسار
to wink at=xan pirģ-ińg|آنکھ مارنا
to keep one's eye on=xan ton-ińg|نظر رکھنا
to shy=xan xall-ińg|بدکنا
with eyes shut=xan-must|آنکھیں بند کیے
lecherous=xan-xaŧ|شہوت پرست
wild evil-smelling bush=xar-tusso|بدبودار جنگلی جھاڑی
pimple=xarpuŧ|پھنسی
sore spot=xarpuŧ|دکھتی جگہ
raw=xáza|کچا
lean=xáza|دبلا
excoriation=xázaí|خراش
rawness=xázaí|کچا پن
fawn=xazm-daģar|ہرن کا بچہ
open gravelly ground at hill foot=xer|دامن کوہ کا کنکریلا میدان
wrapper worn by men=xeri|مردانہ چادر
spotted or striped with red=xísun-kambar|سرخ دھبوں یا دھاریوں والا
cooking-pot=xo|ہنڈیا
glanders=xúkak|کنار
fearful=xulísí|خوف زدہ
frightened=xulísí|ڈرا ہوا
terrifying=xulísí|خوفناک
to pierce=xull-ińg|چھیدنا
to stab=xull-ińg|چھرا گھونپنا
dust taken from a shrine=xuŕda|مزار کی خاک
on one leg=yaknati|ایک ٹانگ پر
gravel=yal|بجری
pebble=yal|کنکر
distinctly=zaftán|صاف صاف
excellence=zaftí|عمدگی
heap of winnowed corn=záģ|صاف اناج کا ڈھیر
rock salt=zaģmaná be|سیندھا نمک
pure=zaģr|خالص
flock of kids and lambs=zahgal|میمنوں اور لیلوں کا ریوڑ
gravelly=źallí|کنکریلا
pebbly=źallí|پتھریلا
rushing noise=zambára|سرسراہٹ کا شور
leech=zaráģ|جونک
wild shrub berberis vulgaris=zárc|زرشک کی جھاڑی
third finger=zarhol|تیسری انگلی
third finger=zarhor|تیسری انگلی
third finger=zarríhor|تیسری انگلی
rushing noise=źumbára|سرسراہٹ کا شور
hum=źúńgára|گنگناہٹ
buzz=źúńgára|بھنبھناہٹ
moaning=źúńgára|کراہنا
whizzing=źúńgára|سنسناہٹ
recent time=zút|حالیہ زمانہ
honour=áb|عزت
good agricultural year=ábád-sál|اچھا زرعی سال
honourable=ábdár|معزز
field which holds water=ábdár|پانی روکنے والا کھیت
spotted=ablax|چتکبرا,داغ دار
pickles=ácár|اچار
trifling=adná|معمولی
poor fellow=adná|بے چارہ
opium=áfím|افیون
rumour=afvá|افواہ
if not=aga na|اگر نہیں
else=aga na|ورنہ
although=agaki|اگرچہ
to sigh=áh-i-sard kann-ińg|آہ بھرنا
compact=ahd|عہد
undertaking=ahd|ذمہ داری
to promise=ahd kann-ińg|وعدہ کرنا
made of iron=áhiní|لوہے کا بنا ہوا
trouser-cord=áhińja|ازار بند
fool=ahmax|بے وقوف
the id festival=aíd|عید کا تہوار
the future=áínda|مستقبل
plum-coloured=ajáíbí|آلوچے کے رنگ کا
contract=ajára|ٹھیکہ
lease=ajára|پٹہ
to contract out=ajára kann-ińg|ٹھیکے پر دینا
to lease=ajára kann-ińg|پٹے پر دینا
recompense=ajr|صلہ,بدلہ
heavenly reward=ajr|ثواب
wisdom tooth=aklí|عقل داڑھ
folk=álam|لوگ
oh for=allá-hú|اے کاش
damson plum=allú-buxára|آلو بخارا
plum=allúcá|آلوچہ
descendants=alvád|اولاد
to act=amal kann-ińg|عمل کرنا
official=amaldár|سرکاری اہلکار
deposit=amánat|امانت
ammunition pouch=ambánca|کارتوسوں کی تھیلی
powder-flask=ambánca|بارود دان
crowded=ambo|گنجان
pincers=ambur|زنبور
pear=amrot|ناشپاتی
deposit=anámat|امانت
deposited=anámat|امانت رکھا ہوا
to deposit=anámat kann-ińg|امانت رکھنا
pomegranate=anár|انار
fig=ańjír|انجیر
rival wife=apok|سوتن
juniper tree=apurs|صنوبر کا درخت
juniper tree=apuŕs|صنوبر کا درخت
rest=árám|آرام
ease=árám|سکون
essence=arax|جوہر
wild almond=árcín|جنگلی بادام
hostage=arģamál|یرغمال
condition of being man and wife=ariģí-arvatí|میاں بیوی ہونے کی حالت
to live as man and wife=ariģí-arvatí kann-ińg|میاں بیوی کی طرح رہنا
petition=aríza|عرضی
to grieve=armán kann-ińg|افسوس کرنا
saw=arra|آری
to saw=arra kann-ińg|آری سے چیرنا
flour used for wedding cakes=ártí|شادی کے کیک کا آٹا
flour for the wedding feast=áŕtí|شادی کی دعوت کا آٹا
petition=arz|عرضی
petition=aŕz|عرضی
to petition=aŕz kann-ińg|عرضی دینا
mill other than a hand-mill=ásiáb|ہاتھ کی چکی کے علاوہ چکی
miller=ásiáván|چکی والا
amour=áşikí|عشق
thoroughbred=asíl|اصیل
origin=asl|اصل
lineage=asl|نسب
stock=asl|نسل
of good stock=aslí|اچھی نسل کا
brass-made=aslí|پیتل کا بنا ہوا
reconciliation=áştí|صلح
reconciled=áştí|صلح شدہ
commonly=asxar|عام طور پر
fire-tongs=átişzúr|چمٹا
scent=attar|خوشبو
silver scent-bottle hung from collar=attar-dán|گلے میں لٹکانے والی چاندی کی عطر دانی
iron mortar=avańg|لوہے کا ہاون
level=ávár|ہموار
consequence=áxirí|نتیجہ
manger=áxur|ناند,چرنی
collar-bone=áxur|ہنسلی کی ہڈی
to torture=azáb kann-ińg|اذیت دینا
oppression=ázár|ظلم
to oppress=ázár kann-ińg|ظلم کرنا
to release=ázát kann-ińg|رہا کرنا
release=ázátí|رہائی
to test=azmúda kann-ińg|آزمانا
to experience=azmúda kann-ińg|تجربہ کرنا
hoard=ázuģa|ذخیرہ
curse=bad-duá|لعنت
to curse=bad-duá kann-ińg|لعنت بھیجنا
to curse=bad-duá tin-ińg|لعنت کرنا
syphilis=bád-i-farańg|آتشک
palsy=bád-i-laģám|فالج,رعشہ
malevolent=bad-níat|بدخواہ
luckless=badbaxt|بدنصیب
evildoer=badkár|بدکار
adulterer=badkár|زانی
escort=badraka|محافظ دستہ
ugly=badrańg|بدصورت
cucumber=bádrińg|کھیرا
to live like a king=bádşáhí kann-ińg|بادشاہوں کی طرح رہنا
high fever from wind stroke=bádsár|لو لگنے کا تیز بخار
watchful=baedár|چوکنا
embrace on meeting=baģal-kaşşí|ملاقات پر بغل گیری
to embrace=baģal-kaşşí kann-ińg|گلے لگانا
little garden=báģca|باغیچہ
gardener=báģpán|مالی
gardener=báģván|باغبان
gallant=bahádur|دلیر
bravery=baháduri|بہادری
gallantry=baháduri|دلیری
pretext=bahána|حیلہ
excuse=bahána|بہانہ
to make excuses=bahána kann-ińg|بہانے بنانا
young child=bahiştí|کم سن بچہ
innocent child=bahiştí|معصوم بچہ
armful of corn=báhú|بغل بھر اناج
reaper's sheaf=báhú|فصل کاٹنے والے کا پولا
remaining=bákí|باقی
remainder=bákí|بقیہ
guide=balad|رہنما
upper story=bálaxána|بالائی منزل
balcony=bálaxána|چھجا
able to fly=bálí|اڑنے کے قابل
having reached puberty=báliģ|سن بلوغت کو پہنچا ہوا
adult=báliģ|بالغ
to lead into captivity=band-o-bár kann-ińg|قید کر کے لے جانا
to make arrangements=bandobast kann-ińg|انتظام کرنا
to crow=báńg tin-ińg|بانگ دینا
to call to prayers=báńg tin-ińg|اذان دینا
to bear fruit=baram kann-ińg|پھل دینا
ruined=barbád|تباہ حال
spear=barcí|نیزہ
to sweep out=barkat kann-ińg|جھاڑو دے کر نکالنا
dwarf=barkato|بونا
desert=barr|صحرا
narcotic made with opium=barş|افیون سے بنا نشہ
fruit-drying place=bartám|پھل سکھانے کی جگہ
gunpowder=bárút|بارود
to have done=bas kann-ińg|بس کرنا
confidence=bávar|بھروسا
piles=bavásír|بواسیر
velvet=baxmal|مخمل
mockery=bayám|تمسخر
mimicry=bayám|نقالی
to mock=bayám kann-ińg|مذاق اڑانا
to mimic=bayám kann-ińg|نقل اتارنا
statement=bayán|بیان
declaration=bayán|اعلان
to state=bayán kann-ińg|بیان کرنا
hawk=báz|باز
acrobat=bázígar|نٹ,بازیگر
actor=bázígar|اداکار
armlet=bázú-band|بازو بند
fasting=be-nihár|روزہ دار
without honour=beáb|بے عزت
disgraced=beáb|رسوا
without defect=beaeb|بے عیب
unblemished=beaeb|بے داغ
fool=beakl|بے وقوف
folly=beaklí|بے وقوفی
without fruit=bebaram|بے ثمر
luckless=bebaxt|بدقسمت
wretched=bebaxt|خستہ حال
unproductive=bebúd|بنجر
lack of grease=becarpí|چکنائی کی کمی
salt-bag=bedán|نمک کا تھیلا
salt-pouch=bedán|نمک کی تھیلی
seedless=bedána|بے بیج
seedless pomegranate=bedána|بے بیج انار
immodest=behayá|بے حیا
insensible=behoş|بے حس
irreligious=beímán|بے دین
unjust=beinsáf|بے انصاف
waste=berán|ویران
inflamed=berán|سوجا ہوا
unhonoured=berú|بے قدر
in disfavour=berú|معتوب
doubtless=beşak|بلا شبہ
reckless=beşon|لاپروا
imprudent=beşon|ناعاقبت اندیش
astray=beşon|بھٹکا ہوا
recklessness=beşoní|لاپروائی
imprudence=beşoní|ناعاقبت اندیشی
bread and ghee soaked in salt water=besora|نمکین پانی میں بھگوئی گھی روٹی
stupid=bevakúf|احمق
inopportune=bevaxt|بے وقت
foundation=bex|جڑ
basis=bex|بنیاد
utterly=bexí|سراسر
entirely=bexí|مکمل طور پر
immodest=beyá|بے شرم
mattress=bʰop|گدا
quince=bihí|بہی
crystal=bilaor|بلور
entirely=bilkul|بالکل
quite=bilkul|کافی
illness=bímárí|بیماری
building=biná|عمارت
structure=biná|ڈھانچا
womb=birena|رحم,بچہ دانی
smiling=biş-xanda|مسکراتا ہوا
cloth in which bread is kept=bişeńk|روٹی رکھنے کا کپڑا
wild plant achillea santolina=bo-i-mádrán|ایک جنگلی پودا
piebald=bor-ablax|چتکبرا
breach-loading rifle=brijloŧ|پیچھے سے بھرنے والی بندوق
brass=brińj|پیتل
mane=buck|ایال
produce=búd|پیداوار
nose-ring=búl|نتھ
owl=búm|الو
foundation=bumpad|بنیاد
to add sour milk=bun kann-ińg|کھٹا دودھ ڈالنا
provisions and transport for a journey=buna|زاد راہ اور سواری
capital=buńjat|سرمایہ
principal=buńjat|اصل رقم
grain left at bottom of corn-stack=buńjohání|کھلیان کی تہہ میں بچا اناج
without issue=bunŧol|بے اولاد
foundation=bunyád|بنیاد
tower=burj|مینار,برج
brush=burş|برش
eyebrow=burváńk|بھنو
caul=burxa|بچے کی جھلی
veil=burxa|نقاب
linseed=burz|السی
tuft of mane of horse or donkey=buşk|گھوڑے یا گدھے کی ایال کا گچھا
plate=buşxáv|تھالی,پلیٹ
picture=but|تصویر
image=but|شبیہ
boot=búŧ|بوٹ
clothes-bag=buxca|کپڑوں کا تھیلا
wrapper=buxca|غلاف
wallet=buxca|بٹوا
virulent lung-disease of goats=buzmark|بکریوں کی مہلک پھیپھڑوں کی بیماری
whip=cábuk|چابک
winnowing basket=caj|چھاج
over-active=cálák|حد سے زیادہ پھرتیلا
cunning=cálák|چالاک
circumcision=calburí|ختنہ
crab=cańgáşk|کیکڑا
elbow=cańgulí|کہنی
double handful=cańk|دو ہتھڑ بھر
fish-hook=cáńk|مچھلی پکڑنے کا کانٹا
left=cap|بایاں
uneven=cap-o-coŧ|ناہموار
to slap=capánŧ xall-ińg|تھپڑ مارنا
cake of bread=capaŧí|روٹی
sudden attack=capáv|اچانک حملہ
foray=capáv|دھاوا
four-pronged pitchfork=cár-şáxa|چار شاخہ ترنگل
remedy=cára|علاج
resource=cára|وسیلہ
pasture=carág|چراگاہ
grazing wages=caráí|چرائی کی اجرت
grease=carpí|چکنائی
fat=carpí|چربی
cross-roads=cársú|چوراہا
market-place=cársú|بازار,منڈی
bustard=caŕz|تلور
brisk=caspán|پھرتیلا
two-year-old calf=catr|دو سالہ بچھڑا
umbrella=catr|چھتری
shearing=cen|اون کی کترائی
jesting=ceŕxání|ہنسی مذاق
to jest=ceŕxání kann-ińg|مذاق کرنا
inspection=cihra|معائنہ
to inspect=cihra kann-ińg|معائنہ کرنا
pinch of something=cik|چٹکی بھر
fire-steel=cik|چقماق
gifts given for birth congratulations=cilla-boí|پیدائش کی مبارکباد پر دیے تحفے
seat of a saddle=cilmarda|زین کی نشست
lever=cilmarda|بیرم
prop=cilmarda|ٹیک,سہارا
briskly=cist|پھرتی سے
english cloth=cíŧ|انگریزی کپڑا
boy's penis=col|لڑکے کا عضو تناسل
very crooked=coŧ-capoŧ|بہت ٹیڑھا
cloak=coxa|چوغہ
suckling=cúca|شیر خوار
babe=cúca|ننھا بچہ
childish=cúcaí|بچگانہ
backbiting=cuģlí|غیبت
backbiter=cuģul|غیبت کرنے والا
grain-sieve=cuģuŕ|اناج کی چھلنی
to sift=cuģuŕ kann-ińg|چھاننا
brand=dáģ|داغ
branding=dáģ|داغنا
imposture=daģá|دھوکا بازی
fraud=daģá|فریب
deceitful=daģábáz|فریبی
cheat=daģábáz|دھوکے باز
deceitfulness=daģábází|فریب کاری
cheating=daģábází|دھوکا دہی
bald=đák|گنجا
female go-between=dalla|کٹنی
broker=dallál|دلال
snare=dám|پھندا
net=dám|جال
to set a snare=dám şáģ-ińg|پھندا لگانا
wealthy=daolatdár|دولت مند
wealthy=daolatmand|مالدار
tour=daora|دورہ
enquiry=dariáft|پوچھ گچھ
to make enquiries=dariáft kann-ińg|پوچھ گچھ کرنا
to enquire=dariáft kann-ińg|دریافت کرنا
shelf=daríca|طاق
to make to get down=daŕif-ińg|اتروانا
needed=darkár|ضروری
petition=darxást|درخواست
seam=darz|سیون
fissure=darz|دراڑ
cleft=darz|شگاف
glove=daspańja|دستانہ
glove=daspec|دستانہ
palmist=dast-bín|دست شناس
palmistry=dast-bíní|دست شناسی
bridesmaid=dast-guhár|دلہن کی سہیلی
handle=dasta|دستہ
pestle=dasta|موسل
wing of an army=dasta|فوج کا بازو
turban=dastár|پگڑی
napkin=dastar-xána|رومال
table-cloth=dastar-xána|دسترخوان
bead bracelet=dastúńk|منکوں کا کنگن
custom=dastúr|رواج,دستور
entry=dáxil|داخلہ
cooking-pot=deg|ہانڈی
fireplace=degdán|چولہا
threshing-floor=derav|کھلیان
double barrelled=do-míla|دو نالی
double barrelled=do-mílí|دو نالی
inevitable disease=doin|لازمی بیماری
epidemic=doin|وبا
stooping=đol|جھکا ہوا
crouching=đol|دبکا ہوا
to beat the drum=dol kann-ińg|ڈھول بجانا
to beat the drum=dol xall-ińg|ڈھول بجانا
leather strap=drál|چمڑے کا تسمہ
stoppage of labour in childbirth=drańg|زچگی کا رک جانا
what a pity=dreģas|ہائے افسوس
uniform=dreş|وردی
dress=dreş|لباس
to trim=dreş kann-ińg|تراشنا
liar=droģ-taŕ|جھوٹا
ear-marking an animal=droş|کان پر نشان لگانا
ear-marked for sacrifice=droşí|قربانی کے لیے نشان زدہ
recognition=drustí|پہچان,شناسائی
two-footed=du-páda|دو پیروں والا
biped=du-páda|دو پایہ
mongrel=du-raģa|دوغلا
hybrid=du-raģa|دو نسلہ
smoke-charm=dúdí|دھونی کا ٹوٹکا
raised platform or seat=dukánca|چبوترا
crupper=dumcí|دمچی
well-to-do=dunyádár|خوشحال
ear-ring=durr|بالی
recognised=durust|پہچانا ہوا
distinguished=durust|ممتاز
recognition=durustí|پہچان
enmity=duşmání|دشمنی
to practice enmity=duşmání kann-ińg|دشمنی کرنا
smoke hole in the roof=dút-kaş|چھت کا دھواں دان
partner=esídár|ساجھی
advantage=fáída|فائدہ
divination=fál|فال
to practise divination=fál şáģ-ińg|فال نکالنا
fortune-teller=fál-bín|فال گیر
floor-cloth=farş|دری
floor=farş|فرش
to spread on the floor=farş kann-ińg|فرش پر بچھانا
divine command=farz|حکم الٰہی
duty=farz|فرض
to brawl=fasád kann-ińg|جھگڑا کرنا
grace=fazl|فضل
bounty=fazl|بخشش
turquoise=feroza|فیروزہ
elephant=fíl|ہاتھی
steel=folát|فولاد
opportunity=fursat|موقع
leisure=fursat|فرصت
mortar=gac|گارا
jibbing=gah|اڑیل پن
obstinacy=gah|ضد
to jib=gah kann-ińg|اڑنا
carrot=gajjir|گاجر
herd of horses=gala|گھوڑوں کا گلہ
groom=galapán|سائیس
a kind of millet=gálíca|باجرے کی ایک قسم
ceremony when child begins to walk=gám-burrí|بچے کے پہلے قدم کی رسم
sixth five-day division of the chilla-i-sia=gao-kuş|سیاہ چلے کا چھٹا پنج روزہ
blunderbuss=ģarbína|قرابین
slattern=ģardal|پھوہڑ عورت
slut=ģardal|میلی کچیلی عورت
trollop=ģardal|بدسلیقہ عورت
early variety of musk-melon=garma|خربوزے کی اگیتی قسم
rough lizard=garrí-glúnŧ|کھردری چھپکلی
rough lizard=garrí-gulonŧ|کھردری چھپکلی
rough lizard=garrí-klonŧ|کھردری چھپکلی
indigestion=gársola|بدہضمی
yard=gaz|گز
carrot=gazir|گاجر
span=gidisp|بالشت
tumbler=gilás|گلاس
bow-pole of a blanket-tent=gindár|کمبل کے خیمے کا خمدار بانس
sparrow=gińjişk|چڑیا
pawn=girao|گروی,رہن
horse-race=gobarí|گھڑ دوڑ
shooting match=gobarí|نشانہ بازی کا مقابلہ
sulphur=gokuŕt|گندھک
wild ass=gor|گورخر
earwig=goş-putrok|کن سلائی
calf=gosála|بچھڑا
little calf=gosú|چھوٹا بچھڑا
wooden milking-bowl=gozí|دودھ دوہنے کا چوبی پیالہ
to give evidence=guáhí tin-ińg|گواہی دینا
to testify=guáhí tin-ińg|شہادت دینا
square blue bead=guan|چوکور نیلا منکا
wild pistachio gum=guańjak|جنگلی پستے کا گوند
to become stuck from fear=guańjak taf-ińg|خوف سے جم جانا
width of outstretched arms=guánz|باہوں کا پھیلاؤ
pneumonia=guar|نمونیا
abreast=guar|برابر برابر
day-break=guar-bám|صبح صادق
acidity=guar-soc|تیزابیت
dyspepsia=guar-soc|سوء ہضم
dung-beetle=gúgaŕá|گبریلا
to err=guná kann-ińg|غلطی کرنا
to sin=guná kann-ińg|گناہ کرنا
testicles=gund|خصیے
large sack for grass or grain=ģuńj|گھاس یا اناج کی بڑی بوری
hydrocele=ģurro|فوطوں میں پانی بھرنا
stud ram=guş|نسل کشی کا مینڈھا
some little way off=guşáda|کچھ تھوڑی دور
kept for stud purposes=guşí|نسل کشی کے لیے مخصوص
to bathe=ģusl kann-ińg|نہانا
negro=habaşí|حبشی
pilgrimage to mecca=haj|حج
want=hájat|ضرورت
rightful owner=hakdár|اصل مالک
having rightful claims=hakdár|حق دار
aleppo=halab|حلب
worn out=halák|تھکا ماندہ
tired=halák|تھکا ہوا
lawful=halál|جائز
ammunition pouch=hambánca|گولی بارود کی تھیلی
powder flask=hambánca|بارود دان
cartridge belt=hamel|کارتوس کی پیٹی
bandolier=hamel|کارتوسوں کا پرتلا
autumn harvest=hámen|خریف کی فصل
millet sown=hámen|بویا ہوا باجرا
scrip=hamiání|تھیلی
money-belt=hamiání|ہمیانی
fellow=hamra|ساتھی
traveller=hamra|مسافر
comrade=hamra|رفیق
after-birth=hamra|آنول
similar in appearance=hamrańg|ہم شکل
contemporary=hamsar|ہم عصر
pomegranate=hanár|انار
honey=hańgumen|شہد
base-born=harámzáda|کم اصل
bastard=harámzáda|حرامی
everything=harci|ہر چیز
any=harci|کوئی بھی
whatever=harci|جو کچھ
whenever=harciva|جب کبھی
letter of the alphabet=harf|حرف
borrowed labour=haşar|مانگی ہوئی مزدوری
men engaged on hashar=haşarí|اجتماعی مدد کے مزدور
produced=hásil|پیدا کیا ہوا
acquired=hásil|حاصل کردہ
to produce=hásil kann-ińg|پیدا کرنا
wind in the head=havá|سر کی بادی
puffed up=haváí|پھولا ہوا
to entrust=havála kann-ińg|سپرد کرنا
to deliver=havála kann-ińg|پہنچانا
level=hávár|ہموار
to feel ashamed=hayá kann-ińg|شرمندہ ہونا
a kind of draughts=haźda-bandí|اٹھارہ گوٹیوں کا کھیل
in attendance=házir|حاضر
digestion=hazm|ہاضمہ
to digest=hazm kann-ińg|ہضم کرنا
to appropriate=hazm kann-ińg|ہتھیانا
to usurp=hazm kann-ińg|غصب کرنا
no one )=hickas|کوئی نہیں
no one )=hickasas|کوئی نہیں
device=hikmat|تدبیر
machination=híla|سازش
device=híla|چال
legitimate=hilálí|حلالی
true-born=hilálí|اصیل
asafoetida=hińg|ہینگ
henna=hinnám|مہندی
henna smearing at first shaving=hinnám|پہلی حجامت کی مہندی
camel colt=hirr|اونٹ کا بچہ
avarice=hirs|لالچ
greed=hirs|حرص
to be avaricious=hirs kann-ińg|لالچ کرنا
avaricious=hirsí|لالچی
greedy=hirsí|حریص
partner=hissadár|شریک
to be sensible=hoş kann-ińg|سمجھدار ہونا
camel's hair=huc-kás|اونٹ کے بال
camel breeder=huc-xuája|اونٹ پالنے والا
camelman=huccí|ساربان
charm=hudda|منتر
magic=hudda|جادو
guest-room in a mosque=hujra|مسجد کا مہمان خانہ
pig=húkam|سور
excellence=hunar|کمال,خوبی
contract=ijára|ٹھیکہ
lease=ijára|پٹہ
to lease out=ijára tin-ińg|پٹے پر دینا
to promise=ikrár kann-ińg|وعدہ کرنا
agreement=ikrárnáma|معاہدہ
contract=ikrárnáma|اقرار نامہ
priest=imám|مذہبی پیشوا
patriarch=imám|خاندان کا بزرگ
refusal=ińkár|انکار
denial=ińkár|تردید
to refuse=ińkár kann-ińg|انکار کرنا
courtesy=insáníat|مروت
to intend=iráda kann-ińg|ارادہ کرنا
signal=işára|اشارہ
indication=işára|علامت
hint=işára|کنایہ
to indicate=işára kann-ińg|اشارہ کرنا
to fall in love=işk kann-ińg|عاشق ہو جانا
to play the lover=işk kann-ińg|عاشقی کرنا
shield=ispar|ڈھال
poplar tree=ispedár|سفیدے کا درخت
lucerne=ispust|رجکا
on one's back=istán|پیٹھ کے بل
supine=istán|چت
flint-stone=istaxal|چقماق پتھر
flint=istaxal|چقماق
resignation from a post=istífa|ملازمت سے استعفا
to resign=istífa tin-ińg|استعفا دینا
to shave oneself with a razor=istira harf-ińg|استرے سے خود مونڈنا
reliance=itbár|بھروسا
agreement=ittifák|اتفاق
accident=ittifák|اتفاقی واقعہ
to come to an agreement=ittifák kann-ińg|متفق ہونا
recompense=ivaz|بدلہ
compensation=ivaz|تلافی
compensation=ivzána|معاوضہ
in exchange=ivzána|بدلے میں
to do honour to=izzat tin-ińg|تعظیم کرنا
to venerate=izzat tin-ińg|احترام کرنا
deputy to head of a kalat subdivision=já-naşín|قلات کے ذیلی سربراہ کا نائب
quiver=jába|ترکش
hills=jabal|پہاڑیاں
magic=jádú|جادو
to bewitch=jádú kann-ińg|جادو کرنا
sorcerer=jádúgir|جادوگر
sorceress=jádúgir|جادوگرنی
hedgehog=jaduk|خارپشت
to take up one's abode=jah kann-ińg|ڈیرا ڈالنا
ignorant=jáhil|جاہل
uncivilised=jáhil|غیر مہذب
to promise=jáíza kann-ińg|وعدہ کرنا
to promise=jáíza tin-ińg|وعدہ کرنا
hedgehog=jajuk|خارپشت
bridegroom's wedding flock=jalab|دولہے کا شادی والا ریوڑ
assemblage=jalsa|اجتماع
fair=jalsa|میلہ
jemadar=jamádár|جمعدار
coition=jamíat|جماع
riding-camel=jammáz|سواری کا اونٹ
uncivilised=jańgalí|وحشی
rustic=jańgalí|گنوار
bridesmaid=jání|دلہن کی سہیلی
darling=jání|لاڈلی
variety of huskless barley=jao-lúştak|بے چھلکا جو کی قسم
nut=jaoz|گری دار میوہ
nut-tree=jaoz|گری دار میوے کا درخت
measure of land=jaríb|زمین کا ایک پیمانہ
half an acre=jaríb|آدھا ایکڑ
answer=javáb|جواب
refusal=javáb|انکار
refused=javáb|مسترد
jewel=javáhir|جواہر
to put in prison=jel kann-ińg|قید میں ڈالنا
hell=jʰandum|جہنم
south=jʰandum|جنوب
game resembling prisoner's base=jí|پکڑم پکڑائی جیسا کھیل
step-brother by a different mother=jid-mádar|باپ شریک سوتیلا بھائی
step-brother by a different father=jid-padar|ماں شریک سوتیلا بھائی
ship=jiház|بحری جہاز
aeroplane=jiház|ہوائی جہاز
ginn=jinn|جن
ginn-ridden=jinní|آسیب زدہ
one affected by ginns=jinní|جنات کا ستایا ہوا
council of elders=jirga|بزرگوں کی پنچایت
tribal assemblage=jirga|قبائلی جرگہ
to assemble=jirga kann-ińg|جمع ہونا
to separate=jitá kann-ińg|جدا کرنا
to place apart=jitá kann-ińg|الگ رکھنا
snake-charmer=jogí|سپیرا
wooden mortar=joģin|لکڑی کی اوکھلی
with a head shaped like a mortar=joģin-káŧumí|اوکھلی جیسے سر والا
stack of corn=johán|اناج کا ڈھیر
threshing-floor=johán-jahí|کھلیان
spider's web=jolá|مکڑی کا جالا
nothing )=jolá|کچھ نہیں
spring harvest=jopák|ربیع کی فصل
passion=joş|جوش
game resembling prisoner's base=jú|پکڑم پکڑائی جیسا کھیل
sack of goat's hair=juál|بکری کے بالوں کی بوری
yoke=juģ|جوا
to yoke=juģ kann-ińg|جوتنا
peg fastening yoke on ox's neck=juģlú|جوئے کی کھونٹی
to put a cloth on an animal=jul kann-ińg|جانور پر جھول ڈالنا
purgative=juláb|مسہل
purge=juláb|جلاب
strap tying coat to saddle cantle=junáband|کاٹھی سے کوٹ باندھنے کا تسمہ
unwashed after cohabitation=junúb|جنبی
polluted=junúb|ناپاک
penalty=jurmána|تاوان
fine=jurmána|جرمانہ
to fine=jurmána kann-ińg|جرمانہ کرنا
boiled dates=júşánda|ابلی ہوئی کھجوریں
roast meat=kabáb|بھنا ہوا گوشت
to roast=kabáb kann-ińg|بھوننا
household=kabíla|گھرانہ
pocket-knife=kácú|جیبی چاقو
pit for storing straw=kádán|بھوسا رکھنے کا گڑھا
dried meat=kadít|سوکھا گوشت
biltong=kadít|خشک گوشت
to vomit=kae kann-ińg|قے کرنا
measure=kael|پیمانہ
portion=kael|حصہ
slice of fruit=kaela|پھل کی قاش
foam=kaf|جھاگ
to foam=kaf kann-ińg|جھاگ نکالنا
winding-sheet=kafan|کفن
shroud=kafan|کفنی
sleeveless unhemmed shroud-like garment=kafaní|بے آستین کفنی نما لباس
caravan=káfila|قافلہ
infidel=káfir|کافر
hyena=kaftár|لگڑ بگڑ
to send a letter=káģad kann-ińg|خط بھیجنا
wrath=kahr|قہر
flea=kak|پسو
guardian=kál-xuáh|محافظ
chough=kaláģ-kínź|پہاڑی کوا
black refuse in new-born's stomach=kaláģo|نوزائیدہ کے پیٹ کا کالا فضلہ
tin=kalaí|قلعی
to tin=kalaí kann-ińg|قلعی کرنا
pen-case=kalamdán|قلم دان
skein=kaláva|لچھا
hank=kaláva|اٹی
cheek=kalik|گال
to drink shepherd-fashion with bread=kalik-lár kann-ińg|چرواہوں کی طرح روٹی سے پینا
confession of faith=kalima|کلمہ شہادت
to repeat the confession of faith=kalima hat-ińg|کلمہ پڑھنا
tuft of hair=kálk|بالوں کا گچھا
end of a lunar month=kam-nokí|قمری مہینے کا آخر
bowlegs=kamán-pád|ٹیڑھی ٹانگیں
bowlegged=kamán-pád|ٹیڑھی ٹانگوں والا
luckless=kambaxt|بدنصیب
wretched=kambaxt|خستہ حال
wretch=kambaxt|کم بخت
ill-luck=kambaxtí|بدنصیبی
wretchedness=kambaxtí|بدحالی
hill-bat's urine=kamyáft|پہاڑی چمگادڑ کا پیشاب
to deafen=kar kann-ińg|بہرا کرنا
affair of peace=kár-i-xaer|خیر کا معاملہ
workshop=kár-xána|کارخانہ
to quiet=karár kann-ińg|چپ کرانا
to pacify=karár kann-ińg|پرسکون کرنا
to soothe=karár kann-ińg|دلاسا دینا
to come in handy=kárem bann-ińg|کام آنا
underground channel=kárez|زیر زمین نالی
karez-digger=kárez-kaş|کاریز کھودنے والا
vulture=kargaz|گدھ
blacksmith=kárígar|لوہار
workman=kárígar|کاریگر
trumpet=karná|نرسنگا
to blow a trumpet=karná xall-ińg|نرسنگا بجانا
wooden pot for kneading flour or curds=kaŕsán|لکڑی کا کنڈا
bush pterophyrum olivieri=kárván-kuş|ایک جنگلی جھاڑی
debt=karz|قرض
index finger=kásales|شہادت کی انگلی
to declare on oath=kasam harf-ińg|حلفیہ بیان دینا
liable to conjuration=kasamí|قسم کا پابند
butcher=kassáb|قصائی
intentional=kastí|دانستہ,ارادی
argumentative=kastí|حجتی,جھگڑالو
parade=kaváíz|پریڈ
to parade=kaváíz kann-ińg|پریڈ کرنا
mid afternoon=kazá-peşím|سہ پہر
diphtheria=kazar|خناق
to set=ki-aleńg-ing|ڈوبنا
to flicker out=ki-aleńg-ing|ٹمٹما کر بجھنا
to stumble=ki-bann-ińg|ٹھوکر کھانا
to set=ki-haleńg-ing|غروب ہونا
point of the compass=kibla|سمت
to price=kímat kann-ińg|قیمت لگانا
to value=kímat kann-ińg|قیمت آنکنا
brocade=kimxáb|کمخواب
hireling=kirá-kaş|اجرتی ملازم
transport driver=kirá-kaş|گاڑی بان
to ooze pus=kíş kann-ińg|پیپ رسنا
scrip=kísa|چمڑے کی تھیلی
leather belt with powder-flask=kísa|بارود دان والی چمڑے کی پیٹی
skilled labourer=kisbgir|ہنرمند مزدور
sort=kism|قسم
to tell a story=kissa kaşş-ińg|کہانی سنانا
sown field=kişt|بویا ہوا کھیت
tillage=kişt|کاشتکاری
to cultivate=kişt kann-ińg|کاشت کرنا
animal's hump=kohán|کوہان
full-grown=kohna|پورا جوان
tacked=kok|کچا سلا ہوا
not properly sewn=kok|ٹھیک سے نہ سلا ہوا
unbleached cotton cloth=kora|کورا سوتی کپڑا
the koran=korán|قرآن
to swear lightly or falsely on koran=korán kun-ińg|قرآن کی جھوٹی قسم کھانا
place of slaughter=koş-jahí|مذبح
beardless=kosa|بے ریش
endeavour=koşiş|کوشش
striving=koşiş|جدوجہد
to endeavour=koşiş kann-ińg|کوشش کرنا
endeavour=koşişt|کوشش
coat=koŧ|کوٹ
a needlework pattern=koŧro-cakkan|کشیدہ کاری کا ایک نمونہ
to lock=kulf kann-ińg|تالا لگانا
bay colour=kumaet|کمیت رنگ
edging round bottom of scabbard or stick=kúnál|نیام یا چھڑی کے نچلے سرے کی گوٹ
sesame=kuncit|تل
stock of a gun=kundáx|بندوق کا کندا
farm=kurda|فارم
mercury etc reduced to ashes=kuşta|کشتہ
cuckold=kustezan|دیوث
pole star=kutub|قطب تارا
north=kutub|شمال
strengthening=kuvvatí|طاقت بخش
invigorating=kuvvatí|فرحت بخش
tonic=kuvvatí|مقوی دوا,ٹانک
jug with a spout=kúza|ٹونٹی دار جگ
bragging=láf|شیخی
boast=láf|ڈینگ
braggart=láfí|شیخی خور
male donkey=láģ|نر گدھا
ascent and descent=lag-daŕ|نشیب و فراز
bridle=laģám|لگام
to kick=laģat xall-ińg|لات مارنا
darling=lál|لاڈلا
penis=lanđ|عضو تناسل
crop-tailed=lanđi|دم کٹا
lame=lańg|لنگڑا
embarrassed=lapaŕza|شرمندہ
nervous=lapaŕza|گھبرایا ہوا
trembling=larza|کپکپی
trepidation=larza|گھبراہٹ
unbroken colt=lavanđ|ان سدھا بچھیرا
cess=lavázima|محصول
envelope=lifáfa|لفافہ
minstrel=loŕí|میراثی
blacksmith=loŕí|لوہار
rascal=luc|بدمعاش
cheat=luc|دغاباز
rascally=luc|بدمعاشانہ
to uncover=lúc kann-ińg|بے پردہ کرنا
to bare=lúc kann-ińg|ننگا کرنا
rascality=luccí|بدمعاشی
cheating=luccí|دھوکے بازی
nosing about=lús|سونگھتے پھرنا
lucerne=lúsan|رجکہ
naked=lúşt|ننگا
to slip=lúşt hall-ińg|پھسلنا
the lut desert=lút|دشت لوت
desert=lút|صحرا
to bear fruit=maeva kann-ińg|پھل لانا
to yield fruit=maeva tin-ińg|پھل دینا
day's journey=maezil|ایک دن کی مسافت
arrogant=maģrúr|مغرور
broad-cloth=máģút|بانات
fine=mahín|باریک
dower settled on wife=mahr|بیوی کا مہر
to hold court=majlis kann-ińg|دربار لگانا
leech=makala|جونک
water-worm=makala|آبی کیڑا
fraud=makr|فریب
wooden roller for breaking clods=mála|ڈھیلے توڑنے والا لکڑی کا بیلن
to roll clods with the mala=mála kann-ińg|ڈھیلے توڑنے کے لیے بیلن پھیرنا
salve=malam|مرہم
reproached=malámat|ملامت زدہ
to reproach=malámat kann-ińg|ملامت کرنا
opulence=máldárí|خوشحالی
cattle and flock owning=máldárí|مال مویشی کی ملکیت
revenue=máli|مالیہ
revenue=máliá|محصول
wheaten bread with sugar and ghee=málista|گھی اور چینی والی گندم کی روٹی
to prohibit=maná kann-ińg|منع کرنا
charcoal stove=mańgála|کوئلے کی انگیٹھی
wild shrub used as fuel=mańgulí|ایندھن کی ایک جنگلی جھاڑی
dedicated=manniştí|وقف شدہ
rank=mansab|عہدہ
office-bearer=mansabdár|عہدیدار
to approve=manzúr kann-ińg|منظور کرنا
wild plant used as vegetable=mármútk|سبزی کے طور پر کھایا جانے والا جنگلی پودا
sour coagulated milk=más|کھٹا جما ہوا دودھ
curds=más|دہی
buttermilk=más|چھاچھ
pulse=máş|دال
spices=masála|مسالے
ammunition taken on tribal raid=masála|چھاپے میں ساتھ لیا گیا گولہ بارود
employed=maşģúl|ملازم
pulse-eater=máşŕeńk-xor|دال خور
drunk=mast|نشے میں دھت
lustful=mast|شہوت پرست
haughty=mast|متکبر
drunkenness=mastí|مستی
haughtiness=mastí|تکبر
revenue=másúl|لگان
to jest=masxara kann-ińg|مذاق کرنا
employed=maşxúl|برسر روزگار
mourning among the women=mátan|عورتوں کا ماتم
import=matbal|مفہوم
import=matlab|مطلب
dried grapes=mavíz|خشک انگور
raisins=mavíz|کشمش
bits of leather=máza|چمڑے کے ٹکڑے
religion=maźab|مذہب
gracious=merabán|مہربان
to be kind=merabání kann-ińg|مہربانی کرنا
goose=meşmurģ|قاز
eyelash=micác|پلک
labour=mihnat|محنت
camel's hair=milis|اونٹ کے بال
ancestral estate=milk|آبائی جائیداد
cultivable land=milk|قابل کاشت زمین
possession=milkíat|ملکیت
estate=milkíat|جاگیر
superintendent of water division=míráb|پانی کی تقسیم کا نگران,میر آب
prince's dwelling=mírí|شہزادے کی رہائش گاہ
khan's castle at kalat=mírí|قلات میں خان کا قلعہ
musk=misk|مشک
to extinguish=miskín kann-ińg|بجھانا
sugar=misrí|چینی
to travel a stage=mizil xall-ińg|ایک منزل طے کرنا
taste=mizza|ذائقہ
lamentation over the dead=moda|بین
dirge=moda|نوحہ
descent=mohşef|اترائی
to proceed downwards=mohşef kann-ińg|نیچے اترنا
wax=mom|موم
to make soft as wax=mom kann-ińg|موم کی طرح نرم کرنا
bead=mora|منکا
ant=moríńk|چیونٹی
myrtle=mort|آس کا پودا
needy=motáj|محتاج
in need of=motáj|ضرورت مند
sock=moza|جراب
foot with arched instep=moza-pád|اونچی محراب والا پاؤں
enteric fever=mubárakí|ٹائیفائیڈ
blow with fist=muc|گھونسا,مکا
fistful=muc|مٹھی بھر
wrist=muc|کلائی
joint=muc|جوڑ
to be put out of joint=muc kun-ińg|جوڑ اتر جانا
to confront=mukábila kann-ińg|سامنا کرنا
sectional leader=mukaddam|ٹولی کا سردار
law-suit=mukaddama|مقدمہ
fixed=mukarrar|مقرر
appointed=mukarrar|متعین
wasp=muńgí|بھڑ
writer=munşí|لکھنے والا
clerk=munşí|منشی
arbitrator=munsif|ثالث
arbitration=munsifí|ثالثی
to arbitrate=munsifí kann-ińg|ثالثی کرنا
one who is dead=murdaí|مرحوم
litharge=murdásińg|مردار سنگ
hoopoo=murģ-i-sulemán|ہدہد
disciple=muríd|مرید
follower=muríd|پیروکار
sleeping open-eyed=murú-váb|آنکھیں کھلی رکھ کر سونے والا
pearl=murvárí|موتی
dark bay )=muşkí|مشکی
head official of a kalat subdivision=mustaofí|قلات کی تحصیل کا اعلی افسر
empowered=muxtiár|بااختیار
vested with authority=muxtiár|مختار
worthless=nábúd|نکما
pulse=nabz|نبض
artery=nabz|شریان
trifle=nácí|ذرا سا
trifling thing=nácí|معمولی چیز
shepherd's pipe=nae|چرواہے کی بانسری
penis=nafs|عضو تناسل
lean=náģar|دبلا
hard cash=naģd|نقد رقم
to deny=nah kann-ińg|انکار کرنا
to refuse=nah kann-ińg|نامنظور کرنا
vain=nákár|بے فائدہ
worthless=nákis|ناکارہ
to copy=nakl kann-ińg|نقل کرنا
to relate=nakl kann-ińg|بیان کرنا
to tell stories=nakl xall-ińg|قصے سنانا
to spin yarns=nakl xall-ińg|گپیں ہانکنا
drawing=nakşa|خاکہ
model=nakşa|نمونہ
reed=nal|سرکنڈا
shepherd's pipe=nal|چرواہے کی بانسری
tube=nal|نلی
gun barrel=nal|بندوق کی نال
farrier=nálband|نعل بند
tibia=nalí|پنڈلی کی ہڈی
shin-bone=nalí|نلی کی ہڈی
powder-flask=nalo|بارود دان
powder-measure=nalo|بارود کا پیمانہ
unmanly=námard|بزدل
impotent=námard|نامرد
unmanliness=námardí|نامردانگی
cowardice=námardí|بزدلی
impotence=námardí|نامردی
moist=namb|نم
damp=namb|گیلا
first watering before ploughing=namb|جوتائی سے پہلے کی پہلی آبپاشی
moisture=nambí|نمی
rain-bringing south wind=nambí|بارش لانے والی جنوبی ہوا
first ploughing after watering=nambur|آبپاشی کے بعد پہلی جوتائی
karez tunnel=nambur|کاریز کی سرنگ
baker=nánváí|نانبائی
servant=naokar|نوکر
to take service=naokar sal-ińg|نوکری اختیار کرنا
unclean=nápák|ناپاک
polluted=nápák|آلودہ
to roar=nára xall-ińg|دھاڑنا
orange=nárańgí|سنگترہ
buck=narásk|نر ہرن
stag=narásk|بارہ سنگھا
sinful=náravá|گنہگار
unlawfulness=náraváí|ناجائز ہونا
sinfulness=náraváí|گنہگاری
orange=nárińj|نارنگی
cheese from boiled xarxurut drainings=narxurút|ایک قسم کا پنیر
sinister=nás|منحوس
unlucky person=nás|منحوس شخص
unsafe=násalámat|غیر محفوظ
to advise=nasíhat kann-ińg|نصیحت کرنا
to be in the habit of taking=naşşa kann-ińg|لینے کا عادی ہونا
ungrateful=náşukr|ناشکرا
ingratitude=náşukrí|ناشکری
to be ungrateful=náşukrí kann-ińg|ناشکری کرنا
mark=naşx|نشان
paint=naşx|رنگ روغن
to paint=naşx kann-ińg|رنگ کرنا
drawing=naşxa|خاکہ
model=naşxa|نمونہ
to draw=naşxa kann-ińg|تصویر بنانا
unmerciful=nátars|بے رحم
mouthful=navála|نوالہ
impious=náxudá|بے دین
ungodly=náxudá|خدا ناترس
thimble=náxunak|انگشتانہ
pulse=nazam|نبض
artery=nazam|شریان
spear=neza|نیزہ
lance=neza|برچھا
district in the kalat state=niábat|ریاست قلات کا ایک ضلع
deliverance=niját|نجات
to deliver=niját tin-ińg|نجات دلانا
to read the marriage service=niká xuán-ińg|نکاح پڑھانا
vain=nikár|بے سود
mark=nişána|نشان
target=nişána|نشانہ
to aim=nişána kann-ińg|نشانہ باندھنا
to shoot=nişána xall-ińg|گولی چلانا
to mark=nişání kann-ińg|نشان لگانا
mouthful=nivála|لقمہ
to weaken=nizor kann-ińg|کمزور کرنا
astrology=nujúm|علم نجوم
astrologer=nujúmí|نجومی
burial service=numáz-janáza|نماز جنازہ
pattern=numúna|نمونہ
incurring losses=nusxán-kaş|نقصان اٹھانے والا
mouthful=nuvála|نوالہ
pack animal=oláx|بار بردار جانور
beast of burden=oláx|بوجھ ڈھونے والا جانور
encampment=otáx|پڑاؤ
grazing-ground of game animals=pád|شکار کے جانوروں کی چراگاہ
produce=padáíş|پیداوار
yield=padáíş|حاصل
to yield=padáíş kann-ińg|پیداوار دینا
produce=paedavár|پیداوار
the prophet=paeģumbar|نبی
one side of the ribs=pahlúk|ایک طرف کی پسلیاں
breadth=pahnád|چوڑائی
weaving stretcher=pahnád-kaş|کرگھے پر کپڑا تاننے کی لکڑی
siding with=pahnádí|طرفداری
connivance=pahnádí|چشم پوشی
to connive=pahnádí kann-ińg|چشم پوشی کرنا
fourth of day or night=pahr|دن یا رات کا چوتھائی حصہ
three hours=pahr|تین گھنٹے
abstention=pahrez|پرہیز
stocking=páí-pec|لمبی جراب
youth's ceremonial visit to future mother-in-law=páí-vází|نوجوان کی ہونے والی ساس کے ہاں رسمی حاضری
chaste=pák-dámun|پاک دامن
revered=pák-dámun|قابل احترام
to shave the privities=pákí harf-ińg|زیر ناف بال مونڈنا
pack-saddle of ass or mule=pálám|گدھے یا خچر کا پالان
political officer=paleŧkal|سیاسی افسر
british official=paleŧkal|انگریز افسر
polluted=palít|آلودہ
wick=palita|بتی
match of a gun=palita|بندوق کا فلیتہ
wound lint=palita|زخم میں رکھنے کی بتی
of the nature of a match-lock=palítaí|توڑے دار بندوق جیسا
pretext=palmina|بہانہ
lying excuse=palmina|جھوٹا عذر
cotton=pamba|کپاس
tomorrow evening=paná bega|کل شام
tomorrow evening=paná begáí|کل شام کو
to protect=paná tin-ińg|حفاظت کرنا
cheese=paner|پنیر
cream-cheese=paner|ملائی پنیر
handle=pańja|دستہ
to learn better=pant hall-ińg|سدھرنا
watch=pára|پہرہ
sentry-go=pára|چوکیداری
to keep watch=pára tin-ińg|پہرہ دینا
to act as sentry=pára tin-ińg|سنتری کا کام کرنا
to parade=pareŧ kann-ińg|پریڈ کرنا
abstinence=párez|پرہیزگاری
measure of time=pás|وقت کا ایک پیمانہ
acceptable=pasand|قابل قبول
wool=paşm|اون
penitent=paşován|تائب,پشیمان
gnat=paşşa|مچھر
mosquito=paşşa|مچھر
hammer of a gun=páya|بندوق کا گھوڑا
anklet=pázeb|پازیب
ankle-bells=pázeb|گھنگرو
withered=paźmurda|مرجھایا ہوا
screw=pec|پیچ
gripes=pec|مروڑ
to twist=pec-ińg|مروڑنا
woman's plait=peca|عورت کی چوٹی
forth=peş|آگے
to happen to one=peş bann-ińg|پیش آنا
profession=peşa|پیشہ
craft=peşa|ہنر
white leprosy=pesk|برص,پھلبہری
leucoderma=pesk|برص
white leper=peskí|برص کا مریض
step-child=pezáda|سوتیلا بچہ
front-yard=peźdar|اگلا صحن
chopped straw=pʰug|کترا ہوا بھوسا
on foot=piáda|پیدل
pedestrian=piáda|راہگیر
footman=piáda|پیادہ
condition of being on foot=piádaí|پیدل ہونے کی حالت
fat=píg|چربی
grease=píg|چکنائی
elephant=píl|ہاتھی
steps=pilkín|سیڑھیاں
ladder=pilkín|سیڑھی
small steps=pilkú|چھوٹی سیڑھیاں
small ladder=pilkú|چھوٹی سیڑھی
pepper-sprinkler=pilpil-pok|مرچ چھڑکنے والا
cage=pińjira|پنجرہ
dwarf palm used for matting=píş|چٹائی والی بونی کھجور
sheltered sunny spot=pítáv|دھوپ والی محفوظ جگہ
steel=polát|فولاد
bullock's nose-string=postán|بیل کی نکیل
sheep-skin coat=postín|پوستین
weft-thread before passing through warp=pota|بانے کا دھاگا
rag-ball=pota|چیتھڑوں کی گیند
stallion's sheath=pota|گھوڑے کے عضو کا غلاف
fine needlework pattern=právez|باریک کڑھائی کا نمونہ
lace edging=právez|لیس کی گوٹ
slime=púdgil|لیس دار کیچڑ
chaff=pug|بھوسی
chopped straw=pug|کترا ہوا بھوسا
a throw in knuckle-bone game=puk|گوٹی کے کھیل کا داؤ
pilau=puláv|پلاؤ
meat with rice and relish=puláv|گوشت والے چاول
to cook into a pilau=puláv bis-ińg|پلاؤ پکانا
death subscriptions paid to family=purs|میت کے گھر کا چندہ
soft down=purz|نرم رواں
soft down of dwarf-palm=puŕz|بونی کھجور کا رواں
scrap=puŕz|ٹکڑا
scrap=puŕza|ٹکڑا
tatter=puŕza|چیتھڑا
to become rotten=púseńg-ing|سڑنا
to go bad=púseńg-ing|خراب ہونا
pedigree=puşt|شجرہ نسب
prop=puştiván|ٹیک
buttress=puştiván|پشتہ
rebeck=rabáb|رباب
spring crop=rabí|ربیع کی فصل
ambling=rádár|رہوار
ambler=rádár|رہوار گھوڑا
ledge of a hill=raf|پہاڑ کی کگر
pace=raftár|قدم
paces=raftár|قدم
vein=rag|رگ
highway-robber=rahzan|رہزن,ڈاکو
opinion=ráí|رائے
sharp=rájis|تیز
well-tempered=rájis|آب دار
writing=rakam|تحریر
sale-deed=rakam|بیع نامہ
fortune-telling=raml|فال گیری
to tell fortunes=raml xall-ińg|فال نکالنا
fortune-teller=rammál|فال گیر
to dye=rańg tin-ińg|رنگنا
to report=rapoŧ kann-ińg|اطلاع دینا
cavalry=rasála|گھڑ سوار فوج
right=ravá|روا,درست
lawful=ravá|جائز
worth while=ravá|مفید
custom=raváj|رواج
to saddle camels=raxt kann-ińg|اونٹوں پر کاٹھی ڈالنا
subjects=rayat|رعایا
subject=rayat|رعیت
secret=ráz|راز
mystery=ráz|بھید
confidant=rázdár|رازدار
moving sand=reg-raván|ریگ رواں
quicksand=reg-raván|دلدلی ریت
babbling=reģán-rav|بکواسی
sand stretch=rek|ریتلا میدان
sand-hill=rek|ریت کا ٹیلا
sandy=rekí|ریتلا
sand desert=rekistán|ریگستان
the registan=rekistán|ریگستان
railway=rel|ریلوے
train=rel|ریل گاڑی
to gall=reş kann-ińg|رگڑ سے زخمی کرنا
fibre=reşa|ریشہ
roots=reşa|جڑیں
rope of goats' hair=rez|بکری کے بالوں کی رسی
wild plant suaeda monoica=riģit|چارے کا جنگلی پودا
louse-nit=rişk|لیکھ
customary=riváji|رواجی
to have diarrhoea=ríx-ińg|دست آنا
stirrup=rixeb|رکاب
coward=ríxí|بزدل
acute diarrhoea of sheep and goats=ríxok|بھیڑ بکریوں کے شدید دست
cumin=ríza|زیرہ
good fortune=rizk|خوش قسمتی
fast of ramzan=roca|رمضان کا روزہ
fasting=roca|روزہ داری
not keeping the fast=roca-xuár|بے روزہ
madder=rodańg|مجیٹھ
open karez channel=roína|کاریز کی کھلی نالی
flood of light=roşx|روشنی کا سیلاب
daily allowance=roz|روزینہ
subsistence=roz|گزر بسر
daily labour=rozgár|روزانہ کی مزدوری
eclipse of the sun=rozgír|سورج گرہن
favourite=rúdár|چہیتا,چہیتی
to roam=rull-ińg|گھومنا پھرنا
on heat=rúmí|مستی پر آیا ہوا
ancient ruined underground vaults=rúmí|قدیم کھنڈر تہ خانے
bribery=ruşvat|رشوت ستانی
to take bribes=ruşvat kun-ińg|رشوت لینا
merry vigil after the seventh month's new moon=şab-zinda|ساتویں چاند کا رت جگا
best man at boy's circumcision=şábálav|ختنے کا شہ بالا
steadfast=sábit|ثابت قدم
established=sábit|قائم
proved=sábit|ثابت شدہ
unbroken=sábit|سالم
aloe=sabr|گھیکوار
patient=sabrí|صابر
demanding patience=sabrí|صبر طلب
deferred=sabrí|ملتوی
proof=sabút|ثبوت
to prove=sabút kaşş-ińg|ثابت کرنا
cleared=sád|بری
glad=şád|خوش
mother-of-pearl=sadaf|سیپ
accursed=sadaxaí|ملعون
end of a turban=şadda|پگڑی کا شملہ
century=sadí|صدی
gladness=şádí|خوشی
nuptial rejoicing=şádí|شادی کی خوشی
rejoicing=şádmáni|جشن
joyful drumming at weddings=şádmáni|شادیانے
quartan fever=sae-tákí|چوتھیا بخار
sayyad=saead|سید
holy man=saead|بزرگ,ولی
one third=saeak|ایک تہائی
game-animal=saed|شکار کا جانور
to compose a song=şaer pán-ińg|گیت بنانا
devilment=şaetání|شیطانی
nightmare=şaetání|ڈراؤنا خواب
nocturnally polluted=şaetání|احتلام زدہ
adult=şaetání|بالغ
remedy=şafá|علاج
cure=şafá|شفا
peach=şaftálú|آڑو
taunt=şaģám|طعنہ
evidence=şahádat|گواہی
to give evidence=şahádat tin-ińg|گواہی دینا
testify=şahádat tin-ińg|شہادت دینا
early dawn=sahár|پو پھٹنے کا وقت
honey=şahd|شہد
to acquaint=sahí kann-ińg|واقف کرانا
to inform=sahí kann-ińg|خبر دینا
to give evidence=şáhidí tin-ińg|گواہی دینا
testify=şáhidí tin-ińg|شہادت دینا
early dawn=sahúr|پو پھٹنے کا وقت
poet=şáír|شاعر
bard=şáír|بھاٹ
minstrel=şáír|گویا
doubt=şak|شک
suspicion=şak|شبہ
to doubt=şak kann-ińg|شک کرنا
suspect=şak kann-ińg|شبہ کرنا
feel abashed=şak kann-ińg|جھینپنا
magpie's call=şak-şak|عقعق کی آواز
sugar=şakal|چینی,شکر
tamarisk gum=şakar-gaz|جھاؤ کا گوند
sugar=şakkal|چینی,شکر
bashful=şakkoŕí|شرمیلا
abashed=şakkoŕí|شرمندہ
felt cloak=şál|نمدے کا چوغہ
quetta=şál|کوئٹہ
torrential downpour=şala|موسلا دھار بارش
turnip=şalģam|شلجم
unhusked rice=şálí|دھان
quetta=şálkoŧ|کوئٹہ
crippled=şall|اپاہج
maimed=şall|لولا لنگڑا
little cloak=şálukí|چھوٹا چوغہ
drawers=şalvár|پاجامہ
trouser-string=şalvár-band|ازار بند
proclamation=salvát|منادی,اعلان
public gift to son at circumcision=salvátí|ختنے پر بیٹے کو تحفہ
space between two things=şam|درمیانی فاصلہ
flare=şam|بھڑک
blaze=şam|شعلہ
north=şamál|شمال
dun-coloured=samand|سمند
favourite dish of pottage=samanú|دلیے کا پسندیدہ کھانا
torch=şambaláx|مشعل
united=şámil|متحد
included=şámil|شامل
gripes=sańg|مروڑ
stone breastwork=sańgar|پتھر کا مورچہ
entrenchment=sańgar|مورچہ بندی
dignified=şání|باوقار
grand=şání|شاندار
lavish=şání|شاہانہ
generous=şání|فیاض
sentry=santrí|سنتری
energetic=şaokín|مستعد
eager person=şaokín|پرجوش شخص
dew=şaonamb|اوس,شبنم
bat=şaopirrik|چمگادڑ
night attack=şaoxún|شب خون
to make a night attack=şaoxún dann-ińg|شب خون مارنا
greenish=saoz|سبزی مائل
dark in appearance=saozárańg|سیاہی مائل
autumn harvest of green cereals=saozbar|سبز اناج کی خریف فصل
first shaving of the head=sar-kúŧí|پہلی بار سر منڈانا
man's height=sar-mard|قد آدم
ceremonial washing of the head=sar-şodí|سر دھونے کی رسم
headstrong=sar-zor|سرکش
pulling=sar-zor|منہ زور
relief of nature=sárá|رفع حاجت
sheep's head and trotters=sara-o-páca|سری پائے
wine=şaráb|شراب
to treat with honour=şaraf kann-ińg|عزت دینا
camel-driver=sáraván|ساربان
choked up=sarband|بند,اٹا ہوا
acting chief during a minority=sarbará|قائم مقام سردار
guardian=sarbará|سرپرست
syrup=şarbat|شیرہ
sherbet=şarbat|شربت
to mix in a liquid=şard-ińg|گھولنا
to mix in a liquid=şarđ-ińg|گھولنا
chiefship=sardárí|سرداری
gruel=şarđí|پتلا دلیا
mess=şarđí|لپسی
passing gifts round the head at ceremonies=sargaşt|وار پھیر
catarrh in horses=sargír|گھوڑوں کا زکام
distribution of sweets=sargorí|مٹھائی کی تقسیم
crested plume on camel or horse=sarí|کلغی
noble=şaríf|شریف
eminent=şaríf|ممتاز
partner=şarík|شریک
co-sharer=şarík|حصہ دار
partnership=şaríkí|شراکت
held in partnership=şaríkí|مشترکہ
to confiscate=sarkárí kann-ińg|ضبط کرنا
superscription=sarnáma|سرنامہ
delirium=sarsám|ہذیان
descent=sarşefa|اترائی
to gamble=şart xall-ińg|جوا کھیلنا
camelman=sárván|شتربان
girl's game played with six stones=şaşuk|چھ کنکریوں کا کھیل
individual=şasx|فرد
cleft=şatárk|دراڑ,شگاف
plough shaft=şatińk|ہل کا ہرس
plough shaft=şatíńk|ہل کا ہرس
house beam=şátír|شہتیر
bigger kind of mulberry=şátút|بڑا شہتوت
twenty-four hours' flow of water=şavána|چوبیس گھنٹے کا پانی
night-blind=şavkor|شب کور
branch of family or tribe=şáx|خاندان کی شاخ
liberal=saxí|فیاض
generous=saxí|سخی
individual=şaxs|فرد
machination=sáziş|سازش
intrigue=sáziş|جوڑ توڑ
to intrigue=sáziş kann-ińg|سازش کرنا
levelling land for irrigation=sázú|آبپاشی کے لیے ہمواری
steadfast=sebit|ثابت قدم
tree used for fuel and walking-sticks=secob|ایندھن اور چھڑی والا درخت
a weight of about two pounds=ser|تقریبا دو پاؤنڈ وزن
satiety=serí|سیری
repletion=serí|شکم سیری
plenty=serí|فراوانی
crocodile=sesar|مگرمچھ
small hill-partridge=sesú|سیسی
declivity=şeva|ڈھلان,اترائی
sloping=şeva|ڈھلوان
devil-dancer=şex|آسیب زدہ رقاص
a convert from hinduism=şex|نو مسلم
thirty=sí|تیس
household measure used by women=sí-ser|عورتوں کا گھریلو پیمانہ
adultery=siá-kárí|زنا
dark bay=siá-kumet|گہرا کمیت
black snake=siá-már|کالا سانپ
dark loam soil=siá-zamín|کالی دومٹ مٹی
with black points=siá-zánú|سیاہ اعضا والا
rent=şifárk|شگاف
to praise=sifat kann-ińg|تعریف کرنا
magic=sihr|جادو
to hunt=şikár kann-ińg|شکار کرنا
go shooting=şikár kann-ińg|شکار پر جانا
to complain against=şikáyat kann-ińg|شکایت کرنا
accuse=şikáyat kann-ińg|الزام لگانا
defeat=şikist|شکست
rout=şikist|ہزیمت
to be defeated=şikist kun-ińg|شکست کھانا
to defeat=şikist tin-ińg|شکست دینا
figure=şikl|شبیہ
form=şikl|شکل
sharp=şil|نوکیلا
hair ornament=sím-kaş|بالوں کا زیور
quicksilver=símáb|پارہ
mercury=símáb|پارہ,سیماب
griffin=símurģ|سیمرغ
anvil=sindán|سندان,اہرن
trebizond date=sińjid|سنجد
bohemian olive=sińjid|سنجد
trebizond date=sińjit|سنجد
bohemian olive=sińjit|سنجد
porcupine=síńkur|سیہی
bankrupt=sipáhí|دیوالیہ
beggared=sipáhí|کنگال
military service=sipáhígírí|فوجی ملازمت
thin stick=şípáńk|پتلی چھڑی
switch=şípáńk|قمچی
lean=şipárk|دبلا
whistling noise=şípol|سیٹی کی آواز
whistling=şípol|سیٹی
entrusted=sipurd|سپرد کیا ہوا
child of such and such a woman=şír-mic|فلاں عورت کا بچہ
mother's milk-rights at daughter's marriage=şír-paelí|ماں کا حق شیر
to make a slip=şír-xám kun-ińg|چوک جانا
inn=sirá|سرائے
sarai=sirá|سرائے
juice=şíra|رس
juicy=şíraí|رسیلا
catarrh in horses=sirgír|گھوڑوں کا زکام
vinegar=sirka|سرکہ
stringed instrument played with a bow=siroz|سارنگی
to play on the siroz=siroz xall-ińg|سروز بجانا
secret=sirr|راز
mystery=sirr|بھید
evil spirit=şirr|بدروح
seized by evil spirits=şirrí|آسیب زدہ
to punish=sizá tin-ińg|سزا دینا
to swear=soģund kun-ińg|قسم کھانا
file=sohán|ریتی
to file=sohán kann-ińg|ریتنا
victory=sohb|فتح
measles=sohruk|خسرہ
british soldier=sojar|گورا سپاہی
breaking up ground for cultivation=şom|کاشت کے لیے زمین توڑنا
to break up ground for cultivation=şom kann-ińg|کاشت کے لیے زمین توڑنا
breaking up ground for cultivation=şom-proş|زمین کی پہلی جتائی
breaking up ground for cultivation=şom-puroş|نو توڑ
brackish=sor|کھارا
tumult=şor|ہنگامہ
saline deposit=sora|نمکین تہہ
saltpetre=sora|قلمی شورہ
nitrous earth=sora|شورے والی مٹی
saltpetre=şora|قلمی شورہ
nitrous earth=şora|شورے والی مٹی
saline=şorabast|شور زدہ
gonorrhoea=sozák|سوزاک
sexual debility=sozák|جنسی کمزوری
pastoral=şuání|چوپانی
rustic=şuání|دیہاتی
uncouth=şuání|اجڈ
doubt=şuba|شک
native officer=subedár|دیسی افسر
rank of subedar=subedárí|صوبیدار کا عہدہ
mourning apparel=súg|ماتمی لباس
appertaining to mourning=súgí|ماتمی
truce=sulah|عارضی صلح
to make peace=sulah kann-ińg|صلح کرنا
north=şumál|شمال
pleurisy=sumba|ذات الجنب
buffooning=sumbul|مسخرہ پن
buffoon=sumbul|مسخرہ
buffoonery=sumbulí|مسخرہ پن
circumcision=sunnat|ختنہ
to circumcise=sunnat kann-ińg|ختنہ کرنا
tracker=suráģí|کھوجی
lead=surb|سیسہ
lead=surf|سیسہ
handmaid=suriat|کنیز,لونڈی
concubine=suriat|داشتہ
antimony=surma|سرمہ
to paint with antimony=surma kann-ińg|سرمہ لگانا
antimony box=surmadán|سرمہ دانی
to pipe=surná xall-ińg|بانسری بجانا
kind of snake=surx-már|سانپ کی ایک قسم
measles=surxako|خسرہ
red rust in wheat=surxí|گندم کی سرخ کنگی
measles=surxuk|خسرہ
while=tá|جب کہ
so long as=tá|جب تک
twelve-hour flow of water=tá|بارہ گھنٹے کی آبی باری
temperament=tabíat|مزاج
disposition=tabíat|طبیعت
device=tadvír|تدبیر
axe=tafar|کلہاڑی
battleaxe=tafarzín|تبر,جنگی کلہاڑی
variety of tamarisk=táģaz|جھاؤ کی ایک قسم
edging round mouth of scabbard=tah-nál|میان کے منہ کی گوٹ
tahsil=tahsíl|تحصیل
revenue jurisdiction of a tahsildar=tahsíl|تحصیلدار کا حلقہ
tahsildar=tahsíldár|تحصیلدار
contrivance=tajvíz|جگاڑ
shelf=ták|طاقچہ
niche=ták|طاق
uneven number=ták|طاق عدد
game of odd-and-even=ták-juft|جفت طاق کا کھیل
to play at odd-and-even=ták-juft kann-ińg|جفت طاق کھیلنا
government advance for agricultural improvements=takáví|تقاوی
recital of the magnification of god=takbír|تکبیر
dispute=takrár|جھگڑا
altercation=takrár|تکرار
pay=talab|تنخواہ
tank=taláf|تالاب
divorce=talák|طلاق
to divorce=talák tin-ińg|طلاق دینا
to search for=taláş kann-ińg|تلاش کرنا
religious scholar=tálib|عالم دین
instruction=tálím|تعلیم,ہدایت
step of a stair=talla|سیڑھی کا پائیدان
raised platform=talla|چبوترہ
plant celanzia pieris=talxa|چارے کا ایک پودا
ambush=tam|گھات
lair=tam|کمین گاہ
to complete=tamám kann-ińg|مکمل کرنا
place where corpse is washed=tan-şod|غسل میت کی جگہ
washing of the corpse=tan-şodí|غسل میت
tent-rope=tanáb|خیمے کی رسی
thin=tanak|پتلا
oven=tandúr|تنور
girth=tańg|تنگ
warp-threads=tanista|تانے کے دھاگے
to tighten=tańk kann-ińg|کسنا
constrain=tańk kann-ińg|مجبور کرنا
partisan=tarafdár|طرف دار
partiality=tarafdárí|طرف داری
balance=tarázú|توازن
scales=tarázú|ترازو
opium=tariák|افیون
abandonment=tark|دست برداری
quitting=tark|کنارہ کشی
to desist from=tark kann-ińg|باز آنا
to have compassion=tars kann-ińg|ترس کھانا
metal cup=tás|دھات کا پیالہ
reassurance=tasallí|تسلی
to be comforted=tasallí kann-ińg|تسلی پانا
rosary=tasbí|تسبیح
adze=taşş|تیشہ
axe=taşş|کلہاڑی
picture=tasvír|تصویر
plague=táún|طاعون
amulet=távít|تعویذ
amulet=távíz|تعویذ
bed or cushion at circumcision=taxa|ختنے کا بستر یا گدی
greyhound=tází|تازی کتا
well-bred dog or horse=tází|اعلی نسل کا کتا یا گھوڑا
swift animal=tází|تیز رفتار جانور
adze=teşa|تیشہ
axe=teşa|کلہاڑی
iron pan for baking bread=tín|توا
to cast lots=tír biŧ-ińg|قرعہ ڈالنا
loophole=tír-kaş|روزن
quiver=tírdán|ترکش
bullet pouch=tírdán|گولیوں کی تھیلی
broken piece of bread=tírít|روٹی کا ٹکڑا
sop=tírít|بھیگی ہوئی روٹی
breaking wind=tíz|گوز,پاد
flatulence=tíz|ریاح
to break wind=tíz xall-ińg|پاد مارنا
to boast=tíz xall-ińg|شیخی بگھارنا
to break wind=tíz-ińg|پادنا
braggart=tízí|شیخی خورا
penitent=tobagár|تائب
cannon=top|توپ
marksman=topcí|نشانہ باز
variety of wheat=trimáhí|گندم کی ایک قسم
broken bread=trít|روٹی کے ٹکڑے
sop in milk or soup=trít|دودھ یا شوربے میں بھیگی روٹی
trumpet=trum|نرسنگا
bugle=trum|بگل
to trumpet=trum xall-ińg|بگل بجانا
trumpeter=trumcí|نرسنگا بجانے والا
bugler=trumcí|بگلچی
calumny=tuhmat|تہمت
garlic=túm|لہسن
nosebag=túra|توبڑا
radish=turb|مولی
sepulchre=turbat|مقبرہ
end of a turban hanging loose=turra|پگڑی کا شملہ
to flatulate=tuss xall-ińg|ریاح خارج کرنا
coward=tussí|بزدل
bush spiraea brahuica=tusso|خون صاف کرنے والی جھاڑی
mulberry=tút|شہتوت
issue=tuxm|اولاد
bastard=tuxm-i-harám|حرامی
tunnel=ŧanđel|سرنگ
tunnel=ŧannal|سرنگ
crop-watcher=ŧappodár|فصل کا رکھوالا
ticket=ŧikis|ٹکٹ
to buy a ticket=ŧikis|ٹکٹ خریدنا
hoping=umaedvár|پرامید
expecting=umaedvár|منتظر
hoping=umedvár|پرامید
expectant=umedvár|امیدوار
expecting a child=umedvár|امید سے,حاملہ
continually=umraŧ|مسلسل
for ever=umraŧ|ہمیشہ کے لیے
camp=urd|پڑاؤ
to encamp=urd kann-ińg|پڑاؤ ڈالنا
condolence on a death=uŕz-xuáhí|تعزیت
skilful artist=ustákár|ماہر فنکار
limb=uzva|عضو
back=vá|واپس
hullo=vah vá|ارے
be afraid=vahm kann-ińg|ڈرنا
eagle=vakáb|عقاب
common name for a dog=vakáb|کتے کا ایک عام نام
fie=váo|تف
woe betide=váo|تجھ پر افسوس
means=vasíla|ذریعہ
resource=vasíla|وسیلہ
waistcoat=váskaŧ|واسکٹ
panjgur date juice from bags of fresh dates=vatámad|پنجگور کی تازہ کھجوروں کا شیرہ
english made=viláyatí|ولایتی
acquisition=vusúl|حصول
collection=vusúl|ذخیرہ
caution=xabardárí|احتیاط
dried meat=xadít|خشک گوشت
biltong=xadít|سکھایا ہوا گوشت
to anger=xafa kann-ińg|غصہ دلانا
farmer's measure=xafo|مٹھی بھر ناپ
horse's bit=xáíza|گھوڑے کا دہانہ
defect=xalal|نقص
breach=xalal|رخنہ
deliverance=xalásí|خلاصی
conclusion=xalásí|خاتمہ
robe of honour=xalat|خلعت
vacant=xálí|خالی
void=xálí|خالی
simply=xálí|محض
spiritual successor=xalífa|خلیفہ
shrine keeper=xalífa|مزار کا مجاور
creator=xálik|خالق
coarse needlework pattern=xám-kár|موٹی کشیدہ کاری کا نمونہ
double tooth=xámilak|دوہرا دانت
leaven=xamír|خمیر
leavened=xamír|خمیری
risk=xaof|خطرہ
terrible=xaofnák|خوفناک
buying=xaríd|خریداری
bought=xaríd|خریدا ہوا
to buy=xaríd kann-ińg|خریدنا
itching=xárişt|کھجلی
itch=xárişt|خارش
to itch=xárişt kun-ińg|کھجلی ہونا
donkeyman=xarkár|گدھے والا
heap of grain on threshing-floor=xarman|کھلیان میں اناج کا ڈھیر
threshing-floor=xarman-jaí|کھلیان
variety of mulberry=xartút|کالا کھٹا شہتوت
ass-load=xarvár|گدھے کا بوجھ
dry measure=xarvár|خشک اجناس کا پیمانہ
curry-combing=xarxarra|کھریرا
to curry-comb=xarxarra kann-ińg|کھریرا کرنا
cheese from boiled shilanch drainings=xarxurút|شلانچ کے پانی کا پنیر
to ruminate=xasál-ińg|جگالی کرنا
wheat or barley cut green=xasíl|ہری کٹی گندم یا جو
brother-in-law=xáspar|بہنوئی,سالا
gelt=xassí|خصی
emasculated=xassí|آختہ
unnerved=xassí|بے ہمت
apricot stone=xasta|خوبانی کی گٹھلی
conscience=xátir|ضمیر
recitation of the koran=xatma|تلاوت قرآن
danger=xatra|خطرہ
risk=xatra|جوکھم
to lay eggs=xáya biŧ-ińg|انڈے دینا
to perspire=xed kann-ińg|پسینہ آنا
to build castles in the air=xiál xall-ińg|خیالی پلاؤ پکانا
blade of corn=xíd|اناج کا پتا
opposing=xiláf|مخالف
contrary=xiláf|برعکس
robe of honour=xilat|خلعت
to move in a sitting position=xinz-ińg|بیٹھے بیٹھے کھسکنا
nostril=xirik|نتھنا
brick=xişt|اینٹ
to make bricks=xişt xall-ińg|اینٹیں بنانا
males within marriageable affinity=xizm|نامحرم مرد
a kin term=xizm|رشتے کا ایک نام
to serve=xizmat kann-ińg|خدمت کرنا
to move in a sitting position=xízz-ińg|بیٹھے بیٹھے کھسکنا
delivered=xlás|رہا
concluded=xlás|ختم
eunuch=xoja|خواجہ سرا
womb=xol|بچہ دانی
eater=xor|کھانے والا
consumer=xor|خور
hill-country=xorasán|پہاڑی علاقہ
uplands=xorasán|بالائی علاقہ
gleaning=xoşa-cíní|خوشہ چینی
reaping=xoşa-cíní|کٹائی
water-skin=xuá|مشک
to move in a sitting position=xunz-ińg|بیٹھے بیٹھے کھسکنا
wrist=xúrtband|کلائی
ankle=xúrtband|ٹخنہ
coagulated milk=xurút|جما ہوا دودھ
cream cheese=xurút|ملائی والا پنیر
flattery=xuşámad|خوشامد
to flatter=xuşámad kann-ińg|خوشامد کرنا
customary health enquiries=xuşámadí|مزاج پرسی
shin-bone=xuşk-hađ|پنڈلی کی ہڈی
rain crop land=xuşkáva|بارانی زمین
dryness=xuşkí|خشکی
absence of rain=xuşkí|خشک سالی
to move in a sitting position=xuzz-ińg|بیٹھے بیٹھے کھسکنا
rebellious=yáģí|باغی
hostile=yáģí|معاند
rebel=yáģí|باغی
outlaw=yáģí|اشتہاری مجرم
household dry measure=yakman|اناج کا گھریلو پیمانہ
one-branched=yakŧálí|ایک شاخ والا
to be damaged by frost=yax dann-ińg|پالے سے خراب ہونا
certainty=yaxín|یقین
certain=yaxín|یقینی
sure=yaxín|پکا
black earth dye=záģ|سیاہ مٹی کا رنگ
woman's lament=zahírako|عورت کا بین
dirge=zahírako|نوحہ
to sing laments=zahírako xall-ińg|بین کرنا
bag covering teats of sheep and goats=źála|بھیڑ بکری کے تھنوں کی تھیلی
landholder=zamídár|زمیندار
bail=zámin|ضمانت
surety=zámin|ضامن
to chain up=zamzír kann-ińg|زنجیر سے باندھنا
to rust=zańg kann-ińg|زنگ لگنا
lambing=zańk|بھیڑوں کا بچے دینا
lambing season=zańk|بچے دینے کا موسم
bought=zar-xaríd|زر خرید
turmeric=zarcoba|ہلدی
apricot=zardalú|خوبانی
goldsmith=zargar|سنار
gall-bladder=zárk|پتا
scattering of coins over a notable's bier=zarşán|جنازے پر سکوں کی بکھیر
tortoise-egg=zartol|کچھوے کا انڈا
to saddle=zen kann-ińg|زین کسنا
pommel of a saddle=zen-koda|زین کا ہرنا
jewelry=zevar|زیور
shirt-collar=zí|قمیض کا کالر
shrine=ziárat|مزار
to visit a shrine=ziárat kann-ińg|زیارت کرنا
rough=zibr|کھردرا
not smooth=zibr|ناہموار
rough=zift|کھردرا
not smooth=zift|ناہموار
sheep or goat-skin bag for ghee=zik|گھی کا مشکیزہ
to mention=zikr kann-ińg|ذکر کرنا
to recite god's names=zikr kann-ińg|اللہ کا ذکر کرنا
tyranny=zilum|ظلم
landholder=zimídár|زمیندار
husbandman=zimídár|کاشتکار
landholding=zimídárí|زمینداری
husbandry=zimídárí|کاشتکاری
earthquake=zimíjumb|زلزلہ
responsibility=zimma|ذمہ داری
duty=zimma|فرض
to take the responsibility=zimma harf-ińg|ذمہ لینا
adultery=ziná|زنا
to commit adultery=ziná kann-ińg|زنا کرنا
adulterer=zinákár|زانی
curling lock=zulf|گھنگریالی لٹ
curl=zulf|لٹ
side-locks of married women=zulf|بیاہی عورتوں کی زلفیں
door-catch=zulfí|دروازے کی چٹخنی
to be tyrannical=zulm kann-ińg|ظلم کرنا
the holy well at mecca=zumzum|آب زمزم
`;

export type UrduMeaning = { sense: string; headword?: string; urdu: string[]; later?: boolean };

export function parseUrduMeanings(source: string = urduMeanings): UrduMeaning[] {
  const lines = source.trim().split("\n");
  const mark = lines.indexOf("#later");
  return lines
    .flatMap((line, at) => {
      if (at === mark) return [];
      const [english, urdu] = line.split("|");
      const [sense, headword] = english.split("=");
      return [{ sense, headword, urdu: urdu.split(",").map((word) => word.trim()), ...(mark !== -1 && at > mark ? { later: true } : {}) }];
    });
}

/** An Urdu meaning the owner, a Brahui speaker, has checked for one Brahui word. */
export type CheckedUrdu = { id: string; headword: string; urdu: string[] };

/*
  The studio keeps these in brahui-studio/data/decisions.json beside the word
  verdicts, under "u:" and the word's id. They belong to a Brahui word, not to an
  English meaning, so they are more exact than the list above and replace it.
*/
export function readCheckedUrdu(decisions: Record<string, { v?: string; b?: string; u?: string }>): CheckedUrdu[] {
  return Object.entries(decisions).flatMap(([key, { v, b, u }]) => {
    // Asked for the Urdu of asi, the owner wrote Brahui: اسٹ, asiŧ, "one" on its own.
    if (key === "u:w-asi" && u === "اسٹ") return [];
    if (!key.startsWith("u:") || (v !== "correct" && v !== "change") || !b) return [];
    const urdu = [...new Set((u ?? "").split(/[،,؛;]/).map((word) => word.trim()).filter((word) => /[\u0600-\u06ff]/.test(word)))];
    // kunińg is drinking as well, in the texts and by the owner's own forms.
    if (key === "u:w-kun-ing" && !urdu.includes("پینا")) urdu.push("پینا");
    return urdu.length ? [{ id: key.slice(2), headword: b, urdu }] : [];
  });
}
