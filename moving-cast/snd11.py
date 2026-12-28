"""Scene 11 sound: a quiet hall, three lines, chalk, a man who limps. Output /home/claude/w/ep1d/pre11.wav"""
src=open('/home/claude/w/cast3d/snd.py').read();E_=32.4
exec(src[:src.index("if __name__")].replace('END=18.2','END=%s'%E_));T=np.arange(N)/SR;r=np.random.default_rng(3)
O=json.load(open(E1+'aud2/lines.json'))
for f,i,t,pan in(('herva',0,2.2,-.10),('pasta',0,16.3,.10),('jay2a',9,28.2,0)):q=O[f][i];add(V,E1+f'aud2/{f}.mp3',q['a'],q['b'],t,-19.5,.012,.05,hp=75,pan=pan)
# the room: old men breathing, nothing more. it drops away when we go down into the skin
y=ld(E1+'sfx/hall.mp3');h=y[int(.4*SR):-int(.4*SR)];xf=SR;w=np.linspace(0,1,xf)[:,None];Y=h.copy()
while len(Y)<N:Y=np.concatenate([Y[:-xf],Y[-xf:]*(1-w)+h[:xf]*w,h[xf:]])
Y=sosfilt(butter(2,[70,5200],'bp',fs=SR,output='sos'),Y[:N],axis=0);X+=Y/np.sqrt(np.mean(Y**2))*10**(-46/20)*np.interp(T,[0,.5,18.8,19.2,21.0,21.3,27.5,31.6,32.35],[0,1,1,.25,.25,1,1,1,0])[:,None]
def cloth(t,d,g,lo=300,hi=2400,pan=0):
    n=int(d*SR);u=np.arange(n)/n;s=sosfilt(butter(2,[lo,hi],'bp',fs=SR,output='sos'),r.normal(0,1,n))*np.sin(np.pi*u)**1.2;s*=g/np.abs(s).max();i=int(t*SR);X[i:i+n]+=s[:,None]*np.array([1-max(0,pan),1+min(0,pan)])
def step(t,d,k,pan=0):p=ST+f'step-boot-dirt-{k%6+1}.wav';L=len(ld(p))/SR;add(X,p,0,min(L,.36),t-.03,d,.004,.10,lp=2600,pan=pan)
# he gets up, and comes along the platform: one good step, one that drags
cloth(7.0,.55,.045,pan=.3)
for k,(t,dr) in enumerate(((8.0,1),(8.30,0),(8.86,1),(9.18,0),(9.74,1),(10.06,0),(10.46,1))):
    if t>8:step(t,-36 if not dr else -39,k,.35-.12*k*.8)
    if dr:cloth(t-.26,.27,.020,200,1500,.3-.1*k*.8)
cloth(10.55,.28,.030,500,3200)
# the chalk: one curl for each bead
c=ld(FX+'chalk.mp3');m=np.abs(c).max(1);e=np.convolve(m,np.ones(2400)/2400,'same');g=np.where(e>e.max()*.35)[0];a0,a1=g[0]/SR,g[-1]/SR;print('chalk',a0,a1)
for i in range(10):
    t=11.95+.38*i;n=int(.31*SR);u=np.arange(n)/n;b=a0+(a1-a0-.33)*((i*.37)%1);seg=c[int(b*SR):int(b*SR)+n].mean(1);k=np.interp(u,[0,.06,.45,.62,.9,1],[0,1,.75,.9,.6,0]);nz=sosfilt(butter(2,[1800,6500],'bp',fs=SR,output='sos'),r.normal(0,1,n));nz*=.5+.5*np.sin(u*2*np.pi*(23+2*i))**2;s=seg/np.sqrt(np.mean(seg**2)+1e-9)*.7+nz/np.sqrt(np.mean(nz**2))*.45;X[int(t*SR):int(t*SR)+n]+=(s*k*10**(-35/20))[:,None]*np.array([1,.9])
    q=int(.03*SR);v=np.arange(q)/SR;X[int(t*SR):int(t*SR)+q]+=(.035*np.sin(2*np.pi*430*v)*np.exp(-v*170))[:,None]
# he turns to the board, then three times along it: the good boot, and the one that drags after it (feet land where they are drawn)
cloth(11.30,.34,.022)
for k,(t,q) in enumerate(((12.88,13.08),(14.18,14.38),(15.18,15.34))):step(t,-39,k,.10+.05*k);cloth(q-.17,.19,.013,200,1500,.10+.05*k);step(q,-43,k+3,.10+.05*k)
cloth(15.80,.42,.024)
# down among them: the same soft bubbling as before, a long way off
gl=len(ld(FX+'germs.mp3'))/SR;add(X,FX+'germs.mp3',0,min(gl,2.5),18.8,-39,.5,.5,lp=2200)
cloth(21.45,.45,.030,pan=-.2);cloth(28.0,.3,.012);cloth(30.4,.4,.014)
M=X+V;pk=np.abs(M).max();sf.write(E1+'pre11.wav',M*min(1,.89/pk),SR);print('peak',round(20*np.log10(pk),1),'len',len(M)/SR)
