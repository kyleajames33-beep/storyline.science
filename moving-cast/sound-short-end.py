import os,sys,numpy as np,soundfile as sf
os.environ['EPA']='/home/claude/w/ep2-audio/mix/';sys.path.insert(0,'/home/claude/w/music');sys.path.insert(0,'/home/claude/w/depth')
from make import *
c=Cue('end','x','',open=-22,seed=50,wet=.35,fade=(2.1,2.6))
c.n('cb',36,.05,2.3,.44,0,swell=(.3,.9),rel=.4);c.n('vc',48,.08,2.2,.34,.12,swell=(.3,.9),rel=.4);c.n('vc',51,.5,1.9,.30,-.12,swell=(.4,.8),rel=.4);c.n('guitar',36,.05,None,.5);c.n('vlapz',63,.95,None,.4,.25)
o,y=render(c);y=np.asarray(y,float);y=y[max(0,-o):];y=np.vstack([np.zeros((max(0,o),2)),y])[:int(2.5*48000)];y=np.vstack([y,np.zeros((int(2.5*48000)-len(y),2))]);f=int(.35*48000);y[-f:]*=np.linspace(1,0,f)[:,None]
os.makedirs('/home/claude/w/ep1d/shorts',exist_ok=True);sf.write('/home/claude/w/ep1d/shorts/end-low.wav',y,48000);print([round(20*np.log10(np.sqrt(np.mean(y[int(t*48000):int((t+.25)*48000)]**2))+1e-9)) for t in np.arange(0,2.4,.25)])
