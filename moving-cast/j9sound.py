# scene 9 of Episode 4 on its cuts: python3 j9sound.py OUT.wav
from jsnd import *
def S9b(m):
    A=m.add;m.bed(Q+'garden6.wav',-46)
    for t0 in(.55,1.35,2.15,5.2,5.95,21.5,22.3,29.84,30.64,31.44,32.25,33.0):A(F1+'clank.mp3',0,.15,t0,-44,.005,.1)   # the shears next door: heard from the start, seen behind the hedge from the tree on (CLIP in sN9.js); after 33.0 they have stopped
    A(F1+'dooropen.mp3',0,1.4,8.44,-35,.02,.4)                                     # the copper door, and a rake
    m.thud(10.55,.026,105,.1);m.thud(10.91,.03,98,.11)                              # Jayden's two feet on the step
    pencil(m,24.42,-38,.9,6)                                                        # Mate writes that down
    m.music([('vc',55,39.72,4,.28),('cb',43,39.92,4,.28)],-33)                     # they shake on it. the last picture gets nothing of its own
run('S9',S9b)
