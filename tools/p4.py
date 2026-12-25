d='app/js/'
def sub(f,a,b):
    s=open(d+f).read(); assert s.count(a)==1,(f,a[:60],s.count(a)); open(d+f,'w').write(s.replace(a,b))
L='logic.js'
sub(L,"turn:1.3,n:[0,1,1,3,3,0,3]}","turn:1.3,n:[0,1,1,2,3,0,2]}")
sub(L,"dmg(u,x=1){return DMG[u.f]*KIND[u.k].dm*u.m*x}","dmg(u,x=1,k=u.k){return DMG[u.f]*KIND[k].dm*u.m*x*(MM[k+u.f]||1)}")
sub(L,"D=DMG[f]*K.dm*u.m*x,o=","D=this.dmg(u,x,k),o=")
sub(L,"const reachOf=","const MM={fox4:.62,capy5:.45,chick5:.6,deer5:1.7,axo5:1.6,hamster5:2.3,squirrel5:2.4,turtle5:1.6,frog5:1.3,peng5:.6,cat5:.8,sheep5:.8}; // evens out the mutations\nconst reachOf=")
sub(L,"d:this.dmg(u,.5),spr:'pet'","d:this.dmg(u,1.5),spr:'pet'")
