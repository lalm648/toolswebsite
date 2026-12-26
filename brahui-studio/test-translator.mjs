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
