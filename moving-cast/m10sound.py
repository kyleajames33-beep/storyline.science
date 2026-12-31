# scene 10 with its sounds on the new cuts: python3 m10sound.py OUT.wav
import sys,shutil,subprocess,json
sys.path.insert(0,'/home/claude/w/ep3d');src=open('/home/claude/w/ep3d/mix3.py').read();exec(src[:src.index('def S1(m)')] if 'def S1(m)' in src else src[:src.index("if __name__")])
def S10(m):
    A=m.add;m.bed(F1+'yard.mp3',-53)
    A(F1+'creak.mp3',0,1.0,5.12,-31,.02,.3);m.thud(5.98,.028,120,.1)                      # she pulls the chair out and sits
    A(F1+'clank.mp3',0,.5,27.86,-35,.01,.2);A(F1+'wipe.mp3',.05,1.0,28.2,-36,.1,.35)       # the fork is down, the box comes across
    A(F1+'dooropen.mp3',0,1.2,40.24,-33,.02,.3)
    for t,d in((40.62,-33),(40.86,-36),(41.06,-35)):A(F1+'clank.mp3',0,.4,t,d,.005,.15)    # his arms full of handles
    A(F1+'creak.mp3',.1,.6,41.34,-40,.02,.2);A(F1+'clank.mp3',0,.25,41.87,-38,.005,.1);A(F1+'clank.mp3',0,.7,42.40,-28,.004,.35)      # the first one falls into the sink
    A(F1+'clank.mp3',0,.3,42.33,-36,.005,.1);A(F1+'clank.mp3',0,.25,42.80,-37,.005,.1);A(F1+'creak.mp3',.1,.5,42.9,-40,.02,.2)
    A(F1+'tap.mp3',1.35,5.35,43.02,-35,.02,.35);A(F1+'wash.mp3',.2,3.0,43.62,-33,.1,.4);m.music(arp(43.6,(55,59,62,67,64,62),.55,.3),-33,(47.0,47.9))
    A(F1+'paper.mp3',.0,.7,47.42,-37,.03,.3)
    m.music([('vc',57,51.8,3.0,.28),('cb',41,52.0,2.8,.28)],-34,(54.6,55.5));m.music([('vc',55,57.2,2.6,.28),('cb',38,57.2,2.6,.28)],-34,(58.4,58.9))
    for t in(63.55,65.25,66.0):m.drip(t,.012,560)
    A(F1+'wipe.mp3',.05,.8,66.85,-40,.1,.3)
    m.music([('cb',36,72.2,3.6,.32),('vc',48,72.4,3.4,.3)],-32)
m=Mix('S10');S10(m);keep='/home/claude/w/ep3d/preS10.wav';shutil.copy(keep,'/tmp/main/m10/old.wav');m.save();shutil.move(keep,'/tmp/main/m10/raw.wav');shutil.copy('/tmp/main/m10/old.wav',keep)
e=subprocess.run(['ffmpeg','-hide_banner','-i','/tmp/main/m10/raw.wav','-af','loudnorm=I=-16.5:TP=-1.5:print_format=json','-f','null','-'],capture_output=True,text=True).stderr;q=json.loads(e[e.rindex('{'):]);print('loudness was',q['input_i'])
subprocess.run(['ffmpeg','-v','error','-y','-i','/tmp/main/m10/raw.wav','-af',f"volume={min(8,-18-float(q['input_i']))}dB,alimiter=limit=.72:level=false",sys.argv[1]],check=True)
