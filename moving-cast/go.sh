#!/bin/bash
# ./go.sh 12 "Name.mp4": render a scene, make its sound, join them, check for jumps
cd /home/claude/w/kit; n=$1; node s$n.js render /tmp/main/s${n}v.mp4 & python3 snd$n.py; wait
ffmpeg -v error -y -i /tmp/main/s${n}v.mp4 -i /tmp/main/s$n.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -movflags +faststart "/home/claude/w/send/$2"; python3 /home/claude/w/cast3d/check.py "/home/claude/w/send/$2"
