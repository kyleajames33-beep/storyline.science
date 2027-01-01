# scene 16 of Episode 4 on its final cuts: python3 j16sound.py OUT.wav
from jsnd import *
def S16b(m):
    A=m.add;m.bed(F1+'yard.mp3',-44);frogs(m,0,8.3,-44)
    A(Q+'chew.mp3',4.8,6.15,.05,-31,.05,.15)                       # something chews in the dark
    A(F1+'clank.mp3',0,.10,1.01,-38,.003,.06,hp=1800)               # the switch of the torch
    A(Q+'chew.mp3',6.3,9.7,2.75,-40,.15,.25)                        # she goes on
    A(Q+'chew.mp3',5.0,5.6,7.85,-36,.08,.15)
    m.add(Q+'moo.mp3',.35,1.98,8.72,-29,.04,.25,pan=.1)
run('S16',S16b,end=10.42)
