// Loads the rules of the game in Node, without a screen, and plays with a simple robot player.
const fs=require('fs'),vm=require('vm'),path=require('path'),J=path.join(__dirname,'../app/js/');
const src=['art','env','roster','roster2','logic','logic2','stages'].map(f=>fs.readFileSync(J+f+'.js','utf8')).join('\n');
const box={console,Math,JSON,document:{createElement:()=>({getContext:()=>({})})}};vm.createContext(box);
vm.runInContext(src+'\n;this.X={Game,KIND,MM,TYPE,WORMB,SKILL,ROSTER,ROSTER_T,DMG,stage,plan,modePlan,chapOf,WORLDS,FIRST,STAGE_N,EXP_L,EXP_S,POWER,TUNE,cell,T,COLS}',box);
const X=box.X;
const rng=s=>()=>(s=Math.imul(s^s>>>15,2246822519)+0x9E3779B9|0,((s^s>>>13)>>>0)/4294967296);
// one move of the robot: tap a capsule, wake, dodge lightning, merge, move forward
function bot(g,R,o){if(g.choice){g.choose(R()<(o.mut??.35)?1+(R()*(X.ROSTER.find(r=>r.id==g.choice.a.k).m.length)|0):0);return}
 for(const u of g.units)if(u.st?.k=='sleep'){g.wake(u);return}
 if(g.mark){const u=g.at(g.mark.c,g.mark.r);if(u&&!u.st){const q=g.near(u.x+190,u.y);if(q){g.drop(u,...q);return}}}
 const U=g.units.filter(u=>!u.st&&!u.tmp).sort((a,b)=>b.f-a.f);for(let i=0;i<U.length;i++)for(let j=i+1;j<U.length;j++)if(U[i].k==U[j].k&&U[i].f==U[j].f&&(U[i].f<4||!o.old)){g.drop(U[j],U[i].c,U[i].r);return}
 const c=g.caps[0];if(c&&R()<.5){g.tapCap(c.x,c.y);return}
 if(U.length){const u=U[R()*Math.min(U.length,6)|0],P=g.path,d=P.len*(.22+R()*.4),p=P.at(d);let b=null,bs=-1;for(let k=0;k<14;k++){const c=R()*5|0,r=R()*g.st.rows|0;if(!g.free(c,r))continue;const q=X.cell(c,r,g.st.top);let s=0;for(let i=0;i<P.pts.length;i+=12)if(i*6<P.len*.75&&Math.hypot(P.pts[i][0]-q[0],P.pts[i][1]-q[1])<u.R)s++;s*=q[1]<p[1]+900?1:.7;if(s>bs){bs=s;b=[c,r]}}
  if(b){let s=0;for(let i=0;i<P.pts.length;i+=12)if(i*6<P.len*.75&&Math.hypot(P.pts[i][0]-u.x,P.pts[i][1]-u.y)<u.R)s++;if(bs>s*1.25)g.drop(u,...b)}}}
function play({n=0,mode,team,lv,s,seed=1,every=.8,mul=1,maxT=700,mut,plan,check,old}){const R=rng(seed*7+3);for(let i=0;i<5;i++)R();const st=X.stage(n,mode),own={};(team||[]).forEach(k=>own[k]={l:lv??Math.round(X.EXP_L(n)),s:s??Math.floor(X.EXP_S(n))});const P=plan||X.plan(n,{mul});const g=new X.Game(st,{team,own,plan:P,rand:R,fx:st.fx});let w=0;const dt=1/20;while(!g.over&&g.t<maxT){g.step(dt);if(check)check(g);g.ev.length=0;w-=dt;if(w<=0||g.choice){w=every*(.7+R()*.6);bot(g,R,{mut,old})}}return g}
const IDS=X.ROSTER.map(r=>r.id);
const teamOf=seed=>{const R=rng(seed*91+7);for(let i=0;i<6;i++)R();return [...IDS].map(k=>[R(),k]).sort((a,b)=>a[0]-b[0]).slice(0,5).map(q=>q[1])};
module.exports={X,play,bot,rng,IDS,teamOf};
