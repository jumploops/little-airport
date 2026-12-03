import test from 'node:test';
import assert from 'node:assert/strict';
import {createWordCompletion,completionSteps} from '../src/completion.js';
import {newSession,act,validSession} from '../src/session.js';
import {emptyProgress,updateSession,restoreProgress} from '../src/progress.js';
function fixture(timeoutMs=100) {
 const calls=[],ready=[];let stops=0;
 const player={play(steps){let resolve;const promise=new Promise(r=>resolve=r);calls.push({steps,resolve});return promise;},stop(){stops++;}};
 const controller=createWordCompletion({player,onReady:(...args)=>ready.push(args),timeoutMs});
 return {controller,calls,ready,get stops(){return stops;}};
}
test('map and bell finish with exactly one final sound then the full word',()=>{
 assert.deepEqual(completionSteps('map').map(s=>s.url || s.text),['/audio/p-single.wav','map']);
 assert.deepEqual(completionSteps('bell').map(s=>s.url || s.text),['/audio/l.mp3','bell']);
 assert.deepEqual(completionSteps('bell')[0].positions,[2,3]);
});
test('hold the view until the sequence ends and ignore repeated starts',async()=>{
 const f=fixture();const pending=f.controller.start('s','map');
 assert.equal(f.controller.start('s','map'),pending);assert.equal(f.calls.length,1);assert.equal(f.ready.length,0);
 f.calls[0].resolve(true);await pending;
 assert.deepEqual(f.ready,[['s','played']]);
});
test('pause/exit cancel without advancing; resuming restarts the sequence safely',async()=>{
 const f=fixture();const first=f.controller.start('s','map');f.controller.cancel();
 assert.equal(await first,false);assert.deepEqual(f.ready,[]);
 const second=f.controller.start('s','map');f.calls[0].resolve(true);await Promise.resolve();
 assert.deepEqual(f.ready,[]);f.calls[1].resolve(true);await second;
 assert.deepEqual(f.ready,[['s','played']]);
});
test('muted completion advances immediately without audio',async()=>{
 const f=fixture();await f.controller.start('s','map',{muted:true});
 assert.equal(f.calls.length,0);assert.deepEqual(f.ready,[['s','muted']]);
});
test('muting midway stops the current sound and advances without stale callbacks',async()=>{
 const f=fixture();const sound=f.controller.start('s','map');f.controller.cancel();
 await f.controller.start('s','map',{muted:true});f.calls[0].resolve(true);await sound;
 assert.deepEqual(f.ready,[['s','muted']]);
});
test('failed and hung audio use bounded fallback only once',async()=>{
 const f=fixture(5);await f.controller.start('s','map');
 assert.deepEqual(f.ready,[['s','unavailable']]);assert.ok(f.stops>0);
 f.calls[0].resolve(true);await Promise.resolve();assert.equal(f.ready.length,1);
 const g=fixture();const failed=g.controller.start('t','bell');g.calls[0].resolve(false);await failed;
 assert.deepEqual(g.ready,[['t','unavailable']]);
});
test('reload preserves the completed word but cannot award a reward during playback',()=>{
 let s=act(newSession('s'),{type:'begin'},'begin');
 for(const letter of 'map')s=act(s,{type:'letter',letter},letter);
 assert.equal(s.stage,'finishing');assert.ok(validSession(s));
 assert.deepEqual(act(s,{type:'letter',letter:'p'},'duplicate-tap'),s);
 assert.deepEqual(act(s,{type:'complete'},'too-early'),s);
 let data=restoreProgress(JSON.parse(JSON.stringify(updateSession(emptyProgress(),s))));
 assert.equal(data.session.letters,'map');assert.deepEqual(data.collection,[]);
 const attempts=data.session.events.length;
 s=act(data.session,{type:'finish-audio',outcome:'played'},'audio');assert.equal(s.stage,'ready');
 assert.deepEqual(act(s,{type:'finish-audio'},'late-callback'),s);
 assert.equal(s.events.length,attempts+1);assert.equal(s.reward,false);
 s=act(s,{type:'complete'},'deliver');data=updateSession(data,s);
 assert.deepEqual(data.collection,['plane-coral']);
 assert.deepEqual(act(s,{type:'complete'},'repeat-delivery'),s);
});
