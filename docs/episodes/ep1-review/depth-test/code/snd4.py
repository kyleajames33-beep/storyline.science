import os,sys,subprocess,numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt
os.environ['EPA']='/home/claude/w/ep2-audio/mix/';sys.path.insert(0,'/home/claude/w/music');sys.path.insert(0,'/home/claude/w/depth');cwd=os.getcwd()
from make import *
SR=48000;D='/home/claude/w/ep1d/';END=45.6;N=int(END*SR);X=np.zeros((N,2));V=np.zeros((N,2))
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
src=open(D+'ep1s4.py').read();LN=eval(re.search(r"^LN4=(\[.*?\)\])\nEND",src,re.S|re.M).group(1))
for w,f,a,b,t in LN:add(V,D+f'aud2/{f}.mp3',a,b,t,-19.5,.012,.05,hp=75,pan=PAN[w])
h=ld(D+'sfx/hall.mp3');h=h[int(1.5*SR):int(19*SR)];xf=int(1.5*SR);w=np.linspace(0,1,xf)[:,None];H_=h
while len(H_)<N:H_=np.concatenate([H_[:-xf],H_[-xf:]*(1-w)+h[:xf]*w,h[xf:]])
H_=H_[:N]*10**(-47/20)/np.sqrt(np.mean(h**2));T=np.arange(N)/SR;X+=H_*np.interp(T,[0,.05,45.,45.55],[0,1,1,0])[:,None]
P='/home/claude/w/ep1-audio/newfx/'
PA=0.
add(X,P+'paper.mp3',PA,PA+.95,25.72,-27,.03,.3,pan=.05)
add(X,P+'tap.mp3',0,.12,14.0,-40,.004,.06) if 0 else None
def cue(c):
    global X
    o,y=render(c);y=y[max(0,-o):];o=max(0,o);e=min(N,o+len(y));X[o:e]+=y[:e-o]
# the months going down: a small hopeful tune that comes to rest on "that's it going again"... and then April
c=Cue('winter','x','',open=-34,seed=51,wet=.35,fade=(23.6,24.8))
for t,k in((13.0,62),(14.2,64),(15.4,65),(16.4,67),(17.6,69),(18.9,72),(21.0,74),(22.6,72)):c.n('guitar',k,t,None,.34,-.05)
for t,k,d in((12.9,50,3.4),(16.3,53,3.6),(19.9,48,4.)):c.n('vc',k,t,d,.24,.15,swell=(1.2,.8),rel=.8)
cue(c)
c=Cue('april','x','',open=-28,seed=52,wet=.4,fade=(30.2,31.2))
c.n('cb',38,26.5,4.0,.5,0,swell=(.25,1.4),rel=1.);c.n('vc',50,26.5,4.0,.4,.12,swell=(.25,1.4),rel=1.);c.n('vc',53,27.6,2.9,.26,-.1,swell=(.6,1.2),rel=.9)
cue(c)
c=Cue('left','x','',open=-34,seed=53,wet=.35,fade=(45.0,45.6))
for t,k in((36.0,62),(37.4,60),(39.0,57),(40.8,58),(42.6,57)):c.n('guitar',k,t,None,.3,-.05)
for t,k,d in((35.9,43,4.4),(40.2,46,2.8),(42.9,45,2.4)):c.n('vc',k,t,d,.24,.15,swell=(1.2,.8),rel=.7)
cue(c)
os.chdir(cwd);sf.write(D+'pre4.wav',X+V,SR)
subprocess.run(['ffmpeg','-y','-v','error','-i',D+'pre4.wav','-af','loudnorm=I=-16:TP=-1.5:LRA=14:linear=true','-ar','48000',D+'mix4.wav'],check=True);print('sound ok')
