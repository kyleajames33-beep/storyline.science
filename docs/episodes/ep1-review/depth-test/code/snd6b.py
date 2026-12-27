import os,sys,subprocess,numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt
os.environ['EPA']='/home/claude/w/ep2-audio/mix/';sys.path.insert(0,'/home/claude/w/music');sys.path.insert(0,'/home/claude/w/depth');cwd=os.getcwd()
from make import *
SR=48000;D='/home/claude/w/ep1d/';END=32.9;N=int(END*SR);X=np.zeros((N,2));V=np.zeros((N,2))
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
src=open(D+'ep1s6b.py').read();LN=eval(re.search(r'^L6S=(.*)$',src,re.M).group(1))
for w,f,a,b,t in LN:add(V,D+f'aud2/{f}.mp3',a,b,t,-19.5,.012,.05,hp=75,pan=PAN[w])
h=ld(D+'sfx/hall.mp3');h=h[int(1.5*SR):int(19*SR)];xf=int(1.5*SR);w=np.linspace(0,1,xf)[:,None];H_=h
while len(H_)<N:H_=np.concatenate([H_[:-xf],H_[-xf:]*(1-w)+h[:xf]*w,h[xf:]])
H_=H_[:N]*10**(-47/20)/np.sqrt(np.mean(h**2));T=np.arange(N)/SR;X+=H_*np.interp(T,[0,.05,32.1,32.85],[0,1,1,0])[:,None]
P='/home/claude/w/ep1-audio/newfx/'
def thud(t,g,f=70.,d=.10):
    """a soft boot on stone or wood"""
    n=int(.35*SR);x=np.arange(n)/SR;y=np.sin(2*np.pi*f*x*(1-.6*x))*np.exp(-x/d)+.5*sosfilt(butter(2,[180,1400],'bp',fs=SR,output='sos'),np.random.default_rng(int(t*100)).normal(0,1,n))*np.exp(-x/.02);y*=g/np.abs(y).max();s=int(t*SR);X[s:s+n]+=y[:N-s,None]
def scrape(t,d,g):
    """bench legs dragged over stone: rough, rising then stopping dead"""
    n=int(d*SR);x=np.arange(n)/SR;r=np.random.default_rng(12);y=sosfilt(butter(2,[260,2300],'bp',fs=SR,output='sos'),r.normal(0,1,n))*(.55+.45*np.sign(np.sin(2*np.pi*(46+16*x/d)*x+1.2*np.sin(2*np.pi*7*x))))+.5*np.sin(2*np.pi*(310+40*np.sin(2*np.pi*5*x))*x)*(.5+.5*np.sin(2*np.pi*52*x));y=sosfilt(butter(2,2600,'lp',fs=SR,output='sos'),y);y*=np.minimum(1,x/.05)*np.minimum(1,(d-x)/.03);y*=g/np.abs(y).max();s=int(t*SR);X[s:s+n]+=y[:,None]*np.array([1.,.85])
thud(2.00,.16);thud(2.34,.12);scrape(9.40,.42,.10);thud(9.83,.10,120.,.04);thud(10.12,.24,95.,.09)
def tick(t,g):
    n=int(.09*SR);x=np.arange(n)/SR;y=(np.sin(2*np.pi*1150*x)+.6*np.sin(2*np.pi*1930*x))*np.exp(-x/.010)+.7*np.sin(2*np.pi*240*x)*np.exp(-x/.025);y*=g/np.abs(y).max();s=int(t*SR);X[s:s+n]+=y[:,None]
G6=10.55-9.7
for t,g in((10.62,.05),(11.0,.05),(11.2,.05),(11.42,.05),(11.62,.07),(11.72,.07),(11.84,.16)):tick(t+G6,g)
def bell(t,g):
    """a big old clock bell: hammer first, then the hum"""
    n=int(4.6*SR);y=np.zeros(n);x=np.arange(n)/SR;f=233.;r_=np.random.default_rng(3)
    for r,a,d in((.5,.42,3.4),(1.,.62,2.4),(1.19,.60,1.9),(1.5,.42,1.3),(2.,.72,1.2),(2.51,.34,.7),(2.67,.30,.6),(3.01,.34,.55),(4.17,.28,.34),(5.43,.22,.20),(6.79,.18,.13),(8.2,.12,.08)):
        for q in(-.0011,.0011):y+=.5*a*np.sin(2*np.pi*f*r*(1+q)*x+r*3)*np.exp(-x/d)
    y+=sosfilt(butter(2,[900,5200],'bp',fs=SR,output='sos'),r_.normal(0,1,n))*np.exp(-x/.007)*1.1;y*=np.minimum(1,x/.0008);y*=np.minimum(1,(n/SR-x)/.5);y*=g/np.abs(y).max();s=int(t*SR);e=min(N,s+n);X[s:e]+=y[:e-s,None]*np.array([.95,1.])
for t,g in((12.05,.34),(12.70,.32),(13.35,.32),(14.0,.33)):bell(t+G6,g)
D9=2.3
add(X,D+'sfx/open.mp3',0,1.0,14.36+D9,-24,.01,.2,pan=.1)
add(X,D+'sfx/close.mp3',.74,1.9,19.90+D9,-24,.01,.3,pan=.1)
add(X,P+'baby.mp3',0,3.1,26.2,-31,.05,.5,pan=.12)
def cue(c):
    global X
    o,y=render(c);y=y[max(0,-o):];o=max(0,o);e=min(N,o+len(y));X[o:e]+=y[:e-o]
c=Cue('rush','x','',open=-28,seed=61,wet=.35,fade=(12.4,12.75))
for q in range(22):c.n('cb',(38,38,41,38,43,41,40,38)[q%8],1.75+q*.5,.34,.42,0,swell=(.05,.15),rel=.2)
for t,k,d in((1.75,50,3.6),(5.5,53,3.0),(8.6,57,1.6),(10.4,58,2.2)):c.n('vc',k,t,d,.36,.12,swell=(.4,.5),rel=.4)
cue(c)
c=Cue('through','x','',open=-32,seed=62,wet=.4,fade=(21.9,22.7))
for t,k,d in((17.3,50,2.4),(19.5,53,2.8)):c.n('vc',k,t,d,.34,.12,swell=(.5,.8),rel=.8)
cue(c)
c=Cue('stairs','x','',open=-34,seed=63,wet=.4,fade=(31.9,32.8))
for t,k in((27.2,62),(28.5,60),(31.0,57)):c.n('guitar',k,t,None,.34,-.05)
c.n('vc',43,27.9,4.6,.3,.15,swell=(1.4,.8),rel=.7);cue(c)
os.chdir(cwd);sf.write(D+'pre6b.wav',X+V,SR)
subprocess.run(['ffmpeg','-y','-v','error','-i',D+'pre6b.wav','-af','loudnorm=I=-16:TP=-1.5:LRA=14:linear=true','-ar','48000',D+'mix6b.wav'],check=True);print('sound ok')
