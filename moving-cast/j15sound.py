# scene 15 of Episode 4 on its final cuts: python3 j15sound.py OUT.wav
# I0: time put in after 6.98 (Mate shuts her notebook), I1: after 12.45 (she gives the branch back, fetches her mug), I2: after 24.52 (Mate comes back to the step). all times in S15b are new times = old ones + I0 (+ I1 + I2)
from jsnd import *
I0,I1,I2=12/24,17/24,12/24
def S15b(m):
    A=m.add;J=I0+I1;I=J+I2;c=31.22+I;m.bed(F1+'yard.mp3',-45,0,c,fo=.2);frogs(m,0,c,-46)
    A(F1+'clank.mp3',0,.08,12.34+J,-46,.004,.05,hp=700,lp=4200)                                  # she takes the mug off the wood
    A(F1+'clank.mp3',0,.12,21.34+J,-41,.004,.07,hp=700,lp=4200);m.thud(21.33+J,.03,128,.06)      # and puts it down again
    paper(m,6.64,-43,.30,1.0);m.thud(6.97,.018,150,.05)                                            # the notebook shuts
    m.thud(24.43+I,.020,122,.07);m.thud(24.89+I,.018,114,.07)                                      # Mate's two feet on the step
    m.music([('vc',57,24.52+J+4/24,3.8,.26),('cb',41,24.52+J+4/24,3.8,.26)],-34)
    pencil(m,27.60+I,-36,.75,5);m.music(low(26.9+I,4.2,.3),-32,(c-.5,c))
    m.music([('guitar',62,c+.3,None,.5),('guitar',64,c+.75,None,.5),('guitar',67,c+1.2,None,.55),('guitar',43,c+1.2,None,.45),('cb',31,c+1.2,3.2,.4),('vc',43,c+1.3,3.2,.32),('guitar',59,c+2.9,None,.4),('guitar',67,c+3.5,None,.42)]+arp(c+5.2,(55,62,59,67,64,62,59,62,55),1.05,.3),-28)
run('S15',S15b,ins=[(6.98,I0),(12.45,I1),(24.52,I2)],end=47.0+I0+I1+I2)
