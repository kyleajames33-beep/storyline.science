# third round, Episode 2: quiet real sounds on the new movement (boots, sitting down, the mug, the kettle lid, the book). Starts from preLx-r2.wav, writes preLx.wav
import sys,os,shutil,subprocess,numpy as np,soundfile as sf
sys.path.insert(0,'/home/claude/w/ep2d')
from scipy.signal import butter,sosfilt,resample_poly
import mixe2 as M
SR=48000;D='/home/claude/w/ep2d/';F1='/home/claude/w/ep1-audio/newfx/';F3='/home/claude/w/ep1d/sfx3/'
mono=lambda p:np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar','48000','-f','f32le','-'],capture_output=True).stdout,np.float32).astype(float)
J=mono(F1+'jog.mp3');CL=mono(F1+'clank.mp3');CR=mono(F1+'creak.mp3');MG=mono(F3+'mug-a.mp3');PA=mono(F1+'paper.mp3')
class W:
    def __init__(s,k):
        s.k=k;p=D+f'pre{k}-r2.wav'
        if not os.path.exists(p):shutil.copy(D+f'pre{k}.wav',p)
        s.x,_=sf.read(p,dtype='float64');s.w=np.zeros_like(s.x);s.n=0;s.r=np.random.default_rng(len(k)+ord(k[-1]))
    def put(s,y,t,g,pan=0,at='on'):
        c=int(np.argmax(np.abs(y)>.35*np.abs(y).max())) if at=='on' else 0;y=y*g/np.abs(y).max();i=int(t*SR)-c;y=y[max(0,-i):];i=max(0,i);z=s.w[i:i+len(y)];z+=y[:len(z),None]*np.array([1-max(0,pan),1+min(0,pan)])
    def boot(s,t,g,p=.9,lp=1300,pan=0):
        k=s.n%5;s.n+=1;a=int(((.27,.59,.92,1.29,1.64)[k]-.035)*SR);y=J[a:a+int(.24*SR)].copy();y[:500]*=np.linspace(0,1,500);y[-4800:]*=np.linspace(1,0,4800)**1.5;y=resample_poly(y,100,int(100*p));s.put(sosfilt(butter(2,[55,lp],'bp',fs=SR,output='sos'),y),t,g,pan)
    def cloth(s,t,d,g,lo=260,hi=1900,pan=0):
        n=int(d*SR);u=np.arange(n)/n;s.put(sosfilt(butter(2,[lo,hi],'bp',fs=SR,output='sos'),s.r.normal(0,1,n))*np.sin(np.pi*u)**1.3,t,g,pan,at=0)
    def clip(s,y,a,b,t,g,lo=None,hi=None,rate=1.,pan=0,at='on',fo=.05):
        y=y[int(a*SR):int(b*SR)].copy();y[:200]*=np.linspace(0,1,200);o=int(fo*SR);y[-o:]*=np.linspace(1,0,o)
        if lo:y=sosfilt(butter(2,lo,'hp',fs=SR,output='sos'),y)
        if hi:y=sosfilt(butter(2,hi,'lp',fs=SR,output='sos'),y)
        if rate!=1:y=resample_poly(y,100,int(100*rate))
        s.put(y,t,g,pan,at)
    def save(s):
        z=s.x+s.w;assert np.abs(z).max()<.97,s.k;sf.write(D+f'pre{s.k}.wav',z,SR,subtype='PCM_16');a=np.nonzero(np.abs(s.w).max(1)>1e-9)[0];f=lambda q:20*np.log10(np.sqrt(np.mean(q**2))+1e-9)
        print(s.k,'touched',round(a[0]/SR,2),'to',round(a[-1]/SR,2),'peak',round(np.abs(z).max(),2),'| bed there',round(f(s.x[a[0]:a[-1]]),1),'new',round(f(s.w[a[0]:a[-1]]),1))
# 2: Whitehead down off the step and along the pavement; Lizzie down the steps with her empty jug, then up them with it full; light boots, a long way from us
w=W('L2')
for i,t in enumerate((9.94,10.32,10.64)):w.boot(t,.034,.92,1200,-.35)
for i in range(6):w.boot(10.94+.29*i,.026+.003*i,.92,1200,-.35+.04*i)
for i,t in enumerate((62.96,63.34,63.76,64.14)):w.boot(t,.034,1.15,1700,-.15)
w.clip(PA,.02,.22,80.50,.020,hi=3000,at=0,fo=.12);w.cloth(81.05,.32,.012)
for i,t in enumerate((87.72,88.24,88.56,89.04,89.40,89.82,90.00,90.22)):w.boot(t,.034 if t<89.9 else .020,1.12,1600,-.1)
w.save()
# 8: his knees go, she takes his weight, and they go up the same steps; hers light, his heavy and dragging
w=W('L8')
for t in(16.92,17.29,17.66,18.03,18.27,18.62,18.84,19.38,19.90,20.34,20.76,21.22):w.boot(t,.026,1.15,1600,-.08)
for t,g in((16.88,.030),(17.17,.034),(17.46,.036),(17.75,.038),(18.05,.040),(18.42,.066),(19.56,.048),(20.16,.040),(20.50,.050),(20.98,.040),(21.24,.046),(21.56,.026)):w.boot(t,g,.84,1000,.04)
w.cloth(18.40,.30,.018);w.cloth(18.86,.34,.030,220,1500);w.boot(18.95,.030,.7,480)
w.save()
# 5: Mr Eley's door, three steps in
w=W('L5');w.cloth(42.27,.10,.020,300,1800);w.clip(mono(F1+'dooropen.mp3'),0,.9,42.27,.045,hi=2600,at=0,fo=.3)
for t in(42.56,42.79,43.0):w.boot(t,.04,.88,1100)
w.save()
# 6: the mug on the floorboards, the rug coming off, Des across the room
w=W('L6');w.clip(MG,.08,.5,30.62,.085,hi=4200,pan=-.15);w.cloth(38.34,.62,.022,pan=-.15);w.clip(CR,.1,.9,38.42,.020,hi=1800,at=0,fo=.3,pan=-.15)
for i,t in enumerate((38.95,39.39,39.66,39.93,40.20,40.47)):w.boot(t,(.03,.06,.06,.065,.055,.035)[i],.86,1100,-.12+.03*i)
w.save()
# 10: the notebook shut, pushed away; the other book pulled over (the page sound is already there)
w=W('L10');w.boot(39.01,.075,.8,700);w.clip(PA,.02,.30,38.82,.035,hi=3000,at=0,fo=.15);w.cloth(39.04,.23,.026,300,1500);w.cloth(39.28,.24,.030,300,1500)
for a,b in((.62,1.02),(1.36,1.74),(2.02,2.20),(2.21,2.38),(2.60,2.90)):w.cloth(10.95+a,b-a,.011,1700,5200)   # his pencil on the page
w.save()
# 12: Whitehead goes down on to the kerb; Snow off the basin, and down beside him
w=W('L12')
w.cloth(33.55,.45,.018,pan=.05);w.boot(34.02,.050,.85,1100,.05);w.cloth(34.02,.12,.014);w.boot(34.12,.050,.7,520,.05);w.boot(34.31,.040,.85,1100,.05);w.cloth(34.31,.40,.018)
for t in(37.36,37.62):w.boot(t,.036,.95,1300,.1)
w.cloth(39.40,.45,.016,pan=.1);w.boot(39.86,.044,.95,1200,.1);w.boot(39.94,.040,.72,520,.1);w.boot(40.10,.034,.95,1200,.1);w.save()
# 14: lid off, pour, lid on. The old pour started while the lid was still going, so it moves to where the water is
w=W('L14');w.clip(MG,.08,.5,6.58,.028,hi=5200,pan=-.05);w.clip(MG,.08,.5,12.18,.040,hi=5600,pan=.1);m=M.Mix('L14');m.X[:]=0;a,b=m.beat('Des goes to say');m.add(F1+'pour.mp3',.2,1.4,a+1.6,-34,.06,.3);n=min(len(w.x),len(m.X));o=np.zeros_like(w.x);o[:n]=m.X[:n];i,j=int((a+1.6)*SR),int((a+2.65)*SR);f=lambda q:round(20*np.log10(np.sqrt(np.mean(q**2))+1e-9),1)
print('L14 old pour at',round(a+1.6,2),f(w.x[i:j]),'->',f((w.x-o)[i:j]),'bed before',f(w.x[int(10*SR):int(10.5*SR)]));w.x=w.x-o
m.X[:]=0;m.add(F1+'pour.mp3',.24,.80,10.94,-32,.05,.20);o=np.zeros_like(w.x);o[:n]=m.X[:n];w.w+=o
# the kettle's whistle comes down under Mate's last line, and a little all the way
m.X[:]=0;_a,_=m.beat('the three of them');_b,_=m.beat('black');_K=len(M.ld(M.F2+'kettle.mp3'))/SR;m.add(M.F2+'kettle.mp3',.4,min(9.6,_K-.1),_a+.6,-31,1.6,.05);m.X[int(_b*SR):]*=0;o=np.zeros_like(w.x);o[:n]=m.X[:n];T_=np.arange(len(w.x))/SR;sm_=lambda x,p,q:np.clip((x-p)/(q-p),0,1);dn=.21+.23*sm_(T_,17.1,17.5)*(1-sm_(T_,20.15,20.6))
z0=f(w.x[int(18*SR):int(18.4*SR)]);w.x=w.x-o*dn[:,None];print('whistle',f(o[int(21*SR):int(22*SR)]),'| picture sound at 21 to 22 s',f((w.x+o*dn[:,None])[int(21*SR):int(22*SR)]),'->',f(w.x[int(21*SR):int(22*SR)]))
w.clip(CL,.40,.75,10.66,.034,lo=900,hi=7000,rate=1.55,pan=.1);w.clip(CL,.40,.85,11.60,.062,lo=700,hi=6500,rate=1.45,pan=.1);w.save()
