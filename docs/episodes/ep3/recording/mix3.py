# python3 mix3.py [S1 ...]: listen-through sound for Episode 3: voices, places, a few effects, a little music
import sys,os
sys.path.insert(0,'/home/claude/w/ep3d')
import plan3
src=open('/home/claude/w/ep2d/mixe2.py').read();head=src[:src.index('S={}\ndef L2')]
head=head.replace('from scenes import SC,plan','').replace("sys.path.insert(0,'/home/claude/w/ep2d');","")
def plan(n):
    L,B,P,e=plan3.plan(n);return L,B,e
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
    y=ld(D+f'aud/{f}.mp3')[int(a*SR):int(b*SR)].copy();y=sosfilt(butter(2,75,'hp',fs=SR,output='sos'),y,axis=0);y=even(y,4 if w=='jay' else 0);i,o=int(.03*SR),int(.05*SR);y[:i]*=np.linspace(0,1,i)[:,None];y[-o:]*=np.linspace(1,0,o)[:,None]
    y*=10**(({'That was never in!':-26,'I nursed them.':-18.5,'And you?':-18.5 if w=='jay' else -19.5}.get(tx,-19.5)-lv(y))/20);pan=PAN[w];y*=np.array([1-max(0,pan),1+min(0,pan)]);k=max(0,int(t*SR));z=min(s.N,k+len(y));s.V[k:z]+=y[:z-k]
Mix.voice=voice
SC=plan3.SC;D='/home/claude/w/ep3d/'
F='/home/claude/w/ep2d/sfx/'
PAN.update(mary=.0,moala=.08,bev=-.1,kev=.12,boy=-.1,maid=-.1,soper=.12,boss=.1,cleaner=-.1,porter=.12,craig=.12)
def pic(m,k,n):
    P=plan3.plan(m.n)[2];i=[j for j,p in enumerate(P) if p[1]==k][n if n else 0];return P[i][0],(P[i+1][0] if i+1<len(P) else m.END)
def frogs(m,a,b,g=-41):
    r=np.random.default_rng(3);t=a+.3
    while t<b-.6:m.add(F2+'croak.mp3',0,.7,t,g-3*r.random(),.01,.2,pan=float(r.uniform(-.6,.6)));t+=1.6+2.6*r.random()
def S1(m):
    a,b=pic(m,'verandah',0);m.add(F1+'dip.mp3',0,.9,.25,-30,.01,.3);c,_=pic(m,'girl-stairs',0);e,_=pic(m,'title',0)
    m.bed(F2+'street.mp3',-52,a,c,fi=.3);m.bed(F2+'fire.mp3',-44,c,e,fi=.4);m.bed(F2+'wind.mp3',-50,c,e,fi=.6)
    m.music(arp(a+.3,(55,62,67,71,74,71),.42,.32)+[('vc',50,a+5.4,3.6,.26),('cb',38,a+5.6,3.6,.3)],-31,(c-.6,c));m.music([('vc',57,c+.4,3.6,.24),('cb',41,c+.6,3.6,.24)],-34,(e-.8,e));m.music(arp(e,(43,55,62,67,71),.34,.42),-27)
def S2(m):
    a,_=pic(m,'shed-door',0);m.bed(F1+'yard.mp3',-47,0,a);m.bed(F+'murmur2.mp3',-47,*pic(m,'club-hall',0),fi=.5);m.bed(F1+'yard.mp3',-46,a,None)
    x,y=m.beat('Des puts a bucket');m.add(F1+'clank.mp3',0,.7,x+1.1,-33,.01,.3);x,y=m.beat('Des washes');m.add(F1+'tap.mp3',.2,3.2,x,-35,.1,.5);m.add(F1+'wash.mp3',.2,2.4,x+.2,-33,.1,.4)
    x,_=m.beat('A hot roast');m.music(arp(x,(55,59,62,67),.4,.3),-34,(x+2.0,x+2.8));m.music(arp(.2,(50,57,62,66,69),.4,.34),-32,(2.4,3.0));x,_=m.beat('Mary opens the copper');m.add(F1+'dooropen.mp3',0,1.4,x+.9,-33,.02,.4);x,_=m.beat('Mate presses');m.add(F1+'shipwake.mp3',0,1.7,x+.5,-34,.02,.5);m.music([('cb',38,x+.9,2.6,.32),('vc',50,x+1.1,2.2,.28)],-34)
def S3(m):
    m.bed(F1+'yard.mp3',-48);m.music(arp(.2,(50,57,62,60),.5,.3),-33,(2.3,3));x,_=m.beat('A car pulls');m.add(F1+'slam.mp3',0,1.0,x+.8,-34,.01,.4,lp=2200)
    _,a=m.line("I've got eleven");m.music([('cb',38,a+.05,3.4,.34),('vc',50,a+.3,3.0,.3)],-32,(a+2.6,a+3.4));x,_=m.beat('She breaks the seal');m.add(F1+'paper.mp3',0,.7,x+.2,-37,.02,.3);m.add(F1+'pour.mp3',.2,1.0,x+.9,-37,.05,.3)
def S4(m):m.bed(F1+'yard.mp3',-45);m.add(F1+'clank.mp3',0,.7,.5,-32,.01,.3);m.add(F1+'clank.mp3',0,.7,1.5,-34,.01,.3);m.music(arp(.2,(43,50,55,59),.45,.34),-32,(2.2,3))
def S5(m):
    m.bed(F1+'yard.mp3',-50);x,_=m.beat('Mate puts her notebook');m.thud(x+.5,.09,85,.18);m.add(F1+'paper.mp3',0,.7,m.beat('Every person')[0]+.2,-37,.02,.3)
    x,_=m.beat('Jayden rubs');m.add(F1+'wipe.mp3',0,.9,x+.2,-36,.02,.3);m.add(F1+'chalk.mp3',0,1.4,x+1.1,-33,.02,.2);x,_=m.beat('He rubs out ROAST');m.add(F1+'wipe.mp3',0,.9,x+.3,-36,.02,.3);x,_=m.beat('He chalks it up');m.add(F1+'chalk.mp3',0,1.6,x+.2,-33,.02,.2);m.add(F1+'chalk.mp3',0,1.0,x+2.0,-33,.02,.2)
    x,_=m.beat('Doctor Moala turns');m.music([('cb',38,x-.4,4.6,.34),('vc',50,x+.2,3.8,.3)],-32)
def S6(m):
    m.bed(F1+'yard.mp3',-52);x,_=m.line('One.');m.music([('cb',38,x-1.0,4.2,.36),('vc',50,x-.2,3.6,.32),('vc',51,x+2.0,1.6,.3)],-31,(x+3.0,x+3.6));x,_=m.beat('Peaches. One spoon');m.thud(x+.1,.06,120,.12);m.music([('cb',38,x+.6,5,.32),('vc',49,x+.8,4.6,.3)],-32)
def S7(m):
    a,b=pic(m,'gallbladder',0);m.bed(F1+'yard.mp3',-45,0,a);frogs(m,0,a);m.bed(F1+'germs.mp3',-49,a,b,fi=.3,lp=2600);m.bed(F1+'yard.mp3',-45,b,None);frogs(m,b,m.END,-43);m.music([('cb',36,a+.1,5.0,.34),('vc',48,a+.6,4.6,.3),('vc',51,a+5.6,4.4,.3),('cb',39,a+5.6,4.4,.3),('cb',36,a+10.4,4.4,.34),('vc',48,a+10.6,4.2,.3)],-31,(b-.8,b))
def S8(m):
    m.bed(F1+'yard.mp3',-45);frogs(m,0,m.END,-44);m.music(arp(.3,(55,62,59,67,64,62,59,55),.55,.32),-32,(4.8,5.6));a,b=pic(m,'phone',0);m.music([('cb',38,a+.6,4.4,.36),('vc',50,a+1.6,4.0,.32),('vc',51,a+5.0,3.0,.3)],-31,(b-.6,b))
def S9(m):
    m.bed(F1+'yard.mp3',-44);x,_=m.beat('A long time');frogs(m,0,x+3.4,-42);m.music(arp(.3,(50,57,60,57,53),.62,.3),-34,(3.2,4));m.music([('vc',50,x+.2,3.6,.26),('cb',38,x+.4,3.4,.26)],-34,(x+3.2,x+3.9))
def S10(m):
    m.bed(F1+'yard.mp3',-53);x,_=m.beat('Doctor Moala looks at the fork');m.add(F1+'creak.mp3',0,1.0,x+.9,-36,.02,.3);x,_=m.beat('She puts the fork down');m.add(F1+'clank.mp3',0,.5,x+.3,-36,.01,.2);x,_=m.beat('Mary reaches');m.add(F1+'clank.mp3',0,.7,x+2.4,-30,.01,.3);m.add(F1+'clank.mp3',0,.5,x+3.6,-34,.01,.3);m.add(F1+'clank.mp3',0,.5,x+4.6,-34,.01,.3)
    x,_=m.beat('Water. He');m.add(F1+'tap.mp3',.2,3.4,x+.1,-34,.1,.8);m.add(F1+'wash.mp3',.2,2.6,x+.7,-33,.1,.4);m.music(arp(x+.2,(55,59,62,67,64,62),.6,.3),-33,(x+4.6,x+5.6))
    x,_=m.beat('She starts counting');_,q=m.line('I nursed them');m.music([('vc',57,x+.3,3.0,.28),('cb',41,x+.5,2.8,.28)],-34,(x+3.0,x+3.8));m.music([('vc',55,q+.3,2.6,.28),('cb',38,q+.3,2.6,.28)],-34,(q+1.6,q+2.1));x,_=m.beat('The tap drips')
    for j in range(3):m.drip(x+.3+1.7*j,.012,560)
    x,_=m.line("I've never been sick");m.music([('cb',36,x+.4,3.6,.32),('vc',48,x+.6,3.4,.3)],-32)
def S11(m):
    a,_=pic(m,'maid',0);b,_=pic(m,'door-shut',0);m.bed(F1+'yard.mp3',-48,0,a);m.bed(F2+'wind.mp3',-49,0,b,fi=.8,fo=.05);m.bed(F2+'fire.mp3',-47,a,b,fi=.4,fo=.05);m.bed(F1+'yard.mp3',-47,b,None,fi=.4)
    x,_=m.beat('Doctor Moala puts her bag');m.music([('vc',57,x-.2,3.4,.32),('cb',41,x,3.2,.3)],-31);x,_=m.beat('A knock');m.knock(x+.1,3,-30,.2);m.add(F1+'dooropen.mp3',0,1.4,x+1.2,-34,.02,.4);x,_=m.beat('Mary reaches behind');m.add(F1+'clank.mp3',0,.5,x+1.4,-34,.01,.3);m.music([('cb',38,x+.2,3.2,.36),('vc',49,x+.5,2.8,.34)],-31,(x+2.3,x+2.6));m.add(F1+'slam.mp3',0,1.2,b+.15,-28,.01,.5)
def S12(m):
    c,_=pic(m,'cottage',0);l,_=pic(m,'laundry',0);s,_=pic(m,'sloane',0);q,_=pic(m,'beds',0);z,_=pic(m,'cottage-late',0)
    m.bed(F2+'street.mp3',-45,0,c);m.add(F+'cart2.mp3',5,11,.2,-34,.4,1.0);m.bed(F2+'river.mp3',-46,c,l);m.bed(F2+'brew.mp3',-44,l,s);m.bed(E1+'hall.mp3',-45,s,q);m.bed(F2+'wind.mp3',-50,q,z);m.bed(F2+'river.mp3',-45,z,None)
    m.music([('vc',50,c+.3,4.4,.28),('cb',38,c+.3,4.4,.28),('vc',53,c+4.9,4.4,.28),('cb',41,c+4.9,4.4,.28),('vc',52,c+9.4,3.4,.28)],-32,(l-1,l));x,_=m.beat('They laugh');m.music([('cb',38,x+.6,3.4,.36),('vc',49,x+1.0,3.2,.32)],-31,(q-.3,q+.4))
    m.music([('vc',57,q+.6,4,.28),('cb',41,q+.6,4,.28),('vc',55,z+.4,4.2,.28),('cb',43,z+.4,4.2,.28),('vc',53,z+4.8,4.2,.28),('cb',38,z+4.8,4.2,.28),('vc',52,z+9.2,5,.28),('cb',36,z+9.2,5,.28)],-31)
def S13(m):
    m.bed(F2+'wind.mp3',-52);m.music(arp(.4,(57,62,64,69,67,64,62,57,60,64,62),1.15,.34,'guitar')+[('vc',50,5.4,5.0,.28),('cb',38,5.6,4.8,.28),('vc',49,10.4,3.6,.3)],-30)
def S14(m):
    c,_=pic(m,'card',0);m.bed(F1+'yard.mp3',-45,0,c,fo=.2);x,_=m.beat('Mate looks at the empty');m.music([('vc',57,x,3.4,.26),('cb',41,x,3.4,.26)],-34,(x+3,x+4));x,_=m.beat('The three of them stand');m.add(F+'gas3.mp3',.1,1.2,x-.3,-35,.02,.3);m.bed(F+'gas3.mp3',-46,x+.6,c,cut=(1,4),fi=.4);m.music(arp(x+.4,(55,59,62,67,64,62,59),.75,.32),-32,(x+6.2,x+7.2))
    m.music([('guitar',62,c+.3,None,.5),('guitar',64,c+.75,None,.5),('guitar',67,c+1.2,None,.55),('guitar',43,c+1.2,None,.45),('cb',31,c+1.2,3.2,.4),('vc',43,c+1.3,3.2,.32),('guitar',59,c+2.9,None,.4),('guitar',67,c+3.5,None,.42)],-27)
if __name__=='__main__':
    for n in sys.argv[1:] or SC:m=Mix(n);globals()[n](m);m.save()
