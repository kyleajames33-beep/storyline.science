import os,sys,subprocess,numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt
os.environ['EPA']='/home/claude/w/ep2-audio/mix/';sys.path.insert(0,'/home/claude/w/music');cwd=os.getcwd();from make import *
SR=48000;D='/home/claude/w/depth/aud/';F='/home/claude/w/ep2-audio/v1/sfx/';N=int(34.4*SR);X=np.zeros((N,2));V=np.zeros((N,2))
def ld(p):return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','2','-ar','48000','-f','f32le','-'],capture_output=True).stdout,np.float32).reshape(-1,2).astype(float)
def lv(x):
    m=x.mean(1);e=np.array([np.mean(m[j:j+2400]**2) for j in range(0,max(1,len(m)-2400),1200)])+1e-9;return 10*np.log10(np.mean(e[e>e.max()*.03]))
def add(B,p,a,b,t,d,fi=.01,fo=.12,lp=None):
    y=ld(p)[int(a*SR):int(b*SR)].copy()
    if lp:y=sosfilt(butter(2,lp,'lp',fs=SR,output='sos'),y,axis=0)
    i,o=int(fi*SR),int(fo*SR);y[:i]*=np.linspace(0,1,i)[:,None];y[-o:]*=np.linspace(1,0,o)[:,None];y*=10**((d-lv(y))/20);s=int(t*SR);e=min(N,s+len(y));B[s:e]+=y[:e-s]
M=D+'matea.mp3'

add(V,D+'mana.mp3',1.45,2.25,5.78,-24);add(V,D+'mana.mp3',3.12,4.15,9.70,-20);add(V,D+'desa.mp3',.04,.85,10.75,-20)
for a,b,t in((.04,1.4,4.3),(1.93,4.2,6.95),(5.03,7.4,16.9),(8.33,10.4,20.6),(10.57,12.6,23.0),(12.87,14.2,25.95)):add(V,M,a,b,t,-19.5)
add(V,D+'desa.mp3',6.6,7.55,27.95,-27)
# water into his hands: starts and stops with the picture
add(X,D+'gush.mp3',.98,3.0,.08,-27,.03,.4);add(X,D+'gush.mp3',2.75,3.1,2.3,-40)
# kettle filling: water, plus a ring that climbs as it fills
f=ld(D+'fill.mp3');u=f[int(.2*SR):int(4.2*SR)].mean(1);x=int(.5*SR);v=f[int(2.*SR):int(3.4*SR)].mean(1);w=np.linspace(0,1,x);u=np.concatenate([u[:-x],u[-x:]*(1-w)+v[:x]*w,v[x:]]);n_=int(4.95*SR);u=np.concatenate([u,u[-int(1.5*SR):]])[:n_]
h=2400;wn=np.hanning(2*h);y=np.zeros(n_+2*h)
for i in range(0,n_-2*h,h):
    c=520+620*(i/n_)**1.3;z=u[max(0,i-h):i+2*h];q=sosfilt(butter(2,[c*.88,c*1.14],'bp',fs=SR,output='sos'),z)[-2*h:];y[i:i+2*h]+=q*wn
y=y[:n_];y=u*.8+y*2.2;st_=((np.arange(n_)/SR+.52-.1-.2)/1.12)%1;y*=.62+.38*np.clip(np.sin(st_*2*np.pi-.4),-1,1);y[:2400]*=np.linspace(0,1,2400);y[-9600:]*=np.linspace(1,0,9600);y=np.stack([y,y],1);y*=10**((-33-lv(y))/20);i=int(20.70*SR);X[i:i+n_]+=y
for j in range(5):add(X,D+'gush.mp3',.45,.95,20.32+1.12*j,-37,.03,.12)
add(X,D+'whistlea.mp3',.2,2.35,11.72,-33,.12,.35)
add(X,D+'doora.mp3',2.52,5.2,14.0,-24,.05,.8)
n=ld(D+'nighta.mp3');n=np.concatenate([n[:-SR],n[SR:]]);n=np.concatenate([n]*3)[:N];n*=10**(-43/20)/np.sqrt(np.mean(n**2));T=np.arange(N)/SR;ins=np.interp(T,[13.96,14.0,14.9,15.5,20.18,20.22],[0,.35,.45,1,1,0])[:,None];q=sosfilt(butter(2,420,'lp',fs=SR,output='sos'),n,axis=0)*.7;X+=(n*(1-ins)+q*ins)*np.interp(T,[0,.6,32.9,34.3],[0,1,1,0])[:,None]
def cue(c):
    global X
    o,y=render(c);e=min(N,o+len(y));X[o:e]+=y[:e-o]
c=Cue('dead','x','',open=-34,seed=5,wet=.3,fade=(19.7,20.3))
for t,k,d in((16.1,40,2.2),(18.1,36,2.2)):c.n('cb',k,t,d,.4,0,swell=(.9,.4));c.n('vc',k+12,t+.2,d-.2,.3,.15,swell=(.9,.4),rel=.6)
cue(c)
c=Cue('title','x','',open=-26,seed=9,wet=.3,fade=(33.3,34.3))
for i,(t,k) in enumerate(((29.9,62),(30.45,64),(31.0,67))):c.n('guitar',k,t,None,.55,-.05)
c.n('guitar',43,31.0,None,.5);c.n('cb',31,31.0,2.4,.42,0,swell=(.5,.9),rel=.8);c.n('vc',43,31.05,2.4,.34,.15,swell=(.5,.9),rel=.8);c.n('vlapz',58,32.2,None,.4,.3)
cue(c)
Y=X+V;sf.write(D+'pre3.wav',Y,SR);sf.write(D+'v3.wav',V,SR);sf.write(D+'x3.wav',X,SR);os.chdir(cwd)
subprocess.run(['ffmpeg','-y','-v','error','-i',D+'pre3.wav','-af','loudnorm=I=-16:TP=-1.5:LRA=14:linear=true','-ar','48000',D+'mix3.wav'],check=True)
