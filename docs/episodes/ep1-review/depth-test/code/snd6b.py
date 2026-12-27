import os,sys,subprocess,numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt
os.environ['EPA']='/home/claude/w/ep2-audio/mix/';sys.path.insert(0,'/home/claude/w/music');sys.path.insert(0,'/home/claude/w/depth');cwd=os.getcwd()
from make import *
SR=48000;D='/home/claude/w/ep1d/';END=29.6;N=int(END*SR);X=np.zeros((N,2));V=np.zeros((N,2))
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
src=open(D+'ep1s6b.py').read();LN=eval(re.search(r"^L6B=(\[.*?\)\])\nEND",src,re.S|re.M).group(1))
for w,f,a,b,t in LN:add(V,D+f'aud2/{f}.mp3',a,b,t,-19.5,.012,.05,hp=75,pan=PAN[w])
h=ld(D+'sfx/hall.mp3');h=h[int(1.5*SR):int(19*SR)];xf=int(1.5*SR);w=np.linspace(0,1,xf)[:,None];H_=h
while len(H_)<N:H_=np.concatenate([H_[:-xf],H_[-xf:]*(1-w)+h[:xf]*w,h[xf:]])
H_=H_[:N]*10**(-47/20)/np.sqrt(np.mean(h**2));T=np.arange(N)/SR;X+=H_*np.interp(T,[0,.05,28.8,29.55],[0,1,1,0])[:,None]
P='/home/claude/w/ep1-audio/newfx/'
add(X,P+'creak.mp3',0,1.0,8.75,-28,.03,.2) # the bench, dragged under the clock
add(X,P+'tap.mp3',0,.15,11.86,-27,.003,.08)
def bell(t,g):
    """a big old clock bell"""
    n=int(4.2*SR);y=np.zeros(n);x=np.arange(n)/SR;f=196.
    for r,a,d in((.5,.55,3.0),(1.,.8,2.2),(1.19,.5,1.7),(1.5,.35,1.3),(2.,.45,1.0),(2.74,.22,.6),(3.,.18,.5),(4.1,.10,.3)):y+=a*np.sin(2*np.pi*f*r*x+r)*np.exp(-x/d)
    y+=np.random.default_rng(3).normal(0,.25,n)*np.exp(-x/.012);y*=np.minimum(1,x/.002);y*=np.minimum(1,(n/SR-x)/.5);y*=g/np.abs(y).max();s=int(t*SR);e=min(N,s+n);X[s:e]+=y[:e-s,None]*np.array([.95,1.])
for t,g in((12.0,.20),(12.9,.13),(14.05,.17),(15.0,.15)):bell(t,g)
add(X,D+'sfx/open.mp3',0,1.0,14.36,-24,.01,.2,pan=.1)
add(X,D+'sfx/close.mp3',.74,1.9,19.90,-24,.01,.3,pan=.1)
add(X,P+'baby.mp3',0,3.1,22.7,-31,.05,.5,pan=.12)
def cue(c):
    global X
    o,y=render(c);y=y[max(0,-o):];o=max(0,o);e=min(N,o+len(y));X[o:e]+=y[:e-o]
c=Cue('rush','x','',open=-28,seed=61,wet=.35,fade=(11.7,12.1))
for q in range(20):c.n('cb',(38,38,41,38,43,41,40,38)[q%8],1.75+q*.5,.34,.42,0,swell=(.05,.15),rel=.2)
for t,k,d in((1.75,50,3.6),(5.5,53,3.0),(8.6,57,1.2),(9.8,58,2.0)):c.n('vc',k,t,d,.36,.12,swell=(.4,.5),rel=.4)
cue(c)
c=Cue('through','x','',open=-32,seed=62,wet=.4,fade=(19.6,20.4))
for t,k,d in((15.0,50,2.4),(17.2,53,2.8)):c.n('vc',k,t,d,.34,.12,swell=(.5,.8),rel=.8)
cue(c)
c=Cue('stairs','x','',open=-34,seed=63,wet=.4,fade=(28.6,29.5))
for t,k in((23.9,62),(25.2,60),(27.7,57)):c.n('guitar',k,t,None,.34,-.05)
c.n('vc',43,24.6,4.6,.3,.15,swell=(1.4,.8),rel=.7);cue(c)
os.chdir(cwd);sf.write(D+'pre6b.wav',X+V,SR)
subprocess.run(['ffmpeg','-y','-v','error','-i',D+'pre6b.wav','-af','loudnorm=I=-16:TP=-1.5:LRA=14:linear=true','-ar','48000',D+'mix6b.wav'],check=True);print('sound ok')
