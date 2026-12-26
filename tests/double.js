// Merging finished guardians: only the same form joins, it keeps its form, and the damage adds up. Also in auto merge and after a pause.
const {X,play,IDS}=require('./core.js');let n=0,bad=0;const ok=(t,c)=>{n++;if(!c){bad++;console.log('FAILED',t)}},near=(a,b)=>Math.abs(a-b)<1e-6;
const st=X.stage(4),mk=()=>new X.Game(st,{team:['fox','duck'],own:{},plan:{waves:[{t:9e9,mobs:[]}],caps:0,mul:1,capStop:.42},empty:1});
const add=(g,k,f)=>{const u=g.spawnUnit(k,f,g.path.at(600));u.adj=[];return u},plain=(g,u)=>{const m=u.m;u.m=1;const d=g.dmg(u);u.m=m;return d};
for(const k of IDS)for(let f=4;f<=4+X.ROSTER.find(r=>r.id==k).m.length;f++){const g=mk(),a=add(g,k,f),b=add(g,k,f),c=add(g,k,f),d=plain(g,a);
 ok(k+f+' is shown as a partner',g.mates(a).length==2);ok(k+f+' merges',g.drop(a,b.c,b.r)=='merge');let u=g.units.find(q=>q.pw);ok(k+f+' keeps its form',u.f==f&&g.units.length==2);ok(k+f+' hits twice as hard',near(plain(g,u),2*d));u.m=1;const one=g.show({...u,pw:1});ok(k+f+' shows double the number',g.show(u)==2*one&&g.show({...u,pw:4})==4*one);
 g.drop(c,u.c,u.r);u=g.units[0];ok(k+f+' three together',g.units.length==1&&near(plain(g,u),3*d));const h=mk();h.restore(JSON.parse(JSON.stringify(g.snap2())));ok(k+f+' keeps it after a pause',h.units[0].pw==3)}
for(const [a,b] of [[1,2],[2,3],[3,4],[4,5],[4,6],[5,6]]){const g=mk(),u=add(g,'fox',a),v=add(g,'fox',b);ok(`form ${a} on ${b}`,g.drop(u,v.c,v.r)!='merge'&&g.units.length==2&&!g.mates(u).length);ok(`auto merge ${a} and ${b}`,!g.autoMerge())}
{const g=mk(),u=add(g,'fox',4),v=add(g,'duck',4);ok('two animals',g.drop(u,v.c,v.r)!='merge')}
{const g=mk();for(let i=0;i<4;i++)add(g,'fox',5);let k=0;while(g.autoMerge())k++;ok('auto merge joins four mutations',k==3&&g.units.length==1&&g.units[0].pw==4&&g.units[0].f==5)}
{const g=mk();add(g,'fox',3);add(g,'fox',3);ok('auto merge leaves the choice to the player',!g.autoMerge()&&!g.choice)}
{const g=mk(),a=add(g,'fox',3),b=add(g,'fox',3);g.drop(a,b.c,b.r);const u=g.choose(0);ok('a new form 4 has its normal strength',u.f==4&&!u.pw)}
console.log(bad?bad+' failed':'ok',n,'checks');process.exit(bad?1:0);
