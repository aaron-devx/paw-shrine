// The answer is a factor for TUNE[stage].
// Finds how strong the enemies of each stage can be: the robot player with a normal team must still win 5 of 6 games with 12 hearts or more on average.
const {play,teamOf}=require('./core.js');const [a,b,k]=process.argv.slice(2).map(Number);
const ok=(n,mul)=>{let bad=0,h=0;for(let s=0;s<6;s++){const g=play({n,seed:s+1,team:teamOf(n*7+s),every:.9,mul,maxT:480});if(g.over!='win'){if(++bad>1)return false}else h+=g.hearts}return h/(6-bad)>=12};
for(let n=a;n<b;n+=k){let lo=.5,hi=3;if(!ok(n,lo)){console.log(n,lo);continue}for(let i=0;i<5;i++){const m=Math.sqrt(lo*hi);if(ok(n,m))lo=m;else hi=m}console.log(n,lo.toFixed(3))}
