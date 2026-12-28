#!/bin/bash
# join2.sh out a b ... : join finished scenes, sound levelled the same, picture copied
out="$1";shift;d=$(mktemp -d);i=0;:>$d/l.txt
for f in "$@";do ffmpeg -v error -y -i "$f" -map 0:v -c copy $d/v$i.mp4;n=$(ffprobe -v error -select_streams v -count_packets -show_entries stream=nb_read_packets -of csv=p=0 $d/v$i.mp4);l=$(ffmpeg -hide_banner -i "$f" -af ebur128 -f null - 2>&1|grep -oE "I: +-[0-9.]+"|tail -1|grep -oE "\-[0-9.]+");g=$(python3 -c "print(-16.4-($l))");dur=$(python3 -c "print($n/24)");ffmpeg -v error -y -i "$f" -vn -af "volume=${g}dB,alimiter=limit=0.82:attack=3:release=60:level=0,apad,atrim=0:$dur" -ar 48000 -ac 2 $d/a$i.wav;echo "file $d/v$i.mp4">>$d/l.txt;echo "file $d/a$i.wav">>$d/m.txt;i=$((i+1));done
ffmpeg -v error -y -f concat -safe 0 -i $d/l.txt -f concat -safe 0 -i $d/m.txt -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -movflags +faststart "$out";rm -r $d
