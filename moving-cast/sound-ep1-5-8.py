# fourth round, Episode 1 scenes 5 and 8: quiet boots under the new walks, and the two numbers he now writes at the start of scene 8. Starts from preN-r3.wav, writes preN.wav
import numpy as np
src=open('/home/claude/w/ep2d/fx3.py').read();src=src[:src.index('# 2: Whitehead down')].replace("D='/home/claude/w/ep2d/'","D='/home/claude/w/ep1d/'").replace("-r2.wav","-r3.wav").replace("import mixe2 as M\n","");exec(src)
w=W('5')
for t in(12.02,12.38,12.70):w.boot(t,.020,1.12,1700,0)
for t in(12.06,12.44,12.78):w.boot(t,.030,.90,1100,-.1)
for k,t in enumerate((19.70,20.02,20.35,20.68,21.00,21.30)):w.boot(t,.036,1.0,1300,.25-.08*k)
for k,t in enumerate((28.42,28.86,29.30,29.74,30.14)):w.boot(t,.034,.90,1100,.1-.08*k)
for t in(30.50,30.88,31.20):w.boot(t,.022,1.0,1300,0)
for t in(47.24,47.60,47.96,48.32,48.64):w.boot(t,.036,1.0,1300,-.05)
for t in(47.50,48.16,48.52,48.88,49.22):w.boot(t,.030,.90,1100,.05)
w.save()
c=open('/home/claude/w/ep1d/chalk8.py').read();g={};exec(c[:c.index('def old(')]+c[c.index('D={'):c.index('a=lambda')],g)
w=W('8')
for k,(t,n) in enumerate(((1.30,'38'),(3.90,'32'))):
    X=g['new'](t,n,.016,40+k);m=min(len(X),len(w.w));w.w[:m]+=X[:m]
for k,t in enumerate((20.00,20.36,20.72,21.08,21.42,21.72)):w.boot(t,(.016,.020,.030,.034,.034,.022)[k],.90,1100,.3-.05*k)
for k,t in enumerate((28.20,28.56,28.92,29.24)):w.boot(t,(.026,.034,.034,.022)[k],1.0,1300,.3-.05*k)
w.save()
