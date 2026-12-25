import subprocess,base64,json
A='/tmp/snd/game-sound-effects/package/public/sounds/';B='/tmp/snd/sfx-brain-kit/package/audio/'
I=A+'impact-sounds/';O=A+'opengameart/';J=A+'music-jingles/';S=A+'sci-fi-sounds/'
# event: list of (file, max seconds)
M={'hit':[(I+f'impactGeneric_light_00{i}.mp3',.22) for i in range(5)],
'crit':[(I+f'impactPunch_medium_00{i}.mp3',.4) for i in range(3)],'critb':[(B+'shimmers/shimmer-short-sparkle.wav',.5)],
'stone':[(I+f'impactMining_00{i}.mp3',.4) for i in range(4)],'squish':[(O+f'squish-{i}.mp3',.4) for i in (2,3,4,5)],
'glass':[(I+f'impactGlass_light_00{i}.mp3',.5) for i in range(3)],'bub':[(B+'pops/pop-large-bubble.wav',.25)],
'grow':[(B+'shape-changes/transform-grow.wav',.7)],'chime':[(O+f'chime-{i}.mp3',1.2) for i in (1,2,4)],'steel':[(J+'jingles_STEEL10.mp3',1.5),(J+'jingles_STEEL02.mp3',1.5)],
'magic':[(O+'magic-2.mp3',1.2),(O+'magic-3.mp3',1.4)],'spark':[(B+'shimmers/shimmer-medium-sparkle.wav',1.1)],
'fail1':[(B+'notifications/notification-failure-wobble.wav',.6)],'fail2':[(B+'shape-changes/transform-deflate.wav',.9)],
'splash':[(O+f'splash-{i}.mp3',.6) for i in (2,4,5)],'sizzle':[(A+'freesound/frying_sizzle-1.mp3',.8)],'boom':[(S+'explosionCrunch_000.mp3',.8),(S+'explosionCrunch_002.mp3',.8)],
'flame':[(S+'thrusterFire_000.mp3',.7)],'whoosh':[(B+'../audio/swipes/swipe-medium-soft.wav',.6)],'wave':[(O+'ocean_wave-2.mp3',2)],
'pick':[(B+'pops/pop-small-in.wav',.2)],'grass':[(I+f'footstep_grass_00{i}.mp3',.3) for i in (0,2)],'no':[(B+'notifications/notification-failure-knock.wav',.35)],
'eat':[(O+'eat-1.mp3',.6),(O+'eat-4.mp3',.7)],'gong':[(I+'impactBell_heavy_000.mp3',1.4)],'win':[(J+'jingles_STEEL07.mp3',1.6)],'cheer':[(B+'celebration/celebration-confetti.wav',1.6)],
'lose':[(B+'notifications/notification-failure-fall.wav',1.3)],'shake':[(A+'casino-audio/dice-shake-1.mp3',.35)],'tap':[(B+'interface/click-tap-medium.wav',.2)],
'bell':[(O+'bell-2.mp3',.4)],'zap':[(O+'electric-1.mp3',.55)],'heal':[(B+'shimmers/shimmer-short-soft.wav',.5)],'spore':[(O+'bubbles-2.mp3',.6)],
'roar':[(O+'roar-4.mp3',.9)],'frog':[(O+'frog-1.mp3',.9)],'drum':[(B+'cinematic-hits/cinematic-drum-big.wav',2)],'slam':[(O+'ground_slam-1.mp3',.5)],
'metal':[(I+f'impactMetal_light_00{i}.mp3',.35) for i in range(3)],'shell':[(I+'impactPlate_heavy_000.mp3',.7)],'spring':[(O+'spring-3.mp3',.4)],'bite':[(A+'rpg-audio/knifeSlice.mp3',.3)],
'thunder':[(B+'cinematic-hits/cinematic-thunder-big.wav',2.2)],'flap':[(O+'wing_flap-2.mp3',.4)],'forest':[(O+'forest-1.mp3',15)]}
out={};tot=0
for k,v in M.items():
    out[k]=[]
    for f,d in v:
        r=subprocess.run(['ffmpeg','-v','error','-i',f,'-t',str(d),'-af',f'afade=t=out:st={max(0,d-.12):.2f}:d=0.12,volume=0.9','-ac','1','-ar','44100','-b:a','32k' if k=='forest' else '64k','-f','mp3','-'],capture_output=True)
        assert len(r.stdout)>300,(f,r.stderr)
        out[k].append(base64.b64encode(r.stdout).decode());tot+=len(r.stdout)
open('sounds.js','w').write('// Real recordings and studio sounds, all CC0: Kenney (kenney.nl), OpenGameArt, FSD50K (Freesound), SFX Kit by Wyzowl. See CREDITS.md.\nconst SOUND='+json.dumps(out)+';')
open('CREDITS.md','w').write('# Sounds\nAll sounds are CC0 1.0 (public domain). No credit is required.\nPackages: `game-sound-effects` (Kenney, OpenGameArt, FSD50K) and `sfx-brain-kit` (SFX Kit by Wyzowl) from npm.\n\n'+'\n'.join(f"- {k}: "+', '.join(f.split('/package/')[1] for f,_ in v) for k,v in M.items())+'\n')
print(tot//1024,'KB',sum(map(len,out.values())),'files')
