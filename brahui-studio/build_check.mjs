/*
  Builds data/check-list.js, the short "Please check" list:
    node brahui-studio/build_check.mjs
  Only grammar, and only real doubts: the owner trusts words that come from a good
  source and does not want to go through nouns. Three kinds of question:
    choose   the texts use two or more forms, and it is not clear which to show first
    form     a common verb form the texts never use. Nothing is suggested, on purpose.
    meaning  a small word whose English meaning looks doubtful
  Answers go to data/decisions.json under "g:". They are applied by hand.
*/
import {readFileSync,readdirSync,writeFileSync} from 'node:fs';
import path from 'node:path';
import {buildTranslatorData,loadBrahuiEngine} from '../src/lib/data/brahui-translator-data.ts';
import {parseUrduMeanings} from '../src/lib/data/brahui-urdu.ts';
import {PHRASES} from './phrases.mjs';
import {WORDS as GRAMMAR_WORDS,LINES as GRAMMAR_LINES} from './grammar.mjs';
import {createTranslator} from '../src/lib/tools/brahui-translate.ts';
const HERE=import.meta.dirname,APP=path.join(HERE,'../public/brahui'),app=f=>readFileSync(path.join(APP,f),'utf8');
const html=app('index.html'),detail=JSON.parse(app(readdirSync(APP).find(f=>/^lexdetail\..*\.json$/.test(f))));
const data=buildTranslatorData(html,detail,parseUrduMeanings()),engine=loadBrahuiEngine(html),script=b=>engine.line(b,{sukun:false});
export const translate=createTranslator(data);
const examples=[...new Map(Object.values(detail).flatMap(d=>d.ex||[]).map(e=>[e[0],e])).values()];
const bare=s=>s.replace(/[-=]/g,''),trim=s=>s.toLowerCase().replace(/^[“‘(]+|[.,!?;:”’)…]+$/g,'');
/* Every use of a form under one of these glosses, shortest sentence first. */
function uses(form,gloss){
  const hit=examples.filter(([b,g])=>{const w=b.split(/\s+/),t=g.split(/\s+/);return w.length===t.length&&w.some((x,i)=>bare(trim(x))===form&&gloss.test(t[i].replace(/[.,!?]$/,'')))});
  let n=0;for(const[b,g]of hit){const t=g.split(/\s+/);b.split(/\s+/).forEach((x,i)=>{if(bare(trim(x))===form&&gloss.test(t[i].replace(/[.,!?]$/,'')))n++})}
  const x=hit.filter(e=>e[2]&&/[.?!]”?$/.test(e[2])).sort((a,b)=>a[0].length-b[0].length)[0]||hit[0]||['','',''];
  return{b:form.replace(/\./g,' '),s:script(form.replace(/\./g,' ')),n,x:[bare(x[0]).replace(/\.(?=\S)/g,' '),x[2]]};
}
const CHOOSE=[
  ['and','اور','Between two things: bread and water',/^and$/,['o','e']],
  ['he','وہ (مرد)','A man who is not close by',/^he$/,['dá','o']],
  ['she','وہ (عورت)','A woman who is not close by',/^she$/,['o','dá']],
  ['they','وہ لوگ','People who are not close by',/^(they|that-PL|they[-.]PL|this-PL)$/,['o','ofk','dák','dá']],
  ['their','ان کا','Their house',/^(they|those)(-PL)?[-.]GEN$/,['oftá','otá']],
  ['when?','کب؟','A question: when did he come?',/^when$/,['harátam','civa','arátam']],
  ['yes','ہاں','An answer',/^yes$/,['hao','jí','hán']],
  ['no','نہیں','An answer',/^no$/,['áxá','na']],
  ['I will go','میں جاؤں گا','Said about tomorrow',/^go[-.](PRS|FUT)\.1SG$/,['káva','hinoŧ']],
  ['go!','جاؤ','To one person',/^go[-.]IMP$/,['hin','xarra','dar']],
  ['come!','آؤ','To one person',/^come[-.]IMP$/,['bar','ba','barak']],
  ['give!','دو','To one person',/^give[-.]IMP$/,['et','ete']],
  ['do!','کرو','To one person',/^do[-.]IMP$/,['ka','karak','kar']],
  ['it will be','ہو گا','',/^become[-.]FUT\.3SG$/,['maro','maroe']],
  ['we say','ہم کہتے ہیں','',/^say[-.]PRS\.1PL$/,['pána','páre']],
  ['he dies','وہ مرتا ہے','',/^die[-.]PRS\.3SG$/,['kahik','kahek']],
  ['they laugh','وہ ہنستے ہیں','',/^laugh[-.]PRS\.3PL$/,['maxxira','maxxera']],
  ['he was looking, he used to see','وہ دیکھتا تھا','',/^see[-.]IPF\.3SG$/,['xanáka','xanára']],
  ['they did not see','انہوں نے نہیں دیکھا','',/^see[-.]NEG\.PST\.3PL$/,['xantavas','xantavar']],
];
/* English past, Urdu stem, Urdu past in the singular and plural, and whether Urdu marks the doer with نے. */
const VERBS=[['go','went','جا','گیا','گئے'],['come','came','آ','آیا','آئے'],['see','saw','دیکھ','دیکھا','',1],['eat','ate','کھا','کھایا','',1],['drink','drank','پی','پیا','',1],
  ['give','gave','دی','دیا','',1],['know','knew','جان','جانا','',1],['want','wanted','چاہ','چاہا','',1],['say','said','کہہ','کہا','',1],['hear','heard','سن','سنا','',1],
  ['sleep','slept','سو','سویا','سوئے'],['sit','sat','بیٹھ','بیٹھا','بیٹھے'],['read','read','پڑھ','پڑھا','',1],['write','wrote','لکھ','لکھا','',1]];
const STEM={دی:'دے',کہہ:'کہ'};
/* The forms people need most. The rest can wait until these are answered. */
const CELLS=[['I','PRS'],['he','PRS'],['they','PRS'],['I','PST']];
const WHO={I:['میں','تا ہوں'],he:['وہ','تا ہے'],we:['ہم','تے ہیں'],they:['وہ لوگ','تے ہیں']};
function forms(){
  const out=[];
  for(const[v,past,stem0,p1,p2,ne]of VERBS){const stem=STEM[stem0]||stem0;
    const say=(who,t)=>t==='PST'?`${who} ${past}`:t==='NEG'?`${who} do not ${v}`:`${who} ${who==='he'?v==='go'?'goes':v+'s':v}`;
    const urdu=(who,t)=>t==='PST'?`${WHO[who][0]}${ne?' نے':''} ${ne||who==='I'?p1:p2}`:`${WHO[who][0]}${t==='NEG'?' نہیں':''} ${stem}${t==='NEG'?'تا':WHO[who][1]}`;
    const read=en=>translate(en,'en').words.map(w=>w.matches[0]).find(m=>m?.verb==='attested');
    // "I read" is read as now, so its past cannot be asked for by this sentence.
    const cells=CELLS.filter(([,t])=>!(t==='PST'&&past===v));
    const known=cells.map(([w,t])=>[say(w,t),read(say(w,t))]).filter(([,m])=>m).slice(0,3).map(([en,m])=>[en,m.latin,m.script]);
    for(const[w,t]of cells)if(!read(say(w,t)))out.push({id:`form:${v}:${t}:${w}`,kind:'form',en:say(w,t),ur:urdu(w,t),verb:translate(v,'en').words[0].matches.find(m=>m.pos.startsWith('v'))?.latin||'',known});
  }
  return out;
}
const MEANING=['á|itj.','ae|itj.','abá|itj.','bú|itj.','bar ki|itj.','hala|itj.','yańra|filler.','ki are|filler.','aráŕe|int. adv.','dun ki|conj.'];
function meanings(){return MEANING.map(key=>{const[b,pos]=key.split('|'),e=data.entries.find(x=>x[0]===b&&x[2]===pos);if(!e)throw new Error('Not in the dictionary: '+key);
  const first=e[3].split(/[;,]/)[0].replace(/[!?]/g,'').trim().replace(/ /g,'.'),x=uses(b.replace(/ /g,'.'),new RegExp('^'+first.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'))).x;
  return{id:'meaning:'+e[7],kind:'meaning',b,s:e[1],en:e[3],pos,n:e[4],x:x[0]?x:null}})}
const WORDS=new Set([...data.entries,...data.forms,...Object.values(data.little),...Object.values(data.possessives),...Object.values(data.cases),...Object.values(data.pronounCases),...Object.values(data.preferred),...Object.values(data.verbs).flatMap(f=>Object.values(f)),
  ...examples.map(e=>[bare(e[0]).replace(/\./g,' ').replace(/[“”‘’,!?…()]/g,' ')]),...[...html.slice(html.indexOf('const SEED_PHRASES'),html.indexOf('const CATS')).matchAll(/br:'([^']*)'/g)].map(m=>[engine.canon(m[1]).replace(/[.,?!]/g,'')])].flatMap(e=>e[0].toLowerCase().split(/\s+/)));
/** A word some source has, or a noun with a counted ending the translator put on it. */
export const known=w=>WORDS.has(w)||AUTO.has(w);
const AUTO=new Set(),slug=en=>en.toLowerCase().replace(/[^a-z]+/g,'-').replace(/^-|-$/g,'');
const LINES=examples.map(e=>' '+bare(e[0]).toLowerCase().replace(/\./g,' ').replace(/[“”‘’,!?…()]/g,' ').replace(/\s+/g,' ')+' ');
export const inTexts=b=>LINES.some(l=>l.includes(' '+b.toLowerCase()+' '));
const lines=from=>Object.entries(from).flatMap(([topic,list])=>list.map(([en,ur,...offers])=>{
  const options=offers.map(o=>{
    if(o!=='auto'){const i=o.indexOf(':');return{b:o.slice(i+1),s:script(o.slice(i+1)),from:o.slice(0,i)}}
    const w=translate(en,'en').words;if(!w.length||w.some(x=>!x.matches.length||x.matches[0].verb==='dictionary'))return null;
    for(const x of w){if(x.matches[0].note)x.matches[0].latin.toLowerCase().split(' ').forEach(y=>AUTO.add(y))}
    return{b:w.map(x=>x.matches[0].latin).join(' '),s:w.map(x=>x.matches[0].script).join(' '),from:'auto'}}).filter(Boolean);
  return{...(en==='I have a fever'?{ask:'You typed “kane illh e”. I cannot find that word in any source. Please write it in Brahui letters.'}:{}),id:'phrase:'+slug(en),kind:'phrase',topic,en,ur,options:options.filter((o,i)=>options.findIndex(p=>p.b===o.b)===i)}}));
export const phrases=()=>lines(PHRASES);
/** What the owner asked to go through by voice. Each has a number to say. */
export function grammar(){
  const words=Object.entries(GRAMMAR_WORDS).flatMap(([topic,list])=>list.map(([en,ur,note,gloss,forms])=>({id:'gram:'+slug(en),kind:'choose',topic,en,ur,note,options:forms.map(b=>uses(b,gloss)).filter(o=>o.n||known(o.b.split(' ')[0])).sort((a,b)=>b.n-a.n)})));
  return[...words,...lines(GRAMMAR_LINES).map(q=>({...q,id:'gram:'+slug(q.en)}))].map((q,i)=>({...q,no:i+1}));
}
/* Answered on 26 December 2026 and applied, so not asked again. Set one to false to bring
   its questions back. A form leaves the list by itself once the translator has it. */
const SETTLED={choose:true,meaning:true,grammar:true};
/* The rest of the phrases were gone through on 26 December 2026. */
const STILL_OPEN=new Set(['good morning','good night']);
/* Answers that can be read two ways: what was typed, and what is not clear. */
const UNCLEAR={};
export function questions(){
  return[...(SETTLED.grammar?[]:grammar()),...(SETTLED.choose?[]:CHOOSE).map(([en,ur,note,gloss,list])=>({id:'choose:'+en.replace(/[^a-z]+/gi,'-').replace(/-$/,''),kind:'choose',en,ur,note,options:list.map(b=>uses(b,gloss)).filter(o=>o.n)})),...forms().map(q=>UNCLEAR[q.id]?{...q,ask:UNCLEAR[q.id]}:q),...(SETTLED.meaning?[]:meanings()),...phrases().filter(q=>STILL_OPEN.has(q.en))];
}
export const fileText=q=>'window.CHECK='+JSON.stringify(q,null,0).replace(/\},\{"id"/g,'},\n{"id"')+';\n';
if(process.argv[1]===import.meta.filename){const q=questions();writeFileSync(path.join(HERE,'data/check-list.js'),fileText(q));const c={};q.forEach(x=>c[x.kind]=(c[x.kind]||0)+1);console.log(q.length,c);
  if(process.argv.includes('--show'))for(const x of q)console.log(x.kind,'|',x.en,'|',x.ur||x.b,'|',x.kind==='phrase'?x.options.map(o=>`${o.b} (${o.from})`).join(' / ')||'— empty':x.options?x.options.map(o=>`${o.b}×${o.n} “${o.x[0].slice(0,50)}”`).join(' / '):x.known?`${x.verb} known: ${x.known.map(k=>k[0]+'='+k[1]).join(', ')}`:x.x?.join(' = ')?.slice(0,140))}
