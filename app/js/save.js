// The player's progress. One versioned record; a new version of the game changes the old record step by step and never throws it away.
const SAVE_V=1,SKEY='pawshrine.save',BKEY='pawshrine.before';
const today=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const NEWS=()=>({v:SAVE_V,id:Math.random().toString(36).slice(2,8),coins:300,gems:1000,own:{},team:[],stars:{},open:0,pull:{n:0,l:0,m:0,first:0},opt:{snd:1,mus:1,voc:1,amb:1,shake:1,speed:1,q:0,auto:0},codes:[],seen:{},met:{},tip:{},run:null,best:{endless:0,rush:0,daily:0},rushPaid:0,endPaid:0,st:{wins:0,merges:0,muts:0,boss:0,kills:0,pulls:0,stars:0},day:{d:'',gift:0,wins:0,merges:0,pulls:0,got:[],daily:0},got:[],made:today()});
// MIGRATE[n] turns a record of version n into version n+1. Version 1.1 or 1.2 of the game adds a line here.
const MIGRATE={};
// Fills in everything that an older record does not have yet, and keeps everything that it has.
const fill=(a,b)=>{for(const k in b)if(a[k]===undefined)a[k]=b[k];else if(b[k]&&typeof b[k]=='object'&&!Array.isArray(b[k])&&a[k]&&typeof a[k]=='object')fill(a[k],b[k]);return a};
// MET: the enemies that the player has seen. A record from before 1.2 gets those of every stage it has won.
function upgrade(o,to=SAVE_V){if(!o||typeof o!='object'||!o.own||!(o.v>0))return null;while(o.v<to&&MIGRATE[o.v]){o=MIGRATE[o.v](o);}o.v=Math.max(o.v,to);const old=!o.met;o=fill(o,NEWS());if(old)try{const m=o.met;for(const n in o.stars)for(const w of plan(+n).waves){if(w.segs)m[w.type||'worm']=1;for(const q of w.mobs||[])m[q[0]]=1}WORLDS.slice(0,o.best.rush).forEach(w=>m[w.boss]=1)}catch{}
 for(const k of Object.keys(o.own)){const q=o.own[k];if(!RBY[k])continue;q.l=Math.max(1,q.l|0);q.s=Math.max(0,Math.min(5,q.s|0));q.d=Math.max(0,q.d|0)}o.team=o.team.filter(k=>o.own[k]&&RBY[k]).slice(0,5);for(const k of ['coins','gems'])o[k]=Math.max(0,Math.floor(+o[k]||0));return o}
const store={get(k){try{return localStorage.getItem(k)}catch{return null}},set(k,v){try{localStorage.setItem(k,v);return true}catch{return false}}};
const parse=t=>{try{return upgrade(JSON.parse(t))}catch{return null}};
let SV=null,SAVE_OK=true;
function loadSave(){const t=store.get(SKEY);let o=t&&parse(t);if(t&&o){let v=0;try{v=JSON.parse(t).v}catch{}if(v!=SAVE_V)store.set(BKEY,t)}if(!o)o=parse(store.get(BKEY)||'null');SV=o||NEWS();try{navigator.storage?.persist?.().catch(()=>{})}catch{}return !!o}
let lastBk=0;function save(){if(!SV)return;const t=JSON.stringify(SV);SAVE_OK=store.set(SKEY,t);if(Date.now()-lastBk>600000){lastBk=Date.now();store.set(BKEY,t)}}
// ---- backup code: the record as text, with a check number at the end
const sum=t=>{let h=5381;for(let i=0;i<t.length;i++)h=(h*33^t.charCodeAt(i))>>>0;return h.toString(36)};
const codeOf=()=>{const {run,...o}=SV,t=btoa(unescape(encodeURIComponent(JSON.stringify(o))));return 'PAW1.'+t+'.'+sum(t)};
function fromCode(c){const m=/PAW1\.([A-Za-z0-9+/=]+)\.([a-z0-9]+)/.exec(String(c).replace(/\s+/g,''));if(!m||sum(m[1])!=m[2])return null;try{return upgrade(JSON.parse(decodeURIComponent(escape(atob(m[1])))))}catch{return null}}
// ---- gift codes: only their check numbers are here. Upper and lower case do not matter, each code works one time for each player.
const GIFTS={'y892a5':{coins:100000,gems:100000}};
function redeem(t){const h=sum('paw/'+String(t).trim().toLowerCase()),g=GIFTS[h];if(!g)return 'no';if(SV.codes.includes(h))return 'used';SV.codes.push(h);SV.coins+=g.coins||0;SV.gems+=g.gems||0;save();return g}
// ---- levels, stars, summons
const MAXL=60,lvCost=l=>Math.round((40+2.6*Math.pow(l,1.6))/5)*5,needD=k=>ROSTER_T[k]=='Mythic'?1:3,PRICE=100,PRICE10=900,ODDS={Mythic:.015,Legendary:.065,Epic:.22,Rare:.70},REFUND={Rare:150,Epic:300,Legendary:800,Mythic:2000};
const starMul=s=>(s>=1?1.2:1)*(1+.09*s),strength=k=>{const o=SV.own[k]||{l:1,s:0};return (1+.05*(o.l-1))*starMul(o.s)};
const teamPower=()=>SV.team.length?SV.team.reduce((a,k)=>a+strength(k),0)/SV.team.length:1;
function give(k){const o=SV.own[k];if(!o){SV.own[k]={l:1,s:0,d:0};if(SV.team.length<5)SV.team.push(k);return {k,fresh:1}}const left=(5-o.s)*needD(k)-o.d;if(left<=0){SV.coins+=REFUND[ROSTER_T[k]];return {k,coins:REFUND[ROSTER_T[k]]}}o.d++;return {k,dup:1}}
function rollTier(){const p=SV.pull;p.n++;p.l++;p.m++;const r=Math.random();let t=p.m>=60||r<ODDS.Mythic?'Mythic':p.l>=20||r<ODDS.Mythic+ODDS.Legendary?'Legendary':r<ODDS.Mythic+ODDS.Legendary+ODDS.Epic?'Epic':'Rare';if(t=='Mythic')p.m=0;if(t=='Mythic'||t=='Legendary')p.l=0;return t}
// 15% of the capsules look for a guardian of the team that can still awaken, so that the stars of the team grow although there are many guardians
const TEAMLUCK=.15,pickOf=(t,not)=>{if(!not&&Math.random()<TEAMLUCK){const m=SV.team.filter(k=>ROSTER_T[k]==t&&(5-SV.own[k].s)*needD(k)>SV.own[k].d);if(m.length)return m[Math.random()*m.length|0]}not=not||[];const l=ROSTER.filter(r=>r.t==t&&!not.includes(r.id));return l[Math.random()*l.length|0].id};
function pull(n){const c=n==10?PRICE10:PRICE;if(SV.gems<c)return null;SV.gems-=c;const o=[];for(let i=0;i<n;i++){SV.st.pulls++;dayOf().pulls++;o.push(give(pickOf(rollTier())))}save();return o}
// the first summon is free: ten capsules, seven different guardians, one of them Legendary, two Epic
function starter(){SV.pull.first=1;const a=[],T=['Rare','Rare','Rare','Epic','Rare','Epic','Legendary'];for(const t of T)a.push(pickOf(t,a));const all=[...a,a[0],a[1],a[3]];const o=all.map(give),K=Object.keys(TIER);SV.team=Object.keys(SV.own).sort((x,y)=>K.indexOf(ROSTER_T[x])-K.indexOf(ROSTER_T[y])).slice(0,5);return o}
function levelUp(k,n=1){const o=SV.own[k];let c=0;while(n-->0&&o.l<MAXL&&SV.coins>=lvCost(o.l)){SV.coins-=lvCost(o.l);o.l++;c++}if(c)save();return c}
function awaken(k){const o=SV.own[k];if(!o||o.s>=5||o.d<needD(k))return false;o.d-=needD(k);o.s++;save();return true}
// ---- days, tasks, goals
function dayOf(){const d=today();if(SV.day.d!=d)SV.day={d,gift:0,wins:0,merges:0,pulls:0,got:[],daily:0};return SV.day}
const DAILY=[['wins',3,'Win 3 stages',30],['merges',60,'Merge 60 times',30],['pulls',1,'Summon one time',20]];
const GOALS=[...[5,10,25,50,75,100,125,150].map(n=>['open',n,`Clear ${n} stages`,n>=100?200:n>=25?150:100]),...[100,1000,5000,15000].map((n,i)=>['merges',n,`Merge ${n.toLocaleString('en')} times`,60+i*40]),...[1,10,50,200].map((n,i)=>['muts',n,n==1?'Get your first mutation':`Get ${n} mutations`,60+i*40]),...[5,25,100].map((n,i)=>['boss',n,`Defeat ${n} bosses`,80+i*40]),...[10,15,20,30,40,48].map((n,i)=>['own',n,`Own ${n} guardians`,100+i*50]),...[30,150,300,450].map((n,i)=>['stars',n,`Get ${n} stars on the map`,100+i*50])];
const have=k=>k=='open'?Object.keys(SV.stars).length:k=='own'?Object.keys(SV.own).length:k=='stars'?Object.values(SV.stars).reduce((a,b)=>a+b,0):SV.st[k]||0;
const ready=()=>{const d=dayOf();return (d.gift?0:1)+DAILY.filter((q,i)=>d[q[0]]>=q[1]&&!d.got.includes(i)).length+GOALS.filter((q,i)=>have(q[0])>=q[1]&&!SV.got.includes(q[0]+q[1])).length};
// ---- what a stage pays
function reward(n,stars,coins){const old=SV.stars[n]||0,[c,i]=chapOf(n),last=i==WORLDS[c].c-1,r={coins:0,gems:0,first:!old&&stars>0};if(!stars){r.coins=Math.round(coins*.5);SV.coins+=r.coins;return r}r.coins=Math.round(coins+(old?.5:1)*(80+12*n));r.gems=(old?0:30+(last?300:0))+20*Math.max(0,stars-old);SV.stars[n]=Math.max(old,stars);SV.open=Math.max(SV.open,Math.min(STAGE_N-1,n+1));SV.coins+=r.coins;SV.gems+=r.gems;return r}
