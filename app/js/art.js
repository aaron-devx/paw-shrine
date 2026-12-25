// Drawing kit: every picture in the game is an SVG string made here.
let UID=0;const uid=()=>'a'+(++UID);
const hx=c=>(c.length===4&&(c='#'+c[1]+c[1]+c[2]+c[2]+c[3]+c[3]),[1,3,5]).map(i=>parseInt(c.slice(i,i+2),16));
const mix=(a,b,t)=>{const A=hx(a),B=hx(b);return '#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const light=(c,t)=>mix(c,'#ffffff',t),OL='#33182b';
const n4=c=>c.length===4?'#'+[...c.slice(1)].map(x=>x+x).join(''):c;
// Volume shape: outline tinted by the colour, three tones, soft light from the top left, rim light, bounce light.
// Fine lines: LW scales every outline. KIT.fur adds hair strokes to the big animal shapes.
let LW=.5;const KIT={fur:0};
const hair=(d,c,s,seed)=>{const n=d.match(/-?\d+(\.\d+)?/g)||[];let q=seed*7919+n.length*131+7;const R=()=>(q=(q*16807)%2147483647)/2147483647;let a='',b='',e='';for(let i=0;i<250;i++){const x=-215+R()*430,y=-205+R()*400,g=Math.atan2(y+70,x*1.1)+(R()-.5)*.7,l=7+R()*10,t=`M${x.toFixed(1)},${y.toFixed(1)}q${(Math.cos(g)*l*.5+2).toFixed(1)},${(Math.sin(g)*l*.5-2).toFixed(1)} ${(Math.cos(g)*l).toFixed(1)},${(Math.sin(g)*l).toFixed(1)}`;if(i%3==0)a+=t;else if(i%3==1)b+=t;else e+=t}
 return `<path d="${a}" stroke="${light(c,.8)}" stroke-width="1.7" fill="none" stroke-linecap="round" opacity=".5"/><path d="${b}" stroke="${mix(c,s,.75)}" stroke-width="1.5" fill="none" stroke-linecap="round" opacity=".34"/><path d="${e}" stroke="${mix(c,s,.4)}" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".3"/>`};
function S(d,c,s,o={}){c=n4(c);s=n4(s);const i=uid(),g=uid(),h=uid(),v=uid(),w=(o.w??5)*LW,k=o.k??1,ol=o.ol||mix(s,OL,.66),fur=o.fur??(KIT.fur&&(o.w??5)>=5&&k==1);
 const st=(t,x,y)=>`<path d="${d}" fill="${mix(c,s,t)}" transform="translate(${-x*k} ${-y*k})"/>`;
 return `<defs><clipPath id="${i}"><path d="${d}"/></clipPath><radialGradient id="${g}" cx=".34" cy=".2" r=".95"><stop offset="0" stop-color="${light(c,.5)}"/><stop offset=".38" stop-color="${light(c,.06)}"/><stop offset=".72" stop-color="${mix(c,s,.16)}"/><stop offset="1" stop-color="${mix(c,s,.55)}"/></radialGradient><linearGradient id="${h}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${s}"/><stop offset="1" stop-color="${mix(s,'#3a1f6a',.3)}"/></linearGradient><linearGradient id="${v}" x1=".3" y1="0" x2=".6" y2="1"><stop offset=".45" stop-color="${mix(s,'#5a3a9a',.35)}" stop-opacity="0"/><stop offset="1" stop-color="${mix(s,'#5a3a9a',.35)}" stop-opacity=".5"/></linearGradient></defs>
<path d="${d}" fill="url(#${h})"/><g clip-path="url(#${i})">${st(.82,1.6,2)}${st(.66,3,3.8)}${st(.5,4.6,5.8)}${st(.36,6.2,7.8)}<path d="${d}" fill="url(#${g})" transform="translate(${-8*k} ${-10*k})"/>${fur?hair(d,c,s,1):''}${o.in||''}<path d="${d}" fill="url(#${v})"/>
<path d="${d}" fill="none" stroke="${light(c,.85)}" stroke-width="${3*k}" opacity="${(o.rim??.85)*.8}" transform="translate(${2.2*k} ${2.8*k})"/><path d="${d}" fill="none" stroke="${light(mix(c,'#ffb08a',.4),.35)}" stroke-width="${2.6*k}" opacity=".55" transform="translate(${-2.4*k} ${-2.6*k})"/></g>${w?`<path d="${d}" fill="none" stroke="${ol}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`:''}`}
const P=(d,f,x='')=>`<path d="${d}" fill="${f}" ${x}/>`;
const L=(d,c=OL,w=4,x='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${c===OL?w*.68:w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
const E=(x,y,rx,ry,f,o='')=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" ${o}/>`;
const G=(t,c)=>`<g transform="${t}">${c}</g>`;
const mir=c=>c+G('scale(-1 1)',c);
const el=(x,y,rx,ry)=>`M${x-rx},${y}a${rx},${ry} 0 1,0 ${2*rx},0a${rx},${ry} 0 1,0 ${-2*rx},0Z`;
const glow=(x,y,r,c,op=.8)=>{const i=uid();return `<radialGradient id="${i}"><stop offset="0" stop-color="${c}" stop-opacity="${op}"/><stop offset=".5" stop-color="${c}" stop-opacity="${op*.4}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient><circle cx="${x}" cy="${y}" r="${r}" fill="url(#${i})"/>`};
const fur=(pts,c,w=3)=>pts.map(p=>L(`M${p[0]},${p[1]} q${p[2]},${p[3]} ${p[4]},${p[5]}`,c,w,'opacity=".7"')).join('');
function eye(x,y,s,c1,c2,o={}){const i=uid(),j=uid(),f=x<0?1:-1;c1=n4(c1);c2=n4(c2);
 return G(`translate(${x} ${y}) scale(${s*f} ${s})`,`<defs><linearGradient id="${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${mix(c2,OL,.55)}"/><stop offset=".55" stop-color="${c2}"/><stop offset="1" stop-color="${light(c1,.25)}"/></linearGradient><clipPath id="${j}"><ellipse cx=".5" cy="1.5" rx="11.5" ry="13.5"/></clipPath></defs>`+
 E(0,0,13.5,16,'#2a1020')+E(.5,1.5,11.5,13.5,`url(#${i})`)+`<g clip-path="url(#${j})">`+E(0,12,10,6,light(c1,.5),'opacity=".75"')+L('M-9,6 L-4,3 M9,6 L4,3 M0,14 V8 M-6,11 L-3,6 M6,11 L3,6 M-10,0 L-6,0 M10,0 L6,0',light(c1,.6),1.3,'opacity=".7"')+L('M-10,-2 A10.5,12.5 0 0 0 10,-2',light(c1,.35),1.6,'opacity=".5"')+P('M-16,-18 H16 V-7 Q0,-13 -16,-5Z',OL,'opacity=".45"')+'</g>'+E(0,1,4.8,6.6,'#1f0b18')+
 E(-4.5*f,-6,4.8,5.6,'#fff')+E(4.5*f,6,2.6,3,'#fff','opacity=".95"')+E(-6*f,4,1.4,1.6,'#fff','opacity=".8"')+
 (o.lid?`<g clip-path="url(#${j})">`+P('M-20,-22 H20 V-1 Q0,3 -20,-1Z',o.lid)+'</g>'+L('M-13,-6 C-10,-15 8,-15 12,-6',mix(o.lid,OL,.5),3)+L('M-16,-1 Q0,4 15,-1',OL,4.6):(o.angry?'':L('M-17,-3 C-15,-15 -5,-20 4,-18 C9,-16.5 12,-13 13.5,-8.5',OL,5.4))+(o.lash&&!o.angry?L('M-15,-6 L-24,-11 M-13,-11 L-20,-18',o.lash===1?OL:o.lash,4):''))+
 (o.angry?`<g clip-path="url(#${j})">`+P('M-20,-24 L20,-24 L18,-4 L-18,-13Z',o.angry)+'</g>'+L('M-19,-13 L18,-3',OL,6):''))}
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
const blush=(x,y,c='#ff7f88')=>mir(E(-x,y,11,6.5,c,'opacity=".5"')+L(`M${-x-5},${y+2} l3,-5 M${-x+2},${y+2} l3,-5`,c,2,'opacity=".9"'));
const AO=(y,rx=44,ry=16,c='#4a2140')=>E(0,y,rx,ry,c,'opacity=".28"');
