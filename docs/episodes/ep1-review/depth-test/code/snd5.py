import os,sys,subprocess,numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt
os.environ['EPA']='/home/claude/w/ep2-audio/mix/';sys.path.insert(0,'/home/claude/w/music');sys.path.insert(0,'/home/claude/w/depth');cwd=os.getcwd()
from make import *
SR=48000;D='/home/claude/w/ep1d/';END=62.4;N=int(END*SR);X=np.zeros((N,2));V=np.zeros((N,2))
def ld(p):return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','2','-ar','48000','-f','f32le','-'],capture_output=True).stdout,np.float32).reshape(-1,2).astype(float)
def lv(x):
    m=x.mean(1);e=np.array([np.mean(m[j:j+2400]**2) for j in range(0,max(1,len(m)-2400),1200)])+1e-9;return 10*np.log10(np.mean(e[e>e.max()*.03]))
C={}
def add(B,p,a,b,t,d,fi=.01,fo=.12,hp=None,pan=0):
    if p not in C:C[p]=ld(p)
    y=C[p][int(a*SR):int(b*SR)].copy()
    if hp:y=sosfilt(butter(2,hp,'hp',fs=SR,output='sos'),y,axis=0)
    i,o=int(fi*SR),int(fo*SR);y[:i]*=np.linspace(0,1,i)[:,None];y[-o:]*=np.linspace(1,0,o)[:,None];y*=10**((d-lv(y))/20);y*=np.array([1-max(0,pan),1+min(0,pan)]);s=int(t*SR);e=min(N,s+len(y));B[s:e]+=y[:e-s]
PAN=dict(nurse=-.10,anna=.12,semm=.04,jay=-.14,des=.14,mate=0,priest=-.22)
import json,re
O=json.load(open(D+'aud2/lines.json'))
def ln(f,i,t):q=O[f][i];return(f,q['a'],q['b'],t)
src=open(D+'ep1s5.py').read();LN=eval(re.search(r"^LN5=(\[.*?\n.*?\)\])\nEND",src,re.S|re.M).group(1))
for w,f,a,b,t in LN:add(V,D+f'aud2/{f}.mp3',a,b,t,-19.5,.012,.05,hp=75,pan=PAN[w])
h=ld(D+'sfx/hall.mp3');h=h[int(1.5*SR):int(19*SR)];xf=int(1.5*SR);w=np.linspace(0,1,xf)[:,None];H_=h
while len(H_)<N:H_=np.concatenate([H_[:-xf],H_[-xf:]*(1-w)+h[:xf]*w,h[xf:]])
H_=H_[:N]*10**(-47/20)/np.sqrt(np.mean(h**2));T=np.arange(N)/SR;X+=H_*np.interp(T,[0,.6,61.5,62.3],[0,1,1,0])[:,None]
P='/home/claude/w/ep1-audio/newfx/'
add(X,P+'bite.mp3',0,.6,6.05,-33,.01,.1,pan=.14)
add(X,P+'wash.mp3',.2,3.9,21.5,-33,.25,.4);add(X,P+'wash.mp3',.2,2.7,25.4,-29,.15,.35);add(X,P+'wash.mp3',.2,2.1,28.05,-37,.2,.5)
def cue(c):
    global X
    o,y=render(c);y=y[max(0,-o):];o=max(0,o);e=min(N,o+len(y));X[o:e]+=y[:e-o]
c=Cue('down','x','',open=-32,seed=31,wet=.4,fade=(9.2,9.9))
for t,k,d in((.1,38,3.4),(3.5,36,3.2)):c.n('cb',k,t,d,.42,0,swell=(.9,.5),rel=.8);c.n('vc',k+12,t+.3,d-.3,.28,.15,swell=(.8,.5),rel=.8)
cue(c)
c=Cue('mothers','x','',open=-33,seed=32,wet=.35,fade=(20.6,21.4))
for t,k,m,d in((11.7,38,50,2.8),(14.5,36,51,2.6),(17.1,43,50,3.4)):c.n('cb',k,t,d,.36,0,swell=(.8,.5),rel=.8);c.n('vc',m,t+.2,d-.2,.3,.15,swell=(.7,.6),rel=.8)
cue(c)
c=Cue('jakob','x','',open=-31,seed=33,wet=.3,fade=(58.4,59.3))
for t,k in((42.0,55),(42.9,58),(43.8,62),(45.0,60),(46.9,55),(47.9,53),(49.0,57),(50.2,60),(51.4,58),(53.0,55)):c.n('guitar',k,t,None,.4,-.05)
for t,k,d in((46.4,38,3.4),(49.8,36,3.6),(53.4,43,2.8),(56.2,38,2.9)):c.n('vc',k+12,t,d,.32,.15,swell=(.6,.8),rel=.8);c.n('cb',k,t,d,.3,0,swell=(.6,.8),rel=.8)
cue(c)
os.chdir(cwd);sf.write(D+'pre5.wav',X+V,SR)
subprocess.run(['ffmpeg','-y','-v','error','-i',D+'pre5.wav','-af','loudnorm=I=-16:TP=-1.5:LRA=14:linear=true','-ar','48000',D+'mix5.wav'],check=True);print('sound ok')
