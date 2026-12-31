# scene 7 with its sounds on the new cuts: python3 m7sound.py OUT.wav
import sys;exec(open('/home/claude/w/kit/m4mix.py').read())
m=Mix('S7');A=m.add;a,b=9.27,24.79
m.bed(F1+'yard.mp3',-45,0,a);frogs(m,0,a);m.bed(F1+'germs.mp3',-49,a,b,fi=.3,lp=2600);m.bed(F1+'yard.mp3',-45,b,None);frogs(m,b,m.END,-43)
m.music([('cb',36,a+.1,5.0,.34),('vc',48,a+.6,4.6,.3),('vc',51,a+5.6,4.4,.3),('cb',39,a+5.6,4.4,.3),('cb',36,a+10.4,4.4,.34),('vc',48,a+10.6,4.2,.3)],-31,(b-.8,b))
for t in(14.62,14.86,15.05):A(F2+'plop.mp3',0,.5,t,-40,.01,.2)                     # they let go
m.bed(F2+'tunnel.mp3',-46,16.07,20.19,fi=.5,fo=.6)                               # the pipe
A(F2+'plop.mp3',0,.5,20.52,-35,.01,.25)                                           # it lands in the hand
A(F1+'dip.mp3',0,.8,21.98,-33,.02,.3)                                            # the spoon goes in
m.music(arp(39.42,(55,59,62,67),.36,.3),-34,(41.0,41.9))                          # Mary at the window
A(F1+'wipe.mp3',.05,.5,48.95,-41,.05,.3)                                          # Des gets up, quickly
finish(m,sys.argv[1])
