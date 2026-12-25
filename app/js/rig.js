// Turn SVG parts into cropped bitmaps, then draw them with movement.
const svgImg=(svg,x,y,w,h,pw,ph)=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>no(Error('svg'));i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x} ${y} ${w} ${h}" width="${pw}" height="${ph}">${svg}</svg>`)});
const PROBE=document.createElement('canvas').getContext('2d',{willReadFrequently:true});
async function bake(svg,res,box=330){if(!svg)return null;const q=.25,n=box*2*q|0,im=await svgImg(svg,-box,-box,box*2,box*2,n,n),g=PROBE;if(g.canvas.width!=n)g.canvas.width=g.canvas.height=n;g.clearRect(0,0,n,n);g.drawImage(im,0,0,n,n);
 const d=g.getImageData(0,0,n,n).data;let x0=n,y0=n,x1=0,y1=0;for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(d[(y*n+x)*4+3]>3){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
 if(x1<x0)return null;const X=x0/q-box-6,Y=y0/q-box-6,W=(x1-x0)/q+16,H=(y1-y0)/q+16,c=document.createElement('canvas');c.width=Math.ceil(W*res);c.height=Math.ceil(H*res);c.getContext('2d').drawImage(await svgImg(svg,X,Y,W,H,c.width,c.height),0,0,c.width,c.height);return {c,X,Y,W,H}}
// Many parts in one go (each part gets its own names, because two parts may use the same one): all of them stand in one small picture to find their edges, and in a second one at full size. L: [svg, box] or null.
async function bakeAll(L,res){const out=L.map(()=>null),J=[],q=.25;L.forEach((l,i)=>{if(l&&l[0])J.push({i,s:l[0].replace(/(\bid="|url\(#|href="#)/g,'$1p'+i+'_'),b:l[1]||330})});if(!J.length)return out;
 const cell=(x,w,h,vb,s)=>`<svg x="${x}" y="0" width="${w}" height="${h}" viewBox="${vb}">${s}</svg>`;let W=0,H=0;for(const j of J){j.n=j.b*2*q|0;j.x=W;W+=j.n;H=Math.max(H,j.n)}
 const im=await svgImg(J.map(j=>cell(j.x,j.n,j.n,`${-j.b} ${-j.b} ${j.b*2} ${j.b*2}`,j.s)).join(''),0,0,W,H,W,H),g=PROBE,c0=g.canvas;if(c0.width<W||c0.height<H){c0.width=Math.max(c0.width,W);c0.height=Math.max(c0.height,H)}g.clearRect(0,0,W,H);g.drawImage(im,0,0,W,H);const d=g.getImageData(0,0,W,H).data;
 let X=0,M=0;const K=[];for(const j of J){const n=j.n;let x0=n,y0=n,x1=0,y1=0;for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(d[(y*W+j.x+x)*4+3]>3){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}if(x1<x0)continue;j.X=x0/q-j.b-6;j.Y=y0/q-j.b-6;j.W=(x1-x0)/q+16;j.H=(y1-y0)/q+16;j.w=Math.ceil(j.W*res);j.h=Math.ceil(j.H*res);j.x=X;X+=j.w+2;M=Math.max(M,j.h);K.push(j)}
 if(!K.length)return out;const big=await svgImg(K.map(j=>cell(j.x,j.w,j.h,`${j.X} ${j.Y} ${j.w/res} ${j.h/res}`,j.s)).join(''),0,0,X,M,X,M);
 for(const j of K){const c=document.createElement('canvas');c.width=j.w;c.height=j.h;c.getContext('2d').drawImage(big,j.x,0,j.w,j.h,0,0,j.w,j.h);out[j.i]={c,X:j.X,Y:j.Y,W:j.w/res,H:j.h/res}}return out}
const put=(g,p)=>p&&g.drawImage(p.c,p.X,p.Y,p.W,p.H);
// Characters are painted when they are first needed. The oldest big ones leave the memory again.
const RC={},PARTS=['tail','behind','halo','body','ear','earL','earR','head','top','open','shut','atk','wisp','plume','arm'],LOW=.62;let USE=0;
const SHARED={};const shared=(k,f,res)=>SHARED[k]||(SHARED[k]=bake(f(),res,120));
function rig(id,res=LOW){const k=id+'@'+res;let e=RC[k];if(e){e.used=++USE;return e.p}
 e=RC[k]={used:++USE};e.p=(async()=>{const b=id.replace(/\d$/,''),f=+id.slice(-1);KIT.fur=1;WEAR.sl=WEAR.hold=null;const r=RIG[id](),o={...r},sl=r.sleeve===undefined?WEAR.sl:r.sleeve,hold=WEAR.hold;KIT.fur=0;const c=PAWC[id]||PAWC[b]||[r.c,r.s],m=moveOf(b,f),B=await bakeAll([...PARTS.map(p=>r[p]&&[r[p]]),c[0]&&[pawS(c[0],c[1],sl),90],hold&&[hold[0],170]],res);PARTS.forEach((p,i)=>o[p]=B[i]);
  if(c[0])o.paw=B[PARTS.length];if(hold){o.hold=B[PARTS.length+1];o.holdR=(hold[1]||0)*Math.PI/180}const tk=TOOL[id]?id:TOOL[b]?b:0;if(tk&&!(f==5&&b=='otter')&&!(f==5&&b=='capy'))o.tool=await shared(tk+'@'+res,TOOL[tk],res);o.id=id;o.m=m;o.col=ECOL[KIND[b].el];e.v=o;trim();return o})();return e.p}
function trim(){for(const [big,max] of [[1,3],[0,typeof FIG=='undefined'?46:28]]){const l=Object.entries(RC).filter(([k,e])=>e.v&&(+k.split('@')[1]>1)==!!big);if(l.length>max)l.sort((a,b)=>a[1].used-b[1].used).slice(0,l.length-max).forEach(([k])=>delete RC[k])}}
// asked again and again while a figure is on screen: three are painted at a time, and what is no longer asked for is not painted
const ASK=new Map();let PAINT=0;
function paintNext(){const t=performance.now();for(const [id,q] of ASK){if(PAINT>2)return;ASK.delete(id);if(t-q>700)continue;PAINT++;rig(id).catch(()=>{}).then(()=>{PAINT--;paintNext()})}}
const now=id=>{const e=RC[id+'@'+LOW];if(e){e.used=++USE;return e.v}ASK.set(id,performance.now());paintNext();return undefined};
const REST={x:0,y:0,r:0,sx:1,sy:1,h:[0,0,0],hs:1,a:null,tail:0,turn:0};
// While enemies are near a guardian keeps a fighting stance: it leans in with its paws up. A normal attack moves paws, head, tail and weapon.
// Only skills and special attacks (eng = 0) use the full movement with leaps and twirls.
const stance=(o,q,d,m,on)=>{if(q<=.02||!m)return o;const k=1-q,c=arms(d,1.25,.75),spin=o.rc||o.noArm,s=o.y>0?.35:.06;const a=o.a||[0,0];return {...o,x:o.x*(k+q*.5)+d*7*q,y:o.y*(k+q*(spin?.3:s)),r:spin?o.r:o.r*(k+q*.55)+d*.06*q,sx:1+(o.sx-1)*(k+q*.2),sy:1+(o.sy-1)*(k+q*.2),turn:spin?o.turn:o.turn*(q>.5?0:1),h:[o.h[0]+d*4*q,o.h[1]*(k+q*.6),o.h[2]],a:o.noArm?a:[Math.max(a[0],c[0]*q),Math.max(a[1],c[1]*q)],it:o.it||(!on&&(m===MOVE.fan||m===MOVE.drum)?[2,1]:!on&&(m===MOVE.chop||m===MOVE.shot||m===MOVE.boom)?[d,1]:null)}};
// st: t time, atk progress of an attack 0..1 (0 = none), dir side of the target, look -1..1, seed, shadow, sleep
function drawRig(g,r,st){const t=st.t+(st.seed||0)*7.3,p=st.atk||0,TA=Math.PI/180,d=st.dir||1,q=st.eng||0,on=p>0,o=stance(p>0&&r.m?{...REST,...r.m.f(p,d)}:REST,q,d,r.m,on);
 const br=on?0:Math.sin(t*2.4),sy=(1+br*.022)*o.sy,sx=(1-br*.018)*o.sx,fl=r.float?Math.sin(t*1.9)*10-6:0,f=r.feet,sway=on?0:Math.sin(t*(q?1.7:.9))*(q?.022:.014);
 g.save();g.scale(r.sc,r.sc);
 if(st.shadow!==0){g.fillStyle='rgba(40,20,50,.26)';g.beginPath();g.ellipse(6+o.x*.8,f+2,Math.max(20,(r.behind||r.tails?.length>5?120:78)*(1+Math.min(0,o.y)*.005)),15,0,0,7);g.fill()}
 if(r.halo&&!(r.tail&&r.tails.length>6)){g.save();g.translate(0,r.haloY+fl);g.rotate(t*.12);const k=1+Math.sin(t*2)*.03+(on?.07*Math.sin(p*PI):0);g.scale(k,k);put(g,r.halo);g.restore()}
 if(o.ring>0){g.save();g.globalCompositeOperation='lighter';g.globalAlpha=o.ring*.8;g.strokeStyle=r.col;g.lineWidth=12*o.ring;g.beginPath();g.ellipse(0,f,170*(1.15-o.ring*.45),50*(1.15-o.ring*.45),0,0,7);g.stroke();g.restore()}
 const mid=f*.42;g.translate(o.x,o.y+fl);
 if(o.rc){g.translate(0,mid);g.rotate(o.r);g.translate(0,-mid)}else{g.translate(0,f);g.rotate(o.r+sway);g.translate(0,-f)}
 g.translate(0,f);let cs=1;if(o.turn){cs=Math.cos(o.turn);if(Math.abs(cs)<.22)cs=cs<0?-.22:.22}g.scale(sx*cs,sy);g.translate(0,-f);
 if(r.tail)r.tails.forEach((q,i)=>{const w=(r.wag||4.5),sw=Math.sin(t*1.9+i*.8)*w+Math.sin(t*.7+i)*w*.5+(r.tails.length>1?Math.sign(q[0]||1)*Math.abs(o.tail)*.35+o.tail*.2:o.tail*.6);g.save();g.translate(q[1],q[2]);g.rotate((q[0]+sw)*TA);g.scale(q[3]*(q[0]<0?-1:1),q[3]);put(g,r.tail);g.restore()});
 if(r.halo&&r.tail&&r.tails.length>6){g.save();g.translate(0,r.haloY);g.rotate(t*.12);put(g,r.halo);g.restore()}
 if(r.behind){g.save();g.translate(-o.x*.18,Math.sin(t*1.4)*4-o.y*.12);g.rotate(Math.sin(t*1.1)*.03-(o.rc?0:o.r*.25));const k=on?1+.09*Math.sin(p*PI*3)*Math.sin(p*PI):1;g.scale(k,1/k);put(g,r.behind);g.restore()}
 const A=o.a||[0,0];
 if(r.arm)for(const m of [1,-1]){const a=on?A[m>0?0:1]:0;g.save();g.scale(m,1);g.translate(-40,58);g.rotate(Math.sin(t*2.4)*.08+a*.85);g.translate(40,-58);put(g,r.arm);g.restore()}
 put(g,r.body);
 // two arms, always there: at rest they hang and breathe, in a fight they follow the attack
 const busy=on||q>.05,up=busy?Math.max(q,Math.min(1,sg(p,0,.12)*1.2)*Math.min(1,sg(1-p,0,.12)*1.2)):0,R0=r.rest??(r.hold?.2:.2),RA=[R0+br*.03,(r.hold?.95:R0)+br*.03],AA=[RA[0]+(A[0]-RA[0])*up,RA[1]+(A[1]-RA[1])*up];
 const reach=(m,i)=>{const a=AA[i];g.save();g.scale(m,1);g.translate(29,54+(r.armY||0));g.rotate(-a);
   const has=busy&&r.tool&&o.it&&(p<o.it[1]||q>0&&p>.86)&&(o.it[0]==2||o.it[0]==m);if(has){g.save();g.translate(0,52);g.rotate(Math.PI+(o.it[0]==2?0:.12));if(m<0)g.scale(-1,1);put(g,r.tool);g.restore()}else if(r.hold&&m>0){g.save();g.translate(0,46);g.rotate(a*(busy?1-up*.15:1)+r.holdR*.5);put(g,r.hold);g.restore()}put(g,r.paw);g.restore()};
 const armed=r.paw&&!o.noArm&&!r.arm&&!r.noPaw;if(armed){if(AA[0]>2.3||!busy)reach(-1,0);if(AA[1]>2.3||!busy&&!r.hold)reach(1,1)}
 const hr=(on?0:Math.sin(t*1.25)*.035)+(st.look||0)*.09+o.h[2],hy=r.hy+br*-1.6+o.h[1],hx=(st.look||0)*5+o.h[0];
 g.save();g.translate(hx,hy+40);g.rotate(hr);const hz=r.hs*o.hs*.9;g.scale(hz,hz);g.translate(0,-40/r.hs);
 const tw=k=>{const c=(t*.5+k*.37)%3.1;return c<.16?Math.sin(c/.16*Math.PI*2)*.16:0},ef=on?Math.max(-.3,Math.min(.3,o.y*.006))-Math.abs(o.r)*.2*(o.rc?0:1):0;
 const ear=(img,m)=>{g.save();if(m)g.scale(-1,1);g.translate(-38,-36);g.rotate(tw(m)+Math.sin(t*2.4+.6)*.025+ef);g.translate(38,36);put(g,img);g.restore()};
 if(r.ear&&r.ears){ear(r.ear,0);ear(r.ear,1)}
 if(r.earL){ear(r.earL,0);g.save();g.translate(38,-36);g.rotate(-tw(1)-ef);g.translate(-38,36);put(g,r.earR);g.restore()}
 if(r.plume){g.save();g.translate(0,r.plumeY);const q=Math.sin(t*9)*.05,b=on?.3*Math.sin(p*PI):0;g.transform(1-q,0,Math.sin(t*5)*.09-o.r*.5,1+q*1.6+b,0,0);g.translate(0,-r.plumeY);put(g,r.plume);g.restore()}
 put(g,r.head);
 const b=t%3.7,bl=b<.13||(b>.3&&b<.4&&((t/3.7|0)%3==0));
 g.save();g.translate((st.look||0)*3.5,0);put(g,on&&p>.06&&p<.8?r.atk:st.sleep||bl?r.shut:r.open);g.restore();
 if(r.top){g.save();g.translate(0,-50);g.rotate((on?-o.r*.22:Math.sin(t*1.25-.5)*.03));g.translate(0,50+Math.min(0,o.y)*.12);put(g,r.top);g.restore()}
 g.restore();
 if(armed&&(busy||r.hold)){if(busy&&AA[0]<=2.3)reach(-1,0);if(!busy||AA[1]<=2.3)reach(1,1)}
 if(on&&r.tool&&o.it&&o.it[0]==0&&p<o.it[1]){const up=eo(sg(p,0,.26));g.save();g.translate(0,58-(118+(r.top?50:26))*up);g.scale(1.1,1.1);put(g,r.tool);g.restore()}
 if(o.sw)for(const s of o.sw)if(s)swoosh(g,0,34,s[0]*d,s[1]*d,s[2],s[3],r.col);
 if(r.wisp)r.wisps.forEach((q,i)=>{g.save();const c=on?Math.sin(p*PI)*.28:0;g.translate((q[0]+Math.sin(t*1.3+i*2)*10)*(1-c),(q[1]+Math.cos(t*1.7+i*1.5)*14)*(1-c));const k=1+Math.sin(t*8+i)*.07;g.scale(1/k,k);put(g,r.wisp);g.restore()});
 if(r.steam){g.lineCap='round';for(let i=0;i<3;i++){const u=(t*.35+i/3)%1;g.globalAlpha=Math.sin(u*Math.PI)*.75;g.strokeStyle='#fff';g.lineWidth=9;const x=[-104,92,118][i],y=(i==1?-10:34)-u*110;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+Math.sin(t*3+i)*14,y-16,x,y-32);g.stroke()}g.globalAlpha=1}
 g.restore()}
