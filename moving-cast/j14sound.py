# scene 14 of Episode 4 on its final cuts: python3 j14sound.py OUT.wav
from jsnd import *
def S14b(m):
    A=m.add;g=26.27+17/24;m.bed(E1+'hall.mp3',-54,0,g)
    A(F1+'slam.mp3',0,.9,0.0,-40,.01,.4,lp=1600)                                  # the door behind him
    for t0,f in((.46,120),(.93,112),(1.40,118)):m.thud(t0,.016,f,.07)              # three of his steps, soft
    m.thud(2.40,.02,116,.07);m.thud(2.84,.022,110,.07)
    A(F1+'clank.mp3',0,.3,7.50,-43,.01,.15,lp=2400)                                # the lid of the esky
    paper(m,9.14,-38,.5,1.0);paper(m,11.60,-37,.55,2.3)                            # she flattens it, she turns it over
    A(F1+'clank.mp3',0,.16,13.29,-41,.004,.08,hp=900)                              # the needle in the steel tray
    for t0,f in((14.20,96),(14.52,92),(14.82,96)):m.thud(t0,.026,f,.08)
    A(Q+'chair.mp3',2.35,2.9,14.98,-38,.03,.25);m.thud(15.08,.055,104,.10)         # the chair stands
    pencil(m,23.08,-37,1.05,7)
    m.music(arp(24.5+17/24,(55,59,62,67),.5,.3),-33,(g-.3,g-.05))
    m.bed(F1+'yard.mp3',-46,g,None,fi=.05);A(Q+'yell.mp3',0,1.27,g+.3,-20,.01,.25,lp=3200);A(Q+'galahs.mp3',4.6,8.3,g+.72,-31.0,.35,1.2)
run('S14',S14b,ins=[(24.38,17/24)])
