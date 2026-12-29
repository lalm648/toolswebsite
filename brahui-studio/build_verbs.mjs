/*
  Builds data/verb-list.js, one verb after another in all its forms:
    node brahui-studio/build_verbs.mjs
  The owner's idea, 26 December 2026: take the command (kun, bin, hur, bar ...) and see every
  way a verb is made from it. A form is from the texts, from the owner, or made with the
  regular endings (Bray, 1909). Where none of these gives one, it is empty and he fills it in.
  Answers go to data/decisions.json under "g:vf:".
*/
import {readFileSync,readdirSync,writeFileSync} from 'node:fs';
import path from 'node:path';
import {buildTranslatorData,loadBrahuiEngine} from '../src/lib/data/brahui-translator-data.ts';
import {parseUrduMeanings} from '../src/lib/data/brahui-urdu.ts';
import {conjugate} from '../src/lib/tools/brahui-conjugate.ts';
import {confirmedForms,ownerForms,sourceForms} from '../src/lib/data/brahui-owner-grammar.ts';
import {caseOf} from '../src/lib/tools/brahui-translate.ts';
const HERE=import.meta.dirname,APP=path.join(HERE,'../public/brahui'),app=f=>readFileSync(path.join(APP,f),'utf8');
/* What each form means, said with the verb itself: "he ate", اس نے کھایا. The owner asked for
   this at number 8, which said "he did". */
const NE=(v,who,ne)=>v.ne?ne:who;
export const WAYS=[
  ['IMP',v=>`${v.e}! (one person)`,v=>`${v.order}! (ایک کو)`],['IMP.PL',v=>`${v.e}! (several people)`,v=>`${v.order}! (کئی لوگوں کو)`],['NEG.IMP',v=>`do not ${v.e}!`,v=>`مت ${v.order}!`],['INF',v=>`to ${v.e}`,v=>v.ur],
  ['PRS.1SG',v=>`I ${v.e}, I will ${v.e}`,v=>`میں ${v.stem}تا ہوں / ${v.may} گا`],['NOW',v=>`I am ${v.ing} (now)`,v=>`میں ${v.stem} رہا ہوں`],['PST.1SG',v=>`I ${v.past}`,v=>`${NE(v,'میں','میں نے')} ${v.did}`],['PST.3SG',v=>`he ${v.past}`,v=>`${NE(v,'وہ','اس نے')} ${v.did}`],
  ['PRF.1SG',v=>`I have ${v.done}`,v=>`${NE(v,'میں','میں نے')} ${v.did} ${v.ne?'ہے':'ہوں'}`],['PLPF.1SG',v=>`I had ${v.done}`,v=>`${NE(v,'میں','میں نے')} ${v.did} تھا`],['IPF.1SG',v=>`I used to ${v.e}`,v=>`میں ${v.used||v.did} کرتا تھا`],['WAS',v=>`I was ${v.ing} (then)`,v=>`میں ${v.stem} رہا تھا`],
  ['SBJV.1SG',v=>`I should ${v.e}, let me ${v.e}`,v=>`میں ${v.may}`],['PCOND.1SG',v=>`I would have ${v.done}`,v=>`${NE(v,'میں','میں نے')} ${v.did} ہوتا`],['NEG.PRS.1SG',v=>`I do not ${v.e}`,v=>`میں نہیں ${v.stem}تا`],['NEG.PST.1SG',v=>`I did not ${v.e}`,v=>`${NE(v,'میں','میں نے')} نہیں ${v.did}`],
  ['GRDV',v=>`has to ${v.e}`,v=>`${v.ur} ہے`],['DOER',v=>`the one who ${v.es}`,v=>`${v.of} والا`],['FOR',v=>`for ${v.ing}`,v=>`${v.of} کے لیے`],['START',v=>`I started ${v.ing}`,v=>`میں ${v.of} لگا`],['CAN',v=>`I can ${v.e}`,v=>`میں ${v.stem} سکتا ہوں`],['CAUSE',v=>`to make someone ${v.e}`,v=>v.make],
];
const row=(b,[e,ing,past,done,es],[ur,stem,order,may,did,make],more={})=>({b,e,ing,past,done,es,ur,stem,order,may,did,make,of:ur.replace(/ا$/,'ے'),ne:true,...more});
const LIST=[
  row('kunińg',['eat','eating','ate','eaten','eats'],['کھانا','کھا','کھاؤ','کھاؤں','کھایا','کھلانا']),
  row('binińg',['hear','hearing','heard','heard','hears'],['سننا','سن','سنو','سنوں','سنا','سنانا']),
  row('hunnińg',['look','looking','looked','looked','looks'],['دیکھنا','دیکھ','دیکھو','دیکھوں','دیکھا','دکھانا']),
  row('bannińg',['come','coming','came','come','comes'],['آنا','آ','آؤ','آؤں','آیا','آنے پر لگانا'],{ne:false}),
  row('laggińg',['climb','climbing','climbed','climbed','climbs'],['چڑھنا','چڑھ','چڑھو','چڑھوں','چڑھا','چڑھانا'],{ne:false}),
  row('dannińg',['take away','taking away','took away','taken away','takes away'],['لے جانا','لے جا','لے جاؤ','لے جاؤں','لے گیا','لے جانے پر لگانا'],{ne:false,used:'لے جایا'}),
  row('xácińg',['sleep','sleeping','slept','slept','sleeps'],['سونا','سو','سو جاؤ','سوؤں','سویا','سلانا'],{ne:false}),
  row('baş mannińg',['get up','getting up','got up','got up','gets up'],['اٹھنا','اٹھ','اٹھو','اٹھوں','اٹھا','اٹھانا'],{ne:false}),
  row('maxxińg',['laugh','laughing','laughed','laughed','laughs'],['ہنسنا','ہنس','ہنسو','ہنسوں','ہنسا','ہنسانا'],{ne:false}),
  row('hatińg',['bring','bringing','brought','brought','brings'],['لانا','لا','لاؤ','لاؤں','لایا','منگوانا'],{ne:false}),
  row('kannińg',['do','doing','did','done','does'],['کرنا','کر','کرو','کروں','کیا','کروانا']),
];
/* Answered on the page, and when: typed "khaya not kia" (the meaning, put right above),
   "hurefing", "dharefing" and "bash karfing". An answer given later stands over these. */
const SETTLED={'kunińg:PST.3SG':1,'hunnińg:CAUSE':'hurifińg','dannińg:CAUSE':'darifińg','baş_mannińg:CAUSE':'baş karifińg'},SETTLED_AT=Date.parse('2026-12-26T17:40:00+03:00');
/* The owner on the whole page of the other persons: it is right. A mark made later stands over it. */
const PERSONS_AT=Date.parse('2026-12-26T19:50:00+03:00');
/* 88 was typed "binefing", which is "to tell, to make hear". For "come" it is not clear. */
const ASK={'bannińg:CAUSE':'You typed “binefing”. That is the word for “make someone hear, tell”. Is it “barefing” for making someone come?'};
/* What the owner chose or typed in the phrases, the forms and the 96 questions. */
const OWNER=new Set([...confirmedForms,...ownerForms.map(f=>f[3].replace(/-/g,'')),...confirmedForms.filter(b=>/ok$/.test(b)).map(b=>b+'á'),'kuneva','kuńguŧ','kunoká','kunińgkin','bineva','bińguŧ','bareva','barsá uŧ','bassuŧ','bassunuŧ','bassusuŧ','bassuŧa','barsá assuŧ','barev','barosuŧ','bafara','batavaŧ','babo','bafa','bannińg keva','baroí','kunińgaŧí laggáŧ','kunifińg','xáciva','xácáŧ','karsá uŧ','kar','keva','kareŧ']);
function look(){
  const html=app('index.html'),detail=JSON.parse(app(readdirSync(APP).find(f=>/^lexdetail\..*\.json$/.test(f)))),data=buildTranslatorData(html,detail,parseUrduMeanings()),engine=loadBrahuiEngine(html),script=b=>engine.line(b,{sukun:false});
  const isVerb=e=>e[2].startsWith('v'),have=latin=>data.entries.some(e=>isVerb(e)&&e[0]===latin);
  const known=b=>{const at=data.entries.findIndex(e=>isVerb(e)&&e[0]===b);if(at<0)throw new Error('No verb '+b);
    const forms={};for(const[k,f]of Object.entries(data.verbs))if(k.startsWith(at+'|'))for(const[tag,[latin]]of Object.entries(f))forms[tag]??=latin;
    const rule=data.ruled.find(r=>r[0]===at);return{forms,rule:rule?conjugate(rule[1]):{}}};
  const main=known('mannińg');
  /** Every form of one verb: from the texts, or else by the regular endings. */
  const formsOf=b=>{const{forms,rule}=known(b),two=b.startsWith('baş ');return tag=>forms[tag]?[forms[tag],'text']:rule[tag]?[rule[tag],'rule']:two&&(main.forms[tag]||main.rule[tag])?['baş '+(main.forms[tag]||main.rule[tag]),'rule']:['','none']};
  return{script,have,formsOf};
}
const cell=(id,b,from,script)=>({id:'vf:'+id,b,s:b?script(b):'',from:b&&OWNER.has(b)?'owner':from});
export function verbs(){
  const{script,have,formsOf}=look();let no=0;
  return LIST.map(v=>{const{b,e:en,ur}=v;
    const get=formsOf(b);
    const plus=([latin,from],tail)=>latin?[latin+tail,from]:['','none'];
    const special={
      INF:()=>[b,'text'],NOW:()=>[plus(get('CVB'),' uŧ')[0],'rule'],WAS:()=>[plus(get('CVB'),' assuŧ')[0],'rule'],DOER:()=>plus(get('DOER'),'á'),FOR:()=>[caseOf(b,'','for')[0],'rule'],START:()=>[caseOf(b,'','in')[0]+' laggáŧ','rule'],CAN:()=>[b+' keva','rule'],
      CAUSE:()=>{const stem=b.replace(/ińg$/,''),base=b==='kannińg'?'kar':stem,made=[base+'ifińg',base+'fińg',base.replace(/(.)\1$/,'$1')+'fińg'].find(have);const typed=SETTLED[`${b.replace(/ /g,'_')}:CAUSE`];return typed?[typed,'owner']:made?[made,'text']:b==='kunińg'?['kunifińg','owner']:['','none']},
    };
    return{b,s:script(b),en,ur,forms:WAYS.map(([way,wen,wur])=>{const[latin,from]=(special[way]??(()=>get(way)))();const key=`${b.replace(/ /g,'_')}:${way}`;return{id:'vf:'+key,no:++no,way,en:wen(v),ur:wur(v),...(SETTLED[key]?{settled:SETTLED_AT}:{}),...(ASK[key]?{ask:ASK[key]}:{}),b:latin,s:latin?script(latin):'',from:latin&&OWNER.has(latin)?'owner':from}})};
  });
}
/* The other persons. The owner had read all eleven verbs with "I", and asked for these the same day. */
const WHO=[['2SG','you','تم','تم نے','ہو'],['3SG','he','وہ','اس نے','ہے'],['1PL','we','ہم','ہم نے','ہیں'],['2PL','you all','آپ لوگ','آپ لوگوں نے','ہیں'],['3PL','they','وہ لوگ','ان لوگوں نے','ہیں']];
const many=word=>word.replace(/یا$/,'ئے').replace(/ا$/,'ے');
const TENSES=[
  ['PRS','every day, or will','ہر روز / آئندہ',(v,w)=>`${w.en} ${w.one?v.es:v.e}`,(v,w)=>`${w.ur} ${v.stem}${w.one?'تا':'تے'} ${w.is}`],
  ['PST','past','ماضی',(v,w)=>`${w.en} ${v.past}`,(v,w)=>`${w.did(v)}`],
  ['PRF','has done','کر چکا',(v,w)=>`${w.en} ${w.one?'has':'have'} ${v.done}`,(v,w)=>`${w.did(v)} ${v.ne?'ہے':w.is}`],
  ['PLPF','had done','کیا تھا',(v,w)=>`${w.en} had ${v.done}`,(v,w)=>`${w.did(v)} ${v.ne||w.one?'تھا':'تھے'}`],
  ['IPF','used to','کیا کرتا تھا',(v,w)=>`${w.en} used to ${v.e}`,(v,w)=>`${w.ur} ${v.used||v.did} ${w.one?'کرتا تھا':'کرتے تھے'}`],
  ['NEG.PRS','does not','نہیں کرتا',(v,w)=>`${w.en} ${w.one?'does':'do'} not ${v.e}`,(v,w)=>`${w.ur} نہیں ${v.stem}${w.one?'تا':'تے'}`],
  ['NEG.PST','did not','نہیں کیا',(v,w)=>`${w.en} did not ${v.e}`,(v,w)=>w.did(v,'نہیں ')],
];
export function persons(){
  const{script,formsOf}=look();let no=0;
  return LIST.map(v=>{const get=formsOf(v.b);
    return{b:v.b,s:script(v.b),en:v.e,ur:v.ur,command:get('IMP')[0],forms:TENSES.flatMap(([tense,name,nameUr,en,ur])=>WHO.map(([who,wen,wur,ne,is])=>{
      const w={en:wen,ur:wur,is,one:who==='3SG',did:(x,not='')=>x.ne?`${ne} ${not}${x.did}`:`${wur} ${not}${who==='3SG'?x.did:many(x.did)}`},way=`${tense}.${who}`,[latin,from]=get(way),key=`${v.b.replace(/ /g,'_')}:${way}`,{id,...rest}=cell(`${v.b.replace(/ /g,'_')}:${way}`,latin,from,script);
      return{id,no:++no,way,group:`${name} · ${nameUr}`,en:en(v,w),ur:ur(v,w),...rest,settled:PERSONS_AT}}))}});
}
export const personsText=v=>'window.PERSONS='+JSON.stringify(v).replace(/\},\{"id"/g,'},\n{"id"')+';\n';
export const fileText=v=>'window.VERBS='+JSON.stringify(v).replace(/\},\{"id"/g,'},\n{"id"')+';\n';
if(process.argv[1]===import.meta.filename){const v=verbs();writeFileSync(path.join(HERE,'data/verb-list.js'),fileText(v));const who=persons();writeFileSync(path.join(HERE,'data/verb-persons.js'),personsText(who));const c={},d={};for(const x of who)for(const f of x.forms)d[f.from]=(d[f.from]||0)+1;console.log('persons',d);for(const x of v)for(const f of x.forms)c[f.from]=(c[f.from]||0)+1;console.log(v.length,'verbs',c);if(process.argv.includes('--show'))for(const x of v)console.log(x.b,'|',x.forms.map(f=>`${f.no} ${f.way}=${f.b||'—'}${{text:'✓',owner:'★',rule:'',none:''}[f.from]}`).join('  '))}
