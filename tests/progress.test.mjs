import test from 'node:test';
import assert from 'node:assert/strict';
import { MISSIONS, REWARDS } from '../src/missions.js';
import { act, newSession, validSession, letterBank } from '../src/session.js';
import { emptyProgress, restoreProgress, selectMission, updateSession, unfinished, allSessions } from '../src/progress.js';

function finish(data, missionId, sessionId) {
  let next = selectMission(data, missionId, sessionId);
  let s = act(next.session, {type:'begin'}, `${sessionId}-begin`);
  for (const [i, letter] of [...MISSIONS.find(m=>m.id===missionId).word].entries()) s = act(s, {type:'letter', letter}, `${sessionId}-${i}`);
  s = act(s, {type:'finish-audio'}, `${sessionId}-audio`);
  s = act(s, {type:'complete'}, `${sessionId}-complete`);
  return updateSession(next,s);
}
function legacySession() {
  return { id:'legacy', version:'map-mission-v1', plane:'blue', stage:'build', letters:'m', events:[{id:'original-event',type:'letter',response:'m',answerExposed:true,purpose:'Practice',support:'previous-demonstration'}], reward:false, help:true, mistakes:1, attempts:1 };
}

test('every job completes with its own target, event provenance and collectible',()=>{
  let data = emptyProgress();
  for (const m of MISSIONS) {
    data = finish(data,m.id,`session-${m.id}`);
    assert.equal(data.session.letters,m.word);
    assert.ok(validSession(data.session));
    assert.ok(data.session.events.every(e=>e.word===m.word && e.missionVersion===m.version && e.answerExposed));
    assert.ok(data.session.events.every(e=>e.alternatives.join('')===data.session.bank.join('')));
    assert.ok(data.collection.includes(m.reward));
  }
  assert.equal(data.collection.length,MISSIONS.length);
  assert.equal(allSessions(data).length,MISSIONS.length);
  assert.deepEqual(restoreProgress(JSON.parse(JSON.stringify(data))),data);
});

test('switching jobs and reloading preserve partial letters and help',()=>{
  let data = selectMission(emptyProgress(),'cap','cap-session');
  data = updateSession(data,act(data.session,{type:'begin'},'begin'));
  data = updateSession(data,act(data.session,{type:'letter',letter:'c'},'c'));
  data = updateSession(data,act(data.session,{type:'help'},'help'));
  const before = structuredClone(data.session);
  data = selectMission(data,'bag','bag-session');
  assert.deepEqual(unfinished(data,'cap'),before);
  data = restoreProgress(JSON.parse(JSON.stringify(data)));
  data = selectMission(data,'cap','unused-new-id');
  assert.deepEqual(data.session,before);
  assert.equal(data.history.length,1);
  assert.equal(data.history[0].missionId,'bag');
  data = selectMission(data,'cap','also-unused');
  assert.equal(data.history.length,1);
});

test('replaying preserves distinct sessions but never duplicates the reward',()=>{
  let data = finish(emptyProgress(),'bag','first');
  data = finish(data,'bag','second');
  assert.deepEqual(data.collection,['baggage-cart']);
  assert.equal(data.history[0].id,'first');
  assert.equal(data.session.id,'second');
  assert.equal(allSessions(data).filter(s=>s.reward).length,2);
});

test('previous save upgrades collection without rewriting evidence or parent notes',()=>{
  const previous = {session:legacySession(),collection:['coral','blue'],history:[],notes:[{id:'note',at:'2026-11-11',text:'Needed help'}]};
  const data = restoreProgress(previous);
  assert.deepEqual(data.collection,['plane-coral','plane-blue']);
  assert.deepEqual(data.session,previous.session);
  assert.deepEqual(data.notes,previous.notes);
  assert.equal(data.schemaVersion,2);
  assert.deepEqual(previous.collection,['coral','blue']);
  let s = act(data.session,{type:'letter',letter:'a'},'a');
  s = act(s,{type:'letter',letter:'p'},'p');
  s = act(s,{type:'finish-audio'},'audio');
  s = act(s,{type:'complete'},'finish');
  assert.ok(validSession(s));
  assert.equal(s.events[1].missionVersion,'map-mission-v1');
  assert.equal(s.events[1].firstAttempt,false);
  assert.equal(s.events[1].support,'highlighted-answer');
  const completed = updateSession(data,s);
  assert.deepEqual(completed.collection,['plane-coral','plane-blue']);
});

test('legacy unfinished blue-plane reward remains blue after completion',()=>{
  let data=restoreProgress({session:legacySession(),collection:[],history:[],notes:[]});
  for (const letter of ['a','p']) data=updateSession(data,act(data.session,{type:'letter',letter},letter));
  data=updateSession(data,act(data.session,{type:'finish-audio'},'audio'));
  data=updateSession(data,act(data.session,{type:'complete'},'finish'));
  assert.deepEqual(data.collection,['plane-blue']);
});

test('unknown versions and damaged saves are rejected rather than silently reset',()=>{
  for (const bad of [null,{}, {...emptyProgress(), schemaVersion:3}, {...emptyProgress(),collection:['unknown']}, {...emptyProgress(),session:{...newSession('s'),version:'future-version'}}, {...emptyProgress(),notes:[null]}]) {
    assert.throws(()=>restoreProgress(bad));
  }
  const s = newSession('same');
  assert.throws(()=>restoreProgress({...emptyProgress(),session:s,history:[s]}));
  assert.equal(validSession({...s,bank:['m','m','p']}),false);
  assert.equal(validSession({...s,bank:['m','a','x']}),false);
});

test('letter banks are stable per session and vary across sessions',()=>{
  for (const m of MISSIONS) {
    const arrangements = new Set();
    for (let i=0;i<20;i++) {
      const bank=letterBank(m.word,`session-${i}`);
      assert.deepEqual([...bank].sort(),[...new Set(m.word)].sort());
      assert.deepEqual(bank,letterBank(m.word,`session-${i}`));
      arrangements.add(bank.join(''));
    }
    // With two distinct letters only one non-word-order arrangement exists.
    if (new Set(m.word).size > 2) assert.ok(arrangements.size>1);
    else assert.equal(arrangements.size,1);
  }
});

test('mission and reward IDs are unique, and every job points at a collectible',()=>{
  assert.equal(new Set(MISSIONS.map(m=>m.id)).size,MISSIONS.length);
  assert.equal(new Set(REWARDS.map(r=>r.id)).size,REWARDS.length);
  for (const m of MISSIONS) assert.ok(REWARDS.some(r=>r.id===m.reward && r.missionId===m.id));
});
