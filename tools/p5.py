import re
d='app/js/'
def sub(f,a,b,n=1):
    s=open(d+f).read(); assert s.count(a)==n,(f,a[:60],s.count(a)); open(d+f,'w').write(s.replace(a,b))
# moves/rig small fixes
sub('rig.js',"g.rotate(Math.sin(t*1.1)*.03-o.r*.25)","g.rotate(Math.sin(t*1.1)*.03-(o.rc?0:o.r*.25))")
sub('rig.js',"if(Math.abs(cs)<.12)cs=cs<0?-.12:.12","if(Math.abs(cs)<.22)cs=cs<0?-.22:.22")
sub('moves.js',"if(k<=.02)return;g.save();","if(k<=.02)return;a0+=(a1-a0)*.35;g.save();")
sub('moves.js',"(u+1/n+.02)","(u+1/n)")
# world: colours of the walls and of the ground marks follow the palette
sub('env.js',"hl('#7a4a2b',w,0,0)","hl(pal.wall||'#7a4a2b',w,0,0)")
sub('env.js',"R()<.5?'#94603a':'#66391f'","R()<.5?(pal.wall2||'#94603a'):mix(pal.wall||'#7a4a2b','#000000',.2)")
sub('env.js',"R()<.5?'rgba(255,255,170,.35)':'rgba(30,80,30,.28)'","R()<.5?'rgba(255,255,190,.33)':pal.wall?'rgba(60,40,60,.16)':'rgba(30,80,30,.28)'")
sub('env.js',"R()<.6?'rgba(190,130,50,.3)':'rgba(255,250,200,.55)'","R()<.6?'rgba(150,100,50,.24)':'rgba(255,250,210,.5)'")
s=open(d+'env.js').read();i=s.index("async function props(){");j=s.index("\n",i)
s=s[:i]+"async function props(tick=()=>{}){const J=Object.keys(PROP);while(J.length)await Promise.all(J.splice(0,6).map(async k=>{SPR[k]=await bake(PROP[k](),.62,270);tick()}))}"+s[j:]
s=s.replace("sm=['bush','bushf','bushp','rock','fence'];","sm=[['bush','bushf','bushp','rock','fence'],['bush','bushf','rock','fence'],['rock','rock','bush','fence'],['rock','bushp','bushp'],['rock','rock','fence'],['rock','bush','rock'],['bushf','fence','rock'],['bushf','rock','fence']][st.ch||0];")
s=s.replace("k<.5?'lamp'","k<(st.ch>5?.62:.5)?'lamp'")
open(d+'env.js','w').write(s)
