/*
  Builds src/lib/data/brahui-other-languages.json, the "In other languages" list:
    node brahui-studio/build_languages.mjs <folder with nel/ and dravlex/>
  docs/brahui-checklist.md says where the downloads come from.

  A meaning is matched by its English word AND its word class. When the source has two
  meanings under one word and class ("nail"), neither is used, unless one of them
  carries exactly that name. Nothing is filled in for a language the sources lack.
*/
import {readFileSync,readdirSync,writeFileSync} from 'node:fs';
import path from 'node:path';
import {buildTranslatorData} from '../src/lib/data/brahui-translator-data.ts';
import {parseUrduMeanings} from '../src/lib/data/brahui-urdu.ts';
import {meaningKey} from '../src/lib/tools/brahui-languages.ts';
const ROOT=path.join(import.meta.dirname,'..'),SRC=process.argv[2];
if(!SRC){console.error('Say which folder holds nel/ and dravlex/.');process.exit(1)}

const LANGS=[
  {name:'Kurukh',code:'kru',dravidian:true,dl:'Kurukh'},{name:'Malto',code:'mjt',dravidian:true,dl:'Malto'},
  {name:'Tamil',code:'ta',dravidian:true,nel:'tam'},{name:'Malayalam',code:'ml',dravidian:true,nel:'mal'},{name:'Kannada',code:'kn',dravidian:true,nel:'kan'},{name:'Telugu',code:'te',dravidian:true,nel:'tel'},
  {name:'Northern Pashto',code:'ps',rtl:true,nel:'pbu'},{name:'Western Farsi',code:'fa',rtl:true,nel:'pes'},{name:'Hindi',code:'hi',nel:'hin'},
  {name:'Standard Arabic',code:'ar',rtl:true,nel:'arb'},{name:'Bengali',code:'bn',nel:'ben'},{name:'Burushaski',code:'bsk',nel:'bsk'}];
/* The source means something else by these English words than the Brahui glossary does:
   a prop, a board game, a nation, thin, mainland, beloved, to announce, to insert, a pole, health. */
const DIFFERENT=new Set(['n|support','n|game','n|state','a|fine','n|land','a|dear','v|convey','v|stick','n|post','n|healthy']);
const CLASS={N:'n',V:'v',A:'a',ADV:'adv',FADV:'adv',NUM:'num',FNUM:'num',PRN:'pron',FPRN:'pron',CNJ:'conj',PRP:'p'};
const DL_CLASS=Object.fromEntries(Object.entries({v:'bite burn come die drink eat fly give hear kill know say see sit sleep stand swim walk',a:'all big black cold dry full good green long many new red round small warm white yellow',pron:'i that this thou we what who',num:'one two',adv:'not'}).flatMap(([c,l])=>l.split(' ').map(w=>[w,c])));

function csv(file){
  const rows=[[]];let cell='',quoted=false;const text=readFileSync(path.join(SRC,file),'utf8');
  for(let i=0;i<text.length;i++){const c=text[i];
    if(quoted){if(c!=='"')cell+=c;else if(text[i+1]==='"'){cell+=c;i++}else quoted=false}
    else if(c==='"')quoted=true;else if(c===','||c==='\n'){rows.at(-1).push(cell);cell='';if(c==='\n')rows.push([])}else if(c!=='\r')cell+=c}
  if(cell||rows.at(-1).length)rows.at(-1).push(cell);
  const[head,...body]=rows.filter(r=>r.length);return body.map(r=>Object.fromEntries(head.map((h,i)=>[h,r[i]??''])));
}
/* "du" is one person and "ihr" several; plain "you" in the Brahui glossary is ní, one person. */
const english=n=>({you:'you all',thou:'you'})[n]??n;

const params=csv('nel/parameters.csv').map(p=>({id:p.ID,gloss:p.Concepticon_Gloss,cls:CLASS[p.NorthEuralex_Gloss.split('::')[1]],names:p.Name.toLowerCase().split(', ').map(english)}));
const named=new Set(params.flatMap(p=>p.names)),concept={};
/* "little" is filed as SMALL and "human" as PERSON: that label is a second name for it. */
for(const p of params)for(const n of new Set([...p.names,...(/^[A-Z]+$/.test(p.gloss)&&!named.has(p.gloss.toLowerCase())&&p.gloss!=='THOU'?[p.gloss.toLowerCase()]:[])]))(concept[`${p.cls}|${n}`]??=[]).push(p);
const chosen={},split=[];
for(const[key,list]of Object.entries(concept)){
  const exact=list.filter(p=>p.gloss===key.split('|')[1].toUpperCase()),one=list.length===1?list[0]:exact.length===1?exact[0]:null;
  if(one)chosen[key]={nel:one.id,gloss:one.gloss};else split.push(key);
}
/* DravLex joins a meaning filed under the same label, or under the same name if the labels only differ in detail. */
for(const p of csv('dravlex/parameters.csv')){
  const n=p.Name.toLowerCase(),key=`${DL_CLASS[n]??'n'}|${english(n)}`;
  if(n==='lie'||split.includes(key))continue;
  const same=Object.values(chosen).filter(c=>c.gloss===p.Concepticon_Gloss);
  if(same.length)same.forEach(c=>c.dl=p.ID);
  else if(!chosen[key])chosen[key]={dl:p.ID,gloss:p.Concepticon_Gloss};
  else if(p.Concepticon_Gloss!=='BREAST')chosen[key].dl=p.ID; // NorthEuraLex has the chest there
}
const forms={};
for(const[file,kind]of[['nel/forms.csv','nel'],['dravlex/forms.csv','dl']])for(const f of csv(file)){
  if(!LANGS.some(l=>l[kind]===f.Language_ID))continue;
  const list=forms[`${kind}|${f.Language_ID}|${f.Parameter_ID}`]??=[],value=f.Value.trim(),sound=f.Form.replace(/_/g,' ').trim();
  if(value&&list.length<3&&!list.some(x=>x[0]===value))list.push([value,sound===value?'':sound]);
}
const meanings={};
for(const[key,c]of Object.entries(chosen))if(!DIFFERENT.has(key)){
  const row=LANGS.map(l=>forms[l.nel?`nel|${l.nel}|${c.nel}`:`dl|${l.dl}|${c.dl}`]??[]);if(row.some(r=>r.length))meanings[key]=row;
}

const APP=path.join(ROOT,'public/brahui'),app=f=>readFileSync(path.join(APP,f),'utf8'),urdu=parseUrduMeanings();
const{entries}=buildTranslatorData(app('index.html'),JSON.parse(app(readdirSync(APP).find(f=>/^lexdetail\..*\.json$/.test(f)))),urdu);
/* The Urdu list already says which headword is the season and which the water spring. */
const only={you:['ní']};for(const u of urdu)if(u.headword)(only[u.sense]??=[]).push(u.headword.replace(/[-=]/g,''));
const used=new Map();
for(const e of entries)for(const s of e[3].split(/[;,]/)){const k=meaningKey({meanings,only},s,e[2],e[0]);if(k)used.set(k,[...(used.get(k)??[]),e[0]])}
const out={languages:LANGS.map(({name,code,rtl,dravidian})=>({name,code,rtl,dravidian})),only,meanings:Object.fromEntries(Object.entries(meanings).filter(([k])=>used.has(k)).sort(([a],[b])=>a<b?-1:1))};
const text='{"languages":'+JSON.stringify(out.languages)+',\n"only":'+JSON.stringify(out.only)+',\n"meanings":{\n'+Object.entries(out.meanings).map(([k,v])=>JSON.stringify(k)+':'+JSON.stringify(v)).join(',\n')+'\n}}\n';
writeFileSync(path.join(ROOT,'src/lib/data/brahui-other-languages.json'),text);
console.log(`${Object.keys(out.meanings).length} meanings for ${new Set([...used.values()].flat()).size} Brahui words, ${Math.round(text.length/1024)}k characters`);
console.log(LANGS.map((l,i)=>`${l.name} ${Object.values(out.meanings).filter(r=>r[i].length).length}`).join(', '));
if(process.argv.includes('--check')){
  console.log('left out, two meanings:',split.join(' '));
  console.log('second names used:',Object.entries(out.meanings).filter(([k])=>!named.has(k.split('|')[1])).map(([k])=>`${k} (${chosen[k].gloss}: ${used.get(k).slice(0,3)})`).join('; '));
}
