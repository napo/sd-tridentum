// SD Tridentum audio: themes and effects synthesized with WebAudio.
// No audio files in the repository; everything is generated in code.
let ctx;
function ac(){ if(!ctx) ctx=new (window.AudioContext||window.webkitAudioContext)(); return ctx; }
function tone(freq,dur=0.2,vol=0.2,slide=0,delay=0){
  const c=ac(),o=c.createOscillator(),g=c.createGain(),t=c.currentTime+delay;
  o.frequency.setValueAtTime(freq,t);
  if(slide) o.frequency.exponentialRampToValueAtTime(Math.max(30,freq+slide),t+dur);
  g.gain.setValueAtTime(vol,t); g.gain.exponentialRampToValueAtTime(0.001,t+dur);
  o.connect(g).connect(c.destination); o.start(t); o.stop(t+dur);
}
function noise(dur=0.4,vol=0.2,delay=0){
  const c=ac(),b=c.createBuffer(1,c.sampleRate*dur,c.sampleRate),d=b.getChannelData(0);
  let v=0; for(let i=0;i<d.length;i++){ v+=0.08*(Math.random()*2-1-v); d[i]=v; }
  const s=c.createBufferSource(),g=c.createGain(),t=c.currentTime+delay;
  s.buffer=b; g.gain.setValueAtTime(vol,t); g.gain.exponentialRampToValueAtTime(0.001,t+dur);
  s.connect(g).connect(c.destination); s.start(t);
}
export const sfx={
  water:()=>noise(1.2,0.3), portella:()=>{tone(220,.3,.2,-100);tone(440,.2,.15,0,.25);},
  salvanelBell:()=>{tone(1568,.5,.2);tone(2093,.4,.15,0,.15);},
  sensorBeep:()=>{tone(880,.15,.2);tone(1320,.2,.2,0,.3);},
  mirror:()=>tone(2637,.6,.15,-800), crow:()=>{tone(600,.4,.25,-350);noise(.3,.15);},
  crowExplosion:()=>{noise(.8,.5);tone(80,.8,.35,-40);},
  paiolo:()=>{tone(196,.8,.3);tone(294,.6,.2,0,.1);},
  flipper:()=>{tone(1046,.1,.2);tone(1568,.15,.2,0,.1);},
  connect4:()=>[523,659,784].forEach((f,i)=>tone(f,.15,.2,0,i*.12)),
  coin:()=>{tone(988,.1,.2);tone(1319,.3,.2,0,.1);},
  combatHit:()=>{noise(.2,.35);tone(300,.2,.25,-150);},
  combatMiss:()=>noise(.3,.15),
  combatUnmask:()=>[659,880,1319].forEach((f,i)=>tone(f,.2,.2,0,i*.15)),
  combatFail:()=>[392,311,262].forEach((f,i)=>tone(f,.35,.2,0,i*.3)),
  bikeBell:()=>{tone(2093,.4,.2);tone(2093,.4,.2,0,.45);},
  bikePedal:()=>noise(1,.12), busEngine:()=>tone(70,1.5,.3,30),
  busDoor:()=>{noise(.4,.15);tone(880,.2,.15,0,.4);},
  carElectric:()=>tone(400,1,.15,300),
  footstepsWalk:()=>[0,.45,.9,1.35].forEach(d=>noise(.12,.2,d)),
  footstepsRun:()=>[0,.25,.5,.75,1].forEach(d=>noise(.12,.3,d)),
  footstepsWater:()=>[0,.35,.7].forEach(d=>noise(.2,.15,d)),
  crowdSquare:()=>noise(2,.15), crowdAngry:()=>noise(1.5,.25),
  crowdCheer:()=>noise(1.5,.22),
};
const THEMES={
  jamie:[523,659,784,659,587,523],
  alice:[440,523,659,784,659,523],
  orsola:[523,587,659,784,880,784,659,587],
  bregostane:[523,554,659,698,659,554],
};
export function theme(name){
  (THEMES[name]||[]).forEach((f,i)=>tone(f,.35,.18,0,i*.32));
}
