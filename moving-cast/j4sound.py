# scene 4 of Episode 4 with its sounds on the new cuts: python3 j4sound.py OUT.wav
import sys,shutil,subprocess,json
sys.path.insert(0,'/home/claude/w/ep4d');src=open('/home/claude/w/ep4d/mix4.py').read();exec(src[:src.index("if __name__")])
def S4(m):
    A=m.add;m.bed(Q+'garden4.wav',-51);cuckoo(m,.1,1,-41)
    A(Q+'chew.mp3',4.8,7.0,1.15,-43,.05,.4)                                   # he bites, he chews
    A(F1+'dooropen.mp3',0,1.3,3.12,-33,.02,.4);m.thud(5.03,.032,110,.1);m.thud(5.56,.022,125,.09)   # the copper door, one shoe on the boards, the other
    m.music([('cb',38,11.4,1.3,.26)],-37)                                      # the knife
    paper(m,19.18,-41,.3,1.0)                                                   # out of his pocket
    for t0,g,d,a in((20.0,-39,.34,1.0),(20.40,-38,.38,1.9),(20.84,-38,.38,1.3),(21.26,-36,.52,2.3)):paper(m,t0,g,d,a)   # one rustle for every fold
    A(Q+'chair.mp3',2.35,2.95,22.1,-40,.05,.15);m.thud(23.2,.03,95,.12)          # he pulls the pot over and sits down
    A(Q+'chew.mp3',5.2,6.6,25.0,-45,.05,.3)
    pencil(m,27.3,-36,.75);pencil(m,32.04,-40,.3,2.1)
m=Mix('S4');S4(m);keep='/home/claude/w/ep4d/preS4.wav';shutil.copy(keep,'/tmp/j4/old.wav');m.save();shutil.move(keep,'/tmp/j4/raw.wav');shutil.copy('/tmp/j4/old.wav',keep)
e=subprocess.run(['ffmpeg','-hide_banner','-i','/tmp/j4/raw.wav','-af','loudnorm=I=-16.5:TP=-1.5:print_format=json','-f','null','-'],capture_output=True,text=True).stderr;q=json.loads(e[e.rindex('{'):]);print('loudness was',q['input_i'])
subprocess.run(['ffmpeg','-v','error','-y','-i','/tmp/j4/raw.wav','-af',f"volume={min(8,-18-float(q['input_i']))}dB,alimiter=limit=.72:level=false",sys.argv[1]],check=True)
