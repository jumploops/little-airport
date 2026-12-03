// One owner for speech and sound playback: cancellation settles every pending operation.
export function createAudioPlayer(env = globalThis) {
  let context, activeSource, utterance, cancelPending, generation=0;
  const buffers = new Map();
  function stop() {
    generation++;
    const cancel=cancelPending; cancelPending=null; cancel?.();
    if(activeSource) { try {activeSource.stop();} catch {} activeSource=null; }
    env.speechSynthesis?.cancel(); utterance=null;
  }
  function unlock() {
    const AudioContext=env.AudioContext || env.webkitAudioContext;
    if(!context && AudioContext) context=new AudioContext();
    if(context?.state==='suspended') return context.resume();
    return Promise.resolve();
  }
  function load(url) {
    if(!buffers.has(url)) buffers.set(url,(async()=>{
      await unlock();
      if(!context) throw new Error('Sound playback unavailable');
      const response=await env.fetch(url);
      if(!response.ok) throw new Error('Missing sound');
      return context.decodeAudioData(await response.arrayBuffer());
    })().catch(error=>{buffers.delete(url);throw error;}));
    return buffers.get(url);
  }
  function speech(text, token) {
    if(token!==generation) return Promise.resolve(false);
    return new Promise(resolve=>{
      if(!env.speechSynthesis || !env.SpeechSynthesisUtterance) return resolve(false);
      let ended=false;
      const finish=ok=>{if(ended)return;ended=true;clearTimeout(timer);if(cancelPending===cancel)cancelPending=null;resolve(ok);};
      const cancel=()=>finish(false);
      const timer=setTimeout(()=>{finish(false);env.speechSynthesis.cancel();},Math.max(7000,text.length*130));
      cancelPending=cancel;
      utterance=new env.SpeechSynthesisUtterance(text); utterance.lang='en-US';utterance.rate=.76;
      const voice=env.speechSynthesis.getVoices().find(v=>v.lang==='en-US' && v.localService);
      if(voice) utterance.voice=voice;
      utterance.onend=()=>finish(true);utterance.onerror=()=>finish(false);
      try { env.speechSynthesis.speak(utterance); } catch { finish(false); }
    });
  }
  function clip(url, token) {
    return new Promise(resolve=>{
      let ended=false;
      const finish=ok=>{if(ended)return;ended=true;clearTimeout(timer);if(cancelPending===cancel)cancelPending=null;resolve(ok);};
      const cancel=()=>finish(false);
      const timer=setTimeout(()=>{finish(false);if(activeSource){try{activeSource.stop();}catch{}}},7000);
      cancelPending=cancel;
      load(url).then(buffer=>{
        if(ended || token!==generation) return finish(false);
        const source=context.createBufferSource();activeSource=source;source.buffer=buffer;source.connect(context.destination);
        source.onended=()=>{if(activeSource===source)activeSource=null;finish(true);};
        source.start();
      }).catch(()=>finish(false));
    });
  }
  async function play(steps, onStep=()=>{}) {
    stop(); const token=generation;
    try { await unlock(); } catch { return false; }
    let allPlayed=true;
    for(const step of steps) {
      if(token!==generation) return false;
      onStep(step);
      const ok=step.url ? await clip(step.url,token) : await speech(step.text,token);
      if(!ok) { allPlayed=false; if(!step.continueOnError || token!==generation) return false; }
    }
    return allPlayed && token===generation;
  }
  return {stop,play,unlock,preload:urls=>Promise.allSettled(urls.map(load))};
}
