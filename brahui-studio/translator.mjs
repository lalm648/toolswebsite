/*
  The website's own translator, for the page translator.html, which has nothing else on it.
  The words, the grammar and the way a sentence is put together are the website's files, so what
  the owner checks here is what the website will say.
*/
import {readFileSync,readdirSync} from 'node:fs';
import path from 'node:path';
import {buildTranslatorData} from '../src/lib/data/brahui-translator-data.ts';
import {parseUrduMeanings,readCheckedUrdu} from '../src/lib/data/brahui-urdu.ts';
import {createTranslator} from '../src/lib/tools/brahui-translate.ts';
import {sentenceLines} from '../src/lib/tools/brahui-sentences.ts';
const APP=path.join(import.meta.dirname,'../public/brahui'),app=f=>readFileSync(path.join(APP,f),'utf8');
const translate=createTranslator(buildTranslatorData(app('index.html'),JSON.parse(app(readdirSync(APP).find(f=>/^lexdetail\..*\.json$/.test(f)))),parseUrduMeanings(),readCheckedUrdu(JSON.parse(readFileSync(path.join(import.meta.dirname,'data/decisions.json'),'utf8')))));
export function say(text,direction){
  if(!text.trim())return{sentences:[],words:[],missing:[],published:[]};
  const r=translate(text,direction);
  return{sentences:sentenceLines(r,r.words.map(w=>w.matches[0]),(r.read??direction)!=='brh'),read:r.read??'',missing:r.missing,published:r.phrases,
    words:r.words.map(w=>({source:w.source,options:w.matches.slice(0,4).map(({latin,script,english,urdu,note,audio})=>({latin,script,english,urdu,note,audio}))}))};
}
