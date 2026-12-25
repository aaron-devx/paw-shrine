import re
d='/home/user/paw-shrine/app/js/'
def sub(f,*prs):
    s=open(d+f).read()
    for a,b,*n in prs:
        c=s.count(a); assert c==(n[0] if n else 1),(f,a[:70],c); s=s.replace(a,b)
    open(d+f,'w').write(s)
sub('logic.js',
 ("fox:{type:'fan',el:'Fire',R:158,","fox:{type:'fan',el:'Fire',R:226,"),
 ("panda:{type:'drum',el:'Fire',R:190,","panda:{type:'drum',el:'Fire',R:216,"),
 ("KIND[k].R+22*Math.min(f,5)","KIND[k].R+(k=='fox'?14:22)*Math.min(f,5)"),
 # ring roads
 ("this.blocked=new Set(st.cells.map(c=>c+''));","this.ring=st.ring;this.L=st.path.len;this.blocked=new Set(st.cells.concat(st.extra||[]).map(c=>c+''));"),
 ("&&!this.units.some(u=>u.c==c&&u.r==r)}","&&!this.units.some(u=>u.c==c&&u.r==r)&&!(this.ring&&this.caps.some(q=>q.c==c&&q.r==r&&!q.gone))}"),
 (" pos(e){"," // place on a ring road without counting the laps, and the short way between two places on it\n dm(e){return this.ring=='loop'?((e.d%this.L)+this.L)%this.L:e.d}\n gapD(a,b){const L=this.L;return this.ring=='loop'?((a-b)%L+L*1.5)%L-L/2:a-b}\n pos(e){if(e.c!=null)return;"),
 ("for(const q of this.walls)if(h.d>q.d-70&&h.d<q.d+30&&q.life>0)","for(const q of this.walls)if(this.dm(h)>q.d-70&&this.dm(h)<q.d+30&&q.life>0)"),
 ("for(const q of this.walls)if(b.d>q.d-70&&b.d<q.d+20&&q.life>0&&v>0)","for(const q of this.walls)if(this.dm(b)>q.d-70&&this.dm(b)<q.d+20&&q.life>0&&v>0)"),
 ("if(h.d>=L-40){const F=","if(h.d>=L*((w.lap||0)+1)-END){const F="),
 ("{if(h.kind=='head')this.hearts=0;else{","{if(this.ring=='loop'){w.lap=(w.lap||0)+1;this.lapHit(h.kind=='head'?(w.type?5:3):1,h)}else if(h.kind=='head')this.hearts=0;else{"),
 ("if(b.type=='mole'&&b.d>0){","if(b.type=='mole'&&b.d>0&&!this.ring){"),
 ("if(b.d>=L-40){b.gone=1;","if(b.d>=L*((b.lap||0)+1)-END){if(this.ring=='loop'){b.lap=(b.lap||0)+1;this.lapHit(b.boss?5:1,b);continue}b.gone=1;"),
 (" step(dt){if(this.over||this.choice)return;this.t+=dt;const P=this.plan,L=this.path.len;"," lapHit(n,e){this.hearts=Math.max(0,this.hearts-n);this.laps=(this.laps||0)+1;this.say('leak',{x:e.x,y:e.y,n})}\n step(dt){if(this.over||this.choice)return;this.t+=dt;const P=this.plan,L=this.path.len,END=this.ring=='goal'?150:this.ring?0:40;"),
 ("this.caps.push({kind:'cap',hp,max:hp,d:L-30,v:62,rare,k:this.bag.pop(),ph:n})}","const cap={kind:'cap',hp,max:hp,d:L-30,v:62,rare,k:this.bag.pop(),ph:n};if(this.ring){const q=this.caps.length<6&&this.near(MX+T*(1+this.rand()*3),this.st.top+T*(1+this.rand()*(this.st.rows-2)));if(q){[cap.x,cap.y]=cell(q[0],q[1],this.st.top);[cap.c,cap.r]=q;cap.d=0;cap.born=this.t;this.caps.push(cap)}else{this.capN--;this.bag.push(cap.k);this.capT=1}}else this.caps.push(cap)}"),
 ("this.caps=this.caps.filter(c=>!c.gone);this.caps.sort((a,b)=>a.d-b.d);","this.caps=this.caps.filter(c=>!c.gone);if(!this.ring)this.caps.sort((a,b)=>a.d-b.d);"),
 ("for(const c of this.caps){c.d=Math.max(lim","if(!this.ring)for(const c of this.caps){c.d=Math.max(lim"),
 ("Math.abs(q.d-s.d)<s.rr*.7+(q.rad||0)","Math.abs(this.gapD(q.d,s.d))<s.rr*.7+(q.rad||0)"),
 ("case 'torp':{const q=e.hp>0?e.d:s.d;","case 'torp':{const q=e.hp>0?this.dm(e):s.d;"),
 # spirit foxes also open capsules
 ("for(const e of T)if(e.hp>0&&e.kind!='cap'){const q=Math.hypot(e.x-p.u.x,e.y-p.u.y)+","for(const e of T)if(e.hp>0){const q=Math.hypot(e.x-p.u.x,e.y-p.u.y)+(e.kind=='cap'?700:0)+"),
 ("let b=null,bd=560;","let b=null,bd=1080;"),
 ("+(p.m>0?e.d*.02:-e.d*.02);if(q<bd)","+(p.m>0?e.d*.02:-e.d*.02);if(q<bd&&(e.kind=='cap'||q<600))"),
 ("if(U.id&&U.x>0)U.at=this.t;","if(U.id&&U.x>0)U.at=U.big=this.t;"),
)
s=open(d+'logic.js').read()
i=s.index(' extra(u,dt){');j=s.index(' pick(u,R)');s=s[:i]+s[i:j].replace('u.at=this.t','u.at=u.big=this.t')+s[j:];open(d+'logic.js','w').write(s)
# where the enemies come from on a ring: the first capsules positions
sub('stages.js',
 (" const st={id:n,mode,ch:c,i,rows,"," // every fifth stage is a ring road: guardians stand in the middle, the enemies walk around them\n const ring=!mode&&i%5==2?(Math.floor(i/5)%2?'loop':'goal'):null;let ext=null;if(ring){rows=8+Math.min(3,c>>1);const B=rows-1;cells=run(ring=='goal'?[3,0]:[2,0],[4,0],[4,B],[0,B],[0,0],[1,0]);ext=ring=='goal'?[[2,0]]:[]}\n const st={id:n,mode,ring,extra:ext,ch:c,i,rows,"),
 (" const rows=mode?14:Math.round"," let rows=mode?14:Math.round"),
 ("s.path=trace(s.cells,s.top);return s}","s.path=trace(s.cells,s.top);if(s.ring=='loop'){const a=s.path.at,L=s.path.len;s.path.at=d=>a(d<0?d:d%L)}return s}"),
)
sub('sprites.js',("Object.assign(PROP,{maple:","""Object.assign(PROP,{
 hole:()=>E(0,10,104,66,'#24301a','opacity=".25"')+S(blob(0,0,92,13,31),'#a69a94','#4d4250')+P('M-68,2 C-68,-46 68,-46 68,2 C68,44 -68,44 -68,2Z','#1c0f26',`stroke="${OL}" stroke-width="5"`)+glow(0,4,62,'#7a3fd0',.8)+[[-84,-20,18],[80,-26,16],[-60,48,17],[66,46,19],[0,-56,16]].map((q,i)=>S(blob(q[0],q[1],q[2],7,i+4),'#c9beb6','#6a5c68',{w:4})).join(''),
 bar:()=>S('M-17,-84 H17 V84 H-17Z','#ff4d63','#a3122f',{in:[-90,-46,-2,42].map(y=>P(`M-20,${y+34} L20,${y+4} V${y+26} L-20,${y+56}Z`,'#ffffff')).join('')})+[-84,84].map(y=>S(el(0,y,22,16),'#ffcf4d','#b8641c')).join('')+G('translate(0 0) scale(.62)',S(el(0,0,34,34),'#fff6e2','#e0b08a')+flame('#ee3840',1,0,0)),
 bed:()=>E(4,92,92,18,'#24301a','opacity=".25"')+S('M-78,-84 H78 V92 H-78Z','#a8663a','#5a2e1c')+S('M-64,-76 C-30,-84 30,-84 64,-76 V-20 H-64Z','#ffffff','#c9d2ec')+mir(S('M-46,-46 L-52,-92 L-14,-68Z','#fffaf5','#dcb0bc',{in:P('M-42,-54 L-46,-80 L-24,-66Z','#ff9aa8')}))+S('M-50,-34 C-54,-72 54,-72 50,-34 C50,-4 24,6 0,6 C-24,6 -50,-4 -50,-34Z','#fffaf5','#dcb0bc',{in:flame('#ee3840',.55,0,-46)})+L('M-32,-30 q9,9 18,0 M14,-30 q9,9 18,0',OL,6)+L('M-6,-14 q6,6 12,0',OL,4.5)+E(-34,-16,8,5,'#ff9aa8','opacity=".7"')+E(34,-16,8,5,'#ff9aa8','opacity=".7"')+S('M-72,2 C-40,-10 40,-10 72,2 V86 H-72Z','#3f7fe0','#1c3a8c',{in:[[-42,34],[4,52],[44,30],[-20,74],[36,76]].map(q=>G(`translate(${q[0]} ${q[1]}) scale(.62)`,E(0,5,10,8,'#a8d0ff')+[[-11,-5],[-4,-11],[4,-11],[11,-5]].map(p=>E(p[0],p[1],3.6,4.6,'#a8d0ff')).join(''))).join('')+P('M-80,-10 H80 V14 C40,4 -40,4 -80,14Z','#ffffff')}),
 maple:"""))
# calm battle stance
sub('rig.js',
 ("o=p>0&&r.m?{...REST,...r.m.f(p,d)}:REST,on=p>0;","q=st.eng||0,on=p>0,o=stance(p>0&&r.m?{...REST,...r.m.f(p,d)}:REST,q,d,r.m,on);"),
 ("s=Math.min(1,sg(p,0,.12)*1.2)*Math.min(1,sg(1-p,0,.12)*1.2)","s=Math.max(q,Math.min(1,sg(p,0,.12)*1.2)*Math.min(1,sg(1-p,0,.12)*1.2))"),
 ("const has=r.tool&&o.it&&p<o.it[1]&&","const has=r.tool&&o.it&&(p<o.it[1]||q>0&&p>.86)&&"),
 ("const armed=on&&r.paw","const armed=(on||q>.05)&&r.paw"),
 ("// st: t time,","""// While enemies are near a guardian keeps a fighting stance: it leans in with its paws up. A normal attack moves paws, head, tail and weapon.
// Only skills and special attacks (eng = 0) use the full movement with leaps and twirls.
const stance=(o,q,d,m,on)=>{if(q<=.02||!m)return o;const k=1-q,c=arms(d,1.25,.75),spin=o.rc||o.noArm,s=o.y>0?.35:.06;const a=o.a||[0,0];return {...o,x:o.x*(k+q*.5)+d*7*q,y:o.y*(k+q*(spin?.3:s)),r:spin?o.r:o.r*(k+q*.55)+d*.06*q,sx:1+(o.sx-1)*(k+q*.2),sy:1+(o.sy-1)*(k+q*.2),turn:spin?o.turn:o.turn*(q>.5?0:1),h:[o.h[0]+d*4*q,o.h[1]*(k+q*.6),o.h[2]],a:o.noArm?a:[Math.max(a[0],c[0]*q),Math.max(a[1],c[1]*q)],it:o.it||(!on&&(m===MOVE.fan||m===MOVE.drum)?[2,1]:!on&&(m===MOVE.chop||m===MOVE.shot||m===MOVE.boom)?[d,1]:null)}};
// st: t time,"""),
 ("sway=on?0:Math.sin(t*.9)*.014;","sway=on?0:Math.sin(t*(q?1.7:.9))*(q?.022:.014);"),
)
sub('moves.js',("return {x:s*15,y:-15*Math.abs(Math.sin(a)),r:s*.13,turn:p>.7?eio(sg(p,.7,1))*2*PI:0,sx:1-.05*Math.abs(s),sy:1+.06*Math.abs(s),","return {x:s*9,y:0,r:s*.07,turn:0,sx:1,sy:1,"))
s=open(d+'view.js').read()
def rs(a,b,n=1):
    global s
    c=s.count(a); assert c==n,(a[:70],c); s=s.replace(a,b)
rs("let p=0;const at=t-u.at;if(!held&&!u.st&&r.m){","let p=0;const at=t-u.at,bg=t-(u.big??-9),sp=bg<1.05&&r.m!==MOVE.fan;u.eng=(u.eng||0)+((!held&&!u.st&&!sp&&at<1.7?1:0)-(u.eng||0))*Math.min(1,this.dt*7);if(!held&&!u.st&&r.m){if(sp)p=bg/1.05||.001;else ")
rs("dir:u.aim||1,","dir:u.aim||1,eng:held?0:u.eng,")
rs(" frame(dt){const gm=this.gm;"," frame(dt){const gm=this.gm;this.dt=dt;")
i=s.index(" fans(u,x,y){");j=s.index(" pool(p){")
s=s[:i]+""" // the turning fans of the fox: a long shaft, the fan at its end and a wide trail like that of a swung sword
 fans(u,x,y){const n=KIND.fox.n[u.f];if(!n||u.k!='fox'||u.st)return;const g=this.g,R=u.R+16,v=trail(u.f),z=R/TR;for(let i=0;i<n;i++){const a=u.a+i*6.2832/n;g.save();g.translate(x,y);g.rotate(a);g.save();g.globalCompositeOperation='lighter';g.scale(z,z);g.globalAlpha=n>1?.85:1;g.drawImage(v,-TR-8,-TR-8,TR*2+16,TR*2+16);g.restore();
   g.lineCap='round';g.strokeStyle='#4a1a24';g.lineWidth=13;g.beginPath();g.moveTo(58,0);g.lineTo(R-88,0);g.stroke();g.strokeStyle=u.f>3?'#ffcf4d':'#e8483c';g.lineWidth=7;g.stroke();g.rotate(Math.PI/2);g.translate(0,-R+74);const s=u.f>1?.78:.68;g.scale(s,s);put(g,FS.fan);g.restore();
   if(Math.random()<(u.f>2?.5:.2)*this.Q){const q=a-Math.random()*.5,k=R*(.7+Math.random()*.3);if(u.f>2)this.flames(x+Math.cos(q)*k,y+Math.sin(q)*k,1,14,u.f>3?40:28);else this.add({k:'starlet',x:x+Math.cos(q)*k,y:y+Math.sin(q)*k,vy:-20,s:.55,c:'#fff',L:.35})}}}
"""+s[j:]
rs("class View{","""// The trail of a turning weapon, painted once for each form: bright and full at the blade, thin and broken at the end.
const TR=256,TRC={};const trail=f=>TRC[f]||(TRC[f]=(()=>{const c=document.createElement('canvas'),N=90,W=f>2?2.15:1.7;c.width=c.height=TR*2+16;const g=c.getContext('2d'),R=rnd(f*7+3),[a,b]=[0,['#ffffff','#ff9aa8'],['#ffffff','#ff7a8c'],['#fff0c0','#ff4d4d'],['#fff6c8','#ffa42a'],0,['#ffd0a0','#c8203c']][f]||['#ffffff','#ff9aa8'],A=hx(a),B=hx(b);g.translate(TR+8,TR+8);
 for(let i=0;i<N;i++){const u=i/N,p=-W*(1-u),q=Math.pow(u,1.7),C=A.map((v,k)=>Math.round(B[k]+(v-B[k])*Math.pow(u,2.4))),I=TR*(.9-.64*Math.pow(u,.7)),O=TR*(1-.05*(1-u));g.fillStyle=`rgba(${C},${.78*q})`;g.beginPath();g.arc(0,0,O,p,p+W/N+.004);g.arc(0,0,I,p+W/N+.004,p,true);g.fill()}
 g.lineCap='butt';for(let k=0;k<13;k++){const r=TR*(.36+R()*.62),l=W*(.35+R()*.6),w=2+R()*7;for(let i=0;i<26;i++){const u=i/26;g.strokeStyle=`rgba(255,255,255,${.42*u*u})`;g.lineWidth=w*u;g.beginPath();g.arc(0,0,r,-l*(1-u),-l*(1-u)+l/26+.01);g.stroke()}}
 for(let i=0;i<60;i++){const u=i/60;g.strokeStyle=`rgba(255,255,255,${.9*u*u})`;g.lineWidth=1+8*u;g.beginPath();g.arc(0,0,TR*.985,-W*.9*(1-u),-W*.9*(1-u)+W/60);g.stroke()}return c})());
class View{""")
rs("L=[{y:st.top-10,f:()=>this.spr(SPR.cave,st.path.pts[30][0],st.top-46,1)},{y:a[1]+110,f:()=>this.spr(SPR.gate,a[0],a[1]-14,.95)}];","L=st.ring?[]:[{y:st.top-10,f:()=>this.spr(SPR.cave,st.path.pts[30][0],st.top-46,1)},{y:a[1]+110,f:()=>this.spr(SPR.gate,a[0],a[1]-14,.95)}];if(st.ring=='goal')L.push({y:a[1]+90,f:()=>{this.spr(SPR.bed,a[0],a[1]+8,.84);for(let i=0;i<3;i++){const p=(t*.4+i/3)%1;g.globalAlpha=Math.sin(p*Math.PI);NUM(g,a[0]+46+p*40,a[1]-50-p*80,'z',34+p*24,'#ffffff','#1c3a8c')}g.globalAlpha=1}});")
rs("  // path actors\n","  if(st.ring){const h=st.path.pts[4],b=st.path.at(st.path.len-(st.ring=='goal'?112:14));this.spr(SPR.hole,h[0],h[1]+22,.82);this.spr(SPR.bar,b[0],b[1]+16,.95)}\n  // path actors\n")
rs("const wob=Math.sin(t*5+e.ph)*.12,","const wob=Math.sin(t*(e.c!=null?2:5)+e.ph)*(e.c!=null?.05:.12),")
rs("g.save();g.translate(e.x,e.y-6);g.fillStyle='rgba(60,30,20,.28)';g.beginPath();g.ellipse(4,58,54,14,0,0,7);g.fill();g.rotate(wob);g.scale(hk,hk);const r=now(e.k+(e.rare","const dp=e.born!=null?Math.min(1,(gm.t-e.born)*3):1;g.save();g.translate(e.x,e.y-6);g.fillStyle='rgba(60,30,20,.28)';g.beginPath();g.ellipse(4,58,54,14,0,0,7);g.fill();g.translate(0,-160*(1-dp)*(1-dp));g.rotate(wob);g.scale(hk,hk);const r=now(e.k+(e.rare")
rs("fr>st.path.len*.86?","!(st.ring=='loop')&&fr>st.path.len*.86?")
rs("'-1 heart'","`-${e.n||1} heart${e.n>1?'s':''}`")
rs("const o=gm.units.find(v=>v!==D.u&&v.c==c&&v.r==r&&!v.on),m=","const m=")
open(d+'view.js','w').write(s)
