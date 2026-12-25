// Drawing kit: every picture in the game is an SVG string made here.
let UID=0;const uid=()=>'a'+(++UID);
const hx=c=>(c.length===4&&(c='#'+c[1]+c[1]+c[2]+c[2]+c[3]+c[3]),[1,3,5]).map(i=>parseInt(c.slice(i,i+2),16));
const mix=(a,b,t)=>{const A=hx(a),B=hx(b);return '#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const light=(c,t)=>mix(c,'#ffffff',t),OL='#33182b';
const n4=c=>c.length===4?'#'+[...c.slice(1)].map(x=>x+x).join(''):c;
// Drawn shape: ink that is heavier at the lower right, flat colour, two hard shadows, light edge at the top left, thin rim light.
// LW scales every outline. KIT.fur adds short tapered fur strokes to the big animal shapes.
let LW=.5;const KIT={fur:0},INKG='#2a1524',ROUND='M-600,-600H600V600H-600Z';
const hair=(d,c,s)=>{const n=(d.match(/-?\d+(\.\d+)?/g)||[]).length;let q=7919+n*131+d.length*17;const R=()=>(q=(q*16807)%2147483647)/2147483647;let a='',b='';for(let i=0;i<110;i++){const x=-130+R()*260,y=-120+R()*270,g=Math.atan2(y+80,x*.8)+(R()-.5)*.5,l=6+R()*8,X=x+Math.cos(g)*l,Y=y+Math.sin(g)*l,u=-Math.sin(g)*1.5,v=Math.cos(g)*1.5,t=`M${(x-u).toFixed(1)},${(y-v).toFixed(1)}Q${((x+X)/2+3).toFixed(1)},${((y+Y)/2-1).toFixed(1)} ${X.toFixed(1)},${Y.toFixed(1)}Q${((x+X)/2+1).toFixed(1)},${((y+Y)/2+1).toFixed(1)} ${(x+u).toFixed(1)},${(y+v).toFixed(1)}Z`;if(i%3)a+=t;else b+=t}
 return `<path d="${a}" fill="${mix(c,s,.75)}" opacity=".5"/><path d="${b}" fill="${light(c,.7)}" opacity=".6"/>`};
function S(d,c,s,o={}){c=n4(c);s=n4(s);const i=uid(),w=(o.w??5)*LW,k=o.k??1,ink=o.ol||mix(s,INKG,.78),fur=o.fur??(KIT.fur&&(o.w??5)>=5&&k==1),q=Math.max(.35,Math.min(1.15,k)),sh=mix(c,s,.62),dk=mix(s,'#2b1a4a',.22);
 const cut=(x,y,f,a)=>`<path d="${ROUND+d}" fill-rule="evenodd" transform="translate(${(x*q).toFixed(1)} ${(y*q).toFixed(1)})" fill="${f}" opacity="${a}"/>`;
 return `<defs><clipPath id="${i}"><path d="${d}"/></clipPath></defs>`+(w?`<path d="${d}" fill="${ink}" stroke="${ink}" stroke-width="${w}" stroke-linejoin="round" transform="translate(${(w*.3).toFixed(2)} ${(w*.42).toFixed(2)})"/>`:'')+
 `<g clip-path="url(#${i})"><path d="${d}" fill="${c}"/>${fur?hair(d,c,s):''}${o.in||''}${cut(-8,-10,sh,w?.72:.5)}${cut(-3.4,-4.4,dk,w?.6:.35)}${cut(2.6,3.4,light(c,.7),(o.rim??.85)*.85)}${w?cut(-1.1,-1.4,mix(light(c,.45),'#b8d0ff',.45),.7):''}</g>`+(w?`<path d="${d}" fill="none" stroke="${ink}" stroke-width="${(w*.86).toFixed(2)}" stroke-linejoin="round" stroke-linecap="round"/>`:'')}
// Brush strokes with thin ends: [x1,y1, bend x,y, x2,y2, width]
const ink=(a,c=INKG,x='')=>P(a.map(([x,y,p,q,X,Y,w])=>{const l=Math.hypot(X-x,Y-y)||1,u=-(Y-y)/l*w,v=(X-x)/l*w;return `M${x},${y}Q${(p+u).toFixed(1)},${(q+v).toFixed(1)} ${X},${Y}Q${(p-u).toFixed(1)},${(q-v).toFixed(1)} ${x},${y}Z`}).join(''),c,x);
const P=(d,f,x='')=>`<path d="${d}" fill="${f}" ${x}/>`;
const L=(d,c=OL,w=4,x='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${c===OL?w*.68:w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
const E=(x,y,rx,ry,f,o='')=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" ${o}/>`;
const G=(t,c)=>`<g transform="${t}">${c}</g>`;
const mir=c=>c+G('scale(-1 1)',c);
const el=(x,y,rx,ry)=>`M${x-rx},${y}a${rx},${ry} 0 1,0 ${2*rx},0a${rx},${ry} 0 1,0 ${-2*rx},0Z`;
const glow=(x,y,r,c,op=.8)=>{const i=uid();return `<radialGradient id="${i}"><stop offset="0" stop-color="${c}" stop-opacity="${op}"/><stop offset=".5" stop-color="${c}" stop-opacity="${op*.4}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient><circle cx="${x}" cy="${y}" r="${r}" fill="url(#${i})"/>`};
const fur=(pts,c,w=3)=>pts.map(p=>L(`M${p[0]},${p[1]} q${p[2]},${p[3]} ${p[4]},${p[5]}`,c,w,'opacity=".7"')).join('');
// Eye: a cut iris under a heavy lid, one light, no doll sparkle. o.slit narrow pupil, o.lid half closed, o.angry fighting look, o.lash.
function eye(x,y,s,c1,c2,o={}){const i=uid(),f=x<0?1:-1;c1=n4(c1);c2=n4(c2);const D='M-13,-3 C-11,-13 2,-16 10,-11 C15,-7 14,7 8,12 C1,16 -9,13 -12,6 C-13.5,3 -13.6,0 -13,-3Z',lid=o.angry?-2:o.lid?-2:-12;
 return G(`translate(${x} ${y}) scale(${s*f*.88} ${s*.88})`,`<defs><clipPath id="${i}"><path d="${D}"/></clipPath></defs>`+P(D,'#fffaf0')+`<g clip-path="url(#${i})">`+E(1.5,1,10.4,13.6,mix(c2,INKG,.35))+E(1.5,3,8.8,11,c2)+E(1.5,8,6.6,6,mix(c1,c2,.25))+E(1.5,1,o.slit?2.3:4.4,o.slit?8.6:6,'#1b0a16')+P('M-20,-22 H20 V-7 Q2,-11 -20,-2Z',INKG,'opacity=".34"')+(f>0?E(-2.6,-4.6,3.3,3.7,'#fff'):E(5.6,-4.6,3.3,3.7,'#fff'))+E(5,8,1.7,1.9,'#fff','opacity=".75"')+(o.angry||o.lid?P(o.angry?'M-20,-24 H20 V1 L-20,-11Z':'M-22,-24 H22 V-2 Q0,1 -22,-2Z',n4(o.angry||o.lid)):'')+'</g>'+P(D,'none',`stroke="${INKG}" stroke-width="2"`)+
 (o.angry?ink([[-19,-15,-2,-9,16,1.5,3.4]]):o.lid?ink([[-17,-2,0,1.5,15,-3,3]]):P('M-18,-3 C-15,-15 -1,-21 11,-14 C13.5,-12 15,-9 15.6,-6 C10,-12 -4,-15 -12,-6 C-13.4,-4 -15,-2.6 -18,-3Z',INKG)+(o.lash?ink([[-13,-8,-19,-10,-23,-15,1.8],[-9,-12,-13,-16,-15,-21,1.6]],o.lash===1?INKG:o.lash):''))+(o.angry?'':ink([[-11,-24,-1,-29,11,-23,1.7]],INKG,'opacity=".75"')))}
const shut=(x,y,s,happy)=>L(happy?`M${x-13*s},${y+5*s} Q${x},${y-12*s} ${x+13*s},${y+5*s}`:`M${x-13*s},${y+1} Q${x},${y+11*s} ${x+13*s},${y+1}`,OL,5.2);
const flame=(c,s=1,x=0,y=0)=>G(`translate(${x} ${y}) scale(${s})`,P('M0,-20 C9,-8 9,2 0,9 C-9,2 -9,-8 0,-20Z',c)+P('M-10,-8 C-6,2 -5,6 -2,12 C-12,10 -16,2 -10,-8Z',c)+P('M10,-8 C6,2 5,6 2,12 C12,10 16,2 10,-8Z',c)+E(0,17,2.8,2.8,c));
const wispS=(a,b)=>glow(0,0,50,a,.75)+S('M0,-34 C6,-20 22,-10 18,8 C16,20 6,24 0,24 C-8,24 -18,18 -18,6 C-18,-4 -10,-8 -10,-18 C-4,-16 0,-24 0,-34Z',a,mix(a,'#5a1030',.3),{w:3.5,k:.5})+P('M0,-12 C4,-4 10,0 9,8 C8,15 4,17 0,17 C-5,17 -9,14 -9,8 C-9,2 -2,-2 0,-12Z',b);
const bell=(x,y,s)=>G(`translate(${x} ${y}) scale(${s})`,S(el(0,0,12,12),'#ffd45e','#d98a1c',{w:4,k:.6})+L('M-11,2 H11','#7a4312',3)+E(0,6.5,2.6,2.6,'#5a2d10'));
const star=(x,y,s,c='#fff')=>G(`translate(${x} ${y}) scale(${s})`,P('M0,-12 C2,-3 3,-2 12,0 C3,2 2,3 0,12 C-2,3 -3,2 -12,0 C-3,-2 -2,-3 0,-12Z',c));
const leaf=(x,y,r,s,c='#7ccf4c',d='#3a8a3a')=>G(`translate(${x} ${y}) rotate(${r}) scale(${s})`,S('M0,0 C-18,-8 -20,-30 0,-42 C20,-30 18,-8 0,0Z',c,d,{w:4/s,k:.6})+L('M0,-2 V-28',d,3));
const yuzu=(x,y,s)=>G(`translate(${x} ${y}) scale(${s})`,S(el(0,0,22,20),'#ffb92e','#e4761a',{w:4.5,k:.8})+E(-8,-8,5.5,4,'#fff6cf')+[[6,4],[-4,9],[11,-3],[2,-6],[-11,3]].map(p=>E(p[0],p[1],1.2,1.2,'#d9731a')).join('')+leaf(2,-16,40,.6));
const NOSE=(y,c=OL)=>P(`M-7,${y} Q0,${y-4} 7,${y} Q5,${y+8} 0,${y+8} Q-5,${y+8} -7,${y}Z`,c)+E(-2,y+1.5,2.6,1.4,'#fff','opacity=".7"');
const MOUTH=y=>L(`M0,${y} v4 M-11,${y+3} Q-6,${y+11} 0,${y+4} Q6,${y+11} 11,${y+3}`,OL,3.6);
const MOPEN=y=>P(`M-11,${y+2} Q0,${y+6} 11,${y+2} Q10,${y+20} 0,${y+20} Q-10,${y+20} -11,${y+2}Z`,'#7d1f35',`stroke="${OL}" stroke-width="3.6" stroke-linejoin="round"`)+P(`M-6,${y+15} Q0,${y+8} 6,${y+15} Q0,${y+21} -6,${y+15}Z`,'#ff7f92')+P(`M-9,${y+4} l3,6 l3,-5Z M9,${y+4} l-3,6 l-3,-5Z`,'#fff');
const blush=(x,y,c)=>'';
const AO=(y,rx=44,ry=16,c='#4a2140')=>E(0,y,rx,ry,c,'opacity=".28"');
