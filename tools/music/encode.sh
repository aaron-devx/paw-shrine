#!/bin/sh
# 32 kHz joint stereo MP3, about 60 kbit/s average, no metadata
cd "$(dirname "$0")"; mkdir -p out
for n in home battle1 battle2 boss summon victory defeat; do
 nice -n 5 ffmpeg -v error -y -i build/$n.wav -af aresample=32000:resampler=swr:filter_size=64:dither_method=triangular -c:a libmp3lame -abr 1 -b:a ${1:-60}k -compression_level 0 -map_metadata -1 -id3v2_version 0 -write_id3v1 0 out/$n.mp3
done; ls -l out; du -cb out/*.mp3 | tail -1
