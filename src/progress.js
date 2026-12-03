import { getMission, getReward } from './missions.js';
import { newSession, validSession, missionFor, bankFor } from './session.js';
export const emptyProgress = () => ({ schemaVersion: 2, session: null, collection: [], history: [], notes: [] });
export const allSessions = data => [...data.history, ...(data.session ? [data.session] : [])];
export const unfinished = (data, missionId) => allSessions(data).find(s => missionFor(s).id === missionId && s.stage !== 'done');
export function restoreProgress(saved) {
  if (!saved || ![undefined, 2].includes(saved.schemaVersion) ||
      !(saved.session === null || validSession(saved.session)) || !Array.isArray(saved.history) || !saved.history.every(validSession) ||
      !Array.isArray(saved.notes) || !saved.notes.every(n => n && typeof n.text === 'string' && typeof n.id === 'string' && typeof n.at === 'string') ||
      !Array.isArray(saved.collection)) throw new Error('Saved progress could not be read');
  const data = structuredClone(saved);
  data.collection = [...new Set(data.collection.map(r => r === 'coral' ? 'plane-coral' : r === 'blue' ? 'plane-blue' : r))];
  if (!data.collection.every(getReward)) throw new Error('Unknown collectible');
  const ids = allSessions(data).map(s => s.id);
  if (new Set(ids).size !== ids.length) throw new Error('Duplicate saved sessions');
  for (const session of allSessions(data)) {
    if (session.bank) session.bank = bankFor(session);
  }
  data.schemaVersion = 2;
  return data;
}
export function selectMission(data, missionId, id) {
  const mission = getMission(missionId);
  if (!mission) return data;
  const next = structuredClone(data);
  if (next.session && missionFor(next.session).id === missionId && next.session.stage !== 'done') return next;
  const parkedIndex = next.history.findIndex(s => missionFor(s).id === missionId && s.stage !== 'done');
  const resumed = parkedIndex >= 0 ? next.history.splice(parkedIndex, 1)[0] : null;
  if (next.session) next.history.push(next.session);
  next.session = resumed || newSession(id, mission.plane, missionId);
  return next;
}
export function updateSession(data, session) {
  const next = { ...data, session, collection: [...data.collection] };
  const rewardId = session.version === 'map-mission-v1' ? `plane-${session.plane}` : missionFor(session).reward;
  if (session.reward && !next.collection.includes(rewardId)) next.collection.push(rewardId);
  return next;
}
