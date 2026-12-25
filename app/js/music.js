// Music: one piece at a time, each in its own file that is opened only when it is needed. The two melodies for winning and losing are always ready.
const MUS={},SONG={home:[.17796875,70.17796875,.25],battle1:[.1820625,80.1820625,.25],battle2:[.19740625,80.19740625,.25],boss:[.14915625,60.14915625,.25],summon:[.085875,24.085875,.1]}; // loop from, loop to, first beat
let MUSIC=true,WANT=null,PLAY=null,DIM=1,JOUT=null;const MVOL=.5,JBUF={},MBUF={};
// a piece opened with 32000 steps a second needs a third less memory than with the speed of the phone
const openMp3=b=>new Promise(r=>{try{const s=atob(b),a=new Uint8Array(s.length);for(let i=0;i<s.length;i++)a[i]=s.charCodeAt(i);const O=window.OfflineAudioContext||window.webkitOfflineAudioContext;let c=AC;try{c=new O(2,1,32000)}catch{}c.decodeAudioData(a.buffer,r,()=>c===AC?r(null):AC.decodeAudioData(Uint8Array.from(atob(b),x=>x.charCodeAt(0)).buffer,r,()=>r(null)))}catch{r(null)}});
const getSong=k=>MBUF[k]||(MBUF[k]=new Promise(r=>{const s=document.createElement('script');s.src='music/'+k+'.js';s.onload=()=>{const b=MUS[k];delete MUS[k];s.remove();b?openMp3(b).then(r):r(null)};s.onerror=()=>{s.remove();r(null)};document.head.append(s)}).then(d=>{if(!d)delete MBUF[k];return d}));
function fadeOut(p,t=.8){if(!p)return;const n=AC.currentTime,g=p.g.gain;try{g.cancelScheduledValues(n);g.setValueAtTime(g.value,n);g.linearRampToValueAtTime(0,n+t);p.s.stop(n+t+.05)}catch{}}
// music('home') changes the piece softly, music(null) stops it
function music(k){WANT=k;tune()}
function tune(){if(!AC||AC.state!='running')return;const k=MUSIC?WANT:null;if(PLAY?.k==k)return;if(!k){fadeOut(PLAY);PLAY=null;return}
 if(tune.b==k)return;tune.b=k;getSong(k).then(d=>{if(tune.b==k)tune.b=null;if(!d||WANT!=k||!MUSIC||PLAY?.k==k)return;fadeOut(PLAY,1);const s=AC.createBufferSource(),g=AC.createGain(),[a,z,f]=SONG[k],n=AC.currentTime;s.buffer=d;s.loop=true;s.loopStart=a;s.loopEnd=z;g.gain.setValueAtTime(0,n);g.gain.linearRampToValueAtTime(MVOL*DIM,n+.5);s.connect(g).connect(AC.destination);s.start(n,f);PLAY={k,s,g};for(const q in MBUF)if(q!=k&&q!='home')delete MBUF[q]})}
function setMusic(on){MUSIC=!!on;tune();session()}
// quieter while the game is paused
function dimMusic(v){if(v==DIM)return;DIM=v;if(PLAY)PLAY.g.gain.setTargetAtTime(MVOL*v,AC.currentTime,.15)}
// the melody at the end of a battle: the music stops first, so nothing else is heard with it
function jingle(k){music(null);if(!AC||MUTE||AC.state!='running')return;const go=d=>{if(!d)return;JOUT?.stop?.();const s=JOUT=AC.createBufferSource(),g=AC.createGain();s.buffer=d;g.gain.value=.95;s.connect(g).connect(AC.destination);s.start(AC.currentTime+.12);jingle.k=k};JBUF[k]?go(JBUF[k]):openMp3(JING[k]).then(d=>{JBUF[k]=d;go(d)})}
setInterval(()=>{if(AC?.state!='running'||document.hidden)return;tune();for(const k in JING)if(!JBUF[k]&&!jingle.o){jingle.o=1;openMp3(JING[k]).then(d=>{JBUF[k]=d;jingle.o=0});break}},700);
