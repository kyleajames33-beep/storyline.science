#!/bin/bash
# ./shortcard.sh KEY: draw only the end card again and put it on the finished picture
cd /home/claude/w/kit; N=$(ffprobe -v error -count_packets -select_streams v -show_entries stream=nb_read_packets -of csv=p=0 /tmp/main/e1/$1.mp4); A=$((N-60))
node tall.js render $1 /tmp/main/e1/$1.card.mp4 $A >/dev/null && ffmpeg -v error -y -i /tmp/main/e1/$1.mp4 -i /tmp/main/e1/$1.card.mp4 -filter_complex "[0:v]trim=end_frame=$A,setpts=PTS-STARTPTS[a];[1:v]setpts=PTS-STARTPTS[b];[a][b]concat=n=2:v=1[v]" -map "[v]" -r 24 -c:v libx264 -crf 17 -preset fast -pix_fmt yuv420p /tmp/main/e1/$1.new.mp4 && mv /tmp/main/e1/$1.new.mp4 /tmp/main/e1/$1.mp4; echo "$1 $N $(ffprobe -v error -count_packets -select_streams v -show_entries stream=nb_read_packets -of csv=p=0 /tmp/main/e1/$1.mp4)"
