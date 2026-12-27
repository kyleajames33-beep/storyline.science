import os,sys,subprocess,numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt
os.environ['EPA']='/home/claude/w/ep2-audio/mix/';sys.path.insert(0,'/home/claude/w/music');sys.path.insert(0,'/home/claude/w/depth');cwd=os.getcwd()
import re;src=open('ep1.py').read();L=eval(re.search(r"^L=(\[.*?\n.*?\)\])\nSW",src,re.S|re.M).group(1))
from make import *
EDL=eval(re.search(r'^EDL=(.*)$',src,re.M).group(1))
def film(T):
    o=0
    for a,b in EDL:
        if a-1e-9<=T<=b+1e-9:return o+T-a
        if T<900 and a<900 and T<a:return o
        o+=b-a
    return o
SR=48000;D='/home/claude/w/ep1d/';END=sum(b-a for a,b in EDL);N=int(END*SR);X=np.zeros((N,2));V=np.zeros((N,2))
def ld(p):return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','2','-ar','48000','-f','f32le','-'],capture_output=True).stdout,np.float32).reshape(-1,2).astype(float)
def lv(x):
    m=x.mean(1);e=np.array([np.mean(m[j:j+2400]**2) for j in range(0,max(1,len(m)-2400),1200)])+1e-9;return 10*np.log10(np.mean(e[e>e.max()*.03]))
C={}
def add(B,p,a,b,t,d,fi=.01,fo=.12,hp=None,pan=0):
    if p not in C:C[p]=ld(p)
    y=C[p][int(a*SR):int(b*SR)].copy()
    if hp:y=sosfilt(butter(2,hp,'hp',fs=SR,output='sos'),y,axis=0)
    i,o=int(fi*SR),int(fo*SR);y[:i]*=np.linspace(0,1,i)[:,None];y[-o:]*=np.linspace(1,0,o)[:,None];y*=10**((d-lv(y))/20);y*=np.array([1-max(0,pan),1+min(0,pan)]);s=int(t*SR);e=min(N,s+len(y));B[s:e]+=y[:e-s]
PAN=dict(nurse=-.10,anna=.12,semm=-.08,jay=-.12,des=0,mate=0)
for w,k,a,b,t in L:add(V,D+f'aud/{w}{k}.mp3',a,b,film(t),-19.5,.012,.05,hp=75,pan=PAN[w])
# room
h=ld(D+'sfx/hall.mp3');h=h[int(1.5*SR):int(19*SR)];xf=int(1.5*SR);w=np.linspace(0,1,xf)[:,None];H_=h
while len(H_)<N:H_=np.concatenate([H_[:-xf],H_[-xf:]*(1-w)+h[:xf]*w,h[xf:]])
H_=H_[:N]*10**(-45/20)/np.sqrt(np.mean(h**2));T=np.arange(N)/SR;X+=H_*np.interp(T,[0,1,END-1,END-.1],[0,1,1,0])[:,None]
add(X,D+'sfx/open.mp3',.0,2.6,film(14.60),-29,.005,.6)
add(X,D+'sfx/close.mp3',.62,2.6,film(40.93),-26,.005,.6)
P='/home/claude/w/ep1-audio/newfx/'
add(X,P+'pencil.mp3',.2,2.2,film(30.6),-42,.05,.3);add(X,P+'wipe.mp3',.1,1.3,film(62.3),-49,.1,.4)
def cue(c):
    global X
    o,y=render(c);t0=c.ev[0]['t'];o+=int((film(t0)-t0)*SR);e=min(N,o+len(y));X[o:e]+=y[:e-o]
c=Cue('one','x','',open=-33,seed=3,wet=.3,fade=(26.0,27.0))
for t,k,d in((11.4,38,3.3),(20.5,36,3.0),(23.3,35,2.6)):c.n('cb',k,t,d,.42,0,swell=(.9,.4));c.n('vc',k+12,t+.2,d-.2,.3,.15,swell=(.9,.4),rel=.6)
cue(c)
c=Cue('des','x','',open=-34,seed=6,wet=.2,fade=(36.2,36.8))
for i,(t,k) in enumerate(((30.2,55),(30.65,59),(31.1,62),(31.55,59),(32.0,57),(32.45,60),(32.9,64),(33.35,60),(33.8,55),(34.25,59),(34.7,62),(35.6,67))):c.n('guitar',k,t,None,.42,-.05)
cue(c)
c=Cue('title','x','',open=-25,seed=9,wet=.3,fade=(38.9,39.5))
for t,k in((36.9,62),(37.45,64),(38.0,67)):c.n('guitar',k,t,None,.55,-.05)
c.n('guitar',43,38.0,None,.5);c.n('cb',31,38.0,2.2,.42,0,swell=(.5,.9),rel=.8);c.n('vc',43,38.05,2.2,.34,.15,swell=(.5,.9),rel=.8);c.n('vlapz',58,38.65,None,.4,.3);cue(c)
c=Cue('doc','x','',open=-36,seed=12,wet=.3,fade=(65.4,66.2))
for t,k,d in((61.3,55,2.2),(63.4,59,2.3)):c.n('vc',k,t,d,.32,.1,swell=(.6,.6),rel=.6);c.n('cb',k-24,t,d,.3,0,swell=(.6,.6),rel=.6)
cue(c)
c=Cue('fever','x','',open=-33,seed=14,wet=.3,fade=(80.6,81.5))
c.n('cb',38,76.6,2.4,.4,0,swell=(.8,.5));c.n('vc',50,76.8,2.2,.3,.15,swell=(.8,.5),rel=.6);c.n('cb',36,79.2,2.2,.42,0,swell=(.5,.9),rel=.4);c.n('vc',51,79.3,2.1,.3,.15,swell=(.5,.9),rel=.4);cue(c)
os.chdir(cwd);sf.write(D+'pre.wav',X+V,SR)
subprocess.run(['ffmpeg','-y','-v','error','-i',D+'pre.wav','-af','loudnorm=I=-16:TP=-1.5:LRA=14:linear=true','-ar','48000',D+'mix.wav'],check=True);print('sound ok')
