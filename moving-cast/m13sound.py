# scene 13 with its sounds on the new cuts: python3 m13sound.py OUT.wav
import sys,os;sys.argv.append('');exec(open('/home/claude/w/kit/ep3mix.py').read())
def S13(m):
    A=m.add;m.bed(F2+'wind.mp3',-52)
    m.music(arp(.4,(57,62,64,69,67,64,62,57,60,64,62),1.15,.34,'guitar')+[('vc',50,5.4,5.0,.28),('cb',38,5.6,4.8,.28),('vc',49,10.4,3.6,.3)],-30)
    A(F1+'wipe.mp3',.05,.6,1.15,-42,.08,.3);A(F1+'paper.mp3',.05,.4,1.75,-42,.04,.2)          # the hat goes in
    A(F1+'wipe.mp3',.1,.7,3.4,-43,.15,.35);A(F1+'paper.mp3',0,.25,4.56,-41,.01,.12)           # she reaches right to the back
    A(F1+'wipe.mp3',.05,.45,7.62,-39,.02,.3);A(F1+'paper.mp3',0,.7,10.66,-40,.03,.3)          # the dust; she turns it over
finish(S13,'S13',sys.argv[1])
