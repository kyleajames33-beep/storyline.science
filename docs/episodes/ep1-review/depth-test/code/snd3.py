import os,sys,subprocess,numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt
os.environ['EPA']='/home/claude/w/ep2-audio/mix/';sys.path.insert(0,'/home/claude/w/music');sys.path.insert(0,'/home/claude/w/depth');cwd=os.getcwd()
from make import *
SR=48000;D='/home/claude/w/ep1d/';END=57.2;N=int(END*SR);X=np.zeros((N,2));V=np.zeros((N,2))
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
src=open(D+'ep1s3.py').read();LN=eval(re.search(r"^LN=(\[.*?\n.*?\)\])\nEND",src,re.S|re.M).group(1))
for w,f,a,b,t in LN:add(V,D+f'aud2/{f}.mp3',a,b,t,-19.5,.012,.05,hp=75,pan=PAN[w])
h=ld(D+'sfx/hall.mp3');h=h[int(1.5*SR):int(19*SR)];xf=int(1.5*SR);w=np.linspace(0,1,xf)[:,None];H_=h
while len(H_)<N:H_=np.concatenate([H_[:-xf],H_[-xf:]*(1-w)+h[:xf]*w,h[xf:]])
H_=H_[:N]*10**(-47/20)/np.sqrt(np.mean(h**2));T=np.arange(N)/SR;X+=H_*np.interp(T,[0,.6,56.4,57.1],[0,1,1,0])[:,None]
P='/home/claude/w/ep1-audio/newfx/'
def bell(t,d,pan=0,seed=0):
    """small hand bell: struck partials that die at their own speeds"""
    n=int(1.5*SR);x=np.arange(n)/SR;r=np.random.default_rng(seed);y=sum(a*np.sin(2*np.pi*f*(1+r.normal(0,.0004))*x+r.random())*np.exp(-x*k) for f,a,k in((1180,.8,3.2),(2390,.55,4.5),(2412,.4,4.8),(3560,.28,7),(5080,.16,11),(6900,.08,18)));y*=1-np.exp(-x*900);y*=10**(d/20)/np.abs(y).max();s=int(t*SR);e=min(N,s+n);X[s:e]+=(y[:e-s,None]*np.array([1-max(0,pan),1+min(0,pan)]))
for j in range(5):bell(16.15+.74*j,-27-1.5*(j%2),-.2+.06*j,j)
# the microscope: brass feet on wood, then it stops
_n=int(.62*SR);_g=np.random.default_rng(5).standard_normal((_n,1));_y=sosfilt(butter(2,[170,1100],'bp',fs=SR,output='sos'),_g,axis=0)*(np.sin(np.pi*np.linspace(0,1,_n))**.7*(1+.35*np.sin(np.linspace(0,1,_n)*150)))[:,None];_y=_y/np.sqrt(np.mean(_y**2))*10**(-39/20);_s=int(43.72*SR);X[_s:_s+_n]+=_y
_m=int(.12*SR);_e=np.linspace(0,.12,_m);_k=(np.sin(2*np.pi*165*_e)*np.exp(-_e*45)+.4*np.sin(2*np.pi*410*_e)*np.exp(-_e*80))[:,None]*10**(-27/20);_s=int(44.33*SR);X[_s:_s+_m]+=_k
add(X,P+'pencil.mp3',.2,1.4,50.78,-37,.05,.3)
def click(t,d):
    r=np.random.default_rng(3);
    for o,g in((0,1),(.055,.7)):
        n=int(.03*SR);y=sosfilt(butter(2,[1400,7000],'bp',fs=SR,output='sos'),r.normal(0,1,n))*np.exp(-np.arange(n)/SR*180);y*=g*10**(d/20)/np.abs(y).max();s=int((t+o)*SR);X[s:s+n]+=y[:,None]
click(55.62,-17)
def cue(c):
    global X
    o,y=render(c);e=min(N,o+len(y));X[o:e]+=y[:e-o]
c=Cue('list','x','',open=-35,seed=21,wet=.25,fade=(10.6,11.6))   # light and curious, no low swell
for t,k in((.35,55),(1.15,58),(1.95,62),(2.75,60)):c.n('vlapz',k+12,t,None,.40,.15)
c.n('vc',55,3.0,2.4,.22,.15,swell=(.7,.4),rel=.6)
cue(c)
c=Cue('priest','x','',open=-31,seed=22,wet=.35,fade=(19.3,20.2))
for t,k in((16.1,38),(17.8,37)):c.n('cb',k,t,1.7,.4,0,swell=(.8,.6),rel=.5);c.n('vc',k+12,t+.1,1.6,.28,.15,swell=(.7,.6),rel=.5)
cue(c)
c=Cue('ding','x','',open=-33,seed=23,wet=.2,fade=(33.2,33.9))
for t,k in((27.3,43),(27.92,50),(28.54,47),(30.2,43),(30.82,50),(31.44,55)):c.n('vlapz',k+12,t,None,.42,.2)
cue(c)
c=Cue('last','x','',open=-29,seed=24,wet=.3,fade=(56.5,57.2))
for t,k in((51.9,55),(52.5,59),(53.1,62),(53.9,64)):c.n('guitar',k,t,None,.46,-.05)
c.n('vc',43,53.1,3.2,.3,.15,swell=(.5,.9),rel=.6);cue(c)
# the new moment goes in at 11.4: 3.35 seconds of the same room, and two lines
s0=int(11.4*SR);g=int(3.35*SR);f=int(.25*SR);A=X+V;gap=H_[int(30*SR):int(30*SR)+g+2*f].copy()
w=np.linspace(0,1,f)[:,None];hd=A[:s0+f].copy();hd[-f:]=hd[-f:]*(1-w)+gap[:f]*w;tl=A[s0-f:].copy();tl[:f]=tl[:f]*w+gap[-f:]*(1-w);A=np.concatenate([hd,gap[f:-f],tl])[:int(round((END+3.35)*SR))];N=len(A);X=A;V=np.zeros((N,2))
for w,(fn,i),t in(('des',('desXa',1),11.4+.42),('semm',('semmXb',1),11.4+1.6+.35)):q=O[fn][i];add(V,D+f'aud2/{fn}.mp3',q['a'],q['b'],t,-19.5,.012,.05,hp=75,pan=PAN[w])
os.chdir(cwd);sf.write(D+'pre3.wav',X+V,SR)
subprocess.run(['ffmpeg','-y','-v','error','-i',D+'pre3.wav','-af','loudnorm=I=-16:TP=-1.5:LRA=14:linear=true,aresample=192000,alimiter=limit=0.80:attack=2:release=60:level=false,aresample=48000','-ar','48000',D+'mix3.wav'],check=True);print('sound ok')
