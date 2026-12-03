// Explicit spelling-to-sound groups for the shipped vocabulary, not a curriculum order.
export const AUDIO_VERSION = 'sound-model-v4';
const special = {
  sock:[['s','s'],['o','o'],['ck','k']],
  boot:[['b','b'],['oo','oo'],['t','t']],
  coat:[['c','c'],['oa','oa'],['t','t']],
  egg:[['e','e'],['gg','g']],
  bee:[['b','b'],['ee','ee']],
  book:[['b','b'],['oo','oo-book'],['k','k']],
  bell:[['b','b'],['e','e'],['ll','l']],
  ball:[['b','b'],['a','aw'],['ll','l']],
};
export function soundGroups(word) {
  let position = 0;
  return (special[word] || [...word].map(l=>[l,l])).map(([letters,sound])=>{
    const start=position; position+=letters.length;
    return {letters,sound,positions:Array.from({length:letters.length},(_,i)=>start+i),url:sound==='p' ? '/audio/p-single.wav' : `/audio/${sound}.mp3`};
  });
}
export function letterCallout(word, letter, position) {
  const groups = soundGroups(word);
  const group = groups.find(g=>g.positions.includes(position) && word[position]===letter) || groups.find(g=>g.letters.includes(letter));
  return {group};
}

export function wordSoundSteps(word) {
  return [...soundGroups(word).map(g=>({url:g.url,positions:g.positions})),
    {text:word,positions:[...word].map((_,i)=>i)}];
}
export function letterSoundSteps(word, letter, position) {
  const {group}=letterCallout(word,letter,position);
  return group ? [{url:group.url,positions:group.positions}] : [];
}
