import sys
for d in sys.argv[1:]:
    def sub(f,a,b):
        s=open(d+f).read(); assert s.count(a)==1,(f,a[:40],s.count(a)); open(d+f,'w').write(s.replace(a,b))
    sub('art.js',"const hx=c=>[1,3,5]","const hx=c=>(c.length===4&&(c='#'+c[1]+c[1]+c[2]+c[2]+c[3]+c[3]),[1,3,5])")
    s=open(d+'art.js').read(); s=s.replace(".map(i=>parseInt(c.slice(i,i+2),16));",".map(i=>parseInt(c.slice(i,i+2),16)));",1) if False else s; open(d+'art.js','w').write(s)
    # every frame starts from a clean canvas state; one bad effect can't stop or brighten the picture
    sub('view.js',"draw(){const g=this.g,gm=this.gm,st=gm.st,k=this.k,t=this.T;g.setTransform","draw(){const g=this.g,gm=this.gm,st=gm.st,k=this.k,t=this.T;for(let i=0;i<12;i++)g.restore();g.globalCompositeOperation='source-over';g.globalAlpha=1;g.setTransform")
    sub('main.js',"g.fillStyle=`rgba(255,255,255,${Math.min(1,a)})`","g.fillStyle=`rgba(255,226,180,${Math.min(1,a)*.85})`")
    sub('main.js',"g.fillStyle=`rgba(255,255,255,${1-e/.6})`","g.fillStyle=`rgba(255,226,180,${Math.max(0,1-e/.6)*.85})`")
