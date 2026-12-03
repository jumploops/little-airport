import test from 'node:test';
import assert from 'node:assert/strict';
import { MISSIONS, REWARDS, ZONES, getMission, getReward, catalogPage } from '../src/missions.js';
import { itemArt, rewardArt } from '../src/art.js';
import { act, newSession, validSession } from '../src/session.js';

const added = 'hat vest sock boot coat belt zip pin pen cup mug jug lid pot pan bun jam ham egg nut sun bug ant bee web fox hen pig dog cat van bus jet net box can bin mop rag log bed mat rug cot fan lamp book bell ball drum'.split(' ');
test('exactly 50 new unique words alongside the original four',()=>{
  assert.equal(MISSIONS.length,54);
  assert.equal(new Set(MISSIONS.map(m=>m.word)).size,54);
  assert.deepEqual(MISSIONS.filter(m=>m.zone!=='starter').map(m=>m.word).sort(),added.sort());
  assert.deepEqual(MISSIONS.filter(m=>m.zone==='starter').map(m=>m.id),['map','cap','bag','tag']);
  assert.equal(getMission('map').version,'map-mission-v2');
  for(const word of ['cap','bag','tag']) assert.equal(getMission(word).version,`${word}-mission-v1`);
});
test('every word has complete narration, an illustration and its own reward',()=>{
  for(const m of MISSIONS) {
    for(const field of ['word','title','place','intro','delivery','finished','action','version']) assert.ok(m[field]?.length,`${m.id}: ${field}`);
    assert.match(m.word,/^[a-z]{3,4}$/);
    assert.ok(ZONES.some(z=>z.id===m.zone));
    assert.ok(itemArt(m.word).includes('aria-hidden="true"'));
    assert.ok(rewardArt(getReward(m.reward)).length>50);
    assert.equal(getReward(m.reward).missionId,m.id);
  }
  assert.equal(REWARDS.filter(r=>r.type==='stamp').length,50);
});
test('area pages expose every mission and reward exactly once without more than six cards',()=>{
  for(const zone of ZONES) {
    const missions=MISSIONS.filter(m=>m.zone===zone.id);
    assert.equal(missions.length,zone.id==='starter'?4:10);
    for(const items of [missions,REWARDS.filter(r=>getMission(r.missionId).zone===zone.id)]) {
      const found=[];
      for(let i=0;i<catalogPage(items).pages;i++) {
        const page=catalogPage(items,i);
        assert.ok(page.items.length<=6);
        found.push(...page.items);
      }
      assert.deepEqual(found,items);
      assert.equal(catalogPage(items,-1).index,0);
      assert.equal(catalogPage(items,1000).index,catalogPage(items).pages-1);
    }
  }
  assert.deepEqual(catalogPage([]).items,[]);
});
test('repeated letters reuse one key and retain independent attempts by position',()=>{
  for(const word of ['boot','egg','bee','book','bell','ball']) {
    let s=act(newSession(word,'coral',word),{type:'begin'},'begin');
    assert.equal(s.bank.length,new Set(word).size);
    for(const [i,letter] of [...word].entries()) {
      s=act(s,{type:'letter',letter},String(i));
      assert.equal(s.events.at(-1).position,i);
      assert.equal(s.events.at(-1).firstAttempt,true);
      assert.ok(validSession(s));
    }
    assert.equal(s.stage,'finishing');
    assert.equal(s.letters,word);
    assert.ok(s.events.every(e=>e.answerExposed));
  }
});
