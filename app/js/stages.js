// Eight chapters, 150 stages. Every stage is made from its number, so it is always the same.
const mkStage=o=>{const s={top:130,...o};s.H=s.top+s.rows*T+120;const add=2260-s.H;if(add>0){s.top+=Math.round(add*.45);s.H=2260}s.path=trace(s.cells,s.top);if(s.ring=='loop'){const a=s.path.at,L=s.path.len;s.path.at=d=>a(d<0?d:d%L)}return s};
const PAL={
 clover:{a:'#93c13f',b:'#80b237',edge:'#6b9c33',edge2:'#4c7c2e',fringe:'#3f7a2c',sand:'#f7d67a',sandL:'#ffe69c',sandD:'#dba548'},
 bamboo:{a:'#7dbf6a',b:'#69ae5e',edge:'#4f9454',edge2:'#336f49',fringe:'#2b6a44',sand:'#efd2a0',sandL:'#fbe6bf',sandD:'#c99a62'},
 spring:{a:'#c9b26a',b:'#b99f5a',edge:'#a07a4a',edge2:'#7a5438',fringe:'#8a6a3a',sand:'#e8d8c4',sandL:'#f8eede',sandD:'#b8987c',wall:'#6a4a40',wall2:'#8a6a58'},
 candy:{a:'#ffb9d6',b:'#fba4c8',edge:'#e982b2',edge2:'#c05c94',fringe:'#d0689e',sand:'#fff0cc',sandL:'#fffaf0',sandD:'#e8b88a',wall:'#a85a3c',wall2:'#c87a50'},
 snow:{a:'#e4f0fb',b:'#d0e2f4',edge:'#a8c4e4',edge2:'#7c9cc8',fringe:'#9ab8de',sand:'#c8d4e8',sandL:'#e6eef9',sandD:'#8c9cc0',wall:'#5a6a94',wall2:'#7a8ab4'},
 marsh:{a:'#6f9a8c',b:'#5f8a80',edge:'#4a6f70',edge2:'#34525c',fringe:'#33564f',sand:'#b9b08a',sandL:'#d4cca8',sandD:'#857a5c',wall:'#3f3a3a',wall2:'#5a5248'},
 night:{a:'#5a63a0',b:'#4e5690',edge:'#3c4278',edge2:'#2a2e5c',fringe:'#343a70',sand:'#c9a07c',sandL:'#e6c49a',sandD:'#8a6454',wall:'#3a2440',wall2:'#543858'},
 shrine:{a:'#d8a04a',b:'#cc9240',edge:'#a86a34',edge2:'#7a4228',fringe:'#a04a2c',sand:'#f4e2c4',sandL:'#fff4de',sandD:'#c49a74',wall:'#7a2c2c',wall2:'#9a4438'}};
const WORLDS=[
 {n:'Clover garden',c:10,pal:'clover',trees:['cherry','oak'],fall:'rgba(255,190,215,.9)',boss:'kingtoad',seg:null,tip:'Drag two equal animals together to merge them.',rows:[8,10]},
 {n:'Bamboo village',c:15,pal:'bamboo',trees:['bamboo','pine'],fall:'rgba(190,240,150,.8)',boss:'queen',seg:['#7fae72','#3a5a3c'],tip:'The maps are taller now. Drag the ground to scroll.',rows:[11,14]},
 {n:'Hot spring valley',c:15,pal:'spring',trees:['maple','pine'],fall:'rgba(255,150,80,.85)',boss:'crab',fx:'steam',seg:['#b08a70','#5a3a34'],tip:'Steam tiles: a guardian here attacks 25% faster.',rows:[11,14]},
 {n:'Candy beach',c:20,pal:'candy',trees:['lolly','cotton'],fall:'rgba(255,255,255,.9)',boss:'candy',fx:'sugar',seg:['#c98a5a','#6a3a24'],tip:'Sugar tiles: a guardian here deals 25% more damage.',rows:[12,15]},
 {n:'Snow lantern mountain',c:20,pal:'snow',trees:['snowpine','snowpine'],fall:'rgba(255,255,255,.95)',boss:'frost',fx:'ice',seg:['#8fb0d8','#3f5a8c'],tip:'Frozen tiles: merge next to one to break the ice.',rows:[13,16]},
 {n:'Thunder marsh',c:20,pal:'marsh',trees:['willow','willow'],fall:'rgba(170,210,255,.75)',boss:'thunder',fx:'storm',seg:['#5f7a8a','#26384a'],tip:'A yellow mark shows where lightning will strike. Move the guardian away.',rows:[13,16]},
 {n:'Night festival',c:25,pal:'night',trees:['cherry','maple'],fall:'rgba(255,215,120,.9)',boss:'ghost',fx:'night',seg:['#8a78b8','#3c2c66'],tip:'It is dark: reach is shorter away from the lantern tiles.',rows:[14,17]},
 {n:'Shrine of nine tails',c:25,pal:'shrine',trees:['maple','cherry'],fall:'rgba(255,120,80,.9)',boss:'emperor',fx:'all',seg:['#d8a84a','#7a4a1c'],tip:'Two worms can come at the same time.',rows:[14,18]}];
const FIRST=WORLDS.map((w,i)=>WORLDS.slice(0,i).reduce((a,b)=>a+b.c,0)),STAGE_N=150;
const chapOf=n=>{let c=7;while(FIRST[c]>n)c--;return [c,n-FIRST[c]]};
// a path that winds down from one cave on the top row to the shrine on the last row
function makePath(R,rows,tight){let c=R()*5|0;const o=[[c,0]];let r=0;const go=(X,Y)=>{while(c!=X||r!=Y){c+=Math.sign(X-c);r+=r==Y?0:c==X?Math.sign(Y-r):0;o.push([c,r])}};
 while(r<rows-1){const left=rows-1-r,dn=left<=3?left:left==4?2:2+(R()<(tight?.35:.6)?1:0);go(c,r+dn);if(r>=rows-1)break;let X;do X=R()*5|0;while(Math.abs(X-c)<(R()<.75?2:1));go(X,r)}return o}
const run=(...a)=>{const o=[a[0]];for(let i=1;i<a.length;i++){let [x,y]=o[o.length-1];const [X,Y]=a[i];while(x!=X||y!=Y){x+=Math.sign(X-x);y+=Math.sign(Y-y);o.push([x,y])}}return o};
const STC={};
function stage(n,mode){const key=(mode||'')+n;if(STC[key])return STC[key];const [c,i]=mode?[n%8,8]:chapOf(n),w=WORLDS[c],R=rnd((mode?9000:0)+n*7919+31);for(let k=0;k<5;k++)R();
 let rows=mode?14:Math.round(w.rows[0]+(w.rows[1]-w.rows[0])*i/(w.c-1));let cells=null,best=-1;
 if(n==0&&!mode)cells=run([0,0],[0,2],[3,2],[3,4],[1,4],[1,7]);
 else for(let k=0;k<14;k++){const p=makePath(R,rows,c>3),set=new Set(p.map(q=>q+''));if(set.size<p.length)continue;const s=-Math.abs(p.length-rows*2.05);if(!cells||s>best){best=s;cells=p}}
 // every fifth stage is a ring road: guardians stand in the middle, the enemies walk around them
 const ring=!mode&&i%5==2?(Math.floor(i/5)%2?'loop':'goal'):null;let ext=null;if(ring){rows=8+Math.min(3,c>>1);const B=rows-1;cells=run(ring=='goal'?[3,0]:[2,0],[4,0],[4,B],[0,B],[0,0],[1,0]);ext=ring=='goal'?[[2,0]]:[]}
 const st={id:n,mode,ring,extra:ext,ch:c,i,rows,seed:n*13+11,pal:PAL[w.pal],trees:w.trees,fall:w.fall,seg:w.seg,cells,fx:w.fx};
 // special tiles stand beside the path
 const P=new Set(cells.map(q=>q+'')),side=[];for(let r=1;r<rows-1;r++)for(let k=0;k<5;k++)if(!P.has(k+','+r)&&[[k+1,r],[k-1,r],[k,r+1],[k,r-1]].some(q=>P.has(q+'')))side.push([k,r]);side.sort(()=>R()-.5);
 const kinds=w.fx=='all'?['steam','sugar','ice','ice','steam','sugar']:w.fx=='steam'?['steam','steam','steam','steam']:w.fx=='sugar'?['sugar','sugar','sugar','sugar']:w.fx=='ice'?Array(9).fill('ice'):w.fx=='night'?['lamp','lamp','lamp','lamp','lamp']:[];st.spots=side.slice(0,kinds.length).map((q,j)=>[...q,kinds[j]]);
 if(w.fx=='all')st.fx=null;return STC[key]=mkStage(st)}
// ---- waves
const EXP_L=n=>1+n*.30,EXP_S=n=>Math.min(4,n/38);                      // level and stars that a normal player has at stage n
const POWER=n=>(1+.05*(EXP_L(n)-1))*(1+.2*Math.min(1,EXP_S(n)))*(1+.09*EXP_S(n));
const DIFF=n=>TUNE[Math.min(149,n)]||1;
const TUNE=[2.1,2.43,2.75,3.08,2.27,3.73,3.74,4.39,4.34,3.01,3.31,3.07,3.52,3.63,1.95,3.1,3.95,2.36,4.17,2.23,5.31,3.62,4.6,5.24,1.82,2.72,3.49,4.01,4.49,1.29,3.16,4.88,2.68,3.06,1.83,4.46,4.09,4.67,4.78,1.07,2.79,2.85,2.35,3.32,1.15,3.11,4.28,4.02,4.09,2.71,3.43,3.89,4.8,3.62,1.55,3.37,4.25,2.8,2.56,1.22,2.84,3.93,2.98,4.1,1.46,3.53,3.6,1.92,4.17,1.6,4.33,1.67,2.34,3.3,1.02,1.44,4.31,0.96,4.46,0.65,2.56,3.25,2.98,3.77,1.46,1.84,4.36,1.39,2.43,1.99,4.71,2.86,1.52,1.92,1.02,3.81,2.02,3.17,2.59,1.71,2.29,3.6,2.95,3.34,1.28,3.46,3.51,1.5,4.39,4.1,3.74,4.59,2.49,3.91,0.97,1.51,2.94,1.94,1.76,1.44,1.81,4.36,3.19,1.68,0.89,3.18,3.91,3.98,3,0.93,1.62,4.26,3.56,4.04,3.3,3.74,4.59,3.85,1.48,1.67,1.51,1.91,1.56,2.19,1.6,3.11,3.51,2.3,1.68,1.23];                                                         // one number for each stage, found by tests/tune.js
const ORDER=[['beetle'],['beetle','toad'],['beetle','mole','toad'],['beetle','toad','mole','moth'],['slime','moth','toad','mole'],['mush','slime','moth','snail'],['snail','mush','moth','toad','slime']];
function plan(n,o={}){const [c,i]=chapOf(n),w=WORLDS[c],R=rnd(n*331+77);for(let k=0;k<4;k++)R();const last=i==w.c-1,mini=!last&&i%5==4&&n>4,W=[],hp=t=>3+t*.5+t*t*.0032;
 const N=n<3?3+(n>0):Math.min(9,5+(c>0)+(c>3)+(i>w.c/2)+(last?1:0)),pool=ORDER[Math.min(6,c*2+(i>w.c*.5?1:0)+(n<2?0:n<5?1:0))],gap=n<3?24:25;let t=1;
 for(let k=0;k<N;k++){const worm=k%2==0,L=Math.round(6+Math.min(12,t/9)+c*.5);
  if(worm){const h=hp(t),v=(26+c*.7)*(1+R()*.08);W.push({t,head:h*6,v,segs:[[L/3|0,h*.55],[L/3|0,h*.95],[L-2*(L/3|0),h*1.45]]});if(c==7&&k>2&&k<N-1)W.push({t:t+6,head:h*4,v:v*.94,segs:[[L/3|0,h*.5],[L/2|0,h]]});t+=gap+L*.35}
  else{const a=pool[R()*pool.length|0],b=pool[R()*pool.length|0],h=hp(t)*2.1,m=[];const q={beetle:[5,1],toad:[2,1.7],mole:[2,1.4],moth:[2,1.4],slime:[2,1.8],mush:[1,2.2],snail:[2,2.2]};for(const e of new Set([a,b]))m.push([e,Math.round(q[e][0]*(1+t/170)),h*q[e][1]]);W.push({t,mobs:m});t+=gap-5}}
 if(last||mini){const h=hp(t),b=last?w.boss:WORLDS[Math.max(0,(c*3+i)%Math.max(1,c+1))].boss,k=last?1:.55;if(WORMB[b])W.push({t,type:b,head:h*8*k,v:26,segs:[[6,h*.9*k],[8,h*1.2*k],[6,h*1.5*k]]});else W.push({t,mobs:[[b,1,h*17*k]].concat(last?[[pool[0],3,h*1.6]]:[])})}
 const mul=POWER(n)*DIFF(n)*(o.mul||1);W.forEach(q=>{});return {mul,caps:Math.ceil(t/3)+8,capEvery:3,capHp:1.7,capGrow:.16,capStop:.42,waves:W}}
// ---- special modes
const RUSH=()=>{const W=[];WORLDS.forEach((w,c)=>{const t=1+c*32,h=12+c*13+c*c*1.6;W.push({t,mobs:[['beetle',4,h*1.3]]});if(WORMB[w.boss])W.push({t:t+8,type:w.boss,head:h*24,v:27,segs:[[8,h*1.3],[8,h*1.8]]});else W.push({t:t+8,mobs:[[w.boss,1,h*56]]})});return W};
function modePlan(mode,seed,power){if(mode=='rush')return {mul:power*.95,caps:90,capEvery:2.7,capHp:1.7,capGrow:.16,capStop:.42,waves:RUSH()};
 const R=rnd(seed*17+5);for(let k=0;k<4;k++)R();const hp=t=>3+t*.5+t*t*.0036,mk=(k,t)=>{const h=hp(t);if(k%8==7){const b=WORLDS[(k>>3)%8].boss;return WORMB[b]?{t,type:b,head:h*22,v:27,segs:[[8,h*1.2],[8,h*1.7]]}:{t,mobs:[[b,1,h*50]]}}if(k%2){const p=ORDER[Math.min(6,1+(k>>1))],a=p[R()*p.length|0],b=p[R()*p.length|0];return {t,mobs:[...new Set([a,b])].map(e=>[e,e=='beetle'?6:2+(k>>4),h*(e=='beetle'?2:3.4)])}}const L=Math.min(24,8+k*.7)|0;return {t,head:h*6,v:Math.min(40,27+k*.25),segs:[[L/3|0,h*.55],[L/3|0,h*.95],[L-2*(L/3|0),h*1.45]]}};
 const P={mul:power*.9,caps:9999,capEvery:3,capHp:1.7,capGrow:.12,capStop:.42,waves:[],endless:mode=='endless'};P.more=p=>{const k=p.waves.length;p.waves.push(mk(k,1+k*24))};const n=mode=='endless'?3:10;for(let i=0;i<n;i++)P.more(P);if(mode!='endless')P.caps=95;return P}
