# scene 15 of Episode 4 on its final cuts: python3 j15sound.py OUT.wav
from jsnd import *
def S15b(m):
    A=m.add;c=31.22;m.bed(F1+'yard.mp3',-45,0,c,fo=.2);frogs(m,0,c,-46)
    A(F1+'clank.mp3',0,.12,21.44,-41,.004,.07,hp=700,lp=4200);m.thud(21.43,.03,128,.06)      # the cup stands on the wood
    m.music([('vc',57,24.52,3.4,.26),('cb',41,24.52,3.4,.26)],-34)
    pencil(m,27.60,-36,.75,5);m.music(low(26.9,4.2,.3),-32,(c-.5,c))
    m.music([('guitar',62,c+.3,None,.5),('guitar',64,c+.75,None,.5),('guitar',67,c+1.2,None,.55),('guitar',43,c+1.2,None,.45),('cb',31,c+1.2,3.2,.4),('vc',43,c+1.3,3.2,.32),('guitar',59,c+2.9,None,.4),('guitar',67,c+3.5,None,.42)]+arp(c+5.2,(55,62,59,67,64,62,59,62,55),1.05,.3),-28)
run('S15',S15b)
