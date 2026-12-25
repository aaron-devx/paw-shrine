# Sounds
Every recording in the game is CC0 1.0 or public domain. No credit is required and none is shown. The makers are still named here, with the place where the licence is written.

- `app/js/sounds.js` (made): effects. `app/js/voices.js` (made): three takes for 47 animals (the dream tapir borrows the koala, higher). Do not edit them.
- `tools/mksounds.py` makes both from the recipes in `tools/sfx_recipes.py` and `tools/voices_recipes.py`: `python3 -I tools/mksounds.py SRC WORK [voices|sfx|v:id,id|s:clip,clip]`. SRC holds the downloads as `npm/<package>` and `gh/<owner>_<repository>`.
- `app/js/sfx.js`, `app/js/sfx2.js`: the player, the mixes (`MIX`), the skill sounds and the voices.
- `node tests/sound.js` checks all of it in a browser.

## Use
- `sfx(name, a)`: `a` is the form for `merge`, or the element (`'Fire'`) for `hit` and `crit`, which adds a quiet second layer.
- `sfx('skill_'+id)`: the own sound of each skill. An unknown id gets the sound of its element, then `skill`.
- For screens: `tab card stage wavestart bossintro automerge gift perfect level awaken`. For skills on the path: `bees honey ink forge sonic stamp stoneslide charge coffee dart pizza milk honk gas log dam saw parcel neon pipe organ venom feather beam rattle saucer dynamite tornado steam cheer`.
- `voice(id, kind)`: kind is `hi merge mut skill hurt pick`; id may carry the form (`fox5` is deeper than `fox1`). At most 3 at once, 1.2 s between two of the same animal, a pick up is heard about one time in three. Answers true if it is heard.
- `prepareVoices(ids)`: opens the voices of the team, best before a stage or a reveal. About 12 animals stay open. `setVoice(on)`: the option for voices.

## Licences
| Mark | Source | Licence | Where it is written |
|---|---|---|---|
| G | npm `game-sound-effects` 0.2.5: Kenney packs (impact, sci-fi, rpg, music-jingles, casino, interface), OpenGameArt and Freesound CC0 clips | CC0 1.0 (only the code is MIT) | LICENSE and README of the package |
| W | npm `sfx-brain-kit` 1.0.1, SFX Kit by Wyzowl | CC0 1.0 | LICENSE and package.json |
| O | GitHub `zuujis-cc0/opengameart-sound-effect` and its parts 2 to 12, a copy of the CC0 part of OpenGameArt | CC0 1.0 | LICENSE and README of each part, which name the maker and the page; list below |
| L | GitHub `lavenderdotpet/CC0-Public-Domain-Sounds`: packs of rubberduck, cat meows by Ben Burnes | CC0 1.0 | LICENSE; readme of the cat pack: "These sounds are public domain (Creative Commons 0)" |
| V | GitHub `VoxeLibre/VoxeLibre`, mobs_mc | CC0 for each file used | `mods/ENTITIES/mobs_mc/LICENSE-media.md`: chicken_child AGFX freesound 43380, chicken_buck evsecrets 346961, cow Zozzy 59245, bat_hurt toefur 288941, donkey_random.2 JarredGibb 233131, rabbit kessir 372075, 372076, 385850 and Alshred 403773, squid_flop kyles 450830, wolf (a dog) from Hybrid Dog's dogblocks; axolotl under "Sounds not mentioned here are licensed under CC0" |
| N | GitHub `Neuromancer56/MinetestAmbience` | rattlesnake: public domain (fws.gov, soundbible 237); blue jay: CC0 (UncleSigmund, freesound 42382) | `ambience/sounds/SoundLicenses.txt`. Only these two files; others there have other licences |
| P | GitHub `KaylebJay/petz-1` | wolf howl and moaning: public domain (orangefreesounds) | `petz/sounds/LICENSE.MD`. Only these two files; others there are not free enough |
| F | GitHub `Robj1925/free-sfx-library`, plinkfx by Maximilian Feix | CC0 1.0 | LICENSE-NOTES.md |

The labels were read, not proven: whether an uploader really made a file cannot be checked from here. The original pages could not be opened from the work machine, only the copies named above.

### Folders of OpenGameArt used under mark O
The page is opengameart.org/content/ and the folder name.

- boar-0: "Boar" by fvcalderan (part 1)
- frog-croaks: "Frog Croaks" by EZduzziteh (part 1)
- 80-cc0-creature-sfx: "80 CC0 creature SFX" by rubberduck (part 10)
- 80-cc0-creture-sfx-2: "80 CC0 creture SFX #2" by rubberduck (part 10)
- crow-caw: "Crow caw" by zeroisnotnull (part 10)
- mutant-frog: "Mutant Frog" by AntumDeluge (part 10)
- some-animal-noise: "Some animal noise" by mikeask (part 10)
- dog-grunt: "Dog Grunt" by qubodup (part 11)
- dog-snarl-grunt-grumble: "Dog Snarl Grunt Grumble" by qubodup (part 11)
- dog-sounds: "Dog sounds" by pauliuw (part 11)
- fireball-1: "Fireball" by diligentcircle (part 11)
- freeze-spell-0: "Freeze Spell" by artisticdude (part 11)
- ice-breakingshattering: "Ice breaking/shattering" by IgnasD (part 11)
- magic-spell-sfx: "Magic Spell SFX" by JaggedStone (part 11)
- monster-or-beast-sounds: "Monster or beast sounds" by pauliuw (part 11)
- peacock-scream: "Peacock scream" by qubodup (part 11)
- squeaky-rat: "Squeaky Rat" by qubodup (part 11); from freesound 143125 and 38747
- 37-hitspunches: "37 hits/punches" by qubodup (part 12)
- ice-spells: "Ice spells" by bart (part 12)
- swishes-sound-pack: "Swishes Sound Pack" by artisticdude (part 12)
- ribbit-frog-sounds: "Ribbit Frog Sounds" by EZduzziteh (part 3)
- baby-animals-sounds-pack: "Baby Animals - Sounds Pack" by Technopeasant (part 8)
- cure-magic: "Cure Magic" by Someoneman (part 8)
- dog-growl: "Dog Growl" by bonebrah (part 8)
- electricity-game-sound-pack: "Electricity Game Sound Pack" by faxcorp (part 8)
- bat-screeches: "Bat Screeches" by AntumDeluge (part 9); from polymorpheva, freesound 104205
- bear-growls: "Bear Growls" by AntumDeluge (part 9); its readme: U.S. Fish & Wildlife Service, public domain
- camel-groan: "Camel Groan" by AntumDeluge (part 9); from freesound 437937
- cat-purr-meow: "Cat Purr & Meow" by Kerzoven (part 9)
- cc0-deep-monster-roar: "CC0 Deep Monster Roar" by trazzz123 (part 9)
- donkey-bray: "Donkey Bray" by StarNinjas (part 9)
- electric-buzz: "Electric Buzz" by themightyglider (part 9)
- gorilla-sounds: "Gorilla Sounds" by AntumDeluge (part 9); only gorilla_roar, from J0ck0, freesound 397054
- hedgehog-examples: "Hedgehog examples" by Felis Chaus (part 9)
- penguin-sounds: "Penguin Sounds" by AntumDeluge (part 9); from Bidone, freesound 66150
- sheep-baa: "Sheep Baa" by AntumDeluge (part 9)
- small-dino-raspy-calls: "Small Dino Raspy Calls" by CaveboyTup (part 9)
- t-rex-calls: "T-rex Calls" by CaveboyTup (part 9)

## Voices: which are real
**A real recording of the animal, as its label says** (cut, cleaned, some with a change of pitch): cat (meows), wolf (howls; the short bark and growl are a dog), bear (US wildlife service, with a dog grumble under it), snake (rattlesnake rattle; the hiss is made), peng (penguin), hedge (hedgehog), bat (bat, pitched down), bunny (rabbit), cow (cow and calf), sheep (sheep and lamb), chick (chicks and hen), frog (frog), shiba (dog, breed unknown), pug (dog, breed unknown), pig (piglet and a file named boar, with a dog grunt).

**A real recording of another animal, reshaped**: raven (crow, pitched down), parrot (blue jay, pitched down), deer (lamb and kid), llama (camel), boar (piglet and dog), seal (dog), fox (dog), tanuki (dog), sloth (dog), beaver (dog), hamster (squeaking rat), mouse (squeaking rat), otter (squeaking rat), capy (squeaking rat), skunk (squeaking rat), crane (peacock), goose (peacock), tiger (cat, bear, gorilla), lion (cat, bear, gorilla), koala (donkey, snore), hippo (donkey, dog grunt, cow), gecko (frog), squirrel (unnamed small animal, hen), axo (a file named axolotl (the real animal is almost silent)), panda (cat, piglet), monkey (creature voices made by a person), duck (sheep and synthesis).

**Designed** from parts and synthesis: owl, dragon, octo, chame, turtle.

The sounds were judged by loudness, spectrum and pictures of the sound, not by ear. Some files of OpenGameArt (baby animals, boar, frog) may be a person imitating the animal; their pages do not say.

No free recording of these animals was found within reach: fox, tiger, lion, deer, otter, owl, raven, crane, panda, capybara, tanuki, monkey, seal, boar, koala, hippo, sloth, beaver, skunk, duck, goose, llama, squirrel, hamster, mouse, parrot, gecko, turtle, octopus, chameleon. Files with a non-commercial, share-alike, by-credit or unclear licence were left out (animalworld, water_life, most of petz, mobs_sheep, a horned owl under CC-BY, the pug of dogblocks, the parrots of VoxeLibre, the other gorilla files, ESC-50).

## All clips
Length in seconds; loudness of the loudest 0.2 s (weighted like the ear hears, dB); highest peak in dB; parts of the energy below 150 Hz and from 3 to 5 kHz in per cent. Takes are divided by a stroke.

### Voices
| Name | Seconds | Loudness | Peak | Low % | 3-5k % | Files |
|---|---|---|---|---|---|---|
| fox | 0.52 / 0.61 / 0.39 | -15.4 / -15.5 / -15.4 | -2.3 / -1.8 / -3.7 | 0 / 0 / 0 | 0 / 0 / 1 | V:mobs_mc_wolf_bark.2.ogg, V:mobs_mc_wolf_hurt.1.ogg, V:mobs_mc_wolf_death.ogg |
| tiger | 1.1 / 0.71 / 1.1 | -15.4 / -15.5 / -15.4 | -7.8 / -1.9 / -8.2 | 0 / 10 / 0 | 0 / 0 / 0 | L:Micro Pack - Cat Meows/Cat Meows - Food Time 5.wav, O:bear-growls/bear_02.flac, O:dog-snarl-grunt-grumble/dog-snarl.flac, L:Micro Pack - Cat Meows/Cat Meows - Food Time 13.wav, O:bear-growls/bear_01.flac, O:gorilla-sounds/gorilla_roar.flac |
| dragon | 1.1 / 1.06 / 1.1 | -15.4 / -15.5 / -15.3 | -6.2 / -6.0 / -5.2 | 0 / 0 / 0 | 7 / 0 / 7 | O:peacock-scream/peacockscream.flac, O:cc0-deep-monster-roar/monster_roar.wav, G:opengameart/bubbles-2.mp3, O:camel-groan/camel_02.flac, G:opengameart/bubbles-1.mp3 |
| wolf | 1.05 / 0.81 / 0.83 | -15.4 / -15.3 / -15.4 | -7.8 / -4.3 / -8.0 | 0 / 0 / 0 | 0 / 0 / 0 | P:petz_wolf_howl.ogg, V:mobs_mc_wolf_bark.1.ogg, V:mobs_mc_wolf_growl.ogg, P:petz_wolf_moaning.ogg |
| lion | 1.1 / 1.04 / 1.1 | -15.5 / -15.4 / -15.5 | -8.1 / -6.2 / -10.6 | 0 / 1 / 0 | 0 / 1 / 0 | L:Micro Pack - Cat Meows/Cat Meows - Food Time 5.wav, O:bear-growls/bear_02.flac, O:gorilla-sounds/gorilla_roar.flac, O:dog-snarl-grunt-grumble/dog-grumble.flac, L:Micro Pack - Cat Meows/Cat Meows - Food Time 13.wav, O:bear-growls/bear_01.flac, O:cc0-deep-monster-roar/monster_roar.wav |
| raven | 0.52 / 0.94 / 0.56 | -15.4 / -15.5 / -15.3 | -7.0 / -4.5 / -7.0 | 0 / 0 / 0 | 2 / 3 / 2 | O:crow-caw/crow_caw.wav, G:opengameart/wing_flap-2.mp3 |
| bear | 1.1 / 0.86 / 1.1 | -15.4 / -15.6 / -15.4 | -8.0 / -2.1 / -10.8 | 0 / 10 / 0 | 0 / 1 / 0 | O:bear-growls/bear_02.flac, O:80-cc0-creature-sfx/nose.ogg, O:dog-snarl-grunt-grumble/dog-grumble.flac, O:bear-growls/bear_01.flac |
| crane | 0.88 / 0.7 / 0.99 | -15.4 / -15.5 / -15.5 | -4.2 / -4.1 / -5.5 | 0 / 0 / 0 | 3 / 3 / 10 | O:peacock-scream/peacockscream.flac |
| snake | 0.9 / 0.5 / 0.81 | -14.8 / -15.0 / -15.0 | -5.9 / -4.0 / -5.7 | 0 / 0 / 0 | 41 / 18 / 35 | N:RattleSnake.ogg, O:80-cc0-creture-sfx-2/breath_02.ogg, O:small-dino-raspy-calls/small_dino_raspy_calls.mp3 |
| panda | 0.33 / 0.52 / 0.77 | -15.4 / -15.6 / -15.6 | -5.3 / -4.6 / -2.9 | 0 / 0 / 0 | 2 / 7 / 24 | L:Micro Pack - Cat Meows/Cat Meows - Food Time 11.wav, O:80-cc0-creature-sfx/nose.ogg, O:baby-animals-sounds-pack/Squeal.ogg |
| owl | 0.96 / 0.3 / 1.05 | -15.4 / -15.4 / -15.4 | -10.1 / -5.6 / -9.1 | 0 / 0 / 0 | 0 / 2 / 0 | made by the tool |
| deer | 0.38 / 0.4 / 0.57 | -16.5 / -15.5 / -16.8 | -2.8 / -4.2 / -2.7 | 0 / 0 / 0 | 11 / 27 / 12 | O:baby-animals-sounds-pack/Bleat.ogg, O:baby-animals-sounds-pack/Mwa.ogg |
| otter | 0.55 / 0.37 / 0.62 | -15.1 / -15.3 / -15.2 | -9.0 / -8.8 / -8.1 | 0 / 0 / 0 | 1 / 8 / 4 | O:squeaky-rat/qubodupSqueakyRatAttack.flac, O:squeaky-rat/qubodupSqueakyRatDeath.flac, L:40-cc0-water-splash-slime-sfx/splash_05.ogg, O:squeaky-rat/qubodupSqueakyRatPain.flac |
| capy | 0.66 / 0.59 / 0.37 | -15.5 / -15.3 / -15.4 | -7.7 / -2.4 / -7.8 | 0 / 4 / 0 | 2 / 1 / 2 | O:squeaky-rat/qubodupSqueakyRatDeath.flac, O:cat-purr-meow/cat_purractive_loop.wav, O:dog-snarl-grunt-grumble/dog-grumble.flac, O:squeaky-rat/qubodupSqueakyRatPain.flac |
| cat | 0.9 / 0.49 / 0.75 | -15.4 / -15.4 / -15.4 | -8.6 / -9.1 / -9.9 | 0 / 0 / 0 | 0 / 1 / 3 | L:Micro Pack - Cat Meows/Cat Meows - Food Time 5.wav, L:Micro Pack - Cat Meows/Cat Meows - Food Time 11.wav, L:Micro Pack - Cat Meows/Cat Meows - Food Time 10.wav |
| bunny | 0.25 / 0.37 / 0.49 | -15.5 / -15.3 / -15.4 | -4.1 / -3.8 / -2.4 | 0 / 0 / 2 | 0 / 21 / 0 | V:mobs_mc_rabbit_hurt.1.ogg, V:mobs_mc_rabbit_hurt.2.ogg, V:mobs_mc_rabbit_random.2.ogg, V:mobs_mc_rabbit_death.1.ogg, G:impact-sounds/impactSoft_medium_001.mp3, G:impact-sounds/impactSoft_medium_002.mp3 |
| axo | 0.58 / 0.39 / 0.37 | -15.5 / -15.5 / -15.5 | -3.7 / -7.0 / -4.6 | 0 / 0 / 0 | 5 / 0 / 12 | V:mobs_mc_axolotl2.ogg, L:40-cc0-water-splash-slime-sfx/bubble_01.ogg, V:mobs_mc_axolotl_hurt.ogg, G:opengameart/bubbles-3.mp3 |
| peng | 0.82 / 0.4 / 0.65 | -15.5 / -15.4 / -15.5 | -8.3 / -5.1 / -5.0 | 0 / 0 / 0 | 0 / 0 / 0 | O:penguin-sounds/penguin_01.flac, O:penguin-sounds/penguin_02.flac |
| hedge | 0.57 / 0.27 / 0.77 | -15.3 / -15.3 / -15.3 | -1.4 / -3.8 / -3.8 | 0 / 0 / 0 | 13 / 37 / 33 | O:hedgehog-examples/ex5.mp3, O:hedgehog-examples/ex4.mp3 |
| tanuki | 0.72 / 0.5 / 0.88 | -15.4 / -15.4 / -15.5 | -10.7 / -4.4 / -4.5 | 0 / 0 / 0 | 1 / 51 / 0 | V:mobs_mc_wolf_hurt.2.ogg, O:dog-sounds/Sad Dog.wav, V:mobs_mc_wolf_hurt.3.ogg, V:mobs_mc_wolf_death.ogg, V:mobs_mc_wolf_growl.ogg |
| monkey | 0.84 / 0.4 / 0.95 | -15.4 / -15.5 / -15.4 | -5.9 / -5.0 / -4.9 | 0 / 0 / 0 | 0 / 0 / 6 | O:80-cc0-creature-sfx/cute_02.ogg, O:80-cc0-creature-sfx/cute_03.ogg, O:80-cc0-creature-sfx/ooh.ogg |
| bat | 0.9 / 0.23 / 0.9 | -15.2 / -16.0 / -15.2 | -0.8 / -3.0 / -2.0 | 0 / 0 / 0 | 45 / 4 / 14 | O:bat-screeches/bat_01.flac, V:mobs_mc_bat_hurt.1.ogg, V:mobs_mc_bat_hurt.2.ogg, O:bat-screeches/bat_02.flac, G:opengameart/wing_flap-1.mp3 |
| octo | 0.71 / 0.27 / 0.9 | -15.5 / -15.4 / -15.4 | -3.4 / -7.4 / -6.4 | 1 / 0 / 0 | 0 / 1 / 1 | O:80-cc0-creature-sfx/burble_01.ogg, V:mobs_mc_squid_flop.2.ogg, L:40-cc0-water-splash-slime-sfx/slime_05.ogg, O:80-cc0-creature-sfx/burble_02.ogg |
| seal | 0.78 / 0.43 / 0.95 | -15.5 / -15.5 / -15.5 | -3.7 / -4.1 / -3.1 | 0 / 0 / 0 | 0 / 0 / 0 | O:dog-sounds/Dog Bark 3.wav, V:mobs_mc_wolf_bark.2.ogg, O:dog-sounds/Dog.wav |
| boar | 1.0 / 0.48 / 1.0 | -15.3 / -15.3 / -15.4 | -6.0 / -4.6 / -5.5 | 5 / 8 / 8 | 1 / 13 / 4 | O:dog-snarl-grunt-grumble/dog-snarl.flac, O:baby-animals-sounds-pack/Squeal.ogg, O:boar-0/boar_0.ogg, O:dog-snarl-grunt-grumble/dog-growl.flac |
| koala | 1.04 / 0.84 / 0.84 | -15.4 / -15.4 / -15.3 | -2.0 / -1.6 / -2.0 | 0 / 13 / 1 | 5 / 7 / 8 | V:mobs_mc_donkey_random.2.ogg, O:80-cc0-creature-sfx/snore.ogg, O:80-cc0-creture-sfx-2/snore_02.ogg |
| chame | 0.61 / 0.38 / 0.74 | -15.2 / -15.4 / -15.3 | -1.8 / -2.4 / -3.6 | 0 / 0 / 0 | 14 / 7 / 7 | G:opengameart/pop-2.mp3, V:mobs_mc_rabbit_random.3.ogg, O:80-cc0-creture-sfx-2/breath_02.ogg, O:small-dino-raspy-calls/small_dino_raspy_calls.mp3, G:opengameart/pop-3.mp3 |
| shiba | 0.45 / 0.32 / 0.66 | -15.5 / -15.4 / -15.5 | -3.1 / -3.5 / -6.4 | 0 / 0 / 0 | 8 / 0 / 1 | V:mobs_mc_wolf_bark.3.ogg, O:dog-sounds/Dog Bark 2.wav, V:mobs_mc_wolf_hurt.1.ogg, V:mobs_mc_wolf_death.ogg, O:dog-sounds/Dog Bark 3.wav |
| duck | 0.54 / 0.2 / 0.78 | -15.5 / -15.5 / -15.4 | -3.0 / -4.2 / -4.8 | 0 / 0 / 0 | 2 / 2 / 2 | O:sheep-baa/sheep_baa.flac |
| frog | 0.49 / 0.32 / 0.59 | -15.1 / -15.5 / -15.4 | -4.7 / -2.7 / -4.4 | 0 / 0 / 0 | 2 / 1 / 0 | O:frog-croaks/croak_03.mp3, O:frog-croaks/croak_04.mp3, O:ribbit-frog-sounds/ribbit_01.mp3, O:frog-croaks/croak_02.mp3 |
| hamster | 0.44 / 0.44 / 0.56 | -15.5 / -15.4 / -15.2 | -10.9 / -8.1 / -8.3 | 0 / 0 / 0 | 1 / 8 / 12 | O:squeaky-rat/qubodupSqueakyRatAttack.flac, O:squeaky-rat/qubodupSqueakyRatPain.flac, V:mobs_mc_rabbit_random.2.ogg, O:squeaky-rat/qubodupSqueakyRatDeath.flac |
| squirrel | 0.62 / 0.26 / 0.75 | -15.4 / -15.5 / -15.4 | -2.0 / -2.2 / -6.3 | 0 / 0 / 0 | 1 / 3 / 8 | O:some-animal-noise/some animal noise.wav, V:mobs_mc_chicken_buck.3.ogg, O:squeaky-rat/qubodupSqueakyRatDeath.flac |
| sheep | 0.7 / 0.62 / 0.94 | -15.4 / -15.5 / -15.2 | -1.5 / -7.1 / -1.7 | 0 / 0 / 0 | 8 / 33 / 11 | O:sheep-baa/sheep_baa.flac, O:baby-animals-sounds-pack/Baa.ogg |
| chick | 0.65 / 0.28 / 0.52 | -15.5 / -15.6 / -15.4 | -4.5 / -8.1 / -8.8 | 0 / 0 / 0 | 61 / 64 / 77 | O:baby-animals-sounds-pack/Peeps.ogg, V:mobs_mc_chicken_child.ogg |
| turtle | 0.86 / 0.45 / 0.71 | -15.4 / -15.4 / -15.3 | -1.5 / -4.6 / -2.2 | 11 / 0 / 14 | 3 / 13 / 0 | O:dog-grunt/dog-frieda-grunt-96khz-01.flac, O:80-cc0-creature-sfx/breath.ogg, G:impact-sounds/impactWood_medium_002.mp3 |
| mouse | 0.27 / 0.28 / 0.43 | -15.5 / -15.2 / -15.2 | -9.7 / -6.6 / -8.3 | 0 / 0 / 0 | 43 / 7 / 32 | O:squeaky-rat/qubodupSqueakyRatAttack.flac, O:squeaky-rat/qubodupSqueakyRatPain.flac |
| pug | 0.68 / 0.42 / 0.82 | -15.5 / -15.3 / -15.4 | -2.2 / -1.6 / -3.1 | 9 / 2 / 0 | 1 / 5 / 0 | O:dog-grunt/dog-frieda-grunt-96khz-01.flac, O:dog-sounds/Dog Bark 3.wav, O:80-cc0-creature-sfx/nose.ogg, O:dog-sounds/Dog Bark 1.wav, O:dog-growl/dog-growl.ogg |
| pig | 0.41 / 0.34 / 0.82 | -15.7 / -15.6 / -15.4 | -3.4 / -2.3 / -5.1 | 1 / 0 / 0 | 9 / 9 / 8 | O:dog-grunt/dog-frieda-grunt-96khz-01.flac, O:boar-0/boar_0.ogg, O:baby-animals-sounds-pack/Squeal.ogg |
| cow | 0.86 / 0.62 / 0.95 | -15.5 / -15.4 / -15.4 | -3.9 / -2.8 / -4.5 | 0 / 0 / 0 | 0 / 5 / 7 | V:mobs_mc_cow.ogg, O:baby-animals-sounds-pack/Moo.ogg |
| goose | 0.44 / 0.48 / 0.92 | -15.3 / -15.4 / -15.4 | -3.8 / -5.3 / -5.1 | 0 / 0 / 0 | 0 / 1 / 1 | O:peacock-scream/peacockscream.flac |
| skunk | 0.67 / 0.5 / 0.77 | -15.4 / -15.2 / -15.3 | -7.0 / -2.0 / -6.3 | 0 / 3 / 0 | 2 / 13 / 8 | O:squeaky-rat/qubodupSqueakyRatPain.flac, G:impact-sounds/impactWood_medium_000.mp3, O:squeaky-rat/qubodupSqueakyRatDeath.flac |
| beaver | 0.81 / 0.51 / 0.74 | -15.5 / -15.5 / -15.5 | -7.1 / -5.8 / -9.5 | 0 / 0 / 1 | 0 / 0 / 1 | L:40-cc0-water-splash-slime-sfx/splash_03.ogg, O:dog-sounds/Sad Dog.wav, V:mobs_mc_wolf_hurt.1.ogg, L:40-cc0-water-splash-slime-sfx/splash_07.ogg, G:impact-sounds/impactPlank_medium_001.mp3 |
| sloth | 0.73 / 0.73 / 0.62 | -15.4 / -15.4 / -15.5 | -7.3 / -5.5 / -10.6 | 0 / 0 / 0 | 0 / 8 / 1 | O:dog-sounds/Sad Dog.wav, O:80-cc0-creature-sfx/breath.ogg |
| parrot | 0.77 / 0.37 / 1.0 | -15.5 / -15.4 / -15.4 | -9.2 / -8.0 / -5.6 | 0 / 0 / 0 | 25 / 4 / 19 | N:bluejay.ogg |
| llama | 0.72 / 0.54 / 0.65 | -15.4 / -15.4 / -15.5 | -5.6 / -4.9 / -4.9 | 0 / 0 / 0 | 1 / 3 / 1 | O:camel-groan/camel_01.flac, O:80-cc0-creature-sfx/spit_01.ogg, O:80-cc0-creature-sfx/spit_03.ogg, O:camel-groan/camel_02.flac |
| gecko | 0.62 / 0.37 / 0.57 | -15.6 / -15.2 / -15.3 | -3.8 / -3.0 / -4.7 | 0 / 0 / 0 | 0 / 19 / 0 | O:frog-croaks/croak_02.mp3, V:mobs_mc_rabbit_random.3.ogg, O:frog-croaks/croak_04.mp3 |
| hippo | 1.1 / 0.66 / 0.77 | -15.4 / -15.4 / -15.4 | -3.2 / -2.6 / -5.1 | 8 / 13 / 6 | 0 / 1 / 2 | O:dog-grunt/dog-frieda-grunt-96khz-01.flac, O:donkey-bray/donkey_bray_-_starninjas_0.ogg, L:40-cc0-water-splash-slime-sfx/bubble_02.ogg, O:80-cc0-creture-sfx-2/grunt_06.ogg, O:baby-animals-sounds-pack/Moo.ogg |

### Effects
| Name | Seconds | Loudness | Peak | Low % | 3-5k % | Files |
|---|---|---|---|---|---|---|
| hit | 0.21 / 0.21 / 0.11 / 0.15 / 0.24 / 0.19 | -16.2 / -16.2 / -16.2 / -16.3 / -16.1 / -16.3 | -3.3 / -2.4 / -1.8 / -2.4 / -3.4 / -1.4 | 1 / 2 / 1 / 1 / 1 / 1 | 7 / 11 / 6 / 8 / 7 / 8 | O:37-hitspunches/hit09.mp3.flac, G:impact-sounds/footstep_concrete_000.mp3, G:impact-sounds/impactGeneric_light_000.mp3, O:37-hitspunches/hit12.mp3.flac, G:impact-sounds/footstep_concrete_001.mp3, G:impact-sounds/impactGeneric_light_001.mp3, O:37-hitspunches/hit25.mp3.flac, G:impact-sounds/footstep_concrete_002.mp3, G:impact-sounds/impactGeneric_light_002.mp3, O:37-hitspunches/hit32.mp3.flac, G:impact-sounds/footstep_concrete_003.mp3, G:impact-sounds/impactGeneric_light_003.mp3, O:37-hitspunches/hit37.mp3.flac, G:impact-sounds/footstep_concrete_004.mp3, G:impact-sounds/impactGeneric_light_004.mp3, O:37-hitspunches/hit31.mp3.flac |
| crit | 0.23 / 0.23 / 0.24 / 0.23 | -16.3 / -16.3 / -16.2 / -16.2 | -5.2 / -5.1 / -4.6 / -5.3 | 2 / 3 / 2 / 4 | 5 / 6 / 4 / 6 | O:37-hitspunches/hit08.mp3.flac, G:impact-sounds/impactGlass_light_000.mp3, G:impact-sounds/impactMetal_light_000.mp3, G:impact-sounds/impactPunch_medium_000.mp3, G:opengameart/whip-1.mp3, O:37-hitspunches/hit21.mp3.flac, G:impact-sounds/impactGlass_light_001.mp3, G:impact-sounds/impactMetal_light_001.mp3, G:impact-sounds/impactPunch_medium_001.mp3, O:37-hitspunches/hit27.mp3.flac, G:impact-sounds/impactGlass_light_002.mp3, G:impact-sounds/impactMetal_light_002.mp3, G:impact-sounds/impactPunch_medium_002.mp3, O:37-hitspunches/hit05.mp3.flac, G:impact-sounds/impactGlass_light_003.mp3, G:impact-sounds/impactMetal_light_003.mp3, G:impact-sounds/impactPunch_medium_003.mp3 |
| critb | 0.5 | -16.4 | -4.7 | 0 | 59 | W:shimmers/shimmer-short-sparkle.wav |
| stone | 0.42 / 0.42 / 0.42 / 0.42 | -16.5 / -16.5 / -16.8 / -16.6 | -1.9 / -1.9 / -1.1 / -1.5 | 38 / 43 / 10 / 39 | 2 / 1 / 4 / 2 | L:75-cc0-breaking-falling-hit-sfx/bfh1_rock_falling_01.ogg, G:impact-sounds/impactMining_000.mp3, L:75-cc0-breaking-falling-hit-sfx/bfh1_rock_falling_02.ogg, G:impact-sounds/impactMining_001.mp3, L:75-cc0-breaking-falling-hit-sfx/bfh1_rock_falling_03.ogg, G:impact-sounds/impactMining_002.mp3, L:75-cc0-breaking-falling-hit-sfx/bfh1_rock_falling_04.ogg, G:impact-sounds/impactMining_003.mp3 |
| squish | 0.42 / 0.42 / 0.28 / 0.35 | -16.0 / -16.4 / -16.3 / -16.3 | -3.6 / -3.1 / -2.7 / -3.6 | 0 / 0 / 0 / 0 | 8 / 10 / 9 / 9 | L:40-cc0-water-splash-slime-sfx/slime_02.ogg, G:opengameart/squish-2.mp3, W:pops/pop-large-bubble.wav, L:40-cc0-water-splash-slime-sfx/slime_03.ogg, G:opengameart/squish-3.mp3, L:40-cc0-water-splash-slime-sfx/slime_04.ogg, G:opengameart/squish-4.mp3, L:40-cc0-water-splash-slime-sfx/slime_05.ogg, G:opengameart/squish-5.mp3 |
| boom | 0.71 / 0.85 / 0.85 | -16.4 / -16.5 / -16.4 | -6.9 / -5.1 / -7.0 | 13 / 11 / 3 | 2 / 3 / 2 | L:75-cc0-breaking-falling-hit-sfx/bfh1_rock_falling_04.ogg, L:80-CC0-RPG-SFX/spell_fire_01.ogg, G:sci-fi-sounds/explosionCrunch_000.mp3, L:75-cc0-breaking-falling-hit-sfx/bfh1_rock_falling_05.ogg, L:80-CC0-RPG-SFX/spell_fire_02.ogg, G:sci-fi-sounds/explosionCrunch_001.mp3, L:75-cc0-breaking-falling-hit-sfx/bfh1_rock_falling_06.ogg, L:80-CC0-RPG-SFX/spell_fire_03.ogg, G:sci-fi-sounds/explosionCrunch_002.mp3 |
| big | 1.38 / 1.5 | -16.4 / -16.4 | -6.7 / -5.7 | 23 / 15 | 2 / 1 | L:75-cc0-breaking-falling-hit-sfx/bfh1_rock_breaking_01.ogg, G:sci-fi-sounds/explosionCrunch_000.mp3, W:cinematic-hits/cinematic-slam-big.wav, G:sci-fi-sounds/explosionCrunch_001.mp3, W:cinematic-hits/cinematic-drum-massive.wav |
| flame | 0.62 / 0.62 / 0.62 / 0.62 | -16.2 / -15.9 / -16.1 / -15.9 | -1.9 / -6.5 / -1.9 / -1.3 | 13 / 9 / 11 / 26 | 13 / 11 / 9 / 8 | L:80-CC0-RPG-SFX/spell_fire_01.ogg, G:opengameart/campfire-1.mp3, G:sci-fi-sounds/thrusterFire_000.mp3, L:80-CC0-RPG-SFX/spell_fire_02.ogg, G:sci-fi-sounds/thrusterFire_001.mp3, L:80-CC0-RPG-SFX/spell_fire_03.ogg, G:sci-fi-sounds/thrusterFire_002.mp3, L:80-CC0-RPG-SFX/spell_fire_04.ogg, G:sci-fi-sounds/thrusterFire_003.mp3 |
| fireball | 1.04 / 0.8 | -16.4 / -16.0 | -6.4 / -2.1 | 18 / 9 | 2 / 11 | O:fireball-1/105016__julien-matthey__jm-fx-fireball-01.wav, L:80-CC0-RPG-SFX/spell_fire_06.ogg, G:sci-fi-sounds/explosionCrunch_003.mp3 |
| sizzle | 0.6 / 0.6 | -16.1 / -15.9 | -2.0 / -0.9 | 0 / 0 | 7 / 13 | G:freesound/frying_sizzle-1.mp3, G:freesound/frying_sizzle-3.mp3 |
| zap | 0.39 / 0.39 / 0.39 / 0.33 | -15.8 / -16.2 / -16.0 / -16.2 | -6.2 / -3.0 / -3.9 / -6.3 | 0 / 1 / 17 / 0 | 12 / 9 / 6 / 13 | G:opengameart/electric-1.mp3, O:electricity-game-sound-pack/hit.wav, O:electricity-game-sound-pack/shieldhit.wav, O:electricity-game-sound-pack/groundhit.wav |
| bolt | 0.94 / 0.95 / 0.95 | -16.5 / -16.6 / -16.4 | -6.8 / -6.8 / -5.9 | 8 / 9 / 11 | 5 / 5 / 5 | F:plinkfx/nature/thunder-crack-1.wav, G:opengameart/electric-1.mp3, G:opengameart/thunder-1.mp3, F:plinkfx/nature/thunder-crack-2.wav, F:plinkfx/nature/thunder-crack-3.wav |
| thunder | 1.7 | -16.4 | -1.4 | 32 | 5 | W:cinematic-hits/cinematic-thunder-big.wav |
| splash | 0.5 / 0.48 / 0.54 | -16.0 / -16.3 / -16.0 | -3.1 / -1.4 / -1.6 | 0 / 3 / 0 | 14 / 2 / 17 | L:40-cc0-water-splash-slime-sfx/bubble_01.ogg, L:40-cc0-water-splash-slime-sfx/splash_01.ogg, G:opengameart/splash-2.mp3, L:40-cc0-water-splash-slime-sfx/bubble_02.ogg, L:40-cc0-water-splash-slime-sfx/splash_02.ogg, G:opengameart/splash-4.mp3, L:40-cc0-water-splash-slime-sfx/bubble_03.ogg, L:40-cc0-water-splash-slime-sfx/splash_03.ogg, G:opengameart/splash-5.mp3 |
| jet | 0.29 / 0.39 | -16.5 / -16.8 | -1.8 / -3.4 | 0 / 0 | 2 / 5 | L:40-cc0-water-splash-slime-sfx/splash_10.ogg, G:opengameart/spray-1.mp3, L:40-cc0-water-splash-slime-sfx/splash_11.ogg, G:opengameart/spray-2.mp3 |
| wave | 1.7 / 1.7 | -16.2 / -16.1 | -4.8 / -5.6 | 1 / 1 | 5 / 8 | L:40-cc0-water-splash-slime-sfx/splash_12.ogg, G:opengameart/ocean_wave-2.mp3, G:opengameart/ocean_wave-3.mp3, G:opengameart/splash-1.mp3 |
| bub | 0.32 / 0.22 / 0.28 | -16.4 / -16.5 / -16.5 | -3.8 / -4.1 / -2.5 | 1 / 5 / 0 | 1 / 0 / 2 | L:40-cc0-water-splash-slime-sfx/bubble_01.ogg, L:40-cc0-water-splash-slime-sfx/bubble_02.ogg, L:40-cc0-water-splash-slime-sfx/bubble_03.ogg |
| frost | 0.64 / 0.69 / 0.66 | -16.4 / -16.1 / -16.2 | -1.5 / -4.5 / -2.7 | 4 / 2 / 2 | 11 / 10 / 10 | O:ice-breakingshattering/LedasLuzta.ogg, G:impact-sounds/impactGlass_medium_000.mp3, G:opengameart/ice-1.mp3, O:ice-breakingshattering/LedasLuzta5.ogg, G:impact-sounds/impactGlass_medium_001.mp3, G:opengameart/ice-2.mp3, O:ice-breakingshattering/LedasLuzta4.ogg, G:impact-sounds/impactGlass_medium_002.mp3, G:opengameart/ice-3.mp3 |
| icehit | 0.18 / 0.19 / 0.19 / 0.18 | -16.5 / -16.4 / -16.5 / -16.4 | -1.9 / -1.7 / -1.6 / -1.4 | 1 / 7 / 11 / 4 | 0 / 0 / 0 / 0 | G:impact-sounds/footstep_snow_000.mp3, G:impact-sounds/impactGlass_light_000.mp3, G:impact-sounds/footstep_snow_001.mp3, G:impact-sounds/impactGlass_light_001.mp3, G:impact-sounds/footstep_snow_002.mp3, G:impact-sounds/impactGlass_light_002.mp3, G:impact-sounds/footstep_snow_003.mp3, G:impact-sounds/impactGlass_light_003.mp3 |
| cold | 1.29 / 1.27 | -16.5 / -16.3 | -1.5 / -2.7 | 0 / 1 | 1 / 11 | O:ice-spells/coldsnap.wav, G:opengameart/wind-2.mp3, O:freeze-spell-0/freeze.wav |
| leaf | 0.42 / 0.42 / 0.42 / 0.42 | -16.5 / -16.4 / -16.3 / -16.7 | -4.9 / -2.0 / -5.4 / -5.9 | 1 / 0 / 2 / 0 | 13 / 8 / 10 / 10 | G:impact-sounds/footstep_grass_000.mp3, G:opengameart/leaves-1.mp3, G:opengameart/whoosh-1.mp3, G:impact-sounds/footstep_grass_001.mp3, G:opengameart/leaves-2.mp3, G:opengameart/whoosh-2.mp3, G:impact-sounds/footstep_grass_002.mp3, G:opengameart/leaves-3.mp3, G:opengameart/whoosh-3.mp3, G:impact-sounds/footstep_grass_003.mp3, G:opengameart/leaves-4.mp3, G:opengameart/whoosh-4.mp3 |
| root | 0.53 / 0.55 / 0.55 | -16.4 / -16.8 / -16.1 | -2.2 / -1.3 / -1.5 | 1 / 1 / 1 | 6 / 6 / 8 | L:75-cc0-breaking-falling-hit-sfx/bfh1_wood_breaking_01.ogg, G:opengameart/leaves-3.mp3, G:opengameart/twig_snap-1.mp3, L:75-cc0-breaking-falling-hit-sfx/bfh1_wood_breaking_02.ogg, G:opengameart/leaves-4.mp3, G:opengameart/twig_snap-2.mp3, L:75-cc0-breaking-falling-hit-sfx/bfh1_wood_breaking_03.ogg, G:opengameart/leaves-5.mp3 |
| whoosh | 0.27 / 0.19 / 0.17 / 0.14 | -16.3 / -16.6 / -16.4 / -16.3 | -4.1 / -2.8 / -2.1 / -2.2 | 0 / 0 / 0 / 0 | 9 / 7 / 12 / 1 | W:swipes/swipe-medium-soft.wav, W:whooshes/whoosh-fast-soft.wav, W:whooshes/whoosh-fast-medium.wav, W:swishes-and-zips/swish-medium.wav |
| storm | 1.55 | -15.9 | -6.3 | 0 | 4 | G:opengameart/whoosh-4.mp3, G:opengameart/wind-1.mp3 |
| slash | 0.28 / 0.32 / 0.28 / 0.32 | -16.3 / -16.3 / -16.3 / -16.3 | -4.6 / -2.2 / -2.1 / -2.2 | 2 / 1 / 1 / 0 | 8 / 7 / 10 / 10 | L:80-CC0-RPG-SFX/blade_01.ogg, O:swishes-sound-pack/swish-7.wav, G:rpg-audio/knifeSlice.mp3, L:80-CC0-RPG-SFX/blade_02.ogg, O:swishes-sound-pack/swish-8.wav, G:rpg-audio/knifeSlice2.mp3, L:80-CC0-RPG-SFX/blade_03.ogg, O:swishes-sound-pack/swish-9.wav, O:swishes-sound-pack/swish-10.wav |
| roar | 0.9 / 0.82 | -16.5 / -16.5 | -7.3 / -6.5 | 0 / 56 | 0 / 1 | O:80-cc0-creture-sfx-2/roar_05.ogg, O:bear-growls/bear_02.flac, O:80-cc0-creture-sfx-2/roar_06.ogg, O:monster-or-beast-sounds/Beast Growl 5.wav |
| broar | 1.5 / 1.5 | -16.4 / -16.5 | -7.4 / -7.2 | 4 / 1 | 0 / 0 | O:bear-growls/bear_01.flac, O:cc0-deep-monster-roar/monster_roar.wav, O:gorilla-sounds/gorilla_roar.flac, O:bear-growls/bear_02.flac, O:t-rex-calls/t-rex_calls.mp3 |
| drum | 0.9 / 0.31 / 0.58 | -16.6 / -16.5 / -16.4 | -1.9 / -1.9 / -1.8 | 12 / 0 / 31 | 0 / 1 / 1 | W:cinematic-hits/cinematic-drum-big.wav, G:opengameart/drum-1.mp3, G:opengameart/drum-3.mp3 |
| gong | 1.07 | -16.5 | -3.4 | 0 | 0 | G:impact-sounds/impactBell_heavy_000.mp3 |
| bell | 0.27 / 0.6 | -16.4 / -16.7 | -0.7 / -2.0 | 0 / 0 | 1 / 5 | G:opengameart/bell-2.mp3, G:opengameart/bell-4.mp3 |
| chime | 0.9 / 0.9 / 0.89 | -16.5 / -16.4 / -16.5 | -8.6 / -6.9 / -8.3 | 0 / 0 / 0 | 0 / 0 / 0 | G:opengameart/chime-1.mp3, G:opengameart/chime-2.mp3, G:opengameart/chime-4.mp3 |
| steel | 0.81 / 1.18 | -16.5 / -16.4 | -5.0 / -4.7 | 0 / 0 | 1 / 1 | G:music-jingles/jingles_STEEL10.mp3, G:music-jingles/jingles_STEEL02.mp3 |
| magic | 1.0 / 1.0 / 1.0 / 1.0 | -16.4 / -16.5 / -16.6 / -16.3 | -6.9 / -6.3 / -8.8 / -6.4 | 0 / 1 / 1 / 0 | 11 / 1 / 25 / 11 | G:opengameart/magic-2.mp3, G:opengameart/magic-3.mp3, G:opengameart/magic-5.mp3, O:magic-spell-sfx/magical_6_0.ogg |
| spark | 0.82 / 0.85 | -16.3 / -16.4 | -4.1 / -5.4 | 0 / 0 | 51 / 9 | W:shimmers/shimmer-medium-sparkle.wav, W:shimmers/shimmer-medium-bright.wav |
| heal | 0.79 / 0.85 | -16.5 / -16.4 | -5.9 / -10.2 | 0 / 0 | 4 / 0 | O:cure-magic/Cure4.wav, W:shimmers/shimmer-short-soft.wav, O:cure-magic/Cure2.wav |
| clang | 0.7 / 0.7 / 0.7 | -16.5 / -16.4 / -16.5 | -1.9 / -2.2 / -2.0 | 5 / 4 / 12 | 1 / 0 / 1 | G:freesound/frying_sizzle-2.mp3, G:impact-sounds/impactMetal_heavy_001.mp3, G:opengameart/clang-1.mp3, G:impact-sounds/impactMetal_heavy_002.mp3, G:opengameart/clang-2.mp3, G:impact-sounds/impactMetal_heavy_003.mp3, G:opengameart/clang-3.mp3 |
| steam | 0.7 / 0.71 | -17.2 / -17.2 | -6.6 / -7.8 | 0 / 0 | 10 / 14 | G:opengameart/hiss-1.mp3, G:opengameart/hiss-3.mp3 |
| wood | 0.28 / 0.16 / 0.18 | -16.6 / -17.2 / -16.5 | -1.9 / -1.9 / -1.8 | 5 / 20 / 12 | 1 / 2 / 0 | G:impact-sounds/impactPlank_medium_000.mp3, G:opengameart/wood_chop-1.mp3, G:impact-sounds/impactPlank_medium_001.mp3, G:opengameart/wood_chop-2.mp3, G:impact-sounds/impactPlank_medium_002.mp3, G:opengameart/wood_chop-3.mp3 |
| thud | 0.27 / 0.3 / 0.31 | -16.5 / -16.4 / -16.7 | -2.1 / -2.0 / -1.7 | 32 / 24 / 28 | 0 / 0 / 0 | G:impact-sounds/impactSoft_heavy_000.mp3, G:rpg-audio/bookPlace1.mp3, G:impact-sounds/impactSoft_heavy_001.mp3, G:rpg-audio/bookPlace2.mp3, G:impact-sounds/impactSoft_heavy_002.mp3, G:rpg-audio/bookPlace3.mp3 |
| bees | 0.85 / 0.87 | -16.5 / -16.4 | -1.8 / -4.1 | 0 / 0 | 1 / 1 | F:plinkfx/creature/bee-buzz-1.wav, F:plinkfx/creature/bee-buzz-2.wav, F:plinkfx/creature/bee-buzz-3.wav, F:plinkfx/creature/bee-buzz-4.wav |
| neon | 0.42 / 0.42 | -16.4 / -16.3 | -1.0 / -2.1 | 0 / 0 | 7 / 6 | O:electric-buzz/buzz_0.ogg, G:opengameart/ding-2.mp3, G:opengameart/ding-3.mp3 |
| paper | 0.32 / 0.31 / 0.32 | -16.5 / -16.2 / -16.4 | -3.3 / -1.1 / -3.5 | 2 / 0 / 2 | 10 / 14 / 10 | O:swishes-sound-pack/swish-5.wav, G:opengameart/page_turn-1.mp3, O:swishes-sound-pack/swish-6.wav, G:opengameart/page_turn-2.mp3, O:swishes-sound-pack/swish-8.wav, G:opengameart/page_turn-4.mp3 |
| cup | 0.31 / 0.36 / 0.38 | -16.9 / -16.2 / -16.2 | -2.1 / -4.4 / -0.7 | 4 / 0 / 0 | 15 / 8 / 12 | L:40-cc0-water-splash-slime-sfx/splash_04.ogg, G:freesound/porcelain-1.mp3, L:40-cc0-water-splash-slime-sfx/splash_06.ogg, G:freesound/porcelain-3.mp3, L:40-cc0-water-splash-slime-sfx/splash_07.ogg, G:freesound/porcelain-4.mp3 |
| slide | 0.78 | -16.2 | -5.3 | 2 | 15 | G:impact-sounds/impactPlate_heavy_001.mp3, W:foley/foley-glass-slide.wav |
| sonic | 0.6 / 0.54 | -16.4 / -16.4 | -5.4 / -5.6 | 1 / 0 | 0 / 0 | made by the tool |
| beam | 1.1 | -16.4 | -9.0 | 5 | 2 | G:sci-fi-sounds/forceField_000.mp3, W:shimmers/shimmer-long-soft.wav |
| glass | 0.36 / 0.33 / 0.49 | -16.2 / -16.5 / -16.3 | -1.9 / -1.8 / -1.8 | 1 / 1 / 2 | 8 / 2 / 1 | L:75-cc0-breaking-falling-hit-sfx/bfh1_glass_breaking_01.ogg, G:impact-sounds/impactGlass_medium_000.mp3, W:pops/pop-medium-out.wav, L:75-cc0-breaking-falling-hit-sfx/bfh1_glass_breaking_02.ogg, G:impact-sounds/impactGlass_medium_001.mp3, L:75-cc0-breaking-falling-hit-sfx/bfh1_glass_breaking_03.ogg, G:impact-sounds/impactGlass_medium_002.mp3 |
| metal | 0.18 / 0.17 / 0.13 / 0.25 | -16.4 / -16.4 / -16.7 / -16.3 | -1.8 / -1.7 / -1.6 / -2.7 | 0 / 0 / 0 / 0 | 15 / 17 / 24 / 19 | G:impact-sounds/impactMetal_light_000.mp3, G:impact-sounds/impactPlate_light_000.mp3, G:impact-sounds/impactMetal_light_001.mp3, G:impact-sounds/impactPlate_light_001.mp3, G:impact-sounds/impactMetal_light_002.mp3, G:impact-sounds/impactPlate_light_002.mp3, G:impact-sounds/impactMetal_light_003.mp3, G:impact-sounds/impactPlate_light_003.mp3 |
| shell | 0.41 / 0.34 | -16.2 / -16.4 | -1.8 / -2.5 | 2 / 5 | 5 / 3 | L:75-cc0-breaking-falling-hit-sfx/bfh1_breaking_01.ogg, G:impact-sounds/impactPlate_heavy_000.mp3, L:75-cc0-breaking-falling-hit-sfx/bfh1_breaking_02.ogg, G:impact-sounds/impactPlate_heavy_002.mp3 |
| spring | 0.31 / 0.38 | -16.2 / -16.3 | -2.0 / -9.2 | 0 / 0 | 11 / 15 | G:opengameart/spring-3.mp3, G:opengameart/spring-5.mp3 |
| bite | 0.28 / 0.28 | -16.1 / -15.9 | -3.3 / -0.7 | 0 / 0 | 15 / 9 | O:80-cc0-creature-sfx/eat_01.ogg, G:rpg-audio/knifeSlice.mp3, O:80-cc0-creature-sfx/eat_03.ogg, G:rpg-audio/knifeSlice2.mp3 |
| grow | 0.65 | -16.5 | -4.6 | 0 | 1 | W:shape-changes/transform-grow.wav |
| morph | 0.82 | -16.3 | -5.7 | 0 | 2 | W:risers-and-fallers/riser-1s-soft.wav, W:shape-changes/transform-morph.wav |
| fail1 | 0.48 | -16.5 | -7.5 | 0 | 0 | W:notifications/notification-failure-wobble.wav |
| fail2 | 0.8 | -16.3 | -4.0 | 0 | 7 | W:shape-changes/transform-deflate.wav |
| spore | 0.46 | -16.4 | -3.2 | 1 | 1 | G:opengameart/bubbles-2.mp3 |
| frog | 0.7 | -16.5 | -7.0 | 1 | 0 | O:mutant-frog/mutant_frog-2.wav, G:opengameart/frog-1.mp3 |
| flap | 0.35 / 0.35 | -16.3 / -16.4 | -0.9 / -3.0 | 0 / 28 | 5 / 0 | G:opengameart/wing_flap-2.mp3, G:opengameart/wing_flap-1.mp3 |
| coin | 0.34 / 0.45 / 0.45 | -16.9 / -16.3 / -16.6 | -1.6 / -1.5 / -1.8 | 0 / 0 / 0 | 18 / 17 / 51 | L:80-CC0-RPG-SFX/item_coins_01.ogg, L:80-CC0-RPG-SFX/item_coins_03.ogg, W:money/money-coin-drop.wav |
| tick | 0.07 / 0.13 | -17.8 / -17.0 | -1.8 / -1.7 | 4 / 0 | 7 / 8 | G:opengameart/clock_tick-1.mp3, G:opengameart/clock_tick-3.mp3 |
| rattle | 0.75 | -16.2 | -8.4 | 0 | 48 | N:RattleSnake.ogg |
| tap | 0.02 / 0.02 / 0.02 | -22.6 / -25.2 / -23.3 | -1.9 / -2.0 / -1.7 | 0 / 1 / 1 | 0 / 0 / 0 | W:interface/click-tap-medium.wav, W:interface/click-tap-soft.wav, W:interface/click-button-soft.wav |
| tog | 0.04 | -22.8 | -1.9 | 0 | 1 | W:interface/click-toggle-on-soft.wav |
| pick | 0.04 / 0.05 | -18.4 / -17.3 | -1.5 / -2.0 | 0 / 0 | 1 / 0 | W:pops/pop-small-in.wav, W:pops/pop-medium-in.wav |
| grass | 0.1 / 0.14 / 0.14 | -17.1 / -17.3 / -17.0 | -1.8 / -1.4 / -1.3 | 70 / 56 / 53 | 0 / 1 / 1 | G:impact-sounds/footstep_grass_000.mp3, G:impact-sounds/impactSoft_medium_000.mp3, G:impact-sounds/footstep_grass_001.mp3, G:impact-sounds/impactSoft_medium_001.mp3, G:impact-sounds/footstep_grass_002.mp3, G:impact-sounds/impactSoft_medium_002.mp3 |
| no | 0.28 | -16.6 | -2.0 | 0 | 0 | W:notifications/notification-failure-knock.wav |
| eat | 0.46 / 0.55 | -16.0 / -16.3 | -2.4 / -1.7 | 0 / 0 | 13 / 11 | G:opengameart/eat-1.mp3, G:opengameart/eat-4.mp3 |
| win | 1.4 | -16.4 | -4.2 | 0 | 0 | G:music-jingles/jingles_STEEL07.mp3 |
| win2 | 1.42 | -16.4 | -5.1 | 0 | 4 | W:logo-stings/sting-bright-long.wav |
| cheer | 1.4 | -15.7 | -1.5 | 0 | 15 | W:celebration/celebration-confetti.wav |
| lose | 1.19 | -16.4 | -7.2 | 0 | 0 | W:notifications/notification-failure-fall.wav |
| fanf | 0.43 | -16.4 | -6.2 | 0 | 0 | W:notifications/notification-success-flourish.wav |
| stage | 0.59 | -16.3 | -5.2 | 18 | 7 | G:music-jingles/jingles_HIT05.mp3 |
| gift | 0.75 | -16.4 | -7.9 | 1 | 0 | W:everyday-props/props-box-open.wav, W:notifications/notification-success-sparkle.wav |
| pizz | 0.8 / 0.8 | -16.4 / -16.5 | -7.6 / -6.0 | 0 / 0 | 0 / 0 | G:music-jingles/jingles_PIZZI01.mp3, G:music-jingles/jingles_PIZZI07.mp3 |
| organ | 0.83 | -16.4 | -6.3 | 0 | 0 | made by the tool |
| shake | 0.33 | -24.1 | -1.8 | 0 | 34 | G:casino-audio/dice-shake-1.mp3 |
| forest | 14.99 | -17.8 | -7.6 | 0 | 38 | G:opengameart/forest-1.mp3 |
