# python3 mixe2.py L2 L3 ... : builds the finished sound of each Episode 2 scene (voices, places, small effects, music) and the lip timing
import os,sys,subprocess,json,numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt
os.environ['EPA']='/home/claude/w/ep2-audio/mix/';sys.path.insert(0,'/home/claude/w/music');sys.path.insert(0,'/home/claude/w/ep2d');cwd=os.getcwd()
from make import *
from scenes import SC,plan
SR=48000;D='/home/claude/w/ep2d/';F2='/home/claude/w/ep2-audio/v1/sfx/';F1='/home/claude/w/ep1-audio/newfx/';E1='/home/claude/w/ep1d/sfx/';F=D+'sfx/';C={}
def ld(p):
    if p not in C:C[p]=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','2','-ar','48000','-f','f32le','-'],capture_output=True).stdout,np.float32).reshape(-1,2).astype(float)
    return C[p]
def lv(x):
    m=x.mean(1);e=np.array([np.mean(m[j:j+2400]**2) for j in range(0,max(1,len(m)-2400),1200)])+1e-9;return 10*np.log10(np.mean(e[e>e.max()*.03]))
PAN=dict(mate=0,jay=-.13,des=.13,snow=.08,white=-.06,liz=-.08,eley=.12,brew=.12,chair=.1,woman=.05,cop=.1,widow=.1,oldman=.1,mum=.12)
class Mix:
    def __init__(s,n):
        s.n=n;s.L,s.B,s.END=plan(n);s.N=int(s.END*SR);s.X=np.zeros((s.N,2));s.V=np.zeros((s.N,2));s.seed=sum(map(ord,n))*7
        for w,f,a,b,t,tx in s.L:s.add(D+f'aud/{f}.mp3',a,b,t,-19.5,.03,.05,hp=75,pan=PAN[w],B=s.V)
    def beat(s,k):
        for a,b,c in s.B:
            if k in c:return a,b
        raise KeyError(k)
    def line(s,k):
        for w,f,a,b,t,tx in s.L:
            if k in tx:return t+.05,t+b-a
        raise KeyError(k)
    def add(s,p,a,b,t,d,fi=.01,fo=.12,hp=None,lp=None,pan=0,B=None):
        B=s.X if B is None else B;y=ld(p)[int(a*SR):int(b*SR)].copy()
        if hp:y=sosfilt(butter(2,hp,'hp',fs=SR,output='sos'),y,axis=0)
        if lp:y=sosfilt(butter(2,lp,'lp',fs=SR,output='sos'),y,axis=0)
        i,o=int(fi*SR),int(fo*SR);y[:i]*=np.linspace(0,1,i)[:,None];y[-o:]*=np.linspace(1,0,o)[:,None];y*=10**((d-lv(y))/20);y*=np.array([1-max(0,pan),1+min(0,pan)]);k=max(0,int(t*SR));e=min(s.N,k+len(y));B[k:e]+=y[:e-k]
    def bed(s,p,d,a=None,b=None,cut=(1,None),fi=.6,fo=.8,lp=None):
        a=0 if a is None else a;b=s.END if b is None else b;h=ld(p);h=h[int(cut[0]*SR):int((cut[1] or len(h)/SR-1)*SR)];xf=int(min(1.5,len(h)/SR/4)*SR);w=np.linspace(0,1,xf)[:,None];n=int((b-a)*SR);H=h
        while len(H)<n:H=np.concatenate([H[:-xf],H[-xf:]*(1-w)+h[:xf]*w,h[xf:]])
        H=H[:n]*10**(d/20)/np.sqrt(np.mean(h**2))
        if lp:H=sosfilt(butter(2,lp,'lp',fs=SR,output='sos'),H,axis=0)
        T=np.arange(n)/SR;H*=np.interp(T,[0,fi,b-a-fo,b-a],[0,1,1,0])[:,None];k=int(a*SR);e=min(s.N,k+n);s.X[k:e]+=H[:e-k]
    def music(s,ev,vol=-30,fade=None,wet=.4):
        """ev: (instrument, key, time, length or None, loudness)"""
        s.seed+=1;fade=fade or (s.END-.9,s.END-.05);c=Cue('m','x','',open=vol,seed=s.seed,wet=wet,fade=fade)
        for q in ev:
            i,k,t,d,v=q[:5]
            if i in('vc','cb','vla','clar'):c.n(i,k,t,d,v,.15 if i!='cb' else 0,swell=(.7,.6),rel=.8)
            else:c.n(i,k,t,d,v,-.05)
        o,y=render(c);y=y[max(0,-o):];o=max(0,o);e=min(s.N,o+len(y));s.X[o:e]+=y[:e-o]
    def knock(s,t,n=3,g=-30,pan=0):s.add(F2+'knock.mp3',.0,1.0,t,g,.005,.2,pan=pan)
    def scratch(s,t,d,g,pan=0,lo=1500,hi=5200):
        r=np.random.default_rng(int(t*100));x=0.
        while x<d:
            m=.09+.09*r.random();n=int(m*SR);u=np.arange(n)/n;y=sosfilt(butter(2,[lo,hi],'bp',fs=SR,output='sos'),r.normal(0,1,n))*np.sin(np.pi*u)**.7*(.6+.4*r.random());y*=g/np.abs(y).max();k=int((t+x)*SR);z=s.X[k:k+n];z+=y[:len(z),None]*np.array([1-max(0,pan),1+min(0,pan)]);x+=m+.05+.05*r.random()
    def thud(s,t,g=.05,f=95,d=.16):
        n=int(.5*SR);u=np.arange(n)/SR;r=np.random.default_rng(int(t*77));y=np.sin(2*np.pi*(f*u+12*(1-np.exp(-u*30))/30))*np.exp(-u/d*2.2)+.35*sosfilt(butter(2,900,'lp',fs=SR,output='sos'),r.normal(0,1,n))*np.exp(-u/.03);y*=g/np.abs(y).max();k=int(t*SR);z=s.X[k:k+n];z+=y[:len(z),None]
    def drip(s,t,g=.03,f=900):
        n=int(.25*SR);u=np.arange(n)/SR;y=np.sin(2*np.pi*(f*u+f*1.6*u*u))*np.exp(-u*26);y*=g;k=int(t*SR);z=s.X[k:k+n];z+=y[:len(z),None]
    def save(s):
        from scipy.ndimage import minimum_filter1d,uniform_filter1d
        os.chdir('/');Y=s.X+s.V;p=np.abs(Y).max(1);g=np.minimum(1,.80/np.maximum(p,1e-9));g=uniform_filter1d(minimum_filter1d(g,481),481);Y*=g[:,None];sf.write(D+f'pre{s.n}.wav',Y,SR);sf.write(D+f'vox{s.n}.wav',s.V,SR);print(s.n,round(s.END,2),'peak',round(float(np.abs(Y).max()),2))
def arp(t0,ks,gap=.45,v=.34,i='guitar'):return[(i,k,t0+j*gap,None,v) for j,k in enumerate(ks)]
S={}
def L2(m):
    m.bed(F2+'street.mp3',-46);a,b=m.beat('cart');m.add(F+'cart2.mp3',7.6,11.6,a-.3,-34,1.0,1.3)
    a,b=m.beat('knocking');m.knock(a+.15,g=-31,pan=-.2)
    a,b=m.beat('writes Des');m.scratch(a+.25,.7,.012,lo=2200,hi=7000)
    a,b=m.beat('Lizzie comes');m.add(F1+'dooropen.mp3',0,1.4,a,-35,.02,.4,pan=-.2)
    a,b=m.beat('fills her jug');m.add(F2+'pump.mp3',.1,2.2,a+.1,-33,.05,.4);m.add(F2+'jug.mp3',.0,1.6,a+.9,-33,.1,.5)
    a,b=m.beat('she takes it in');m.add(F1+'slam.mp3',0,1.2,a+1.55,-33,.01,.5,lp=2600)
    m.music(arp(.5,(50,57,62,61),.5)+[('guitar',45,2.6,None,.3)],-32,(5.6,6.4))
    a,_=m.beat('every') if 0 else m.line('They\'re well at breakfast');m.music([('cb',38,a-1.0,4.6,.34),('vc',50,a+.4,3.2,.28)],-34,(a+3.6,a+4.4))
    a,_=m.line('Where\'d you get');m.music([('cb',36,a-1.7,3.0,.34),('vc',48,a+.2,3.6,.3),('guitar',60,a+3.1,None,.32),('guitar',63,a+3.6,None,.34)],-32,(a+7,a+8))
    a,_=m.line('She died');m.music([('vc',57,a+2.3,3.2,.3),('cb',41,a+2.4,3.2,.28),('vc',55,a+6.0,3.0,.28)],-33,(a+9,a+10))
    a,_=m.line('It\'s all right');m.music([('cb',38,a-1.4,3.4,.34),('vc',50,a+.6,3.4,.32),('vc',49,a+4.0,2.6,.32),('cb',37,a+4.0,2.6,.32)],-31)
def L3(m):
    m.bed(F2+'fire.mp3',-46);
    for j in range(5):m.scratch(.45+1.02*j,.32,.016,lo=1700,hi=6000)
    for j in range(4):m.scratch(5.3+.34*j,.24,.016,lo=1700,hi=6000)
    a,b=m.beat('mask down');m.thud(a+.75,.03,240,.06)
    a,b=m.beat('small cough');m.add(F+'cough2.mp3',.35,1.2,a+.25,-30,.01,.2,pan=-.1);m.add(F+'tea1.mp3',.1,1.75,a+1.75,-34,.05,.3,pan=.15)
    m.music([('cb',38,.8,4.4,.34),('vc',50,2.2,3.6,.28)]+arp(5.3,(62,60,57),.5),-32,(7.4,8.3));a,_=m.line('I need somebody');m.music(arp(a,(50,57,60,62,65),.75)+arp(a+5.2,(53,60,62),.8)+[('vc',50,a+.5,4.2,.26),('vc',48,a+6.0,3.4,.26)],-32)
def L4(m):
    m.bed(F2+'brew.mp3',-42);m.music(arp(.4,(43,55,59,62,59),.34,.36),-31,(2.6,3.4));a,b=m.beat('nobody says');m.music([('guitar',43,a+.5,None,.4),('guitar',55,a+1.0,None,.34)],-31,(a+2.2,a+2.6))
    a,b=m.beat('laughing');m.music([('cb',38,a+.2,3.6,.34),('vc',50,a+1.0,4.4,.3),('vc',51,a+5.2,2.2,.3)],-32)
def L5(m):
    m.bed(F2+'street.mp3',-47);a,b=m.beat('Mr Eley at');m.music([('vc',57,a+.2,3.2,.3),('cb',41,a+.2,3.4,.28),('vc',55,a+3.8,3.4,.28),('vc',53,a+7.6,3.4,.3),('cb',46,a+7.6,3.4,.26),('vc',52,a+11.6,2.8,.3),('cb',45,a+11.6,3.0,.28),('vc',50,a+15.2,3.6,.32),('cb',38,a+15.2,7,.3),('vc',57,a+19.2,4.2,.28)],-32)
    a,b=m.beat('puts the bottle');m.add(F2+'jug.mp3',0,.01,a,-60) if 0 else m.thud(a+1.7,.018,900,.05);m.add(F1+'slam.mp3',0,1.2,a+3.35,-37,.01,.5,lp=1500)
    m.music(arp(.2,(50,57,62),.3)+arp(5.8,(62,61),.7),-33,(7.2,8.2))
def L6(m):
    a,b=m.beat('number forty');m.bed(F2+'fire.mp3',-46,0,a,fo=.05);m.bed(F2+'street.mp3',-47,a,None,fi=.05)
    m.music([('cb',38,.2,4.4,.32),('vc',50,1.0,3.8,.28)],-33,(5.4,6.2));q,_=m.line('Well. You boil');m.music(arp(q+2.3,(55,59,62,67),.28,.34),-32,(q+4.6,q+5.6));q,_=m.line('I won a ham');m.music(arp(q+1.3,(43,55,59),.3,.34),-32,(q+2.8,q+3.2))
    q,_=m.line('There was a fella');m.music([('vc',57,q+2.6,3.6,.3),('cb',41,q+3.4,4.2,.3),('vc',55,q+6.4,3.4,.28),('vc',53,q+10.0,3.4,.3),('cb',46,q+10.0,3.6,.28),('vc',50,q+13.6,4.4,.32),('cb',38,q+13.8,4.4,.3)],-31)
    a,b=m.beat('Des gets up');m.add(F1+'clank.mp3',0,.8,a+.75,-38,.01,.3);a,b=m.beat('number forty');m.add(F1+'dooropen.mp3',0,1.4,a+.1,-36,.02,.4)
def L7(m):
    m.bed(E1+'hall.mp3',-48);a,b=m.beat('pours a glass');m.add(F2+'jug.mp3',0,1.5,a+.2,-34,.08,.4);m.music([('bsn',43,.3,.5,.4),('bsn',50,.9,.5,.36)],-33,(1.8,2.4))
    a,b=m.beat('sits up');m.music([('bsn',43,a+.1,.3,.4),('bsn',47,a+.45,.3,.4),('bsn',50,a+.8,.5,.4)],-31,(a+1.3,a+1.8));a,_=m.line('A lady in Hampstead');m.music([('cb',38,a,5.0,.32),('vc',50,a+1.0,5.6,.28),('vc',53,a+7.4,4.6,.28)],-33,(a+11,a+12))
    a,_=m.line('You don\'t have to');m.music(arp(a+.4,(50,57,62,64,65),.8,.32)+[('vc',50,a+1,4.6,.28)],-32,(a+6.6,a+7.6));a,b=m.beat('goes to drink');m.add(F2+'jug.mp3',0,.6,a+.6,-60);m.scratch(a+2.35,.55,.010,lo=500,hi=2200);m.music([('bsn',43,a+2.0,.3,.4),('bsn',42,a+2.5,.3,.4),('bsn',38,a+3.0,.9,.42)],-31)
def L8(m):
    m.bed(F+'murmur1.mp3',-43,0,m.beat('she walks him')[0]+2.4,fo=2.);m.bed(F2+'street.mp3',-47);a,b=m.beat('clunk');m.add(F2+'bolt.mp3',.2,2.1,max(0,a-2.6),-37,.05,.3);m.add(F1+'clank.mp3',0,1.2,a+.35,-20,.005,.4);m.thud(a+.38,.05,110)
    m.music(arp(.3,(43,50,55),.3,.34),-33,(1.4,2.));a,_=m.line('Long week');m.music([('cb',38,a+.8,5.6,.34),('vc',50,a+1.6,3.2,.3),('vc',49,a+5.0,3.0,.3),('cb',37,a+6.2,3.0,.32)],-31,(a+9.4,a+10.4));a,b=m.beat('she walks him');m.add(F1+'slam.mp3',0,1.2,a+3.1,-34,.01,.5,lp=2200)
    a,_=m.line('I\'d be doing it');m.music(arp(a+1.6,(50,57,62,66),.42,.34),-32)
def L9(m):
    a,b=m.beat('the factory; the');m.bed(F2+'street.mp3',-47,0,9.);m.bed(F2+'wind.mp3',-46,8.,a,fo=.2);m.bed(E1+'hall.mp3',-49,a,m.beat('Whitehead outside')[0],fi=.1,fo=.1);m.bed(F2+'wind.mp3',-44,m.beat('Whitehead outside')[0],None,fi=.1)
    m.knock(.35);m.scratch(5.35,.35,.018,lo=1700,hi=6000);m.knock(6.55,g=-32);t0=m.beat('a tick under')[0];m.scratch(t0+.2,.3,.018,lo=1700,hi=6000)
    for j,x in enumerate((1.2,2.1,2.95,3.75,4.5,5.2,5.85)):m.knock(t0+x,g=-33,pan=(-.2,.2)[j%2]);m.scratch(t0+x+.55,.18,.015,lo=1700,hi=6000)
    k=(50,57,62,65,53,60,65,69,48,55,60,64,50,57,62,65,45,52,57,61,50,57,62)
    m.music([('guitar',q,5.2+.62*j,None,.33) for j,q in enumerate(k)]+[('vc',50,5.4,3.6,.26),('vc',53,9.4,3.4,.26),('vc',48,13.2,3.2,.28),('vc',45,16.8,3.0,.3),('cb',38,18.6,2.6,.3)],-29,(19.2,20.2))
    a,_=m.line('They say the lad');m.music([('vc',57,a-1.6,4.4,.28),('cb',41,a-1.4,4.6,.26),('vc',55,a+4.4,4.0,.28),('vc',53,a+9.0,3.4,.3),('cb',46,a+9.0,3.6,.26),('vc',50,a+13.0,4.2,.32),('cb',38,a+13.0,4.4,.3)],-32)
def L10(m):
    m.bed(F2+'fire.mp3',-46);m.add(F1+'shipwake.mp3',0,1.7,.0,-34,.02,.5);a,b=m.beat('drops the fat');m.thud(a+.5,.09,85,.18);m.add(F1+'paper.mp3',0,.7,a+.55,-38,.02,.3)
    a,_=m.line('It\'s the pump');m.music([('cb',38,a+.8,4.0,.32),('vc',50,a+1.2,4.4,.28)],-33,(a+5,a+6));a,b=m.beat('page one');m.add(F1+'paper.mp3',0,.7,a+.4,-37,.02,.3);m.add(F1+'paper.mp3',0,.7,a+1.0,-38,.02,.3)
    a,b=m.beat('he stops; gets');m.add(F1+'paper.mp3',0,.7,a+1.5,-37,.02,.3);m.music([('cb',36,a+.2,3.4,.34),('vc',48,a+1.0,3.2,.3),('vc',51,a+4.0,3.2,.34),('cb',39,a+4.0,3.2,.32)],-30)
def L11(m):
    m.bed(E1+'hall.mp3',-49);m.add(F1+'dooropen.mp3',0,1.4,.1,-35,.02,.4);m.add(F1+'clank.mp3',0,.7,2.0,-41,.01,.3)
    m.music([('vc',57,.8,3.4,.26),('cb',41,1.0,3.2,.26)],-34,(4.6,5.4));a,b=m.beat('through the window');m.music([('cb',38,a-.6,4.0,.36),('vc',50,a+.2,3.0,.32),('vc',51,a+3.6,3.0,.34),('cb',39,a+3.6,3.0,.32),('vc',50,a+7.0,3.4,.34),('cb',38,a+7.0,3.4,.32)],-30)
    for j in range(2):m.drip(a+.7+1.1*j,.02)
def L12(m):
    a,b=m.beat('down with it');m.bed(F2+'street.mp3',-47,0,a+.6);m.bed(F2+'tunnel.mp3',-41,a,b-1.2,fi=.8,fo=.8);m.bed(F2+'street.mp3',-47,b-1.8,None);m.add(F+'slab2.mp3',.3,2.6,.0,-30,.05,.3)
    for j,x in enumerate((5.2,6.3,7.3,8.2,9.1)):m.drip(a+x,.035,760+60*(j%3))
    m.music([('cb',38,a+.2,5.0,.36),('vc',50,a+1.6,4.4,.3),('vc',49,a+6.0,3.4,.32),('cb',37,a+5.8,3.8,.34),('vc',48,a+9.4,3.4,.34),('cb',36,a+9.4,3.4,.34)],-28,(b-.4,b+.3));q,b2=m.beat('they all look at');m.music([('cb',38,q+.2,5.8,.34),('vc',50,q+1.0,5.0,.3)],-32,(q+6.0,q+7.0))
    for j in range(2):m.drip(q+.8+1.1*j,.02)
    a,_=m.line('They\'ll stop all this');m.music(arp(a+.2,(50,57,62,66,69,66,62,57),.8,.33)+[('vc',50,a+.6,4.4,.28),('vc',55,a+5.2,4.6,.28),('guitar',43,a+6.9,None,.34),('guitar',59,a+7.7,None,.3),('guitar',62,a+8.5,None,.32)],-31)
def L13(m):
    r,_=m.beat('SUMMER');t,_=m.beat('the tunnel, huge');q,_=m.beat('a quiet room');m.bed(F2+'street.mp3',-46,0,r,fo=.1);m.bed(F2+'river.mp3',-43,r,t,fi=.1,fo=.2);m.bed(F2+'tunnel.mp3',-42,t,q,fi=.2,fo=.4);m.bed(F2+'fire.mp3',-48,q,None,fi=.4)
    a,b=m.beat('a workman');m.add(F2+'bolt.mp3',.2,1.3,a+.1,-36,.05,.2);m.add(F2+'pump.mp3',.1,1.7,a+1.2,-33,.05,.3);m.add(F+'cheer2.mp3',.3,4.6,a+2.3,-31,.1,1.6)
    m.music(arp(.2,(43,50,55,59,62,59,55),.5,.34)+arp(4.2,(48,55,60,64,67),.45,.34)+[('guitar',50,6.6,None,.36),('guitar',62,7.1,None,.34),('guitar',66,7.6,None,.36),('guitar',69,8.1,None,.38)],-29,(9.6,10.4))
    a,_=m.line('He died');m.music([('vc',57,a-1.2,3.0,.3),('cb',41,a-1.,3.0,.28),('vc',55,a+2.2,3.4,.28)],-32,(a+5.4,a+6.4))
    m.add(F1+'tap.mp3',.2,3.4,t+3.6,-36,.2,.8)
    m.music([('cb',43,t+.1,3.4,.36),('vc',50,t+.2,3.2,.34),('vc',59,t+.4,3.0,.3),('cb',48,t+3.7,3.4,.36),('vc',55,t+3.8,3.4,.34),('vc',60,t+3.9,3.4,.3)]+arp(q+.2,(62,64,67,71,69),.62,.36)+[('vc',50,q+.4,3.2,.3),('vc',55,q+3.5,2.8,.3),('guitar',43,q+3.7,None,.36),('guitar',59,q+4.3,None,.32),('guitar',67,q+4.9,None,.34)],-28)
    m.thud(q+2.2,.018,300,.05)
def L14(m):
    bl,_=m.beat('black');m.bed(F1+'yard.mp3',-45,0,bl,fo=.05);m.music(arp(.2,(55,59,62,67),.42,.32),-33,(2.4,3.2));a,b=m.beat('Des goes to say');m.add(F1+'pour.mp3',.2,1.4,a+1.6,-34,.06,.3);m.add(F+'gas3.mp3',.1,4.6,a+2.7,-35,.02,.3);m.bed(F+'gas3.mp3',-47,a+3.0,bl,cut=(1,4),fi=.4,fo=.05)
    a,b=m.beat('the three of them');K=ld(F2+'kettle.mp3');m.add(F2+'kettle.mp3',.4,min(9.6,len(K)/SR-.1),a+.6,-31,1.6,.05);k=int(bl*SR);m.X[k:]*=0;m.scratch(m.beat('she writes')[0]+.2,.9,.011,lo=2200,hi=7000)
    c,_=m.beat('croak');m.add(F2+'croak.mp3',0,.9,c,-24,.01,.2);t=c+1.2
    m.music([('guitar',62,t,None,.55),('guitar',64,t+.45,None,.55),('guitar',67,t+.9,None,.6),('guitar',43,t+.9,None,.5),('cb',31,t+.9,3.2,.42),('vc',43,t+1.,3.2,.34),('vlapz',58,t+2.1,None,.4),('guitar',59,t+2.6,None,.4),('guitar',67,t+3.2,None,.42)],-27)
if __name__=='__main__':
    for n in sys.argv[1:] or SC:m=Mix(n);globals()[n](m);m.save()
