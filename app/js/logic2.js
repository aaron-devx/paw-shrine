// Rules of the 27 guardians of roster2.js. own: they use attack2/extra2/pre2/post2 here. u.z holds what a guardian must remember (it is saved with the battle), this.ex the same for the battle.
// New attack types: breath (cone, many hits), chain (jumps, each one stronger), slam (hammer on the ground), wing (two blades in a curve), beam (stays on one enemy), venom (layers of poison), sound (wave that grows).
// w: half angle of a cone. sp: splash. n: shots by form.
Object.assign(KIND,{
 dragon:{type:'breath',el:'Water',R:300,dm:1.79,cd:1.7,n:[0,1,2,3,4,4,4],w:.42,wet:1},
 wolf:{type:'chain',el:'Ice',R:310,dm:1.02,cd:1.3,n:[0,2,3,3,4,4,4],chill:1},
 lion:{type:'slam',el:'Fire',R:320,dm:1.02,cd:1.9,sp:[0,86,94,102,120,120,120],burn:1},
 raven:{type:'wing',el:'Critical',R:340,dm:.51,cd:1.35,crit:.12},
 bear:{type:'lob',el:'Leaf',R:330,dm:1.4,cd:1.7,sp:[0,74,82,90,108,108,108],spr:'hive'},
 crane:{type:'beam',el:'Support',R:340,dm:.48,cd:.34},
 snake:{type:'venom',el:'Leaf',R:320,dm:.65,cd:1.05,n:[0,1,2,2,2,2,2],v:760,spr:'venom'},
 tanuki:{type:'shot',el:'Leaf',R:320,dm:1.02,cd:1.05,n:[0,2,2,2,3,3,3],v:820,spr:'card'},
 monkey:{type:'slam',el:'Fire',R:280,dm:1.03,cd:1.3,sp:[0,84,92,100,116,116,116],burn:1},
 bat:{type:'sound',el:'Critical',R:310,dm:1.28,cd:1.6,w:.5,crit:.1},
 octo:{type:'root',el:'Water',R:325,dm:1.05,cd:1.45,n:[0,2,2,3,4,4,4],wet:1},
 seal:{type:'roll',el:'Ice',R:350,dm:1.56,cd:1.9,pierce:3,spr:'stone',chill:1},
 boar:{type:'cone',el:'Thunder',R:330,dm:2.45,cd:1.6,n:[0,1,1,1,1,1,1],v:1250,spr:'boarrun'},
 koala:{type:'lob',el:'Support',R:310,dm:1.09,cd:1.5,n:[0,1,2,2,2,2,2],sp:[0,66,72,78,92,92,92],spr:'cup'},
 chame:{type:'shot',el:'Leaf',R:560,dm:4.87,cd:2,v:1700,spr:'dart'},
 mouse:{type:'shot',el:'Critical',R:310,dm:1,cd:.5,v:1000,spr:'pick'},
 pug:{type:'breath',el:'Fire',R:235,dm:.94,cd:2.1,n:[0,1,2,3,3,3,3],w:.5,burn:1},
 pig:{type:'boom',el:'Fire',R:315,dm:.75,cd:2,v:620,spr:'pizza',burn:1},
 cow:{type:'lob',el:'Support',R:315,dm:1.42,cd:1.45,sp:[0,64,72,80,96,96,96],spr:'milk'},
 goose:{type:'cone',el:'Water',R:290,dm:.69,cd:1.35,n:[0,3,3,4,5,5,5],v:780,spr:'pond',wet:1},
 skunk:{type:'lob',el:'Leaf',R:305,dm:.53,cd:2.1,sp:[0,70,76,84,98,98,98],spr:'perfume'},
 beaver:{type:'roll',el:'Leaf',R:315,dm:1.12,cd:1.9,pierce:4,spr:'log'},
 sloth:{type:'lob',el:'Support',R:330,dm:2.8,cd:3,sp:[0,78,86,94,110,110,110],spr:'parcel'},
 parrot:{type:'bolt',el:'Thunder',R:325,dm:1.07,cd:1.25,n:[0,2,2,2,3,3,3]},
 llama:{type:'shot',el:'Ice',R:330,dm:1.9,cd:1.15,v:760,spr:'spit',chill:1},
 gecko:{type:'shot',el:'Thunder',R:310,dm:2.26,cd:1.1,v:820,spr:'neon',sp:[0,66,72,80,92,92,92]},
 hippo:{type:'root',el:'Water',R:305,dm:1.21,cd:1.45,sp:[0,68,76,84,100,100,100],wet:1},
 tapir:{type:'lob',el:'Support',R:325,dm:1.95,cd:1.6,sp:[0,70,78,86,102,102,102],spr:'jar'}});
const NEW27=ROSTER.slice(20).map(r=>r.id);for(const k of NEW27)KIND[k].own=1;
Object.assign(MM,{dragon1:.72,dragon2:.75,dragon3:1.12,dragon4:1.22,dragon5:1.11,dragon6:1.19,wolf1:1.23,wolf2:.79,wolf3:1.18,wolf5:.72,wolf6:1.2,lion1:1.16,lion5:1.1,lion6:.75,raven6:1.52,bear5:.64,bear6:1.47,crane2:1.1,crane3:1.1,crane4:.85,crane5:1.15,crane6:1.1,snake1:2.12,snake4:1.13,snake5:1.33,snake6:1.16,tanuki3:1.11,tanuki5:.68,monkey2:.81,monkey6:.82,bat4:1.16,bat6:1.19,octo1:1.21,octo2:1.24,octo5:1.26,octo6:.53,seal6:.87,boar4:1.08,boar5:.87,boar6:1.34,koala1:2.13,koala4:1.17,koala5:1.25,koala6:1.62,chame2:.89,chame4:1.17,chame5:.77,chame6:1.41,mouse5:.8,pug2:.85,pug5:1.63,pig5:1.27,cow1:1.33,cow2:1.12,cow5:1.62,goose2:1.22,goose5:1.17,skunk5:1.76,beaver5:1.37,sloth5:1.26,parrot4:.77,parrot5:1.15,llama5:1.13,gecko5:1.23,hippo1:1.25}); // evens out the forms, found with tests/new27.js
Object.assign(SKILL,{
 dragon:['The river rises','Water runs over the full path. It hits all enemies 3 times and pushes them back.'],
 wolf:['White hunt','8 fast jumps on the strongest enemies. Each jump freezes for a short time.'],
 lion:['Closed today','A stone gate stops the path for 4 seconds and burns the enemies in front.'],
 raven:['Final notice','A storm of black wings: 16 hits on the 6 strongest enemies.'],
 bear:['Angry swarm','All enemies get bees that sting for 6 seconds.'],
 crane:['Great light','All guardians reach 20% farther and deal 30% more damage for 7 seconds.'],
 snake:['House special','All enemies get 4 layers of poison.'],
 tanuki:['Now you see it','All small enemies become pots for 3 seconds. The front loses 3 tiles.'],
 monkey:['Full forge','5 hot hammer hits run along the path from the front.'],
 bat:['Last song','3 sound waves hit all enemies.'],
 octo:['Audit','Stamps all enemies 3 times and hits them.'],
 seal:['Perfect ending','3 heavy stones slide up the full path.'],
 boar:['Storm post','A charge runs up the full path and hits everything.'],
 koala:['Coffee for all','All guardians wake up and attack 40% faster for 7 seconds.'],
 chame:['Mission file','6 darts hit the strongest enemy. They go through shells and shields.'],
 mouse:['Big job','10 critical hits on the first enemies.'],
 pug:['Wrong tank','Puts fire on 5 places of the path.'],
 pig:['Party order','8 hot pizzas fall on the enemies in front.'],
 cow:['Fresh milk','Gives back 1 heart and wakes all guardians. They cannot be stopped for 6 seconds.'],
 goose:['Park closed','Shouts at all enemies. They run back for 2 seconds.'],
 skunk:['Signature scent','4 perfume clouds lie on the path in front.'],
 beaver:['Big dam','A large dam stops the path for 6 seconds.'],
 sloth:['Sunday','All enemies move at 40% speed for 5 seconds.'],
 parrot:['Storm warning','12 lightning bolts hit the enemies in front.'],
 llama:['Black slope','Ice on the front: the enemies freeze for 2 seconds and slide back.'],
 gecko:['City lights','Puts a sticky light on 12 enemies.'],
 tapir:['Collect the nightmares','Takes a bad dream from each enemy. They stop for 1.5 seconds and get damage.'],
 hippo:['Main valve','8 hot jets push the enemies in front back.']});
// what the zones of the new guardians do two times a second to an enemy inside; crack is a normal zone with damage
const ZONE2={
 honey:(g,e)=>g.slowBy(e,.6,.7),ice:(g,e)=>g.slowBy(e,.75,.7),
 gas:(g,e,z)=>{if(z.p){g.slowBy(e,1-.2*z.p,.7);e.nohl=g.t+.7}g.hit(e,z.d,z.u,{dot:1})},
 smoke:(g,e,z)=>{(e.w||e).mute=g.t+.8;if((e.type=='snail'||e.type=='candy')&&!e.broken){e.broken=1;g.say('shell',{x:e.x,y:e.y})}g.hit(e,z.d,z.u,{dot:1})},
 tea:(g,e,z)=>g.hit(e,z.d*(1+.25*(z.L-z.life)),z.u,{dot:1}),
 glass:(g,e,z)=>{const v=e.w?(e.w.hold>0||e.w.lull>0?.5:e.w.v/28):e.hold>0?.5:e.v/40;g.hit(e,z.d*Math.min(2,v),z.u,{dot:1})},
 saw:(g,e,z)=>g.hit(e,z.d,z.u,{side:1}),
 whirl:(g,e,z)=>g.hit(e,z.d,z.u,{dot:1}),
 paint:(g,e,z)=>{if(z.c==1)g.slowBy(e,.65,.7);else if(z.c==2)e.mark=g.t+.7;else g.hit(e,z.d,z.u,{dot:1})},
 hole:(g,e,z)=>{if(e.kind=='bug'&&!e.boss){if(z.left>0&&!(e.fell>g.t)){z.left--;e.fell=g.t+6;g.say('fall',{x:e.x,y:e.y,e});g.hold(e,1.2);g.hit(e,z.d*10,z.u,{side:1,pierce:1});if(!z.left)z.life=.4}}else g.hit(e,z.d,z.u,{dot:1})},
 scare:(g,e,z)=>{const q=e.w||e;if(q.scT>g.t)return;q.scT=g.t+7;q.back=e.w?(q.type?.6:1.6):e.boss?.5:1.8;g.say('scare',{x:e.x,y:e.y,r:60})},
 speaker:()=>{}};
Object.assign(Game.prototype,{
 // ---- small helpers
 fo2(x,y,r){return this.T.filter(e=>e.kind!='cap'&&e.hp>0&&!e.gone&&Math.hypot(e.x-x,e.y-y)<r+(e.rad||0))},
 fr2(u,R=9e9){let b=null;for(const e of this.T)if(e.kind!='cap'&&e.hp>0&&!e.gone&&e.d>30&&(!b||e.d>b.d)&&Math.hypot(e.x-u.x,e.y-u.y)<R)b=e;return b},
 top2(u,R=9e9,small){let b=null;for(const e of this.T)if(e.kind!='cap'&&e.hp>0&&!e.gone&&e.d>30&&!(small&&(e.kind!='bug'||e.boss))&&(!b||e.hp>b.hp)&&Math.hypot(e.x-u.x,e.y-u.y)<R)b=e;return b},
 on2(d){const p=this.path.at(Math.max(20,Math.min(this.L-60,d)));return [p[0],p[1]+22]},
 slowBy(e,f,t){const q=e.w||e;if(q.s2T>this.t&&q.s2<f)return;if(e.boss||q.type&&e.w)f=1-(1-f)*.5;q.s2=f;q.s2T=this.t+t},
 drag2(e,d,t=.5){if(e.boss&&e.kind=='bug')d*=.3;e.drg={d,t}},
 back2(e,px){if(e.w)e.w.push=Math.min(420,e.w.push+px*(e.w.type?.4:1));else this.drag2(e,-px)},
 zoneOn2(kind,d,r,life,u,o){const [x,y]=this.on2(d),q=this.zones.find(z=>z.kind==kind&&z.u===u&&Math.hypot(z.x-x,z.y-y)<50);if(q){q.life=Math.max(q.life,life);q.d=o?.d??q.d;return}this.zone({kind,x,y,r,life,u,...o})},
 // a cone from x,y: calls f for everything inside
 cone2(x,y,a,w,R,f){for(const e of this.T){if(e.hp<=0||e.gone)continue;const dx=e.x-x,dy=e.y-y,l=Math.hypot(dx,dy);if(l>R+20+(e.rad||0))continue;let q=Math.atan2(dy,dx)-a;q=Math.abs(Math.atan2(Math.sin(q),Math.cos(q)));if(q<w+(40+(e.rad||0))/Math.max(50,l))f(e,l)}},
 go2(u,e,d,o={},s={}){const K=KIND[u.k];this.shots.push({t:'go',spr:K.spr,x:u.x,y:u.y-60,e,d,v:K.v||760,u,o:{burn:K.burn,wet:K.wet,chill:K.chill,...o},delay:.12,...s})},
 lob2(u,e,d,s={}){const K=KIND[u.k];this.shots.push({t:'lob',spr:K.spr,x0:u.x,y0:u.y-95,x:u.x,y:u.y-95,e,ox:0,oy:0,p:0,T:.52,delay:.24,d,r:K.sp[u.f],u,o:{burn:K.burn,wet:K.wet,chill:K.chill},...s})},
 blast2(x,y,r,d,u,ev,o={}){this.say(ev,{x,y,r,k:u.k,u});return this.area(x,y,r,d,u,o)},
 strong2(u){return [...(u.adj||[])].filter(q=>!q.tmp&&!q.st).sort((a,b)=>b.f*10*b.m-a.f*10*a.m)[0]},
 bees2(e,d,t){e.sting=Math.max(e.sting||0,this.t+t);e.stD=Math.max(e.stD||0,d)},
 poison2(e,n,d){if(e.kind=='cap'||e.gone)return;e.po=Math.min(10,(e.po||0)+n);e.poD=Math.max(e.poD||0,d);e.poT=this.t+6;this.say('poison',{x:e.x,y:e.y,n:e.po,e})},
 // ---- numbers of a guardian
 numbers2(u,adj,p,s){const k=u.k,f=u.f,z=u.z||{},x=this.ex,r={m:1,v:0,cr:0,R:1},has=j=>adj.some(q=>q.k==j&&!q.tmp);
  if(has('cow'))r.m*=1+.08*this.ps('cow');if(has('crane')){r.R*=1+.12*this.ps('crane')}u.harb=has('crane')&&this.fin('crane')?2:1;
  if(this.fin('monkey')&&has('monkey'))r.cr+=.1;let g=0;for(const q of adj)if(q.k=='koala'&&q.f==6&&!q.st)g=Math.max(g,Math.min(5,(this.t-q.sit)/8|0));r.m*=1+.05*g;
  if(x.brew>this.t)r.v+=.4;if(x.sweet>this.t)r.v+=.3;if(x.pack>this.t)r.v+=.3;if(x.light>this.t){r.m*=1.3;r.R*=1.2}
  if(this.fin('cow')&&this.team.includes('cow')&&this.wi&&this.t-(this.wt||0)<6)r.v+=.2;
  if(!KIND[k].own)return r;
  if(k=='raven'&&s>=5&&x.rvW==this.wi)r.cr+=.01*Math.min(20,x.rv||0);
  if(k=='octo'&&s>=5&&this.hearts<=10)r.v+=.4;
  if(k=='mouse'&&p)r.cr+=Math.min(.3,.03*this.fo2(u.x,u.y,reachOf(k,f)).length)*p;
  if(k=='pug'&&s>=5&&this.T?.some(e=>e.kind!='cap'&&this.dm(e)>this.L*.667))r.v+=.35;
  if(k=='boar'&&f==6)r.m*=1+.01*Math.min(50,x.scrap||0);
  if(k=='hippo'&&s>=5&&this.T)r.m*=1+Math.min(.3,.02*this.T.reduce((a,e)=>a+(e.wet>this.t),0));
  return r},
 // ---- before the damage of a hit: returns the options with m (more damage), crit, pierce, cr
 pre2(e,u,o,p){const k=u.k,s5=this.fin(k),n={...o};let m=o.m||1;
  switch(k){
  case 'wolf':if(p&&e.hp>=e.max)m*=1+2*p;break;
  case 'lion':if(s5&&this.dm(e)>this.L*.667)m*=1.4;break;
  case 'raven':if(p&&!o.side&&(e.rvN=(e.rvN||0)+1)%5==0){n.crit=1;m*=1+p}break;
  case 'chame':if(s5&&e.wk)m*=1+.12*Math.min(5,e.wk);if(s5)e.wk=(e.wk||0)+1;break;
  case 'mouse':if(s5)n.pierce=1;break;
  case 'boar':if(s5&&!o.side)n.pierce=1;break;
  case 'pug':if(p&&e.burn>0)m*=1+.25*p;break;
  case 'goose':if(s5&&(e.boss||e.kind=='head'))m*=1.25;break;
  case 'seal':if(o.smash&&(e.type=='snail'||e.type=='candy')&&!e.broken){e.broken=1;this.say('shell',{x:e.x,y:e.y})}break}
  n.m=m;return n},
 // ---- after the damage of a hit
 post2(e,n,d,u,o,crit,p){const k=u.k,f=u.f,s5=this.fin(k),live=e.hp>0;
  switch(k){
  case 'dragon':if(f==5&&!e.inkT){e.inkT=this.t+4;e.ink=0}break;
  case 'raven':if(crit){if(this.ex.rvW!=this.wi){this.ex.rvW=this.wi;this.ex.rv=0}this.ex.rv++;if(f==5&&!o.side){const l=this.foes().filter(q=>q!==e&&q.d>30),q=l[this.rand()*l.length|0];if(q){this.say('mirror',{x:e.x,y:e.y,X:q.x,Y:q.y});this.hit(q,d*.6,u,{side:1})}}}break;
  case 'bear':if(!o.side&&live)this.bees2(e,d/(crit?2:1)*.22*(s5&&(e.boss||e.kind=='head')?2:1),3);break;
  case 'snake':if(o.venom&&live){this.poison2(e,1,this.dmg(u,.14));if(s5&&e.po>=10){const q=e.poD*10;e.po=0;this.blast2(e.x,e.y,110,q*1.4,u,'overdose',{side:1})}}break;
  case 'octo':if(p)e.stm=Math.min(Math.round(5*p),(e.stm||0)+1);break;
  case 'bat':if(crit&&s5&&live)this.push(e,e.w?10:34);break;
  case 'pig':if(p&&live)this.slowBy(e,1-.2*p,2);if(f==5&&!o.side)u.z.bank=(u.z.bank||0)+n*.25;break;
  case 'llama':if(p&&live){if(e.kind=='bug')e.cd=Math.min(12,e.cd+p);else if(e.w.type&&e.kind=='head')e.w.cd=Math.min(12,e.w.cd+p)}break}},
 // stops the effect of an enemy on a guardian
 guard2(u,k){if(u.k=='gecko'&&this.fin('gecko')&&k!='sleep'){this.say('tailoff',{x:u.x,y:u.y,u});u.imm=this.t+1;return true}
  const h=u.adj?.find(q=>q.k=='bear'&&q.f==6&&!q.st);if(!h)return false;this.say('guard',{x:u.x,y:u.y,u});u.imm=this.t+1;const e=this.fo2(u.x,u.y,620).sort((a,b)=>b.boss-a.boss)[0];if(e)this.bees2(e,this.dmg(h,.6),4);return true},
 // ---- an enemy falls
 dead2(e,u){
  if(e.po>0&&this.ps('snake')){const n=Math.ceil(e.po*.6);this.fo2(e.x,e.y,260).filter(q=>q!==e).sort((a,b)=>Math.hypot(a.x-e.x,a.y-e.y)-Math.hypot(b.x-e.x,b.y-e.y)).slice(0,Math.round(2*this.ps('snake'))).forEach(q=>{this.say('venomjump',{x:e.x,y:e.y,X:q.x,Y:q.y});this.poison2(q,n,e.poD)})}
  if(e.stone>this.t||e.stone&&e.stX){e.stone=0;this.crumb2(e)}
  for(const q of this.units){if(q.st)continue;
   if(q.k=='wolf'&&q.f==6&&this.pets.length<8&&Math.hypot(e.x-q.x,e.y-q.y)<q.R+160&&this.pets.filter(p=>p.u===q).length<4)this.pets.push({u:q,m:this.pets.length%2?1:-1,x:e.x,y:e.y,life:5,cd:.3,dir:1,born:this.t,d:this.dmg(q,.6),spr:'ghostwolf'});
   if(q.k=='boar'&&q.f==6)this.ex.scrap=Math.min(50,(this.ex.scrap||0)+1)}
  if(this.units.some(q=>q.k=='bat'&&q.f==5)&&(this.ex.blood=(this.ex.blood||0)+1)>=20){this.ex.blood=0;if(this.hearts<this.maxH){this.hearts++;this.say('heart',{})}}},
 crumb2(e){const d=e.stX||0;e.stX=0;if(d){this.say('crumble',{x:e.x,y:e.y,r:150});this.area(e.x,e.y,140,d,null,{dot:1})}},
 // ---- one attack
 attack2(u,b,k,x){const K=KIND[k],f=u.f,p=this.ps(k),s5=this.fin(k),z=u.z||(u.z={}),n=K.n?K.n[f]:1,dx=b.x-u.x,dy=b.y-u.y,a=Math.atan2(dy,dx),cap=b.kind=='cap',o={burn:K.burn,wet:K.wet,chill:K.chill};let D=this.dmg(u,x,k);
  const v=u.k==k?u:{...u,k};u.at=this.t;u.aim=Math.sign(dx);u.n++;if(!cap)u.busy=1;
  const list=()=>this.T.filter(e=>e.hp>0&&(e.kind=='cap')==cap&&Math.hypot(e.x-u.x,e.y-u.y)<u.R+20).sort((q,w)=>w.d-q.d);
  switch(k){
  case 'dragon':case 'pug':{if(k=='dragon'&&p){if(this.t-(z.last??-9)>4)z.rise=0;z.last=this.t;D*=1+Math.min(.6,.06*(z.rise||0))*p;z.rise=(z.rise||0)+1}
   this.say('breath',{x:u.x,y:u.y-30,a,r:u.R+30,w:K.w,T:.6,k,u});this.shots.push({t:'breath',x:u.x,y:u.y,a,w:K.w,R:u.R,n,cd:0,delay:.15,d:D/n,u:v,o});break}
  case 'wolf':this.shots.push({t:'chain',x:u.x,y:u.y-20,cur:b,left:n,i:0,done:[],delay:.1,d:D,u:v,o,cap});break;
  case 'lion':case 'monkey':{if(k=='monkey'){if(this.t-(z.last??-9)>3)z.heat=0;z.last=this.t;if(p)D*=1+Math.min(.4,.04*(z.heat||0))*p;z.heat=(z.heat||0)+1;
     if(f==5&&u===v&&(z.pres=(z.pres||0)+1)>=8){z.pres=0;this.shots.push({t:'steam',x:u.x,y:u.y,n:6,cd:0,delay:.2,R:300,ev:'steam',d:D*.5,u:v,o:{burn:1}})}}
   this.shots.push({t:'slam',x:b.x,y:b.y,e:b,delay:.3,r:K.sp[f],d:D,u:v,o,cap});break}
  case 'raven':for(const s of [-1,1])this.shots.push({t:'wing',spr:'blade',side:s,x:u.x,y:u.y-30,X:b.x,Y:b.y,p:0,back:0,T:Math.hypot(dx,dy)/760+.16,seen:[],d:D,u:v,o,delay:.1,cap});break;
  case 'tapir':this.lob2(v,b,D,{land:'dream',zz:p&&u.n%5==0?.5*p:0});break;
  case 'bear':this.lob2(v,b,D,{land:'hive',hon:p&&u.n%5==0?1:0});break;
  case 'crane':{let e=u===v&&u.bm;if(!(e&&e.hp>0&&!e.gone&&Math.hypot(e.x-u.x,e.y-u.y)<u.R+40&&(e.kind=='cap')==cap))e=b;if(e===u.bm)u.bp=Math.min(8,(u.bp||0)+1);else{u.bm=e;u.bp=0}
   this.say('beam',{x:u.x,y:u.y-70,X:e.x,Y:e.y,p:u.bp/8,u});this.hit(e,D*(.6+.14*u.bp),v,o);if(f>3){const q=list().find(q=>q!==e);if(q){this.say('beam',{x:u.x,y:u.y-70,X:q.x,Y:q.y,p:.2,u,thin:1});this.hit(q,D*.5,v,o)}}break}
  case 'snake':{const L=list();for(let i=0;i<n;i++)this.go2(v,L[i%Math.max(1,L.length)]||b,D,{venom:1},{ox:0,delay:.12+i*.08})}break;
  case 'tanuki':{const L=list(),m=s5&&u.n%7==0?n+5:n;for(let i=0;i<m;i++)this.go2(v,L[i%Math.max(1,L.length)]||b,D,{},{x:u.x+((i%3)-1)*40,delay:.12+i*.05,spr:i<n?'card':'leafs'});
   if(p&&u.n%5==0&&!cap){const e=L.find(e=>e.kind=='bug'&&!e.boss&&!(e.jar>this.t)&&this.t>=(e.imm||0));if(e)this.jar2(e,1.5*p)}break}
  case 'bat':this.sound2(v,u.x,u.y-30,a,u.R,D);if(f==6&&u===v&&z.sp&&z.sp.t>this.t){const e=this.fr2(z.sp,340);if(e)this.sound2(v,z.sp.x,z.sp.y,Math.atan2(e.y-z.sp.y,e.x-z.sp.x),300,D*.6,1)}break;
  case 'octo':{const L=list();for(let i=0;i<Math.min(n,Math.max(1,L.length));i++)this.shots.push({t:'arm',e:L[i]||b,x:b.x,y:b.y,delay:.22+i*.07,d:D*(i?1:1.25),u:v,o});break}
  case 'seal':{if(cap){this.go2(v,b,D,{},{v:700});break}const big=s5&&u.n%5==0;this.roll(b.d+90,560,D*(big?2:1),v,{pierce:K.pierce+(f>3?1:0)+(big?2:0),spr:K.spr,o,delay:.1,v:520,big,r:big?70:48});if(p)for(const q of [40,-110])this.zoneOn2('ice',b.d+q,84,3*p,u);break}
  case 'boar':this.shots.push({t:'line',spr:K.spr,x:u.x,y:u.y-10,vx:Math.cos(a)*K.v,vy:Math.sin(a)*K.v,life:(u.R+90)/K.v,d:D,u:v,pierce:9,seen:[],o:{zap:1,...o},cap,w:58,up:.15*p,delay:.1});break;
  case 'koala':case 'cow':for(let i=0;i<n;i++)this.lob2(v,b,D,{ox:i?(this.rand()-.5)*140:0,oy:i?(this.rand()-.5)*110:0,delay:.24+i*.1});break;
  case 'chame':{let e=cap?b:this.top2(u,u.R+20)||b;if(p&&this.t-(z.last??-9)>=4)D*=1+p;z.last=this.t;this.go2(v,e,D);break}
  case 'mouse':this.go2(v,b,D);break;
  case 'pig':{const big=s5&&u.n%5==0;this.shots.push({t:'boom',spr:K.spr,x:u.x,y:u.y-40,x0:u.x,y0:u.y-40,X:b.x,Y:b.y,p:0,T:Math.hypot(dx,dy)/K.v+.12,d:D*(big?2:1),big,u:v,seen:[],back:0,o,cap,jump:0,delay:.1});break}
  case 'goose':for(let i=0;i<n;i++){const q=a+(i-(n-1)/2)*.2;this.shots.push({t:'line',spr:K.spr,x:u.x,y:u.y-20,vx:Math.cos(q)*K.v,vy:Math.sin(q)*K.v,life:(u.R+60)/K.v,d:D,u:v,pierce:1,seen:[],o,cap,delay:.08})}break;
  case 'skunk':this.lob2(v,b,D,{land:'gas'});break;
  case 'beaver':if(cap)this.go2(v,b,D,{},{v:700});else this.roll(b.d+90,540,D,v,{pierce:K.pierce+(f>3?1:0),spr:K.spr,o,delay:.1,v:400});break;
  case 'sloth':this.lob2(v,b,D,{T:.8});if(s5&&!cap)for(const j of new Set((u.adj||[]).map(q=>q.k)))this.charge[j]=Math.min(100,(this.charge[j]||0)+2);break;
  case 'parrot':{this.say('bolt',{x:u.x,y:u.y-70,X:b.x,Y:b.y,own:1});this.hit(b,D,v,{zap:1});if(n>1&&!cap)this.zaps(b,n-1,D,v);if(cap)break;
   if(p&&u===v&&this.rand()<.15*p){const l=(u.adj||[]).filter(q=>q.k!='parrot'&&q.k!='fox'&&!q.st),q=l[this.rand()*l.length|0];if(q){this.say('repeat',{x:u.x,y:u.y,u,k:q.k});this.attack({...q,z:{},x:u.x,y:u.y,R:u.R},b,q.k,.6)}}
   if(s5&&u.n%5==0){const l=this.foes().filter(e=>e.d>30);for(let i=0;i<2&&l.length;i++)this.shots.push({t:'sky',e:l[this.rand()*l.length|0],delay:.1+i*.12,d:D,u:v,x:0,y:0,o:{zap:1,side:1}})}break}
  case 'llama':{const h=s5&&u.n%4==0;this.go2(v,b,D*(h?2:1),h?{freeze:.5}:{},{big:h});break}
  case 'gecko':this.go2(v,b,D,{},{land:'stick',r:K.sp[f],grip:p&&u.n%5==0?.5*p:0});break;
  case 'hippo':{const g=(e,d,i)=>{const q=d==null?[e.x,e.y]:this.on2(d);this.shots.push({t:'geyser',x:q[0],y:q[1],e:d==null?e:null,delay:.28+i*.1,r:K.sp[f],d:D,u:v,o})};g(b,null,0);if(p&&!cap&&u.n%5==0){g(null,b.d+150,1);g(null,b.d-150,2)}break}
  }},
 jar2(e,t){if(!this.hold(e,t))return;e.jar=this.t+t;this.say('pot',{x:e.x,y:e.y,e,T:t})},
 sound2(u,x,y,a,R,d,sp){const w=KIND.bat.w+(u.f>3?.12:0);this.say('sound',{x,y,a,r:R+30,w,T:(R+30)/760,k:'bat',u,sp});this.shots.push({t:'sound',x,y,a,w,q:0,R:R+30,v:760,seen:[],d,u,o:{},delay:.08})},
 stick2(e,d,r,u,grip,T=1){this.say('stick',{x:e.x,y:e.y,e});this.shots.push({t:'stick',spr:'stick',e,x:e.x,y:e.y,life:T,d,r,u,grip,ev:'neon'})},
 // a thrown thing arrives: tx,ty for lobs
 land2(e,s,tx,ty){const u=s.u;if(s.land=='stick'){if(e.hp>0&&!e.gone)this.stick2(e,s.d,s.r,u,s.grip);return}
  if(e.kind=='cap')return;
  if(s.land=='hive'){if(s.hon)this.zoneOn2('honey',e.hp>0?e.d+30:this.dAt(tx,ty),96,3.5*this.ps('bear'),u)}
  if(s.land=='dream'&&s.zz){let c=0;for(const q of this.fo2(tx,ty,s.r))if(c<5&&this.hold(q,s.zz)){c++;this.say('doze',{x:q.x,y:q.y})}}
  if(s.land=='gas')this.zone({kind:'gas',x:tx,y:ty,r:s.r,life:3,u,d:s.d*.3,p:this.ps('skunk')})},
 // ---- shots of the new types
 fly2(s,dt,T){const e=s.e,u=s.u,near=(x,y,l,not)=>{let b=null;for(const q of T)if(q.hp>0&&!q.gone&&(q.kind=='cap')==!!s.cap&&!not.includes(q)){const z=Math.hypot(q.x-x,q.y-y);if(z<l){l=z;b=q}}return b};
  switch(s.t){
  case 'breath':if((s.cd-=dt)>0)break;s.cd=.14;{let c=0;this.cone2(s.x,s.y-20,s.a,s.w,s.R,q=>this.hit(q,c++<5?s.d:s.d*.35,u,s.o))}if(--s.n<=0)s.gone=1;break;
  case 'chain':{let c=s.cur;if(!(c&&c.hp>0&&!c.gone))c=near(s.x,s.y,280,s.done);if(!c){s.gone=1;break}this.say('leap',{x:s.x,y:s.y,X:c.x,Y:c.y,i:s.i,k:'wolf',u,skill:s.sk});s.x=c.x;s.y=c.y;this.hit(c,s.d*(1+.15*s.i),u,s.o);s.done.push(c);s.i++;s.delay=.11;if(--s.left<=0){s.gone=1;break}
   let q=near(s.x,s.y,260,s.done);if(!q){s.done=[c];q=near(s.x,s.y,260,s.done);if(!q){q=c.hp>0?c:null;s.d*=.6}}s.cur=q;if(!q)s.gone=1;break}
  case 'slam':{s.gone=1;if(e&&e.hp>0){s.x=e.x;s.y=e.y}this.say('slam',{x:s.x,y:s.y,r:s.r,k:u.k,f:u.f,big:s.big||u.f>3});this.area(s.x,s.y,s.r-20,s.d,u,s.o);if(s.cap)break;
   if(u.k=='lion')this.zoneOn2('crack',this.dAt(s.x,s.y),s.r,2.5,u,{d:s.d*.12});if(u.k=='monkey'&&u.f==6)this.zoneOn2('glass',this.dAt(s.x,s.y),82,3.5,u,{d:s.d*.3});break}
  case 'steam':if((s.cd-=dt)>0)break;s.cd=.2;this.say(s.ev,{x:s.x,y:s.y,r:s.R,u});{let c=0;for(const q of this.fo2(s.x,s.y,s.R)){this.hit(q,c++<6?s.d:s.d*.4,u,s.o);if(s.push)this.push(q,q.w?s.push*.15:s.push)}}if(--s.n<=0)s.gone=1;break;
  case 'wing':{s.p+=dt/s.T;const q=Math.min(1,s.p),x0=u.x,y0=u.y-30,dx=s.X-x0,dy=s.Y-y0,l=Math.hypot(dx,dy)||1,h=s.back?1-q:q,c=Math.sin(h*Math.PI)*Math.min(120,l*.4)*s.side*(s.back?-1:1),px=s.x,py=s.y;s.x=x0+dx*h-dy/l*c;s.y=y0+dy*h+dx/l*c;s.r=Math.atan2(s.y-py,s.x-px);
   for(const q of T)if(q.hp>0&&(q.kind=='cap')==!!s.cap&&!s.seen.includes(q)&&Math.hypot(q.x-s.x,q.y-s.y)<54+(q.rad||0)){s.seen.push(q);this.hit(q,s.d*(s.seen.length>3?.5:1),u,s.o)}
   if(s.p>=1){if(s.back)s.gone=1;else{s.back=1;s.p=0}}break}
  case 'sound':{s.q+=s.v*dt;const L=[];this.cone2(s.x,s.y,s.a,s.w,Math.min(s.R,s.q),q=>{if(!s.seen.includes(q))L.push(q)});for(const q of L){s.seen.push(q);const i=s.seen.length-1;this.hit(q,s.d*Math.max(.35,1-.1*i),u,{...s.o,cr:.05*i*this.ps('bat')})}if(s.q>=s.R)s.gone=1;break}
  case 'arm':s.gone=1;if(e.hp>0&&!e.gone){s.x=e.x;s.y=e.y;this.say('tentacle',{x:s.x,y:s.y,u,k:'octo'});this.hit(e,s.d,u,s.o)}break;
  case 'geyser':s.gone=1;if(e&&e.hp>0){s.x=e.x;s.y=e.y}this.say('geyser',{x:s.x,y:s.y,r:s.r,k:'hippo'});this.area(s.x,s.y,s.r-20,s.d,u,s.o);if(s.push)for(const q of this.fo2(s.x,s.y,s.r))this.push(q,q.w?s.push*.25:s.push);break;
  case 'blast':s.gone=1;this.blast2(s.x,s.y,s.r,s.d,u,s.ev,{side:1,zap:s.zap});break;
  case 'stick':case 'dyn':{if(e.hp>0&&!e.gone){s.x=e.x;s.y=e.y}if((s.life-=dt)>0)break;s.gone=1;let d=s.d;if(s.t=='dyn'&&e.dyn!=null){d*=1+.08*Math.min(25,e.dyn);e.dyn=null}this.blast2(s.x,s.y,s.r,d,u,s.ev,{zap:s.t=='stick',side:s.t=='dyn'});if(s.grip&&e.hp>0)this.hold(e,s.grip);break}
  case 'juggle':{// a ball of the octopus: flies from enemy to enemy
   if(!this.units.includes(u)||u.f!=6||u.st||s.i>=this.balls2(u)){s.gone=1;break}if(!(e&&e.hp>0&&!e.gone)||Math.hypot(e.x-u.x,e.y-u.y)>u.R+140)s.e=null;let q=s.e;if(!q){q=near(s.x,s.y,420,s.last?[s.last]:[])||(s.last&&s.last.hp>0&&!s.last.gone?s.last:null);if(q&&Math.hypot(q.x-u.x,q.y-u.y)>u.R+100)q=null;s.e=q}
   const tx=q?q.x:u.x+Math.cos(this.t*2+s.i)*70,ty=q?q.y:u.y-50+Math.sin(this.t*2+s.i)*50,dx=tx-s.x,dy=ty-s.y,l=Math.hypot(dx,dy)||1,v=Math.min(l,s.v*dt);s.x+=dx/l*v;s.y+=dy/l*v;if((s.cd-=dt)<=0&&q&&l<34){this.hit(q,this.dmg(u,.32),u,{side:1});this.say('pip',{x:q.x,y:q.y,spr:'ball'});s.last=q;s.e=null;s.cd=.32}break}
  case 'ray':{const q=this.fr2({x:s.x,y:s.y});if(q){const dx=q.x-s.x,dy=q.y-s.y,l=Math.hypot(dx,dy)||1,v=Math.min(l,430*dt);s.x+=dx/l*v;s.y+=dy/l*v}s.life-=dt;if((s.cd-=dt)<=0){s.cd=.25;let c=0;for(const q of this.fo2(s.x,s.y,70))this.hit(q,c++<4?s.d:s.d*.4,u,{zap:1,side:1})}if(s.life<=0)s.gone=1;break}
  default:s.gone=1}},
 balls2(u){return Math.min(7,1+((this.t-u.sit)/5|0))},
 // ---- things that a guardian does by itself
 extra2(u,dt){const k=u.k,f=u.f,p=this.ps(k),z=u.z,t=this.t,D=x=>this.dmg(u,x),tick=(n,c)=>(z[n]=(z[n]??c)-dt)<=0;let e;
  if(k=='dragon'&&this.fin(k)&&tick('fl',4)){if(this.fr2(u)&&!(this.ex.flood>t)){z.fl=20;this.ex.flood=t+6;this.say('flood',{})}else z.fl=1}
  if(p)switch(k){
   case 'lion':if(tick('p1',4)){if(e=this.top2(u,u.R+40)){z.p1=9;this.hold(e,p);e.mark=t+4;this.say('stare',{x:u.x,y:u.y,X:e.x,Y:e.y,u})}else z.p1=.5}break;
   case 'koala':if(tick('p1',5)){const q=this.strong2(u);if(q&&this.T.length){z.p1=8;q.fast=4;q.fastK=.5*p;this.say('cheer',{x:q.x,y:q.y})}else z.p1=1}break;
   case 'goose':if(tick('p1',4)){e=this.fo2(u.x,u.y,u.R).filter(e=>e.d>30).sort((a,b)=>Math.hypot(a.x-u.x,a.y-u.y)-Math.hypot(b.x-u.x,b.y-u.y))[0];if(e){z.p1=7;this.back2(e,90*p);this.say('honk',{x:u.x,y:u.y,X:e.x,Y:e.y,r:150,u})}else z.p1=.5}break;
   case 'sloth':if(tick('p1',4)){e=this.fo2(u.x,u.y,u.R).filter(e=>e.d>30).sort((a,b)=>Math.hypot(a.x-u.x,a.y-u.y)-Math.hypot(b.x-u.x,b.y-u.y))[0];if(e&&this.hold(e,1.2*p)){z.p1=9;this.say('yawn',{x:u.x,y:u.y,X:e.x,Y:e.y,u})}else z.p1=.5}break;
   case 'beaver':if(tick('p1',7)){if(e=this.fr2(u,u.R+140)){z.p1=16;this.wall(e.d+110,1.8*p,'dam')}else z.p1=1}break}
  if(f<5||(u.x1-=dt)>0)return;const none=()=>{u.x1=.6};
  switch(k+f){
  case 'dragon6':if(!(e=this.fr2(u,u.R+240)))return none();u.x1=14;{const d=e.d-60,[x,y]=this.on2(d);this.say('whirl',{x,y,r:150});this.zone({kind:'whirl',x,y,r:150,life:3.5,u,d:D(.45)});const W=new Set;for(const q of this.fo2(x,y,340)){if(q.w){if(!W.has(q.w)){W.add(q.w);this.hold(q,1.5);if(q.w.s[0].d>d)q.w.push=Math.min(420,q.w.push+Math.min(200,q.w.s[0].d-d)*(q.w.type?.4:1))}}else{this.drag2(q,this.gapD(d,q.d),.8);this.hold(q,1.5)}}}break;
  case 'wolf5':if(!(e=this.fr2(u,760)))return none();u.x1=12;u.at=u.big=t;this.roll(e.d+140,2200,D(1.5),u,{pierce:99,r:78,spr:'avalanche',v:520,grow:1,big:1,push:10,o:{chill:1,side:1}});break;
  case 'lion5':if(!(e=this.fr2(u,u.R+200)))return none();u.x1=9;u.big=t;this.zoneOn2('smoke',e.d+30,150,6,u,{d:D(.3)});break;
  case 'lion6':{const l=this.fo2(u.x,u.y,900).filter(e=>e.d>30);if(!l.length)return none();u.x1=8;u.big=t;for(let i=0;i<8;i++)this.shots.push({t:'go',spr:'rocket',x:u.x+(i-3.5)*22,y:u.y-80,e:l[this.rand()*l.length|0],d:D(.8),v:640,ar:64,u,o:{burn:1},delay:.1+i*.09});break}
  case 'raven6':if(!(e=this.fr2(u,u.R+240)))return none();u.x1=12;this.zoneOn2('scare',e.d+50,170,3.5,u);break;
  case 'tapir5':{const l=this.fo2(u.x,u.y,u.R+320).filter(e=>e.d>30).sort((a,b)=>b.d-a.d).slice(0,4);if(!l.length)return none();u.x1=10;u.big=t;const W=new Set;this.say('nightmare',{x:l[0].x,y:l[0].y,r:170,u});for(const q of l){const w=q.w||q;if(!W.has(w)){W.add(w);w.back=q.w?(w.type?.6:1.5):q.boss?.5:1.6}this.hit(q,D(1.6),u,{side:1})}break}
  case 'tapir6':{const l=this.fo2(u.x,u.y,u.R+260).filter(e=>e.d>30).sort((a,b)=>b.hp-a.hp).slice(0,5);if(!l.length)return none();u.x1=8;u.big=t;this.coins+=5;for(const [i,q] of l.entries())this.go2(u,q,D(1.9),{side:1},{spr:'gold',delay:.1+i*.09});this.say('fortune',{x:u.x,y:u.y,u});break}
  case 'bear5':if(!z.nap&&!this.fr2(u,u.R+200))return none();if(!z.nap){z.nap=9;u.nap=1;this.say('nap',{x:u.x,y:u.y,u})}u.nap=1;u.cd=Math.max(u.cd,.3);z.nap-=dt;if(z.nap<=0&&this.fr2(u,440)){z.nap=0;u.nap=0;u.x1=4;u.at=u.big=t;this.blast2(u.x,u.y,430,D(8),u,'angry',{side:1})}else z.nap=Math.max(.01,z.nap);break;
  case 'crane5':{const l=this.units.filter(q=>!q.st&&!(q.sure>0)&&q!==u).sort((a,b)=>b.f*b.m-a.f*a.m).slice(0,4),q=l[this.rand()*l.length|0]||u;if(!this.T.length||q.sure>0)return none();u.x1=5;q.sure=3;this.say('fold',{x:u.x,y:u.y,X:q.x,Y:q.y,u:q});break}
  case 'crane6':if(!this.fr2(u))return none();u.x1=13;u.big=t;this.say('dawn',{x:u.x,y:u.y,u});for(const q of this.units){if(q.st||q.held||q.nap)continue;if(KIND[q.k].type=='fan'){this.say('pulse',{x:q.x,y:q.y,r:q.R});this.area(q.x,q.y,q.R,this.dmg(q,1.5),q,{burn:1});continue}const b=this.pick(q,q.R);if(!b||b.kind=='cap')continue;if(q===u)for(let i=0;i<6;i++)this.attack(q,b);else this.attack(q,b)}break;
  case 'snake5':if(!this.T.some(e=>e.po>0))return none();u.x1=9;u.big=t;this.ex.rat=t+4;this.say('rattle',{x:u.x,y:u.y,u});break;
  case 'snake6':if(!(e=this.fo2(u.x,u.y,u.R+20).filter(e=>e.d>30&&!e.stX).sort((a,b)=>b.d-a.d)[0]))return none();u.x1=7;u.big=t;this.hold(e,2);e.stone=t+2;e.stX=D(4.5);this.say('stone',{x:e.x,y:e.y,e,T:2});break;
  case 'tanuki5':if(!(e=this.fr2(u,u.R+60)))return none();u.x1=8;[60,-60,-180].forEach(q=>this.zoneOn2('tea',e.d+q,82,5,u,{d:D(.28)}));break;
  case 'tanuki6':{const l=this.team.filter(j=>!['tanuki','axo','cow','hamster'].includes(j)&&this.useful(j)),j=l[this.rand()*l.length|0];if(!j){if(!(e=this.fr2(u,u.R)))return none();u.x1=5;for(let i=0;i<5;i++)this.go2(u,e,D(1),{},{delay:.1+i*.06});break}u.x1=18;this.say('mask',{x:u.x,y:u.y,u,k:j});this.cast(j,u,.4);break}
  case 'bat5':if(!(e=this.top2(u,u.R+60)))return none();u.x1=5;this.say('drink',{x:u.x,y:u.y,X:e.x,Y:e.y,u});this.hit(e,Math.min(e.max*.02,D(10))+D(2),u,{side:1,pierce:1});break;
  case 'bat6':if(!(e=this.fr2(u,760)))return none();u.x1=10;{const q=this.on2(e.d-60),x=q[0]+(q[0]>540?-110:110);z.sp={x,y:q[1],t:t+9.5};this.zone({kind:'speaker',x,y:q[1],r:60,life:9.5,u});this.say('speaker',{x,y:q[1]})}break;
  case 'octo5':if(!(e=this.fr2(u,u.R+260)))return none();u.x1=12;u.big=t;this.say('drag',{x:u.x,y:u.y,X:e.x,Y:e.y,u});this.hit(e,D(3),u,{side:1});if(e.hp>0)this.back2(e,570);else{const h=this.fr2(u,u.R+260);if(h)this.back2(h,400)}break;
  case 'octo6':{u.x1=.8;const n=this.shots.filter(s=>s.t=='juggle'&&s.u===u).length;if(n<this.balls2(u))this.shots.push({t:'juggle',spr:'ball',i:n,x:u.x,y:u.y-60,v:620,cd:0,u});break}
  case 'seal5':if(!this.fr2(u))return none();u.x1=12;this.roll(this.L,this.L,D(1.7),u,{pierce:999,r:80,spr:'machine',v:620,push:12,big:1,o:{chill:1,smash:1}});break;
  case 'seal6':if(!(e=this.fr2(u,u.R+240)))return none();u.x1=12;this.zone({kind:'hole',...(q=>({x:q[0],y:q[1]}))(this.on2(e.d+90)),r:44,life:10,left:3,u,d:D(.7)});break;
  case 'boar5':if(!(e=this.fr2(u,u.R+100)))return none();u.x1=10;u.big=t;{const x=e.x,y=e.y,d=e.d;this.say('magnet',{x,y,r:380});for(const q of this.fo2(x,y,380)){if(q.w)this.hold(q,1.1);else{this.drag2(q,this.gapD(d,q.d)*.9,.7);this.hold(q,1.1)}}this.shots.push({t:'blast',x,y,r:170,d:D(3.4),u,ev:'shock',zap:1,delay:.8})}break;
  case 'koala5':if(e=this.top2(u,u.R+120,1)){u.x1=11;e.charm=t+4;e.chD=D(1.6);e.back=4;this.say('charm',{x:e.x,y:e.y,e,T:4})}else if(e=this.fr2(u,u.R)){u.x1=11;this.hold(e,1);e.mark=t+4;this.hit(e,D(4),u,{side:1});this.say('charm',{x:e.x,y:e.y,e,T:1,dizzy:1})}else return none();break;
  case 'koala6':{u.x1=1;const n=Math.min(5,(t-u.sit)/8|0);if(n>(z.gr||0))this.say('grow',{x:u.x,y:u.y,n,u});z.gr=n;break}
  case 'chame5':if(!(e=this.fr2(u,u.R)))return none();u.x1=4;z.c=((z.c??-1)+1)%3;this.zoneOn2('paint',e.d+40,110,5,u,{c:z.c,d:D(.35)});break;
  case 'chame6':{const s=this.strong2(u)||u,q=this.fr2(u)&&this.near(u.x+(this.rand()-.5)*200,u.y+(this.rand()-.5)*200);if(!q||this.units.length>28)return none();u.x1=12;const n=this.mk(s.k,Math.min(4,s.f),q[0],q[1]);n.tmp=6;n.mir=1;if(s.f<5)n.pw=s.pw;n.born=t;n.x1=99;this.units.push(n);this.say('picture',{x:n.x,y:n.y,u:n});break}
  case 'mouse5':if(!(e=this.top2(u,u.R)))return none();u.x1=5;e.dyn=0;this.shots.push({t:'dyn',spr:'dyn',e,x:e.x,y:e.y,life:2.5,d:D(4),r:130,u,ev:'boomd'});this.say('dynamite',{x:e.x,y:e.y,e,T:2.5});break;
  case 'pug5':{const l=this.fo2(u.x,u.y,u.R+120).filter(e=>e.burn>0);if(!l.length)return none();u.x1=8;u.big=t;for(const e of l.slice(0,8)){if(e.gone)continue;this.say('burst',{x:e.x,y:e.y});this.area(e.x,e.y,70,D(.75),u,{side:1})}break}
  case 'pig5':{if(!(z.bank>0))return none();e=this.fr2(u,u.R+300);if(!e)return none();u.x1=10;u.big=t;const d=z.bank;z.bank=0;this.say('bank',{x:u.x,y:u.y,X:e.x,Y:e.y,r:200,u});this.area(e.x,e.y,200,d,u,{side:1});break}
  case 'cow5':{if(e=this.fo2(540,this.st.H/2,9e9).filter(e=>e.kind=='bug'&&!e.boss&&e.d>120&&!(e.uf>t)).sort((a,b)=>b.d-a.d)[0]){u.x1=10;const x=e.x,y=e.y;e.uf=t+20;e.d=(e.lap||0)*this.L;e.back=0;e.drg=null;this.pos(e);this.say('ufo',{x,y,X:e.x,Y:e.y,e})}else if(e=this.fr2(u,u.R+100)){u.x1=10;this.say('ufo',{x:e.x,y:e.y,X:e.x,Y:e.y,e,hit:1})}else return none();this.hit(e,D(4),u,{side:1});break}
  case 'goose5':if(!this.fr2(u,310))return none();u.x1=9;u.big=t;this.shots.push({t:'steam',ev:'spin',x:u.x,y:u.y,n:6,cd:0,R:270,d:D(.5),push:16,u,o:{wet:1,side:1},delay:.1});break;
  case 'skunk5':{const l=this.fo2(u.x,u.y,u.R).filter(e=>e.d>30).sort((a,b)=>b.d-a.d).slice(0,2);if(!l.length)return none();u.x1=9;for(const q of l){this.hold(q,2);q.mark=t+4;this.hit(q,D(1.6),u,{side:1})}const b=l[1]||l[0];this.say('love',{x:l[0].x,y:l[0].y,X:b.x,Y:b.y});break}
  case 'beaver5':if(!(e=this.fr2(u,u.R+60)))return none();u.x1=9;this.zoneOn2('saw',e.d+10,78,5,u,{d:D(.45)});break;
  case 'sloth5':if(z.tb>0){z.tb-=dt;u.cd-=dt*4;if(z.tb<=0){z.tb=0;u.turbo=0;u.x1=0;z.rest=8}break}if(!(z.rest>0)&&z.rest!==0)z.rest=8;z.rest-=dt;if(z.rest>0||!this.pick(u,u.R)){z.rest=Math.max(0,z.rest);u.cd=Math.max(u.cd,.2);break}z.tb=4;u.turbo=1;u.big=t;this.say('turbo',{x:u.x,y:u.y,u});break;
  case 'parrot5':if(!(e=this.fr2(u,u.R+200)))return none();u.x1=10;this.roll(e.d+140,1500,D(1.8),u,{pierce:99,r:80,spr:'tornado',v:330,push:80,big:1,o:{zap:1,side:1}});break;
  case 'llama5':if(!this.fr2(u,u.R))return none();u.x1=8;u.big=t;this.say('wind',{x:u.x,y:u.y,r:u.R,u});{let c=0;for(const q of this.fo2(u.x,u.y,u.R)){this.hit(q,D(c++<5?1.3:.5),u,{side:1,chill:1});if(this.hold(q,1)||q.w&&q.w.hold>0){q.froz=t+1.2;this.say('freeze',{x:q.x,y:q.y})}}}break;
  case 'gecko5':if(!(e=this.fr2(u)))return none();u.x1=9;this.say('orbit',{x:e.x,y:e.y});this.shots.push({t:'ray',x:e.x,y:e.y,life:3,cd:.2,d:D(.5),u});break;
  case 'hippo5':if(!(e=this.fr2(u,u.R+160)))return none();u.x1=9;u.big=t;for(let i=0;i<7;i++){const q=this.on2(e.d+70-i*105);this.shots.push({t:'geyser',x:q[0],y:q[1],delay:.1+i*.16,r:96,d:D(.9),u,push:14,o:{wet:1,side:1}})}break;
  default:u.x1=99}},
 // ---- zones: true when the kind belongs to this file
 zone2(z,T){const f=ZONE2[z.kind];if(!f)return false;for(const e of T)if(e.kind!='cap'&&e.hp>0&&Math.hypot(e.x-z.x,e.y-z.y)<z.r+16+(e.rad||0)*.5)f(this,e,z);return true},
 zend2(z){if(z.kind=='gas'&&this.fin('skunk'))this.blast2(z.x,z.y,z.r+20,z.d*4,z.u,'gasend',{side:1})},
 // ---- every step: poison, bees, stone, ink, whirlpools
 step2(dt,T){const t=this.t;for(const b of this.bugs){if(b.drg){const q=b.drg,s=Math.min(dt,q.t);b.d=Math.max(-400,b.d+q.d*(s/q.t));q.d*=1-s/q.t;q.t-=s;if(q.t<=.001)b.drg=null;this.pos(b)}}
  if((this.t2=(this.t2||0)-dt)>0)return;this.t2=.25;const fl=this.ex.flood>t,slow=this.fin('dragon')&&this.team.includes('dragon'),rat=this.ex.rat>t?3:1,lead=this.fin('wolf')&&this.units.some(u=>u.k=='wolf');
  for(const e of T){if(e.kind=='cap'||e.hp<=0||e.gone)continue;
   if(e.boss&&!e.pk&&e.d>0){e.pk=1;if(lead){const u=this.units.find(u=>u.k=='wolf');this.ex.pack=t+10;this.say('howl',{x:u.x,y:u.y,u})}}
   if(fl)e.wet=Math.max(e.wet||0,t+1);if(slow&&e.wet>t&&(!e.w||e===e.w.s[0]))this.slowBy(e,.75,.5);
   if(e.po>0){if(e.poT<t)e.po=0;else{e.poA=(e.poA||0)+e.po*e.poD*.25*rat;if(e.poA>=1||e.poA>e.max*.02){const d=e.poA;e.poA=0;this.hit(e,d,null,{dot:1,pierce:1})}}}
   if(e.sting>t)this.hit(e,e.stD*.5,null,{dot:1});else if(e.stD)e.stD=0;
   if(e.stX&&e.stone<=t){e.stone=0;this.crumb2(e)}
   if(e.inkT&&e.inkT<=t){const d=e.ink*.35;e.inkT=0;e.ink=0;if(d>0&&e.hp>0){this.say('ink',{x:e.x,y:e.y,d});this.hit(e,d,null,{dot:1,pierce:1});e.inkT=0}}
   if(e.charm>t){let c=0;for(const q of this.fo2(e.x,e.y,95))if(q!==e&&c++<3)this.hit(q,e.chD*.5,null,{dot:1})}}},
 // ---- skills
 useful2(k,fr,L,boss){if(!KIND[k].own)return null;if(k=='crane'||k=='koala')return this.units.length>2&&fr>L*.12;if(k=='lion'||k=='beaver'||k=='goose')return fr>L*.35;if(k=='cow')return this.hearts<this.maxH||this.units.filter(u=>u.st).length>1;return null},
 skill2(k,U,D,T,fr){const t=this.t,S=[...T].sort((a,b)=>b.hp-a.hp),all=(m,o)=>T.forEach(e=>this.hit(e,D*m,U,{side:1,...o})),d0=fr?fr.d:this.L*.5,rain=(n,m,spr,w,o,ar)=>{for(let i=0;i<n&&T.length;i++){const e=T[i%Math.min(T.length,w)];this.shots.push({t:'fire',spr,x:e.x+(this.rand()-.5)*200,y:e.y-900-i*70,e,d:D*m,v:1500,o:{side:1,...o},ar,u:U,delay:0})}};
  switch(k){
  case 'dragon':for(let i=0;i<3;i++)this.roll(this.L,this.L,D*2,U,{pierce:999,r:85,spr:'wave',v:1100,push:26,delay:i*.45,o:{wet:1,side:1}});break;
  case 'wolf':for(let i=0;i<8&&S.length;i++){const e=S[i%Math.min(S.length,5)];this.shots.push({t:'chain',sk:1,x:i?S[(i-1)%Math.min(S.length,5)].x:U.x,y:i?S[(i-1)%Math.min(S.length,5)].y:U.y,cur:e,left:1,i:0,done:[],delay:i*.1,d:D*4,u:U,o:{freeze:.6}})}break;
  case 'lion':this.wall(d0+130,4,'gate');T.slice(0,8).forEach(e=>this.hit(e,D*3.5,U,{burn:1,side:1}));break;
  case 'raven':for(let i=0;i<16&&S.length;i++)this.shots.push({t:'fire',spr:'blade',x:540+(this.rand()-.5)*900,y:S[i%Math.min(S.length,6)].y-700-i*50,e:S[i%Math.min(S.length,6)],d:D*2.6,v:1700,o:{side:1},u:U,delay:0});break;
  case 'tapir':T.forEach(e=>{this.hold(e,1.5);this.hit(e,D*2,U,{side:1})});break;
  case 'bear':T.forEach(e=>this.bees2(e,D*.9,6));this.say('pulse',{x:U.x,y:U.y,r:300,k:'bear'});break;
  case 'crane':this.ex.light=t+7;break;case 'koala':this.ex.brew=t+7;for(const u of this.units){u.st=null;u.imm=t+2}break;
  case 'snake':T.forEach(e=>this.poison2(e,4,this.dmg(U,.16)*(D/Math.max(1e-9,this.dmg(U)))));break;
  case 'tanuki':this.bugs.forEach(b=>{if(!b.boss){b.imm=0;this.jar2(b,3)}});if(fr)this.back2(fr,570);all(1);break;
  case 'monkey':for(let i=0;i<5;i++){const q=this.on2(d0+40-i*120);this.shots.push({t:'slam',x:q[0],y:q[1],delay:.1+i*.16,r:150,big:1,d:D*3.2,u:U,o:{burn:1,side:1}})}break;
  case 'bat':for(let i=0;i<3;i++)this.shots.push({t:'sound',x:U.x,y:U.y,a:0,w:7,q:0,R:2600,v:1900,seen:[],d:D*2.6,u:U,o:{side:1},delay:i*.35});this.say('sound',{x:U.x,y:U.y,a:0,r:2600,w:3.2,T:1.4,k:'bat',u:U});break;
  case 'octo':T.forEach(e=>{e.stm=Math.min(Math.max(5,Math.round(5*this.ps('octo'))),(e.stm||0)+3);this.say('tentacle',{x:e.x,y:e.y,u:U,k:'octo'})});all(1.8,{wet:1});break;
  case 'seal':for(let i=0;i<3;i++)this.roll(this.L,this.L,D*2.2,U,{pierce:99,r:75,spr:'stone',big:1,v:700,push:14,delay:i*.4,o:{chill:1,side:1}});break;
  case 'boar':this.roll(this.L,this.L,D*4.5,U,{pierce:999,r:80,spr:'boarrun',big:1,v:1300,push:20,o:{zap:1,side:1}});break;
  case 'chame':for(let i=0;i<6&&S.length;i++)this.go2(U,S[0],D*3,{pierce:1,side:1},{delay:.1+i*.1});break;
  case 'mouse':for(let i=0;i<10&&T.length;i++)this.go2(U,T[i%Math.min(3,T.length)],D*3,{crit:1,pierce:1,side:1},{delay:.05+i*.07});break;
  case 'pug':for(let i=0;i<5;i++)this.zoneOn2('fire',d0-i*150,88,7,U,{d:D*1.3});break;
  case 'pig':rain(8,4,'pizza',6,{burn:1},90);break;
  case 'cow':if(this.hearts<this.maxH){this.hearts++;this.say('heart',{})}for(const u of this.units){u.st=null;u.imm=t+6}break;
  case 'goose':for(const w of this.worms)w.back=w.type?.8:2;for(const b of this.bugs)b.back=b.boss?.6:2;all(1);this.say('honk',{x:U.x,y:U.y,X:U.x,Y:U.y,r:900,u:U});break;
  case 'skunk':for(let i=0;i<4;i++)this.zoneOn2('gas',d0+30-i*140,100,6,U,{d:D*.8,p:1});break;
  case 'beaver':this.wall(d0+130,6,'bigdam');break;
  case 'sloth':for(const w of this.worms){w.s2=w.type?.7:.4;w.s2T=t+5}for(const b of this.bugs){b.s2=b.boss?.7:.4;b.s2T=t+5}this.say('yawn',{x:U.x,y:U.y,X:U.x,Y:U.y,u:U});break;
  case 'parrot':for(let i=0;i<12&&T.length;i++)this.shots.push({t:'sky',e:T[i%Math.min(T.length,8)],delay:i*.08,d:D*3,u:U,x:0,y:0,o:{zap:1,side:1}});break;
  case 'llama':T.slice(0,8).forEach(e=>{const w=e.w||e;w.imm=0;this.hit(e,D*2.5,U,{side:1});this.hold(e,2);e.froz=t+2.4;this.say('freeze',{x:e.x,y:e.y});this.back2(e,e.w?25:120)});break;
  case 'gecko':for(let i=0;i<12&&T.length;i++)this.stick2(T[i%T.length],D*2.2,90,U,0,.6+i*.05);break;
  case 'hippo':for(let i=0;i<8;i++){const q=this.on2(d0+60-i*100);this.shots.push({t:'geyser',x:q[0],y:q[1],delay:.05+i*.1,r:105,d:D*2.2,u:U,push:40,o:{wet:1,side:1}})}break;
  }}});
