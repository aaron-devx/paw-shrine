# Makes app/js/sounds.js (effects) and app/js/voices.js (animal voices) from CC0 and public domain recordings.
# python3 -I tools/mksounds.py SRC WORK [voices|sfx]   SRC holds npm/ and gh/ as docs/SOUNDS.md lists them; WORK gets wav files and report.json. Needs numpy and ffmpeg.
import sys,os,re,json,base64,subprocess,zlib
import numpy as np
from multiprocessing import Pool
SRC,WORK=sys.argv[1],sys.argv[2];ONLY=sys.argv[3] if len(sys.argv)>3 else 'all';SR=44100;ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
Z=SRC+'/gh/zuujis-cc0_opengameart-sound-effect';N=SRC+'/npm/game-sound-effects/package/public/sounds/';BK=SRC+'/npm/sfx-brain-kit/package/audio/'
LV=SRC+'/gh/lavenderdotpet_CC0-Public-Domain-Sounds/';VX=SRC+'/gh/VoxeLibre_VoxeLibre/mods/ENTITIES/mobs_mc/sounds/mobs_mc_'
DIR={'O':N+'opengameart/','I':N+'impact-sounds/','S':N+'sci-fi-sounds/','R':N+'rpg-audio/','J':N+'music-jingles/','K':N+'casino-audio/','A':N,'B':BK,'VX':VX,'CAT':LV+'Micro Pack - Cat Meows/Cat Meows - ',
'BABY':Z+'-8/baby-animals-sounds-pack/baby-animals_0/','C1':Z+'-10/80-cc0-creature-sfx/80-CC0-creature-SFX_0/','C2':Z+'-10/80-cc0-creture-sfx-2/80-CC0-creature-sfx-2/','DOG':Z+'-11/dog-sounds/dog/Dog/','DG':Z+'-11/dog-snarl-grunt-grumble/dog_0/dog/',
'Z':Z,'WAT':LV+'40-cc0-water-splash-slime-sfx/','BRK':LV+'75-cc0-breaking-falling-hit-sfx/bfh1_','RPG':LV+'80-CC0-RPG-SFX/','PF':SRC+'/gh/Robj1925_free-sfx-library/sounds/plinkfx/','AMB':SRC+'/gh/Neuromancer56_MinetestAmbience/ambience/sounds/','PZ':SRC+'/gh/KaylebJay_petz-1/petz/sounds/',
'HIT':Z+'-12/37-hitspunches/independent_nu_ljudbank-hits_and_punches/hits/','ELE':Z+'-8/electricity-game-sound-pack/'}
USED=set();RND=np.random.default_rng(7)
# ---- small sound workshop
def raw(f,ss=0,t=None,af=None):
    a=['ffmpeg','-v','error']+(['-ss',str(ss)] if ss else [])+['-i',f]+(['-t',str(t)] if t else [])+(['-af',af] if af else [])+['-ac','1','-ar',str(SR),'-f','f32le','-']
    r=subprocess.run(a,capture_output=True);x=np.frombuffer(r.stdout,np.float32).astype(float);assert len(x)>200,(f,r.stderr[-200:]);return x
def L(n,ss=0,t=None,g=1,dn=0,hp=90):  # load 'KEY:file', cut, clean, bring to one level
    k,f=n.split(':');p=DIR[k]+f;USED.add(p);x=raw(p,ss,t)
    if dn:x=clean(x,dn)
    x=flt(x,hp);m=np.abs(x).max()+1e-9
    if not ss:x=x[max(0,np.nonzero(np.abs(x)>m*.05)[0][0]-60):]  # starts at once
    if t:x=fade(x,0,min(.2,len(x)/SR*.3))  # a cut end dies away
    return x/m*g
def flt(x,lo=0,hi=0,o=4):
    if not len(x):return x
    n=len(x);p=2048;X=np.fft.rfft(np.pad(x,(0,p)));f=np.fft.rfftfreq(n+p,1/SR);h=np.ones_like(f)
    if lo:h/=np.sqrt(1+(lo/np.maximum(f,1))**(2*o))
    if hi:h/=np.sqrt(1+(f/hi)**(2*o))
    return np.fft.irfft(X*h,n+p)[:n]
def eq(x,pts):  # [(hz, dB, width in octaves)]
    n=len(x);X=np.fft.rfft(np.pad(x,(0,2048)));f=np.maximum(np.fft.rfftfreq(n+2048,1/SR),1);d=0
    for c,g,w in pts:d=d+g*np.exp(-.5*(np.log2(f/c)/w)**2)
    return np.fft.irfft(X*10**(d/20),n+2048)[:n]
def fmt(x,F,dry=.12):  # the resonances of a mouth: [(hz, width, gain)]
    n=len(x);X=np.fft.rfft(np.pad(x,(0,2048)));f=np.fft.rfftfreq(n+2048,1/SR);h=dry
    for c,b,g in F:h=h+g/np.sqrt(1+((f-c)/(b/2))**2)
    return np.fft.irfft(X*h,n+2048)[:n]
def clean(x,k=1.6):  # takes the steady noise of the room away
    n,h=1024,256;w=np.hanning(n);x=np.pad(x,(n,n));F=np.array([np.fft.rfft(x[i:i+n]*w) for i in range(0,len(x)-n,h)]);M=np.abs(F);q=np.percentile(M[3:-3],12,axis=0)*k
    G=np.clip(1-(q/(M+1e-9))**1.5,.06,1);G=(np.vstack([G[:1],G[:-1]])+G+np.vstack([G[1:],G[-1:]]))/3;y=np.zeros(len(x));s=np.zeros(len(x))+1e-6
    for i,fr in enumerate(F*G):y[i*h:i*h+n]+=np.fft.irfft(fr,n)*w;s[i*h:i*h+n]+=w*w
    return (y/s)[n:-n]
def P(x,r):  # other size: pitch and speed. r is a number or a list of points over the time
    if np.ndim(r)==0:
        if r>1:x=flt(x,0,SR/2.1/r,8)
        return np.interp(np.arange(0,len(x)-1,r),np.arange(len(x)),x)
    c=np.interp(np.linspace(0,1,len(x)),np.linspace(0,1,len(r)),r);x=flt(x,0,SR/2.2/max(1,max(r)),8);t=np.cumsum(c);t=t[t<len(x)-1];return np.interp(t,np.arange(len(x)),x)
def RB(x,pitch=1,tempo=1,keep=1):  # pitch or length alone, the mouth stays
    r=subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-af',f'rubberband=pitch={pitch}:tempo={tempo}:formant={"preserved" if keep else "shifted"}:transients=crisp','-f','f32le','-'],input=x.astype(np.float32).tobytes(),capture_output=True);return np.frombuffer(r.stdout,np.float32).astype(float)
def E(x,pts):  # volume over the time: [(second, gain)]
    return x*np.interp(np.arange(len(x))/SR,[p[0] for p in pts],[p[1] for p in pts])
def fade(x,a=.004,b=.05):
    x=x.copy();i,j=int(a*SR),int(b*SR);i=min(i,len(x)//2);j=min(j,len(x)//2);x[:i]*=np.linspace(0,1,i);x[len(x)-j:]*=np.linspace(1,0,j)**1.5;return x
def rough(x,hz=38,d=.6,seed=1):  # rattle in the throat
    r=np.random.default_rng(seed);n=len(x);w=np.interp(np.arange(n),np.arange(0,n+900,900),r.normal(0,.22,len(np.arange(0,n+900,900))));ph=np.cumsum(hz*(1+w))/SR;m=.5+.5*np.sin(2*np.pi*ph);return x*(1-d+d*m**1.4)
def sat(x,k=2):return np.tanh(x/(np.abs(x).max()+1e-9)*k)/np.tanh(k)
def nz(t,lo,hi,seed=3):
    x=np.random.default_rng(seed).normal(0,1,int(t*SR));x=flt(x,lo,hi);return x/np.abs(x).max()
def tone(t,f,h=(1,),seed=1,jit=.004):  # sum of partials that follow the points f
    n=int(t*SR);c=np.interp(np.linspace(0,1,n),np.linspace(0,1,len(np.atleast_1d(f))),np.atleast_1d(f));r=np.random.default_rng(seed);k=np.arange(0,n+400,400);c=c*(1+np.interp(np.arange(n),k,r.normal(0,jit,len(k))));ph=2*np.pi*np.cumsum(c)/SR
    y=sum(a*np.sin(ph*(i+1))*(c*(i+1)<14000) for i,a in enumerate(h));return y/np.abs(y).max()
def throat(t,f,F,br=.12,jit=.012,seed=1,tilt=1.1):  # voice cords, then the mouth, with some breath
    y=tone(t,f,[1/(i+1)**tilt for i in range(46)],seed,jit);b=nz(t,700,7000,seed+5)*br;y=fmt(y+b,F,.05);return y/np.abs(y).max()
def M(*q):  # mix: (sound, gain, start in seconds)
    q=[(a[0],a[1] if len(a)>1 else 1,a[2] if len(a)>2 else 0) for a in q];y=np.zeros(max(int(a[2]*SR)+len(a[0]) for a in q))
    for x,g,s in q:s=int(s*SR);y[s:s+len(x)]+=x*g
    return y
def rep(x,ts,g=None,r=None):  # the same call some times, never two equal ones
    return M(*[(P(x,r[i] if r else 1+.03*((i*7)%5-2)),(g[i] if g else 1),t) for i,t in enumerate(ts)])
def room(x,t=.25,g=.18,seed=9):  # a small space behind the sound
    n=int(t*SR);h=np.random.default_rng(seed).normal(0,1,n)*np.exp(-np.arange(n)/SR/(t/5));h=flt(h,300,5000);h/=np.sqrt((h**2).sum());m=len(x)+n;w=np.fft.irfft(np.fft.rfft(x,2*m)*np.fft.rfft(h,2*m),2*m)[:m];y=w*g;y[:len(x)]+=x;return y
def kw(x):  # what the ear weighs: less bass, more of the middle
    n=len(x);X=np.fft.rfft(np.pad(x,(0,4096)));f=np.maximum(np.fft.rfftfreq(n+4096,1/SR),1);h=(f/60)**2/np.sqrt((1-(f/60)**2)**2+(2*f/60)**2)**1;h=np.minimum(h,1)*10**(4/20*(1/(1+(1500/f)**3)));return np.fft.irfft(X*h,n+4096)[:n]
def loud(x,w=.2):  # loudest 0.2 s, K weighted, in dB
    y=kw(x)**2;n=int(w*SR);c=np.concatenate([[0],np.cumsum(y)]);
    if len(y)<=n:return 10*np.log10(c[-1]/n+1e-12)-.691
    return 10*np.log10(((c[n:]-c[:-n])/n).max()+1e-12)-.691
def limit(x,top=.84):  # looks 3 ms ahead, so nothing cracks
    a=np.abs(x);w=int(.003*SR)
    if a.max()<=top:return x
    g=np.minimum(1,top/np.maximum(a,1e-9));pad=np.pad(g,w,mode='edge');m=np.lib.stride_tricks.sliding_window_view(pad,2*w+1).min(axis=1);k=np.hanning(2*w+1);k/=k.sum();return x*np.convolve(np.pad(m,w,mode='edge'),k,'valid')
def fin(x,target,mx,lo=110,tail=.05):
    x=np.asarray(x,float);x=flt(x,lo,0,3);p=np.abs(x).max();a=np.convolve(np.abs(x),np.ones(220)/220,'same');k=np.nonzero(a>a.max()*.012)[0];s=np.nonzero(a>a.max()*.05)[0][0];x=x[max(0,s-260):k[-1]+200]
    if len(x)>mx*SR:x=x[:int(mx*SR)];tail=max(tail,min(.16,mx*.25))
    x=eq(x,[(3900,-min(5,max(0,harsh(x)*18)),.42)]) if harsh(x)>.08 else x
    x=fade(x,.003,min(tail,len(x)/SR/3))
    for _ in range(4):
        g=10**((target-loud(x))/20);x=limit(x*min(g,1.45*.84/np.abs(x).max()))  # never more than 3 dB of limiting in one step
        if g<1.03:break
    return x
def harsh(x):  # share of the energy between 3 and 5.2 kHz
    X=np.abs(np.fft.rfft(x))**2;f=np.fft.rfftfreq(len(x),1/SR);return X[(f>3000)&(f<5200)].sum()/(X.sum()+1e-12)
exec(open(os.path.join(ROOT,'tools','voices_recipes.py')).read());exec(open(os.path.join(ROOT,'tools','sfx_recipes.py')).read())
def job(a):
    kind,k,i=a;global USED;USED=set();f,mx=(VOICE if kind=='v' else CLIP)[k][0][i],(VOICE if kind=='v' else CLIP)[k][1]
    x=f();
    if k=='forest':x=x*.5
    else:x=fin(x,-15 if kind=='v' else -16,mx,170 if kind=='v' else 120)
    n=f'{WORK}/{kind}_{k}_{i}';p=subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-',n+'.wav'],input=x.astype(np.float32).tobytes());rate=32000 if kind=='v' and k not in HIGH else SR
    subprocess.run(['ffmpeg','-v','error','-y','-i',n+'.wav','-map_metadata','-1','-ar',str(rate),'-c:a','libmp3lame','-b:a','32k' if k=='forest' else '48k' if kind=='v' else '56k','-id3v2_version','0',n+'.mp3'],check=True)
    b=open(n+'.mp3','rb').read();y=raw(n+'.mp3');z=np.sort(np.abs(y));return kind,k,i,base64.b64encode(b).decode(),dict(sec=round(len(x)/SR,2),kb=round(len(b)/1024,1),loud=round(loud(y),1),rms=round(20*np.log10(np.sqrt((y**2).mean())+1e-9),1),peak=round(20*np.log10(z[-1]+1e-9),1),low=round(100*low(y)),harsh=round(100*harsh(y)),start=round(1000*(np.nonzero(np.abs(y)>z[-1]*.05)[0][0])/SR)),sorted(USED)
def low(x):
    X=np.abs(np.fft.rfft(x))**2;f=np.fft.rfftfreq(len(x),1/SR);return X[f<150].sum()/(X.sum()+1e-12)
if __name__=='__main__':
    os.makedirs(WORK,exist_ok=True);J=[(q,k,i) for q,T in (('v',VOICE),('s',CLIP)) if ONLY in ('all','voices' if q=='v' else 'sfx') or ONLY.startswith(q+':') for k in T if ':' not in ONLY or k in ONLY[2:].split(',') for i in range(len(T[k][0]))]
    with Pool(3) as p:R=p.map(job,J,chunksize=2)
    rp=WORK+'/report.json';rep_=json.load(open(rp)) if os.path.exists(rp) else {}
    for q,k,i,b,s,u in R:rep_[f'{q}:{k}:{i}']={**s,'src':[x.replace(SRC+'/','') for x in u]};open(f'{WORK}/{q}_{k}_{i}.b64','w').write(b)
    json.dump(rep_,open(rp,'w'));tot=0
    for q,T,f,h in (('v',VOICE,'voices.js','// The voice of each animal. Recordings under CC0 or public domain, some made into the voice of another animal: see docs/SOUNDS.md.\nconst VOX='),('s',CLIP,'sounds.js','// Recordings and studio sounds, all CC0 or public domain, mixed into layers by tools/mksounds.py: see docs/SOUNDS.md.\nconst SOUND=')):
        try:d={k:[open(f'{WORK}/{q}_{k}_{i}.b64').read() for i in range(len(T[k][0]))] for k in T}
        except FileNotFoundError:continue
        s=h+json.dumps(d,separators=(',',':'))+';\n';tot+=len(s);open(f'{ROOT}/app/js/{f}','w').write(s);print(f,len(s)//1024,'KB',sum(map(len,d.values())),'clips')
    for q,k,i,_,s,_u in R:print(f"{q}:{k}:{i:<2}".ljust(16),*(f'{a} {v}' for a,v in s.items()))
