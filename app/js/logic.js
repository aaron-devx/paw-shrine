// Rules of a stage. No drawing here, so thousands of games can be calculated without a screen.
// logic2.js adds the rules of the guardians of roster2.js: every call with a 2 in its name (pre2, post2, step2 ..) goes there.
const DMG=[0,1,3,5,12,30,30],GAP=62,TPOW={Mythic:1.32,Legendary:1.2,Epic:1.1,Rare:1};
// type: how it attacks. cd: seconds between attacks. R: reach at form 1 (+22 each form). dm: damage of one hit x DMG. n: shots by form. sp: splash.
const KIND={
 fox:{type:'fan',el:'Fire',R:226,dm:.95,turn:1.3,n:[0,1,1,2,3,0,2]},
 tiger:{type:'slash',el:'Thunder',R:290,dm:1.35,cd:1.05,n:[0,2,2,3,3,4,4]},
 panda:{type:'drum',el:'Fire',R:216,dm:.5,cd:1.6},
 owl:{type:'shot',el:'Ice',R:400,dm:1.05,cd:1.5,n:[0,3,3,3,4,5,4],v:760,spr:'feather',chill:1},
 deer:{type:'root',el:'Leaf',R:380,dm:1.6,cd:1.5,sp:[0,70,78,88,104,110,96]},
 otter:{type:'boom',el:'Water',R:330,dm:.9,cd:1.35,v:640,wet:1},
 capy:{type:'lob',el:'Water',R:325,dm:1.75,cd:1.5,n:[0,1,1,1,2,3,2],sp:[0,70,80,92,115,125,115],spr:'yuzu',wet:1},
 cat:{type:'chop',el:'Critical',R:225,dm:.95,cd:.46,crit:.2},
 bunny:{type:'bolt',el:'Thunder',R:345,dm:1.1,cd:1.6,n:[0,4,4,4,5,5,5]},
 axo:{type:'shot',el:'Support',R:290,dm:1.5,cd:1.5,n:[0,1,1,2,2,2,2],v:420,spr:'bubble',wet:1},
 peng:{type:'roll',el:'Ice',R:360,dm:1.8,cd:1.8,pierce:2,spr:'iceball',chill:1},
 hedge:{type:'cone',el:'Leaf',R:285,dm:.85,cd:1.5,n:[0,3,4,5,6,7,7],v:820,spr:'spike'},
 shiba:{type:'shot',el:'Fire',R:325,dm:1.75,cd:1.25,n:[0,1,1,1,1,1,1],v:700,spr:'bone',burn:1},
 duck:{type:'jet',el:'Water',R:350,dm:1.55,cd:1.15,wet:1},
 frog:{type:'tongue',el:'Leaf',R:255,dm:1.75,cd:.98},
 hamster:{type:'shot',el:'Thunder',R:310,dm:1,cd:.72,n:[0,1,1,1,1,1,1],v:1100,spr:'spark'},
 squirrel:{type:'shot',el:'Leaf',R:345,dm:.72,cd:.5,n:[0,1,1,1,1,1,1],v:900,spr:'acorn'},
 sheep:{type:'shot',el:'Ice',R:325,dm:1.65,cd:1.3,n:[0,1,1,1,1,1,1],v:560,spr:'wool',chill:1},
 chick:{type:'lob',el:'Fire',R:315,dm:1.35,cd:1.5,n:[0,1,1,1,1,1,1],sp:[0,62,70,80,98,110,98],spr:'egg',burn:1},
 turtle:{type:'roll',el:'Water',R:290,dm:1.05,cd:2.1,pierce:4,spr:'shell',wet:1}};
const MM={fox4:.62,capy5:.45,chick5:.6,deer5:1.7,axo5:1.6,hamster5:2.3,squirrel5:2.4,turtle5:1.6,frog5:1.3,peng5:.6,cat5:.8,sheep5:.8}; // evens out the mutations
// chance that a mutation succeeds, in percent: 60 for the strongest up to 80. Five stars add 10.
const mutChance=(k,which,stars=0,luck=0)=>Math.min(95,(RBY[k].m[which-1][2]||60)+(stars>=5?10:0)+luck);
// the dream tapir raises the chance of the whole team: 15, and 3 more for each star
const luckOf=(team,own)=>team.includes('tapir')?15+3*Math.min(5,own.tapir?.s||0):0;
const reachOf=(k,f)=>KIND[k].R+(k=='fox'?14:22)*Math.min(f,5);
// The skill of each guardian: [name, what it does]
const SKILL={fox:['Fire rain','12 fire balls fall on the enemies in front.'],tiger:['Moon roar','Hits all enemies and stops them for 1 second.'],panda:['Festival','All guardians attack 60% faster for 8 seconds.'],owl:['Long night','Freezes all enemies for 2.5 seconds.'],deer:['Deep roots','Roots hold the front for 3 seconds and hurt it.'],otter:['High tide','A wave pushes everything back.'],capy:['Big bath','A warm wave pushes everything back and hits it.'],cat:['Twelve cuts','12 fast cuts on the strongest enemy.'],bunny:['Bolt party','15 lightning bolts on random enemies.'],axo:['Kind heart','Gives back 3 hearts, wakes all guardians and makes them faster.'],peng:['Iceberg road','An iceberg rolls up the full path.'],hedge:['Needle storm','Needles hit all enemies.'],shiba:['Burning road','Puts fire on 6 places of the path.'],duck:['Duck parade','A row of water jets pushes the front back.'],frog:['All you can eat','Eats the 5 weakest enemies.'],hamster:['Full power','Fills the other skill bars by 40%.'],squirrel:['Acorn rain','20 acorns fall on the enemies in front.'],sheep:['Good night','All small enemies sleep for 5 seconds. Worms move at half speed.'],chick:['Egg surprise','10 big eggs explode in front.'],turtle:['Old wall','A shell wall stops the path for 5 seconds.']};
const TYPE={beetle:{v:56,rad:0},toad:{v:44,rad:4,cd:4.6},moth:{v:50,rad:0,cd:4.2},mush:{v:36,rad:4,cd:2.5},snail:{v:27,rad:8},slime:{v:42,rad:4},slime2:{v:54,rad:0},mole:{v:74,rad:0},
 kingtoad:{v:25,rad:46,cd:6,boss:1,n:'King Toad'},queen:{v:23,rad:46,cd:6.5,boss:1,n:'Mushroom Queen'},crab:{v:24,rad:50,cd:6,boss:1,n:'Lava Crab'},candy:{v:20,rad:50,cd:7,boss:1,n:'Caramel Snail'},frost:{v:26,rad:44,cd:5.5,boss:1,n:'Frost Moth'},ghost:{v:27,rad:44,cd:7,boss:1,n:'Lantern Ghost'}};
const WORMB={thunder:'Thunder Centipede',emperor:'Worm Emperor'};
class Game{
 // o: team [ids], own {id:{l level,s stars}}, plan, st stage, fx chapter effect, rand
 constructor(st,o={}){Object.assign(this,{st,t:0,hearts:20,maxH:20,coins:0,worms:[],bugs:[],caps:[],units:[],shots:[],pets:[],zones:[],walls:[],ev:[],charge:{},capN:0,capT:1.2,over:null,choice:null,uid:1,rand:o.rand||Math.random,kills:0,eaten:0,merges:0,muts:0,wi:0,rt:0,once:{},hist:[],bag:[],leak3:3,fxT:9,mark:null,hits:{},skills:0,best:1,ex:{},T:[]});
  this.team=o.team||['fox','capy'];this.own=o.own||{};this.path=st.path;this.ring=st.ring;this.L=st.path.len;this.blocked=new Set(st.cells.concat(st.extra||[]).map(c=>c+''));this.plan=o.plan;this.fx=o.fx||st.fx||null;this.spots={};this.frozen=new Set();
  for(const s of st.spots||[]){if(s[2]=='ice')this.frozen.add(s[0]+','+s[1]);else this.spots[s[0]+','+s[1]]=s[2]}
  this.team.forEach(k=>this.charge[k]=0);this.turt=this.team.includes('turtle')&&this.sOf('turtle')>=5;if(this.turt)this.hearts=this.maxH=23;
  if(!o.empty){const L=this.path.len;[.62,.5,.4].forEach((p,i)=>this.spawnUnit(this.team[i%this.team.length],1,this.path.at(L*p)))}}
 sOf(k){return this.own[k]?.s||0}
 ps(k){const s=this.sOf(k);return s>=4?1.5:s>=2?1:0}
 fin(k){return this.sOf(k)>=5}
 say(type,o){this.ev.push({type,...o})}
 free(c,r){return c>=0&&c<COLS&&r>=0&&r<this.st.rows&&!this.blocked.has(c+','+r)&&!this.frozen.has(c+','+r)&&!this.units.some(u=>u.c==c&&u.r==r)&&!(this.ring&&this.caps.some(q=>q.c==c&&q.r==r&&!q.gone))}
 near(x,y){let b=null,bd=1e9;for(let r=0;r<this.st.rows;r++)for(let c=0;c<COLS;c++)if(this.free(c,r)){const q=cell(c,r,this.st.top),d=Math.hypot(q[0]-x,q[1]-y)+this.rand()*20;if(d<bd){bd=d;b=[c,r]}}return b}
 spawnUnit(k,f,p,from){const q=this.near(p[0],p[1]);if(!q)return null;const u=this.mk(k,f,q[0],q[1]);u.born=this.t;u.from=from;this.units.push(u);return u}
 mk(k,f,c,r){const q=cell(c,r,this.st.top);const u={id:this.uid++,k,f,c,r,x:q[0],y:q[1],a:this.rand()*6.28,cd:.4+this.rand()*.6,at:-9,born:-9,aim:0,wave:3,m:1,spd:1,cr:.08,sit:this.t,n:0,sp:0,x1:6+this.rand()*3,z:{}};this.refresh(u);return u}
 at(c,r,not){let o=null;for(const v of this.units)if(v!==not&&v.c==c&&v.r==r&&(!o||v.on))o=v;return o}
 drop(u,c,r){if(c==u.c&&r==u.r)return 'back';if(u.st&&u.st.k!='para')return 'no';const o=this.at(c,r,u);
  if(o){if(o.k==u.k&&o.f==u.f&&!(u.tmp||o.tmp)){if(u.f==3){this.choice={a:u,b:o};return 'choice'}this.fuse(u,o,u.f>3?u.f:u.f+1);return 'merge'}
   if(o.k=='turtle'&&o.f==5&&!u.riders&&!this.units.some(v=>v.on==o.id)&&!(u.k=='turtle'&&u.f==5)){this.put(u,c,r);u.on=o.id;return 'move'}
   if(o.on||u.on||this.blocked.has(c+','+r))return 'no';const a=[u.c,u.r];this.put(u,c,r);this.put(o,...a);return 'swap'}
  if(!this.free(c,r))return 'no';this.put(u,c,r);return 'move'}
 put(u,c,r){const rid=this.units.find(v=>v.on==u.id);u.on=null;u.c=c;u.r=r;[u.x,u.y]=cell(c,r,this.st.top);u.sit=this.t;u.sp=0;if(rid){rid.c=c;rid.r=r;rid.x=u.x;rid.y=u.y}this.say('drop',{x:u.x,y:u.y});this.refresh(u)}
 // Two finished guardians of the same form or mutation keep it, and their strengths (pw) add up: two new ones hit two times as hard, and a little faster, because one place now does the work of two.
 fuse(u,o,f){const pw=u.f>3&&f==u.f?(u.pw||1)+(o.pw||1):0;const keep=this.units.filter(v=>v.on==u.id||v.on==o.id);this.units=this.units.filter(v=>v!==u&&v!==o);const n=this.mk(o.k,f,o.c,o.r);n.on=o.on;n.born=this.t;n.merged=1;if(pw){n.pw=pw;n.sit=o.sit;n.x1=Math.min(u.x1,o.x1);n.z={...o.z};if(u.z.bank)n.z.bank=(o.z.bank||0)+u.z.bank}this.units.push(n);keep.forEach(v=>{v.on=null;const q=this.near(v.x,v.y);if(q)this.put(v,...q)});this.refresh(n);this.merges++;this.best=Math.max(this.best,f);this.say('merge',{x:n.x,y:n.y,f,k:o.k,u:n,pw});this.thaw(n.c,n.r);return n}
 // guardians that can merge with u
 mates(u){return u.tmp||u.st&&u.st.k!='para'?[]:this.units.filter(o=>o!==u&&o.k==u.k&&o.f==u.f&&!o.tmp)}
 // how much of the path a guardian reaches from its tile
 cover(u){let n=0;for(let i=0;i<this.path.pts.length;i+=10){const p=this.path.pts[i];if(Math.hypot(p[0]-u.x,p[1]-u.y)<u.R)n++}return n}
 // auto merge: joins one pair on the better of the two tiles. Finished guardians join too. Two of form 3 wait for the player, who chooses the form.
 autoMerge(){if(this.choice||this.over)return null;for(const u of [...this.units].sort((a,b)=>a.f-b.f)){if(u.f==3||u.held||u.on)continue;const o=this.mates(u).find(v=>!v.held&&!v.on&&!this.units.some(w=>w.on==v.id||w.on==u.id));if(!o)continue;const [a,b]=this.cover(u)>this.cover(o)?[o,u]:[u,o];this.say('hop',{x:a.x,y:a.y,X:b.x,Y:b.y,f:a.f});return this.fuse(a,b,a.f>3?a.f:a.f+1)}return null}
 // a merge breaks the ice on the tiles around it
 thaw(c,r){for(const q of [[c+1,r],[c-1,r],[c,r+1],[c,r-1]])if(this.frozen.delete(q+'')){const p=cell(q[0],q[1],this.st.top);this.say('thaw',{x:p[0],y:p[1]})}}
 // which: 0 the normal form 4, 1 or 2 a mutation
 choose(which){const {a,b}=this.choice;this.choice=null;if(!which)return this.fuse(a,b,4);const k=a.k,ok=this.rand()*100<mutChance(k,which,this.sOf(k),luckOf(this.team,this.own)),save=!ok&&k!='axo'&&this.team.includes('axo')&&this.fin('axo')&&!this.once.mut;if(save)this.once.mut=1;const n=this.fuse(a,b,ok?4+which:save?3:2);if(ok){this.muts++;if(this.team.includes('tapir')&&this.fin('tapir')){this.ex.sweet=this.t+10;this.say('sweet',{x:n.x,y:n.y})}}this.say(ok?'mutate':'fail',{x:n.x,y:n.y,u:n,save});return n}
 targets(){return this.T}
 scan(){const o=[];for(const w of this.worms)for(const s of w.s)if(s.d>-40&&!s.gone)o.push(s);for(const b of this.bugs)if(!b.gone&&b.d>-40&&!(b.hide>0))o.push(b);for(const c of this.caps)if(!c.gone)o.push(c);this.T=o;return o}
 foes(){return this.T.filter(e=>e.kind!='cap'&&e.hp>0)}
 // place on a ring road without counting the laps, and the short way between two places on it
 dm(e){return this.ring=='loop'?((e.d%this.L)+this.L)%this.L:e.d}
 gapD(a,b){const L=this.L;return this.ring=='loop'?((a-b)%L+L*1.5)%L-L/2:a-b}
 pos(e){if(e.c!=null)return;const p=this.path.at(e.d);e.x=p[0];e.y=p[1]+22;e.g=p[2]}
 // stun: no attack, no move. para: no attack, but it can be moved. sleep: no attack until a tap.
 inflict(u,k,t){if(u.st||this.t<(u.imm||0)||this.guard2?.(u,k))return;u.st={k,t,T:t};this.say('status',{x:u.x,y:u.y,k,u})}
 wake(u){if(u.st?.k!='sleep')return false;u.st=null;u.imm=this.t+2;this.say('wake',{x:u.x,y:u.y});return true}
 nearUnits(x,y,r,n=99){return this.units.map(u=>[Math.hypot(u.x-x,u.y-y),u]).filter(q=>q[0]<r&&!q[1].st&&!(q[1].k=='chame'&&this.ps('chame'))).sort((a,b)=>a[0]-b[0]).slice(0,n).map(q=>q[1])}
 add(type,hp,d,o={}){const Y=TYPE[type];const b={kind:'bug',type,hp:Math.max(1,Math.round(hp)),max:Math.max(1,Math.round(hp)),d,v:Y.v*(.95+this.rand()*.1),ph:this.uid++,rad:Y.rad,boss:Y.boss,cd:(Y.cd||9)*(.5+this.rand()*.4),...o};this.pos(b);this.bugs.push(b);if(Y.boss)this.say('boss',{n:Y.n});return b}
 ability(b){const n=b.type,near=this.foes().filter(e=>e!==b),sp=()=>(b.sp=(b.sp||0)+1)%2;
  if(n=='toad'){const U=this.nearUnits(b.x,b.y,250,2);if(!U.length)return .5;this.say('ring',{x:b.x,y:b.y,r:250,k:'stun'});U.forEach(u=>this.inflict(u,'stun',2))}
  if(n=='moth'){const U=this.nearUnits(b.x,b.y,420,1);if(!U.length)return .5;for(const u of U){this.say('bolt',{x:b.x,y:b.y-40,X:u.x,Y:u.y-20});this.inflict(u,'para',3)}}
  if(n=='mush'||n=='queen'){const r=n=='queen'?420:260;let k=0;for(const e of near)if(e.hp<e.max&&!(e.nohl>this.t)&&Math.hypot(e.x-b.x,e.y-b.y)<r&&k<8){const h=Math.min(e.max-e.hp,Math.max(1,Math.round(e.max*(e.boss?.015:.07))));e.hp+=h;k++;this.say('heal',{x:e.x,y:e.y,h})}if(k)this.say('healer',{x:b.x,y:b.y,r});if(n=='mush'&&!k)return .5}
  if(n=='kingtoad'){this.say('ring',{x:b.x,y:b.y,r:430,k:'quake'});this.nearUnits(b.x,b.y,430,4).forEach(u=>this.inflict(u,'stun',2.2));if(sp())this.add('toad',b.max*.05,Math.max(0,b.d-150))}
  if(n=='queen'){const U=this.nearUnits(b.x,b.y,560,3);if(U.length)this.say('spore',{x:b.x,y:b.y,to:U.map(u=>[u.x,u.y])});U.forEach(u=>this.inflict(u,'sleep',5));if(sp())this.add('mush',b.max*.04,b.d+130)}
  if(n=='crab'){this.say('ring',{x:b.x,y:b.y,r:460,k:'heat'});for(const u of this.nearUnits(b.x,b.y,460,6)){u.slowT=5;this.say('status',{x:u.x,y:u.y,k:'heat',u})}b.guard=3}
  if(n=='candy'){this.say('ring',{x:b.x,y:b.y,r:400,k:'candy'});for(const e of near)if(!e.boss&&!(e.nohl>this.t)&&Math.hypot(e.x-b.x,e.y-b.y)<520)e.hp=Math.min(e.max,Math.round(e.hp+e.max*.3));if(sp())for(const m of [-140,140])this.add('beetle',b.max*.02,b.d+m)}
  if(n=='frost'){const U=this.nearUnits(b.x,b.y,600,3);for(const u of U){this.say('bolt',{x:b.x,y:b.y-60,X:u.x,Y:u.y-20,ice:1});this.inflict(u,'ice',3)}if(sp())this.add('moth',b.max*.04,b.d+120)}
  if(n=='ghost'){b.hide=3;this.say('vanish',{x:b.x,y:b.y});this.nearUnits(b.x,b.y,420,2).forEach(u=>this.inflict(u,'sleep',4))}
  return TYPE[n].cd}
 // ---- numbers of a guardian: computed two times a second
 refresh(u){const k=u.k,K=KIND[k],o=this.own[k]||{l:1,s:0},T=ROSTER_T[k],s=o.s||0,p=this.ps(k);let m=TPOW[T]*(1+.05*((o.l||1)-1))*(s>=1?1.2:1)*(u.tmp?.7:1),v=1,cr=.08+(K.crit||0)+(s>=3?.1:0);
  const adj=this.units.filter(q=>q!==u&&Math.abs(q.c-u.c)<2&&Math.abs(q.r-u.r)<2);
  for(const q of adj){if(q.k=='capy'&&this.ps('capy')){let b=.15*this.ps('capy');if(this.fin('capy'))b+=Math.min(.25,.05*new Set(this.units.filter(z=>z!==q&&Math.abs(z.c-q.c)<2&&Math.abs(z.r-q.r)<2).map(z=>KIND[z.k].el)).size);u.bath=1;m*=1+b;break}}
  const ax=adj.filter(q=>q.k=='axo');if(ax.length&&k!='axo')v+=.1+.04*Math.max(...ax.map(q=>Math.min(q.f,4)));
  if(k=='shiba'&&p)v+=Math.min(.3,.1*this.units.filter(q=>q!==u&&KIND[q.k].el=='Fire').length)*p;if(k=='shiba'&&s>=5&&adj.some(q=>ROSTER_T[q.k]=='Mythic'))m*=1.2;
  if(k=='turtle'&&p)m*=1+Math.min(.3,.03*this.wi)*p;if(k=='chick'&&s>=5&&this.t-(this.wt||0)<30)m*=1.3;if(k=='tiger'&&s>=5&&this.t-u.sit>20)cr*=2;
  if(k=='hamster'&&p)v+=Math.min(.3*p,.02*p*(this.t-u.sit));if(u.fast>0)v+=u.fastK||.25;if(this.fest>0)v+=.6;if(u.pw>1)v+=Math.min(.4,.1*(u.pw-1));if(u.slowT>0)v*=.55;
  const sp=this.spots[u.c+','+u.r];if(sp=='steam')v+=.25;if(sp=='sugar')m*=1.25;
  const q=this.numbers2?.(u,adj,p,s)||{m:1,v:0,cr:0,R:1};
  u.m=m*q.m;u.spd=v+q.v*(u.slowT>0?.55:1);u.cr=cr+q.cr;u.R=reachOf(k,u.f)*(this.fx=='night'&&!this.lit(u)?.75:1)*q.R;u.adj=adj}
 lit(u){for(const k in this.spots)if(this.spots[k]=='lamp'){const [c,r]=k.split(',');if(Math.abs(c-u.c)<=1&&Math.abs(r-u.r)<=1)return true}return false}
 dmg(u,x=1,k=u.k){return DMG[u.f]*KIND[k].dm*u.m*x*(MM[k+u.f]||1)*(u.pw||1)}
 // the number under a guardian: 100 and 100 become 200, never 199 or 201
 show(u){const w=u.pw||1;return Math.max(1,Math.round(this.dmg(u)/w))*w}
 hold(e,t){// stops a segment's worm or an enemy, with a pause so that nothing can be stopped for ever
  if(e.w){const w=e.w;if(this.t<(w.imm||0))return false;const q=t*(w.type?.4:1);w.hold=q;w.imm=this.t+q+3}else{if(this.t<(e.imm||0))return false;const q=t*(e.boss?.35:1);e.hold=Math.max(e.hold||0,q);e.imm=this.t+q+(e.boss?4:1.5)}return true}
 push(e,px){if(e.w)e.w.push=Math.min(420,e.w.push+px*(e.w.type?.5:1));else e.d-=px*(e.boss?.3:1)}
 hit(e,d,u,o={}){if(!e||e.hp<=0||e.gone)return 0;const cap=e.kind=='cap',k=u&&u.k,p=u?this.ps(k):0;if(u&&!cap&&!o.dot&&KIND[k].own)o=this.pre2(e,u,o,p);let crit=!cap&&u&&!o.dot&&(o.crit||this.rand()<u.cr+(o.cr||0)||u.sure>0);if(crit){d*=2;if(u.sure>0)u.sure--}
  if(!cap){if(e.dark>this.t)d*=1.5;if(e.mark>this.t)d*=1.3;if(e.froz>this.t&&this.snap)d*=1.25;if(o.zap&&e.wet>this.t)d*=e.rain>this.t?2:1.5;if(e.guard>0)d*=.35;if(e.stm)d*=1+.06*e.stm;if(o.m)d*=o.m;
   if(k=='squirrel'&&p&&(this.hits.sq=(this.hits.sq||0)+1)<=10*p)d*=2}
  if((e.type=='snail'||e.type=='candy')&&!e.broken&&!o.pierce)d/=2;
  if(e.shield&&!o.pierce&&e.w.s.filter(s=>s.kind=='seg'&&!s.gone).length>e.w.n0/2){this.say('block',{x:e.x,y:e.y});return 0}
  let n=Math.floor(d);if(this.rand()<d-n)n++;if(n<1){if(o.dot)return 0;n=1}
  e.hp-=n;e.ht=this.t;if(e.inkT)e.ink+=n;if(e.dyn!=null)e.dyn++;this.say('hit',{x:e.x,y:e.y-(e.boss&&e.kind=='bug'?60:0),d:n,crit,e,k,burn:o.dot});
  if((e.type=='snail'||e.type=='candy')&&!e.broken&&e.hp>0&&e.hp<=e.max/2){e.broken=1;this.say('shell',{x:e.x,y:e.y})}
  if(cap){if(e.hp<=0)this.dead(e,u);return n}
  if(u&&!o.dot){const gain=(6/(8+this.units.length))*(this.units.some(q=>q.k=='hamster'&&q.f==5&&u.adj?.includes(q))?2:1);if(this.charge[k]<100)this.charge[k]=Math.min(100,this.charge[k]+gain);if(k=='otter'&&this.fin(k)&&(this.once.coin=(this.once.coin||0)+1)<=100)this.coins++;
   if(o.burn){e.burn=3;e.bd=Math.max(e.bd||0,d*.13)}if(o.wet)e.wet=this.t+4;
   if(o.chill){if(e.w)e.w.slow=Math.max(e.w.slow,.8);else e.slow=1.2;if(e.wet>this.t&&this.rand()<.2&&this.hold(e,.6)){e.froz=this.t+1;this.say('freeze',{x:e.x,y:e.y})}}
   if(o.freeze&&this.hold(e,o.freeze)){e.froz=this.t+o.freeze+.4;this.say('freeze',{x:e.x,y:e.y})}
   if(crit&&k=='cat'&&p&&!o.side)this.T.filter(q=>q!==e&&q.kind!='cap'&&q.hp>0&&Math.hypot(q.x-e.x,q.y-e.y)<100).slice(0,2).forEach(q=>this.hit(q,d*.5*p,u,{side:1}));
   if(crit&&k=='tiger'&&u.f==5&&!o.side)this.zaps(e,4,d*.4,u);
   if(u.f==6&&k=='deer'&&!o.side){const l=this.T.filter(q=>q!==e&&q.kind!='cap'&&q.hp>0&&Math.hypot(q.x-e.x,q.y-e.y)<230).slice(0,3);l.forEach(q=>{this.say('shard',{x:e.x,y:e.y,X:q.x,Y:q.y});this.hit(q,d*.4,u,{side:1})})}
   if(u.f==6&&k=='hedge')e.spk=(e.spk||0)+1,e.su=u;if(KIND[k].own)this.post2(e,n,d,u,o,crit,p)}
  if(e.hp<=0)this.dead(e,u);else if(e.kind=='bug'&&!e.boss&&k=='frog'&&this.fin('frog')&&e.hp<e.max*.1){this.say('gulp',{x:e.x,y:e.y,u});e.hp=0;this.dead(e,u)}return n}
 zaps(e,n,d,u,g=0){let c=e,done=[e];for(let i=0;i<n;i++){let b=null,bd=260;for(const q of this.T)if(q.kind!='cap'&&q.hp>0&&!done.includes(q)){const l=Math.hypot(q.x-c.x,q.y-c.y);if(l<bd){bd=l;b=q}}if(!b)break;done.push(b);d*=1+g;this.say('bolt',{x:c.x,y:c.y,X:b.x,Y:b.y,own:1});this.hit(b,d,u,{zap:1,side:1});c=b}}
 dead(e,u){e.hp=0;if(e.gone)return;e.gone=1;if(e.kind=='cap'){const n=this.spawnUnit(e.k,e.rare?2:1,[e.x,e.y],[e.x,e.y]);this.say('pop',{x:e.x,y:e.y,rare:e.rare,u:n});if(!n)this.coins+=10;return}
  this.kills++;this.dead2?.(e,u);if(u&&u.k=='cat'&&this.fin('cat'))u.sure=3;if(this.team[0]!=null&&this.ps('fox')&&this.units.some(q=>q.k=='fox')){this.tails=(this.tails||0)+1;if(this.tails>=9){const f=this.units.filter(q=>q.k=='fox').sort((a,b)=>b.f-a.f||(b.pw||1)-(a.pw||1))[0];this.tails=0;this.say('pulse',{x:f.x,y:f.y,r:f.R+60});for(const q of this.T)if(q.kind!='cap'&&q.hp>0&&Math.hypot(q.x-f.x,q.y-f.y)<f.R+90)this.hit(q,this.dmg(f,1.5*this.ps('fox')),f,{burn:1})}}
  if(e.spk){const d=e.spk*this.dmg(e.su,.4);this.say('burst',{x:e.x,y:e.y,c:'crystal'});this.area(e.x,e.y,120,d,null,{dot:1})}
  if(e.boss)this.bossK=(this.bossK||0)+1;if(e.kind=='bug'){this.coins+=e.boss?120:2;this.say('kill',{x:e.x,y:e.y,k:e.boss?'boss':'bug',mob:e.type});if(e.type=='slime'){for(const m of [-1,1])this.add('slime2',Math.max(1,e.max*.4),e.d+m*34);this.say('split',{})}if(e.carry){e.carry.d=e.d;e.carry.gone=0;this.caps.push(e.carry);this.pos(e.carry)}}
  else if(e.kind=='seg'){this.coins++;this.say('kill',{x:e.x,y:e.y,k:'seg'});if(e.w.type=='emperor'&&(e.w.br=(e.w.br||0)+1)%9==0)this.add(['toad','moth','mush','snail'][e.w.br/9%4|0],e.max*3,Math.max(0,e.d))}
  else{this.coins+=20;this.say('kill',{x:e.x,y:e.y,k:'head'})}}
 area(x,y,r,d,u,o){let n=0;for(const e of this.T)if(e.hp>0&&Math.hypot(e.x-x,e.y-y)<r+30+(e.rad||0)){this.hit(e,n<5?d:d*.35,u,o);n++}return n}
 tapCap(x,y){for(const c of this.caps)if(!c.gone&&Math.hypot(c.x-x,c.y-y)<85){const n=Math.max(1,Math.ceil(c.max*.12));c.hp-=n;c.ht=this.t;this.say('hit',{x:c.x,y:c.y,d:n,e:c});if(c.hp<=0)this.dead(c);return true}return false}
 dAt(x,y){let b=0,bd=1e9;const p=this.path.pts;for(let i=0;i<p.length;i+=3){const d=Math.hypot(p[i][0]-x,p[i][1]+22-y);if(d<bd){bd=d;b=i}}return b*6}
 zone(o){if(this.zones.length<26)this.zones.push({cd:.1,r:80,...o,L:o.life})}
 wall(d,life,kind){if(this.team.includes('beaver')&&this.fin('beaver'))life*=1.5;d=Math.max(80,Math.min(this.path.len-120,d));if(this.walls.length>5||this.walls.some(w=>Math.abs(w.d-d)<90))return;const p=this.path.at(d);this.walls.push({d,life,max:life,kind,x:p[0],y:p[1]+22,ttl:16,born:this.t});this.say('wall',{x:p[0],y:p[1],kind})}
 roll(d0,dist,dm,u,o){this.shots.push({t:'roll',d:d0,d1:Math.max(0,d0-dist),v:o.v||460,dm,u,pierce:o.pierce||2,rr:o.r||48,seen:[],spr:o.spr,o:o.o||{},x:0,y:0,push:o.push,delay:o.delay,grow:o.grow,big:o.big})}
 // ---- skills
 // a full skill starts by itself when it helps
 useful(k){if(!this.units.some(u=>u.k==k&&!u.st))return false;const L=this.path.len,F=this.T.filter(e=>e.kind!='cap'&&e.hp>0&&!e.gone&&e.d>30);if(!F.length)return false;let fr=0,boss=false;for(const e of F){fr=Math.max(fr,e.d);if(e.boss)boss=true}
  if(k=='axo')return this.hearts<=this.maxH-3||this.units.filter(u=>u.st).length>1||fr>L*.55;if(k=='hamster')return this.team.length>1&&this.team.some(j=>j!=k&&this.charge[j]>=30&&this.charge[j]<70);if(k=='panda')return this.units.length>2&&fr>L*.12;if(k=='turtle')return fr>L*.35;const q=this.useful2?.(k,fr,L,boss);if(q!=null)return q;return fr>L*(boss||F.length>8?.12:.24)}
 skill(k){if((this.charge[k]||0)<100||this.over||this.choice)return false;this.scan();this.charge[k]=0;return this.cast(k)}
 // by: the guardian that uses the skill of another one, with m times the damage
 cast(k,by,m=1){this.skills++;const U=this.units.filter(u=>u.k==k).sort((a,b)=>b.f-a.f||(b.pw||1)-(a.pw||1))[0]||this.mk(k,1,-9,0),D=this.dmg(U,1)*m,T=this.foes().sort((a,b)=>b.d-a.d),fr=T[0];const x=fr?fr.x:540,y=fr?fr.y:800;
  const rain=(n,m,spr,o={})=>{for(let i=0;i<n&&T.length;i++){const e=T[i%Math.min(T.length,o.w||12)];this.shots.push({t:'fire',spr,x:e.x+(this.rand()-.5)*200,y:e.y-900-i*70,e,d:D*m,v:1500,o:o.o||{},ar:o.ar,u:U,delay:0})}},all=(m,o)=>T.forEach(e=>this.hit(e,D*m,U,o));
  switch(k){case 'fox':rain(12,4,'fire',{o:{burn:1}});break;case 'squirrel':rain(20,2.4,'acorn',{w:8});break;case 'chick':rain(10,3.4,'egg',{ar:120,w:5,o:{burn:1}});break;case 'hedge':all(3.2);break;
   case 'tiger':all(2.4,{zap:1});T.forEach(e=>this.hold(e,1));break;case 'panda':this.fest=8;break;case 'owl':all(1.2,{freeze:2.5});this.worms.forEach(w=>{w.imm=0;w.hold=w.type?1:2.5});break;
   case 'deer':T.slice(0,8).forEach(e=>this.hit(e,D*4,U));this.worms.forEach(w=>{w.imm=0;w.hold=w.type?1.2:3});break;
   case 'otter':case 'capy':for(const w of this.worms)w.push=w.type?200:420;for(const b of this.bugs)b.d-=b.boss?110:380;all(k=='capy'?2.4:1.8,{wet:1});break;
   case 'cat':{const s=T.sort((a,b)=>b.hp-a.hp)[0];for(let i=0;i<12;i++)this.shots.push({t:'cut',e:s,delay:i*.07,d:D*3,u:U,x,y,o:{pierce:1}});break}
   case 'bunny':for(let i=0;i<15&&T.length;i++){const e=T[this.rand()*T.length|0];this.shots.push({t:'sky',e,delay:i*.08,d:D*3.2,u:U,x,y,o:{zap:1}})}break;
   case 'axo':this.hearts=Math.min(this.maxH,this.hearts+3);for(const u of this.units){u.st=null;u.imm=this.t+4;u.fast=6;u.fastK=.35}break;
   case 'peng':this.roll(this.path.len,this.path.len,D*5,U,{pierce:99,r:85,spr:'berg',v:620,push:60,o:{chill:1}});break;
   case 'shiba':for(let i=0;i<6;i++){const p=this.path.at(Math.max(60,(fr?fr.d:900)-i*150));this.zone({kind:'fire',x:p[0],y:p[1]+22,r:85,life:7,u:U,d:D*1.1})}break;
   case 'duck':T.slice(0,6).forEach((e,i)=>{this.hit(e,D*4,U,{wet:1});this.push(e,60)});break;
   case 'frog':T.filter(e=>!e.boss&&e.kind!='head').sort((a,b)=>a.hp-b.hp).slice(0,5).forEach(e=>{this.say('gulp',{x:e.x,y:e.y,u:U});e.hp=0;this.dead(e,U)});break;
   case 'hamster':for(const j of this.team)if(j!=k)this.charge[j]=Math.min(100,this.charge[j]+40);break;
   case 'sheep':this.bugs.forEach(b=>{b.imm=0;this.hold(b,5)});this.worms.forEach(w=>w.lull=5);break;
   case 'turtle':this.wall((fr?fr.d:this.path.len*.5)+130,5,'shell');break;default:this.skill2?.(k,U,D,T,fr)}
  if(!by&&U.adj?.some(q=>q.k=='koala')&&this.fin('koala'))this.charge[k]=25;
  if(U.id&&U.x>0)U.at=U.big=this.t;this.say('skill',{k,x,y,u:U});this.units.forEach(u=>this.refresh(u));return true}
 // ---- one attack of a guardian
 attack(u,b,k=u.k,x=1){if(KIND[k].own)return this.attack2(u,b,k,x);const K=KIND[k],f=u.f,D=this.dmg(u,x,k),o={burn:K.burn,wet:K.wet,chill:K.chill},n=K.n?K.n[f]:1,dx=b.x-u.x,dy=b.y-u.y,p=this.ps(k);u.at=this.t;u.aim=Math.sign(dx);u.n++;if(b.kind!='cap')u.busy=1;
  const go=(e,d,s={})=>this.shots.push({t:'go',spr:K.spr,x:u.x+(s.ox||0),y:u.y-60,e,d,v:K.v,u,o:{...o,...s.o},delay:s.delay||.12,jump:s.jump,ar:s.ar,big:s.big});
  switch(K.type){
  case 'slash':{let c=b,d=D;this.say('slash',{x:b.x,y:b.y,k,big:f>3});this.hit(c,d,u,{zap:1});const done=[b];for(let i=1;i<n;i++){let q=null,l=190;for(const e of this.T)if(e.hp>0&&!done.includes(e)&&e.kind==b.kind||e.hp>0&&b.kind!='cap'&&e.kind!='cap'&&!done.includes(e)){const z=Math.hypot(e.x-c.x,e.y-c.y);if(z<l){l=z;q=e}}if(!q)break;done.push(q);d*=.8;this.say('slash',{x:q.x,y:q.y,k});this.hit(q,d,u,{zap:1});c=q}break}
  case 'drum':this.say('pulse',{x:u.x,y:u.y,r:u.R,k});this.area(u.x,u.y,u.R-20,D,u,{burn:1});if(f==6){const d0=b.d+60;for(let i=0;i<4;i++){const q=this.path.at(Math.max(20,d0-i*150));this.zone({kind:'lava',x:q[0],y:q[1]+22,r:66,life:3,u,d:D*.25})}}break;
  case 'shot':{const L=this.T.filter(e=>e.hp>0&&(e.kind=='cap')==(b.kind=='cap')&&Math.hypot(e.x-u.x,e.y-u.y)<u.R+20).sort((q,w)=>w.d-q.d);
   for(let i=0;i<n;i++){const e=L[i%Math.max(1,L.length)]||b;let so={},big=0,ar=0,d=D;if(k=='owl'&&p&&u.n%6==0&&!i)so.freeze=1.5*p;if(k=='sheep'&&p&&this.rand()<.08*p)so.freeze=1;if(k=='squirrel'&&this.fin(k)&&u.n%8==0){big=1;ar=100;d*=3}go(e,d,{ox:(i-(n-1)/2)*46,delay:.12+i*.05,o:so,big,ar,jump:k=='hamster'&&this.fin(k)&&u.spd>1.28?1:0})}break}
  case 'cone':{const a0=Math.atan2(dy,dx),all=this.fin(k)&&u.n%10==0,m=all?16:n;for(let i=0;i<m;i++){const a=all?i/m*6.283:a0+(i-(m-1)/2)*.2;this.shots.push({t:'line',spr:f==6?'spikeC':K.spr,x:u.x,y:u.y-20,vx:Math.cos(a)*K.v,vy:Math.sin(a)*K.v,life:(u.R+60)/K.v,d:D,u,pierce:1,seen:[],o,cap:b.kind=='cap'})}
   if(f==5)for(const s of [-1,1])this.shots.push({t:'go',spr:'spike',x:u.x+s*80,y:u.y+20,e:b,d:D,v:K.v,u,o,delay:.2});break}
  case 'jet':{const l=Math.hypot(dx,dy)||1,X=u.x+dx/l*(u.R+40),Y=u.y+dy/l*(u.R+40);if(f==5&&b.kind!='cap'){const h=this.foes().filter(e=>e.kind=='head'||e.kind=='bug').sort((q,w)=>w.d-q.d)[0]||b;const z=this.dAt(u.x,u.y);this.shots.push({t:'torp',spr:'torpedo',d:z,e:h,dm:D*2.6,v:520,u,x:u.x,y:u.y,o});break}
   this.say('jet',{x:u.x,y:u.y-50,X,Y,w:f>3?26:16});let c=0;const lim=p?Math.round(2*p):1;for(const e of this.T.filter(e=>e.hp>0&&(e.kind=='cap')==(b.kind=='cap')).sort((q,w)=>(q!==b)-(w!==b))){if(c>=lim+(f>3?1:0))break;const px=e.x-u.x,py=e.y-u.y,t=(px*dx+py*dy)/l;if(t<0||t>u.R+60)continue;if(Math.abs(px*dy-py*dx)/l<46+(e.rad||0)){this.hit(e,D,u,o);if(e.kind!='cap')this.push(e,3);c++}}
   if(this.fin(k)&&f>=3)for(const s of [-1,1])this.shots.push({t:'go',spr:'drop',x:u.x+s*70,y:u.y+20,e:b,d:D*.25,v:700,u,o,delay:.15});break}
  case 'tongue':this.say('tongue',{x:u.x,y:u.y-30,X:b.x,Y:b.y,u});this.hit(b,D,u,o);if(p&&b.kind=='bug'&&!b.boss&&b.hp>0&&this.t>(b.pim||0)){b.d-=T*p*.7;b.pim=this.t+3}break;
  case 'chop':if(f==6){const w=u.n%3;this.shots.push({t:'go',spr:['rice','chili','wasabi'][w],x:u.x,y:u.y-60,e:b,d:D*1.5,v:800,u,o:w==0?{hold:.8}:w==1?{burn:1}:{crit:1},delay:.1});break}this.say('chop',{x:b.x,y:b.y});this.hit(b,D,u,o);break;
  case 'bolt':{const g=.1*p,sh=()=>{this.say('bolt',{x:u.x,y:u.y-70,X:b.x,Y:b.y,own:1});this.hit(b,D,u,{zap:1});this.zaps(b,n-1,D*(1+g),u,g)};sh();if(this.fin(k)&&this.rand()<.2)sh();break}
  case 'root':this.shots.push({t:'root',e:b,x:b.x,y:b.y,delay:.28,d:D,r:K.sp[f],u,o});break;
  case 'boom':{if(f==5){this.shots.push({t:'lob',spr:'ball',x0:u.x-60,y0:u.y-40,x:u.x,y:u.y,e:b,ox:0,oy:0,p:0,T:.5,delay:.2,d:D*2.1,r:140,u,o,push:40,boom:1});break}this.shots.push({t:'boom',spr:'conch',x:u.x,y:u.y-40,x0:u.x,y0:u.y-40,X:b.x,Y:b.y,p:0,T:Math.hypot(dx,dy)/K.v+.12,d:D,u,seen:[],back:0,o,cap:b.kind=='cap',jump:p?Math.round(3*p):0,delay:.1});break}
  case 'roll':if(b.kind=='cap'){this.shots.push({t:'go',spr:K.spr,x:u.x,y:u.y-40,e:b,d:D,v:700,u,o,delay:.12});break}this.roll(b.d+90,k=='turtle'?620:480,D,u,{pierce:k=='peng'&&p?Math.round(3*p):K.pierce+(f>3?1:0),spr:K.spr,o,delay:.1});if(k=='peng'&&f==6)for(let i=0;i<3;i++)this.shots.push({t:'go',spr:'snow',x:u.x+(i-1)*80,y:u.y+30,e:b,d:D*.45,v:640,u,o,delay:.25+i*.12});break;
  case 'lob':{const lava=k=='capy'&&f==5;for(let i=0;i<(lava?6:n);i++)this.shots.push({t:'lob',spr:lava?'rock':K.spr,x0:u.x,y0:u.y-95,x:u.x,y:u.y-95,e:b,ox:i?(this.rand()-.5)*(lava?200:150):0,oy:i?(this.rand()-.5)*130:0,p:0,T:.5+this.rand()*.12,delay:.24+i*.06,d:lava?D*.42:D,r:K.sp[f],u,lava,o:lava?{burn:1}:o,egg:k=='chick'});break}
  }}
 // things a guardian does by itself, apart from its attack
 extra(u,dt){if(KIND[u.k].own)return this.extra2(u,dt);const k=u.k,f=u.f,p=this.ps(k);u.x1-=dt;
  if(p){if(k=='tiger'&&(u.p1=(u.p1??8)-dt)<=0){const e=this.foes().filter(e=>Math.hypot(e.x-u.x,e.y-u.y)<720).sort((a,b)=>b.hp-a.hp)[0];if(e){u.p1=8;u.at=u.big=this.t;this.say('pounce',{x:u.x,y:u.y,X:e.x,Y:e.y});this.hit(e,Math.min(e.hp*(e.boss?.03:.08)*p,this.dmg(u,14*p)),u,{pierce:1})}else u.p1=1}
   if(k=='panda'&&(u.p1=(u.p1??10)-dt)<=0){u.p1=10;for(const q of u.adj){q.fast=4*p;q.fastK=.25}this.say('cheer',{x:u.x,y:u.y});if(this.fin(k))for(const j of this.team)this.charge[j]=Math.min(100,this.charge[j]+5)}
   if(k=='deer'&&(u.p1=(u.p1??8)-dt)<=0){const e=this.foes().filter(e=>Math.hypot(e.x-u.x,e.y-u.y)<u.R).sort((a,b)=>b.d-a.d)[0];if(e&&this.hold(e,1.5*p)){u.p1=8;this.say('root',{x:e.x,y:e.y,r:90})}else u.p1=1}
   if(k=='hedge'&&(u.p1=(u.p1??.6)-dt)<=0){u.p1=.6;for(const e of this.foes())if(Math.hypot(e.x-u.x,e.y-u.y)<175)this.hit(e,this.dmg(u,.22*p),u,{side:1})}}
  if(k=='owl'&&this.fin(k))for(const e of this.T)if(e.kind!='cap'&&Math.hypot(e.x-u.x,e.y-u.y)<u.R){if(e.w)e.w.chillT=.3;else e.slow=Math.max(e.slow||0,.2)}
  if(f<5||u.x1>0)return;const fr=()=>this.foes().filter(e=>e.d>30).sort((a,b)=>b.d-a.d)[0],nr=(R)=>this.foes().filter(e=>e.d>30&&Math.hypot(e.x-u.x,e.y-u.y)<R).sort((a,b)=>b.d-a.d)[0],D=x=>this.dmg(u,x),id=k+f;let e;
  switch(id){
  case 'fox6':if(!(e=fr())){u.x1=1;break}u.x1=12;this.say('eclipse',{x:u.x,y:u.y});for(const q of this.foes()){q.dark=this.t+4;this.hold(q,2)}break;
  case 'tiger6':if(!(e=nr(700))){u.x1=1;break}u.x1=10;u.at=u.big=this.t;this.roll(e.d+140,1700,D(1.7),u,{pierce:99,r:60,spr:'ghost',v:900,o:{}});break;
  case 'panda5':if(!(e=nr(420))){u.x1=1;break}u.x1=9;this.say('dance',{x:u.x,y:u.y});for(const q of this.foes())if(Math.hypot(q.x-u.x,q.y-u.y)<420){if(q.w)q.w.back=q.w.type?.8:2;else q.back=q.boss?.6:2}break;
  case 'owl5':{if(!(e=nr(520))){u.x1=1;break}u.x1=8;const q=this.path.at(Math.min(this.path.len-60,e.d+60));this.zone({kind:'aurora',x:q[0],y:q[1]+22,r:105,life:8,u});break}
  case 'owl6':if(!this.worms.length&&!this.bugs.length){u.x1=1;break}u.x1=15;for(const w of this.worms)w.push+=w.v*(w.type?1.5:3);for(const b of this.bugs)b.d-=b.v*(b.boss?1:3);this.say('clock',{x:u.x,y:u.y});break;
  case 'deer5':if(!(e=nr(520))){u.x1=1;break}u.x1=14;[0,1,2].forEach(i=>this.wall(e.d+90+i*130,2.2,'thorn'));break;
  case 'otter6':if(!this.foes().length){u.x1=1;break}u.x1=12;this.roll(this.path.len,this.path.len,D(1.7),u,{pierce:999,r:80,spr:'wave',v:900,push:22,o:{wet:1}});break;
  case 'capy6':u.x1=5;this.zone({kind:'rain',x:u.x,y:u.y,r:340,life:5.2,u});break;
  case 'cat5':{if(!(e=nr(620))){u.x1=.5;break}u.x1=7;u.at=u.big=this.t;const v=Math.abs(e.x-u.x)<Math.abs(e.y-u.y);this.say('iai',{x:u.x,y:u.y,X:e.x,Y:e.y,v});for(const q of this.foes())if(Math.abs(v?q.x-e.x:q.y-e.y)<62)this.hit(q,D(5),u,{pierce:1});break}
  case 'bunny5':if(!(e=nr(560))){u.x1=1;break}u.x1=6.5;this.zone({kind:'cloud',x:e.x,y:e.y+20,r:135,life:5,u,d:D(.8)});break;
  case 'bunny6':if(!(e=nr(300))){u.x1=.5;break}u.x1=4.5;u.at=u.big=this.t;this.say('hammer',{x:u.x,y:u.y,r:310});this.area(u.x,u.y,290,D(2),u);for(const q of this.foes())if(Math.hypot(q.x-u.x,q.y-u.y)<310)this.hold(q,1);break;
  case 'axo5':if(!(e=nr(480))){u.x1=1;break}u.x1=11;this.wall(e.d+110,4,'coral');break;
  case 'axo6':{u.x1=1.3;const q=u.adj.filter(q=>q.k!='axo'&&q.f).sort((a,b)=>b.f-a.f)[0];if(q&&KIND[q.k].type!='fan'){const b=this.pick(u,u.R+60);if(b)this.attack({...u,adj:u.adj,f:Math.min(q.f,5)},b,q.k,.6)}else if((e=nr(u.R)))this.shots.push({t:'go',spr:'starb',x:u.x,y:u.y-60,e,d:D(1.4),v:760,u,o:{}});break}
  case 'peng5':if(!(e=nr(760))){u.x1=1;break}u.x1=9;this.roll(e.d+160,5000,D(3),u,{pierce:99,r:80,spr:'berg',v:420,push:8,o:{chill:1}});break;
  case 'shiba5':if(!(e=nr(u.R+60))){u.x1=.5;break}u.x1=5;this.say('soup',{x:e.x,y:e.y,r:150});for(const q of this.foes())if(Math.hypot(q.x-e.x,q.y-e.y)<170){this.hit(q,D(1.2),u,{burn:1});if(!q.w)this.push(q,130)}if(e.w)this.push(e,150);break;
  case 'frog5':{u.x1=10;const q=this.near(u.x+(this.rand()-.5)*300,u.y+(this.rand()-.5)*300);if(q){const n=this.mk('frog',5,q[0],q[1]);n.tmp=5;n.pw=u.pw;n.born=this.t;n.x1=99;this.units.push(n);this.say('smoke',{x:n.x,y:n.y})}break}
  case 'squirrel5':if(!(e=nr(420))){u.x1=1;break}u.x1=9;this.wall(e.d+100,3,'knight');break;
  case 'sheep5':if(!this.foes().length){u.x1=1;break}u.x1=15;this.say('storm',{});for(const q of this.foes())this.hit(q,D(.7),u,{chill:1});for(const w of this.worms)w.lull=3;for(const b of this.bugs)b.slow=3;break;
  case 'chick5':if(!nr(330)){u.x1=.6;break}u.x1=8;this.say('phoenix',{x:u.x,y:u.y,r:320});this.area(u.x,u.y,310,D(3),u,{burn:1});break;
  default:u.x1=99}}
 pick(u,R){let b=null;for(const e of this.T)if(e.hp>0&&Math.hypot(e.x-u.x,e.y-u.y)<R+20+(e.rad||0)&&(!b||(e.kind!='cap')>(b.kind!='cap')||((e.kind!='cap')==(b.kind!='cap')&&(e.kind=='cap'?e.hp<b.hp:e.d>b.d))))b=e;return b}
 wave(w){const mu=this.plan.mul||1,H=h=>Math.max(1,Math.round(h*mu));this.wt=this.t;this.hits.sq=0;this.capBack=1;if(this.wi>1&&this.ps('axo')&&this.team.includes('axo')){const h=Math.min(this.maxH,this.hearts+1);if(h>this.hearts){this.hearts=h;this.say('heart',{})}}
  if(w.mobs){let d=-60;for(const [type,n,hp] of w.mobs)for(let i=0;i<n;i++){this.add(type,H(hp),d);d-=95+TYPE[type].rad*2}}
  if(w.segs){const B=WORMB[w.type],s=[{kind:'head',hp:H(w.head),max:H(w.head),shield:!!B,boss:!!B,type:w.type}];if(B)this.say('boss',{n:B});w.segs.forEach(([n,h])=>{for(let i=0;i<n;i++)s.push({kind:'seg',hp:H(h),max:H(h),type:w.type})});const W={s,v:w.v,push:0,slow:0,type:w.type,n0:s.length-1,cd:5};s.forEach((e,i)=>{e.d=-60-(w.lag||0)-i*GAP-(i?18:0);e.ph=i;e.w=W});this.worms.push(W);this.say('worm',{n:s.length})}}
 lapHit(n,e){this.hearts=Math.max(0,this.hearts-n);this.laps=(this.laps||0)+1;this.say('leak',{x:e.x,y:e.y,n})}
 step(dt){if(this.over||this.choice)return;this.t+=dt;const P=this.plan,L=this.path.len,END=this.ring=='goal'?150:this.ring?0:40;
  while(this.wi<P.waves.length&&(this.t>=P.waves[this.wi].t||(this.wi&&!this.worms.length&&!this.bugs.length&&this.t>(this.wt||0)+7))){const w=P.waves[this.wi++];this.wave(w);if(P.endless&&this.wi>=P.waves.length-1)P.more(P)}
  if(this.fest>0)this.fest-=dt;this.snap=this.team.includes('peng')&&this.fin('peng');
  // worm: the tail pushes, every part keeps its place in the chain
  for(const w of this.worms){w.s=w.s.filter(s=>!s.gone);if(!w.s.length)continue;w.slow=Math.max(0,w.slow-dt);const h=w.s[0];let v=w.v*(w.s2T>this.t?w.s2:1)*(w.slow>0?.75:1)*(w.chillT>0?.8:1)*(w.rainT>0?.7:1)*(w.lull>0?.5:1);if(w.chillT>0)w.chillT-=dt;if(w.rainT>0)w.rainT-=dt;if(w.lull>0)w.lull-=dt;
   for(const q of this.walls)if(this.dm(h)>q.d-70&&this.dm(h)<q.d+30&&q.life>0){v=0;q.life-=dt*(w.type?2:1);break}
   if(w.hold>0){w.hold-=dt;v=0}if(w.back>0){w.back-=dt;v=-w.v*1.1}if(w.push>0){const p=Math.min(w.push,900*dt);w.push-=p;v-=p/dt}
   const tail=w.s[w.s.length-1];tail.d=Math.max(-70-(w.s.length)*GAP,tail.d+v*dt);for(let i=w.s.length-2;i>=0;i--){const want=w.s[i+1].d+GAP+(w.s[i].kind=='head'?18:0),e=w.s[i];e.d+=Math.max(-920*dt,Math.min(want-e.d,(w.v+260)*dt))}
   w.s.forEach(s=>this.pos(s));if(w.type&&h.kind=='head'&&h.d>120&&!(w.mute>this.t)&&(w.cd-=dt)<=0){const em=w.type=='emperor',U=this.nearUnits(h.x,h.y,620,em?4:3);w.cd=U.length?(em?7:6):.5;if(em&&U.length)this.say('ring',{x:h.x,y:h.y,r:560,k:'quake'});for(const u of U){if(!em)this.say('bolt',{x:h.x,y:h.y-40,X:u.x,Y:u.y-20,big:1});this.inflict(u,em?'stun':'para',em?2:2.6)}}
   if(h.d>=L*((w.lap||0)+1)-END){const F=this.units.find(u=>u.k=='fox');if(F&&this.fin('fox')&&!this.once.gate){this.once.gate=1;w.push=L*.5;this.say('gatekeep',{x:h.x,y:h.y,u:F});this.shake=1}else if(!(w.push>40)&&!(w.back>0)){if(this.ring=='loop'){w.lap=(w.lap||0)+1;this.lapHit(h.kind=='head'?(w.type?5:3):1,h)}else{const n=h.kind=='head'?(w.type?10:5):1;h.gone=1;this.hearts=Math.max(0,this.hearts-n);this.say('leak',{x:h.x,y:h.y,n})}}}}
  this.worms=this.worms.filter(w=>w.s.length);
  for(const b of [...this.bugs]){if(b.gone)continue;let v=b.v*(b.s2T>this.t?b.s2:1)*(b.slow>0?(b.boss?.8:.6):1);b.slow=(b.slow||0)-dt;if(b.guard>0)b.guard-=dt;if(b.hide>0)b.hide-=dt;if(b.hold>0){b.hold-=dt;v=0}if(b.back>0){b.back-=dt;v=-b.v}
   for(const q of this.walls)if(this.dm(b)>q.d-70&&this.dm(b)<q.d+20&&q.life>0&&v>0){v=0;q.life-=dt*(b.boss?1.5:.25);break}
   if(b.type=='mole'&&b.d>0&&!this.ring){if(b.carry){v=-b.v*1.15;if(b.d<60){b.gone=1;this.eaten++;continue}}else{let c=null;for(const q of this.caps)if(!q.gone&&(!c||q.d<c.d))c=q;if(c&&Math.abs(c.d-b.d)<46){b.carry=c;c.gone=1;this.say('steal',{x:b.x,y:b.y})}}}
   b.d=Math.max(-400,b.d+v*dt);this.pos(b);if(TYPE[b.type].cd&&b.d>60&&!(b.hold>0)&&!(b.mute>this.t)&&(b.cd-=dt)<=0){this.scan();b.cd=this.ability(b);if(b.cd>1)b.hold=b.boss?.9:.5;b.cast=this.t}
   if(b.d>=L*((b.lap||0)+1)-END){if(this.ring=='loop'){b.lap=(b.lap||0)+1;this.lapHit(b.boss?5:1,b);continue}b.gone=1;if(!b.boss&&this.team.includes('sheep')&&this.fin('sheep')&&this.leak3-->0){this.say('poof',{x:b.x,y:b.y});continue}this.hearts=Math.max(0,this.hearts-(b.boss?10:1));this.say('leak',{x:b.x,y:b.y,n:b.boss?10:1})}}this.bugs=this.bugs.filter(b=>!b.gone);
  this.walls=this.walls.filter(w=>{w.ttl-=dt;if(w.life>0&&w.ttl>0)return true;this.say('wallend',{x:w.x,y:w.y,kind:w.kind});return false});
  // capsules roll up from the shrine
  this.capT-=dt;if(this.capT<=0&&this.capN<P.caps){this.capT=P.capEvery;const n=this.capN++,rare=n%7==6,hp=Math.max(1,Math.round((P.capHp||2)*(1+n*P.capGrow)*(rare?2.6:1)));if(!this.bag.length)this.bag=[...this.team].sort(()=>this.rand()-.5);const cap={kind:'cap',hp,max:hp,d:L-30,v:62,rare,k:this.bag.pop(),ph:n};if(this.ring){const q=this.caps.length<6&&this.near(540+(this.rand()-.5)*460,this.st.top+190*(1.2+this.rand()*(this.st.rows-2.4)));if(q){[cap.x,cap.y]=cell(q[0],q[1],this.st.top);[cap.c,cap.r]=q;cap.d=0;cap.born=this.t;this.caps.push(cap)}else{this.capN--;this.bag.push(cap.k);this.capT=1}}else this.caps.push(cap)}
  let front=-99;for(const w of this.worms)front=Math.max(front,w.s[0].d);this.caps=this.caps.filter(c=>!c.gone);if(!this.ring)this.caps.sort((a,b)=>a.d-b.d);let lim=L*P.capStop;if(!this.ring)for(const c of this.caps){c.d=Math.max(lim,c.d-c.v*dt);lim=c.d+118;this.pos(c);if(c.d<front+70){c.gone=1;this.eaten++;this.say('eat',{x:c.x,y:c.y});if(this.capBack&&this.team.includes('deer')&&this.fin('deer')){this.capBack=0;P.caps++}}}this.caps=this.caps.filter(c=>!c.gone);
  const T=this.scan();
  for(const e of T)if(e.burn>0){e.burn-=dt;e.bt=(e.bt||0)-dt;if(e.bt<=0){e.bt=.5;this.hit(e,e.bd,null,{dot:1})}}
  // the special rule of a chapter
  if(this.fx=='storm'&&this.units.length&&(this.fxT-=dt)<=0){if(this.mark){const m=this.mark;this.mark=null;this.fxT=13;this.say('sky',{x:m.x,y:m.y});for(const u of this.units)if(u.c==m.c&&u.r==m.r)this.inflict(u,'para',4)}else{const u=this.units[this.rand()*this.units.length|0];this.mark={c:u.c,r:u.r,x:u.x,y:u.y};this.fxT=2.6;this.say('warn',{x:u.x,y:u.y})}}
  this.step2?.(dt,T);
  // guardians
  if((this.rt-=dt)<=0){this.rt=.5;for(const u of this.units)this.refresh(u)}
  this.units=this.units.filter(u=>!u.tmp||(u.tmp-=dt)>0||(this.say('smoke',{x:u.x,y:u.y}),0));
  for(const u of this.units){if(u.st&&(u.st.t-=dt*(u.harb||1))<=0){u.st=null;u.imm=this.t+1.8}if(u.fast>0)u.fast-=dt;if(u.slowT>0)u.slowT-=dt;if(u.held||u.st)continue;const K=KIND[u.k];this.extra(u,dt);
   if(K.type=='fan'&&u.f!=5){const D=this.dmg(u),n=K.n[u.f],da=6.2832/K.turn*dt*u.spd,a0=u.a;u.bud=Math.min(4,(u.bud||0)+n*3.2/K.turn*dt*u.spd);u.a=(u.a+da)%6.2832;u.busy=0;for(const e of T){if(e.hp<=0)continue;const dx=e.x-u.x,dy=e.y-u.y,q=Math.hypot(dx,dy);if(q>u.R+30+(e.rad||0))continue;u.busy=1;const g=(Math.atan2(dy,dx)+6.2832)%6.2832;for(let i=0;i<n;i++){const s=(a0+i*6.2832/n)%6.2832,k=(g-s+6.2832)%6.2832;if(k<da&&u.bud>0){u.bud--;this.hit(e,D,u,{burn:u.f>3});u.at=this.t;u.aim=Math.sign(dx)}}}
    if(u.f==4){u.wave-=dt;if(u.wave<=0&&u.busy){u.wave=3.4;this.say('pulse',{x:u.x,y:u.y,r:330});this.area(u.x,u.y,330,D*.8,u,{burn:1})}}continue}
   if((u.cd-=dt)<=0){const b=this.pick(u,u.R);if(!b){u.cd=.15;continue}
    if(u.k=='fox'){u.cd=4.6;u.at=this.t;if(!this.pets.some(p=>p.u==u)){for(const m of [-1,1])this.pets.push({u,m,x:u.x+m*70,y:u.y+20,life:4.2,cd:.35,dir:m,born:this.t,d:this.dmg(u,1.5),spr:'pet'});this.say('summon',{x:u.x,y:u.y})}continue}
    u.cd=K.cd*(u.f>3?.88:1)/u.spd;this.attack(u,b)}}
  // zones: lava, fire, rain, storm cloud, light
  for(const z of this.zones){z.life-=dt;z.cd-=dt;if(z.cd>0)continue;z.cd=.5;if(this.zone2?.(z,T))continue;if(z.kind=='rain'||z.kind=='aurora'){for(const e of T)if(e.kind!='cap'&&Math.hypot(e.x-z.x,e.y-z.y)<z.r+20){if(z.kind=='rain'){e.wet=e.rain=this.t+1;if(e.w)e.w.rainT=.6;else e.slow=.6}else e.mark=this.t+4}}else if(z.kind=='cloud'){const e=this.foes().filter(e=>Math.hypot(e.x-z.x,e.y-z.y)<z.r+20);if(e.length){const q=e[this.rand()*e.length|0];this.say('bolt',{x:q.x,y:q.y-190,X:q.x,Y:q.y,own:1});this.hit(q,z.d*2,z.u,{zap:1})}}else this.area(z.x,z.y,z.r-30,z.d,z.u,{dot:1})}this.zones=this.zones.filter(z=>z.life>0||(this.zend2?.(z),0));
  // spirit foxes and hatched chicks: run to the nearest enemy and bite
  for(const p of this.pets){p.life-=dt;p.cd-=dt;let b=null,bd=1080;for(const e of T)if(e.hp>0){const q=Math.hypot(e.x-p.u.x,e.y-p.u.y)+(e.kind=='cap'?700:0)+(p.last==e?80:0)+(p.m>0?e.d*.02:-e.d*.02);if(q<bd&&(e.kind=='cap'||q<600)){bd=q;b=e}}const tx=b?b.x+p.m*58:p.u.x+p.m*80,ty=b?b.y-4:p.u.y+20,dx=tx-p.x,dy=ty-p.y,q=Math.hypot(dx,dy);p.run=q>14;if(p.run){const v=Math.min(q,520*dt);p.x+=dx/q*v;p.y+=dy/q*v;p.dir=Math.sign(dx)||p.dir}else if(b){p.dir=-p.m;if(p.cd<=0){p.cd=.55;p.bite=this.t;this.hit(b,p.d,p.u);this.say('bite',{x:b.x,y:b.y});p.last=b}}}this.pets=this.pets.filter(p=>p.life>0);
  this.fly(dt,T);
  if((this.skT=(this.skT||0)-dt)<=0){this.skT=.3;for(const k of this.team)if(this.charge[k]>=100&&this.useful(k)&&this.skill(k)){this.skT=1.4;break}}
  if(this.hearts<=0){this.over='lose';this.say('lose',{})}else if(!P.endless&&this.wi>=P.waves.length&&!this.worms.length&&!this.bugs.length){this.over='win';this.stars=this.hearts>=this.maxH?3:this.hearts>=12?2:1;this.say('win',{})}}
 land(e,s){const o=s.o||{};if(s.land)return this.land2(e,s);if(s.ar){this.area(e.x,e.y,s.ar,s.d,s.u,o);this.say('splash',{x:e.x,y:e.y,r:s.ar,spr:s.spr})}else{this.hit(e,s.d,s.u,o);this.say('pip',{x:e.x,y:e.y,spr:s.spr})}if(o.hold)this.hold(e,o.hold);if(s.jump&&e.kind!='cap')this.zaps(e,s.jump,s.d*.7,s.u)}
 fly(dt,T){for(const s of this.shots){if(s.delay>0){s.delay-=dt;continue}const e=s.e;switch(s.t){
  case 'go':case 'fire':{if(e.hp>0&&!e.gone){s.tx=e.x;s.ty=e.y}if(s.tx==null){s.gone=1;break}const dx=s.tx-s.x,dy=s.ty-s.y,q=Math.hypot(dx,dy)||1,v=Math.min(q,s.v*dt);s.x+=dx/q*v;s.y+=dy/q*v;s.r=Math.atan2(dy,dx);if(q<30){s.gone=1;if(e.hp>0&&!e.gone)this.land(e,s);else if(s.ar)this.land({x:s.tx,y:s.ty,hp:0},s);if(s.t=='fire')this.say('burst',{x:s.x,y:s.y,c:s.spr})}break}
  case 'line':s.life-=dt;s.x+=s.vx*dt;s.y+=s.vy*dt;s.r=Math.atan2(s.vy,s.vx);for(const q of T)if(q.hp>0&&(q.kind=='cap')==!!s.cap&&!s.seen.includes(q)&&Math.hypot(q.x-s.x,q.y-s.y)<(s.w||46)+(q.rad||0)){s.seen.push(q);this.hit(q,s.d*(1+(s.up||0)*(s.seen.length-1)),s.u,s.o);if(--s.pierce<=0){s.gone=1;break}}if(s.life<=0)s.gone=1;break;
  case 'boom':{s.p+=dt/s.T;const p=Math.min(1,s.p),a=s.back?[s.X,s.Y,s.u.x,s.u.y-40]:[s.x0,s.y0,s.X,s.Y];s.x=a[0]+(a[2]-a[0])*p;s.y=a[1]+(a[3]-a[1])*p-Math.sin(p*Math.PI)*(s.back?-60:60);for(const q of T)if(q.hp>0&&(q.kind=='cap')==!!s.cap&&!s.seen.includes(q)&&Math.hypot(q.x-s.x,q.y-s.y)<52+(q.rad||0)){s.seen.push(q);this.hit(q,s.d*(s.seen.length>3?.6:1),s.u,s.o)}
   if(s.p>=1){if(!s.back&&s.jump>0){let b=null,l=300;for(const q of T)if(q.hp>0&&q.kind!='cap'&&!s.seen.includes(q)){const z=Math.hypot(q.x-s.x,q.y-s.y);if(z<l){l=z;b=q}}if(b){s.jump--;s.x0=s.X;s.y0=s.Y;s.X=b.x;s.Y=b.y;s.p=0;s.T=l/640+.05;break}}if(!s.back){s.back=1;s.p=0;s.seen=[];s.jump=0}else s.gone=1}break}
  case 'root':s.gone=1;if(e.hp>0){s.x=e.x;s.y=e.y}this.say('root',{x:s.x,y:s.y,r:s.r});this.area(s.x,s.y,s.r-20,s.d,s.u,s.o);break;
  case 'cut':s.gone=1;if(e&&e.hp>0){this.say('slash',{x:e.x,y:e.y,k:'cat',big:1});this.hit(e,s.d,s.u,s.o)}break;
  case 'sky':s.gone=1;if(e&&e.hp>0){this.say('sky',{x:e.x,y:e.y});this.hit(e,s.d,s.u,s.o)}break;
  case 'torp':{const q=e.hp>0?this.dm(e):s.d;s.d+=Math.sign(q-s.d)*Math.min(Math.abs(q-s.d),s.v*dt);const p=this.path.at(s.d);s.x=p[0];s.y=p[1]+22;s.r=p[2]+(q<s.d?Math.PI:0);if(Math.abs(q-s.d)<50||e.hp<=0){s.gone=1;this.say('burst',{x:s.x,y:s.y});this.area(s.x,s.y,70,s.dm,s.u,s.o)}break}
  case 'roll':{s.d-=s.v*dt;const p=this.path.at(Math.max(0,s.d));s.x=p[0];s.y=p[1]+22;s.r=p[2];for(const q of T)if(q.hp>0&&q.kind!='cap'&&!s.seen.includes(q)&&Math.abs(this.gapD(q.d,s.d))<s.rr*.7+(q.rad||0)){s.seen.push(q);this.hit(q,s.dm*(s.grow?Math.min(3,1+.12*(s.seen.length-1)):Math.max(.25,1-.09*(s.seen.length-1))),s.u,s.o);if(s.push)this.push(q,s.push*(q.w?.12:1));if(--s.pierce<=0){s.gone=1;this.say('pip',{x:s.x,y:s.y,spr:s.spr});break}}if(s.d<=s.d1)s.gone=1;break}
  case 'lob':{if(e.hp>0&&!e.gone){s.tx=e.x;s.ty=e.y}if(s.tx==null){s.gone=1;break}s.p+=dt/s.T;const tx=s.tx+s.ox,ty=s.ty+s.oy,p=Math.min(1,s.p);s.x=s.x0+(tx-s.x0)*p;s.y=s.y0+(ty-s.y0)*p-Math.sin(p*Math.PI)*150;if(p>=1){s.gone=1;this.say(s.boom?'burst':'splash',{x:tx,y:ty,r:s.r,lava:s.lava,spr:s.spr});let c=0;for(const q of T)if(q.hp>0&&Math.hypot(q.x-tx,q.y-ty)<s.r+10+(q.rad||0)){this.hit(q,c++<2?s.d:s.d*.45,s.u,s.o);if(s.push)this.push(q,q.w?s.push*.3:s.push);else if(s.o.wet){if(q.w){q.w.slow=.9}else{q.slow=1.2}}}if(s.land)this.land2(e,s,tx,ty);if(s.lava)this.zone({kind:'lava',x:tx,y:ty,r:70,life:3,u:s.u,d:s.d*.45});if(s.egg&&this.ps('chick')&&this.rand()<.1*this.ps('chick')&&this.pets.length<8)this.pets.push({u:s.u,m:this.rand()<.5?-1:1,x:tx,y:ty,life:4,cd:.3,dir:1,born:this.t,d:s.d*.6,spr:'chicklet'})}break}
  default:this.fly2?.(s,dt,T)}}this.shots=this.shots.filter(s=>!s.gone)}
 progress(){if(this.plan.endless)return 1;let a=0,b=0;const mu=this.plan.mul||1;for(let i=0;i<this.plan.waves.length;i++){const w=this.plan.waves[i],h=mu*((w.segs?w.head+w.segs.reduce((q,s)=>q+s[0]*s[1],0):0)+(w.mobs||[]).reduce((q,s)=>q+s[1]*s[2],0));b+=h;if(i<this.wi)a+=h}for(const w of this.worms)for(const e of w.s)a-=e.hp;for(const e of this.bugs)a-=e.hp;return Math.max(0,Math.min(1,a/b))}
 // ---- pause a stage and continue later, also after the app was closed
 snap2(){const U=u=>({k:u.k,f:u.f,c:u.c,r:u.r,id:u.id,on:u.on,sit:u.sit,tmp:u.tmp,pw:u.pw,z:u.z,x1:KIND[u.k].own?u.x1:undefined,n:KIND[u.k].own?u.n:undefined}),E=e=>{const {w,su,carry,ht,...q}=e;return carry?{...q,carry:E(carry)}:q};
  const o={};for(const k of ['t','hearts','maxH','coins','capN','capT','uid','kills','eaten','merges','muts','wi','once','bag','leak3','charge','tails','wt','skills','best','capBack','bossK','laps','tails','ex'])o[k]=this[k];
  if(this.choice){o.t=this.t}return JSON.parse(JSON.stringify({...o,units:this.units.filter(u=>!u.tmp).map(U),worms:this.worms.map(({s,...w})=>({...w,s:s.filter(e=>!e.gone).map(E)})),bugs:this.bugs.map(E),caps:this.caps.map(E),walls:this.walls,zones:this.zones.map(({u,...z})=>({...z,uid:u?.id})),frozen:[...this.frozen],caps0:this.plan.caps}))}
 restore(o){for(const k in o)if(!['units','worms','bugs','caps','walls','zones','frozen','caps0'].includes(k))this[k]=o[k];this.units=o.units.map(q=>{const u=this.mk(q.k,q.f,q.c,q.r);Object.assign(u,{id:q.id,on:q.on,sit:q.sit});if(q.z)u.z=q.z;if(q.pw)u.pw=q.pw;if(q.x1!=null)u.x1=q.x1;if(q.n)u.n=q.n;return u});this.zones=(o.zones||[]).map(({uid,...z})=>({...z,u:this.units.find(u=>u.id==uid)})).filter(z=>z.u);this.uid=o.uid+50;this.worms=o.worms;for(const w of this.worms)for(const e of w.s)e.w=w;this.bugs=o.bugs;this.caps=o.caps;this.walls=o.walls;this.frozen=new Set(o.frozen);this.plan.caps=o.caps0;if(this.plan.endless)while(this.plan.waves.length<this.wi+2)this.plan.more(this.plan);[...this.worms.flatMap(w=>w.s),...this.bugs,...this.caps].forEach(e=>{e.ht=-9;e.bt=0;this.pos(e)});this.ev=[];this.scan();this.units.forEach(u=>this.refresh(u));return this}
}
