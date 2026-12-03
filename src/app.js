import { MISSIONS, REWARDS, ZONES, catalogPage, getMission, getReward } from './missions.js';
import { act, missionFor, bankFor } from './session.js';
import { emptyProgress, restoreProgress, allSessions, unfinished, selectMission, updateSession } from './progress.js';
import { itemArt, rewardArt } from './art.js';
import { AUDIO_VERSION, soundGroups, wordSoundSteps, letterSoundSteps } from './phonics.js';
import { createAudioPlayer } from './audio.js';
import { createWordCompletion } from './completion.js';

const app = document.querySelector('#app');
const KEY = 'little-airfield-v1';
let data = emptyProgress();
let view = 'home', paused = false, muted = false, busy = false, saveFailed = false;
let feedback = '', idleTimer, unlockTimer, gateReturn = 'home', unreadableSave = null;
let rewardDetail = null;
const audioPlayer=createAudioPlayer();
const completion=createWordCompletion({player:audioPlayer,onStep:highlight,onReady:(sessionId,outcome)=>{
  if(data.session?.id!==sessionId || data.session.stage!=='finishing' || view!=='mission' || paused) return;
  busy=false;clearHighlight();audioNotice=outcome==='unavailable' ? 'Audio was unavailable. Your word is saved.' : '';
  transition({type:'finish-audio',outcome});
}});
function finishWord() {
  if(data.session?.stage!=='finishing') return;
  busy=true; render();
  return completion.start(data.session.id,missionFor(data.session).word,{muted});
}
let lessonPlaying=false, audioNotice='', audioRun=0;
const browsing = {home:{zone:'starter',page:0},hangar:{zone:'starter',page:0}};
const audioAvailable = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
const id = () => crypto.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`;
const escape = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
try {
  const raw = localStorage.getItem(KEY);
  if (raw) {
    try { data = restoreProgress(JSON.parse(raw)); }
    catch { unreadableSave = raw; }
  }
} catch { saveFailed = true; }
function save() {
  if (unreadableSave !== null) return;
  try { localStorage.setItem(KEY, JSON.stringify(data)); saveFailed = false; }
  catch { saveFailed = true; }
}
function clearHighlight() {
  app.querySelectorAll('.sound-active').forEach(el=>el.classList.remove('sound-active'));
}
function stopAudio() {
  audioRun++; completion.cancel(); lessonPlaying=false; audioPlayer.stop(); clearHighlight();
}
function highlight(step) {
  clearHighlight();
  for(const position of step.positions || []) app.querySelectorAll(`[data-position="${position}"]`).forEach(el=>el.classList.add('sound-active'));
}
async function speak(text) {
  stopAudio();
  if(muted || !text) return false;
  return audioPlayer.play([{text}]);
}
async function playLesson() {
  stopAudio();
  if(muted || !data.session) return;
  const sessionId=data.session.id, run=audioRun;
  const m=missionFor(data.session);
  busy=false;clearTimeout(unlockTimer);lessonPlaying=true;audioNotice='';
  const steps=[{text:`${m.intro} This word is ${m.word}. Listen to the sounds.`},
    ...wordSoundSteps(m.word)];
  render();
  const ok=await audioPlayer.play(steps,highlight);
  if(run!==audioRun || data.session?.id!==sessionId) return;
  lessonPlaying=false;clearHighlight();
  audioNotice=ok ? '' : 'Sound could not play. Tap Hear sounds to try again, or ask your grown-up.';
  transition({type:'sound-model',audioVersion:AUDIO_VERSION,completed:ok});
}
function narratePrompt() {
  if(view==='mission' && data.session?.stage==='finishing') return finishWord();
  if(view==='mission' && data.session?.stage==='teach') return playLesson();
  return speak(prompt());
}
function prompt() {
  if (view === 'home') return `Welcome to Little Airfield. Choose an airport area, then pick a job. You are exploring ${ZONES.find(z => z.id === browsing.home.zone).name}.`;
  if (view === 'hangar') return 'Welcome to your hangar. Tap one of your treasures to take a closer look. Choose an airport job to collect something new.';
  if (view !== 'mission' || !data.session) return '';
  const m = missionFor(data.session);
  return {
    teach: `${m.intro} This word is ${m.word}. Look at the letters. Let’s build ${m.word} together.`,
    build: data.session.help ? 'Find the glowing letter. Tap it to add it to the word.' : `Let’s build ${m.word}. Tap the letters in order. You can ask for help.`,
    ready: `You built ${m.word}! ${m.delivery} Tap the big button when you are ready.`,
    done: `${m.finished} You earned ${getReward(data.session.version === 'map-mission-v1' ? `plane-${data.session.plane}` : m.reward).name} for your hangar.`,
  }[data.session.stage];
}
function header() {
  return `<header><button class="brand" data-action="home" aria-label="Little Airfield home"><span class="brand-icon">✈</span> little airfield<span class="brand-dot">●</span></button><div class="header-actions"><button class="quiet" data-action="hangar">My hangar <span class="count">${data.collection.length}</span></button><button class="parent-link" data-action="parent">Grown-ups ↗</button></div></header>`;
}
function areaPicker(kind) {
  const selected = browsing[kind].zone;
  return `<nav class="area-picker" aria-label="Airport areas">${ZONES.map(z=>`<button data-action="area" data-zone="${z.id}" aria-pressed="${z.id === selected}"><span aria-hidden="true">${z.icon}</span><strong>${z.name}</strong></button>`).join('')}</nav>`;
}
function pager(page) {
  if (page.pages === 1) return '';
  return `<nav class="catalog-pager" aria-label="More adventures"><button class="tool" data-action="page" data-page="${page.index-1}" ${page.index === 0 ? 'disabled' : ''}>← Back</button><span role="status">${page.index+1} / ${page.pages}</span><button class="tool" data-action="page" data-page="${page.index+1}" ${page.index+1 === page.pages ? 'disabled' : ''}>More →</button></nav>`;
}
function home() {
  const current = data.session && data.session.stage !== 'done' ? data.session : null;
  const completed = MISSIONS.filter(m => allSessions(data).some(s => missionFor(s).id === m.id && s.reward)).length;
  const page = catalogPage(MISSIONS.filter(m => m.zone === browsing.home.zone), browsing.home.page);
  return `<main class="home airport-home">
    <div class="intro"><span class="eyebrow">SMALL WORDS. BIG ADVENTURES.</span><h1>Our airport needs you.</h1><p>${MISSIONS.length} little jobs. Six places to explore.</p></div>
    ${current ? `<button class="resume-banner" data-action="resume"><span>▶</span><span><small>YOUR ADVENTURE IS WAITING</small><strong>Continue: ${missionFor(current).title}</strong></span><span>→</span></button>` : ''}
    <div class="airport-route" aria-label="${completed} of ${MISSIONS.length} jobs completed"><span>DEPARTURES</span><span>${completed} / ${MISSIONS.length} jobs explored</span><span class="route-line"></span><span>✈</span></div>
    ${areaPicker('home')}
    <div class="job-grid">${page.items.map((m, i) => {
      const saved = unfinished(data, m.id);
      const earned = data.collection.includes(m.reward);
      return `<button class="job-card ${m.color}" data-action="choose" data-mission="${m.id}" aria-label="${saved ? 'Continue' : 'Start'} ${m.title}">
        <span class="job-top"><span>${page.index * 6 + i + 1} / ${m.place}</span><span class="job-status">${saved ? 'In progress' : earned ? '✓ Visited' : 'Ready to explore'}</span></span>
        <div class="job-art">${itemArt(m.word)}<span class="job-stamp">${i === 0 ? '✈' : i === 1 ? '★' : i === 2 ? '↗' : '✓'}</span></div>
        <span class="job-bottom"><span><strong>${m.title}</strong><small>${saved ? 'Pick up where you left off' : `Collect: ${getReward(m.reward).name}`}</small></span><span class="round-arrow">→</span></span>
      </button>`;
    }).join('')}</div>${pager(page)}
    <div class="home-bottom"><span>☁ &nbsp; No rush. Every little helper belongs here.</span><button class="text-button" data-action="listen">◖)) Listen</button></div>
  </main>`;
}
function mission() {
  const s = data.session, m = missionFor(s), word = m.word;
  const step = {teach:1, build:2, finishing:2, ready:3, done:3}[s.stage];
  const rewardId = s.version === 'map-mission-v1' ? `plane-${s.plane}` : m.reward;
  const reward = getReward(rewardId);
  const wordArt = demonstration => `<div class="teaching-word word-length-${word.length}">${itemArt(word)}<span class="printed-word ${demonstration ? 'demonstration' : ''}" aria-label="${word}">${[...word].map((l,i)=>`<button class="model-letter" data-action="hear-letter" data-letter="${l}" data-position="${i}" aria-label="Hear the sound for ${l}">${l}</button>`).join('')}</span></div>`;
  let content = '';
  if (s.stage === 'teach') content = `<span class="eyebrow">${m.place.toUpperCase()} · LET’S LOOK TOGETHER</span><h1>${m.title}</h1><p>${m.intro}</p>${wordArt(true)}<div class="sound-groups" aria-label="Sound groups">${soundGroups(word).map(g=>`<span>${g.letters}</span>`).join('')}</div><p class="model-caption">Tap a letter to hear its sound. Listen, then build.</p><button class="tool" data-action="sound-model">◖)) Hear sounds</button><p class="audio-notice" role="status">${audioNotice || (lessonPlaying ? 'Listen to the letters and sounds…' : '')}</p><button class="primary" data-action="begin">Let’s build it <span>→</span></button>`;
  if (['build','finishing'].includes(s.stage)) content = `<span class="eyebrow">${m.title.toUpperCase()}</span><h1>Let’s build <span class="word-inline">${word}</span></h1><p>${s.stage==='finishing' ? 'Listen to your word.' : 'Tap a letter to put it in its place.'}</p>
    <div class="slots word-length-${word.length}" aria-label="${s.letters.length} of ${word.length} letters placed">${[...word].map((l,i)=>`<div data-position="${i}" class="slot ${i === s.letters.length ? 'current' : ''} ${i < s.letters.length ? 'filled' : ''}">${s.letters[i] || '<span>·</span>'}</div>`).join('')}</div>
    <div class="letter-bank bank-size-${bankFor(s).length}">${bankFor(s).map(l=>`<button class="letter ${s.help && l === word[s.letters.length] ? 'hint' : ''}" data-action="letter" data-letter="${l}" aria-label="Letter ${l}" ${busy || s.stage==='finishing' ? 'disabled' : ''}>${l}</button>`).join('')}</div>
    <div class="feedback" role="status">${s.stage==='finishing' ? 'Let’s hear it all together…' : audioNotice || (s.help ? 'Tap the glowing letter. We can do it together.' : feedback || 'Take your time. We’re here to help.')}</div>`;
  if (s.stage === 'ready') content = `<span class="eyebrow">READY TO HELP</span><h1>You built it!</h1>${wordArt(false)}<p>${m.delivery}</p>${audioNotice ? `<p class="audio-notice" role="status">${audioNotice}</p>` : ''}<button class="primary" data-action="complete">${m.action} <span>→</span></button>`;
  if (s.stage === 'done') content = `<span class="eyebrow">MISSION COMPLETE</span><h1>A little airport hero!</h1><div class="reward-plane arrival">${rewardArt(reward)}<span class="sticker">★</span></div><h2 class="reward-title">${reward.name}</h2><p>${m.finished}</p><div class="completion-actions"><button class="primary" data-action="home">Choose another job <span>→</span></button><button class="secondary" data-action="hangar">Visit my hangar</button></div><button class="text-button" data-action="home">All done for now</button>`;
  return `<main class="mission"><div class="mission-meta"><span>${m.place.toUpperCase()} / ${word.toUpperCase()}</span><div class="steps" aria-label="Step ${step} of 3">${[1,2,3].map(n=>`<i class="${n <= step ? 'active' : ''}"></i>`).join('')}</div><button class="text-button" data-action="pause">Ⅱ Pause</button></div><section class="activity">${content}</section><div class="mission-tools"><button class="tool" data-action="listen" ${s.stage==='finishing' ? 'disabled' : ''}>◖)) Hear again</button>${s.stage === 'build' ? '<button class="tool" data-action="sound-model">◖)) Hear sounds</button><button class="tool" data-action="help">✦ Help me</button>' : '<span class="reassurance">A little help goes a long way.</span>'}</div></main>`;
}
function hangar() {
  const visibleRewards = REWARDS.filter(r => (!r.legacy || data.collection.includes(r.id)) && getMission(r.missionId).zone === browsing.hangar.zone);
  const page = catalogPage(visibleRewards, browsing.hangar.page);
  return `<main class="hangar"><span class="eyebrow">YOUR LITTLE COLLECTION</span><h1>A place for your adventures.</h1><p>Every treasure is a job we finished together.</p>${areaPicker('hangar')}<div class="hangar-grid collection-grid">${page.items.map(r=>{
    const earned = data.collection.includes(r.id);
    return `<button class="hangar-card ${earned ? '' : 'uncollected'}" data-action="${earned ? 'reward' : 'choose'}" data-reward="${r.id}" data-mission="${r.missionId}" aria-label="${earned ? `Look at ${r.name}` : `Collect ${r.name}: ${getMission(r.missionId).title}`}">${rewardArt(r)}<strong>${r.name}</strong><span>${earned ? '✓ Yours to explore' : getMission(r.missionId).title + ' →'}</span></button>`;
  }).join('')}</div>${pager(page)}<button class="primary" data-action="home">Back to the airport <span>→</span></button></main>`;
}
function parent() {
  const sessions = allSessions(data), events = sessions.flatMap(s=>s.events);
  const attempts = events.filter(e=>e.type === 'letter');
  return `<main class="parent"><span class="eyebrow">AIRPORT JOBS · GROWN-UPS</span><h1>Little steps, together.</h1><p>${MISSIONS.length} demonstrated words across ${ZONES.length} airport areas. Sound groups are modeled before building. The model stays visible. These are supported word-building activities, not checks of independent reading or a chosen phonics curriculum.</p>
    <div class="stats"><div><strong>${sessions.filter(s=>s.reward).length}</strong>jobs completed</div><div><strong>${attempts.length}</strong>letter attempts</div><div><strong>${data.collection.length}</strong>airport treasures</div></div>
    <section class="parent-panel"><h2>Our airport jobs</h2>${ZONES.map(z=>`<details class="word-group"><summary>${z.icon} ${z.name} · ${MISSIONS.filter(m=>m.zone===z.id).length} words</summary><div class="event-list">${MISSIONS.filter(m=>m.zone===z.id).map(m=>{
      const played = sessions.filter(s=>missionFor(s).id === m.id);
      const letters = played.flatMap(s=>s.events).filter(e=>e.type === 'letter');
      return `<div><strong>${m.title} · ${m.word}</strong><span>${played.filter(s=>s.reward).length} completed · ${letters.length} attempts · ${letters.filter(e=>e.support === 'highlighted-answer').length} with highlighted help</span></div>`;
    }).join('')}</div></details>`).join('')}<p class="small">Counts describe participation. Every attempt follows a displayed model; none indicates mastery.</p></section>
    <section class="parent-panel"><h2>Before you play</h2><p class="small">Phonics sounds: <a href="https://phonicademy.com" target="_blank" rel="noopener">Phonicademy</a> · <a href="https://phonicademy.com/audio-license" target="_blank" rel="noopener">Audio license</a>. Reading font: Andika by SIL, Open Font License.</p><p>Test the voice and volume, then sit nearby. Each job models its word before building it. Sound clips use the Phonicademy examples; listen together to check pronunciation on your device. New letter patterns are not assessed. Four wrong attempts highlight the next letter; Help does this immediately.</p><button class="secondary" data-action="audio-test">◖)) Test narration</button>${audioAvailable ? '' : '<p role="status">Narration is unavailable. An adult will need to read the instructions, or use a browser with speech support.</p>'}<p class="small">Saved in this browser only. No microphone, accounts, AI calls, or cross-device sync.${saveFailed ? ' Storage is unavailable: this visit’s progress may be lost on reload.' : ''}</p>${unreadableSave !== null ? '<p role="alert">The previous save could not be read. It has been preserved. Export it before resetting; new play is temporary until you reset.</p><button class="secondary" data-action="export-original">Export original save</button>' : ''}</section>
    <section class="parent-panel"><h2>How did the playtest feel?</h2><form id="notes-form"><label for="note">Which jobs did they choose? Could they find help? What felt fun or frustrating?</label><textarea id="note" name="note" maxlength="2000" placeholder="Your observations…" required></textarea><button class="secondary" type="submit">Save observation</button></form><p role="status">${data.notes.length} observation${data.notes.length === 1 ? '' : 's'} saved.</p><div class="saved-notes">${data.notes.slice(-3).reverse().map(n=>`<blockquote>${escape(n.text)}</blockquote>`).join('')}</div></section>
    <section class="parent-panel"><h2>Recent attempts</h2><div class="event-list">${attempts.slice(-12).reverse().map(e=>`<div><strong>${e.correct ? 'Placed' : 'Tried'} “${escape(e.response || '?')}” in ${escape(e.word || 'map')}</strong><span>Position ${Number(e.position)+1} · ${e.support === 'highlighted-answer' ? 'highlighted help' : 'after demonstration'}</span></div>`).join('') || '<p>No letter attempts yet.</p>'}</div><div class="parent-buttons"><button class="secondary" data-action="export">Export observations</button><button class="text-button danger" data-action="reset">Reset local data</button></div></section><button class="primary" data-action="home">Back to the airfield</button></main>`;
}
function gate() {
  return `<main class="gate"><span class="eyebrow">GROWN-UPS ONLY</span><h1>A quick pause</h1><p>Ask your grown-up to type <strong>12</strong> to open the playtest notes.</p><form id="gate-form"><label for="gate-code">Grown-up code</label><input id="gate-code" name="code" inputmode="numeric" autocomplete="off" required><button class="primary">Open notes</button></form><button class="text-button" data-action="gate-back">Back to play</button><p id="gate-error" role="status"></p></main>`;
}
function render() {
  clearTimeout(idleTimer);
  const reward = getReward(rewardDetail);
  const overlay = paused ? `<div class="overlay" role="dialog" aria-modal="true" aria-label="Adventure paused"><div class="pause-card"><span class="pause-cloud">☁</span><h1>Take your time.</h1><p>Your adventure will be here.</p><button class="primary" data-action="unpause">▶ Keep playing</button><button class="text-button" data-action="home">Choose a different job</button></div></div>` : reward ? `<div class="overlay" role="dialog" aria-modal="true" aria-label="${reward.name}"><div class="pause-card reward-detail">${rewardArt(reward)}<span class="eyebrow">YOUR AIRPORT TREASURE</span><h1>${reward.name}</h1><p>You helped with: ${getMission(reward.missionId).title.toLowerCase()}.</p><button class="primary" data-action="close-reward">Back to my hangar</button><button class="text-button" data-action="choose" data-mission="${reward.missionId}">Play this job again</button></div></div>` : '';
  app.innerHTML = `${header()}${view === 'home' ? home() : view === 'mission' ? mission() : view === 'hangar' ? hangar() : view === 'parent' ? parent() : gate()}<footer><span>little airfield <span class="footer-star">✦</span> a reading adventure</span><button class="text-button" data-action="sound">${muted ? '◖ Sound off' : '◖)) Sound on'}</button></footer>${overlay}`;
  if (overlay) {
    for (const selector of ['header','main','footer']) app.querySelector(selector).inert = true;
    app.querySelector('.overlay .primary').focus();
  }
  if (view === 'mission' && data.session.stage === 'build' && !paused && !data.session.help && !busy && !lessonPlaying) {
    idleTimer = setTimeout(()=>{
      feedback = 'Need a hand? Tap Help me.';
      const el = document.querySelector('.feedback'); if(el) el.textContent = feedback;
      speak('Take your time. Tap help me if you would like a hand.');
    }, 18000);
  }
}
function transition(action) {
  data = updateSession(data, act(data.session, action, id()));
  save(); render();
}
function navigate(next) {
  stopAudio(); clearTimeout(unlockTimer); busy = false; paused = false; rewardDetail = null;
  feedback = ''; audioNotice=''; view = next; render(); window.scrollTo(0,0);
}
function download(text, name) {
  const url = URL.createObjectURL(new Blob([text],{type:'application/json'}));
  const link = document.createElement('a'); link.href = url; link.download = name; link.click();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
}
app.addEventListener('click', async e => {
  const button = e.target.closest('button[data-action]');
  if (!button || button.disabled) return;
  const action = button.dataset.action;
  if (paused && !['unpause','home'].includes(action)) return;
  if(view==='mission' && data.session?.stage==='finishing' && !['pause','unpause','home','hangar','parent','sound'].includes(action)) return;
  if (action !== 'letter' && busy) { busy=false;clearTimeout(unlockTimer); }
  if (action === 'sound-model') { await playLesson(); }
  else if (action === 'hear-letter') {
    const position=Number(button.dataset.position); stopAudio();
    const run=audioRun;
    if(!muted) await audioPlayer.play(letterSoundSteps(missionFor(data.session).word,button.dataset.letter,position),highlight);
    if(run===audioRun) clearHighlight();
  } else if (action === 'area' && browsing[view] && ZONES.some(z=>z.id===button.dataset.zone)) {
    browsing[view] = {zone:button.dataset.zone,page:0};
    render(); speak(`${ZONES.find(z=>z.id===button.dataset.zone).name}. Choose a ${view === 'hangar' ? 'treasure' : 'job'}.`);
  } else if (action === 'page' && browsing[view]) {
    browsing[view].page = Number(button.dataset.page);
    render(); speak(`Page ${browsing[view].page+1}. Here are some more ${view === 'hangar' ? 'treasures' : 'jobs'}.`);
    app.querySelector('.area-picker').scrollIntoView({block:'start'});
  } else if (action === 'choose') {
    const chosen = getMission(button.dataset.mission);
    browsing.home = {zone:chosen.zone,page:Math.floor(MISSIONS.filter(m=>m.zone===chosen.zone).findIndex(m=>m.id===chosen.id)/6)};
    data = selectMission(data, button.dataset.mission, id()); save(); navigate('mission'); narratePrompt();
  } else if (action === 'begin') { stopAudio(); transition({type:'begin'}); speak(prompt()); }
  else if (action === 'letter') {
    if (busy || data.session.stage!=='build') return;
    busy = true;
    const correct = button.dataset.letter === missionFor(data.session).word[data.session.letters.length];
    feedback = correct ? 'That’s in place. Keep going!' : 'Let’s try another letter. You can ask for help.';
    transition({type:'letter', letter:button.dataset.letter});
    stopAudio(); const run=audioRun, sessionId=data.session.id;
    audioNotice='';
    const word=missionFor(data.session).word;
    if(data.session.stage==='finishing') { await finishWord(); return; }
    const position=data.session.events.at(-1).position;
    if(!muted) {
      const steps=letterSoundSteps(word,button.dataset.letter,position);
      const ok=await audioPlayer.play(steps);
      if(run===audioRun && !ok) audioNotice='Sound could not play. Tap Hear sounds to try again.';
    }
    if(run!==audioRun || data.session?.id!==sessionId) return;
    unlockTimer=setTimeout(()=>{busy=false;render();},650);
  } else if (action === 'help') { feedback = ''; transition({type:'help'}); speak(prompt()); }
  else if (action === 'complete') { transition({type:'complete'}); const m = missionFor(data.session); browsing.hangar = {zone:m.zone,page:Math.floor(REWARDS.filter(r => getMission(r.missionId).zone === m.zone && (!r.legacy || data.collection.includes(r.id))).findIndex(r=>r.id===m.reward)/6)}; speak(prompt()); }
  else if (action === 'pause') { paused = true; stopAudio(); busy=false; render(); }
  else if (action === 'unpause') { paused = false; busy=false; render(); narratePrompt(); }
  else if (action === 'home' || action === 'hangar') { navigate(action); speak(prompt()); }
  else if (action === 'resume') { navigate('mission'); narratePrompt(); }
  else if (action === 'parent') { if (view !== 'gate') gateReturn = view; navigate('gate'); }
  else if (action === 'gate-back') { navigate(gateReturn); narratePrompt(); }
  else if (action === 'listen') { render(); narratePrompt(); }
  else if (action === 'sound') { muted = !muted; stopAudio(); render(); if(!muted || data.session?.stage==='finishing') narratePrompt(); }
  else if (action === 'audio-test') { muted = false; render(); speak('Hello, airport helper. Let’s pack a map, find a cap, load a bag, and add a tag.'); }
  else if (action === 'reward') { rewardDetail = button.dataset.reward; render(); speak(`Your ${getReward(rewardDetail).name}. You earned this by helping our airport crew.`); }
  else if (action === 'close-reward') { rewardDetail = null; stopAudio(); render(); }
  else if (action === 'export') download(JSON.stringify(data,null,2),'little-airfield-observations.json');
  else if (action === 'export-original' && unreadableSave !== null) download(unreadableSave,'little-airfield-original-save.json');
  else if (action === 'reset' && confirm('Delete all Little Airfield progress and observations from this browser?')) {
    data = emptyProgress(); unreadableSave = null; save(); render();
  }
});
app.addEventListener('submit', e => {
  e.preventDefault();
  if (e.target.id === 'gate-form') {
    if (document.querySelector('#gate-code').value.trim() === '12') navigate('parent');
    else document.querySelector('#gate-error').textContent = 'Ask your grown-up to enter the code shown above.';
  }
  if (e.target.id === 'notes-form') {
    const text = String(new FormData(e.target).get('note') || '').trim();
    if (text) { data.notes.push({id:id(),at:new Date().toISOString(),text:text.slice(0,2000)}); save(); render(); }
  }
});
app.addEventListener('keydown', e => {
  if (e.key === 'Escape' && (paused || rewardDetail)) { paused = false; rewardDetail = null; stopAudio(); render(); if(view==='mission' && data.session?.stage==='finishing') finishWord(); }
  if (e.key === 'Tab' && (paused || rewardDetail)) {
    const buttons = [...app.querySelectorAll('.overlay button')];
    if (e.shiftKey && document.activeElement === buttons[0]) { e.preventDefault(); buttons.at(-1).focus(); }
    else if (!e.shiftKey && document.activeElement === buttons.at(-1)) { e.preventDefault(); buttons[0].focus(); }
  }
});
document.addEventListener('visibilitychange', ()=>{
  if(document.hidden) { stopAudio(); busy=false; if(view === 'mission') {paused = true; render();} }
});
window.addEventListener('pagehide', ()=>{stopAudio(); save();});
render();
