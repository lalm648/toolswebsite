"""Finds common Brahui words the dictionary lacks, from 72,200 real sentences.

    python brahui-studio/find_missing.py <sources>      (run from the project root)

Reads <sources>/brh/{retranslated,fineweb,finepdfs}.jsonl and writes
<sources>/missing.json, which build_data.py then uses. The English in that dataset
is machine translation, so the meanings this suggests are guesses for a speaker.
"""
import json,re,sys,collections,math,time
S=sys.argv[1]; t0=time.time()  # folder holding brh/*.jsonl
html=open("public/brahui/index.html",encoding="utf8").read()
MAP=str.maketrans({'ق':'ک','ك':'ک','ص':'س','ث':'س','ذ':'ز','ض':'ز','ظ':'ز','ط':'ت','ح':'ہ','ه':'ہ','ھ':'ہ','ۃ':'ہ','ة':'ہ','ڷ':'ل','ں':'ن','آ':'ا','أ':'ا','إ':'ا','ي':'ی','ى':'ی','ے':'ی','ئ':'ی','ؤ':'و','ع':None,'ء':None,'ۓ':'ی'})
def key(w): return re.sub(r'[^\u0621-\u06d3]','',re.sub(r'[\u064b-\u065f\u0670\u06d6-\u06ed]','',w)).translate(MAP)
known=set(); stems=set()
for m in re.finditer(r'<article class="lexrow"[^>]*data-b="([^"]*)"[^>]*>.*?dir="rtl">([^<]*)<',html):
    b,s=m.groups()
    for part in s.split():
        k=key(part)
        if k: known.add(k)
    if b.endswith(('-ińg','-ing')):
        k=key(s.split()[-1]); 
        for suf in ('ینگ','نگ'):
            if k.endswith(suf) and len(k)-len(suf)>=2: stems.add(k[:-len(suf)]);break
SUF=sorted(['نا','ٹی','ان','تون','اٹ','کن','ا','ی','ک','تی','تا','اتا','اتی','اتیٹی','اسی','اس','کی','و','او','اک','انا','اتیان','یسک','تیٹی','تیان','نی','ین','وک','ون','وکا','نگ','ینگ','یر','ار','ر','ریر','ر','یوہ','اوہ','یک','یرہ','ہ','رہ','نو','سنو','ونو','وس','وٹ','یٹ','سر','س','ف','پ','بو','ب','ٹ','یو','ئی','ی','رین','نہ','سہ','سنی','ہس','ینگنا','ینگا','ینگٹی','نگنا','نگا','نگٹی','نگکی','ہرا','اسہ','سا','ستا','ویک','ویکا','وی','وا','یوا','یرا','یری','ورا','وری','اٹی','ٹی','کا','ونا','انی','انو','نوس','وسی','یکو','یکا'],key=len,reverse=True)
allk=known|stems
def base(k):
    if k in known: return k
    for s in SUF:
        if k.endswith(s) and len(k)-len(s)>=2:
            r=k[:-len(s)]
            if r in allk or r+'ہ' in known: return r
            for s2 in SUF:
                if r.endswith(s2) and len(r)-len(s2)>=3 and r[:-len(s2)] in allk: return r[:-len(s2)]
    return None
rows=[]
for f in ("retranslated","fineweb","finepdfs"):
    for l in open(f"{S}/brh/{f}.jsonl",encoding="utf8"):
        d=json.loads(l); rows.append((d["brh"],d["en"],f))
STOP=set("the a an of to in and is it that he his was for on with as i you we they she her him be are this from by at have has had not but or their them my your our its who will were what there so if one all when then would do did no which these those been into said up out also about than more me us am can could may should".split())
cnt=collections.Counter(); surf=collections.defaultdict(collections.Counter); ex=collections.defaultdict(list); co=collections.defaultdict(collections.Counter); ec=collections.Counter(); src=collections.defaultdict(collections.Counter)
tot=0; cov=0
for n,(b,e,f) in enumerate(rows):
    ew={w for w in re.findall(r"[a-z']{3,}",e.lower()) if w not in STOP}
    for w in ew: ec[w]+=1
    seen=set()
    for t in re.findall(r'[\u0621-\u065f\u0670-\u06d3]+',b):
        k=key(t)
        if len(k)<2: continue
        tot+=1
        if base(k): cov+=1; continue
        # collapse inflected forms of an unknown word
        cnt[k]+=1; surf[k][re.sub(r'[\u064b-\u065f]','',t)]+=1
        if k in seen: continue
        seen.add(k); src[k][f]+=1
        if len(ex[k])<40 : ex[k].append(n)
        for w in ew: co[k][w]+=1
print("tokens",tot,"covered by dictionary",round(cov/tot*100,1),"% ; unknown types",len(cnt), "freq>=5",sum(c>=5 for c in cnt.values()),"t",round(time.time()-t0))
# merge suffix variants of unknown words onto the shortest attested base
merged={}
for k in sorted(cnt,key=len):
    r=None
    for s in SUF:
        if k.endswith(s) and len(k)-len(s)>=3 and k[:-len(s)] in cnt and cnt[k[:-len(s)]]>=3: r=k[:-len(s)];break
    merged[k]=merged.get(r,r) if r else k
agg=collections.Counter()
for k,c in cnt.items(): agg[merged[k]]+=c
N=len(rows); out=[]
for k,c in agg.most_common():
    if c<6: break
    df=sum(src[k].values())
    g=sorted(((2*v/(df+ec[w]),w) for w,v in co[k].items() if v>=3),reverse=True)[:3]
    sf=surf[k].most_common(1)[0][0]
    exs=sorted(ex[k],key=lambda i:(rows[i][2]!="retranslated",abs(len(rows[i][0])-55)))[:2]
    out.append(dict(k=k,s=sf,n=c,g=[[w,round(d,2)] for d,w in g],ar=bool(re.search('[قصضطظعحذث]',sf)),x=[[rows[i][0],rows[i][1]] for i in exs]))
json.dump(out,open(f"{S}/missing.json","w",encoding="utf8"),ensure_ascii=False)
print("candidates",len(out),"with Arabic-only letters",sum(o['ar'] for o in out),"t",round(time.time()-t0))
