#!/bin/bash
cd /home/claude/w/desflat;N=$1;h=$((N/2));node render.js 0 $h _a.mp4 & p=$!;node render.js $h $N _b.mp4||exit 1;wait $p||exit 1;printf "file '_a.mp4'\nfile '_b.mp4'\n">_l.txt;ffmpeg -v error -y -f concat -safe 0 -i _l.txt -c copy $2
