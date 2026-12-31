# scene 14 with its sounds on the new cuts: python3 m14sound.py OUT.wav
import sys,os;sys.argv.append('');exec(open('/home/claude/w/kit/ep3mix.py').read())
def S14(m):
    A=m.add;e=m.END
    m.bed(F1+'yard.mp3',-45,0,24.9,fo=.25);m.bed(F1+'yard.mp3',-55,24.9,42.95,fo=.2)
    for t,d in((.5,.4),(1.9,.4),(4.1,.4),(5.6,.4)):A(F1+'creak.mp3',.1,.1+d,t,-43,.03,.15,pan=-.5)       # he winds a handle onto the tap
    A(F1+'clank.mp3',0,.3,6.22,-36,.005,.15,pan=.6)                                                       # the click of bowls over the fence
    A(F1+'creak.mp3',.1,.6,9.35,-39,.03,.2,pan=.2);A(F1+'tap.mp3',1.35,5.2,10.38,-37,.06,.4,pan=.2);A(F1+'tap.mp3',.8,4.6,14.0,-39,.4,.5,pan=.2);A(F1+'tap.mp3',.8,2.6,17.5,-39,.4,.2,pan=.2)
    A(F1+'creak.mp3',.1,.6,18.85,-39,.03,.2,pan=.2);m.drip(19.7,.010,560)
    A(F1+'pencil.mp3',0,.25,22.62,-44,.02,.1)                                                             # nearly
    m.music([('vc',57,21.96,3.4,.26),('cb',41,21.96,3.4,.26)],-34,(24.6,25.3))
    A(F1+'creak.mp3',.1,.6,24.95,-35,.03,.2);m.bed(F+'gas3.mp3',-56,25.0,27.0,cut=(1,4),fi=.2)
    A(F+'gas3.mp3',.1,1.2,31.3,-36,.02,.3);m.bed(F+'gas3.mp3',-45,31.59,34.59,cut=(1,4),fi=.3);m.bed(F+'gas3.mp3',-52,34.59,42.95,cut=(1,4),fi=.1)
    m.music(arp(32.0,(55,59,62,67,64,62,59),.75,.32),-32,(37.6,38.4))
    for t in(34.9,35.5):A(F1+'wipe.mp3',.1,.45,t,-43,.12,.2)                                              # he blows on it
    A(F1+'clank.mp3',0,.2,39.42,-40,.005,.08);A(F1+'wash.mp3',.3,.55,39.4,-38,.05,.1)                     # the spoon in the pan
    c=42.95;m.music([('guitar',62,c+.3,None,.5),('guitar',64,c+.75,None,.5),('guitar',67,c+1.2,None,.55),('guitar',43,c+1.2,None,.45),('cb',31,c+1.2,3.2,.4),('vc',43,c+1.3,3.2,.32),('guitar',59,c+2.9,None,.4),('guitar',67,c+3.5,None,.42),('guitar',62,c+4.6,None,.34),('guitar',59,c+5.2,None,.32),('guitar',55,c+5.8,None,.34),('guitar',62,c+7.3,None,.3),('guitar',64,c+7.75,None,.3),('guitar',67,c+8.2,None,.33),('guitar',59,c+9.7,None,.27),('guitar',55,c+10.3,None,.3),('guitar',43,c+10.3,None,.3)],-27)
finish(S14,'S14',sys.argv[1])
subprocess.run(['ffmpeg','-v','error','-y','-i',sys.argv[1],'-af','apad=whole_dur=55.75',sys.argv[1]+'.pad.wav'],check=True);shutil.move(sys.argv[1]+'.pad.wav',sys.argv[1])
