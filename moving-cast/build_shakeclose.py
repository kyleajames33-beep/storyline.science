# The handshake from close by (shakeclose.png of 2 January, Episode 4): James's right hand from the left, Jayden's from the right. The cream sleeve is gone (his sleeves are rolled to the shoulder): both forearms run on bare, 800 units past the edges of the picture. python3 build_shakeclose.py
import os;os.environ['MD']='/home/claude/w/masters/ep4/v12p/'
from regs import *
import jamesset as J
D=900;X=lambda P:[(x+D,y) for x,y in P];P={}
JM=[('#feb17a',J.SK[0][1]),('#d38350',J.SK[1][1])];JY=[('#d4824e','#d08352'),('#ad6136','#ac603e')]
def O():return Reg(cv2.copyMakeBorder(cv2.imread(D_+'shakeclose.png'),0,0,D,D,cv2.BORDER_CONSTANT,value=(255,255,255)),th=56,gaps=[])
LW=12
def edge(r):r.X|=(cv2.dilate(r.X.astype(np.uint8),el(1))>0);return r      # the soft rim of a line put in by hand is line too
# James: top and bottom edge of the forearm, from the left
T=spline([(-850,258),(-600,271),(-300,289),(-50,307),(120,327.5),(215,342.4),(262,349.6),(300,355)]);B=spline([(-850,636),(-600,624),(-300,611),(-50,603),(120,599),(215,596.8),(262,594.4),(300,592.6)]);M=[(-850,574),(-400,556),(0,549),(130,548),(218,551.5)]
at=lambda L,x:(x,float(np.interp(x,*zip(*L))));cut=lambda L,x:[q for q in L if q[0]<x]+[at(L,x)]
r=O();r.wipe(X([(-20,150),(212,150),(212,720),(-20,720)]));r.gone[:]=False
r.paint(X(cut(T,218)+cut(B,218)[::-1]),JM[0][0]).paint(X(M+cut(B,218)[::-1]),JM[1][0]).ink(X(cut(T,220)),LW,False).ink(X(cut(B,220)),LW,False)
edge(r);P['james']=r.piece(JM,[(400+D,450)],small=80,grow=17)
# Jayden: from the right edge on
T=spline([(1560,271),(1600,259.8),(1640,249.2),(1672,241),(1780,214),(1950,178),(2200,146),(2540,128)]);B=spline([(1560,586.5),(1600,585.5),(1640,582.6),(1672,579.5),(1780,570),(1950,561),(2250,555),(2540,556)]);M=[(1655,505),(1672,502),(1850,474),(2100,446),(2540,418)]
far=lambda L:[q for q in L if q[0]>=1654]
r=O();r.paint(X(far(T)+far(B)[::-1]),JY[0][0]).paint(X(M+far(B)[::-1]),JY[1][0]).ink(X([q for q in T if q[0]>=1652]),LW,False).ink(X([q for q in B if q[0]>=1652]),LW,False)
edge(r);P['jay']=r.piece(JY,[(1400+D,450)],small=80,grow=17)
# his four fingertips
r=O();P['tips']=r.piece(JY,[(570+D,610),(650+D,660),(720+D,700),(800+D,730)],small=80,grow=17)
def smooth(Q,s=2.2,st=2.):      # seen from this close, the steps of the picture's pixels show on a slanting line: every outline is drawn a little rounder
    o=[]
    for q in Q:
        q=np.array(q,float);c=np.vstack([q,q[:1]]);l=np.r_[0,np.cumsum(np.hypot(*np.diff(c,axis=0).T))]
        if l[-1]<60:o.append(q.tolist());continue
        n=int(l[-1]/st);u=np.linspace(0,l[-1],n,endpoint=False);r=np.stack([np.interp(u,l,c[:,k]) for k in(0,1)],1);f=np.fft.fft(r,axis=0);w=np.exp(-.5*(2*np.pi*np.fft.fftfreq(n)*s)**2);r=np.fft.ifft(f*w[:,None],axis=0).real
        a=cv2.approxPolyDP(r.astype(np.float32).reshape(-1,1,2),.22,True)[:,0];z=[]
        for i in range(len(a)):
            p,t=a[i],a[(i+1)%len(a)];m=max(1,int(np.hypot(*(t-p))/24));z+=[(p+(t-p)*k/m).round(1).tolist() for k in range(m)]
        o.append(z)
    return o
P={k:dict(sil=smooth(v['sil']),cols=[[c,smooth(q)] for c,q in v['cols']]) for k,v in P.items()}
if __name__=='__main__':save('shakeclose',{k:shift(v,-D) for k,v in P.items()},{})
