# The voices: animal -> ([takes], longest time in seconds). Read by mksounds.py. Take 1 = the call, the last take = the strong one.
HIGH={'fox','cat','mouse','hamster','chick','bat','squirrel','otter','snake','parrot','axo','tiger','peng'}
def meow(n,ss=0,t=None,dn=1.8):return L(f'CAT:{n}.wav',ss,t,1,dn,260)
def dogb(i=2):return L(f'DOG:Dog Bark{" "+str(i) if i else ""}.wav',0,None,1,1.5,180)
rat=lambda k='Attack':L(f'Z:-11/squeaky-rat/qubodupSqueakyRat/qubodupSqueakyRat/qubodupSqueakyRat{k}.flac',0,None,1,0,500)
pea=lambda:L('Z:-11/peacock-scream/peacockscream.flac',0,None,1,0,300)
sheepb=lambda:L('Z:-9/sheep-baa/sheep_baa.flac',0,None,1,0,140)
growl=lambda ss=.2,t=1:L('VX:wolf_growl.ogg',ss,t,1,1.3,120)
bear=lambda i:L(f'Z:-9/bear-growls/bear/flac/bear_0{i}.flac',0,None,1,1.4,120)
goril=lambda:L('Z:-9/gorilla-sounds/gorilla/flac/gorilla_roar.flac',0,None,1,0,120)
sad=lambda ss,t:L('DOG:Sad Dog.wav',ss,t,1,1.8,330)
def cat_down(n,r,hz,d,ss=0,t=None):return rough(P(fade(meow(n,ss,t),.02,.12),r),hz,d)
def quack(t,f,seed,g=1):  # reed-like voice cut from a real sheep, through the bill of a duck
    s=sheepb();s=s[int(.25*SR):int((.25+t*1.9)*SR)];s=P(s,1.9);v=throat(t,[f*.9,f*1.12,f*.8],[(1050,260,1),(1950,350,.75),(2900,500,.35)],.1,.03,seed,.75);n=min(len(s),len(v));x=v[:n]+fmt(s[:n],[(1100,300,1),(2000,400,.8)],.05)*.45;return fade(x,.008,t*.45)*g
def honk(t,r,seed=1):
    x=pea();x=P(x[int(.12*SR):int((.12+t*r)*SR)],[r*.86,r*1.08,r*.94]);return fade(rough(fmt(x,[(620,260,1),(1250,380,.9),(2300,600,.35)],.2),58,.45,seed),.012,t*.4)
def hoot(t,f,seed=1,br=.05):
    x=tone(t,[f*.95,f*1.03,f,f*.93],[1,.3,.12,.05,.02],seed,.003)+nz(t,250,1400,seed)*br;return E(x,[(0,0),(.05,.8),(t*.45,1),(t*.8,.6),(t,0)])
def blub(t,a,b,seed=1):return E(tone(t,[a,b],[1,.25,.08],seed,.01),[(0,0),(.012,1),(t*.5,.7),(t,0)])
def whine(a,b,r,g=1):return fade(P(sad(a,b),r),.03,.12)*g
VOICE={
'fox':([lambda:M((rough(P(L('VX:wolf_bark.2.ogg',0,None,1,1.3,250),1.42),64,.35),.95,0),(rough(P(L('VX:wolf_hurt.1.ogg',0,None,1,0,350),[1.0,1.22,.98]),72,.5),1,.24)),
 lambda:rep(rough(P(L('VX:wolf_hurt.1.ogg',0,.3,1,0,350),1.35),80,.55),[0,.13,.25,.4],[.8,1,.9,.7],[1,1.12,1.05,.94]),
 lambda:M((rough(P(L('VX:wolf_death.ogg',0,None,1,0,350),[1.25,1.45,1.2,1.0]),86,.6,3),1,0),(nz(.5,1500,6000)*np.linspace(1,0,int(.5*SR)),.05,.05))],1),
'tiger':([lambda:sat(M((cat_down('Food Time 5',.44,31,.62,0,.5),1,0),(P(bear(2),.95),.55,.08),(nz(.7,250,1800)*np.hanning(int(.7*SR)),.12,.1)),2.2),
 lambda:fade(rough(P(L('DG:dog-snarl.flac',0,None,1,1.2,120),.82),30,.35),.03,.1),
 lambda:sat(M((cat_down('Food Time 13',.4,27,.7,.03,.48),1,0),(P(goril(),.9),.6,.03),(P(bear(1),.8),.45,.1)),2.6)],1.1),
'dragon':([lambda:room(sat(M((P(L('Z:-9/cc0-deep-monster-roar/monster_roar.wav',.35,1.4,1,0,150),[1.35,1.6,1.3]),1,0),(P(pea(),[.5,.62,.44]),.5,.05),(P(L('O:bubbles-2.mp3'),.7),.3,.2)),1.8),.3,.2),
 lambda:room(M((fade(P(L('Z:-9/camel-groan/camel/flac/camel_02.flac',6.4,1.25,1,1.2),[1.0,1.25,1.5]),.05,.2),1,0),(P(L('O:bubbles-1.mp3',0,.8),.8),.4,.1)),.25,.2),
 lambda:room(sat(M((P(L('Z:-9/cc0-deep-monster-roar/monster_roar.wav',.2,1.8,1,0,150),[1.1,1.75,1.4]),1,0),(P(pea(),[.42,.7,.4]),.7,.12),(nz(.9,400,4500)*np.hanning(int(.9*SR)),.22,.15)),2.4),.3,.25)],1.1),
'wolf':([lambda:E(RB(L('PZ:petz_wolf_howl.ogg',.15,3.6,1,1.2,250),1,3.2),[(0,0),(.06,.7),(.4,1),(.9,.8),(1.1,0)]),
 lambda:M((growl(.3,.75),.6,0),(P(L('VX:wolf_bark.1.ogg',0,None,1,1.2,150),.78),1,.42)),
 lambda:fade(L('PZ:petz_wolf_moaning.ogg',.35,1.05,1,1.2,220),.03,.12)],1.1),
'lion':([lambda:sat(M((P(bear(2),.72),1,0),(cat_down('Food Time 5',.29,24,.75,0,.33),.9,0),(P(goril(),.75),.5,.06),(nz(1,200,1500)*np.hanning(int(SR)),.16,0)),2.4),
 lambda:rep(sat(M((P(goril()[:int(.45*SR)],.72),1),(P(L('DG:dog-grumble.flac',0,.4),.7),.8)),2),[0,.42],[1,.8]),
 lambda:sat(M((P(bear(1),.62),1,0),(cat_down('Food Time 13',.27,22,.8,0,.32),1,.02),(P(L('Z:-9/cc0-deep-monster-roar/monster_roar.wav',.4,1.3,1,0,160),1.15),.6,0)),2.8)],1.1),
'raven':([lambda:fade(rough(P(L('Z:-10/crow-caw/crow_caw.wav',0,None,1,1.3,300),[.78,.72,.66]),46,.45),.01,.1),
 lambda:rep(fade(rough(P(L('Z:-10/crow-caw/crow_caw.wav',.05,.24,1,1.3,300),.7),30,.8),.01,.05),[0,.3,.58],[1,.85,.7],[1,.93,.88]),
 lambda:M((rough(P(L('Z:-10/crow-caw/crow_caw.wav',0,None,1,1.3,300),[.66,.8,.6]),52,.55),1,0),(P(L('O:wing_flap-2.mp3'),1),.35,.35))],1),
'bear':([lambda:sat(P(bear(2),.9),1.6),lambda:fade(M((P(L('DG:dog-grumble.flac',0,None,1,1.2),.68),1),(L('C1:nose.ogg'),.35,.62)),.02,.08),lambda:sat(M((P(bear(1),.86),1,0),(P(bear(2),.78),.6,.12)),2)],1.1),
'crane':([lambda:room(rough(fmt(P(pea(),[.92,1.05,.98]),[(850,300,1),(1700,400,.7),(2600,500,.35)],.2),27,.8,4),.2,.15),
 lambda:rep(fade(rough(P(pea()[int(.2*SR):int(.42*SR)],1.05),30,.7),.01,.06),[0,.26,.5],[.9,1,.8]),
 lambda:room(M((rough(P(pea(),[.8,1.12,1.0,.9]),29,.85,6),1,0),(rough(P(pea(),[1.0,1.18,1.1]),34,.7,8),.45,.16)),.25,.2)],1),
'snake':([lambda:M((E(L('AMB:RattleSnake.ogg',.3,.95,1,0,700),[(0,0),(.12,.7),(.6,1),(.95,0)]),.75,0),(E(nz(.55,1800,9000,4),[(0,0),(.1,1),(.35,.6),(.55,0)]),.45,.3)),
 lambda:E(M((nz(.5,1300,8500,8),1),(P(L('C2:breath_02.ogg'),1.2),.6)),[(0,0),(.05,1),(.2,.55),(.32,.8),(.5,0)]),
 lambda:M((E(L('AMB:RattleSnake.ogg',1.6,.85,1,0,700),[(0,1),(.5,.9),(.85,0)]),.7,0),(P(L('Z:-9/small-dino-raspy-calls/small_dino_raspy_calls.mp3',.02,.5,1,0,300),[1.0,1.3]),.75,.12))],1),
'panda':([lambda:rough(P(meow('Food Time 11',.02,.5),[1.28,1.45,1.2]),15,.75,2),lambda:rep(fade(P(meow('Food Time 11',.05,.16),1.35),.008,.05),[0,.13,.26,.4],[.8,1,.9,.75],[1,1.1,1.04,.92]),
 lambda:M((rough(P(L('BABY:Squeal.ogg',.1,1,1,1.6,400),1.3),17,.55),.8,0),(P(L('C1:nose.ogg'),1.2),.5,.55))],.9),
'owl':([lambda:room(M((hoot(.24,345,1),.8,0),(hoot(.5,360,2),1,.34)),.3,.16),lambda:fade(rough(throat(.3,[700,860,620],[(1300,500,1),(2300,700,.7)],.5,.03,4),52,.6),.01,.1),
 lambda:room(M((hoot(.16,350,3),.7,0),(hoot(.16,355,4),.8,.2),(hoot(.55,372,5,.09),1,.42)),.3,.2)],1.05),
'deer':([lambda:fade(P(L('BABY:Bleat.ogg',.05,.75,1,1.5,350),[1.5,1.7,1.4]),.02,.09),lambda:fade(P(L('BABY:Mwa.ogg',.1,.7,1,1.7,350),1.6),.02,.08),lambda:rep(fade(P(L('BABY:Bleat.ogg',.1,.5,1,1.5,350),1.62),.015,.08),[0,.33],[.85,1],[1,1.12])],.85),
'otter':([lambda:rep(fade(P(rat('Attack'),[.72,.95,.8]),.006,.04),[0,.2,.38],[.8,1,.9],[1,1.1,.95]),lambda:fade(P(rat('Death'),[.62,.8,.66]),.01,.08),
 lambda:M((rep(fade(P(rat('Pain'),.85),.004,.03),[0,.1,.2,.3,.42],[.7,.8,1,.9,.8]),1),(P(L('WAT:splash_05.ogg',0,.5),1.1),.3,.36))],.8),
'capy':([lambda:M((rep(fade(P(rat('Death')[:int(.2*SR)],.5),.01,.07),[0,.24],[.8,1],[.95,1.08]),1),(L('Z:-9/cat-purr-meow/cat_purractive_loop.wav',.2,.7,1,0,150),.5,0)),lambda:M((fade(P(L('DG:dog-grumble.flac',0,.5,1,1.2),1.05),.02,.12),1),(P(rat('Pain'),.5),.35,.34)),
 lambda:fade(P(rat('Death'),[.42,.62,.5,.42]),.01,.1)],.8),
'cat':([lambda:fade(meow('Food Time 5',0,.95),.015,.1),lambda:fade(meow('Food Time 11',.02,.56),.015,.07),lambda:fade(P(meow('Food Time 10',.04,.85),[.92,1.04,.9]),.015,.1)],.95),
'bunny':([lambda:M((fade(P(L('VX:rabbit_hurt.2.ogg',0,None,1,0,300),1.1),.004,.04),1,0),(fade(P(L('VX:rabbit_hurt.1.ogg',0,None,1,0,300),1.22),.004,.05),.95,.17)),lambda:rep(P(L('VX:rabbit_random.2.ogg',0,None,1,0,300),1.1),[0,.16],[1,.8]),
 lambda:M((P(L('VX:rabbit_death.1.ogg',0,None,1,0,250),1.15),1,0),(L('I:impactSoft_medium_001.mp3'),.6,.3),(L('I:impactSoft_medium_002.mp3'),.5,.42))],.8),
'axo':([lambda:M((fade(P(L('VX:axolotl2.ogg',.3,.6,1,1.6,700),.72),.01,.1),1,0),(L('WAT:bubble_01.ogg'),.35,.18)),lambda:M((blub(.09,420,900,1),.8,0),(blub(.09,520,1200,2),1,.13),(blub(.13,460,1500,3),.8,.26)),
 lambda:M((fade(P(L('VX:axolotl_hurt.ogg',.5,.5,1,1.6,500),.8),.01,.1),1,0),(P(L('O:bubbles-3.mp3',0,.6),1),.4,.1))],.75),
'peng':([lambda:M((fade(L('Z:-9/penguin-sounds/penguin/flac/penguin_01.flac'),.01,.05),1,0),(fade(P(L('Z:-9/penguin-sounds/penguin/flac/penguin_02.flac'),1),.01,.06),1,.42)),lambda:fade(L('Z:-9/penguin-sounds/penguin/flac/penguin_02.flac'),.01,.08),
 lambda:rep(fade(rough(L('Z:-9/penguin-sounds/penguin/flac/penguin_01.flac',0,.3),36,.5),.01,.05),[0,.22,.43],[.8,.9,1],[1,1.08,1.2])],.95),
'hedge':([lambda:fade(L('Z:-9/hedgehog-examples/felischaus_hedgehogexamples/ex5.mp3',.0,.62,1,1.5,250),.02,.08),lambda:fade(L('Z:-9/hedgehog-examples/felischaus_hedgehogexamples/ex4.mp3',.1,.32,1,1.6,300),.01,.08),
 lambda:M((fade(L('Z:-9/hedgehog-examples/felischaus_hedgehogexamples/ex4.mp3',.1,.32,1,1.6,300),.01,.06),1,0),(fade(L('Z:-9/hedgehog-examples/felischaus_hedgehogexamples/ex5.mp3',1.75,.6,1,1.4,250),.02,.1),.9,.26))],.85),
'tanuki':([lambda:M((whine(.86,.42,.8),1,0),(rep(fade(P(L('VX:wolf_hurt.2.ogg',0,.12,1,0,300),.72),.005,.04),[0,.1,.2],[1,.9,.7]),.8,.42)),lambda:fade(rough(P(L('VX:wolf_hurt.3.ogg',0,None,1,0,300),.7),40,.5),.01,.07),
 lambda:M((growl(.4,.45),.8,0),(rough(P(L('VX:wolf_death.ogg',0,None,1,0,300),[.7,.9,.72]),44,.45),1,.22))],1),
'monkey':([lambda:M((P(L('C1:ooh.ogg',.02,.4),1.45),.8,0),(P(L('C1:cute_02.ogg'),1.15),.9,.22),(rough(P(L('C1:cute_03.ogg'),1.32),48,.35),1,.46)),lambda:rep(P(L('C1:ooh.ogg',.02,.3),1.6),[0,.15,.29],[.8,.9,1],[1,1.08,1.18]),
 lambda:M(*[(rough(P(L('C1:cute_02.ogg'),q),60,.45,i),g,t) for i,(q,g,t) in enumerate([(1.25,.7,0),(1.4,.85,.18),(1.55,1,.34),(1.7,1,.49),(1.5,.8,.65)])])],1),
'bat':([lambda:fade(P(L('Z:-9/bat-screeches/bat/flac/bat_01.flac',.35,.85,1,1.4,900),.72),.01,.08),lambda:M((L('VX:bat_hurt.1.ogg',0,None,1,0,500),1,0),(P(L('VX:bat_hurt.2.ogg',0,None,1,0,500),1.1),.8,.13)),
 lambda:M((fade(P(L('Z:-9/bat-screeches/bat/flac/bat_02.flac',.05,.7,1,1.4,900),.66),.01,.1),1,0),(rep(L('O:wing_flap-1.mp3',0,.18),[0,.14],[1,.8]),.4,.45))],.9),
'octo':([lambda:M((P(L('C1:burble_01.ogg',0,.6),.72),1,0),(blub(.16,210,520,2),.7,.08),(blub(.2,260,150,3),.8,.36)),lambda:M((blub(.14,300,760,5),.9,0),(blub(.12,340,980,6),.7,.15),(L('VX:squid_flop.2.ogg',0,.4),.8,.12)),
 lambda:M((rough(P(L('C1:burble_02.ogg'),.6),24,.4),1,0),(blub(.3,480,170,7),.9,.05),(P(L('WAT:slime_05.ogg'),.8),.6,.35))],.9),
'seal':([lambda:rep(fade(rough(fmt(P(dogb(3),[.74,.8,.7]),[(520,240,1),(1050,300,.9),(2100,500,.35)],.25),42,.35),.008,.07),[0,.27,.53],[.85,1,.9],[1,1.05,.96]),lambda:fade(rough(P(L('VX:wolf_bark.2.ogg',0,None,1,1.2,180),[.8,.9,.72]),46,.5),.01,.08),
 lambda:M((rough(P(L('DOG:Dog.wav',1.32,.62,1,1.6,200),[.72,.85,.7]),40,.6),1,0),(P(dogb(3),.75),.8,.62))],1),
'boar':([lambda:sat(M((P(L('BABY:Squeal.ogg',.05,1,1,1.4,200),[.75,.9,.66]),.7,.1),(rough(P(L('DG:dog-snarl.flac'),.78),33,.6),1,0)),2),lambda:rep(sat(P(L('Z:/boar-0/boar_0.ogg',0,.24,1,0,140),.85),1.6),[0,.2],[1,.85]),
 lambda:sat(M((rough(P(L('BABY:Squeal.ogg',.05,1.1,1,1.4,200),[.8,1.12,.85]),58,.5),1,0),(P(L('DG:dog-growl.flac'),.72),.9,0)),2.4)],1),
'koala':([lambda:M((fade(P(L('C1:snore.ogg'),.72),.03,.08),.75,0),(rough(P(L('VX:donkey_random.2.ogg',.1,.5,1,1.2,140),.74),24,.75),1,.4)),lambda:fade(P(L('C2:snore_02.ogg'),.85),.03,.1),lambda:rep(sat(rough(P(L('VX:donkey_random.2.ogg',.05,.36,1,1.2,140),[.66,.8]),27,.7),1.6),[0,.46],[.9,1],[1,.88])],1.05),
'chame':([lambda:M((E(nz(.45,900,6500,12),[(0,0),(.05,1),(.25,.5),(.45,0)]),.8,0),(P(L('O:pop-2.mp3'),.9),.8,.42)),lambda:M((P(L('C2:breath_02.ogg'),.85),1,0),(rep(L('VX:rabbit_random.3.ogg',0,None,1,0,600),[0,.07,.14],[.6,.5,.4]),.7,.1)),
 lambda:M((rough(P(L('Z:-9/small-dino-raspy-calls/small_dino_raspy_calls.mp3',.02,.5,1,0,300),[.8,1.0,.7]),36,.4),1,0),(P(L('O:pop-3.mp3'),.8),.7,.5))],.75),
'shiba':([lambda:M((P(dogb(2),1.1),1,0),(P(L('VX:wolf_bark.3.ogg',0,.35,1,1.2,200),1.3),.9,.24)),lambda:fade(P(L('VX:wolf_hurt.1.ogg',0,None,1,0,350),1),.01,.06),lambda:M((P(dogb(3),1.12),.9,0),(fade(P(L('VX:wolf_death.ogg',0,None,1,0,350),[1.0,1.18,1.0]),.01,.1),1,.18))],.9),
'duck':([lambda:M((quack(.17,265,1),1,0),(quack(.15,255,2),.85,.22),(quack(.14,245,3),.7,.4)),lambda:quack(.2,270,4),lambda:M((quack(.24,300,5),1,0),*[(quack(.11,275-9*i,6+i),.85-.1*i,.28+.13*i) for i in range(4)])],.85),
'frog':([lambda:L('Z:/frog-croaks/croak_03.mp3',0,.62,1,1.5,160),lambda:L('Z:/frog-croaks/croak_04.mp3',0,.4,1,1.4,160),lambda:M((L('Z:-3/ribbit-frog-sounds/ribbit_01.mp3',.1,.6,1,1.5,160),1,0),(P(L('Z:/frog-croaks/croak_02.mp3',0,None,1,1.4,160),.9),.8,.46))],.8),
'hamster':([lambda:rep(fade(P(rat('Attack'),.98),.004,.03),[0,.14,.27],[.9,1,.8],[1,1.08,.95]),lambda:rep(fade(P(rat('Pain'),1.05),.004,.03),[0,.08,.16,.24,.32],[.6,.8,1,.8,.6]),lambda:M((fade(P(rat('Death'),1.0),.004,.05),1,0),(rep(L('VX:rabbit_random.2.ogg',0,.1,1,0,500),[0,.09,.18],[.7,.6,.5]),.6,.3))],.6),
'squirrel':([lambda:rep(P(L('Z:-10/some-animal-noise/some animal noise.wav',.1,.55,1,1.4,700),.86),[0],[1]),lambda:rep(fade(P(L('VX:chicken_buck.3.ogg',0,.16,1,1.2,500),1.75),.004,.04),[0,.1,.2],[1,.9,.8]),
 lambda:M((P(L('Z:-10/some-animal-noise/some animal noise.wav',.1,.4,1,1.4,700),.95),.9,0),(rough(P(rat('Death'),[.95,.8,.62]),55,.6),1,.38))],.85),
'sheep':([lambda:fade(sheepb(),.02,.09),lambda:fade(P(L('BABY:Baa.ogg',.02,.7,1,1.5,250),1.05),.02,.12),lambda:M((fade(P(L('BABY:Baa.ogg',.02,.3,1,1.5,250),1.12),.02,.08),.75,0),(fade(P(sheepb(),[.92,1.03,.9]),.02,.09),1,.24))],.95),
'chick':([lambda:fade(P(L('BABY:Peeps.ogg',0,None,1,1.6,900),.85),.01,.05),lambda:rep(fade(P(L('VX:chicken_child.ogg',0,None,1,0,900),.8),.004,.03),[0,.15],[1,.85]),lambda:rep(fade(P(L('VX:chicken_child.ogg',0,None,1,0,900),.8),.004,.03),[0,.1,.2,.3,.41],[.7,.8,.9,1,1],[1,1.05,1.1,1.16,1.22])],.7),
'turtle':([lambda:M((E(nz(.4,500,3500,15),[(0,0),(.12,.8),(.4,0)]),.35,0),(fade(P(L('Z:-11/dog-grunt/dog-frieda-grunt-96khz-01.flac',0,None,1,1.2,140),.62),.05,.15),1,.12)),lambda:E(M((nz(.45,450,3800,17),1),(P(L('C1:breath.ogg'),.75),.7)),[(0,0),(.1,1),(.45,0)]),
 lambda:M((fade(rough(P(L('Z:-11/dog-grunt/dog-frieda-grunt-96khz-01.flac',0,None,1,1.2,140),[.5,.66,.5]),18,.6),.04,.15),1,0),(P(L('I:impactWood_medium_002.mp3'),.8),.35,.5))],1),
'mouse':([lambda:rep(fade(P(rat('Attack'),1.18),.004,.03),[0,.15],[.9,1],[1,1.1]),lambda:rep(fade(P(rat('Pain'),1.12),.004,.03),[0,.16],[1,.7]),lambda:rep(fade(P(rat('Attack'),1.15),.004,.03),[0,.09,.18,.29],[.7,.85,1,.9],[1,1.06,1.14,.95])],.5),
'pug':([lambda:M((L('Z:-11/dog-grunt/dog-frieda-grunt-96khz-01.flac',0,None,1,1.2,140),.9,0),(P(dogb(3),.95),1,.42)),lambda:M((P(L('C1:nose.ogg'),1.05),1,0),(P(L('Z:-11/dog-grunt/dog-frieda-grunt-96khz-01.flac',0,.32,1,1.2,140),1.2),.9,.2)),lambda:M((P(dogb(1),.9),1,0),(P(dogb(3),.88),1,.22),(L('Z:-8/dog-growl/dog-growl.ogg',.05,.4,1,1.2,140),.7,.44))],.95),
'pig':([lambda:M((L('Z:/boar-0/boar_0.ogg',0,None,1,0,150),1,0),(P(L('Z:-11/dog-grunt/dog-frieda-grunt-96khz-01.flac',0,.3,1,1.2,140),1.25),.6,.05)),lambda:rep(P(L('Z:/boar-0/boar_0.ogg',0,.22,1,0,150),1.12),[0,.17],[1,.8]),lambda:fade(L('BABY:Squeal.ogg',.1,.9,1,1.6,350),.02,.12)],.9),
'cow':([lambda:fade(RB(L('VX:cow.ogg',.1,1.55,1,1.3,120),1,1.5),.05,.15),lambda:fade(RB(L('BABY:Moo.ogg',.12,1.3,1,1.3,120),1,1.7),.04,.15),lambda:fade(P(L('BABY:Moo.ogg',.12,1.35,1,1.3,120),[1.1,1.25,1.05]),.04,.15)],1.1),
'goose':([lambda:M((honk(.2,.62),1,0),(honk(.26,.68,2),1,.27)),lambda:rep(honk(.24,1.0,3),[0,.24],[1,.8],[1,.94]),lambda:M((honk(.17,.62,1),.85,0),(honk(.17,.68,2),.95,.2),(honk(.34,.75,3),1,.4),(nz(.3,900,5000,5)*np.hanning(int(.3*SR)),.1,.66))],.95),
'skunk':([lambda:M((rep(fade(P(rat('Pain'),.66),.004,.04),[0,.12,.23],[.8,1,.8]),.9,0),(E(nz(.35,900,6000,21),[(0,0),(.06,1),(.35,0)]),.35,.34)),lambda:M((rep(P(L('I:impactWood_medium_000.mp3'),1.1),[0,.13],[1,.9]),1),(E(nz(.3,700,6000,23),[(0,0),(.05,1),(.3,0)]),.6,.2)),
 lambda:M((rough(P(rat('Death'),[.55,.7,.5]),48,.6),1,0),(E(nz(.5,700,6000,22),[(0,0),(.05,1),(.2,.5),(.5,0)]),.45,.3))],.85),
'beaver':([lambda:M((whine(1.78,.55,.74),1,0),(P(L('WAT:splash_03.ogg',0,.4),.9),.4,.6)),lambda:rep(fade(P(L('VX:wolf_hurt.1.ogg',0,.22,1,0,300),.68),.01,.07),[0,.2],[1,.85],[1,.92]),lambda:M((P(L('I:impactPlank_medium_001.mp3'),.9),.6,0),(P(L('WAT:splash_07.ogg',0,.5),.95),.6,.01),(whine(1.8,.45,.8),1,.2))],.95),
'sloth':([lambda:fade(RB(P(sad(.88,.62),[1.05,.9,.7]),1,.8),.05,.2),lambda:E(M((nz(.75,400,3000,31),.5),(P(L('C1:breath.ogg'),.6),.9)),[(0,0),(.25,1),(.75,0)]),lambda:M((E(nz(.4,400,3000,33),[(0,0),(.25,1),(.4,0)]),.35,0),(fade(P(whine(.88,.6,1.25),[1,.8,.62]),.04,.2),1,.25))],1.1),
'parrot':([lambda:M((fade(rough(P(L('AMB:bluejay.ogg',.18,.42,1,1.5,700),[.72,.8,.7]),60,.35),.01,.06),1,0),(fade(P(L('AMB:bluejay.ogg',2.6,.45,1,1.5,700),[.9,1.02]),.01,.08),.8,.46)),lambda:fade(P(L('AMB:bluejay.ogg',1.27,.42,1,1.5,700),.82),.01,.07),
 lambda:M(*[(fade(rough(P(L('AMB:bluejay.ogg',4.37+.0*i,.36,1,1.5,700),q),66,.45,i),.01,.05),g,t) for i,(q,g,t) in enumerate([(.95,.8,0),(.84,1,.3),(.72,1,.62)])])],1),
'llama':([lambda:fade(P(L('Z:-9/camel-groan/camel/flac/camel_01.flac',.2,1.15,1,1.4,160),[1.4,1.6,1.35]),.05,.15),lambda:M((fade(P(L('Z:-9/camel-groan/camel/flac/camel_01.flac',1.2,.45,1,1.4,160),1.55),.03,.08),.8,0),(P(L('C1:spit_01.ogg'),1.1),.9,.26)),
 lambda:M((rough(P(L('Z:-9/camel-groan/camel/flac/camel_02.flac',6.6,.95,1,1.4,160),[1.5,1.9,2.1]),30,.6),1,0),(L('C1:spit_03.ogg'),.6,.5))],.95),
'gecko':([lambda:M(*[(fade(P(L('Z:/frog-croaks/croak_02.mp3',0,.14,1,1.3,300),q),.004,.05),g,t) for q,g,t in [(1.75,.9,0),(1.2,1,.13),(1.75,.8,.38),(1.18,.9,.51)]]),lambda:rep(P(L('VX:rabbit_random.3.ogg',0,None,1,0,600),1.1),[0,.07,.14,.22],[1,.9,.8,.6]),
 lambda:M(*[(fade(rough(P(L('Z:/frog-croaks/croak_04.mp3',0,.22,1,1.3,300),q),60,.4),.004,.06),g,t) for q,g,t in [(1.9,.9,0),(1.25,1,.12),(2.0,.9,.3),(1.2,1,.42)]])],.75),
'hippo':([lambda:M((sat(P(L('Z:-9/donkey-bray/donkey_bray_-_starninjas_0.ogg',.62,.55,1,1.3,130),.62),1.6),.8,0),*[(sat(P(L('Z:-11/dog-grunt/dog-frieda-grunt-96khz-01.flac',0,.3,1,1.2,120),.6+.05*i),1.6),1-.12*i,.5+.17*i) for i in range(3)]),lambda:rep(sat(P(L('Z:-11/dog-grunt/dog-frieda-grunt-96khz-01.flac',0,.32,1,1.2,120),.6),2),[0,.22],[1,.85]),
 lambda:sat(M((P(L('BABY:Moo.ogg',.15,.7,1,1.3,130),.78),.9,0),(rough(P(L('C2:grunt_06.ogg'),.95),21,.7),1,.3),(P(L('WAT:bubble_02.ogg'),.8),.4,.6)),2.2)],1.1)}
