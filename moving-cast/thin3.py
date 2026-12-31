"""thin.py for the couch (Episode 3, scene 3): there the lines between the boards of the wall are dark brown, not ink, and thin.py makes those fatter. here they stay as they are, only the black outlines get thinner. python3 thin3.py descouch descouchT .8"""
import json,sys,re
src=open('thin.py').read()
# every dark colour counts as a line: ink gets thinner by d, the brown lines by a third of it
src=src.replace("ink=dark(c) and c in('#1a1512','#17110e');g=geo(Q).buffer(-d if ink else d*1.5,join_style=1,quad_segs=3)","ink=max(int(c[i:i+2],16) for i in(1,3,5))<96;g=geo(Q).buffer((-d if c in('#1a1512','#17110e') else -d*.3) if ink else d*1.5,join_style=1,quad_segs=3)")
exec(src)
