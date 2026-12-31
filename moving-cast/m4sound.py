# scene 4 with its sounds on the new cuts: python3 m4sound.py OUT.wav
import sys;exec(open('/home/claude/w/kit/m4mix.py').read())
m=Mix('S4');A=m.add;m.bed(F1+'yard.mp3',-46);m.music(arp(.2,(43,50,55,59),.45,.34),-33,(2.2,3))
A(F1+'clank.mp3',0,.4,.62,-39,.01,.2)                         # the spanner in his hands
m.drip(6.98,.016,760)                                         # the dog's tap
A(F1+'clank.mp3',0,.3,12.34,-38,.005,.15);A(F1+'clank.mp3',0,.3,12.86,-39,.005,.15)     # proud of his spanner
A(F1+'clank.mp3',0,.35,17.62,-37,.005,.18);A(F1+'clank.mp3',0,.35,18.24,-38,.005,.18)   # one handle, the other one
m.drip(17.75,.010,640);m.drip(21.95,.020,620)
finish(m,sys.argv[1])
