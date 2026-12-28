# Jayden bending to the microscope, the microscope, and the hand with the phone: holes filled, rims off, one even outline
import sys;sys.argv=['x','lib']
from dehalo import *
import dehalo
def eq(g,c,t=8):return np.abs(g.astype(int)-np.array(hx(c))).sum(2)<t
def holes(g,M,c,most):      # little gaps wholly inside the piece
    n,l,st,_=cv2.connectedComponentsWithStats((M==0).astype(np.uint8),connectivity=4);e=set(l[0])|set(l[-1])|set(l[:,0])|set(l[:,-1])
    for i in range(1,n):
        if i not in e and st[i,4]<most*Z*Z:m=cv2.dilate((l==i).astype(np.uint8),np.ones((3,3),np.uint8))>0;g[m&~eq(g,INK)]=hx(c) if isinstance(c,str) else c(st[i],l==i);M[m]=1
def out(g,M,x0,y0,pal,w=3,cut=None):
    m=M>0;d=(cv2.dilate(M,cv2.getStructuringElement(2,(2*w*Z+1,)*2))>0)&~m
    if cut is not None:d&=~cut
    g[d]=hx(INK);M=M.copy();M[d]=1;p=Pic(g,55,250);p.U=(M>0)&~eq(g,INK);p.X=(M>0)&~p.U;q=p.trace(pal,th=28);dv=lambda Q:[[[round(x/Z+x0,1),round(y/Z+y0,1)] for x,y in c] for c in Q];return dict(sil=dv(q['sil']),cols=[[c,dv(v)] for c,v in q['cols']])
def pad(r,n=20):g,M,x0,y0=r;n*=Z;return cv2.copyMakeBorder(g,n,n,n,n,0,value=(255,255,255)),cv2.copyMakeBorder(M,n,n,n,n,0,value=0),x0-n/Z,y0-n/Z
def load(n):return json.load(open(f'/tmp/main/art0/{n}.json')) if os.path.exists(f'/tmp/main/art0/{n}.json') else json.load(open(f'art/{n}.json'))
def strip(g,M):
    for _ in range(2):b=rim(g,M)|hard(g,M);g[b]=255;M[b]=0
    M[:]=cv2.morphologyEx(M,cv2.MORPH_OPEN,np.ones((5,5),np.uint8));n,l,st,_=cv2.connectedComponentsWithStats(M);k=st[1:,4].max()
    for i in range(1,n):
        if st[i,4]<.02*k:M[l==i]=0
    g[M==0]=255
def P2(Q,x0,y0):return np.int32([[(x-x0)*Z,(y-y0)*Z] for x,y in Q])
D=load('jaybend');P=D['parts'];pals={k:[c for c,_ in P[k]['cols']] for k in P};W_=lambda Q:[(400+x/2,430+y/2) for x,y in Q]
CR,EY='#efe3c8','#fdf9f1'
g,M,x0,y0=pad(ras(P['body']));holes(g,M,CR,4000)
# the collar's open front
q=P2(W_([(376,700),(440,742),(412,790),(370,770)]),x0,y0);t=np.zeros(M.shape,np.uint8);cv2.fillPoly(t,[q],1);z=(t>0)&(M==0);g[z]=hx(CR);M[z]=1;strip(g,M);bt=np.zeros(M.shape,bool);bt[int((946-y0)*Z):]=True;P['body']=out(g,M,x0,y0,[c for c in pals['body']]+[CR],2,bt)
g,M,x0,y0=pad(ras(P['head']),40);holes(g,M,EY,600);strip(g,M)
F_=W_([(812,440),(822,500),(816,560),(800,606),(770,640),(724,668),(660,690),(640,560),(740,560),(770,500),(790,456)]);t=np.zeros(M.shape,np.uint8);cv2.fillPoly(t,[P2(spline(F_),x0,y0)],1);z=(t>0)&(M==0);SKc=[c for c in pals['head']]
sk=max(SKc,key=lambda c:eq(g,c).sum()*(200<sum(hx(c))));g[z]=hx('#c98352');M[z]=1
w=P2(W_([(738,470),(764,478),(772,500),(766,524),(744,536),(716,528),(708,508),(716,486)]),x0,y0);t[:]=0;cv2.fillPoly(t,[w],1);z=(t>0)&~eq(g,INK)&~eq(g,'#17110f');g[z]=hx(EY)
P['head']=out(g,M,x0,y0,SKc+['#c98352',EY],2)
# the microscope and the phone hand: traced again from the drawings at three times the size
def hi(f,Q,pal,k=3,ink=70,holes_=None,w=1,paint=(),flat=None,pre=()):
    g0=rd(f);Q=np.array(Q,float);x0,y0=np.floor(Q.min(0)).astype(int)-10;x1,y1=np.ceil(Q.max(0)).astype(int)+10;c=cv2.resize(g0[y0:y1,x0:x1],None,fx=k,fy=k,interpolation=cv2.INTER_CUBIC);c=cv2.bilateralFilter(c,9,40,7);H,W=c.shape[:2]
    for Q2,col,lo in pre:z=pm(c.shape,(np.array(Q2,float)-[x0,y0])*k)&(c.min(2)>=lo);c[z]=hx(col)
    wh=(c.min(2)>=236).astype(np.uint8);n,l,st,_=cv2.connectedComponentsWithStats(wh);e=set(l[0])|set(l[-1])|set(l[:,0])|set(l[:,-1]);paper=np.isin(l,[i for i in range(1,n) if i in e or st[i,4]>(holes_ or 1e9)*k*k])
    m=pm(c.shape,(Q-[x0,y0])*k)&~(cv2.dilate(paper.astype(np.uint8),cv2.getStructuringElement(2,(5,5)))>0);m=cv2.morphologyEx(m.astype(np.uint8),cv2.MORPH_OPEN,cv2.getStructuringElement(2,(5,5)));nn,ll,ss,_=cv2.connectedComponentsWithStats(m);m=np.isin(ll,[i for i in range(1,nn) if ss[i,4]>.02*ss[1:,4].max()]).astype(np.uint8)
    for Q2,col in paint:
        z=pm(c.shape,(spline(Q2)-[x0,y0])*k)&(m==0);c[z]=hx(col);m[z]=1
    C=np.array([hx(INK)]+[hx(q) for q in pal],np.uint8);LC=cv2.cvtColor(C[None],cv2.COLOR_BGR2LAB)[0].astype(np.float32);IL=cv2.cvtColor(c,cv2.COLOR_BGR2LAB).astype(np.float32);q=np.argmin(((IL[:,:,None]-LC[None,None])**2*np.array([.7,1.2,1.2],np.float32)).sum(3),2).astype(np.uint8);q[c.max(2)<ink]=0;q=cv2.medianBlur(q,7)
    # soft brown edge pixels right at the outside belong to the line
    dt=cv2.distanceTransform(m,2,5);q[(dt<4.2*k/3)&(m>0)&(c.max(2)<215)&(True if flat is None else (np.arange(H)[:,None]/k+y0<flat))]=0
    if w:
        m2=cv2.dilate(m,cv2.getStructuringElement(2,(2*w+1,)*2))
        if flat is not None:m2[int((flat-y0)*k):]=m[int((flat-y0)*k):]
        q[(dt==0)]=0;m=m2
    dv=lambda P_:[[[round(x/k+x0,1),round(y/k+y0,1)] for x,y in r] for r in P_];o=dict(sil=dv(poly(m,0,0,1,.5)),cols=[])
    for i in range(1,len(pal)+1):
        z=((q==i)&(m>0)).astype(np.uint8);z=cv2.dilate(z,np.ones((3,3),np.uint8))&((q>0)|(z>0)).astype(np.uint8);P_=poly(z,0,0,1,.5)
        if P_:o['cols'].append([pal[i-1],dv(P_)])
    return o
A1=lambda P:[(200+x/1.5,380+y/1.5) for x,y in P]
SC=A1([(1090,60),(1215,80),(1200,420),(1220,600),(1235,910),(870,948),(785,890),(792,826),(1000,820),(975,800),(830,790),(822,715),(965,690),(880,672),(812,580),(818,556),(872,528),(858,492),(910,462),(940,440),(962,440),(1050,215)])
P['scope']=hi('depth/scope.png',SC,['#c79a45','#a0762f','#e6c274','#7a5722','#55504f','#77716e','#a9a5a2','#d5d8d6','#a9cfd3'],holes_=600)
HD=A1([(480,40),(1010,70),(1022,330),(950,425),(908,462),(866,486),(872,524),(832,560),(812,592),(760,622),(700,604),(634,536),(612,470),(585,452),(530,446),(480,360)])
P['head']=hi('depth/scope.png',HD,['#c88353','#a9643f','#4a2d22','#7a4e38','#2c1a14','#fdf9f1'],paint=[(F_,'#c88353')],ink=46,pre=[(W_([(772,530),(796,486),(826,470),(850,480),(850,530),(800,560)]),'#c88353',150),(W_([(566,612),(672,612),(672,652),(566,652)]),'#c88353',0)])
BD=A1([(150,872),(150,700),(200,590),(390,455),(560,440),(640,520),(700,604),(762,620),(742,640),(740,800),(700,872)])
P['body']=hi('depth/scope.png',BD,['#75818b','#5b636b','#eee4cc','#cbb79b','#3d4358','#c88353','#a9643f'],paint=[(A1([(575,440),(640,430),(760,560),(740,620),(690,640),(640,640),(590,560)]),'#a9643f')],holes_=300,flat=940)
json.dump(D,open('art/jaybend.json','w'))
D2=load('phone');A2=lambda P:[(380+(x-1350)/1.5,y/1.5) for x,y in P];D2['parts']['phone']=hi('depth/jayphone.png',A2([(2024,360),(2246,364),(2262,590),(2242,710),(2116,992),(1978,996),(2003,850),(2030,838),(2128,690),(2034,668),(2024,520)]),['#c88353','#a9643f','#454b54','#2c3037','#6b727c','#f3efe4'],ink=52);json.dump(D2,open('art/phone.json','w'))
G=np.full((1060,2100,3),(180,200,185),np.uint8);D=json.load(open('art/jaybend.json'))['parts'];B=np.full((2000,2600,3),(180,200,185),np.uint8)
for k in('body','head','scope'):
    q,M,x0,y0=ras(D[k]);y,x=int(y0*Z),int(x0*Z);h,w=M.shape;s=B[y:y+h,x:x+w];m=M[:s.shape[0],:s.shape[1]]>0;s[m]=q[:s.shape[0],:s.shape[1]][m]
G[:,:1400]=B[860:1920,800:2200];q,M,_,_=ras(D2['parts']['phone']);q[M==0]=(180,200,185);s=1040/q.shape[0];q=cv2.resize(q,None,fx=s,fy=s,interpolation=cv2.INTER_AREA);G[:q.shape[0],1420:1420+q.shape[1]]=q[:,:680];cv2.imwrite('/tmp/main/dM/t.png',G)
