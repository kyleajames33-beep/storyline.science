# python3 mix4.py [S1 ...]: listen-through sound for Episode 4: voices, places, a few effects, a little music
import sys,os
sys.path.insert(0,'/home/claude/w/ep4d')
import plan4
src=open('/home/claude/w/ep2d/mixe2.py').read();head=src[:src.index('S={}\ndef L2')]
head=head.replace('from scenes import SC,plan','').replace("sys.path.insert(0,'/home/claude/w/ep2d');","")
def plan(n):
    L,B,P,e=plan4.plan(n);return L,B,e
head=head.replace("s.add(D+f'aud/{f}.mp3',a,b,t,-19.5,.03,.05,hp=75,pan=PAN[w],B=s.V)","s.voice(w,f,a,b,t,tx)")
exec(head)
def even(y,ds=0):
    # bring the quieter half of a line up towards the louder half (at most 5 dB), and take the edge off sharp s sounds
    n=2400;m=y.mean(1);e=np.array([np.sqrt(np.mean(m[i:i+n]**2)) for i in range(0,max(1,len(m)-n),n//2)])+1e-6;d=20*np.log10(e);on=d>d.max()-30;P=[];a=None;q=0
    for i,v in enumerate(list(on)+[False]*6):
        if v:
            a=i if a is None else a;q=0
        elif a is not None:
            q+=1
            if q>=5:P.append((a,i-q+1));a=None
    if len(P)>1:
        L=[10*np.log10(np.mean(e[a:b][e[a:b]>e[a:b].max()*.2]**2)) for a,b in P];g=[min(7,.75*(max(L)-l)) for l in L];x=[];v=[]
        for (a,b),k in zip(P,g):x+=[a*n/2,(b+1)*n/2];v+=[k,k]
        y=y*10**(np.interp(np.arange(len(y)),x,v)/20)[:,None]
    h=sosfilt(butter(4,[5200,11500],'bp',fs=SR,output='sos'),y,axis=0);k=480;E=lambda z:np.sqrt(np.convolve((z**2).mean(1),np.ones(k)/k,'same'))+1e-9
    r=20*np.log10(E(h)/np.sqrt(np.mean(y[np.abs(y).max(1)>np.abs(y).max()*.1]**2)+1e-9));c=np.clip((r+4+ds)*.7,0,9);return y-h*(1-10**(-c/20))[:,None]
def voice(s,w,f,a,b,t,tx):
    y=ld(D+f'aud/{f}.mp3')[int(a*SR):int(b*SR)].copy();y=sosfilt(butter(2,75,'hp',fs=SR,output='sos'),y,axis=0);y=even(y,4 if w=='jay' or 'he thinks he' in tx.lower() else 0);i,o=int(.03*SR),int(.05*SR);y[:i]*=np.linspace(0,1,i)[:,None];y[-o:]*=np.linspace(1,0,o)[:,None]
    for q,(z0,db) in LIFT.items():
        if q in tx:n=len(y);y*=10**(np.interp(np.arange(n),[n-z0*SR-2400,n-z0*SR],[0,db])/20)[:,None]
    y*=10**((LEVEL.get(tx,-19.5)-lv(y))/20);pan=PAN[w];y*=np.array([1-max(0,pan),1+min(0,pan)]);k=max(0,int(t*SR));z=min(s.N,k+len(y));s.V[k:z]+=y[:z-k]
Mix.voice=voice
SC=plan4.SC;D='/home/claude/w/ep4d/'
F='/home/claude/w/ep2d/sfx/'
LEVEL={}
LIFT={"They've asked me to stop":(1.7,3.5)}  # last seconds of a line, dB up
PAN.update(jenner=.1,james=-.04,james30=.08,moala=.08,sarah=.06,tilly=-.06,woman=.05)
def pic(m,k,n=0):
    P=plan4.plan(m.n)[2];i=[j for j,p in enumerate(P) if p[1]==k][n];return P[i][0],(P[i+1][0] if i+1<len(P) else m.END)
def frogs(m,a,b,g=-41):
    r=np.random.default_rng(3);t=a+.3
    while t<b-.6:m.add(F2+'croak.mp3',0,.7,t,g-3*r.random(),.01,.2,pan=float(r.uniform(-.6,.6)));t+=1.6+2.6*r.random()
def put(m,y,t,g,pan=0):
    y=y*10**(g/20)/(np.sqrt(np.mean(y**2))+1e-9);k=max(0,int(t*SR));z=m.X[k:k+len(y)];z+=y[:len(z),None]*np.array([1-max(0,pan),1+min(0,pan)])
Q=D+'sfx/'
def cuckoo(m,t,k=0,g=-37,pan=.4):
    a,b=((6.55,7.5),(12.15,13.05),(3.1,4.0))[k];m.add(Q+'cuckoo.mp3',a,b,t,g,.06,.25,hp=380,lp=1700,pan=pan)
def moo(m,t,g=-28,pan=.35):m.add(Q+'moo.mp3',.35,2.2,t,g,.04,.3,pan=pan)
def yelp(m,t,g=-33,k=0,pan=.35):m.add(Q+('ow2.mp3' if k else 'ow.mp3'),0,.7,t,g,.005,.2,pan=pan)
def paper(m,t,g=-38,d=1.2,a=1.0):m.add(Q+'paper.mp3',a,a+d,t,g,.05,.3)
def pencil(m,t,g=-38,d=1.0,a=1.2):m.add(Q+'pencil.mp3',a,a+d,t,g,.08,.25)
low=lambda t,d,v=.3:[('cb',38,t,d,v),('vc',50,t+.3,d-.3,v-.02)]
def S1(m):
    c,_=pic(m,'eye');e,_=pic(m,'title');m.bed(Q+'cuckoo.mp3',-42,0,e,cut=(2.95,14.5),fi=.15,fo=.2);x,_=m.beat('He turns to the table');m.add(F1+'clank.mp3',0,.4,x+.8,-38,.01,.2);m.music(low(x+.3,3.4)+[('vc',51,m.beat("James eats")[0]+.2,2.4,.28)],-32,(c-.8,c-.1));m.add(F1+'dooropen.mp3',0,1.2,c+.3,-36,.02,.3);m.add(F1+'slam.mp3',0,.9,e-.7,-34,.01,.4,lp=2200);m.music(arp(e+.25,(43,55,62,67,71),.34,.42),-27)
def S2(m):
    m.bed(Q+'queue.mp3',-43,0,None,cut=(0,14));yelp(m,m.beat('Up the front')[0]+.1);yelp(m,m.beat('Another yelp')[0]+.1,-32,1,.3);m.add(F1+'slam.mp3',0,1.0,pic(m,'gap')[0]+.3,-36,.01,.4,lp=2000)
def S3(m):
    m.bed(F1+'yard.mp3',-48);m.add(F1+'slam.mp3',0,1.0,m.beat('The door shuts')[0]+.2,-34,.01,.4,lp=2200);m.knock(m.beat('Doctor Moala knocks')[0]+.3,3,-31,.1);m.add(F1+'dooropen.mp3',0,1.4,m.beat('Nothing. She')[0]+.3,-34,.02,.4)
def S4(m):
    m.bed(F1+'yard.mp3',-51);cuckoo(m,.1,1,-41);paper(m,m.beat('Jayden unfolds')[0]+.2,-36,2.0);pencil(m,m.beat('He writes')[0]+.2,-38,.9)
def S5(m):
    a,_=pic(m,'field');m.bed(F1+'yard.mp3',-51,0,a);m.bed(F1+'yard.mp3',-45,a,None,fi=.4);paper(m,m.beat('One line, and')[0]+.1,-39,.8);pencil(m,m.beat('One line, and')[0]+1.9,-37,.8,4);moo(m,a+.5,-33);l,_=pic(m,'lane');m.music([('vc',57,l+.2,4,.28),('cb',41,l+.4,4,.28)],-33);x,_=m.line('In seven weeks');m.music(low(x+1.2,4.4,.34),-31)
def S6(m):
    m.bed(F1+'yard.mp3',-48);m.add(F1+'dooropen.mp3',0,1.4,1.3,-35,.02,.4);a,b=pic(m,'stable');m.bed(F2+'wind.mp3',-49,a,b);m.music([('cb',38,a+.1,b-a,.3),('vc',50,a+.4,b-a,.28)],-31,(b-.5,b+.2));x,_=m.line('If this works');m.music([('vc',57,x+.4,4,.26),('cb',41,x+.6,4,.26)],-34)
def S7(m):
    m.bed(F1+'yard.mp3',-48);x,_=m.beat('He spits');m.add(F1+'dip.mp3',0,.5,x+2.9,-34,.01,.3);c,_=pic(m,'cow-line');pencil(m,c+.2,-36,1.7,2);m.music(arp(c+.1,(55,59,62,67,64,62),.5,.3),-33,(c+2.0,c+2.5));x,_=m.beat('Jenner wipes');m.add(F1+'wash.mp3',.2,1.4,x+.9,-34,.1,.4);x,_=m.beat('Two small cuts');m.add(F1+'clank.mp3',0,.3,x+1.7,-38,.01,.2);m.music(low(x,2.2,.3),-34);m.add(D+'aud/J5a.mp3',7.12,7.66,x+.75,-30,.01,.1)
def S8(m):
    a,_=pic(m,'body1');b,c=pic(m,'bench');m.bed(F1+'yard.mp3',-50,0,a);frogs(m,0,a,-46);m.bed(F1+'germs.mp3',-48,a,c,lp=2600);m.bed(F1+'yard.mp3',-50,c,None);x,_=m.beat('The quick ones');[m.add(F2+'bolt2.mp3',0,.22,x+.55+.62*j,-37-j,.005,.1,pan=(-.3,.25,-.1)[j]) for j in range(3)];m.add(F2+'bolt.mp3',0,.5,x+2.5,-32,.005,.2);m.music([('cb',36,a+.2,5,.28),('vc',48,a+.6,4.6,.26)]+arp(m.beat('ANTIBODIES')[0]-1.6,(48,55,60,64,67),.4,.32),-31);m.music(arp(b+1.2,(67,64,62,60),.7,.28),-34)
def S9(m):
    m.bed(F1+'yard.mp3',-46);m.add(F1+'dooropen.mp3',0,1.4,m.beat('They look at the copper')[0]+.1,-35,.02,.4);x,_=m.beat('On the other side');
    for j in range(3):m.add(F1+'clank.mp3',0,.15,x-3.4+.8*j,-44,.005,.1)
    pencil(m,m.beat('Mate writes')[0]+.1,-38,.9,6);x,_=m.beat('James climbs');m.music([('vc',55,x,4,.28),('cb',43,x+.2,4,.28)],-33);x,_=m.beat('More small');m.add(F1+'clank.mp3',0,.3,x+1.5,-38,.01,.2);m.music(low(x,2.0,.3),-33)
def S10(m):
    a,b=pic(m,'smallpox');s,q=pic(m,'step');l,_=pic(m,'lick');m.bed(F1+'yard.mp3',-48,0,a);m.add(F1+'slam.mp3',0,.9,m.beat('He shuts the door')[0]+.3,-37,.01,.4,lp=1500);m.bed(F1+'germs.mp3',-46,a,b,lp=1600);m.music([('cb',36,a+.1,5.8,.4),('cb',37,a+2.4,3.4,.34),('vc',48,a+1.2,4.6,.34),('vc',49,a+3.4,2.4,.3)],-29,(b-.6,b));m.bed(F1+'yard.mp3',-49,b,q);frogs(m,b,q,-45)
    for j,(u,v,w,g) in enumerate(((.2,.75,.1,-34),(2.45,3.0,.68,-36),(.22,.7,1.18,-37),(2.5,2.95,1.68,-35))):m.add(Q+'chalk.mp3',u,v,s+w,g,.01,.12)
    m.bed(F1+'yard.mp3',-45,q,None);f,_=pic(m,'feet');m.music(low(f,2.6,.36),-31,(l-.4,l));x,_=m.line('No.');m.music(arp(x+.6,(55,59,62,67,71,74),.36,.38),-30);m.thud(m.beat('He goes to sit')[0]+.9,.10,90,.18)
def S11(m):
    a,_=pic(m,'letter');b,_=pic(m,'london');m.bed(F1+'yard.mp3',-51,0,a);m.bed(F2+'wind.mp3',-50,a,b);m.bed(F2+'street.mp3',-45,b,None);m.add(F1+'dooropen.mp3',0,1.4,a+.1,-35,.02,.4);paper(m,m.beat('He turns it over')[0]+.1,-38,.8);m.add(F1+'dooropen.mp3',0,1.4,b+.2,-35,.02,.4);moo(m,m.beat('Des takes his hat')[0]+1.0,-27,.4)
def S12(m):
    m.bed(Q+'hold.mp3',-38,cut=(9,28));m.music([('vc',50,.4,4.6,.28),('cb',38,.6,4.4,.28),('vc',53,5.4,4.4,.26)],-32);h,_=pic(m,'hands');m.music(arp(h+.2,(57,62,64,69,67,64),.9,.32)+[('vc',50,h+.4,4.8,.26)],-31)
def S13(m):
    m.bed(F1+'yard.mp3',-46);cuckoo(m,.5,0,-41,-.5);x,_=m.beat('James looks at the little girl');m.music([('vc',55,x,4.4,.3),('cb',43,x+.2,4.2,.28),('vc',59,x+1.8,2.6,.26)],-31);c,_=pic(m,'cow-line2');pencil(m,c+.7,-37,1.3,3);m.music(arp(c+.1,(62,67,64,62),.7,.28),-34)
def S14(m):
    g,_=pic(m,'galahs');m.bed(E1+'hall.mp3',-54,0,g);paper(m,m.beat("She opens the esky")[0]+1.0,-38,.8);paper(m,m.beat('She turns it over')[0]+.1,-39,.7,2.4);m.add(Q+'chair.mp3',2.35,3.6,m.beat('She puts the needle')[0]+.9,-34,.02,.3);pencil(m,m.beat('He signs')[0]+.1,-37,1.1,7);h,_=pic(m,'hand-tilly');m.music(arp(h+.1,(55,59,62,67),.5,.3),-33,(g-.3,g-.05))
    m.bed(F1+'yard.mp3',-46,g,None,fi=.05);m.add(D+'aud/J5a.mp3',1.34,2.8,g+.35,-23,.01,.25,lp=2600);m.add(Q+'galahs.mp3',4.3,9.6,g+.9,-27,.15,1.4)
def S15(m):
    c,_=pic(m,'card1');m.bed(F1+'yard.mp3',-45,0,c,fo=.2);frogs(m,0,c,-46);x,_=m.beat('Mate thinks');m.music([('vc',57,x,3.4,.26),('cb',41,x,3.4,.26)],-34);n,_=pic(m,'notebook');pencil(m,n+1.6,-36,.7,5);m.music(low(n+.3,5,.3),-32);m.music([('guitar',62,c+.3,None,.5),('guitar',64,c+.75,None,.5),('guitar',67,c+1.2,None,.55),('guitar',43,c+1.2,None,.45),('cb',31,c+1.2,3.2,.4),('vc',43,c+1.3,3.2,.32),('guitar',59,c+2.9,None,.4),('guitar',67,c+3.5,None,.42)]+arp(c+5.2,(55,62,59,67,64,62,59,62,55),.85,.3),-28)
def S16(m):
    m.bed(F1+'yard.mp3',-44);frogs(m,0,None or m.END,-44);m.add(Q+'chew.mp3',4.8,10.5,.1,-32,.05,.6);moo(m,m.END-2.2,-27,.1)
if __name__=='__main__':
    for n in sys.argv[1:] or SC:m=Mix(n);globals()[n](m);m.save()
