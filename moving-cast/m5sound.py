# scene 5 with its sounds on the new cuts: python3 m5sound.py OUT.wav
import sys,os;sys.argv.append('');exec(open('/home/claude/w/kit/ep3mix.py').read())
# 15 and 24 frames are put in at 29.1 and 31.72 (sM5.js, frame)
sh=lambda t:t+(.625 if t>=29.15 else 0)+(1.0 if t>=31.72 else 0)
_plan=plan
def plan(n):
    L,B,e=_plan(n);return[(*q[:4],sh(q[4]),*q[5:]) for q in L],B,e+1.625
def S5(m):
    A=lambda f,a,b,t,*r,**k:m.add(f,a,b,sh(t),*r,**k);m.bed(F1+'hall.mp3',-52)
    m.thud(8.12,.085,70,.16);A(F1+'clank.mp3',0,.35,8.16,-38,.004,.12)                 # the notebook lands, cups jump
    A(F1+'paper.mp3',0,.6,9.98,-37,.02,.25)
    for t,d in((16.7,.42),(17.02,.42),(22.42,.34),(22.86,.34),(23.24,.24),(23.3,.22)):A(F1+'wipe.mp3',.05,.05+d,t,-38,.03,.1)
    for t,d in((17.72,.66),(19.0,.72),(20.0,.62),(21.0,.45),(21.5,.3),(23.72,.95),(26.05,.62),(29.52,.30),(30.22,.30),(30.62,.36),(30.98,.52)):A(F1+'chalk.mp3',.1,.1+d,t,-36,.01,.05)
    A(F1+'wipe.mp3',.05,.3,29.2,-37,.03,.08)
    A(F1+'pencil.mp3',0,.9,41.75,-38,.02,.1)
    m.music([('vc',57,29.6,4.6,.26),('cb',41,29.8,4.4,.26)],-34,(33.5,34.3));m.music([('vc',50,51.02,4.8,.30),('cb',38,51.22,4.8,.30),('vc',49,55.02,1.7,.3)],-32)
finish(S5,'S5',sys.argv[1])
