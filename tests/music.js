// Music: every piece opens and loops, the right piece plays on each screen, the switch works, and the ends of a battle have their own melodies.
const U=require('./ui.js'),{full}=require('./shots.js');let bad=0;const ok=(n,v)=>{console.log(v?'ok  ':'FAIL',n);if(!v)bad++};
(async()=>{const sv=full();sv.opt={...sv.opt,snd:1,amb:0,mus:1,q:2};const g=await U.open({save:sv,d:1}),p=g.p,at=(k,t=15000)=>p.waitForFunction(k=>PLAY?.k==k,k,{timeout:t}).then(()=>true,()=>false);
 await p.touchscreen.tap(200,300);ok('home',await at('home'));
 ok('the speaker gets music',await p.evaluate(async()=>{const a=AC.createAnalyser();a.fftSize=2048;PLAY.g.connect(a);const d=new Float32Array(2048);let m=0;for(let i=0;i<40;i++){await new Promise(r=>setTimeout(r,40));a.getFloatTimeDomainData(d);for(const x of d)m=Math.max(m,Math.abs(x))}return m>.02}));
 await p.evaluate(()=>PV.show('S'));ok('summon screen',await at('summon'));
 await p.evaluate(()=>PV.start(2));ok('early battle',await at('battle1',40000));
 await p.evaluate(()=>{PV.V.gm.bugs.push({type:'crab',boss:1,d:-5,hp:9,x:0,y:0})||0});ok('boss',await at('boss'));
 await p.evaluate(()=>{PV.end('win',PV.B.g);});ok('winning: the music stops, the melody plays',await p.waitForFunction(()=>!PLAY&&jingle.k=='win',null,{timeout:5000}).then(()=>true,()=>false));
 await p.evaluate(()=>{jingle.k='';PV.leave()});ok('home again',await at('home'));
 await p.evaluate(()=>PV.start(80));ok('late battle',await at('battle2',40000));await p.evaluate(()=>{PV.V.gm.hearts=0;PV.end('lose',PV.B.g)});ok('losing has its own melody',await p.waitForFunction(()=>jingle.k=='lose',null,{timeout:5000}).then(()=>true,()=>false));await p.evaluate(()=>PV.leave());await at('home');
 await p.evaluate(()=>{PV.SV.opt.mus=0;setMusic(0)});ok('switch off',await p.evaluate(()=>!PLAY));await p.evaluate(()=>setMusic(1));ok('switch on',await at('home'));
 const L=await p.evaluate(async()=>{const o={};for(const k in SONG){const b=await getSong(k),[a,z]=SONG[k];o[k]=!!b&&b.duration>=z-.001&&b.sampleRate<=48000}for(const k in JING){const b=await openMp3(JING[k]);o[k]=b.duration>2.5&&b.duration<6}return o});ok('all pieces open '+JSON.stringify(L),Object.values(L).every(Boolean));
 ok('no errors '+Object.keys(g.er),!Object.keys(g.er).length);await g.close();process.exit(bad?1:0)})()
