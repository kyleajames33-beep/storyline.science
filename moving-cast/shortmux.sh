#!/bin/bash
# ./shortmux.sh KEY "File name.mp4": picture from tall.js + sound from shorts-sound.py
ffmpeg -v error -y -i /tmp/main/e1/$1.mp4 -i /tmp/main/e1/$1.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart "/home/claude/w/send/$2"
