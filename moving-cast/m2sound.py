# scene 2 with its sounds on the new cuts: python3 m2sound.py OUT.wav
import sys,os;sys.argv.append('');exec(open('/home/claude/w/kit/ep3mix.py').read())
def S2(m):
    A=m.add
    m.bed(F1+'yard.mp3',-49,0,29.98,fo=.25);m.bed(F+'murmur2.mp3',-46,29.86,53.18,fi=.5,fo=.4);m.bed(F1+'yard.mp3',-46,53.1,None)
    m.bed(F+'gas3.mp3',-56,0,13.4,cut=(1,4),fi=.3)                                                       # the big pot simmers
    m.music(arp(.2,(50,57,62,66,69),.4,.34),-33,(2.2,2.9))
    for t in(.75,1.55):A(F1+'clank.mp3',0,.25,t,-41,.004,.1)                                             # her spoon
    A(F1+'pencil.mp3',0,.9,6.5,-39,.03,.2);A(F1+'pencil.mp3',0,.8,8.6,-40,.03,.2);A(F1+'pencil.mp3',.3,1.0,11.3,-40,.03,.2)
    A(F1+'clank.mp3',0,.35,14.55,-40,.01,.15);A(F1+'wipe.mp3',.05,.35,16.5,-44,.08,.15);m.thud(16.78,.05,150,.05);m.thud(14.99,.10,64,.15);A(F1+'clank.mp3',0,.6,14.99,-31,.004,.3)      # the bucket on the bench
    A(F1+'wipe.mp3',.05,.35,19.7,-43,.1,.15)
    A(F1+'tap.mp3',1.35,3.65,21.4,-37,.06,.6);A(F1+'tap.mp3',1.8,4.7,23.3,-42,.5,.5);A(F1+'tap.mp3',.8,2.6,25.0,-43,.5,.5);A(F1+'wash.mp3',.2,2.4,21.5,-34,.1,.5);A(F1+'wash.mp3',.4,2.6,24.6,-39,.3,.3)
    for t,d in((27.84,.36),(28.26,.28),(28.6,.36)):A(F1+'wipe.mp3',.05,.05+d,t,-31,.03,.12)              # down the apron. twice
    m.music([('vc',50,27.5,2.0,.26),('cb',38,27.5,2.0,.24)],-36)
    m.music(arp(29.6,(55,59,62,67),.4,.3),-34,(31.2,31.9))
    for t in(29.9,30.35,30.8,31.3,33.3,36.9,38.7,42.4,46.7):A(F1+'clank.mp3',0,.16,t,-43,.004,.08)       # spoons on glass
    A(F1+'wipe.mp3',.05,.5,34.0,-40,.04,.25);A(F1+'clank.mp3',0,.3,34.85,-39,.004,.12)                    # her bowl slides over
    A(F1+'pencil.mp3',0,.7,37.9,-39,.03,.2);A(F1+'pencil.mp3',0,.5,40.75,-39,.03,.2)
    for t in(42.25,42.9,45.6,46.4):A(F1+'dip.mp3',0,.22,t,-41,.01,.1)                                     # he licks
    A(F1+'dip.mp3',0,.22,29.36,-37,.01,.1);A(F1+'clank.mp3',0,.2,39.92,-41,.004,.1)                       # the slice; Kevin's spoon in the bowl
    A(F1+'dooropen.mp3',0,1.4,53.02,-32,.02,.4)
    m.thud(61.34,.10,90,.09);A(F1+'shipwake.mp3',0,.75,61.5,-35,.02,.12);m.thud(62.24,.09,70,.08);m.music([('cb',38,61.4,2.2,.32),('vc',50,61.6,2.0,.28)],-34)
finish(S2,'S2',sys.argv[1])
