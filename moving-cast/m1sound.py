# scene 1 with its sounds on the new cuts: python3 m1sound.py OUT.wav
import sys,os;sys.argv.append('');exec(open('/home/claude/w/kit/ep3mix.py').read())
def S1(m):
    A=m.add
    A(F1+'dip.mp3',0,.9,.25,-29,.01,.3)                                                                  # black: only the spoon
    m.bed(F2+'river.mp3',-47,1.1,12.11,fi=.3);m.bed(F1+'yard.mp3',-54,1.1,15.02,fi=.4,fo=.1)             # the sea, far off; the garden
    for t,d in((1.7,-42),(2.35,-44),(3.0,-43),(5.1,-42),(6.2,-44),(6.95,-43),(8.6,-43),(10.55,-43),(11.5,-44)):A(F1+'clank.mp3',0,.15,t,d,.003,.08,hp=1500)   # spoons on glass
    A(F1+'wipe.mp3',.05,.35,4.3,-42,.04,.2)                                                               # the sister pulls her bowl closer
    m.music(arp(1.4,(55,62,67,71,74,71,67,62),.42,.32)+[('vc',50,6.4,3.6,.26),('cb',38,6.6,3.6,.28)],-31,(11.4,12.1))
    for t in(12.35,13.05,13.8,14.5):A(F1+'wipe.mp3',.1,.42,t,-43,.05,.14)                                 # the knife goes round
    m.music(arp(12.3,(67,71,74,71),.62,.2),-36,(14.7,15.0))
    m.bed(F2+'wind.mp3',-49,15.02,29.22,fi=.25,fo=.3);m.bed(F2+'fire.mp3',-47,17.22,29.22,fi=.3,fo=.3)
    A(F1+'wipe.mp3',.05,.5,16.05,-40,.06,.25);A(F1+'wash.mp3',.3,.8,16.3,-43,.06,.2)                     # the wet cloth
    m.music([('vc',57,15.2,4.2,.24),('cb',41,15.5,4.0,.24)],-34,(19.2,19.6))
    m.music([('cb',38,19.7,3.0,.30),('vc',50,20.0,2.6,.26)],-34,(22.4,23.2))
    m.music(arp(29.24,(43,55,62,67,71),.34,.42),-27)
finish(S1,'S1',sys.argv[1])
