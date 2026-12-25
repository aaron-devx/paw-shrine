// Plays the recordings in sounds.js. Each event mixes one to three of them, with a small change of pitch each time.
let AC=null,MUTE=false,BUS=null,FOREST=null;const BUF={},LASTS={};let voices=0;
const MIX={ // [sound, volume, pitch, delay]
 hit:[['hit',.34]],crit:[['crit',.6],['critb',.22]],stone:[['stone',.5]],kill:[['squish',.5],['bub',.3]],bosskill:[['boom',.8],['roar',.5,.8],['cheer',.5,1,.3]],
 open:[['glass',.4],['bub',.5]],merge:[['grow',.5],['chime',.5,1,.12]],evolve:[['grow',.5],['steel',.6,1,.1]],mutate:[['magic',.7],['spark',.5,1,.2],['drum',.35]],fail:[['fail1',.7],['fail2',.5,1,.35]],
 splash:[['splash',.38]],lava:[['sizzle',.3],['boom',.16,1.5]],fire:[['flame',.35]],firerain:[['thunder',.5],['flame',.5,.8]],boom:[['boom',.35,1.2]],pulse:[['flame',.22,1.25]],wave:[['wave',.8]],
 pick:[['pick',.5]],drop:[['grass',.7]],no:[['no',.45]],eat:[['eat',.7]],leak:[['gong',.8]],win:[['win',.8],['cheer',.4]],lose:[['lose',.8]],shake:[['shake',.6]],tap:[['tap',.5]],
 stun:[['bell',.6],['gong',.35,1.6]],zap:[['zap',.4]],heal:[['heal',.4]],sleep:[['spore',.6]],boss:[['drum',.9],['roar',.7,.75,.25]],toad:[['frog',.6]],quake:[['slam',.9],['drum',.5]],shell:[['shell',.7]],block:[['metal',.35]],split:[['squish',.6,1.3]],
 steal:[['spring',.6]],bite:[['bite',.4]],summon:[['magic',.45,1.2]],wake:[['spring',.5,1.2]]};
const GAPS={hit:.075,stone:.07,crit:.09,splash:.1,lava:.14,block:.12,pulse:.3,bite:.12,boom:.1};
// iPhone: "playback" lets the game be heard with the silent switch on, like a video. With all sounds off the player's own music goes on.
function session(){try{if(navigator.audioSession)navigator.audioSession.type=MUTE&&!AMB?'ambient':'playback'}catch{}}
// Safari starts sound only at the end of a touch, and only if something is played right there. It can also stop it after a call or a break.
function wakeAudio(){session();if(AC.state=='running')return;try{const s=AC.createBufferSource();s.buffer=AC.createBuffer(1,1,AC.sampleRate);s.connect(AC.destination);s.start(0);AC.resume()?.catch?.(()=>{})}catch{}}
function startAudio(){if(AC){wakeAudio();return}try{session();AC=new (window.AudioContext||webkitAudioContext)();BUS=AC.createDynamicsCompressor();BUS.threshold.value=-16;BUS.ratio.value=5;BUS.connect(AC.destination);AC.onstatechange=()=>{if(AC.state=='running')FOREST?.()};wakeAudio();
 for(const k in SOUND){BUF[k]=[];SOUND[k].forEach((b,i)=>{const s=atob(b),a=new Uint8Array(s.length);for(let j=0;j<s.length;j++)a[j]=s.charCodeAt(j);AC.decodeAudioData(a.buffer,d=>{BUF[k][i]=d;if(k=='forest')forest()},()=>{})})}}catch{}}
function one(k,v,r=1,at=0,loop){const L=(BUF[k]||[]).filter(Boolean);if(!L.length||voices>22)return;let i=Math.random()*L.length|0;const s=AC.createBufferSource(),g=AC.createGain();s.buffer=L[i];s.playbackRate.value=r*(loop?1:.94+Math.random()*.12);g.gain.value=v;s.connect(g).connect(BUS);voices++;s.onended=()=>voices--;s.start(AC.currentTime+at);return {s,g}}
// birds and wind, two copies that fade into each other so no gap is heard
function forest(){if(FOREST||!BUF.forest?.[0])return;const D=BUF.forest[0].duration;const go=()=>{if(AMB&&!document.hidden&&AC.state=='running'&&!(go.end>AC.currentTime+2.5)){go.end=AC.currentTime+D;const s=AC.createBufferSource(),g=AC.createGain(),t=AC.currentTime;s.buffer=BUF.forest[0];g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.1,t+2);g.gain.setValueAtTime(.1,t+D-2.2);g.gain.linearRampToValueAtTime(0,t+D-.1);s.connect(g).connect(AC.destination);s.start();go.g=g;go.s=s}};go();FOREST=go;setInterval(go,(D-2)*1000)}
function sfx(n,a){if(!AC||MUTE||!MIX[n])return;const t=AC.currentTime;if(t-(LASTS[n]??-1)<(GAPS[n]||.05))return;LASTS[n]=t;const up=n=='merge'?1+((a||2)-2)*.14:1;for(const [k,v,r=1,d=0] of MIX[n])one(k,v,r*up,d)}
function setMute(m){MUTE=m;if(AC)session()}
for(const e of ['touchend','pointerup','click','keydown'])addEventListener(e,startAudio,true);
