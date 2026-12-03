import test from 'node:test';
import assert from 'node:assert/strict';
import {newSession, act, validSession} from '../src/session.js';
const step = (s, type, n, letter) => act(s,{type,letter},String(n),'2026-11-11T00:00:00Z');
test('demonstrated practice never becomes independent reading',()=>{
 let s=step(newSession('session'),'begin',1);
 for (const [i,letter] of [...'map'].entries()) s=step(s,'letter',i+2,letter);
 assert.equal(s.stage,'finishing'); assert.equal(s.reward,false);
 assert.ok(s.events.every(e=>e.answerExposed && e.purpose==='Practice'));
 s=step(s,'finish-audio','audio');
 s=step(s,'complete',5); assert.equal(s.reward,true); assert.ok(validSession(s));
 assert.deepEqual(step(s,'complete',6),s);
});
test('four mistakes reveal support, retries stay retries, and each position resets the count',()=>{
 let s=step(newSession('session'),'begin',1);
 for (let n=2;n<=4;n++) {
   s=step(s,'letter',n,'a');
   assert.equal(s.help,false);
 }
 s=step(s,'letter',5,'p');
 assert.equal(s.help,true); assert.equal(s.letters,'');
 s=step(s,'letter',6,'m'); assert.equal(s.events.at(-1).firstAttempt,false);
 assert.equal(s.events.at(-1).support,'highlighted-answer'); assert.equal(s.help,false);
 assert.equal(s.mistakes,0);
 s=step(s,'letter',7,'p'); assert.equal(s.help,false); assert.equal(s.mistakes,1);
});
test('event redelivery is idempotent and premature completion rejected',()=>{
 let s=step(newSession('session'),'begin',1);
 assert.deepEqual(step(s,'complete',2),s);
 s=step(s,'letter',3,'m'); assert.deepEqual(step(s,'letter',3,'a'),s);
});
test('reload retains support, attempts, and progress',()=>{
 let s=step(newSession('session'),'begin',1); s=step(s,'help',2); s=step(s,'letter',3,'p');
 const restored=JSON.parse(JSON.stringify(s)); assert.ok(validSession(restored));
 const next=step(restored,'letter',4,'m'); assert.equal(next.events.at(-1).support,'highlighted-answer');
 assert.equal(next.events.at(-1).firstAttempt,false);
});
test('invalid saved state rejected',()=>{
 assert.equal(validSession(null),false); assert.equal(validSession({...newSession('s'),letters:'xyz'}),false);
 assert.equal(validSession({...newSession('s'),stage:'done'}),false);
});

test('invalid multi-letter or empty responses cannot enter the event stream',()=>{
 const s=step(newSession('session'),'begin',1);
 for (const letter of ['', 'ma', 'x', undefined]) assert.deepEqual(step(s,'letter',2,letter),s);
});
