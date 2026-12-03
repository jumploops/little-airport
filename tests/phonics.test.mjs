import test from 'node:test';
import assert from 'node:assert/strict';
import { stat, readFile } from 'node:fs/promises';
import { MISSIONS } from '../src/missions.js';
import { soundGroups, wordSoundSteps, letterSoundSteps, letterCallout } from '../src/phonics.js';
import { letterBank, bankFor, newSession, act } from '../src/session.js';
import { restoreProgress, emptyProgress } from '../src/progress.js';

test('all sound models reconstruct their word with contiguous letter coverage and shipped audio',async()=>{
 const paths=new Set();
 for(const m of MISSIONS) {
  const groups=soundGroups(m.word);
  assert.equal(groups.map(g=>g.letters).join(''),m.word);
  assert.deepEqual(groups.flatMap(g=>g.positions),[...m.word].map((_,i)=>i));
  for(const g of groups) paths.add(g.url);
 }
 for(const path of paths) assert.ok((await stat(new URL(`../public${path}`,import.meta.url))).size>500);
 assert.ok((await stat(new URL('../public/fonts/Andika-Regular.ttf',import.meta.url))).size>100000);
});
test('digraphs, doubled letters, x and vowel variants have explicit models',()=>{
 assert.equal(letterCallout('mat','a',1).group.url,'/audio/a.mp3');
 assert.equal(letterCallout('pin','i',1).group.url,'/audio/i.mp3');
 assert.deepEqual(soundGroups('book').map(g=>g.sound),['b','oo-book','k']);
 assert.deepEqual(soundGroups('boot').map(g=>g.sound),['b','oo','t']);
 assert.deepEqual(soundGroups('coat').map(g=>g.letters),['c','oa','t']);
 assert.deepEqual(soundGroups('egg').map(g=>g.letters),['e','gg']);
 assert.deepEqual(soundGroups('sock').map(g=>g.sound),['s','o','k']);
 assert.deepEqual(soundGroups('ball').map(g=>g.sound),['b','aw','l']);
 assert.equal(letterCallout('jet','j',0).group.url,'/audio/j.mp3');
 assert.equal(letterCallout('book','o',2).group.sound,'oo-book');
 assert.equal(letterCallout('coat','a',2).group.sound,'oa');
});
test('no bank is in first-occurrence word order across all missions and many seeds',()=>{
 for(const m of MISSIONS) for(let seed=0;seed<500;seed++) {
  const bank=letterBank(m.word,String(seed));
  assert.notEqual(bank.join(''),[...new Set(m.word)].join(''),`${m.word}: ${seed}`);
  assert.deepEqual([...bank].sort(),[...new Set(m.word)].sort());
 }
});
test('restoring an ordered bank fixes future presentation, not historical alternatives',()=>{
 const session={...newSession('s','coral','jet'),bank:['j','e','t']};
 session.events=[{id:'old',alternatives:['j','e','t']}];
 const restored=restoreProgress({...emptyProgress(),session});
 assert.notDeepEqual(restored.session.bank,['j','e','t']);
 assert.deepEqual(restored.session.events[0].alternatives,['j','e','t']);
 const next=act(restored.session,{type:'begin'},'next');
 assert.deepEqual(next.events.at(-1).alternatives,bankFor(next));
});
test('sound-model outcome records support without independent reading credit',()=>{
 const s=act(newSession('s'),{type:'sound-model',audioVersion:'sound-model-v1',completed:true},'audio');
 assert.equal(s.stage,'teach');assert.equal(s.events[0].completed,true);
 assert.equal(s.events[0].answerExposed,true);assert.equal(s.reward,false);
});

test('mat models sounds then the word; tapping a plays only its short-a clip',()=>{
 assert.deepEqual(wordSoundSteps('mat').map(s=>s.url || s.text),['/audio/m.mp3','/audio/a.mp3','/audio/t.mp3','mat']);
 assert.deepEqual(letterSoundSteps('mat','a',1),[{url:'/audio/a.mp3',positions:[1]}]);
 for(const m of MISSIONS) for(const [i,letter] of [...m.word].entries()) {
   const steps=letterSoundSteps(m.word,letter,i);
   assert.equal(steps.length,1);
   assert.equal(steps[0].text,undefined);
 }
});
