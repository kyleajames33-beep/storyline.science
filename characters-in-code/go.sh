#!/bin/bash
# go.sh first last out.mp4 [scale] [module]: two halves at once, then joined
a=$1;b=$2;o=$3;k=${4:-1};m=${5:-./shot3};h=$(((a+b)/2))
node render3.js $a $h /tmp/main/des/_a.mp4 $k $m & p=$!;node render3.js $h $b /tmp/main/des/_b.mp4 $k $m||exit 1;wait $p||exit 1
printf "file '/tmp/main/des/_a.mp4'\nfile '/tmp/main/des/_b.mp4'\n">/tmp/main/des/_l.txt;ffmpeg -v error -y -f concat -safe 0 -i /tmp/main/des/_l.txt -c copy "$o"
