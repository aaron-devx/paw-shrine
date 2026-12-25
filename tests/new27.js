// The 27 guardians of version 1.1: do all traits, skills and mutations really work, are they as strong as the old ones, can a battle be saved?
// node tests/new27.js [id,id..]   parts: 1 stages, 2 effects, 3 save, 4 damage, 5 speed
const {X,play,IDS}=require('./core.js');const only=process.argv[2]?.split(','),NEW=X.ROSTER.slice(20).filter(r=>!only||only.includes(r.id)),OLD=X.ROSTER.slice(0,20);
const R0=s=>()=>(s=(s*16807)%2147483647)/2147483647;let bad=0;const fail=(...a)=>{bad++;console.log('  FAIL',...a)};const finite=(g,n)=>{for(const u of g.units)if(!isFinite(u.m+u.spd+u.cr+u.R+u.x))fail(n,'bad number of',u.k);for(const e of g.T)if(!isFinite(e.hp+e.d+e.x+e.y))fail(n,'bad number of an enemy',e.type||e.kind)};
const best=(g,R=300)=>{let b,s=-1;for(let r=2;r<g.st.rows-2;r++)for(let c=1;c<4;c++)if(g.free(c,r)){const q=X.cell(c,r,g.st.top),v=g.cover({x:q[0],y:q[1],R});if(v>s){s=v;b=[c,r]}}return b};
// 1. every form in a normal stage with a neutral team
let t0=Date.now();for(const r of NEW)for(let f=1;f<=4+r.m.length;f++){const n=(r.id.length*7+f*9)%60+10,name=r.id+f;try{let put=0;const g=play({n,seed:f+3,team:[r.id,'duck','squirrel','shiba','hedge'],s:f%2?5:3,mut:.6,maxT:130,mul:.8,check(g){if(!put&&g.t>3){put=1;const q=best(g);if(q){const u=g.mk(r.id,f,...q);g.units.push(u)}}if(g.t%1<.05)finite(g,name)}});const old=g.units.length;if(!old)fail(name,'no units')}catch(e){fail(name,e.stack.split('\n').slice(0,3).join(' '))}}
console.log('1. stages',Date.now()-t0,'ms');
// 2. effects. p: trait at 2 stars, u: at 5 stars, 5 and 6: mutations, s: skill. A word is an event, a function gets (game, unit, neighbour).
const any=(g,f)=>g.T.some(e=>e.kind!='cap'&&f(e)),zn=k=>g=>g.zones.some(z=>z.kind==k),wl=k=>g=>g.walls.some(z=>z.kind==k),sh=k=>g=>g.shots.some(z=>z.spr==k);
const CHK={
 dragon:{p:(g,u)=>u.z.rise>4,u:g=>g.ex.flood>g.t&&g.worms.some(w=>w.s2T>g.t),5:'ink',6:['whirl',zn('whirl')],s:sh('wave')},
 wolf:{p:['big3'],u:['howl',(g,u,v)=>v.spd>1.29],5:sh('avalanche'),6:g=>g.pets.some(p=>p.spr=='ghostwolf'),s:'leap'},
 lion:{p:['stare',g=>any(g,e=>e.mark>g.t)],u:['door'],5:[zn('smoke'),g=>any(g,e=>(e.w||e).mute>g.t)],6:sh('rocket'),s:wl('gate')},
 raven:{p:g=>any(g,e=>e.rvN>5),u:(g,u)=>u.cr>.3,5:'mirror',6:['scare',g=>g.worms.some(w=>w.back>0)],s:sh('blade')},
 tapir:{p:'doze',u:['sweet',(g,u,v)=>g.ex.sweet>g.t&&v.spd>1.29],5:['nightmare',g=>g.worms.some(w=>w.back>0)],6:['fortune',sh('gold')],s:g=>g.T.filter(e=>(e.w||e).hold>.5||e.hold>.5).length>3},
 bear:{p:zn('honey'),u:['queen'],5:['nap','angry'],6:'guard',s:g=>g.T.filter(e=>e.sting>g.t+4).length>4},
 crane:{p:(g,u,v)=>v.R>X.KIND.duck.R+44+20,u:(g,u,v)=>v.harb==2,5:['fold',(g,u,v)=>g.units.some(q=>q.sure>0)],6:'dawn',s:(g,u,v)=>g.ex.light>g.t&&v.m>1.2},
 snake:{p:'venomjump',u:'overdose',5:['rattle',g=>g.ex.rat>g.t],6:['stone','crumble'],s:g=>g.T.filter(e=>e.po>3).length>4},
 tanuki:{p:'pot',u:sh('leafs'),5:zn('tea'),6:'mask',s:'pot'},
 monkey:{p:(g,u)=>u.z.heat>5,u:(g,u,v)=>v.cr>.17,5:'steam',6:zn('glass'),s:'slam'},
 bat:{p:['cr'],u:['pushed'],5:['drink','heart'],6:['speaker',g=>g.ev.some(e=>e.type=='sound'&&e.sp)],s:'sound'},
 octo:{p:g=>any(g,e=>e.stm>=5),u:(g,u)=>u.spd>1.39,5:'drag',6:g=>g.shots.filter(s=>s.spr=='ball').length>3,s:g=>g.T.filter(e=>e.stm>=3).length>4},
 seal:{p:zn('ice'),u:g=>g.shots.some(s=>s.spr=='stone'&&s.big),5:[sh('machine'),g=>any(g,e=>e.broken)],6:['fall',zn('hole')],s:g=>g.shots.filter(s=>s.spr=='stone'&&s.rr==75).length>2},
 boar:{p:g=>g.shots.some(s=>s.up>.1&&s.seen.length>1),u:['pierce'],5:['magnet','shock'],6:(g,u)=>g.ex.scrap>9&&u.m>1.1,s:g=>g.shots.some(s=>s.spr=='boarrun'&&s.t=='roll')},
 koala:{p:['cheer',(g,u)=>g.units.some(q=>q.fast>0&&q.fastK>=.5)],u:['refill'],5:['charm',g=>g.bugs.some(b=>b.charm>g.t&&b.back>0)],6:['grow',(g,u,v)=>v.m>1.09],s:(g,u,v)=>g.ex.brew>g.t&&v.spd>1.39},
 chame:{p:['hidden'],u:g=>any(g,e=>e.wk>5),5:[0,1,2].map(c=>g=>g.zones.some(z=>z.kind=='paint'&&z.c==c)),6:['picture',g=>g.units.some(q=>q.mir&&q.k!='chame')],s:g=>g.shots.filter(s=>s.spr=='dart').length>5},
 mouse:{p:(g,u)=>u.cr>.17,u:['pierce'],5:['dynamite','boomd'],s:g=>g.shots.filter(s=>s.spr=='pick').length>7},
 pug:{p:['backdraft'],u:(g,u)=>u.spd>1.34,5:'burst',s:g=>g.zones.filter(z=>z.kind=='fire').length>2},
 pig:{p:g=>any(g,e=>(e.w||e).s2T>g.t),u:g=>g.shots.some(s=>s.spr=='pizza'&&s.big),5:'bank',s:g=>g.shots.filter(s=>s.t=='fire').length>5},
 cow:{p:(g,u,v)=>v.m>1.07*X.TPOWR,u:(g,u,v)=>v.spd>1.19,5:'ufo',s:'heart'},
 goose:{p:'honk',u:['noresp'],5:'spin',s:g=>g.worms.some(w=>w.back>1.5)},
 skunk:{p:g=>any(g,e=>e.nohl>g.t),u:'gasend',5:'love',s:g=>g.zones.filter(z=>z.kind=='gas').length>3},
 beaver:{p:wl('dam'),u:g=>g.walls.some(w=>w.kind=='dam'&&w.max>2.8),5:zn('saw'),s:wl('bigdam')},
 sloth:{p:'yawn',u:['mail'],5:['turbo'],s:g=>g.worms.some(w=>w.s2==.4&&w.s2T>g.t+3)},
 parrot:{p:'repeat',u:'sky',5:sh('tornado'),s:'sky'},
 llama:{p:['wait'],u:'freeze',5:'wind',s:g=>g.T.filter(e=>e.froz>g.t).length>2},
 gecko:{p:g=>g.shots.some(s=>s.grip>0),u:'tailoff',5:['orbit',g=>g.shots.some(s=>s.t=='ray')],s:g=>g.shots.filter(s=>s.t=='stick').length>7},
 hippo:{p:g=>g.shots.filter(s=>s.t=='geyser').length>2,u:(g,u)=>u.m>1.05*1.2,5:g=>g.shots.filter(s=>s.t=='geyser').length>5,s:g=>g.shots.filter(s=>s.t=='geyser').length>6}};
X.TPOWR=1;
function scene(k,f,s,skill){const st=X.stage(20),R=R0(k.length*31+f*7+s+11),g=new X.Game(st,{team:[k,'duck','squirrel'],own:{[k]:{l:1,s}},plan:{waves:[{t:9e9,mobs:[]}],caps:0,mul:1,capStop:.42},rand:R,empty:1,fx:null});g.spots={};g.frozen=new Set;g.maxH=20;g.hearts=9;
 const [c,r]=best(g),u=g.mk(k,f,c,r);g.units.push(u);let v=null;for(const [q,w,j] of [[c+1,r,'duck'],[c-1,r,'squirrel'],[c,r+1,'duck'],[c,r-1,'squirrel'],[c+1,r+1,'duck'],[c-1,r-1,'duck']])if(g.free(q,w)){const n=g.mk(j,2,q,w);g.units.push(n);if(!v||j=='duck'&&v.k!='duck')v=n}g.units.forEach(q=>g.refresh(q));
 const d0=g.dAt(u.x,u.y);g.wi=1;g.wt=0;g.wave({segs:[[10,X.DMG[f]*40]],head:X.DMG[f]*300,v:26});g.worms[0].s.forEach((e,i)=>e.d=d0-60-i*62);
 return {g,u,v,d0,R}}
// what cannot be seen from outside is watched here: the options of a hit, compared with a hit without the trait
function spy(g,k,s,seen){const be=g.bees2;g.bees2=function(e,d,t){const u=this.units.find(u=>u.k=='bear');if(u&&d>this.dmg(u)*.35&&(e.boss||e.kind=='head'))seen.add('queen');return be.call(this,e,d,t)};const p2=g.pre2,h=g.hit;g.pre2=function(e,u,o,p){const hp=e.hp>=e.max,br=e.burn>0,n=p2.call(this,e,u,o,p);if(u.k==k&&s>=2){if(hp&&n.m>=3)seen.add('big3');if(br&&n.m>1.2)seen.add('backdraft');if(o.cr>0)seen.add('cr')}if(u.k==k&&s>=5){if(n.m>1.3&&this.dm(e)>this.L*.667)seen.add('door');if(n.pierce)seen.add('pierce');if(n.m==1.25)seen.add('noresp')}return n};
 const w=g.push;g.push=function(e,px){if((px==34||px==10)&&s>=5)seen.add('pushed');return w.call(this,e,px)}}
let n2=0;t0=Date.now();
for(const r of NEW){const k=r.id,C=CHK[k];for(const part of ['p','u','s',...r.m.map((_,i)=>5+i)]){const f=part>4?part:3,s=part=='p'?2:part=='u'?5:part=='s'?1:3,want=[].concat(C[part]),done=new Set,seen=new Set;let info='';
 try{const {g,u,v,d0,R}=scene(k,f,s);spy(g,k,s,seen);if(k=='bat'&&part==5){g.ex.blood=15;for(let i=0;i<6;i++)g.add('beetle',3,d0-i*60)}let sp=0,sk=part=='s'?3:1e9,boss=0,wake=0;
  for(let t=0;t<60&&done.size<want.length;t+=.05){if((sp-=.05)<=0){sp=1.1;const ty=['beetle','snail','toad','slime','mush','moth'][(t/1.1|0)%6];g.add(ty,X.DMG[f]*(5+R()*14),d0-380)}
   if(!boss&&t>6){boss=1;const b=g.add('kingtoad',X.DMG[f]*4000,d0-260);b.cd=2}
   if(t>=sk){sk=1e9;g.charge[k]=100;if(!g.skill(k))fail(k,'the skill does not start')}
   if(k=='koala'&&part=='u'&&t>4&&!wake){wake=1;g.charge.duck=100;g.skill('duck');if(g.charge.duck>=25)seen.add('refill')}
   if(k=='sloth'&&part=='u'&&t>10&&g.charge.duck>0&&u.n){const c=g.charge.duck;g.charge.duck=0;const b=g.pick(u,u.R);if(b){g.attack(u,b);if(g.charge.duck>=2)seen.add('mail')}g.charge.duck=c}
   if(k=='chame'&&part=='p'&&t>2){if(!g.nearUnits(u.x,u.y,30).includes(u))seen.add('hidden')}
   if(k=='llama'&&part=='p'){const b=g.bugs.find(b=>b.hp>50);if(b){const c=b.cd=3;g.hit(b,1,u,{});if(b.cd>c)seen.add('wait')}}
   if(k=='tapir'&&part=='u'&&t>3&&!wake){wake=1;const a=g.spawnUnit('duck',3,[u.x,u.y]),b=g.spawnUnit('duck',3,[u.x,u.y]),R1=g.rand;g.choice={a,b};g.rand=()=>.84;g.choose(1);g.rand=R1;}
   if((k=='gecko'&&part=='u'||k=='bear'&&part==6)&&t>3&&!wake){wake=1;(k=='bear'?v:u).imm=0;g.inflict(k=='bear'?v:u,'stun',2)}
   if(['lion','pug'].includes(k)&&part=='u'&&t>5&&!wake){wake=1;const b=g.add('snail',1e6,g.L*.7);b.v=2;g.pos(b);const q=g.near(b.x,b.y);if(q)g.put(u,...q)}
   for(const b of g.bugs)if(b.boss&&b.d>d0+300)b.d-=500;for(const w of g.worms)if(w.s[0]&&w.s[0].d>d0+800)w.s.forEach(e=>e.d-=900);
   if(k=='octo'&&part=='u'||k=='bat'&&part==5||k=='cow'&&part=='s')g.hearts=9;else g.hearts=20;
   g.step(.05);g.over=null;for(const e of g.ev)seen.add(e.type);want.forEach((w,i)=>{if(typeof w=='function'?w(g,u,v):seen.has(w))done.add(i)});g.ev.length=0;finite(g,k+part)}
  n2++;if(done.size<want.length)fail(k,part,'never happened:',want.filter((_,i)=>!done.has(i)).map(String).join(' ; '))}catch(e){fail(k,part,e.stack.split('\n').slice(0,4).join(' '))}}}
console.log('2.',n2,'effects',Date.now()-t0,'ms');
// 3. save in the middle of a battle, as text, and go on
t0=Date.now();for(const r of NEW)for(const f of [4,...r.m.map((_,i)=>5+i)]){const k=r.id;try{const {g,u,d0,R}=scene(k,f,5);for(let i=0;i<4;i++)g.add('snail',X.DMG[f]*200,d0-i*90);for(let t=0;t<14;t+=.05){g.step(.05);g.ev.length=0}g.over=null;const txt=JSON.stringify(g.snap2()),q=new X.Game(g.st,{team:g.team,own:g.own,plan:{...g.plan},rand:R,fx:null}).restore(JSON.parse(txt));
  const a=q.units.find(x=>x.id==u.id);if(!a)fail(k+f,'lost');else if(JSON.stringify(a.z)!=JSON.stringify(u.z))fail(k+f,'forgot',JSON.stringify(u.z),JSON.stringify(a.z));if(JSON.stringify(q.ex)!=JSON.stringify(g.ex))fail(k+f,'ex differs');if(q.zones.length!=g.zones.length&&!g.zones.some(z=>!g.units.includes(z.u)))fail(k+f,'zones',g.zones.length,q.zones.length);
  const same=o=>JSON.stringify(o,(k,v)=>['bt','uid'].includes(k)?undefined:v);if(same(q.snap2())!=same(JSON.parse(txt)))fail(k+f,'the second save is different');for(let t=0;t<10;t+=.05){q.step(.05);q.ev.length=0}finite(q,k+f+' restored')}catch(e){fail(k+f,'save',e.stack.split('\n').slice(0,3).join(' '))}}
// a battle saved by version 1.0 has no z, ex or zones
{const g=play({n:9,team:['fox','capy','owl'],maxT:40}),s=JSON.parse(JSON.stringify(g.snap2()));delete s.ex;delete s.zones;s.units.forEach(u=>delete u.z);const q=new X.Game(g.st,{team:g.team,own:{},plan:{...g.plan}}).restore(s);for(let i=0;i<200;i++)q.step(.05);if(!q.ex||q.units.some(u=>!u.z))fail('an old battle does not open')}
console.log('3. save',Date.now()-t0,'ms');
// 4. damage per second of one guardian alone, against the average of the old ones of its tier: a worm, small enemies, a boss; 0 and 5 stars
function dps(k,f,s,sc,n){const st=X.stage(n),R=R0(5007),g=new X.Game(st,{team:[k],own:{[k]:{l:1,s}},plan:{waves:[{t:9e9,mobs:[]}],caps:0,mul:1,capStop:.42},rand:R,empty:1,fx:null});g.spots={};g.hearts=g.maxH=1e9;const T0=45,D=X.DMG[f],H=D*5;let b,bs=-1;for(let r=2;r<st.rows-2;r++)for(let c=0;c<5;c++)if(g.free(c,r)){const q=X.cell(c,r,st.top),v=g.cover({x:q[0],y:q[1],R:300});if(v>bs){bs=v;b=[c,r]}}
 const u=g.mk(k,f,...b);g.units.push(u);u.imm=1e9;const d0=g.dAt(u.x,u.y);g.wt=0;g.wi=1;if(sc==0)g.wave({segs:[[14,1e7]],head:1e7,v:30});if(sc==2)g.add('kingtoad',1e7,0);for(const w of g.worms)w.s.forEach((e,i)=>e.d=d0-120-i*62);for(const b of g.bugs)b.d=d0-200;
 let sum=0,sp=0;for(let t=0;t<T0;t+=.05){if(sc==1&&(sp-=.05)<=0){sp=1.3;g.add(['beetle','toad','slime','mush','moth'][R()*5|0],H*(1+R()),d0-420)}g.step(.05);u.st=null;g.over=null;for(const e of g.ev)if(e.type=='hit'&&e.e.kind!='cap')sum+=e.d;g.ev.length=0;g.charge[k]=0;for(const w of g.worms)if(w.s[0]&&w.s[0].d>d0+700)w.s.forEach(e=>e.d-=900);for(const b of g.bugs)if(b.d>d0+(b.boss?350:700)){if(b.boss)b.d-=700;else b.gone=1}}return sum/T0/D}
t0=Date.now();const m=(k,f)=>[0,1,2].map(sc=>[0,5].reduce((a,s)=>a+[4,20].reduce((q,n)=>q+dps(k,f,s,sc,n),0)/4,0)),base={},W=[.4,.4,.2];
for(const t of new Set(NEW.map(r=>r.t)))for(const F of [[1],[2],[3],[4],[5,6]]){const l=[];for(const r of OLD.filter(r=>r.t==t))for(const f of F)if(f<=4+r.m.length)l.push(m(r.id,f));F.forEach(f=>base[t+f]=[0,1,2].map(i=>l.reduce((a,x)=>a+x[i],0)/l.length))}
for(const r of NEW){const v=[];for(let f=1;f<=4+r.m.length;f++)v.push(m(r.id,f).reduce((a,x,i)=>a+x/base[r.t+f][i]*W[i],0));const lim=[.35,.15,.15,.15,.15,.15],b=v.some((x,i)=>Math.abs(x-1)>lim[i]);if(b)fail(r.id,'damage');console.log('  '+r.id.padEnd(9)+r.t.padEnd(10)+v.map(x=>x.toFixed(2)).join('  '))}
console.log('4. damage (1 = average of the old ones; forms 1 to 6)',Date.now()-t0,'ms');
// 5. a very full field: 24 new guardians of all forms, 260 enemies
{const g=new X.Game(X.stage(140),{team:NEW.slice(0,5).map(r=>r.id),own:Object.fromEntries(X.ROSTER.map(r=>[r.id,{l:9,s:5}])),plan:{waves:[{t:9e9,mobs:[]}],caps:0,mul:1,capStop:.42},rand:R0(9),empty:1,fx:null});g.team=X.ROSTER.slice(20).map(r=>r.id);g.team.forEach(k=>g.charge[k]=0);g.frozen=new Set;const l=X.ROSTER.slice(20).flatMap(r=>r.m.map((_,i)=>[r.id,5+i]));l.sort(()=>g.rand()-.5);for(let i=0;i<24;i++)g.spawnUnit(...l[i],g.path.at(g.L*(.1+i*.034)));for(let i=0;i<260;i++)g.add(['beetle','toad','slime','snail','mush'][i%5],9e6,g.L*.04+i*g.L*.0032);const a=[];for(let i=0;i<300;i++){for(const b of g.bugs)if(b.d>g.L*.9)b.d=60;const s=process.hrtime.bigint();g.step(1/30);a.push(Number(process.hrtime.bigint()-s)/1e6);g.ev.length=0;g.hearts=20;g.over=null}a.sort((x,y)=>x-y);console.log('5. one step with',g.units.length,'guardians and',g.T.length,'enemies: middle',a[150].toFixed(2),'ms, slowest 1%',a[296].toFixed(2),'ms, things in the air',g.shots.length)}
console.log(bad?bad+' problems':'all good');process.exit(bad?1:0);
