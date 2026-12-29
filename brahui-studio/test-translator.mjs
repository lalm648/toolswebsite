import test from 'node:test';import assert from 'node:assert/strict';import {spawn} from 'node:child_process';import {mkdtemp} from 'node:fs/promises';import os from 'node:os';import path from 'node:path';
import {say} from './translator.mjs';
test('a sentence comes back whole, in both scripts, with its words under it',()=>{const r=say('we eat','en');assert.equal(r.sentences.length,1);assert.equal(r.sentences[0].latin,'nan kunena');assert.match(r.sentences[0].script,/کُنینہ/);assert.equal(r.words.length,2);assert.match(r.words[1].options[0].note,/speaker confirmed/)});
test('a sentence with a word we do not have is not half translated: it says which word',()=>{const r=say('the computer is good','en');assert.equal(r.sentences[0].latin,'');assert.deepEqual(r.missing,['computer'])});
test('if is given both ways, and two sentences stay two',()=>{assert.match(say('if he comes I will go','en').sentences[0].other.latin,/^aga /);const two=say('he came. I went.','en').sentences;assert.equal(two.length,2);assert.match(two[0].latin,/\.$/)});
test('Brahui typed in the Urdu box is read as Brahui, and both answers are whole sentences',()=>{const r=say('نی انت کیسہ','ur');assert.equal(r.read,'brh');assert.equal(r.sentences[0].script,'تم کیا کرتے ہو');assert.equal(r.sentences[0].latin,'what do you do');assert.equal(say('میں جاتا ہوں','ur').read,'')});
test('Urdu and Brahui are read too, and nothing typed gives nothing',()=>{assert.equal(say('مجھے پیسے چاہیے','ur').sentences[0].latin,'kane zar bakár e');assert.match(say('dír','brh').sentences[0].latin,/water/);assert.deepEqual(say('  ','en'),{sentences:[],words:[],missing:[],published:[]})});
test('the page and the answer are served by the studio, and a mark on a sentence is kept',async()=>{
  const dir=await mkdtemp(path.join(os.tmpdir(),'studio-')),P=4392,U=`http://localhost:${P}`,sv=spawn(process.execPath,[path.join(import.meta.dirname,'server.mjs')],{env:{...process.env,PORT:P,STUDIO_REC:path.join(dir,'rec'),STUDIO_DEC:path.join(dir,'dec.json')}});
  try{await new Promise(r=>sv.stdout.once('data',r));const post=(p,o)=>fetch(U+p,{method:'POST',body:JSON.stringify(o)});
    assert.equal((await fetch(U+'/translator.html')).status,200);
    assert.equal((await(await post('/api/translate',{text:'we eat',direction:'en'})).json()).sentences[0].latin,'nan kunena');
    assert.equal((await post('/api/translate',{text:'x',direction:'fr'})).status,400);
    assert.equal((await post('/api/translate',{text:'a '.repeat(400),direction:'en'})).status,400);
    await post('/api/decisions',{'g:t:en:we eat':{v:'right',a:'',q:'nan kunena',t:1}});assert.equal((await(await fetch(U+'/api/state')).json()).decisions['g:t:en:we eat'].v,'right');
  }finally{sv.kill()}});
test('every page has the shared header and style, a name for each control, and nothing fetched from elsewhere',async()=>{const{readFile}=await import('node:fs/promises'),read=f=>readFile(path.join(import.meta.dirname,f),'utf8');
  const[top,css]=await Promise.all(['studio-top.js','studio.css'].map(read)),colours=new Set([...css.matchAll(/(--[a-z0-9-]+):/g)].map(m=>m[1])),drawn=new Set([...top.matchAll(/symbol id="(i-[a-z]+)"/g)].map(m=>m[1]));
  for(const[file,name,extra]of[['translator.html','translate',['translator.css','translator-page.js']],['review.html','words',[]],['verbs.html','verbs',[]],['record.html','record',[]],['check.html','check',[]]]){
    const html=await read(file),all=[html,...await Promise.all(extra.map(read))].join('\n');
    assert.ok(html.includes('href="studio.css"')&&html.includes(`src="studio-top.js" data-page="${name}"`),file);
    // Only the studio's own address, for a page opened by double-click.
    for(const[url]of all.matchAll(/https?:\/\/[^"'`\s<]+/g))assert.match(url,/^http:\/\/localhost:4310\//,file);
    for(const[,c]of all.matchAll(/var\((--[a-z0-9-]+)\)/g))assert.ok(colours.has(c),`${file}: ${c}`);
    const ids=new Set([...all.matchAll(/\bid="([^"$]+)"/g)].map(m=>m[1]));for(const[,id]of all.matchAll(/\$\('#([a-z0-9]+)'\)/g))assert.ok(ids.has(id),`${file}: #${id}`);
    for(const[,id]of all.matchAll(/#(i-[a-z]+)"/g))assert.ok(drawn.has(id),`${file}: ${id}`);
    for(const[,open,inner]of html.matchAll(/<button([^>]*)>([\s\S]*?)<\/button>/g))assert.ok(/aria-label="[^"]+"/.test(open)||/id="bulk"/.test(open)||inner.replace(/<svg[\s\S]*?<\/svg>/g,'').replace(/<[^>]+>/g,'').trim(),`${file}: ${open}`)}});
