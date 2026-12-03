import { getMission } from './missions.js';
export const VERSION = 'map-mission-v1'; // Original save format remains readable.
export const WORD = 'map'; // Compatibility for the original test fixtures.
export const missionFor = session => getMission(session.missionId || 'map');
export function letterBank(word, seed) {
  const bank = [...new Set(word)];
  let hash = [...seed].reduce((h, c) => ((h * 31) + c.charCodeAt(0)) >>> 0, 7);
  for (let i = bank.length - 1; i > 0; i--) {
    hash = (Math.imul(hash, 1664525) + 1013904223) >>> 0;
    const j = hash % (i + 1);
    [bank[i], bank[j]] = [bank[j], bank[i]];
  }
  return avoidWordOrder(word, bank);
}
export function avoidWordOrder(word, bank) {
  const result = [...bank];
  // Repeated letters use one reusable key; exclude their first-occurrence order too.
  if (result.length > 1 && result.join('') === [...new Set(word)].join('')) result.push(result.shift());
  return result;
}
export function bankFor(session) {
  return avoidWordOrder(missionFor(session).word, session.bank || ['p','m','a']);
}
export function newSession(id, plane = 'coral', missionId = 'map') {
  const mission = getMission(missionId);
  if (!mission) throw new Error('Unknown mission');
  return { id, version: mission.version, missionId, bank: letterBank(mission.word, id), plane, stage: 'teach', letters: '', events: [], reward: false, help: false, mistakes: 0, attempts: 0 };
}
export function act(session, action, id, at = new Date().toISOString()) {
  if (session.events.some(event => event.id === id)) return session;
  const s = structuredClone(session);
  const mission = missionFor(s);
  const word = mission.word;
  const event = { id, at, sessionId: s.id, missionVersion: s.version, missionId: mission.id, word, alternatives: bankFor(s), task: 'word-building', type: action.type, purpose: 'Practice', answerExposed: true };
  if (action.type === 'sound-model' && ['teach','build'].includes(s.stage)) {
    event.type = 'sound-model'; event.audioVersion = action.audioVersion; event.completed = action.completed === true;
  } else if (action.type === 'begin' && s.stage === 'teach') {
    s.stage = 'build'; event.type = 'demonstration-completed';
  } else if (action.type === 'help' && s.stage === 'build') {
    s.help = true; event.position = s.letters.length;
  } else if (action.type === 'letter' && s.stage === 'build' && [...word].includes(action.letter)) {
    const expected = word[s.letters.length];
    event.position = s.letters.length; event.response = action.letter;
    event.correct = action.letter === expected; event.firstAttempt = s.attempts === 0;
    event.support = s.help ? 'highlighted-answer' : 'previous-demonstration';
    s.attempts++;
    if (event.correct) {
      s.letters += action.letter; s.help = false; s.mistakes = 0; s.attempts = 0;
      if (s.letters === word) s.stage = 'finishing';
    } else {
      s.mistakes++;
      if (s.mistakes >= 4) s.help = true;
    }
  } else if (action.type === 'finish-audio' && s.stage === 'finishing') {
    s.stage = 'ready'; event.type = 'completion-playback'; event.outcome = action.outcome || 'played';
  } else if (action.type === 'complete' && s.stage === 'ready') {
    s.stage = 'done'; s.reward = true; event.type = 'supported-mission-completed';
  } else return session;
  s.events.push(event);
  return s;
}
export function validSession(s) {
  if (!s || typeof s !== 'object') return false;
  const legacy = s.version === VERSION && !s.missionId;
  const mission = legacy ? getMission('map') : getMission(s.missionId);
  if (!mission || (!legacy && s.version !== mission.version)) return false;
  const word = mission.word;
  const bankValid = legacy || (Array.isArray(s.bank) && s.bank.length === new Set(word).size && new Set(s.bank).size === s.bank.length && s.bank.every(l => [...word].includes(l)));
  return bankValid && typeof s.id === 'string' && ['coral','blue'].includes(s.plane) &&
    ['teach','build','finishing','ready','done'].includes(s.stage) && typeof s.letters === 'string' && word.startsWith(s.letters) &&
    Array.isArray(s.events) && s.events.every(e => e && typeof e.id === 'string') &&
    typeof s.help === 'boolean' && Number.isInteger(s.mistakes) && s.mistakes >= 0 && Number.isInteger(s.attempts) && s.attempts >= 0 &&
    typeof s.reward === 'boolean' && (['finishing','ready','done'].includes(s.stage) ? s.letters === word : s.letters.length < word.length) &&
    (s.stage !== 'teach' || s.letters === '') && s.reward === (s.stage === 'done');
}
