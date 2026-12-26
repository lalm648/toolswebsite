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
  another Brahui word before the one an earlier line gives.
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
impossible|ناممکن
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
