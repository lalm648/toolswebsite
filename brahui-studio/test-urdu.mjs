import test from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';import path from 'node:path';import vm from 'node:vm';
import {urduGuesses,fileText} from './build_urdu.mjs';
const here=import.meta.dirname,read=f=>{const c={window:{}};vm.runInNewContext(readFileSync(path.join(here,'data',f),'utf8'),c);return c.window};
const W=read('studio-data.js').STUDIO.words,BY=Object.fromEntries(W.map(w=>[w.id,w])),G=urduGuesses();
test('the guesses file matches the dictionary and the Urdu list',()=>assert.equal(readFileSync(path.join(here,'data/urdu-guesses.js'),'utf8'),fileText(G),'run: node brahui-studio/build_urdu.mjs'));
test('every word offered is in the studio, and grammar labels are left out',()=>{assert.ok(Object.keys(G).length>3400);for(const id in G)assert.ok(BY[id],id);assert.equal(G['w-mas'],undefined);assert.equal(G['w-ta'],undefined)});
test('a word with no Urdu yet is offered with an empty guess',()=>{assert.equal(BY['w-kan-a'].e,'my; mine');assert.equal(G['w-kan-a'],'میرا');const none=Object.keys(G).filter(id=>!G[id]);assert.ok(none.length&&none.length<20,none.join(' '));assert.ok(none.every(id=>BY[id]))});
test('each meaning comes before second words for the same meaning',()=>{assert.equal(BY['w-badsha'].e,'king; bridegroom; owner');assert.equal(G['w-badsha'],'بادشاہ، دولہا، مالک، دلہا')});
test('hand-added everyday words are offered too',()=>assert.ok(Object.keys(G).some(id=>id.startsWith('seed-'))));
