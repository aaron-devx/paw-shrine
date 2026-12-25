f='app/js/cast.js';s=open(f).read()
a="function foxRig(f){const W='#fffaf5',WS='#dcb9c4',R='#ee3840',RS='#a8142f',Y='#ffcf4d',YS='#c97a14',"
assert s.count(a)==1
s=s.replace(a,"function foxRig(f,q={}){const W=q.W||'#fffaf5',WS=q.WS||'#dcb9c4',R=q.R||'#ee3840',RS=q.RS||'#a8142f',Y='#ffcf4d',YS='#c97a14',WF=q.WF||'#ffffff',")
i=s.index("function foxRig");j=s.index("[1,2,3,4].forEach(f=>RIG['fox'")
b=s[i:j]
b=b.replace("40Z`,'#ffffff',WS,{w:4,in:AO(48","40Z`,WF,WS,{w:4,in:AO(48").replace("L8,100Z','#ffffff',WS","L8,100Z',WF,WS")
s=s[:i]+b+s[j:]
open(f,'w').write(s)
