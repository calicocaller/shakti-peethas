// Music defaults on, subject to browser autoplay rules. Credits are in References.
let context: AudioContext | null = null;
let music: HTMLAudioElement | null = null;
let musicPage: number | null = null;
let turnAudio: HTMLAudioElement | null = null;
const fades = new Map<HTMLAudioElement, ReturnType<typeof setInterval>>();
const players = new Set<HTMLAudioElement>();
function getContext(): AudioContext {
 const Audio = window.AudioContext || (window as typeof window & {webkitAudioContext?: typeof AudioContext}).webkitAudioContext;
 if (!Audio) throw new Error('Audio is not supported');
 context ??= new Audio(); return context;
}
function fade(player:HTMLAudioElement, target:number, milliseconds:number, dispose=false) {
 const existing=fades.get(player);if(existing)clearInterval(existing);
 const initial=player.volume, start=performance.now();
 const timer=setInterval(()=>{
  const progress=Math.min(1,(performance.now()-start)/milliseconds);
  player.volume=Math.max(0,Math.min(1,initial+(target-initial)*progress));
  if(progress>=1){clearInterval(timer);fades.delete(player);if(dispose){player.pause();players.delete(player)}}
 },40);fades.set(player,timer);
}
export function playSound(kind:'page'|'bell'|'rumble') {
 try {
  if (kind === 'page') {
   if (!turnAudio) { turnAudio = new Audio('./audio/page-turn.mp3'); turnAudio.preload = 'auto'; }
   turnAudio.pause();turnAudio.currentTime=0;turnAudio.volume=.8;
   void turnAudio.play().catch(()=>{});return;
  }
  const c=getContext();if(c.state==='suspended')void c.resume();const now=c.currentTime;
  if(kind==='bell'){
   [660,990,1320].forEach((frequency,i)=>{const o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.value=frequency;g.gain.setValueAtTime(.0001,now);g.gain.exponentialRampToValueAtTime(.1/(i+1),now+.015);g.gain.exponentialRampToValueAtTime(.0001,now+1.1);o.connect(g).connect(c.destination);o.start(now);o.stop(now+1.15)});return;
  }
  const duration=1.1,buffer=c.createBuffer(1,Math.ceil(c.sampleRate*duration),c.sampleRate),data=buffer.getChannelData(0);
  for(let i=0;i<data.length;i++)data[i]=(Math.random()*2-1)*Math.sin(Math.PI*i/data.length);
  const source=c.createBufferSource(),filter=c.createBiquadFilter(),gain=c.createGain();source.buffer=buffer;filter.type='lowpass';filter.frequency.value=120;gain.gain.value=.19;source.connect(filter).connect(gain).connect(c.destination);source.start(now);
 } catch { /* Navigation remains available when audio is unavailable. */ }
}
export function startMusic(page:number) {
 if(music && musicPage===page)return;
 try {
  const previous=music;const player=new Audio(page===4?'./audio/grief-indian.mp3':`./audio/chapter-${page+1}.mp3`);
  player.loop=true;player.volume=0;player.preload='auto';music=player;musicPage=page;players.add(player);
  void player.play().then(()=>{
   if(music!==player){player.pause();players.delete(player);return}
   window.dispatchEvent(new Event('storybook-audio-playing'));
   if(previous && players.has(previous))fade(previous,0,1600,true);
   fade(player,.62,1600);
  }).catch(()=>{if(music===player){music=null;musicPage=null;window.dispatchEvent(new Event('storybook-audio-blocked'))}players.delete(player)});
 } catch { /* User can retry by toggling music. */ }
}
export function stopMusic(milliseconds=350) {
 music=null;musicPage=null;
 for(const player of players)fade(player,0,milliseconds,true);
}
export function stopEffects() { if(turnAudio){turnAudio.pause();turnAudio.currentTime=0} }
