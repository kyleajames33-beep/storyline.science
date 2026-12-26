import os,sys,subprocess,numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt
os.environ['EPA']='/home/claude/w/ep2-audio/mix/';sys.path.insert(0,'/home/claude/w/music');cwd=os.getcwd();from make import *
SR=48000;D='/home/claude/w/depth/aud/';F='/home/claude/w/ep2-audio/v1/sfx/';N=int(41.5*SR);X=np.zeros((N,2));V=np.zeros((N,2))
def ld(p):return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','2','-ar','48000','-f','f32le','-'],capture_output=True).stdout,np.float32).reshape(-1,2).astype(float)
def lv(x):
    m=x.mean(1);e=np.array([np.mean(m[j:j+2400]**2) for j in range(0,max(1,len(m)-2400),1200)])+1e-9;return 10*np.log10(np.mean(e[e>e.max()*.03]))
def add(B,p,a,b,t,d,fi=.01,fo=.12,lp=None):
    y=ld(p)[int(a*SR):int(b*SR)].copy()
    if lp:y=sosfilt(butter(2,lp,'lp',fs=SR,output='sos'),y,axis=0)
    i,o=int(fi*SR),int(fo*SR);y[:i]*=np.linspace(0,1,i)[:,None];y[-o:]*=np.linspace(1,0,o)[:,None];y*=10**((d-lv(y))/20);s=int(t*SR);e=min(N,s+len(y));B[s:e]+=y[:e-s]
M=D+'matea.mp3'
add(V,D+'mana.mp3',1.45,2.25,8.55,-24);add(V,D+'mana.mp3',3.12,4.15,12.25,-20);add(V,D+'desa.mp3',.04,.85,13.3,-20)
for a,b,t in((.04,1.4,15.7),(1.93,4.2,17.6),(5.03,7.4,24.7),(8.33,10.4,28.8),(10.57,12.6,32.2),(12.87,14.2,34.7)):add(V,M,a,b,t,-19.5)
add(V,D+'desa.mp3',6.6,7.55,31.0,-25)
add(X,F+'pump.mp3',2.3,5.2,.1,-28,.02,.5);add(X,D+'whistlea.mp3',.2,6.75,14.75,-30,.15,.25)
add(X,D+'doora.mp3',1.80,5.2,20.92,-24,.05,.8)
n=ld(D+'nighta.mp3');n=np.concatenate([n[:-SR],n[SR:]])[:N];n*=10**(-43/20)/np.sqrt(np.mean(n**2));T=np.arange(N)/SR;ins=np.interp(T,[20.88,20.92,21.8,23.1,28.18,28.22],[0,.35,.45,1,1,0])[:,None];q=sosfilt(butter(2,420,'lp',fs=SR,output='sos'),n,axis=0)*.7;X+=(n*(1-ins)+q*ins)*np.interp(T,[0,1,40,41.4],[0,1,1,0])[:,None]
def cue(c):
    global X
    o,y=render(c);e=min(N,o+len(y));X[o:e]+=y[:e-o]
c=Cue('dead','x','',open=-34,seed=5,wet=.3,fade=(27.7,28.3))
for t,k,d in((23.9,40,2.2),(25.9,36,2.3)):c.n('cb',k,t,d,.4,0,swell=(.9,.4));c.n('vc',k+12,t+.2,d-.2,.3,.15,swell=(.9,.4),rel=.6)
cue(c)
c=Cue('title','x','',open=-26,seed=9,wet=.3,fade=(40.4,41.4))
for i,(t,k) in enumerate(((37.0,62),(37.55,64),(38.1,67))):c.n('guitar',k,t,None,.55,-.05)
c.n('guitar',43,38.1,None,.5);c.n('cb',31,38.1,2.4,.42,0,swell=(.5,.9),rel=.8);c.n('vc',43,38.15,2.4,.34,.15,swell=(.5,.9),rel=.8);c.n('vlapz',58,39.3,None,.4,.3)
cue(c)
Y=X+V;sf.write(D+'pre.wav',Y,SR);os.chdir(cwd)
subprocess.run(['ffmpeg','-y','-v','error','-i',D+'pre.wav','-af','loudnorm=I=-16:TP=-1.5:LRA=14:linear=true','-ar','48000',D+'mix.wav'],check=True)
