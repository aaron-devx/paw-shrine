#!/usr/bin/env python3
"""Paw Shrine - original score, written as notes and rendered with sampled instruments.
Usage: compose.py [track ...]   -> build/<track>.wav (48 kHz, padded loops) and build/<track>.json (score for checks)
Melody text: NOTE:length in eighths, '-' rest, '^' grace note from below, '!' accent. '|' only for reading (checked)."""
import sys, json, re, os, zlib
import numpy as np
from scipy.signal import butter, sosfilt, fftconvolve, bilinear_zpk, lfilter
import pyloudnorm, pedalboard as pb
from synth import render, SR
PAD=0.25                                   # wrapped music kept before and after the loop, seconds
OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'build'); os.makedirs(OUT,exist_ok=True)
PC={'C':0,'D':2,'E':4,'F':5,'G':7,'A':9,'B':11}
def pc(s): return (PC[s[0]]+s.count('#')-s[1:].count('b'))%12
def midi(s):
    m=re.match(r'([A-G][#b]?)(-?\d)$',s); return 12*(int(m[2])+1)+PC[m[1][0]]+(1 if '#' in m[1] else -1 if 'b' in m[1] else 0)
QUAL={'':[0,4,7],'m':[0,3,7],'7':[0,4,7,10],'m7':[0,3,7,10],'maj7':[0,4,7,11],'sus4':[0,5,7],'7sus4':[0,5,7,10],'add9':[0,4,7,14],'m6':[0,3,7,9],'5':[0,7]}
def chord(s):
    b=s.split('/'); m=re.match(r'([A-G][#b]?)(.*)$',b[0]); r=pc(m[1]); return dict(name=s,root=r,bass=pc(b[1]) if len(b)>1 else r,pcs=[(r+i)%12 for i in QUAL[m[2]]])

# ---- instruments: (font,bank,program), attack delay ms by key (measured) so that notes land on the beat, detune fix
INS=dict(
 koto=dict(p=('R',0,107),a=1,vary=1), taisho=dict(p=('R',8,107),a=1,vary=1), shami=dict(p=('R',0,106),a=11,vary=1),
 shaku=dict(p=('R',0,77),a=[(50,110),(62,58),(74,32),(86,18)],wind=1), fue=dict(p=('R',0,72),a=[(62,95),(74,50),(86,38)],wind=1),
 flute=dict(p=('R',0,73),a=[(62,50),(74,31),(86,55)],wind=1), ocar=dict(p=('R',0,79),a=8,wind=1),
 celesta=dict(p=('R',0,8),a=1), mbox=dict(p=('R',0,10),a=[(62,14),(74,5)]), glock=dict(p=('R',0,9),a=5),
 marimba=dict(p=('R',0,12),a=1,vary=1), kalimba=dict(p=('R',0,108),a=1,vary=1), harp=dict(p=('R',0,46),a=1,vary=1),
 pizz=dict(p=('M',0,45),a=14), strf=dict(p=('M',0,48),a=60), strs=dict(p=('M',0,49),a=120), cello=dict(p=('M',0,42),a=120,wind=.5),
 basses=dict(p=('M',50,48),a=55), celli=dict(p=('M',40,48),a=55), bpizz=dict(p=('M',50,45),a=12), trem=dict(p=('M',0,44),a=50),
 abass=dict(p=('R',0,32),a=8,vary=1), horn=dict(p=('M',0,60),a=25), brass=dict(p=('M',0,61),a=18),
 choir=dict(p=('R',0,52),a=130,cents=[(50,42),(62,48),(74,20),(86,15)]), tubb=dict(p=('R',0,14),a=1,cents=[(50,15)]),
 taiko=dict(p=('R',0,116),a=4,vary=3,cents=-20), cbd=dict(p=('R',8,116),a=3,vary=1), kit=dict(p=('R',128,0),a=1,vary=.5), orch=dict(p=('R',128,48),a=1,vary=.5),
)
def tab(v,k): return v if np.isscalar(v) else float(np.interp(k,[x for x,_ in v],[y for _,y in v]))

class Track:
    def __init__(s,name,bpm,bars,swing=.5,tail=0,key='',loop=True):
        s.name,s.bpm,s.bars,s.swing,s.key,s.loop=name,bpm,bars,swing,key,loop
        s.e=30/bpm; s.dur=bars*8*s.e; s.L=round(s.dur*SR); s.tail=tail
        if loop: assert s.L%192==0,s.L
        s.rng=np.random.default_rng(zlib.crc32(name.encode())); s.parts={}; s.ch=[None]*bars; s.lint=[]; s.low=-4.5
    def t(s,u):                             # eighth position -> seconds, with swung offbeats
        b=np.floor(u/2); f=u/2-b; f=f/.5*s.swing if f<.5 else s.swing+(f-.5)/.5*(1-s.swing); return (b+f)*2*s.e
    def chords(s,bar,txt):
        for i,b in enumerate(txt.split('|')): s.ch[bar+i]=[chord(c) for c in b.split()]
    def at(s,u): c=s.ch[int(u//8)%s.bars]; return c[int((u%8)/8*len(c))]
    def part(s,name,ins,level,pan=0,rev=.2,hp=0,lp=0,**k):
        s.parts[name]=dict(ins=ins,level=level,pan=pan,rev=rev,hp=hp,lp=lp,notes=[],opt=k); return name
    def note(s,p,u,d,k,v,kind='',th=.006,tv=5):
        """u,d in eighths"""
        t0=s.t(u)+s.rng.normal(0,th); s.parts[p]['notes'].append([t0,max(.04,s.t(u+d)-s.t(u)),int(k),float(np.clip(v+s.rng.normal(0,tv),8,124)),kind,u])
    # ---- writing helpers
    def mel(s,p,bar,txt,v=84,tr=0,leg=.94,role='mel',strum=0,grace=0):
        u=bar*8.
        for b in txt.split('|'):
            u0=u
            for tok in b.split():
                m=re.match(r'([\^!]*)([A-G][#b]?\d|-)(?::([\d.]+))?$',tok); assert m,tok
                d=float(m[3] or 1)
                if m[2]!='-':
                    k=midi(m[2])+tr; beat=u%8
                    # phrase shape: strong beats and higher notes speak a little more
                    vv=v+(5 if beat in(0,4) else 0)+(k-76-tr)*.35+(12 if '!' in m[1] else 0)
                    if '^' in m[1]:
                        c=s.at(u); g=next(x for x in range(k-1,k-4,-1) if x%12 in s.scale); t=.16*(120/s.bpm)**.3
                        s.note(p,u-t,t*1.1,g,vv-14,'grace')
                    s.note(p,u,d*leg if d<3 else d-.25,k,vv,'')
                    if role: s.lint.append((u,d,k,p))
                u+=d
            assert abs(u-u0-8)<1e-6,(s.name,p,b,u-u0)
    def bass(s,p,bars,pat,v=84,lo=36,leg=.85,vary=None):
        """pat: 8 (or 16) cells: R root, 5 fifth, 8 octave, 3 third, a approach to next chord, - hold, . rest"""
        for i,b in enumerate(bars):
            pt=vary if vary and i%4==3 else pat; w=8/len(pt); j=0
            while j<len(pt):
                c=pt[j]; u=b*8+j*w; n=1
                while j+n<len(pt) and pt[j+n]=='-': n+=1
                if c not in '.-':
                    h=s.at(u); r=lo+(h['bass']-lo)%12
                    if c=='5': k=r+7 if (h['bass']+7)%12 in h['pcs'] else r+12
                    elif c=='8': k=r+12
                    elif c=='3': k=r+next(x for x in range(1,12) if (r+x)%12 in h['pcs'])
                    elif c=='a':
                        nx=lo+(s.at((b*8+8)%(s.bars*8))['bass']-lo)%12; k=nx-1 if (nx-1)%12 in s.scale else nx-2
                    else: k=r
                    s.note(p,u,n*w*leg,k,v+(6 if j==0 else 0),th=.004)
                j+=n
    def voic(s,h,lo,n,prev=None):
        """close voicing with smallest movement"""
        best=None
        base=[x for x in range(lo,lo+20) if x%12 in h['pcs']]
        for i in range(len(base)):
            v=base[i:i+n]
            if len(v)<n: break
            cost=(sum(abs(a-b) for a,b in zip(v,prev)) if prev else abs(v[0]-lo)) - 3*len({x%12 for x in v})
            if best is None or cost<best[0]: best=(cost,v)
        return best[1]
    def arp(s,p,bars,pats,v=66,lo=60,n=4,div=8,leg=1.6):
        """pats: list of index strings, one per bar in turn; '.' rest; two digits stacked with (..)"""
        pv=None
        for i,b in enumerate(bars):
            cells=re.findall(r'\(\d+\)|.',pats[i%len(pats)]); w=8/len(cells)
            for j,c in enumerate(cells):
                u=b*8+j*w; pv=s.voic(s.at(u),lo,n,pv)
                if c=='.': continue
                ix=[int(x) for x in c.strip('()')]
                for q,x in enumerate(ix):
                    k=pv[x%n]+12*(x//n); s.note(p,u+q*.05,w*leg,k,v+(6 if j%(len(cells)//2)==0 else 0)-3*q+4*np.sin(j*1.3+i))
    def stab(s,p,bars,pats,v=70,lo=60,n=3,leg=.6,strum=.02):
        pv=None
        for i,b in enumerate(bars):
            pt=pats[i%len(pats)]; w=8/len(pt); j=0
            while j<len(pt):
                m=1
                while j+m<len(pt) and pt[j+m]=='-': m+=1
                if pt[j] not in '.-':
                    u=b*8+j*w; pv=s.voic(s.at(u),lo,n,pv); up=(j%2==1)
                    for q,k in enumerate(pv if not up else pv[::-1]): s.note(p,u+q*strum/s.e,m*w*leg,k,v+(14 if pt[j]=='X' else -12 if pt[j]=='o' else 0)-2*q,th=.003)
                j+=m
    def pad(s,p,bars,v=62,lo=57,n=3):
        pv=None; run=[]
        for b in bars:
            for i,h in enumerate(s.ch[b]):
                pv=s.voic(h,lo,n,pv); w=8/len(s.ch[b])
                if i and s.ch[b][i-1]['name']==h['name']: run[-1][1]+=w
                else: run.append([b*8+i*w,w,pv])
        for u,d,vv in run:
            for k in vv: s.note(p,u,d*1.02,k,v,'sus',th=.012)
    def perc(s,p,bars,pats,key,v=88,rr=1,th=.004):
        """X accent, x normal, o soft, g ghost, r roll; keys alternate (round robin)"""
        A=dict(X=1.17,x=1,o=.75,g=.48); c=0
        for i,b in enumerate(bars):
            pt=pats[i%len(pats)]
            for j,q in enumerate(pt):
                if q=='.': continue
                w=8/len(pt); u=b*8+j*w
                if q=='r':
                    for z in range(3): s.note(p,u+z*w/3,w/3,key+z%2,v*(.6+.1*z),th=.002)
                else: s.note(p,u,w,key+(c%2 if rr and q in 'og' else 0),v*A[q],th=th)
                c+=1
    def gliss(s,p,u,d,ks,v0,v1):
        for i,k in enumerate(ks): s.note(p,u+d*(i/len(ks))**.9,2.5,k,v0+(v1-v0)*i/len(ks),th=.003,tv=3)

    # ---- render and mix
    def events(s,P,passes):
        I=INS[P['ins']]; ev=[]; NC=6; c=0; wind=I.get('wind',0); drum=P['ins'] in('kit','orch')
        ns=sorted(P['notes'],key=lambda x:x[0])
        for ps in range(passes):
            rng=np.random.default_rng(7); c=0
            for t0,d,k,v,kind,u in ns:
                t=ps*s.L+(t0-tab(I['a'],k)/1000)*SR
                if t<0: 
                    if ps==0 and s.loop: c+=1; rng.normal(size=4); rng.random(3); continue
                    t=0
                ch=(9 if drum else c%NC); c+=1
                r=rng.normal(size=4); q=rng.random(3)
                cents=tab(I.get('cents',0),k)+r[0]*(2.5 if I.get('vary') else 1.2 if wind else .8)
                B=lambda x:x/200*8192
                if not drum: ev.append((t-64,ch,'bend',B(cents),0))
                if wind and d>.06 and kind!='grace':
                    if P['opt'].get('scoop',1) and q[0]<.45 and d>.2:          # short scoop into the note
                        for i in range(5): ev.append((t+i*.012*SR,ch,'bend',B(cents-38*wind*(1-i/4)),0))
                    if d>.34:                                                     # late, growing vibrato + breath swell
                        rate=5.1+.4*r[1]; n=int(d/.012)
                        for i in range(8,n):
                            x=i*.012; dep=min(1,(x-.12)/.45)*(13 if P['ins']!='fue' else 9)*wind
                            ev.append((t+x*SR,ch,'bend',B(cents+dep*np.sin(2*np.pi*rate*(x-.1))),0))
                        for i in range(0,n,3):
                            x=i/n; ev.append((t+i*.012*SR,ch,'cc',11,int(100+27*np.sin(np.pi*min(1,x*1.15+.15)))))
                    else: ev.append((t-64,ch,'cc',11,122))
                    dr=P['opt'].get('drop')
                    if kind=='drop':
                        for i in range(24): ev.append((t+(d-.5+i*.02)*SR,ch,'bend',B(cents-150*(i/23)**2),0))
                if kind=='sus':
                    n=max(3,int(d/.08))
                    for i in range(n): ev.append((t+i*.08*SR,ch,'cc',11,int(96+30*np.sin(np.pi*i/n))))
                ev.append((t,ch,'on',k,v)); ev.append((t+d*SR,ch,'off',k,0))
        # same key on same channel: drop an 'off' that would cut the following note (skipped: 6 channels rotate)
        return ev
    def build(s):
        passes=3 if s.loop else 1; n=(2*s.L+int((PAD+.1)*SR)) if s.loop else int((s.dur+s.tail)*SR)
        n=n//64*64; dry=np.zeros((n,2)); ton=np.zeros((n,2)); wet=np.zeros((n,2)); meter=pyloudnorm.Meter(SR); stats={}
        for name,P in s.parts.items():
            if not P['notes']: continue
            x=render(INS[P['ins']]['p'],s.events(P,passes),n,16).astype(np.float64)
            if P['hp']: x=sosfilt(butter(2,P['hp'],'hp',fs=SR,output='sos'),x,axis=0)
            if P['lp']: x=sosfilt(butter(2,P['lp'],'lp',fs=SR,output='sos'),x,axis=0)
            seg=x[s.L:2*s.L] if s.loop else x
            l=meter.integrated_loudness(seg); x*=10**((P['level']-l)/20)
            w=.55; m=x.mean(1,keepdims=True); x=m+(x-m)*w*1.0                       # narrow the sample, then place it
            a=(P['pan']+1)*np.pi/4; x=x*np.array([np.cos(a),np.sin(a)])*np.sqrt(2)
            dry+=x; ton+=x*(P['ins'] not in('taiko','cbd','kit','orch')); wet+=x*P['rev']; stats[name]=round(l,1)
        ir=room(); w=np.stack([fftconvolve(wet[:,0],ir[:,0])[:n],fftconvolve(wet[:,1],ir[:,1])[:n]],1)
        w=sosfilt(butter(1,220,'hp',fs=SR,output='sos'),w,axis=0)
        y=dry+w
        y=sosfilt(butter(2,48,'hp',fs=SR,output='sos'),y,axis=0)
        eq=pb.Pedalboard([pb.PeakFilter(3100,-3.0,.7),pb.PeakFilter(320,-1.2,.8),pb.HighShelfFilter(8500,-1.0),
                          pb.LowShelfFilter(105,s.low)])
        y=eq(y.T.astype(np.float32),SR).T.astype(np.float64)
        l=meter.integrated_loudness(y); y*=10**((-20-l)/20)
        y=pb.Pedalboard([pb.Compressor(threshold_db=-21,ratio=1.9,attack_ms=22,release_ms=190)])(y.T.astype(np.float32),SR).T.astype(np.float64)
        import soundfile as sf; sf.write(f'{OUT}/{s.name}.pitched.wav',ton[s.L:2*s.L,:].mean(1) if s.loop else ton.mean(1),SR)
        if s.loop: a=s.L-int(PAD*SR); y=y[a:a+s.L+2*int(PAD*SR)]; seg=y[int(PAD*SR):int(PAD*SR)+s.L]
        else:
            f=int(.35*SR); y[-f:]*=np.cos(np.linspace(0,np.pi/2,f))[:,None]**2; seg=y
        y*=10**((s.target-meter.integrated_loudness(seg))/20)
        c=.68; o=np.abs(y)>c; y[o]=np.sign(y[o])*(c+(.80-c)*np.tanh((np.abs(y[o])-c)/(.80-c)))   # rounded ceiling, only peaks
        import soundfile as sf; sf.write(f'{OUT}/{s.name}.wav',y,SR,subtype='FLOAT')
        json.dump(dict(name=s.name,bpm=s.bpm,bars=s.bars,key=s.key,loop=s.loop,pad=PAD if s.loop else 0,dur=s.dur if s.loop else len(y)/SR,swing=s.swing,
            chords=[[c['name'] for c in b] if b else [] for b in s.ch],lint=s.lint,clipped=int(o.sum())),open(f'{OUT}/{s.name}.json','w'))
        print(s.name,'%.2fs'%(len(y)/SR),'peak %.2f'%np.abs(y).max(),'rounded samples',int(o.sum()))
_ir=None
def room():
    """wooden hall made from filtered noise: early reflections and a tail whose highs die first"""
    global _ir
    if _ir is None:
        r=np.random.default_rng(3); n=int(1.9*SR); t=np.arange(n)/SR; out=np.zeros((n,2))
        for c in range(2):
            for lo,hi,rt in((120,500,1.5),(500,1500,1.35),(1500,4000,.95),(4000,9000,.55)):
                b=sosfilt(butter(2,[lo,hi],'bp',fs=SR,output='sos'),r.normal(size=n)); out[:,c]+=b*10**(-3*t/rt)*(1-np.exp(-t/.012))
            out[:int(.018*SR),c]*=.15
            out[:,c]/=np.sqrt((out[:,c]**2).sum())
            for q in range(7): out[int((.007+.006*q+r.random()*.004)*SR),c]+=.16*r.choice([-1,1])*.85**q
        _ir=out
    return _ir
R=lambda a,b:range(a-1,b)            # bars counted from 1, inclusive

# =====================================================================================================
def home():
    s=Track('home',96,28,swing=.55,key='D major'); s.target=-19; s.scale={2,4,6,9,11,7,1}
    A='D | Bm7 | Gmaj7 | A7sus4 D | D | F#m7 | Em7 A | D'
    A2='D | Bm7 | G | A | D/F# | G | Em7 A | D'
    B='G | A | F#m7 | Bm7 | G | A7 | D | Bm7 A'
    s.chords(0,A);s.chords(8,A2);s.chords(16,B);s.chords(24,'G | Gm6 | D/F# | A7sus4')
    s.part('koto','koto',-21.5,-.18,.22); s.part('cel','celesta',-31,.3,.35); s.part('shaku','shaku',-21.5,.12,.32,hp=250)
    s.part('flute','flute',-22.5,.12,.32,hp=250); s.part('arp','koto',-27.5,.38,.25); s.part('mbox','mbox',-24,.2,.4)
    s.part('kal','kalimba',-27.5,-.42,.22); s.part('str','strs',-29.5,-.1,.35,hp=160,lp=5000); s.part('vc','cello',-26.5,-.35,.3)
    s.part('bass','abass',-24,0,.08); s.part('pz','pizz',-28.5,.3,.25)
    s.part('tk','taiko',-26.5,.0,.3); s.part('wb','kit',-34,.45,.3); s.part('sh','kit',-37,-.5,.15,lp=9000); s.part('suzu','kit',-35,-.3,.4)
    m1='F#5 A5 ^B5:3 A5 F#5 E5 | B5:3 A5 ^F#5:4 | F#5 A5 B5:3 A5 F#5 E5 | A4:3 B4 ^D5:4 | F#5 A5 B5:2 D6:2 B5 A5 | A5:3 F#5 E5:2 F#5:2 | E5 F#5 B5:2 A5 F#5 E5:2 | ^D5:5 -:1 A4 B4'
    s.mel('koto',0,m1,86,leg=1.7); s.mel('cel',4,m1.split(' | ',4)[4],52,12,role='')
    m2='F#5 A5 ^B5:3 A5 F#5 E5 | B5:3 A5 ^F#5:3 A5 | B5 D6 ^B5:3 A5 F#5 E5 | E5:4 F#5:2 A5:2 | F#5 A5 ^B5:3 A5 F#5 E5 | B5:3 A5 B5 ^D6:3 | D6:2 B5:2 A5:2 E5:2 | D5:6 -:2'
    s.mel('shaku',8,m2,80)
    s.mel('flute',16,'B5:6 A5 B5 | ^A5:4 E6:4 | E6:3 C#6 A5:4 | B5:3 C#6 ^D6:4 | D6:3 B5 A5 G5 B5:2 | A5:3 B5 C#6:2 E6:2 | ^F#6:3 E6 D6:4 | B5:4 A5:3 -:1',74)
    s.mel('koto',16,'-:4 D5 G5 B5:2 | -:4 C#5 E5 A5:2 | -:4 E5 A5 C#6:2 | -:4 D5 F#5 A5:2 | -:4 D5 G5 B5:2 | -:4 E5 G5 A5:2 | -:4 A5 D6 F#6:2 | -:4 E5 C#5 A4:2',66,leg=1.8)
    s.mel('mbox',24,'F#5 A5 B5:6 | E5 G5 Bb5:6 | F#5 A5 D6:3 B5 A5 F#5 | E5:4 A4 B4 D5 E5',74,leg=1.5)
    s.mel('shaku',25,'-:5 ^D5 E5 G5 | A5:5 -:3 | -:8',64)
    s.mel('vc',8,'F#3:4 A3:4 | D4:6 C#4:2 | B3:4 D4:4 | C#4:4 E4:4 | D4:4 A3:4 | B3:6 D4:2 | E4:4 C#4:4 | D4:4 A3:4',66)
    s.mel('vc',16,'D4:6 C#4 B3 | C#4:4 A3:4 | A3:8 | F#3:4 A3:4 | B3:6 D4:2 | C#4:4 G3:4 | F#3:4 A3:4 | D4:4 C#4:4',68)
    s.mel('vc',24,'B3:8 | Bb3:8 | A3:8 | G3:4 A3:4',62)
    s.arp('kal',R(1,8),['0.2.3.2.','0.2.3.21'],58,57,4); s.arp('arp',R(9,16),['.12.321.','.12.32.1'],60,62,4)
    s.arp('kal',R(9,24),['0.213.2.','0.2.3123'],58,57,4); s.arp('arp',R(25,28),['0123....','0123....'],56,57,4)
    s.pad('str',R(9,28),58,57); s.pad('str',R(5,8),48,57)
    s.bass('bass',R(1,8),'R--.5-R.',78,38,vary='R--.5-a.'); s.bass('bass',R(9,24),'R--5R-5.',82,38,vary='R--5R-a.'); s.bass('bass',R(25,28),'R-------',78,38)
    s.stab('pz',R(9,16),['..x...x.','..x...xo'],60,62); s.stab('pz',R(17,24),['..x.o.x.','..x...xo'],64,62)
    s.perc('tk',R(1,8),['x.....o.........','x.....o...g.....'],56,66); s.perc('tk',R(9,24),['x.....o.x.....g.','x.....o.x...g.o.','x.....o.x.....g.','x..g..o.x.o.g.oo'],56,74)
    s.perc('tk',R(25,28),['x...............','x...............','x.......o.......','x...o...o.g.o.oo'],56,66)
    s.perc('wb',R(1,24),['....x.....o.x...','....x.....o.x.o.'],76,70,rr=0); s.perc('sh',R(9,24),['g.o.g.x.g.o.g.x.','g.o.g.x.g.o.gox.'],82,66,rr=0)
    s.perc('suzu',[0,8,16,24,20,12],['x...o...........'],83,72,rr=0)
    s.gliss('arp',15*8+5,3,[62,64,66,69,71,74,76,78,81,83],36,66)
    return s

def battle1():
    s=Track('battle1',132,44,swing=.56,key='G major'); s.target=-19; s.scale={7,9,11,2,4,0,6}
    A='G | Em7 | C | D | G | Em7 | Am7 D | G'
    s.chords(0,A);s.chords(8,A);s.chords(16,'C | D | Bm7 | Em | C | D | G | D');s.chords(24,'G | G7/F | C/E | Cm/Eb D7')
    s.chords(28,A);s.chords(36,'C | D | Bm7 | Em | C | D | Am7 | D')
    s.part('sham','shami',-20.5,-.2,.18,hp=150); s.part('fue','fue',-22.5,.18,.3,hp=350,lp=7500); s.part('oc','ocar',-22.5,.3,.3); s.part('koto','koto',-25.5,.4,.22)
    s.part('mar','marimba',-25.5,-.45,.2); s.part('comp','shami',-29,.45,.2,hp=200); s.part('str','strs',-27.5,-.15,.3,hp=180,lp=5500); s.part('cnt','celli',-26,-.3,.3)
    s.part('horn','horn',-27.5,-.25,.35); s.part('bass','abass',-22.5,0,.06); s.part('bp','bpizz',-27,.05,.12)
    s.part('tk','taiko',-22,0,.25); s.part('tk2','taiko',-26.5,.35,.25); s.part('rim','kit',-31,-.4,.2); s.part('kane','kit',-36,.5,.25,lp=8000); s.part('clap','kit',-32,-.15,.25); s.part('suzu','kit',-37,-.5,.3); s.part('cym','kit',-34,.2,.3,lp=9000)
    a='B4 D5 ^E5:3 D5 B4 A4 | !E5:3 D5 B4:3 D5 | E5 G5 A5:2 G5 E5 D5:2 | A4:3 B4 ^D5:4 | B4 D5 ^E5:3 D5 B4 A4 | !E5:3 D5 G5:3 A5 | A5 G5 E5:2 D5 B4 A4:2 | !G4:2 -:1 D5 !G5:2 -:2'
    s.mel('sham',0,a,90,leg=.9)
    s.mel('fue',8,'B5 D6 ^E6:3 D6 B5 A5 | E6:3 D6 B5:2 D6 E6 | ^G6:3 E6 G6:2 E6:2 | D6:2 E6 D6 A5:4 | B5 D6 ^E6:3 D6 B5 D6 | G6:3 E6 D6 B5 D6:2 | E6:2 D6 C6 A5 B5 D6:2 | B5 A5 ^G5:4 -:2',82)
    call='E5 E5 -:1 G5 E5:2 G5:2 | A5:3 F#5 ^D5:4'; call2='E5 E5 -:1 G5 A5:2 G5:2 | F#5:3 A5 ^D6:4'
    s.mel('sham',16,call,92);s.mel('fue',18,'F#6:2 D6:2 B5:2 D6:2 | ^E6:6 -:2',80);s.mel('sham',20,call2,94)
    s.mel('sham',22,'D5 E5 D5:2 B4 A4 G4:2 | !A4:3 -:5',92);s.mel('fue',22,'D6 E6 D6:2 B5 A5 G5:2 | !A5:3 -:5',80)
    s.mel('oc',24,'B5 D6 E6:2 -:4 | B5 D6 F6:2 -:4 | C6 E6 G6:2 -:4 | C6 Eb6 G6:2 F#6 D6 A5:2',84); s.mel('mar',24,'B4 D5 E5:2 -:4 | B4 D5 F5:2 -:4 | C5 E5 G5:2 -:4 | C5 Eb5 G5:2 F#5 D5 A4:2',88,role='')
    s.mel('sham',28,a,94,leg=.9); s.mel('fue',28,a,78,12,role='')
    s.mel('cnt',28,'D4:4 G4:4 | G4:4 E4:4 | C4:4 E4:4 | F#4:4 A4:4 | D4:4 B3:4 | E4:4 B4:4 | C5:4 F#4:4 | G4:4 D4:4',82)
    s.mel('horn',28,'G3:8 | B3:8 | C4:8 | A3:4 D4:4 | G3:8 | B3:8 | A3:4 D4:4 | B3:4 -:4',70)
    s.mel('oc',36,call,84,12); s.mel('koto',36,call,84,role=''); s.mel('sham',38,'F#5:2 D5:2 B4:2 D5:2 | ^E5:3 B4 E5:4',90); s.mel('oc',40,call2,84); s.mel('koto',40,call2,84,role='')
    s.mel('fue',40,'G5:4 E5:4 | A5:4 F#6:4',66)
    s.mel('fue',42,'E6 D6 C6:2 A5 C6 E6:2 | D6:2 A5:2 F#5 A5 -:2',82); s.mel('sham',42,'E5 D5 C5:2 A4 C5 E5:2 | D5:2 A4:2 F#4 A4 -:2',92,role='')
    s.mel('horn',36,'E4:4 G4:4 | F#4:4 D4:4 | D4:4 F#4:4 | G4:6 -:2 | E4:4 G4:4 | A4:4 F#4:4 | E4:4 C4:4 | D4:4 -:4',70)
    s.arp('mar',list(R(1,8))+list(R(9,16)),['0.12.132','0.12.321'],66,57,4,leg=.9); s.arp('mar',R(29,44),['0.12.132','0212.321'],66,57,4,leg=.9); s.arp('mar',R(17,24),['0121.121','01213.21'],64,60,3,leg=.9)
    s.arp('koto',R(9,16),['....3210','........'],62,62,4); s.arp('koto',R(29,36),['3.2.1.2.','4321....'],62,64,4)
    s.stab('comp',list(R(9,16))+list(R(29,44)),['..x..ox.','..x.o.x.'],70,57); s.stab('comp',R(17,24),['.o.x.o.x'],64,57)
    s.pad('str',list(R(9,24)),58,57); s.pad('str',R(29,44),62,57)
    s.bass('bass',list(R(1,24))+list(R(29,44)),'R.5R.R5.',86,31,.75,vary='R.5R.5a.'); s.bass('bass',R(25,28),'R...R...',84,31)
    s.bass('bp',list(R(9,24))+list(R(29,44)),'R...5...',80,43,.7)
    g=['X..o..x.x..o..x.','X..o..x.x.o.x.oo']; s.perc('tk',R(1,8),['X.....x.x.....o.','X.....x.x...x.o.'],66,82); s.perc('tk',list(R(9,23))+list(R(29,43)),g,50,88)
    s.perc('tk',[7,23,43],['X..x..X.oxoxXxXX'],66,88)
    s.perc('tk',R(25,28),['X.......X..xX.x.','X.......x.xxX.X.','X.......X..xX.x.','X...x...X.xxXxXX'],66,92)
    s.perc('tk2',list(R(9,24))+list(R(29,44)),['....o.gg....o.g.','....o.gg..g.o.og'],80,80); s.perc('tk2',R(25,28),['........g.o.g.oo'],80,82)
    s.perc('rim',R(1,44),['..x...x...x...x.','..x...x...x.o.xo'],37,74,rr=0); s.perc('kane',list(R(9,24))+list(R(29,44)),['x.oox.oox.oox.oo','x.oox.oox.oxo.x.'],67,62,rr=0)
    s.perc('clap',list(R(17,24))+list(R(37,44)),['....x.......x...','....x.......x.o.'],39,74,rr=0); s.perc('suzu',list(R(1,8))+list(R(25,28)),['x...o...x...o...'],83,66,rr=0)
    s.perc('cym',[8,16,28,36],['x...............'],49,58,rr=0)
    s.gliss('koto',27*8+5,3,[62,64,66,67,69,71,72,74,76,78],44,72)
    return s

def battle2():
    s=Track('battle2',144,48,key='D minor'); s.target=-19; s.scale={2,4,5,7,9,10,0}
    A='Dm Bb Bb Dm | Gm Dm | Dm Bb | A7 | Dm Bb Bb Dm | Gm F | Gm A | Dm'
    s.chords(0,'Dm | Dm | Bb | C'); s.chords(4,A); s.chords(12,'Dm Bb Bb Dm | Gm Dm | Bb F | A | Dm | Gm Bb | Gm A | Dm'); s.chords(20,'F | C | Dm7 | Bb | F/A | C | Gm7 | A')
    s.chords(28,A); s.chords(36,'Dm | Eb | Dm | Eb | Gm | Bb | A | A7'); s.chords(44,'Dm | Dm/C | Bb | A')
    s.part('sham','shami',-20.5,-.18,.18,hp=150); s.part('koto','koto',-25,.38,.22); s.part('shaku','shaku',-21.5,.15,.3,hp=250); s.part('fue','fue',-23.5,.2,.3,hp=350,lp=7000)
    s.part('ost','shami',-27.5,.42,.15,hp=120); s.part('vln','strf',-25,-.3,.3,hp=180,lp=6000); s.part('str','strs',-28,-.1,.3,hp=170,lp=5000)
    s.part('low','celli',-25,.25,.18); s.part('horn','horn',-25,-.28,.35); s.part('bass','abass',-22.5,0,.05); s.part('pz','pizz',-28,.3,.2); s.part('mar','marimba',-27.5,-.45,.2)
    s.part('tk','taiko',-21,0,.25); s.part('big','cbd',-26,.05,.3); s.part('tk2','taiko',-25,.35,.22); s.part('rim','kit',-32,-.4,.2); s.part('kane','kit',-37,.5,.25,lp=8000); s.part('sh','kit',-37,-.5,.1,lp=9000); s.part('cym','kit',-33.5,.2,.3,lp=9000)
    a='F5 A5 ^Bb5:3 A5 F5 E5 | !Bb5:3 A5 F5:4 | F5 A5 ^D6:3 Bb5 A5 F5 | E5:3 C#5 E5:2 A5:2 | F5 A5 ^Bb5:3 A5 F5 E5 | !Bb5:3 D6 C6:2 A5:2 | Bb5:2 A5 G5 E5:2 C#5:2 | !D5:3 A4 !D5:4'
    os=['D4 D4 F4 D4 A4 D4 Bb4 A4','D4 D4 F4 D4 A4 G4 F4 E4','D4 D4 F4 D4 Bb4 D4 A4 F4','C4 C4 E4 C4 G4 C4 A4 G4']
    s.mel('sham',0,' | '.join(os),84,role=''); s.mel('shaku',2,'-:8 | -:4 ^E5 G5 A5 C6',70)
    s.mel('sham',4,a,92,leg=.9); s.mel('koto',8,' | '.join(a.split(' | ')[4:]),76,12,role='')
    s.mel('shaku',12,'F5 A5 ^Bb5:2 D6 Bb5 A5 F5 | Bb5:3 A5 F5:2 A5:2 | D6 E6 ^F6:3 E6 D6 C6 | A5:4 C#6:2 E6:2 | ^F6:3 E6 D6:2 A5:2 | Bb5 C6 ^D6:3 C6 Bb5 A5 | G5 A5 Bb5:2 A5 G5 E5:2 | ^D5:6 -:2',86)
    b='A5:3 C6 ^F6:4 | E6:3 D6 C6:4 | A5:3 C6 D6:4 | D6:3 C6 Bb5:4 | A5:3 C6 F6:2 G6:2 | G6:3 E6 C6:4 | D6:3 Bb5 G5:2 Bb5:2 | A5:4 C#6:2 E6:2'
    s.mel('fue',20,b,80); s.mel('vln',20,b,76,-12,role='')
    s.mel('sham',28,a,96,leg=.9); s.mel('shaku',28,a,80,role='')
    s.mel('horn',28,'A3:2 Bb3:4 A3:2 | D4:4 A3:4 | A3:4 F4:4 | E4:4 C#4:4 | A3:2 D4:6 | D4:4 F4:4 | G4:4 E4:4 | F4:4 D4:4',82)
    c='A5 A5 -:1 D6 A5:2 F5:2 | G5 G5 -:1 Bb5 G5:2 Eb5:2 | A5 D6 F6:2 D6 A5 F5:2 | G5 Bb5 Eb6:2 Bb5 G5 Eb5:2 | D6:3 Bb5 G5:4 | F6:3 D6 Bb5:4 | E6:3 C#6 A5:2 C#6:2 | !E6:2 -:6'
    s.mel('sham',36,c,92); s.mel('shaku',40,' | '.join(c.split(' | ')[4:]),84,role='')
    s.mel('horn',40,'G3:4 D4:4 | F4:4 D4:4 | E4:4 C#4:4 | !A3:2 -:6',84)
    s.mel('sham',44,'D4 D4 F4 D4 A4 D4 Bb4 A4 | C4 C4 F4 C4 A4 G4 F4 E4 | Bb3 Bb3 D4 Bb3 F4 Bb3 G4 F4 | A3 A3 C#4 A3 E4 G4 A4 -',86,role='')
    s.mel('horn',44,'F4 A4 D5:3 A4 F4 D4 | A4:4 F4:4 | D4 F4 Bb4:3 A4 F4 D4 | E4:4 A3:4',84)
    s.arp('ost',list(R(5,12))+list(R(29,36)),['00210120'],60,50,3,leg=.7); s.arp('ost',R(13,20),['0021012001200210'],56,50,3,leg=.7)
    s.arp('mar',list(R(13,28)),['0.12.132','0121.321'],64,57,4,leg=.9); s.arp('koto',R(21,28),['01232123','01233210'],62,60,4); s.arp('koto',R(29,36),['....3210','........'],66,65,4)
    s.stab('pz',R(21,28),['..x...x.','..x.o.x.'],66,60); s.stab('low',list(R(5,20))+list(R(29,40)),['x.xx.x.x','x.xx.xx.'],78,43,2,leg=.55,strum=0); s.stab('low',R(41,44),['x-x-x-x-'],80,43,2,leg=.7,strum=0)
    s.pad('str',list(R(13,40)),60,57); s.pad('str',R(41,48),66,57)
    s.bass('bass',list(R(5,20))+list(R(29,44)),'RR.R.R5R',86,33,.7,vary='RR.R.5aR'); s.bass('bass',R(21,28),'R-.55-R.',84,33,.85,vary='R-.55-a.'); s.bass('bass',list(R(1,4))+list(R(45,48)),'R-.R..R.',86,33)
    g=['X..xo.x.X..xo.x.','X..xo.x.X.xxo.xo','X..xo.x.X..xo.x.','X..xo.x.XxxoXxoo']
    s.perc('tk',list(R(1,20))+list(R(29,40)),g,48,88); s.perc('tk',R(21,28),['X.....x.x...o...','X.....x.x...o.oo'],56,80); s.perc('tk',R(41,43),['X.xxX.xxX.xxX.xx'],56,90); s.perc('tk',[43],['X...x.xxX.xxXxXX'],56,94); s.perc('tk',R(45,48),g,48,88)
    s.perc('big',list(R(5,20))+list(R(29,44)),['x.......x.......','x.......x.....o.'],54,80); s.perc('big',R(45,48),['x...............'],54,86)
    s.perc('tk2',list(R(13,20))+list(R(29,40)),['..gg..o...gg..o.','..gg..o...gg.goo'],70,84); s.perc('rim',R(1,48),['....x.......x...','....x..o....x.o.'],37,82,rr=0)
    s.perc('kane',list(R(5,20))+list(R(29,44)),['x.o.x.oox.o.x.oo'],68,60,rr=0); s.perc('sh',list(R(5,40)),['g.x.g.x.g.x.g.xo'],82,66,rr=0); s.perc('cym',[4,20,28,36,44],['x...............'],49,58,rr=0)
    return s

def boss():
    s=Track('boss',160,40,key='E minor'); s.target=-19; s.scale={4,6,7,9,11,0,2}
    A='Em C C Em | Am Em | Em C | B | Em C C Em | Am G | F B | Em'
    s.chords(0,'Em | Em | F | Em'); s.chords(4,A); s.chords(12,'Em | F | Em | F | Am | C | F | B'); s.chords(20,'Em | F | Em | F'); s.chords(24,A); s.chords(32,'C | D | Em | Em | C | D | F | B')
    s.part('horn','horn',-21.5,-.15,.32); s.part('brs','brass',-26,.2,.3,lp=6000); s.part('sham','shami',-23.5,.25,.15,hp=150); s.part('shaku','shaku',-21.5,.12,.32,hp=250); s.part('fue','fue',-23,.2,.3,hp=350,lp=7000)
    s.part('cel','celli',-23,-.25,.15); s.part('bs','basses',-23.5,.1,.12); s.part('trem','trem',-28.5,-.2,.3,hp=180,lp=5000); s.part('str','strf',-26,-.35,.3,hp=180,lp=5500); s.part('koto','koto',-26,.42,.2)
    s.part('tk','taiko',-18.5,0,.25); s.part('big','cbd',-23,.05,.35); s.part('tk2','taiko',-23.5,.35,.22); s.part('tk3','taiko',-24.5,-.38,.22); s.part('rim','kit',-31,-.4,.2); s.part('kane','kit',-37,.5,.25,lp=8000); s.part('cym','kit',-32.5,.2,.35,lp=9000); s.part('bell','tubb',-32,0,.45,lp=650)
    a='G4 B4 !C5:3 B4 G4 F#4 | !C5:3 B4 G4:4 | G4 B4 !E5:3 C5 B4 G4 | F#4:3 G4 F#4:2 D#4:2 | G4 B4 !C5:3 B4 G4 F#4 | !C5:3 E5 D5:2 B4:2 | C5:2 A4 C5 B4:2 D#5:2 | !E5:6 -:2'
    s.mel('horn',4,a,96); s.mel('sham',4,a,88,role='')
    s.mel('shaku',12,'B5:3 C6 ^B5:4 | C6:3 B5 A5:4 | B5 ^E6:3 B5:2 G5:2 | A5:3 C6 ^F6:4 | E6:3 C6 A5:4 | ^G6:3 E6 C6:4 | F6:2 E6 C6 A5:2 C6:2 | B5:4 D#6:2 F#6:2',88)
    r='E3 E3 F3:2 E3 -:3 | F3 F3 A3:2 F3 -:3 | E3 E3 F3:2 G3:2 E3:2 | F3 A3 C4:2 B3:4'
    s.mel('horn',20,r,100,role=''); s.mel('brs',20,r,92,role='')
    s.mel('horn',24,a,98); s.mel('brs',24,a,84,role=''); s.mel('sham',24,a,90,role='')
    s.mel('fue',24,'B5:2 C6:4 B5:2 | A5:4 B5:4 | B5:4 G5:4 | D#6:4 F#6:4 | E6:4 G6:4 | E6:4 D6:4 | C6:4 B5:4 | ^E6:6 -:2',80)
    c='E5 G5 !C6:3 B5 G5 E5 | A5:3 F#5 D5:4 | G5 B5 !E6:3 D6 B5 G5 | B5:6 -:2 | !E6:3 D6 C6:2 G5:2 | D6:3 C6 A5:2 F#5:2 | A5 C6 !F6:3 E6 C6 A5 | B5:4 -:4'
    s.mel('shaku',32,c,88); s.mel('str',32,c,88,-12,role=''); s.mel('sham',32,c,88,-12,role='')
    s.mel('horn',32,'G4:4 E4:4 | F#4:4 A4:4 | G4:4 B4:4 | E4 G4 B4:2 E5:4 | G4:4 E4:4 | F#4:4 A4:4 | A4:4 C5:4 | D#5:4 B4:4',90)
    ost=['R.RR8.RR','R.RR5.8R']
    s.bass('cel',list(R(1,20))+list(R(25,40)),'R.RR8RR5',92,40,.6,vary='R.RR8R5a'); s.bass('bs',list(R(1,40)),'R..R..R.',92,28,.7,vary='R..R.RR.')
    s.pad('trem',list(R(1,20))+list(R(25,40)),66,55); s.stab('str',list(R(5,20))+list(R(25,32)),['..X..X..','..X..X.x'],80,59,3,leg=.6,strum=0)
    s.stab('brs',R(33,40),['X..x..x.'],84,57,3,leg=.8,strum=0); s.arp('koto',list(R(13,20))+list(R(33,40)),['0123012301230123','0123432101234321'],62,59,4,leg=1.3)
    g=['X..xX.x.X..xX.xx','X..xX.x.X.xxX.xx','X..xX.x.X..xX.xx','X.xxX.xxX.xXxXXX']
    s.perc('tk',R(1,20),g,45,96); s.perc('tk',R(25,40),g,45,98); s.perc('tk',R(21,24),['X.x.X...X.xxX.XX','X.x.X...xxXxxxXx','X.x.X...X.xxX.XX','X.xxX.xxXxXxXXXX'],60,102)
    s.perc('big',list(R(1,40)),['X.......x.......','X.......x...x...'],56,96); s.perc('tk2',list(R(5,40)),['..oo..x...oo..x.','..oo..x...ooo.xo'],74,88); s.perc('tk3',list(R(13,40)),['g.g.x.g.g.g.x.gg'],84,84)
    s.perc('rim',R(1,40),['....X.......X...','....X.......X.xo'],37,88,rr=0); s.perc('kane',list(R(5,20))+list(R(25,40)),['x.o.x.o.x.o.x.oo'],68,62,rr=0); s.perc('cym',[0,4,12,20,24,32],['x...............'],49,62,rr=0)
    s.mel('bell',0,'E3:8',84,role=''); s.mel('bell',20,'E3:8 | F3:8 | E3:8 | F3:8',80,role='')
    return s

def summon():
    s=Track('summon',80,8,key='D major'); s.target=-19.5; s.scale={2,4,6,9,11,7,1}
    s.chords(0,'Dadd9 | Bm7 | G | Asus4 A | Bb | C | D | A7sus4')
    s.part('cel','celesta',-22,.15,.45); s.part('mbox','mbox',-26,-.2,.45); s.part('shaku','shaku',-24.5,-.15,.4,hp=250); s.part('harp','harp',-24.5,-.3,.3); s.part('koto','koto',-26,.38,.3)
    s.part('choir','choir',-25,0,.4,hp=150,lp=5000); s.part('str','strs',-27,.1,.35,hp=150,lp=5000); s.part('bass','bpizz',-26,0,.2); s.part('vc','cello',-27.5,.2,.3); s.part('tk','taiko',-27,0,.4); s.part('suzu','kit',-36,.4,.5,lp=9000)
    m='F#5 A5 B5:3 A5 F#5 E5 | B5:3 A5 F#5:4 | B5 D6 E6:3 D6 B5 A5 | E6:6 -:2 | D6:3 F6 D6:4 | E6:3 G6 E6:4 | F#6:6 E6 D6 | A5:4 -:4'
    s.mel('cel',0,m,80,leg=1.6); s.mel('mbox',4,' | '.join(m.split(' | ')[4:]),70,role='',leg=1.6)
    s.mel('shaku',4,'F5:6 G5 A5 | G5:6 A5 B5 | A5:8 | -:8',74); s.mel('vc',0,'D3:8 | D3:4 F#3:4 | G3:8 | A3:4 C#4:4 | D4:8 | C4:4 E4:4 | D4:8 | D4:4 G3:4',68)
    s.arp('harp',R(1,8),['0123432101234321','0123454321232101'],62,50,4,leg=2.5); s.arp('koto',R(3,8),['..4.3.5...4.3.2.'],56,62,4,leg=2)
    s.pad('choir',R(1,8),66,57); s.pad('str',R(3,8),60,57); s.bass('bass',R(1,8),'R-----5.',80,38); s.perc('tk',R(1,8),['x.o.............'],56,64); s.perc('tk',[7],['........g.g.o.ox'],56,66)
    s.perc('suzu',R(1,8),['x...............','........o.......'],83,66,rr=0)
    s.gliss('harp',3*8+5,3,[69,71,73,74,76,78,81,83,85,86],38,66)
    return s

def victory():
    s=Track('victory',150,2,tail=1.25,key='G major',loop=False); s.target=-16.5; s.scale={7,9,11,2,4,0,6}
    s.dur=17*s.e; s.bars=3; s.ch=[None]*3
    s.chords(0,'G C | D G | G')
    s.part('brs','brass',-18.6,-.12,.25,lp=8000); s.part('fue','fue',-19.5,.18,.3,hp=350); s.part('sham','shami',-21,-.3,.2,hp=150); s.part('koto','koto',-23,.35,.3); s.part('horn','horn',-24.5,-.3,.3); s.part('str','strf',-24,.15,.3,hp=160)
    s.part('gl','glock',-28,.3,.4); s.part('bass','abass',-22,0,.05); s.part('tk','taiko',-19,0,.25); s.part('big','cbd',-22,0,.3); s.part('cym','kit',-27,.2,.4,lp=10000); s.part('suzu','kit',-29,-.4,.35); s.part('clap','kit',-29,.1,.25)
    # the motif of the game, run upwards: two hops, a pounce, and a big landing on the high tonic
    s.mel('fue',0,'B5 D6 E6:2 G6:2 E6 G6 | F#6 F#6 A6:2 !B6:4 | !G6:7 -',92,leg=.9); s.mel('brs',0,'B4 D5 E5:2 G5:2 E5 G5 | A5 A5 F#5:2 !B5:4 | !G5:7 -',100,leg=.85); s.mel('sham',0,'B4 D5 E5:2 G5:2 E5 G5 | A5 A5 F#5:2 !B5:4 | !G5:4 -:4',100,role='')
    s.mel('horn',0,'G3:4 E4:4 | F#4:4 G4:4 | B4:7 -',90); s.mel('gl',0,'-:4 G5:2 E5 G5 | A5 A5 F#5:2 B5:2 D6 B5 | G6:7 -',74,role='')
    for u,ks in((0,[55,59,62]),(4,[52,55,60]),(8,[54,57,62]),(12,[55,59,62]),(16,[55,59,62,67])):
        for k in ks: s.note('str',u,3.7 if u<16 else 7,k,88)
    for u,k in((0,43),(2,50),(4,48),(6,43),(8,50),(10,45),(12,43),(14,38),(16,31)): s.note('bass',u,1.8 if u<16 else 7,k,96)
    s.gliss('koto',12.6,3.4,[62,64,67,69,71,74,76,79,81,83,86,88],56,92)
    for q,k in enumerate([55,59,62,67,71,74,79]): s.note('koto',16+q*.09,8,k,98)
    s.perc('tk',[0],['X...X.x.X...X.x.'],66,98); s.perc('tk',[1],['X.X.X...XxxxXXXX'],66,102); s.perc('tk',[2],['X...............'],66,106); s.perc('big',[0,1,2],['X...............'],60,104); s.perc('big',[1],['........X.......'],60,100)
    s.perc('tk',[2],['......X.X.......'],66,92)
    s.perc('cym',[2],['X...............'],49,92,rr=0); s.perc('cym',[0],['o...............'],49,70,rr=0); s.perc('suzu',[0,1],['x.o.x.o.x.o.x.o.'],83,84,rr=0); s.perc('suzu',[2],['XxxxxxooooooggGg'.replace('G','g')],83,92,rr=0); s.perc('clap',[0,1],['....x.......x...'],39,90,rr=0)
    return s

def defeat():
    s=Track('defeat',72,1,tail=1.05,key='D minor',loop=False); s.target=-18; s.scale={2,4,5,7,9,10,0}
    s.dur=7.2*s.e; s.bars=2; s.ch=[None]*2; s.chords(0,'Gm Dm | Dm')
    s.part('shaku','shaku',-18.5,.05,.4,hp=200,lp=4500); s.part('str','strs',-25,-.1,.4,hp=110,lp=2500); s.part('vc','cello',-24,-.25,.35,lp=3000); s.part('koto','koto',-25,.25,.4,lp=3000)
    # the same motif, let go: the pounce falls step by step to the low tonic and droops
    for u,d,k,v in((0,1.35,70,78),(1.4,.75,69,70),(2.2,1.1,65,70),(3.4,.7,64,60)): s.note('shaku',u,d,k,v,th=0,tv=0); 
    s.note('shaku',4.2,3.1,62,66,'drop',th=0,tv=0)
    s.lint+=[(0,1,70,'shaku'),(1.4,1,69,'shaku'),(2.2,1,65,'shaku'),(3.4,1,64,'shaku'),(4.2,3,62,'shaku')]
    for u,d,ks in((0,2.2,(55,58,62)),(2.2,2.0,(53,57,62)),(4.2,3.0,(50,53,57))):
        for k in ks: s.note('str',u,d,k,60,'sus')
    for u,d,k in((0,2.1,43),(2.2,1.9,45),(4.2,3.0,38)): s.note('vc',u,d,k,64)
    for u,k,v in((4.3,57,56),(4.75,53,50),(5.3,50,44)): s.note('koto',u,4,k,v)
    return s
ALL=dict(home=home,battle1=battle1,battle2=battle2,boss=boss,summon=summon,victory=victory,defeat=defeat)
if __name__=='__main__':
    for n in sys.argv[1:] or ALL: ALL[n]().build()
