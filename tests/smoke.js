const {X,play,IDS,teamOf}=require('./core.js');let t0=Date.now();
for(const n of [0,1,4,9,20,60,149]){const r=[1,2,3].map(s=>{const g=play({n,seed:s,team:teamOf(s)});return `${g.over}/${g.hearts}/${g.t|0}s f${g.best} m${g.merges} e${g.eaten} u${g.units.length}`});console.log(n,X.stage(n).rows,X.stage(n).path.len,r.join(' | '))}
console.log(Date.now()-t0,'ms')
