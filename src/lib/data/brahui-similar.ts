/*
  Everyday English words the dictionary has under another English name: it says "story"
  where people type "tale", and "to answer" where they type "respond".

  English to English only. Nothing here is a Brahui word, and nothing here is a new
  meaning for one: the translator looks up the second word and says that it did. A word the
  dictionary has itself is never sent elsewhere. Where the two are not close enough to stand
  for each other, the word is left out and stays a gap.
*/
/** Written the other way round, dictionary word first: "story: tale, legend". */
const pairs = (text: string) => Object.fromEntries(text.split(/[;\n]/).map((item) => item.trim()).filter(Boolean).flatMap((item) => {
  const at = item.indexOf(":");
  return item.slice(at + 1).split(",").map((word) => [word.trim(), item.slice(0, at)] as const);
}));

/** Things, describing words and the rest. */
export const similarWords: Record<string, string> = pairs(`
alive: living; all: everything; always: constantly, continually, normally, usually; anger: rage; animal: animals, creature; anyone: anybody, whoever
area: region, zone; army: military, troops; ash: ashes; ashamed: embarrassed, shy; baby: newborn; back: backwards, rear
bad: awful, evil, horrible, nasty, terrible; bag: sack; bare: nude; barely: hardly; battle: war, warfare
beautiful: attractive, handsome, lovely, pretty; before: ago, earlier, formerly, previously; benefit: advantage, profit; bicycle: bike
big: enormous, huge, large, vast; book: novel, story-book; border: frontier; boss: manager; box: case, suitcase; branch: twig
bread: loaf; bridegroom: groom; broad: wide; bull: ox; bush: bushes; business: occupation, profession; busy: occupied; cap: hat; car: automobile
cattle herd: cattle, livestock; certainly: definitely; child: kid; children: kids; class: classroom; clean: neat, pure, tidy
clear: clearly; clothes: clothing, dress, garments; cock: rooster, roosters; cold: freezing, icy; common: ordinary; companion: ally, comrade, partner
compassion: mercy, sympathy; congratulated: congratulations; couple: pair; courage: bravery; courtyard: yard; cowardly: coward; crowd: mob
cruel: wicked; customer: buyer; dark: dim; day: daytime, weekday; dear: beloved, darling, precious
difficult: challenging, complex, complicated, tricky; dirty: filthy, messy; doctor: physician; door: doorway; easy: easily
enemy: foe; especially: particularly; evening: dusk, nightfall, twilight; every: each; every day: daily, everyday; every-place: everywhere
every-time: each time, every time, everytime; exactly: precisely; excellent: perfect; exhausted: tired, weary; expensive: costly, valuable
faith: belief, religion; famous: popular, renowned, well known, well-known; far: afar, distant, far away, remote; farmer: peasant
father: dad, daddy, papa; favorite: favourite; fed up: bored; field: farm, farmland; fight: combat; finally: at last, lastly; fire: blaze
firewood: wood; food: dinner, dish, lunch, supper; foolish: fool, stupid; forest: woods; fort: castle, fortress; forward: forwards; friend: pal
garden: park; gate: gateway; gently: softly; giant: demon; goal: aim, target; good: nice; goodbye: bye; goods: belongings, items, stuff
grandchild: granddaughter, grandson; grandfather: grandparents; grass: weed; great: grand; ground: floor, surface; guest: visitor; guilty: criminal
gun: rifle; guy: fellow; happy: delighted, glad, joyful; heavy rain: downpour; hen: chicken, chickens, hens; home country: homeland, motherland
honor: dignity, honour, respect; house: apartment, residence; however: nevertheless; hungry: starving; hut: cabin, cottage; idea: concept
immediately: instantly, right away; insect: insects; inside: indoors; jail: prison; killer: murderer; kind: sort; kindness: kindly
king: emperor, monarch; knife: blade; labor: labour; lamp: lantern, torch; letter: mail; log: plank, timber; long: lengthy
lorry: truck; luggage: baggage; mad: insane; maize: corn; manner: behavior, behaviour; many: countless, lot, lots, numerous, plenty
many times: frequently, often; market: bazaar; medicine: drug, drugs; merchant: dealer, seller, trader; middle: center, centre
mistake: blunder, error, mistakes; mobile handset: cellphone, mobile, phone, telephone; moment: instant; moreover: besides, furthermore
mother: mom, mum, mummy; motorcycle: motorbike; mountain: hill, hills; mud: clay; near: close by, nearby; necessary: essential; neighbor: neighbour
new: modern, recent; no: nope; nobody: no one, none; noise: noisy; normal: regular, usual; now: currently, presently; obligation: duty
occasion: chance, opportunity; okay: ok; old: ancient, antique, elderly; only: merely, simply; other: another, else; other place: elsewhere
outside: outdoors; pain: ache; paper: page; parcel: package, packet; part: portion; people: folk, folks; perhaps: likely, probably
perplexed: confused, puzzled; pigeon: dove; place: location; plain: plains; plan: scheme; plant: plants; poem: verse; police: cop, policeman
poor: needy; problem: issue; quarrel: dispute; quick: speedy, swift; quickly: hurriedly, rapidly, swiftly; quiet: silent; rain: rainfall
ready: prepared; really: truly; reason: motive; recently: lately; reception hall: hall; result: effect, outcome; rich: wealthy
river bank: coast, shore; road: highway; roof: ceiling; rope: cord; sad: gloomy, upset; same: identical; sandal: slippers; Satan: devil
school: college, university; sea: ocean; self: herself, himself, itself, myself, oneself, ourselves, themselves, yourself, yourselves; separate: apart
shoe: boot; shoes: boots; shop: store; sick: ill, unwell; sickness: ailment, disease, illness; side: aside, direction, edge; similar: alike
sir: gentleman; skill: talent; skin: leather; slowly: gradually; snake: serpent; so and so: such-and-such; soft: gentle, mild, tender
something: anything; sometimes: occasionally, rarely, seldom; soon: shortly; spirit: ghost, ghosts; stick: pole, rod; stomach: tummy
stone: boulder, pebble, rock, rocks; storm: thunderstorm; story: legend, tale, tales; stream: brook; street: lane; student: learner, pupil
suddenly: abruptly; suitable: appropriate; surprised: amazed, astonished; sweets: candy, dessert; talk: conversation, discussion; tea kettle: kettle
teacher: instructor, tutor; test: exam, examination, exams; thank you: thanks; theft: robbery; therefore: consequently, hence; thief: burglar, crook
thought: opinion; tight: narrow; time: era, times; together: jointly; traveler: passenger, traveller; treatment: cure, remedy, therapy
tribe: clan, community; truth: true; tune: music; twelve: dozen; two: twice; type: variety; unlawful: illegal; until: till; until now: yet; up: top
useless: pointless, worthless; very: quite, terribly; wages: pay, payment, salary, wage; way: footpath, path, route; weapon: weapons; wet: moist
whole: entire; wilderness: desert; wise: brilliant, clever, intelligent, smart; wonderful: amazing, fantastic, marvelous; work: chore
worker: employee; world: globe; wound: injury; wounded: hurt; wrong: false, incorrect; yes: yeah, yep; yoghurt: curd, yogurt
young person: teenager, youngster
`);

/** Verbs, without "to". */
export const similarVerbs: Record<string, string> = pairs(`
annoy: anger, bother, disturb, tease; answer: respond; ask: question, request; be seen: appear, seem; beg: plead; begin: commence
break: shatter, smash; bring: fetch; buy: purchase; carry: transport; catch: arrest, capture, trap; change: alter, exchange, replace, transform
clean: brush, wipe; climb: ascend; close: lock, shut; come out: emerge, exit; count: calculate; cut: chop, slice, trim; decide: determine
decrease: reduce, shrink; destroy: damage, demolish; die: pass away, perish; distribute: divide, share; do: perform; draw near: approach; drink: sip
drown: sink; eat: consume, dine; endure: tolerate; fall: collapse, tumble; fear: dread; find: discover, locate, obtain; finish: complete, conclude
give: award, donate, grant, hand, offer, pay, present, provide; go: proceed; grab: grasp; guard: defend, protect; help: aid, assist
hide: conceal; hold: grip; hurry: hasten; increase: expand; jump: leap; kill: murder, slay; laugh: giggle; learn: memorize; leave: abandon, quit
let go: release; lie down: recline; like: choose, prefer, select; live: dwell, reside; look: check, examine, gaze, glance, inspect, stare; love: adore
make: build, construct, create, fix, manufacture, mend, produce, repair; make ready: arrange, organize; marry: wed; meet: encounter, visit
open: unlock; pick up: pick; pour: spill; press: crush; push: shove; put: insert, lay, pile; read: recite; reap: harvest; recognize: recognise
remember: recall; return: come back, go back; rub: stroke; run after: chase, pursue; run away: flee; save: rescue
say: announce, claim, declare, exclaim, mention, remark, state, utter; scare: frighten, terrify, threaten; search: explore, look for, seek
see: notice, observe, view, witness; sell: trade; send: dispatch, post; set fire: ignite; set out: depart; shout: scream, yell
show: demonstrate, display, point, reveal; sleep: doze, snooze; smile: grin; stay: remain; stop: cease, halt, pause; strike: shoot; take a bath: bathe
take up: elevate, lift; talk: converse, discuss; teach: educate, train; tear: rip; tell: describe, explain, inform, narrate, notify, report
tell a lie: lie; think: assume, consider, guess, imagine, suppose; throw: cast, hurl, toss; throw up: vomit; tie: attach, bind, fasten
tremble: quiver; try: attempt, strive; turn: rotate, twist; understand: comprehend, realise, realize; wake up: awake, awaken; walk: stroll
wander: roam; want: crave, demand, desire; wash: scrub; wear: dress; weave: knit; weep: sob; work: labor, labour
come out: go out, get out; enter: go in, come in, get in; run away: run off, run out; throw: throw away, throw out; return: get back, turn back; search: look for; ask: ask for
marry: get married; bring: bring back, bring in; send: send back; take: take back; put: put in; finish: finish off; wake up: get awake; begin: set off
`);

/**
 * Urdu words with an English meaning the dictionary has. "well=dún" names the headword, for
 * English words with two meanings. Asked only where the longer list has nothing.
 */
export const urduWords: Record<string, string> = pairs(`
to learn: سیکھنا; to play: کھیلنا; to tell: سنانا, سمجھانا; to walk: چلنا; to get up: اٹھنا; to wake up: جاگنا; to take a bath: نہانا; to cook: پکانا; to be opened: کھلنا; to throw: پھینکنا; to catch: پکڑنا; to forget: بھولنا
to smile: مسکرانا; to drive: چلانا; to live: جینا; to fly: اڑنا; to burn: جلانا; to steal: چرانا; to change: بدلنا; to turn: مڑنا; to increase: بڑھنا, بڑھانا; to take out: نکالنا; to stop: رکنا; to fear: ڈرنا; to scare: ڈرانا; to beg: مانگنا; to save: بچانا
to put someone to sleep: سلانا; to fill: بھرنا; to lick: چاٹنا; to chew: چبانا; to swallow: نگلنا; to recognize: پہچاننا; to push: دھکیلنا; to love: پیار کرنا, محبت کرنا; to collect: جمع کرنا; to pray: نماز پڑھنا
girl: بچی; neighbor: پڑوسی, ہمسایہ; student: طالبعلم, طالب علم, شاگرد; window: کھڑکی; kitchen: باورچی خانہ; courtyard: صحن; pot: برتن, ہانڈی; glass: گلاس; ghee: گھی; dates: کھجور, کھجوریں; vegetable: سبزی, سبزیاں; lassi: لسی; well=dún: کنواں, کنویں
day after tomorrow: پرسوں; bone: ہڈی, ہڈیاں; sickness: بیماری; iron: لوہا; low: نیچا; broad: چوڑا; thick: موٹا; slim: پتلا; sour: کھٹا; left: بائیں; sometimes: کبھی, کبھی کبھی; electricity: بجلی; trousers: شلوار; dog: کتے
`);
