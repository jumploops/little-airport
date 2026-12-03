import { getMission } from './missions.js';
export const plane = (color = 'coral', extra = '') => `<svg class="plane ${extra}" viewBox="0 0 360 220" aria-hidden="true"><ellipse cx="180" cy="186" rx="115" ry="12" fill="#183e4220"/><g fill="${color === 'blue' ? '#719fbe' : '#e88368'}" stroke="#264b4d" stroke-width="3" stroke-linejoin="round"><path d="M153 109 77 48 104 44 230 104Z"/><path d="m264 111 41-61 20 2-14 73Z"/><path d="M41 122c11-20 38-29 79-26l177 19c25 3 32 13 23 23-10 12-48 15-79 15H98c-37 0-65-13-57-31Z" fill="#fff9ea"/><path d="m133 140 58 50 35-3-26-47Z"/><path d="m278 131 51 29 12-10-32-25Z"/><path d="m71 103-14 20 37-1 9-23Z" fill="#527a83"/><path d="M112 112h111" stroke-dasharray="10 13" stroke-width="12" stroke-linecap="round"/></g><path d="M41 132h-8m4-23v45" stroke="#264b4d" stroke-width="5" stroke-linecap="round"/></svg>`;
const mapArt = `<svg viewBox="0 0 160 130" class="map-art" aria-hidden="true"><path d="m18 25 41-12 42 14 40-12v91l-40 12-42-14-41 12Z" fill="#fff9e8" stroke="#426d60" stroke-width="3"/><path d="M59 13v91m42-77v91" stroke="#d8ddc4" stroke-width="2"/><path d="M33 85c-1-49 63 17 87-39" fill="none" stroke="#e38464" stroke-width="5" stroke-dasharray="7 6"/><circle cx="120" cy="42" r="8" fill="#e38464"/><path d="m29 40 8-14 8 14Z" fill="#85a784"/></svg>`;

const frame = body => `<svg viewBox="0 0 160 130" class="map-art" aria-hidden="true">${body}</svg>`;
const customItems = {
  belt: '<rect x="17" y="49" width="126" height="32" rx="9" fill="#a77850"/><rect x="28" y="43" width="39" height="44" rx="5" fill="none" stroke="#e7c679" stroke-width="7"/><path d="M48 65h33" stroke="#e7c679" stroke-width="5"/><path d="M98 65h1m14 0h1m14 0h1" stroke="#493d2e" stroke-width="5" stroke-linecap="round"/>',
  zip: '<path d="M58 15v100m44-100v100" stroke="#719fbe" stroke-width="24"/><path d="M75 17v98m10-98v98" stroke="#e8cc7b" stroke-width="7" stroke-dasharray="5 4"/><rect x="67" y="43" width="26" height="40" rx="8" fill="#315e50"/><rect x="75" y="52" width="10" height="17" rx="3" fill="#f8edcc"/>',
  lid: '<path d="M25 88c0-45 110-45 110 0Z" fill="#84a7ad" stroke="#315e50" stroke-width="4"/><path d="M17 88h126M68 53v-12h24v12" fill="none" stroke="#315e50" stroke-width="6" stroke-linecap="round"/>',
  jug: '<path d="M99 44h19c30 0 27 50-5 50h-14" fill="none" stroke="#719fbe" stroke-width="10"/><path d="M39 26h58l9 75q-32 25-65 0V44L24 32Z" fill="#bad3d0" stroke="#315e50" stroke-width="4"/><path d="M45 66h53v32q-26 17-49 0Z" fill="#719fbe"/>',
  mop: '<path d="m91 17-17 70" stroke="#ab7e50" stroke-width="9"/><path d="M58 83h35l9 29H40Z" fill="#94b9ba"/><path d="m58 88-10 25m21-24-4 25m15-25 3 25m5-25 8 23" stroke="#edf1df" stroke-width="5"/>',
  rag: '<path d="m28 42 90-10 16 70-82 8-27-18 17-24Z" fill="#b6c8a5" stroke="#315e50" stroke-width="3"/><path d="m46 53 66-7m-63 20 66-7m-62 21 65-7m-61 21 65-7" stroke="#e4edd8" stroke-width="5"/>',
  mat: '<rect x="22" y="35" width="116" height="64" rx="8" fill="#b58e64" stroke="#745c43" stroke-width="4"/><path d="M35 49h90M35 62h90M35 75h90M35 88h90" stroke="#d9b483" stroke-width="5"/>',
  rug: '<path d="M15 31h130v70H15Z" fill="#d99477" stroke="#315e50" stroke-width="3"/><path d="m80 41 42 25-42 25-42-25Z" fill="#efd493"/><path d="M9 35v62m142-62v62" stroke="#a97959" stroke-width="6" stroke-dasharray="4 4"/>',
  ham: '<path d="M26 79c-10-42 58-70 93-38 29 26 3 66-36 69-25 2-49-7-57-31Z" fill="#c87d76" stroke="#9b5d53" stroke-width="4"/><ellipse cx="75" cy="73" rx="33" ry="23" fill="#edb3a1"/><circle cx="85" cy="75" r="9" fill="#fff0d4"/>',
};
export function itemArt(word) {
  if (customItems[word]) return frame(customItems[word]);
  if (word === 'map') return mapArt;
  if (word === 'cap') return frame('<path d="M30 82c-6-53 94-68 103-6l-29 19-74-1Z" fill="#6f9caf" stroke="#264b4d" stroke-width="3"/><path d="M30 82c46-16 70-10 104-6l15 17c-34 21-57 17-81 4-12-7-30-9-46-3Z" fill="#315e50" stroke="#264b4d" stroke-width="3"/><path d="M78 38v35" stroke="#dbe6d6" stroke-width="3"/><circle cx="93" cy="65" r="10" fill="#efd08b"/>');
  if (word === 'bag') return frame('<path d="M59 35V18h42v17" fill="none" stroke="#315e50" stroke-width="7"/><rect x="32" y="32" width="96" height="81" rx="15" fill="#d98c67" stroke="#264b4d" stroke-width="3"/><path d="M54 36v73m52-73v73" stroke="#f5d4a0" stroke-width="10"/><path d="M72 70h16" stroke="#264b4d" stroke-width="5"/><circle cx="49" cy="116" r="6" fill="#264b4d"/><circle cx="112" cy="116" r="6" fill="#264b4d"/>');
  if (word !== 'tag') {
    const mission = getMission(word);
    if (!mission?.icon) throw new Error(`Missing illustration: ${word}`);
    return `<span class="map-art pictogram" aria-hidden="true">${mission.icon}</span>`;
  }
  return frame('<path d="M43 49 71 23h61v80H43Z" fill="#eac778" stroke="#264b4d" stroke-width="3"/><circle cx="67" cy="48" r="6" fill="#fff9e8" stroke="#264b4d" stroke-width="3"/><path d="M67 48C6 60 7 6 42 14c17 4 25 25 25 34Z" fill="none" stroke="#688b7b" stroke-width="4"/><path d="M62 73h48m-48 14h34" stroke="#fff6db" stroke-width="6"/>');
}
export function rewardArt(reward) {
  if (reward.type === 'stamp') return `<div class="word-stamp ${reward.color}" aria-hidden="true"><div>${itemArt(reward.word)}</div><span>★ AIRPORT HELPER ★</span></div>`;
  if (reward.type === 'plane') return plane(reward.color);
  if (reward.type === 'cargo') return plane('blue', 'cargo-plane');
  if (reward.type === 'badge') return `<svg viewBox="0 0 360 220" class="plane" aria-hidden="true"><path d="m157 92-111-26 16 44 88 26m53-44 111-26-16 44-88 26" fill="#e7bf6c" stroke="#876b3f" stroke-width="3"/><path d="m67 83 82 26M77 102l72 20m144-39-82 26m72-7-72 20" stroke="#fff0bc" stroke-width="7"/><circle cx="180" cy="112" r="49" fill="#f1d88f" stroke="#876b3f" stroke-width="3"/><path d="m180 78 10 22 25 3-18 17 5 25-22-12-22 12 5-25-18-17 25-3Z" fill="#fff8df" stroke="#b99452" stroke-width="2"/></svg>`;
  return `<svg viewBox="0 0 360 220" class="plane" aria-hidden="true"><ellipse cx="177" cy="184" rx="120" ry="10" fill="#183e4220"/><path d="M54 151h229V98h27" fill="none" stroke="#315e50" stroke-width="9" stroke-linejoin="round"/><rect x="66" y="80" width="92" height="64" rx="9" fill="#e1a072" stroke="#264b4d" stroke-width="3"/><rect x="164" y="64" width="85" height="80" rx="9" fill="#80a7af" stroke="#264b4d" stroke-width="3"/><path d="M88 80v64m48-64v64m49-80v80m42-80v80" stroke="#fff3d5" stroke-width="7"/><circle cx="87" cy="165" r="19" fill="#315e50"/><circle cx="249" cy="165" r="19" fill="#315e50"/><circle cx="87" cy="165" r="8" fill="#e7e8d6"/><circle cx="249" cy="165" r="8" fill="#e7e8d6"/></svg>`;
}
