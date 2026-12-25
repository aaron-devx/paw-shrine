// Plays the recordings in sounds.js. Each event mixes one to five of them, with a small change of pitch each time.
let AC=null,MUTE=false,BUS=null,FOREST=null;const BUF={},LASTS={},TAKE={};let voices=0;
const MIX={ // [sound, volume, pitch, delay]
 hit:[['hit',.34]],crit:[['crit',.5],['critb',.14,1,.03]],stone:[['stone',.34]],kill:[['squish',.42],['bub',.16,1.1,.05]],bosskill:[['big',.8],['broar',.5,.9],['stone',.3,.8,.35],['steel',.4,1,.7],['cheer',.3,1,.9]],
 open:[['glass',.34],['bub',.36]],merge:[['grow',.36],['chime',.34,1,.12],['spark',.12,1.1,.2]],evolve:[['grow',.4],['steel',.44,1,.1],['spark',.2,1,.3]],mutate:[['morph',.4],['magic',.45,1,.25],['bolt',.25,.9,.85],['steel',.42,1,.9],['spark',.24,1,1]],fail:[['fail1',.45],['fail2',.32,1,.35],['steam',.18,.8,.1]],
 splash:[['splash',.3]],lava:[['sizzle',.2],['boom',.2,1.3]],fire:[['flame',.32]],firerain:[['fireball',.42],['flame',.3,.85,.2],['boom',.24,1.15,.4]],boom:[['boom',.36,1.1]],pulse:[['flame',.24,1.2]],wave:[['wave',.55],['splash',.2,.8,.3]],
 pick:[['pick',1.1]],drop:[['grass',.42]],no:[['no',.32]],eat:[['eat',.44]],leak:[['gong',.42],['thud',.4,.9]],win:[['win',.5],['cheer',.26,1,.5],['drum',.3]],lose:[['lose',.5]],shake:[['shake',.42]],tap:[['tap',2]],
 stun:[['bell',.32,1.2],['thud',.3,1.2]],zap:[['zap',.28]],heal:[['heal',.28]],sleep:[['spore',.32],['chime',.14,.7,.1]],boss:[['drum',.5],['broar',.55,1,.25],['gong',.26,.7,.1],['drum',.4,.85,.6]],toad:[['frog',.42]],quake:[['big',.42,1.15],['thud',.3]],shell:[['shell',.42]],block:[['metal',.36]],split:[['squish',.4,1.3],['bub',.24,1.2]],
 steal:[['spring',.36]],bite:[['bite',.32]],summon:[['magic',.32,1.2],['whoosh',.2]],wake:[['spring',.3,1.2],['chime',.16,1.4,.08]]};
const GAPS={hit:.075,stone:.08,crit:.1,splash:.1,lava:.14,block:.12,pulse:.3,bite:.12,boom:.1,kill:.07,fire:.12};
// iPhone: "playback" lets the game be heard with the silent switch on, like a video. With all sounds off the player's own music goes on.
function session(){try{if(navigator.audioSession)navigator.audioSession.type=MUTE&&!AMB?'ambient':'playback'}catch{}}
// Safari starts sound only at the end of a touch, and only if something is played right there. It can also stop it after a call or a break.
function wakeAudio(){session();if(AC.state=='running')return;try{const s=AC.createBufferSource();s.buffer=AC.createBuffer(1,1,AC.sampleRate);s.connect(AC.destination);s.start(0);AC.resume()?.catch?.(()=>{})}catch{}}
// Opens one text of a recording. A phone opens only a few at the same time.
function decode(b,ok){try{const s=atob(b),a=new Uint8Array(s.length);for(let j=0;j<s.length;j++)a[j]=s.charCodeAt(j);AC.decodeAudioData(a.buffer,ok,()=>ok(null))}catch{ok(null)}}
const WAITS=[],ASKED={},LATE={};let OPENS=0;
function pump(){while(OPENS<3&&WAITS.length){const [k,i]=WAITS.shift();OPENS++;decode(SOUND[k][i],d=>{OPENS--;if(d){BUF[k][i]=d;if(k=='forest')forest();const l=LATE[k];if(l){delete LATE[k];if(AC.currentTime-l[0]<.25&&!MUTE)one(...l[1])}}setTimeout(pump,4)})}}
function need(k,first){if(!SOUND[k]||ASKED[k]===2||ASKED[k]&&!first)return;const q=[];if(ASKED[k])for(let i=WAITS.length;i--;){if(WAITS[i][0]==k)q.unshift(...WAITS.splice(i,1))}else{BUF[k]=[];SOUND[k].forEach((_,i)=>q.push([k,i]))}ASKED[k]=first?2:1;first?WAITS.unshift(...q):WAITS.push(...q)}
const CORE=['tap','pick','grass','no','grow','chime','hit','crit','squish','glass','bub','shake','coin','spark','forest'];
// the bus holds the mix together: a soft hand first, then a wall for the peaks
function startAudio(){if(AC){wakeAudio();return}try{session();AC=new (window.AudioContext||webkitAudioContext)();BUS=AC.createGain();const a=AC.createDynamicsCompressor(),b=AC.createDynamicsCompressor(),g=AC.createGain(),S=(c,t,k,r,x,y)=>{c.threshold.value=t;c.knee.value=k;c.ratio.value=r;c.attack.value=x;c.release.value=y};S(a,-15,14,2.5,.006,.16);S(b,-4,2,20,.001,.09);g.gain.value=.8;BUS.connect(a).connect(b).connect(g).connect(AC.destination);AC.onstatechange=()=>{if(AC.state=='running')FOREST?.()};wakeAudio();
 for(const k of CORE)need(k);for(const k in SOUND)need(k);pump();voicesReady()}catch{}}
// takes of a sound come in turn, never the same one two times
function take(k,n){let q=TAKE[k];if(!q||!q.length){q=[...Array(n).keys()];for(let i=n;i-->1;){const j=Math.random()*(i+1)|0;[q[i],q[j]]=[q[j],q[i]]}if(n>1&&q[0]===TAKE[k]?.z)q.push(q.shift());TAKE[k]=q}return q.z=q.shift()}
function one(k,v,r=1,at=0,loop){if(voices>21)return;const D=BUF[k],n=SOUND[k]?.length;if(!n)return;let i=take(k,n);if(!D?.[i])i=D?D.findIndex(Boolean):-1;if(i<0){need(k,1);pump();LATE[k]=[AC.currentTime,[k,v,r,at]];return}const s=AC.createBufferSource(),g=AC.createGain();s.buffer=D[i];s.playbackRate.value=r*(loop?1:.95+Math.random()*.1);g.gain.value=v*(.9+Math.random()*.2)/(1+Math.max(0,voices-6)*.05);s.connect(g).connect(BUS);voices++;s.onended=()=>{voices--;g.disconnect()};s.start(AC.currentTime+at);return {s,g}}
// birds and wind, two copies that fade into each other so no gap is heard
function forest(){if(FOREST||!BUF.forest?.[0])return;const D=BUF.forest[0].duration;const go=()=>{if(AMB&&!document.hidden&&AC.state=='running'&&!(go.end>AC.currentTime+2.5)){go.end=AC.currentTime+D;const s=AC.createBufferSource(),g=AC.createGain(),t=AC.currentTime;s.buffer=BUF.forest[0];g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.1,t+2);g.gain.setValueAtTime(.1,t+D-2.2);g.gain.linearRampToValueAtTime(0,t+D-.1);s.connect(g).connect(AC.destination);s.start();go.g=g;go.s=s}};go();FOREST=go;setInterval(go,(D-2)*1000)}
// a: the form for a merge, the element ('Fire') for a hit
function sfx(n,a){if(!AC||MUTE||AC.state!='running')return;if(!MIX[n]){if(n.slice(0,6)!='skill_')return;n='skill_'+((typeof KIND!='undefined'&&KIND[n.slice(6)]?.el)||'');if(!MIX[n])n='skill'}const t=AC.currentTime;if(t-(LASTS[n]??-1)<(GAPS[n]||.05))return;LASTS[n]=t;const up=n=='merge'?1+((a||2)-2)*.14:1;for(const [k,v,r=1,d=0] of MIX[n])one(k,v,r*up,d);if((n=='hit'||n=='crit')&&a&&HITEL[a]&&t-(LASTS.el??-1)>.16){LASTS.el=t;one(...HITEL[a])}}
function setMute(m){MUTE=m;if(AC)session()}
for(const e of ['touchend','pointerup','click','keydown'])addEventListener(e,startAudio,true);
