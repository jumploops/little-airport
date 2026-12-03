import test from 'node:test';
import assert from 'node:assert/strict';
import { createAudioPlayer } from '../src/audio.js';
function fakeEnv() {
 const spoken=[];
 const env={SpeechSynthesisUtterance:class {constructor(text){this.text=text;}},speechSynthesis:{cancel(){},getVoices:()=>[],speak(u){spoken.push(u);}},AudioContext:class{state='running';}};
 return {env,spoken};
}
test('speech runs in sequence and cancellation settles without playing remaining letters',async()=>{
 const {env,spoken}=fakeEnv(),player=createAudioPlayer(env);
 const finished=player.play([{text:'jay'},{text:'ee'},{text:'tee'}]);
 await Promise.resolve();
 assert.equal(spoken[0].text,'jay');spoken[0].onend();await Promise.resolve();
 assert.equal(spoken[1].text,'ee');player.stop();
 assert.equal(await finished,false);assert.equal(spoken.length,2);
});
test('a replacement cancels old playback without stale callbacks advancing it',async()=>{
 const {env,spoken}=fakeEnv(),player=createAudioPlayer(env);
 const old=player.play([{text:'old'},{text:'must not play'}]);await Promise.resolve();
 const latest=player.play([{text:'new'}]);await Promise.resolve();
 spoken[0].onend();spoken[1].onend();
 assert.equal(await old,false);assert.equal(await latest,true);
 assert.deepEqual(spoken.map(u=>u.text),['old','new']);
});
test('missing speech and failed sound download return failure rather than hang',async()=>{
 assert.equal(await createAudioPlayer({}).play([{text:'hello'}]),false);
 const {env}=fakeEnv();env.fetch=async()=>({ok:false});
 assert.equal(await createAudioPlayer(env).play([{url:'/missing.mp3'}]),false);
});
test('a stale clip ending cannot detach the replacement clip from cancellation',async()=>{
 const sources=[];
 const env={fetch:async()=>({ok:true,arrayBuffer:async()=>new ArrayBuffer(8)}),AudioContext:class{
  state='running';destination={};decodeAudioData=async()=>({duration:1});
  createBufferSource(){const source={connect(){},start(){},stopped:false,stop(){this.stopped=true;}};sources.push(source);return source;}
 }};
 const player=createAudioPlayer(env);
 const first=player.play([{url:'/first.mp3'}]);
 await new Promise(resolve=>setImmediate(resolve));
 const second=player.play([{url:'/second.mp3'}]);
 await new Promise(resolve=>setImmediate(resolve));
 sources[0].onended();player.stop();
 assert.equal(sources[1].stopped,true);
 assert.equal(await first,false);assert.equal(await second,false);
});
test('final sound ends before the full word starts, and word ending settles playback',async()=>{
 const {env,spoken}=fakeEnv();const sources=[];
 env.fetch=async()=>({ok:true,arrayBuffer:async()=>new ArrayBuffer(8)});
 env.AudioContext=class{state='running';destination={};decodeAudioData=async()=>({});createBufferSource(){const s={connect(){},start(){},stop(){}};sources.push(s);return s;}};
 const player=createAudioPlayer(env);let finished=false;
 const pending=player.play([{url:'/audio/p-single.wav',continueOnError:true},{text:'map'}]).then(ok=>{finished=true;return ok;});
 await new Promise(r=>setImmediate(r));assert.equal(spoken.length,0);assert.equal(finished,false);
 sources[0].onended();await new Promise(r=>setImmediate(r));
 assert.equal(spoken[0].text,'map');assert.equal(finished,false);
 spoken[0].onend();assert.equal(await pending,true);
});
test('missing final clip still attempts the full word',async()=>{
 const {env,spoken}=fakeEnv();env.fetch=async()=>({ok:false});
 const player=createAudioPlayer(env);
 const pending=player.play([{url:'/missing.wav',continueOnError:true},{text:'map'}]);
 await new Promise(r=>setImmediate(r));assert.equal(spoken[0].text,'map');spoken[0].onend();
 assert.equal(await pending,false);
});
