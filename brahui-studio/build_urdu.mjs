/*
  Builds data/urdu-guesses.js, the Urdu each word starts with in the Urdu tab:
    node brahui-studio/build_urdu.mjs
  Run it again when the dictionary or src/lib/data/brahui-urdu.ts changes. It needs
  no downloads, unlike build_data.py. A file rather than a server call, because the
  marking page also has to work when it is opened by double-click.

  These are the unchecked guesses. The owner's answers are in data/decisions.json.
*/
import {readFileSync,readdirSync,writeFileSync} from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import {buildTranslatorData} from '../src/lib/data/brahui-translator-data.ts';
import {parseUrduMeanings} from '../src/lib/data/brahui-urdu.ts';
import {urduForWord} from '../src/lib/tools/brahui-translate.ts';
const HERE=import.meta.dirname,APP=path.join(HERE,'../public/brahui');

export function urduGuesses(){
  const app=f=>readFileSync(path.join(APP,f),'utf8'),lists=parseUrduMeanings();
  /* The site's own word list, so the tab offers exactly the words the translator has. */
  const {entries,urdu}=buildTranslatorData(app('index.html'),JSON.parse(app(readdirSync(APP).find(f=>/^lexdetail\..*\.json$/.test(f)))),lists);
  const box={window:{}};vm.runInNewContext(readFileSync(path.join(HERE,'data/studio-data.js'),'utf8'),box);
  const seeds=new Map(box.window.STUDIO.words.filter(w=>w.id.startsWith('seed-')).map(w=>[w.b.replace(/[-=]/g,'').replace(/\.(?=\S)/g,' '),w.id]));
  const out={};
  for(const [latin,,pos,gloss,,,,id] of entries){
    const key=id||seeds.get(latin);if(!key||id.startsWith('w-b34-'))continue; // Bray 1934 is not on the marking page
    const found=urduForWord(urdu,latin,pos,gloss);
    /* One word for every meaning first: the site shows only the first three. */
    out[key]=[...new Set([...found.map(u=>u[0]),...found.flatMap(u=>u.slice(1))])].join('، ');
  }
  return out;
}
export const fileText=g=>'window.URDU='+JSON.stringify(g)+';\n';
if(process.argv[1]===import.meta.filename){const g=urduGuesses();writeFileSync(path.join(HERE,'data/urdu-guesses.js'),fileText(g));const v=Object.values(g);console.log(`${v.length} words, ${v.filter(Boolean).length} with a guess`)}
