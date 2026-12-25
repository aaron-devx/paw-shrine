# Paw Shrine: music plan

**What the reading says**
- Repetition is what makes players switch music off. A track is best at least half as long as the time spent on the screen; more than about 5 repeats in a row is the worst case ([Game Developer](https://gamedeveloper.com/audio/rethinking-the-audio-loop-in-games)). A mobile team grew to hate a one-minute track that looped 10 to 15 times a session ([Mighty Bear Games](https://medium.com/mighty-bear-games/quick-tips-for-mobile-game-audio-success-eac6b5f38bd9)). So: 60 to 80 s loops with 4 to 6 different sections, lead instrument changing every 8 bars, and quieter "breath" sections.
- Where combat sound never stops, neutral stage music works best, and hard ducking sounds broken ([MY.GAMES](https://about.my.games/blog/399-a-quick-practical-primer-on-crafting-memorable-game-music)). So: music low, broad dip around 3 kHz, soft highs, no hi-hat wall, no heavy ducking.
- Phone speakers lose deep bass, so taiko are tuned up (70 to 100 Hz with rim and slap) and bass is doubled an octave higher.

**Japanese colour (working knowledge of the scales)**
- Yonanuki major 1 2 3 5 6 (no 4th and 7th): warm, folk song. Home, battle1, summon, victory.
- Hirajoshi 1 2 b3 5 b6 and miyako-bushi 1 b2 4 5 b6: shadow, tension. Battle2, boss, defeat.
- Western chords underneath keep it cosy and easy to like.
- Koto, shamisen, shakuhachi, bamboo-flute part (played by a piccolo sample), taiko, kane (small hand bell), suzu (jingle bells), wood blocks.

**The motif: "two hops and a pounce"**
Steps 3 5 | 6 (long) 5 3 2 | then a leap up: 6 (long) 5 3. In minor the 3 and 6 are lowered (b3, b6) and the same tune turns into danger. Victory runs it upward to the high tonic. Defeat lets it fall b6 5 b3 2 1.

| Track | Key | BPM | Loop | Form (bars) | Leads |
|---|---|---|---|---|---|
| home | D major | 96, light swing | 70 s | A8 A'8 B8 bridge 4 | koto, shakuhachi, flute, music box |
| battle1 | G major | 132, festival bounce | 80 s | A8 A'8 B8 break 4 A8 B'8 | shamisen, bamboo flute, ocarina |
| battle2 | D minor, B in F major | 144 | 80 s | intro 4 A8 A'8 B8 A8 C8 turn 4 | shamisen, shakuhachi, horns |
| boss | E minor | 160 | 60 s | intro 4 A8 B8 break 4 A8 climax 8 | horns, brass, shamisen, big taiko |
| summon | D major, borrowed Bb and C | 80 | 24 s | 8 | celesta, harp, choir |
| victory | G major | 150 | 4.6 s | rising | brass, bamboo flute, taiko, bells, koto run |
| defeat | D minor | 72 | 4.0 s | falling | solo shakuhachi, low strings, 3 koto notes, no drums |

**Sound:** real recorded samples; notes start a little early where the instrument speaks slowly; tiny random timing, force and tuning; growing vibrato, scoops and grace notes; one shared room made for this set; gentle compression.

**Format:** MP3, 32 kHz stereo, about 60 kbit/s. The game's sounds are MP3 already, and Android and iPhone both decode it. 32 kHz keeps everything up to about 15 kHz.

**Seamless loops:** the piece is played twice and the second pass is cut out, so tails wrap. Each file has wrapped music before and after the loop points; loop length is exact, so a decoder that shifts the sound by some milliseconds still loops cleanly. The jump sits in the quiet just before the first beat.
