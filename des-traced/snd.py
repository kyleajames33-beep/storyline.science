import sys,json,subprocess,numpy as np,soundfile as sf
src=open('/home/claude/w/cast3d/snd.py').read();src=src[:src.index("if __name__")].replace('END=18.2','END=9.9');exec(src)
O=json.load(open(E1+'aud2/lines.json'))
for f,i,t,pan in(('jay2b',10,5.14,.25),('des3a',0,5.88,-.05),('jay2a',11,6.52,.25)):q=O[f][i];add(V,E1+f'aud2/{f}.mp3',q['a'],q['b'],t,-19.5,.012,.05,hp=75,pan=pan)
y=ld(FX+'yard.mp3');xf=SR;w=np.linspace(0,1,xf)[:,None];h=y[int(.3*SR):-int(.3*SR)];Y=h.copy()
while len(Y)<N:Y=np.concatenate([Y[:-xf],Y[-xf:]*(1-w)+h[:xf]*w,h[xf:]])
T=np.arange(N)/SR;X+=Y[:N]*10**(-43/20)/np.sqrt(np.mean(h**2))*np.interp(T,[0,.3,9.4,9.9],[0,1,1,0])[:,None];r=np.random.default_rng(3)
for i,t in enumerate((.08,.50,.92,1.34,1.76,2.20)):p=ST+f'step-boot-dirt-{i%6+1}.wav';L=len(ld(p))/SR;add(X,p,0,min(L,.4),max(0,t-.03),-34 if i<5 else -37,.004,.08)
bl=len(ld(FX+'bite.mp3'))/SR;add(X,FX+'bite.mp3',0,min(.7,bl),3.40,-26,.005,.15)
A=json.loads(subprocess.run(['node','-e',"const S=require('./scene');const o=[];for(let i=0;i<952;i++)o.push(S.face(i/96).jaw);console.log(JSON.stringify(o))"],capture_output=True,text=True,cwd='/home/claude/w/desflat').stdout)
for i in range(1,len(A)-1):
    t=i/96
    if t>3.8 and A[i]<=A[i-1] and A[i]<A[i+1] and max(A[max(0,i-30):i])>3 and t<9:
        n=int(.10*SR);u=np.arange(n)/n;s=sosfilt(butter(2,[350,2100],'bp',fs=SR,output='sos'),r.normal(0,1,n))*np.sin(np.pi*u)**1.5;q=.020*(.5 if t>6.4 else 1);s*=q/np.abs(s).max();k=int((t-.05)*SR);X[k:k+n]+=s[:,None]
n=int(.12*SR);u=np.arange(n)/SR;s=np.sin(2*np.pi*(190*u-500*u*u))*np.exp(-u*30)*np.minimum(1,u*300);i=int(9.36*SR);X[i:i+n]+=(.05*s)[:,None]
M=X+V;sf.write('snd.wav',M*min(1,.89/np.abs(M).max()),SR);print('ok')
