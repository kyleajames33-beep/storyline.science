# scene 8 with its sounds on the new cuts: python3 m8sound.py OUT.wav
import sys;exec(open('/home/claude/w/kit/m4mix.py').read())
m=Mix('S8');A=m.add
m.bed(F1+'yard.mp3',-45);frogs(m,5.3,m.END,-44)
m.music(arp(.3,(55,62,59,67,64,62,59,55),.55,.32),-32,(4.6,5.3))                                   # through the window: only music
A(F1+'wipe.mp3',.05,.5,2.46,-40,.05,.3)                                                            # the tea towel lands on the hat
A(F1+'wipe.mp3',.05,.7,3.2,-42,.08,.3);A(F1+'clank.mp3',0,.25,4.12,-42,.005,.12);A(F1+'wipe.mp3',.05,.6,4.5,-42,.08,.3)
m.music([('cb',38,18.1,4.4,.36),('vc',50,18.5,4.0,.32),('vc',51,21.4,3.0,.3)],-31,(24.0,24.8))     # when the old drawing comes up
for i,t in enumerate((16.52,16.68,16.80,17.02,17.13,17.31,17.42,17.60)):m.thud(t,.022+.006*(i%3),820+90*(i%2),.018)   # he types
A(F1+'wipe.mp3',.05,.4,26.5,-42,.05,.25)                                                           # he puts the phone down
m.music([('cb',36,33.9,3.4,.32),('vc',48,34.6,3.0,.28)],-34,(37.0,37.8))                           # nineteen-oh-seven
finish(m,sys.argv[1])
