#!/bin/bash
# everything Semmelweis is made of, in order. the head, the hands and the first arms come from art/semm-base.json (build_semm.py, build_semmhands.py, build_washholds.py). built in a spare file, so nobody ever reads half of him
cd /home/claude/w/kit && export SJ=$(mktemp /tmp/semmXXXX.json) && cp art/semm-base.json $SJ && python3 build_semm7.py && python3 build_semm7b.py && python3 build_semm7c.py && python3 build_semm7d.py && python3 tidy.py $SJ leg boot coat arm sh chalk pencil pinch book fold show away rub neckF && chmod 644 $SJ && mv $SJ art/semm.json
