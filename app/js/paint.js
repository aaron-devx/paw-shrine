// The painted guardians. One picture for each figure; it is bent softly for the head, the tail and the attack, and a lid closes over the eyes.
// FIG (figs.js): [x, y, w, h] place in the picture of the family, s units for each dot, ax middle of the body, n [x, y] neck, t [x, y, side] tail or 0,
// a the same for the attack picture (in the picture of the family with an a at the end), f side it looks to (-1 left, 1 right), sw half width of the shadow, l [x, y, w, h, X, Y] closed eyes and where they lie on the figure, fl 1 it floats
const SHEETS=new Map();
function sheetOf(k){let p=SHEETS.get(k);if(p)SHEETS.delete(k);else p=new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>{SHEETS.delete(k);no(Error('picture '+k))};i.src='figs/'+k+'.webp'});SHEETS.set(k,p);if(SHEETS.size>8)SHEETS.delete(SHEETS.keys().next().value);return p}
const IDLE=12,POSE=13,LOOP=4.2,PADU=18,FEET=100,smo=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)};
function cutPic(im,r,w,h,x,y,sw,sh){const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d',{willReadFrequently:true});g.imageSmoothingQuality='high';g.drawImage(im,r[0],r[1],r[2],r[3],x,y,sw,sh);return c}
// one picture, ready to bend: S its dots, hd and tl how strongly each dot follows the head and the tail
function partOf(im,F,res){const z=F.s*res,P=Math.ceil(PADU*res),W=Math.ceil(F.r[2]*z)+2*P,H=Math.ceil(F.r[3]*z)+2*P,D=cutPic(im,F.r,W,H,P,P,F.r[2]*z,F.r[3]*z).getContext('2d').getImageData(0,0,W,H).data,S=new Float32Array(W*H*4);for(let i=0;i<D.length;i+=4){const a=D[i+3]/255;S[i]=D[i]*a;S[i+1]=D[i+1]*a;S[i+2]=D[i+2]*a;S[i+3]=D[i+3]}
 const nx=F.n[0]*z+P,ny=F.n[1]*z+P,k=H/400,A=new Float32Array(W*H),B=new Float32Array(W*H),t=F.t;
 for(let y=0;y<H;y++){const q=1-smo(ny-18*k,ny+20*k,y);for(let x=0;x<W;x++){let e=0;if(t){const tx=t[0]*z+P,ty=t[1]*z+P,u=(x-tx)*t[2];if(u>0)e=smo(0,70*k,u)*Math.exp(-(((y-ty)/(190*k))**4))}B[y*W+x]=e*(1-q*.75);A[y*W+x]=q*(1-e*.75)}}
 return {F,W,H,P,z,res,S,hd:A,tl:B,nx,ny,idle:[],pose:[],atk:[]}}
async function paintRig(id,res){const b=id.slice(0,-1),n=+id.slice(-1),F=FIG[id],[im,ia]=await Promise.all([sheetOf(b),F.a&&sheetOf(b+'a').catch(()=>0)]);
 const o={...partOf(im,F,res),id,pt:1,sc:1,feet:FEET,hy:0,hs:1,m:moveOf(b,n),col:ECOL[KIND[b].el],float:F.fl,behind:F.k?{}:0,tails:[]};if(ia)o.a=partOf(ia,F.a,res);
 if(F.l){const l=F.l,w=Math.max(1,Math.ceil(l[2]*o.z)),h=Math.max(1,Math.ceil(l[3]*o.z));o.lid=cutPic(im,l,w,h,0,0,w,h)}
 if(F.k)o.tail9=cutPic(im,F.k,Math.ceil(108*res),Math.ceil(218*res),0,0,108*res,218*res);
 const tk=TOOL[id]?id:TOOL[b]?b:0;if(tk&&!(n==5&&(b=='otter'||b=='capy')))o.tool=await shared(tk+'@'+res,TOOL[tk],res);return o}
// one bent picture. a turn of the head, b swing of the tail, w phase of the wave in the tail, l lean to the front
function bend(o,a,b,w,l){const {W,H,P,S,hd,tl,nx,ny,F}=o,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d'),R=g.createImageData(W,H),D=R.data,t=F.t,tx=t?t[0]*o.z+P:0,ty=t?t[1]*o.z+P:0,ft=H-P,Hh=H-2*P,wk=9/Hh;
 for(let y=0,i=0;y<H;y++){const up=Math.max(0,(ft-y)/Hh),L=l*up*(.35+.65*up)*Hh*.13*F.f,dr=Math.abs(l)*up*Hh*(l>0?.05:.03);for(let x=0;x<W;x++,i++){const h=hd[i],q=tl[i];let X=x-L,Y=y-dr;if(h){X+=(y-ny)*a*h;Y-=(x-nx)*a*h}if(q){const u=(x-tx)*t[2],v=b*Math.sin(w-u*wk)*q;X+=(y-ty-30)*v*.6;Y-=(x-tx)*v}
   if(X<0||Y<0||X>=W-1||Y>=H-1)continue;const x0=X|0,y0=Y|0,fx=X-x0,fy=Y-y0,j=(y0*W+x0)*4,m=j+W*4,p=(1-fx)*(1-fy),r=fx*(1-fy),s=(1-fx)*fy,e=fx*fy,al=S[j+3]*p+S[j+7]*r+S[m+3]*s+S[m+7]*e;if(al<1)continue;const f=255/al,d=i*4;D[d]=(S[j]*p+S[j+4]*r+S[m]*s+S[m+4]*e)*f;D[d+1]=(S[j+1]*p+S[j+5]*r+S[m+1]*s+S[m+5]*e)*f;D[d+2]=(S[j+2]*p+S[j+6]*r+S[m+2]*s+S[m+6]*e)*f;D[d+3]=al}}
 g.putImageData(R,0,0);return c}
const HEADR=.05,TAILR=.17,headAt=i=>HEADR*Math.sin(i/IDLE*2*Math.PI),poseAt=i=>i/(POSE-1)*2-1;
// pictures are bent when they are first needed, only a few in each moment
let BT=0,BN=0;const may=()=>{const t=performance.now();if(t-BT>14){BT=t;BN=0}return BN++<2};
function bent(r,k,i){const L=r[k];if(L[i])return L[i];if(L.some(Boolean)&&!may())return null;if(!r.S)return null;const w=i/IDLE*4*Math.PI;if(k=='atk')return L[i]=bend(r,(i-1.5)*.035*r.F.f,TAILR*1.3,i/4*2*Math.PI,(i-1.5)*.2);return L[i]=k=='idle'?bend(r,headAt(i),TAILR,w,0):(v=>bend(r,.13*v*r.F.f,-TAILR*2.1*v,Math.PI/2,v))(poseAt(i))}
// the nine tails of the mythical fox: each one waves by itself, in an attack they spread
const NINE=[[0,1.12],[-22,1.1],[22,1.1],[-44,1.05],[44,1.05],[-65,.97],[65,.97],[-86,.86],[86,.86]];
function nineTails(g,r,t,p,feet){const q=Math.sin(p*PI);for(let i=0;i<9;i++){const [a,l]=NINE[i],s=l*(1+q*.07),w=Math.sin(t*1.7+i*1.9)*4.5+Math.sin(t*.9+i)*2+Math.sign(a)*q*5+(p?Math.sin(p*12+i)*5*q:0);g.save();g.translate(0,feet-34);g.rotate((a+w)*PI/180);g.scale(a<0?-s:s,s*(1+Math.sin(t*2.1+i*1.3)*.02));g.drawImage(r.tail9,-54,-218,108,218);g.restore()}}
const near=(r,k,i,n)=>{const c=bent(r,k,i);if(c)return [c,i];for(let d=1;d<n;d++){for(const j of [i-d,i+d]){const q=k=='idle'?(j+n)%n:j;if(r[k][q])return [r[k][q],q]}}return null};
function drawPaint(g,r,st){const F=r.F,t=st.t+(st.seed||0)*7.3,p=st.atk||0,on=p>0,q=st.eng||0,f=F.f,d=st.dir||1,o=on&&r.m?{...REST,...r.m.f(p,f)}:REST,big=q>.02?.75:1;
 // it turns to the side of the enemy
 const face=st.face!=null?st.face*f:on||q>.3?d*f:1,flip=Math.abs(face)<.2?(face<0?-.2:.2):face;
 const br=on?0:Math.sin(t*2.6),fl=r.float?Math.sin(t*1.9)*9-10:0,feet=FEET,res=r.res,W=r.W/r.res,H=r.H/r.res,P=r.P/r.res,x0=-F.ax*F.s-P,y0=feet-F.r[3]*F.s-P;
 let v=on?Math.max(-1,Math.min(1,(o.h[0]*f/11+o.r*f*1.3+o.h[2]*f*1.4)*(o.rc?0:1))):0;const hit=r.a&&on&&!o.rc&&!o.turn&&(v>.3||o.y<-14);
 g.save();if(st.shadow!==0){g.fillStyle='rgba(40,20,50,.26)';g.beginPath();g.ellipse(5+o.x*.7*d*f,feet-3,Math.max(20,F.sw*(1+Math.min(0,o.y)*.004)),13,0,0,7);g.fill()}
 if(o.ring>0){g.save();g.globalCompositeOperation='lighter';g.globalAlpha=o.ring*.8;g.strokeStyle=r.col;g.lineWidth=12*o.ring;g.beginPath();g.ellipse(0,feet,170*(1.15-o.ring*.45),50*(1.15-o.ring*.45),0,0,7);g.stroke();g.restore()}
 g.scale(flip,1);g.translate(o.x*big,o.y*big+fl);const mid=feet-H*.4;
 if(o.rc){g.translate(0,mid);g.rotate(o.r);g.translate(0,-mid)}else{g.translate(0,feet);g.rotate(o.r*.62*big);g.translate(0,-feet)}
 let cs=1;if(o.turn){cs=Math.cos(o.turn);if(Math.abs(cs)<.22)cs=cs<0?-.22:.22}g.translate(0,feet);g.scale((1-br*.012)*(1+(o.sx-1)*.8)*cs,(1+br*.02)*(1+(o.sy-1)*.8));g.translate(0,-feet);
 // the bent picture: two neighbours are mixed, so that the movement is smooth
 let a,lean=0;const fight=on&&!o.rc&&Math.abs(v)>.02;
 const u=fight?Math.round((v+1)/2*(POSE-1)):((t/LOOP%1)+1)%1*IDLE,n=fight?POSE:IDLE,k=fight?'pose':'idle',i0=Math.min(n-1,u|0),i1=fight?Math.min(n-1,i0+1):(i0+1)%n,w=u-i0,A=near(r,k,i0,n);
 if(o.sw)for(const s of o.sw)if(s)swoosh(g,f*26,20,s[0]*f,s[1]*f,s[2]+44,s[3],r.col);
 if(r.tail9)nineTails(g,r,t,on?p:0,feet);
 if(hit){const q=r.a,G=q.F,c=near(q,'atk',Math.min(3,p*7%4|0),4);if(c)g.drawImage(c[0],-G.ax*G.s-q.P/res,feet-G.r[3]*G.s-q.P/res-4,q.W/res,q.H/res)}
 else if(A){g.drawImage(A[0],x0,y0,W,H);if(w>.04&&i1!=i0){const B=bent(r,k,i1);if(B){const ga=g.globalAlpha;g.globalAlpha=ga*w;g.drawImage(B,x0,y0,W,H);g.globalAlpha=ga}}}
 if(fight){a=.13*v*f;lean=v}else a=headAt(u);
 const b=t%3.7,bl=b<.14||(b>.3&&b<.42&&((t/3.7|0)%3==0));
 if(r.lid&&!hit&&(st.sleep||(bl&&!on))){const l=F.l,nx=x0+r.nx/r.res,ny=y0+r.ny/r.res,Hh=H-2*P,Y=(feet-(y0+P+l[5]*F.s+l[3]*F.s/2))/Hh;g.save();g.translate(lean*Y*(.35+.65*Y)*Hh*.13*f,Math.abs(lean)*Y*Hh*(lean>0?.05:.03));g.translate(nx,ny);g.rotate(a);g.translate(-nx,-ny);g.drawImage(r.lid,x0+P+l[4]*F.s,y0+P+l[5]*F.s,l[2]*F.s,l[3]*F.s);g.restore()}
 // the weapon flies beside the body and follows the swing
 if(0&&r.tool&&(on||q>.05)&&o.it&&p<o.it[1]){const s=o.it[0],A2=o.a||[0,0];for(const m of s==2?[1,-1]:s==0?[0]:[f]){g.save();if(!m){const up=eo(sg(p,0,.26));g.translate(0,58-(150+40)*up);g.scale(1.1,1.1)}else{g.scale(m,1);g.translate(62,34);g.rotate(-A2[m>0?1:0]);g.translate(0,58);g.rotate(Math.PI)}put(g,r.tool);g.restore()}}
 g.restore()}
{const old=rig,oldDraw=drawRig;
 rig=function(id,res=LOW){if(typeof FIG=='undefined'||!FIG[id])return old(id,res);const k=id+'@'+res;let e=RC[k];if(e){e.used=++USE;return e.p}e=RC[k]={used:++USE};e.p=paintRig(id,res).then(o=>{e.v=o;trim();return o});e.p.catch(()=>{delete RC[k]});return e.p};
 drawRig=function(g,r,st){r.pt?drawPaint(g,r,st):oldDraw(g,r,st)}}
