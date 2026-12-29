# scene 6b, third round: takes out every old made-up step, thud and scrape, and puts real sounds on the new movement (times: /tmp/main/dR/sounds6b.json)
import json,re,subprocess,numpy as np,soundfile as sf,steps6b as Q
from scipy.signal import butter,sosfilt,resample_poly
SR=48000;D='/home/claude/w/ep1d/';N=Q.N
g=dict(np=np,SR=SR,N=N,butter=butter,sosfilt=sosfilt,X=np.zeros((N,2)));s=open(D+'snd6b.py').read()
exec(s[s.index('def thud('):s.index('def cloth(')],g)   # runs the old recoil and stool sounds into g['X']
x,_=sf.read(D+'pre6b-before-steps.wav',dtype='float64');base=x-Q.old()[:len(x)]-g['X'][:len(x)]
r=lambda y,a,b:round(20*np.log10(np.sqrt(np.mean(y[int(a*SR):int(b*SR)]**2))+1e-9),1)
for a,b in((2.0,2.15),(2.34,2.5),(9.4,9.8),(9.83,9.95),(10.12,10.3),(17,18.5)):print('old',a,r(x,a,b),'->',r(base,a,b))
src=open(D+'steps6b.py').read();src=src[src.index('def new():'):src.index("if __name__")].replace('falls6b.json','falls6b-r3.json')
# the four of them: Anna's uneven boots, the old nurse, the light young one, the heavy one last; quieter the further away, and gone once they are in the room
src=src.replace("[e for e in E if e['who']=='anna' and e['t']<21.75]","[e for e in E if e['who']=='anna' and e['t']<21.6]").replace("19.3<e['t']<22.1","18.8<e['t']<21.5")
src=src.replace("    # skirts:","""    for i,e in enumerate([e for e in E if e['who']=='young' and e['t']<21.6]):step(e['t'],.014*max(.3,min(1,(e['y']-640)/260)),1.12,1500,px(e['x'],(1200,2.3)),i+3)
    for i,e in enumerate([e for e in E if e['who']=='big' and e['t']<22.05]):step(e['t'],.034*max(.3,min(1,(e['y']-640)/260)),.80,950,px(e['x'],(1200,2.3)),i+2)
    # skirts:""")
h=dict(json=json,np=np,sf=sf,subprocess=subprocess,butter=butter,sosfilt=sosfilt,resample_poly=resample_poly,SR=SR,D=D,F=Q.F,N=N);exec(src,h);W=h['new']()
ld=lambda n:np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',D+f'sfx3/{n}.mp3','-ac','2','-ar','48000','-f','f32le','-'],capture_output=True).stdout,np.float32).reshape(-1,2).astype(float)
def hit(n,a,b,t,peak,lp=None,pan=0,rate=1.):
    y=ld(n)[int(a*SR):int(b*SR)].copy();m=np.abs(y).max(1);c=int(np.argmax(m>.35*m.max()))
    if lp:y=sosfilt(butter(2,lp,'lp',fs=SR,output='sos'),y,axis=0)
    k=min(int(.004*SR),c+1);y[:k]*=np.linspace(0,1,k)[:,None];k=int(.05*SR);y[-k:]*=np.linspace(1,0,k)[:,None];y*=peak/np.abs(y).max();i=int(t*SR)-c;W[i:i+len(y)]+=y*np.array([1-max(0,pan),1+min(0,pan)])
B=h['np'] and None
# the recoil: a knee off the stone, then boots
j=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',Q.F+'jog.mp3','-ac','1','-ar','48000','-f','f32le','-'],capture_output=True).stdout,np.float32).astype(float)
def boot(t,gn,k,p=.86,pan=0,lp=1300):
    s0=int(((.27,.59,.92,1.29,1.64)[k%5]-.035)*SR);y=j[s0:s0+int(.24*SR)].copy();y[:500]*=np.linspace(0,1,500);y[-4800:]*=np.linspace(1,0,4800)**1.5;y=resample_poly(y,100,int(100*p));y=sosfilt(butter(2,[55,lp],'bp',fs=SR,output='sos'),y);c=int(np.argmax(np.abs(y)>.35*np.abs(y).max()));y*=gn/np.abs(y).max();i=int(t*SR)-c;W[i:i+len(y)]+=y[:,None]*np.array([1-max(0,pan),1+min(0,pan)])
for k,(t,gn) in enumerate(((2.0,.085),(2.34,.12),(2.68,.13),(3.06,.075))):boot(t,gn,k,pan=.2-.12*k)
for k,t in enumerate((8.64,8.79,8.94,9.10,9.25,9.40)):boot(t,.030 if k%2 else .038,k+1,.95,-.25+.05*k,1200)
# the old nurse hurries in from the right and stops by him (new footfalls, third round)
for k,(t,gn) in enumerate(((5.18,.020),(5.39,.034),(5.60,.040),(5.81,.046),(6.02,.050),(6.23,.050),(6.45,.042),(6.70,.026))):boot(t,gn,k+2,1.02,.42-.05*k,1300)
hit('stool-b',.07,.34,9.42,.20,5200,-.05);hit('stool-a',0,.17,9.48,.045,3800,-.05);hit('stool-b',1.73,2.0,9.70,.27,5200,.0)
hit('boot-b',.43,.72,10.04,.21,4600);hit('boot-b',.89,1.2,10.60,.12,3600,.03)
y=base+W[:len(x)];z=x.copy();a=np.nonzero(np.abs(y-x).max(1)>1e-9)[0];z[a[0]:a[-1]+1]=y[a[0]:a[-1]+1];assert np.abs(z).max()<.97
sf.write(D+'pre6b.wav',z,SR,subtype='PCM_16');print('changed',round(a[0]/SR,2),'to',round(a[-1]/SR,2),'peak',round(np.abs(z).max(),2))
for a,b in((2.0,3.3),(8.6,9.4),(9.4,9.9),(10,10.3),(17,18.5),(18.8,20.4),(20.4,22)):print(a,b,'mix was',r(x,a,b),'now',r(z,a,b),'new sounds alone',r(W,a,b))
