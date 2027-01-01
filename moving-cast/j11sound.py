# scene 11 of Episode 4 on its cuts: python3 j11sound.py OUT.wav
from jsnd import *
def S11b(m):
    A=m.add;m.bed(Q+'garden5.wav',-51,0,5.25);m.bed(F2+'wind.mp3',-50,5.25,16.92);m.bed(F2+'street.mp3',-45,16.92,None)
    m.thud(5.16,.022,105,.09)                                  # Jayden's step to the door
    A(F1+'dooropen.mp3',0,1.3,5.5,-34,.02,.4)                  # the same door, one year later
    paper(m,6.72,-43,.4,1.0);paper(m,11.70,-37,.7)             # the letter; he turns it over
    A(F1+'dooropen.mp3',.1,.55,14.72,-38,.03,.15);m.thud(15.28,.06,82,.14)   # Des pulls it shut
    moo(m,27.22,-27,.5)                                        # from the copper door
    for j in range(3):m.thud(33.36+.367*j,.012,150,.05)        # three small pats
run('S11',S11b)
