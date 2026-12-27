#!/bin/bash
# two drawing jobs at a time on this machine, and only when there's memory for another. use:  ./q.sh python3 x.py ...
mem(){ awk '/MemAvailable/{print int($2/1024)}' /proc/meminfo; }
run(){ exec 7>/tmp/slotload; flock 7; while [ "$(mem)" -lt 4200 ]; do sleep 2; done; "$@" 7>&- & p=$!; for i in $(seq 22); do kill -0 $p 2>/dev/null || break; sleep 1; done; exec 7>&-; wait $p; exit $?; }
while :; do exec 9>/tmp/slot1; flock -w 1 9 && run "$@"; exec 9>&-; exec 8>/tmp/slot2; flock -w 1 8 && run "$@"; exec 8>&-; done
