import re
src=open('/home/claude/w/cast3d/snd.py').read();E_=29.6
exec(src[:src.index("if __name__")].replace('END=18.2','END=%s'%E_));T=np.arange(N)/SR;r=np.random.default_rng(3)
O=json.load(open(E1+'aud2/lines.json'))
for f,i,t,pan in(('jay2b',10,19.03,-.12),('des3a',0,19.77,.12),('jay2a',11,20.41,-.12)):q=O[f][i];add(V,E1+f'aud2/{f}.mp3',q['a'],q['b'],t,-19.5,.012,.05,hp=75,pan=pan)
y=ld(FX+'yard.mp3');xf=SR;w=np.linspace(0,1,xf)[:,None];h=y[int(.3*SR):-int(.3*SR)];Y=h.copy()
while len(Y)<N:Y=np.concatenate([Y[:-xf],Y[-xf:]*(1-w)+h[:xf]*w,h[xf:]])
X+=Y[:N]*10**(-43/20)/np.sqrt(np.mean(h**2))*np.interp(T,[0,.4,2.38,2.5,5.1,5.25,23.68,23.78],[0,1,1,.6,.6,1,1,0])[:,None]
# water runs until the tap goes off; further away in the wide shot, close at the tap
wl=len(ld(FX+'wash.mp3'))/SR;t=0;Q=np.zeros((N,2))
while t<11.3:b=min(wl-.4,11.44-t);add(Q,FX+'wash.mp3',.2,.2+b,t,-30,.15,.12,pan=.12);t+=b-.12
X+=Q*np.interp(T,[0,2.35,2.45,5.15,5.25,8.05,8.15,11.3,11.42],[.55,.55,.25,.25,.45,.45,1,1,0])[:,None]
def squeak(t,d,g):
    n=int(d*SR);u=np.arange(n)/n;f=620+260*u+30*np.sin(u*40);s=np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*u)**.7*(.55+.45*np.sin(u*2*np.pi*13));s+=.4*np.sin(4*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*u);i=int(t*SR);X[i:i+n]+=(g*s)[:,None]*np.array([.8,1])
squeak(11.24,.17,.014);squeak(11.42,.11,.009)
def drip(t,g,f0=900):
    n=int(.09*SR);u=np.arange(n)/SR;s=np.sin(2*np.pi*(f0*u+2600*u*u))*np.exp(-u*52)*np.minimum(1,u*900);i=int(t*SR);X[i:i+n]+=(g*s)[:,None]*np.array([.8,1])
for t,g,f in((11.36+.62+.27,.045,880),(11.36+1.25+.27,.0,960),(14.17,.03,820),(18.27,.03,900),(23.02,.03,840)):drip(t,g,f)
def cloth(t,d,g,lo=300,hi=2400):
    n=int(d*SR);u=np.arange(n)/n;s=sosfilt(butter(2,[lo,hi],'bp',fs=SR,output='sos'),r.normal(0,1,n))*np.sin(np.pi*u)**1.2;s*=g/np.abs(s).max();i=int(t*SR);X[i:i+n]+=s[:,None]
def thud(t,g,f=92,k=26):
    n=int(.2*SR);u=np.arange(n)/SR;s=np.sin(2*np.pi*(f*u-70*u*u))*np.exp(-u*k);i=int(t*SR);X[i:i+n]+=(g*s)[:,None]
add(X,FX+'pencil.mp3',.2,2.2,.1,-40,.1,.2,pan=-.1)
cloth(4.72,.22,.05,500,5000);thud(4.93,.16);cloth(4.92,.06,.09,300,3500)
for t in(14.44,14.80):cloth(t,.30,.050)
cloth(15.70,.12,.03,800,4000)
bl=len(ld(FX+'bite.mp3'))/SR;add(X,FX+'bite.mp3',0,min(.7,bl),17.29,-26,.005,.15,pan=.1)
A=json.loads(subprocess.run(['node','-e',"const S=require('/home/claude/w/desflat/scene');const o=[];for(let i=0;i<952;i++)o.push(S.face(i/96).jaw);console.log(JSON.stringify(o))"],capture_output=True,text=True,cwd='/home/claude/w/desflat').stdout)
for i in range(1,len(A)-1):
    t=i/96
    if 3.8<t<9 and A[i]<=A[i-1] and A[i]<A[i+1] and max(A[max(0,i-30):i])>3:
        n=int(.10*SR);u=np.arange(n)/n;s=sosfilt(butter(2,[350,2100],'bp',fs=SR,output='sos'),r.normal(0,1,n))*np.sin(np.pi*u)**1.5;q=.018*(.5 if t>6.4 else 1);s*=q/np.abs(s).max();k=int((t+13.84)*SR);X[k:k+n]+=s[:,None]
n=int(.12*SR);u=np.arange(n)/SR;s=np.sin(2*np.pi*(190*u-500*u*u))*np.exp(-u*30)*np.minimum(1,u*300);i=int(23.25*SR);X[i:i+n]+=(.05*s)[:,None]
m=ld('/home/claude/w/music/theme.mp3');a=int(23.95*SR);k=m[:N-a];X[a:a+len(k)]+=k*10**((-27-lv(k))/20)*np.interp(np.arange(len(k))/SR,[0,.3,4.7,5.6],[0,1,1,0])[:,None]
M=X+V;sf.write('/tmp/main/s12.wav',M*min(1,.89/np.abs(M).max()),SR);print('ok',20*np.log10(np.abs(M).max()))
