"""Builds brahui-studio/data/studio-data.js for the review and recording pages.

    python brahui-studio/build_data.py <folder with dravlex/, nel/ and missing.json>

Reads the shipped dictionary (public/brahui/index.html) and never writes to it.

Sources beyond the dictionary itself, all CC BY 4.0:
  DravLex (Kolipakam et al. 2018)          cognate sets, Kurukh, Malto
  NorthEuraLex (Dellert et al. 2020)       Tamil, Kannada, Telugu, Malayalam
  brahui-synthetic-parallel (qkhawaja)     missing words; its English is MACHINE
                                           translation, so meanings are guesses
"""
import collections, csv, difflib, html as H, json, pathlib, re, subprocess, sys, unicodedata

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = pathlib.Path(sys.argv[1])
page = (ROOT / "public/brahui/index.html").read_text(encoding="utf8")
detail = json.loads(next((ROOT / "public/brahui").glob("lexdetail.*.json")).read_text(encoding="utf8"))

# The app's own engine supplies spelling, script and the audio file key, so the
# studio can never disagree with the page about what a word's clip is called.
js = r"""
const fs=require('fs'),vm=require('vm');const h=fs.readFileSync(process.argv[1],'utf8');
const cut=(a,b)=>{const i=h.indexOf(a);return h.slice(i,h.indexOf(b,i))};
const src=cut('const C','function lineIPA').replace(/^const C\b/,'const C')+
 cut('const AUDIOCOLLISIONKEYS','const AUDIOSET')+'const AUDIOCOLLISIONSET=new Set(AUDIOCOLLISIONKEYS);'+
 cut('function audioKey','let clip=null')+cut('const SEED = [','const SEED_PHRASES')+
 cut('const SEED_PHRASES','const CATS')+cut('function canon','\n');
const ctx={};vm.createContext(ctx);
vm.runInContext(src+';this.o={SEED,SEED_PHRASES,canon,audioKey,AUDIOKEYS,line}',ctx);const o=ctx.o;
const words=JSON.parse(fs.readFileSync(0,'utf8'));const has=new Set(o.AUDIOKEYS);
const one=w=>{const c=o.canon(w),k=o.audioKey(c);return{c,k,a:has.has(k),s:o.line(w,{sukun:false})}};
process.stdout.write(JSON.stringify({seed:o.SEED,phr:o.SEED_PHRASES,w:Object.fromEntries([...words,...o.SEED.map(s=>s.br),...o.SEED_PHRASES.map(p=>p.br)].map(w=>[w,one(w)]))}));
"""
rows = []
for m in re.finditer(r'<article class="lexrow"([^>]*)>(.*?)</article>', page, re.S):
    at = {k: H.unescape(v) for k, v in re.findall(r'([\w-]+)="([^"]*)"', m[1])}
    s = re.search(r'dir="rtl">([^<]*)<', m[2])
    rows.append(dict(id=at["id"], b=at["data-b"], e=at["data-e"], p=at.get("data-p", ""), n=int(at.get("data-f") or 0),
                     t=at.get("data-t", ""), s=s[1] if s else ""))
phr_ex = {}
for d in detail.values():
    for x in d.get("ex", []):
        if x[0] and x[2] and len(x[2]) <= 45 and len(x[0].split()) >= 2:
            phr_ex.setdefault(x[2].strip(), x[0])
p = subprocess.run(["node", "-e", js, str(ROOT / "public/brahui/index.html")], capture_output=True, encoding="utf8",
                   input=json.dumps([r["b"] for r in rows] + list(phr_ex.values())))
if p.returncode: sys.exit(p.stderr)
eng = json.loads(p.stdout); info = eng["w"]

# ---- origins -------------------------------------------------------------
sus = {}
for l in (ROOT / "brahui-studio/data/suspects.txt").read_text(encoding="utf8").splitlines():
    if l and l[0] != "#":
        w, donor, c, like = l.split("|"); w, _, g = w.partition("@"); sus[(w, g)] = [donor, int(c), like, 0]
def suspect(r):
    for (w, g), v in sus.items():
        if w == r["b"] and (not g or r["e"].startswith(g)): v[3] += 1; return v
CONFIRMED = set("balla píra sálum táta bíş xarmá pişşí huc hal híļ kukuŕ cuk barámí mací murú kapoth karr dú káŧum ditar duví lix puŧ baj piđ gođ zíl ust jaģar nath".split())
SEED_ORIGIN = dict(x.split(":") for x in ("insán:Arabic musáfir:Arabic kaedí:Arabic kumakkár:Turkic buzurg:Farsi baadşá:Farsi zaaífa:Arabic bíbí:Farsi vazír:Arabic "
  "kaazí:Arabic baxxál:Arabic maxlúk:Arabic nariyán:Farsi rán:Farsi jaan:Farsi jangal:Urdu draxt:Farsi daryáb:Farsi baaģ:Farsi şár:Farsi mulk:Arabic ruppaí:Urdu kaldár:Urdu "
  "şám:Farsi saal:Farsi vaxt:Arabic ájo:Balochi izzat:Arabic barebar:Farsi dalíl:Arabic kam:Farsi xuş:Farsi mehr:Farsi baxt:Farsi rág:Urdu kissa:Arabic magar:Farsi aga:Farsi "
  "cár:Farsi panc:Farsi şaş:Farsi haft:Farsi haşt:Farsi bíst:Farsi panjá:Farsi sad:Farsi har.kas:Farsi baaz:Balochi mací:Sindhi kapoth:Sindhi thaŕa:Sindhi").split())
have = {info[r["b"]]["c"] for r in rows}
for i, s in enumerate(eng["seed"]):
    c = info[s["br"]]["c"]
    if c in have: continue
    have.add(c)
    r = dict(id=f"seed-{i}", b=s["br"], e=s["en"], p="", n=0, t="", s=info[s["br"]]["s"], hand=1)
    if s["src"] == "LOAN": r.update(o="Urdu/Farsi", c=3, w="book")
    elif s["br"] in SEED_ORIGIN: r.update(o=SEED_ORIGIN[s["br"]], c=3, w="mine")
    rows.append(r)
for r in rows:
    if r.get("t"): r.update(o=r["t"], c=3, w="book")
    elif not r.get("hand") and (v := suspect(r)): r.update(o=v[0], c=v[1], l=v[2], w="mine")
    if r["b"] in CONFIRMED: r["ok"] = 1
    r.pop("t", None); r["k"] = info[r["b"]]["k"]; r["a"] = int(info[r["b"]]["a"])
unused = [w for w, v in sus.items() if not v[3]]

# ---- native alternatives, by shared meaning ------------------------------
GRAM = re.compile(r"\b[A-Z]{2,}\b|=|\d|[A-Z][-/][A-Z]")
def senses(e):
    return [] if GRAM.search(e) else [x for x in (re.sub(r"\(.*?\)", "", y).strip().lower().rstrip(".!?") for y in re.split(r"[;,]", e)) if x]
def skel(w):
    w = "".join(ch for ch in unicodedata.normalize("NFD", w) if not unicodedata.combining(ch)).lower()
    return re.sub(r"[^b-df-hj-np-tv-zŧđģļ]", "", w)
def same_root(a, b):
    a, b = skel(a), skel(b); return len(a) > 1 and len(b) > 1 and (a.startswith(b) or b.startswith(a))
by_sense = collections.defaultdict(list)
for r in rows:
    for x in senses(r["e"]): by_sense[x].append(r)
for r in rows:
    if "o" not in r: continue
    alt = {}
    for x in senses(r["e"]):
        for q in by_sense[x]:
            if "o" not in q and not q.get("hand") and q["b"] != r["b"] and not same_root(q["b"], r["b"]): alt[q["b"]] = q
    if alt: r["r"] = [[q["b"], q["e"], q["n"]] for q in sorted(alt.values(), key=lambda q: -q["n"])[:4]]

# ---- relatives, by English meaning and word class ------------------------
def load(p): return list(csv.DictReader(open(p, encoding="utf8")))
NEL = {"tam": "Tamil", "kan": "Kannada", "tel": "Telugu", "mal": "Malayalam"}
params = {x["ID"]: x for x in load(SRC / "nel/parameters.csv")}
rel = collections.defaultdict(lambda: collections.defaultdict(list))
for f in load(SRC / "nel/forms.csv"):
    if f["Language_ID"] in NEL:
        q = params[f["Parameter_ID"]]; cls = q["NorthEuralex_Gloss"].rpartition("::")[2][:1]
        lst = rel[(q["Name"].lower().strip("“”\" "), cls)][NEL[f["Language_ID"]]]
        if [f["Value"], f["Form"]] not in lst and len(lst) < 2: lst.append([f["Value"], f["Form"]])
VERB = set("bite burn come die drink eat fly give hear kill know say see sit sleep stand swim walk".split())
ADJ = set("big black cold dry full good green long many new red round small warm white yellow all".split())
dp = {x["ID"]: x["Name"].lower() for x in load(SRC / "dravlex/parameters.csv")}
df = [f for f in load(SRC / "dravlex/forms.csv") if dp[f["Parameter_ID"]] != "lie"]
brset = {(f["Parameter_ID"], f["Cognacy"]): f["Value"] for f in df if f["Language_ID"] == "Brahui" and f["Loan"] != "true"}
root = {}
for f in df:
    nm = dp[f["Parameter_ID"]]; cls = "V" if nm in VERB else "A" if nm in ADJ else "N"; lang = f["Language_ID"]
    if lang in ("Kurukh", "Malto") and len(rel[(nm, cls)][lang]) < 2: rel[(nm, cls)][lang].append(["", f["Value"]])
    if lang in ("Tamil", "Kannada", "Telugu", "Malayalam", "Kurukh", "Malto", "Tulu", "Gondi") and (f["Parameter_ID"], f["Cognacy"]) in brset and f["Loan"] != "true":
        got = root.setdefault((nm, cls), {"br": brset[(f["Parameter_ID"], f["Cognacy"])], "in": []})["in"]
        if [lang, f["Value"]] not in got: got.append([lang, f["Value"]])

# ---- English first: one card per English meaning -------------------------
def cls_of(r, x):
    if x.startswith("to ") or r["p"].startswith("v"): return "V"
    return "A" if r["p"].startswith(("a.", "num", "adv")) else "N"
def relkey(x, c):
    y = re.sub(r"^(to|a|an|the) ", "", x)
    for k in ((y, c), (y, "N") if c == "N" else (y, c)):
        if k in rel or k in root: return k
cards = {}
for r in rows:
    for x in senses(r["e"]):
        if len(x) < 2 or len(x) > 45: continue
        c = cards.setdefault(x, dict(e=x, n=0, w=[])); c["w"].append(r)
        c["n"] += 0 if "o" in r else r["n"]
        if "rk" not in c and (k := relkey(x, cls_of(r, x))): c["rk"] = k
out_cards = []
for c in cards.values():
    ws = sorted(c["w"], key=lambda r: ("o" in r, -r["n"]))[:6]
    d = dict(e=c["e"], w=[r["id"] for r in ws], n=c["n"])
    if "rk" in c:
        if c["rk"] in rel: d["rel"] = rel[c["rk"]]
        if c["rk"] in root: d["root"] = root[c["rk"]]
    out_cards.append(d)
out_cards.sort(key=lambda d: (-d["n"], d["e"]))
phrases = [dict(e=q["en"], b=q["br"], s=info[q["br"]]["s"], k=info[q["br"]]["k"]) for q in eng["phr"]]
phrases += [dict(e=e, b=b, s=info[b]["s"], k=info[b]["k"]) for e, b in sorted(phr_ex.items(), key=lambda x: len(x[1]))]

# ---- words the dictionary does not have ----------------------------------
E2A = str.maketrans("", "", "aeiouyhw'")
AR = dict(zip("بپتٹثجچخدڈذرڑزژسشصضطظغفقکگلمنںو", "b p t t s j c k d d z r r z z s s s z t z g f k k g l m n n v".split()))
def alike(s, w):
    a = "".join(AR.get(ch, "") for ch in s); b = re.sub("[qx]", "k", w.replace("ph", "f").replace("ch", "c").replace("sh", "s").replace("c", "c")).translate(E2A)
    return difflib.SequenceMatcher(None, a.replace("c", "k"), b.replace("c", "k")).ratio() if a and b else 0
FRAG = set("ان تون تی نا ای ک اک یک ست غا غات غان غاک یس یٹ ینا یسی یٹی یسر ین اوڑ ایم این ار ایچ وی".split())
missing = []
for m in json.loads((SRC / "missing.json").read_text(encoding="utf8")):
    if len(m["k"]) < 3 or m["k"] in FRAG or m["s"].startswith("ئ"): continue
    g = [x for x in m["g"] if x[1] >= 0.05]; kind = "maybe"
    if m["ar"]: kind = "arabic"
    if g and g[0][1] >= .2 and alike(m["s"], g[0][0]) >= .72: kind = "name"
    missing.append(dict(s=m["s"], n=m["n"], g=[x[0] for x in g], q=g[0][1] if g else 0, t=kind, x=m["x"]))
rank = {"maybe": 0, "arabic": 1, "name": 2}
missing.sort(key=lambda m: (rank[m["t"]], m["q"] < .15, -m["n"]))

data = dict(words=rows, cards=out_cards, phrases=phrases, missing=missing)
(ROOT / "brahui-studio/data/studio-data.js").write_text("window.STUDIO=" + json.dumps(data, ensure_ascii=False, separators=(",", ":")) + ";\n", encoding="utf8")
print("words", len(rows), "| flagged", sum("o" in r for r in rows), "book", sum(r.get("w") == "book" for r in rows), "mine", sum(r.get("w") == "mine" for r in rows),
      "| with native option", sum("r" in r for r in rows))
print("by source", collections.Counter(r["o"] for r in rows if "o" in r).most_common(12))
print("cards", len(out_cards), "with relatives", sum("rel" in d for d in out_cards), "shared root", sum("root" in d for d in out_cards), "| phrases", len(phrases))
print("missing", collections.Counter(m["t"] for m in missing), "strong guess", sum(m["t"] == "maybe" and m["q"] >= .15 for m in missing))
print("suspect lines that matched nothing:", unused)
