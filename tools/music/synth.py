"""Small sampled-instrument renderer: note events -> stereo stem, block exact, no built-in effects."""
import numpy as np, ctypes
import fluidsynth as F
SR=48000; BLK=64
R3='/usr/share/sounds/sf2/FluidR3_GM.sf2'; MS='/usr/share/sounds/sf2/MuseScore_General_Full.sf2'
_s=None;_id={}
def synth():
    global _s
    if _s is None:
        _s=F.Synth(gain=0.4,samplerate=float(SR))
        _s.setting('synth.reverb.active',0); _s.setting('synth.chorus.active',0)
        _s.setting('synth.polyphony',256)
        try:_s.setting('synth.dynamic-sample-loading',1)
        except Exception:pass
        _id['R']=_s.sfload(R3); _id['M']=_s.sfload(MS)
    return _s
def render(inst,events,n,chans=1,setup=None):
    """inst=(font,bank,prog); events=[(sample,chan,kind,a,b)]; returns float32 (n,2)"""
    s=synth()
    F.fluid_synth_system_reset(s.synth)
    for c in range(chans):
        s.program_select(c,_id[inst[0]],inst[1],inst[2])
        s.cc(c,7,110); s.cc(c,11,127); s.cc(c,10,64); s.cc(c,91,0); s.cc(c,93,0); s.pitch_bend(c,0)
    order={'off':0,'bend':1,'cc':2,'on':3}
    ev=sorted(events,key=lambda e:(e[0]//BLK,order[e[2]]))
    out=[];pos=0
    for t,c,k,a,b in ev:
        t=max(0,int(t)//BLK*BLK)
        if t>=n:break
        if t>pos: out.append(s.get_samples(t-pos)); pos=t
        if k=='on': s.noteon(c,int(a),int(max(1,min(127,b))))
        elif k=='off': s.noteoff(c,int(a))
        elif k=='bend': s.pitch_bend(c,int(max(-8192,min(8191,a))))
        elif k=='cc': s.cc(c,int(a),int(b))
    if n>pos: out.append(s.get_samples(n-pos))
    return np.concatenate(out).reshape(-1,2).astype(np.float32)/32768
