#!/bin/bash
# rend.sh S10 END_FRAMES SOUND.py OUT.mp4 : render an Episode 3 scene in two halves, mix its sound, join
n=$1;F=$2;snd=$3;out=$4;d=/tmp/main/r$n;mkdir -p $d;cd /home/claude/w/kit;export FIX=0;h=$((F/2))
node s$n.js render $d/a.mp4 0 $h > $d/a.log 2>&1 & p=$!
node s$n.js render $d/b.mp4 $h $F > $d/b.log 2>&1 || exit 1
wait $p || exit 1
[ -f "$snd" ] && python3 $snd $d/s.wav
printf "file $d/a.mp4\nfile $d/b.mp4\n" > $d/l.txt
ffmpeg -v error -y -f concat -safe 0 -i $d/l.txt -i $d/s.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k "$out"
ffprobe -v error -show_entries format=duration -of csv=p=0 "$out"
