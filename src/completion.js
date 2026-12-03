import { letterSoundSteps } from './phonics.js';
export function completionSteps(word) {
  return [...letterSoundSteps(word, word.at(-1), word.length-1).map(step=>({...step,continueOnError:true})),
    {text:word,positions:[...word].map((_,i)=>i)}];
}
// Separate saved completion from playback: cancellation never discards an answer or advances UI.
export function createWordCompletion({player,onReady,onStep=()=>{},timeoutMs=15000}) {
  let current=null;
  function cancel() {
    const task=current; current=null;
    if(task) {clearTimeout(task.timer);player.stop();task.resolve(false);}
  }
  function start(sessionId,word,{muted=false}={}) {
    if(current?.sessionId===sessionId) return current.promise;
    cancel();
    let resolve;
    const promise=new Promise(done=>{resolve=done;});
    const task={sessionId,promise,resolve,timer:null};current=task;
    function finish(outcome) {
      if(current!==task) return;
      current=null;clearTimeout(task.timer);
      player.stop();
      onReady(sessionId,outcome);
      resolve(true);
    }
    if(muted) {finish('muted');return promise;}
    task.timer=setTimeout(()=>finish('unavailable'),timeoutMs);
    try {
      Promise.resolve(player.play(completionSteps(word),step=>{
        if(current===task) onStep(step);
      })).then(ok=>finish(ok?'played':'unavailable'),()=>finish('unavailable'));
    } catch {finish('unavailable');}
    return promise;
  }
  return {start,cancel};
}
