d='app/js/'
def sub(f,a,b):
    s=open(d+f).read(); assert s.count(a)==1,(f,a[:60],s.count(a)); open(d+f,'w').write(s.replace(a,b))
sub('logic.js',"for(const q of T)if(q.hp>0&&(q.kind=='cap')==!!s.cap&&!s.seen.includes(q)&&Math.hypot(q.x-s.x,q.y-s.y)<s.r2||q.hp>0","for(const q of T)if(q.hp>0")
sub('logic.js',"Math.hypot(q.x-s.x,q.y-s.y)<s.r0+s.r1||q.hp>0&&q.kind!='cap'&&!s.seen.includes(q)&&Math.abs(q.d-s.d)<30+v2(s)){","Math.abs(q.d-s.d)<s.rr*.7+(q.rad||0)){")
sub('logic.js',"\nconst v2=s=>s.v*.017;","")
sub('logic.js',"pierce:o.pierce||2,r:o.r||48,","pierce:o.pierce||2,rr:o.r||48,")
sub('logic.js',"\n   if(k=='sheep'&&f==5&&0);break}","break}")
sub('logic.js',"cap:b.kind=='cap',r:44})","cap:b.kind=='cap'})")
sub('env.js',"const PAL={clover:","const PAL0={clover:")
s=open(d+'env.js').read();i=s.index("const PAL0=");j=s.index("\n",i);s=s[:i]+s[j+1:];open(d+'env.js','w').write(s)
s=open(d+'roster.js').read()
ids='fox tiger panda owl deer otter capy cat bunny axo peng hedge shiba duck frog hamster squirrel sheep chick turtle'.split()
import re
s=re.sub(r",rig:'\w+',forms:\d","",s);s=re.sub(r",'(fox5|capy5)'\]","]",s)
p=s.split("\n{n:");assert len(p)==21
s=p[0]+''.join("\n{id:'%s',n:"%k+q for k,q in zip(ids,p[1:]))+"\nconst ROSTER_T=Object.fromEntries(ROSTER.map(r=>[r.id,r.t])),RBY=Object.fromEntries(ROSTER.map(r=>[r.id,r]));\n"
open(d+'roster.js','w').write(s)
