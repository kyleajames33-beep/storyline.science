import os,sys,subprocess,numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt
os.environ['EPA']='/home/claude/w/ep2-audio/mix/';sys.path.insert(0,'/home/claude/w/music');sys.path.insert(0,'/home/claude/w/depth');cwd=os.getcwd()
from make import *
SR=48000;D='/home/claude/w/ep1d/';END=34.4;N=int(END*SR);X=np.zeros((N,2));V=np.zeros((N,2))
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
src=open(D+'ep1s6.py').read();LN=eval(re.search(r"^LN6=(\[.*?\)\])\nEND",src,re.S|re.M).group(1))
for w,f,a,b,t in LN:add(V,D+f'aud2/{f}.mp3',a,b,t,-19.5,.012,.05,hp=75,pan=PAN[w])
h=ld(D+'sfx/hall.mp3');h=h[int(1.5*SR):int(19*SR)];xf=int(1.5*SR);w=np.linspace(0,1,xf)[:,None];H_=h
while len(H_)<N:H_=np.concatenate([H_[:-xf],H_[-xf:]*(1-w)+h[:xf]*w,h[xf:]])
H_=H_[:N]*10**(-47/20)/np.sqrt(np.mean(h**2));T=np.arange(N)/SR;X+=H_*np.interp(T,[0,.6,33.7,34.35],[0,1,1,0])[:,None]
P='/home/claude/w/ep1-audio/newfx/'
add(X,P+'wash.mp3',.6,1.7,22.5,-31,.05,.25);add(X,P+'wash.mp3',2.0,2.75,25.45,-29,.05,.2)
add(X,P+'chalk.mp3',.1,.9,26.5,-33,.02,.2)
def cue(c):
    global X
    o,y=render(c);y=y[max(0,-o):];o=max(0,o);e=min(N,o+len(y));X[o:e]+=y[:e-o]
c=Cue('grip','x','',open=-34,seed=41,wet=.35,fade=(8.0,9.0))
for t,k,d in((3.7,38,4.2),(5.4,45,2.4)):c.n('vc',k+12,t,d,.34,.15,swell=(1.1,.7),rel=.7);c.n('cb',k,t,d,.34,0,swell=(1.1,.7),rel=.7)
cue(c)
c=Cue('sister','x','',open=-35,seed=42,wet=.35,fade=(21.0,21.7))
for t,k in((14.2,62),(15.4,60),(16.7,57),(18.3,55)):c.n('guitar',k,t,None,.36,-.05)
c.n('vc',43,16.2,4.6,.26,.15,swell=(1.4,.6),rel=.6);cue(c)
c=Cue('see','x','',open=-26,seed=43,wet=.35,fade=(28.0,28.5))
for t,k,d in((21.6,36,.9),(22.55,37,.9),(23.5,38,.65),(24.2,39,.65),(24.9,40,.55),(25.5,41,.45),(26.0,42,.42),(26.45,43,1.6)):c.n('cb',k,t,d,.5,0,swell=(.12,.25),rel=.3);c.n('vc',k+12,t,d,.44,.12,swell=(.12,.25),rel=.3)
cue(c)
c=Cue('me','x','',open=-33,seed=44,wet=.4,fade=(33.7,34.4));c.n('cb',36,33.0,1.4,.4,0,swell=(.4,.6),rel=.6);c.n('vc',48,33.0,1.4,.3,.15,swell=(.4,.6),rel=.6);cue(c)
os.chdir(cwd);sf.write(D+'pre6.wav',X+V,SR)
subprocess.run(['ffmpeg','-y','-v','error','-i',D+'pre6.wav','-af','loudnorm=I=-16:TP=-1.5:LRA=14:linear=true','-ar','48000',D+'mix6.wav'],check=True);print('sound ok')
