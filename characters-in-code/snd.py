import subprocess,numpy as np,soundfile as sf,json,glob
from scipy.signal import butter,sosfilt
SR=48000;E1='/home/claude/w/ep1d/';FX='/home/claude/w/ep1-audio/newfx/';ST='/home/claude/w/des-and-mate/assets/sfx/steps/';END=18.2;N=int(END*SR);X=np.zeros((N,2));V=np.zeros((N,2))
ld=lambda p:np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','2','-ar','48000','-f','f32le','-'],capture_output=True).stdout,np.float32).reshape(-1,2).astype(float)
def lv(x):
    m=x.mean(1);e=np.array([np.mean(m[j:j+2400]**2) for j in range(0,max(1,len(m)-2400),1200)])+1e-9;return 10*np.log10(np.mean(e[e>e.max()*.03]))
C={}
def add(B,p,a,b,t,d,fi=.01,fo=.12,hp=None,lp=None,pan=0):
    if p not in C:C[p]=ld(p)
    y=C[p][int(a*SR):int(b*SR)].copy()
    if hp:y=sosfilt(butter(2,hp,'hp',fs=SR,output='sos'),y,axis=0)
    if lp:y=sosfilt(butter(2,lp,'lp',fs=SR,output='sos'),y,axis=0)
    i,o=int(fi*SR),int(fo*SR);y[:i]*=np.linspace(0,1,i)[:,None];y[-o:]*=np.linspace(1,0,o)[:,None];y*=10**((d-lv(y))/20);y*=np.array([1-max(0,pan),1+min(0,pan)]);s=int(t*SR);e=min(N,s+len(y));B[s:e]+=y[:e-s]
if __name__=='__main__':
    O=json.load(open(E1+'aud2/lines.json'))
    for w,f,i,t,pan in(('jay','jay2b',10,11.52,-.2),('des','des3a',0,12.42,.05),('jay','jay2a',11,13.10,-.2)):q=O[f][i];add(V,E1+f'aud2/{f}.mp3',q['a'],q['b'],t,-19.5,.012,.05,hp=75,pan=pan)
    y=ld(FX+'yard.mp3');xf=SR;w=np.linspace(0,1,xf)[:,None];h=y[int(.3*SR):-int(.3*SR)];Y=h.copy()
    while len(Y)<N:Y=np.concatenate([Y[:-xf],Y[-xf:]*(1-w)+h[:xf]*w,h[xf:]])
    T=np.arange(N)/SR;X+=Y[:N]*10**(-44/20)/np.sqrt(np.mean(h**2))*np.interp(T,[0,.4,17.6,18.2],[0,1,1,0])[:,None]
    wl=len(ld(FX+'wash.mp3'))/SR;t=0
    while t<3.3:b=min(wl-.3,3.62-t);add(X,FX+'wash.mp3',.2,.2+b,t,-31,.15,.12,pan=-.15);t+=b-.12
    r=np.random.default_rng(3)
    def squeak(t,d,g):                       # the tap turning off
        n=int(d*SR);u=np.arange(n)/n;f=620+260*u+30*np.sin(u*40);s=np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*u)**.7*(.55+.45*np.sin(u*2*np.pi*13));s+=.4*np.sin(4*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*u);i=int(t*SR);X[i:i+n]+=(g*s)[:,None]*np.array([1,.8])
    squeak(3.42,.17,.016);squeak(3.60,.11,.010)
    def drip(t,g,f0=900):
        n=int(.09*SR);u=np.arange(n)/SR;s=np.sin(2*np.pi*(f0*u+2600*u*u))*np.exp(-u*52)*np.minimum(1,u*900);i=int(t*SR);X[i:i+n]+=(g*s)[:,None]*np.array([1,.75])
    for t,g,f in((4.40,.05,880),(4.70,.045,960),(5.16,.04,820)):drip(t,g,f)
    def flick(t,g):                          # shaking the water off
        n=int(.13*SR);u=np.arange(n)/n;s=sosfilt(butter(2,[1200,5200],'bp',fs=SR,output='sos'),r.normal(0,1,n))*np.sin(np.pi*u**.6)**2;s*=g/np.abs(s).max();i=int(t*SR);X[i:i+n]+=s[:,None]
    for t,g in((5.05,.055),(5.24,.045),(5.44,.03)):flick(t,g)
    for i,(t,d) in enumerate(((4.66,-37),(5.0,-37),(7.45,-34),(7.85,-34),(8.25,-34),(8.67,-35),(9.05,-37))):p=ST+f'step-boot-dirt-{i%6+1}.wav';L=len(ld(p))/SR;add(X,p,0,min(L,.4),t-.03,d,.004,.08)
    for t in(5.76,6.32):
        n=int(.32*SR);u=np.arange(n)/n;s=sosfilt(butter(2,[500,3000],'bp',fs=SR,output='sos'),r.normal(0,1,n))*np.sin(np.pi*u)**1.2;s*=.05/np.abs(s).max();i=int(t*SR);X[i:i+n]+=s[:,None]
    def tick(t,g,f):                         # plate
        n=int(.16*SR);u=np.arange(n)/SR;s=(np.sin(2*np.pi*f*u)+.5*np.sin(2*np.pi*f*2.71*u))*np.exp(-u*38);i=int(t*SR);X[i:i+n]+=(g*s)[:,None]
    tick(9.40,.018,2100);tick(9.03,.010,420)
    bl=len(ld(FX+'bite.mp3'))/SR;add(X,FX+'bite.mp3',0,min(.7,bl),10.50,-27,.005,.15)
    A=json.loads(subprocess.run(['node','-e',"const S=require('./shot3');const o=[];let p=0;for(let i=0;i<437*4;i++){const t=i/96,q=S.pose(t).face.jaw;o.push(q);}console.log(JSON.stringify(o))"],capture_output=True,text=True).stdout)
    for i in range(1,len(A)-1):              # a soft munch every time the jaw closes
        t=i/96
        if t>10.95 and A[i]<=A[i-1] and A[i]<A[i+1] and max(A[max(0,i-30):i])>3.2 and t<17:
            n=int(.10*SR);u=np.arange(n)/n;s=sosfilt(butter(2,[350,2100],'bp',fs=SR,output='sos'),r.normal(0,1,n))*np.sin(np.pi*u)**1.5;q=.022*(.55 if 13.0<t<15.6 else 1);s*=q/np.abs(s).max();k=int((t-.05)*SR);X[k:k+n]+=s[:,None]
    n=int(.12*SR);u=np.arange(n)/SR;s=np.sin(2*np.pi*(190*u-500*u*u))*np.exp(-u*30)*np.minimum(1,u*300);i=int(16.98*SR);X[i:i+n]+=(.05*s)[:,None]      # gulp
    M=X+V;pk=np.abs(M).max();sf.write('/tmp/main/des/snd.wav',M*min(1,.89/pk),SR);print('peak',pk)
