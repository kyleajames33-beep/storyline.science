#!/bin/bash
# ./mux.sh 4 /home/claude/w/ep1d/pre4.wav "Ep1 scene 4.mp4": render sN.js (one at a time across all helpers), add the approved sound, check for jumps
cd /home/claude/w/kit; mkdir -p /tmp/main/r; flock ${LK:-/tmp/main/render.lock} node s$1.js render /tmp/main/r/s$1.tmp.mp4 && mv /tmp/main/r/s$1.tmp.mp4 /tmp/main/r/s$1.mp4 && ffmpeg -v error -y -i /tmp/main/r/s$1.mp4 -i "$2" -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart "/home/claude/w/send/$3" && python3 /home/claude/w/cast3d/check.py "/home/claude/w/send/$3"
