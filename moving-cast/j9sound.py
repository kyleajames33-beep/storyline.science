# scene 9 of Episode 4 on its cuts: python3 j9sound.py OUT.wav
from jsnd import *
def S9b(m):
    A=m.add;m.bed(Q+'garden6.wav',-46)
    for t0 in(.55,1.35,2.15,5.2,5.95,21.5,22.3,29.84,30.64,31.44,32.25,33.0):A(F1+'clank.mp3',0,.15,t0,-44,.005,.1)   # the shears next door: heard from the start, seen behind the hedge from the tree on (CLIP in sN9.js); after 33.0 they have stopped
    A(F1+'dooropen.mp3',.56,1.7,8.18,-35,.04,.4)                                     # the copper door, and a rake
    m.thud(10.55,.026,105,.1);m.thud(10.91,.03,98,.11)                              # Jayden's two feet on the step
    pencil(m,24.42,-38,.9,6)                                                        # Mate writes that down
    m.thud(20.94,.016,100,.08);m.thud(40.01,.045,82,.13);m.thud(40.60,.014,120,.07)   # Jenner goes to the tree; James lands in the grass, one step
    m.music([('vc',55,41.40,3.6,.28),('cb',43,41.60,3.5,.28)],-33)                 # they shake on it. the last picture gets nothing of its own
run('S9',S9b,ins=[(39.72,28/24)])
