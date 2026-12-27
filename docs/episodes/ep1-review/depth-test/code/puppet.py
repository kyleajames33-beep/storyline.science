"""Semmelweis as a puppet: head, body, arms and hands are separate, and every one of them can move on its own.
Arms are drawn fresh in code each frame, so he goes from one pose to the next without ever swapping drawings."""
from ep1s3 import *
from scale import fitcam
def pm(g):return pmul(g)
def pmask(P,b=0.):
    m=np.zeros((1080,1920),np.uint8);cv2.fillPoly(m,[np.round(np.array(P,float)*16).astype(np.int32)],255,cv2.LINE_AA,4);return cv2.GaussianBlur(m,(0,0),b) if b else m
def cutp(g,P,inv=False):
    m=pmask(P);m=255-m if inv else m;o=g.copy();o[...,3]=cv2.min(o[...,3],m);return o
INK=(16,12,30);COAT=(66,50,98);COATD=(50,37,76);CUFF=(101,98,145);CUFFD=(80,73,118);SKIN=(127,170,227);SKIND=(100,134,198)
# ---- the body with nobody's arms on it
_a,_b=OG.g.copy(),OH.g.copy();HEADP=[(800,60),(1130,60),(1130,325),(1062,350),(1036,353),(1013,362),(1001,380),(976,409),(958,425),(925,426),(904,415),(889,387),(866,387),(800,300)]
_t=_a.copy();_q=pmask([(1084,792),(1300,792),(1300,1080),(1084,1080)])>127;_t[_q]=_b[_q]
_t=cutp(_t,[(1154,447),(1122,468),(1103,508),(1096,565),(1101,612),(1108,640),(1107,665),(1112,700),(1121,745),(1131,791),(1400,791),(1400,447)],True)
_t=cutp(_t,[(600,0),(1200,0),(1200,330),(1062,350),(1036,353),(1013,362),(1001,380),(976,409),(958,425),(925,426),(904,412),(893,409),(868,418),(843,431),(843,560),(843,600),(600,600)],True)
_t[:, :700]=0;_t[:,1190:]=0;_t=cutp(_t,[(1126,380),(1230,380),(1230,470),(1126,470)],True);_n,_l,_st,_=cv2.connectedComponentsWithStats((_t[...,3]>40).astype(np.uint8));_t[(_l!=1+int(np.argmax(_st[1:,4])))]=0
TORSO=_t
def _ink(o,P,w=5.):
    m=np.zeros(o.shape[:2],np.uint8);cv2.polylines(m,[np.round(np.array(P,float)*16).astype(np.int32)],False,255,int(w),cv2.LINE_AA,4);a=m[...,None]/255.;o[...,:3]=(o[...,:3]*(1-a)+np.array(INK)*a).astype(np.uint8);o[...,3]=np.maximum(o[...,3],m)
_ink(TORSO,[(893,411),(868,420),(845,433),(843,470),(843,600)],5)
TS_=Skin(TORSO,[((960,1075),(960,860)),((955,800),(955,620)),((955,560),(955,440))],sig=70,step=26)
# ---- hands: cut once, used at any angle, on either side
def hand(g,P,piv,ang):o=cutp(g,P);ys,xs=np.where(o[...,3]>4);x0,x1,y0,y1=xs.min()-4,xs.max()+5,ys.min()-4,ys.max()+5;return dict(im=pm(o)[y0:y1,x0:x1].copy(),piv=(piv[0]-x0,piv[1]-y0),ang=ang)
HAND=dict(palm=hand(OH.g,[(660,640),(690,640),(722,652),(757,651),(778,668),(789,680),(803,694),(806,726),(782,768),(742,780),(690,780),(655,760)],(786,694),148.),
 rest=hand(OG.g,[(1134,846),(1129,858),(1113,879),(1105,900),(1098,918),(1091,930),(1098,938),(1112,933),(1121,914),(1124,902),(1128,925),(1126,946),(1117,962),(1121,976),(1133,976),(1150,962),(1166,948),(1180,928),(1187,903),(1185,878),(1180,862),(1181,846)],(1157,856),92.))
def limb(q,P,w0,w1,c,cd,sh=1,inkw=5.4,cap=False,s=1.,grow=0.):
    """a tapered tube along P with an even ink edge and one flat shade down side sh"""
    P=np.array(P,float);d=np.gradient(P,axis=0);d/=np.linalg.norm(d,axis=1)[:,None]+1e-9;n=np.c_[d[:,1],-d[:,0]];w=np.linspace(w0,w1,len(P))[:,None]/2;A,B=P+n*w,P-n*w;f=lambda Q:[np.round(Q*16).astype(np.int32)]
    poly=np.vstack([A,B[::-1]]);m=np.zeros((H,W),np.uint8);cv2.fillPoly(m,f(poly),255,cv2.LINE_AA,4);lay=np.zeros((H,W,3),np.uint8);x0,y0=np.maximum(poly.min(0)-20,0).astype(int);x1,y1=poly.max(0).astype(int)+22;R=(slice(y0,max(y0,y1)),slice(x0,max(x0,x1)));lay[R]=c
    k=.36;g=np.clip((np.linspace(0,1,len(P))-.06)/max(grow,1e-6),0,1)[:,None] if grow else 1.;g=1-(1-k)*g if grow else k;S1,S2=(A,P+n*w*g) if sh>0 else(B,P-n*w*g);cv2.fillPoly(lay,f(np.vstack([S1,S2[::-1]])),cd,cv2.LINE_AA,4);o=np.zeros((H,W),np.uint8);t=max(2,int(round(inkw*s)))
    cv2.polylines(o,f(A),False,255,t,cv2.LINE_AA,4);cv2.polylines(o,f(B),False,255,t,cv2.LINE_AA,4)
    if cap:cv2.polylines(o,f(np.vstack([B[-1:],A[-1:]])),False,255,t,cv2.LINE_AA,4)
    if not m[R].size:return q
    a=o[R][...,None]/255.;l=(lay[R]*(1-a)+np.array(INK)*a);m=np.maximum(m[R],o[R]);l=(l*(m[...,None]/255.)).astype(np.uint8);v=q[R];v[:]=over4(v,np.dstack([l,m]))
def over4(a,b):
    if not b.size or not a.size:return a
    k=cv2.merge([255-b[...,3]]*4);return cv2.add(cv2.multiply(a,k,scale=1/255.),b)
def stamp(q,h,p,ang,s,flip=False,k=1.):
    im=h['im'];px,py=h['piv'];a0=h['ang']
    if flip:im=im[:, ::-1];px=im.shape[1]-px;a0=180-a0
    r=math.radians(ang-a0);c,z=math.cos(r)*s*k,math.sin(r)*s*k;A=np.array([[c,-z],[z,c]]);M=np.c_[A,np.array(p,float)-A@np.array([px,py],float)];return over4(q,cv2.warpAffine(im,M,(W,H),flags=cv2.INTER_LINEAR))
def arc(q,E,a,b,R,w):
    """the outside of a bent elbow: ink only where neither half of the arm is"""
    a0,b0=math.atan2(a[1],a[0]),math.atan2(b[1],b[0]);ph=((b0-a0+math.pi)%(2*math.pi))-math.pi;c=a0+ph/2+math.pi;h=max(0.,math.pi/2-abs(ph)/2)+.10;P=np.array([[E[0]+R*math.cos(c+h*u),E[1]+R*math.sin(c+h*u)] for u in np.linspace(-1,1,15)]);cv2.polylines(q,[np.round(P*16).astype(np.int32)],False,(*INK,255),max(2,int(round(w))),cv2.LINE_AA,4);return q
_dir=lambda a:np.array([math.cos(math.radians(a)),math.sin(math.radians(a))])
def bez(a,c,b,n=15):u=np.linspace(0,1,n)[:,None];a,b,c=(np.array(v,float) for v in(a,b,c));return (1-u)**2*a+2*u*(1-u)*c+u*u*b
def arm(q,S,au,af,ah,hd,s,side,U=205.,F=152.,fs=1.):
    """S: shoulder on screen. au, af, ah: which way upper arm, forearm and hand point (degrees, 90 is straight down). side +1 his near arm, -1 the far one. fs: foreshortening of the forearm"""
    S=np.array(S,float);E=S+_dir(au)*U*s;W_=E+_dir(af)*F*s*fs;bend=((af-au+180)%360)-180;out=np.sign(bend) or 1
    h=HAND[hd];q=stamp(q,h,W_-_dir(af)*4*s,ah,s,flip=(side>0)==(hd=='palm'))
    # forearm
    fd=_dir(af);fn=np.array([fd[1],-fd[0]]);A=E+fd*30*s;limb(q,np.linspace(A,W_+fd*3*s,9),72*s,52*s,SKIN,SKIND,-side,5.2,s=s)
    for i in range(5):
        u=.42+.10*i;c=E+fd*F*s*fs*u-fn*side*(27-2.5*i)*s*.8;cv2.line(q,tuple(np.round((c)*16).astype(int)),tuple(np.round((c+fn*side*(15+3*math.sin(i*2.))*s+fd*4*s)*16).astype(int)),(64,82,128,255),max(1,int(2.4*s)),cv2.LINE_AA,4)
    # sleeve, with the elbow pushed outwards when it bends
    mid=(S+E)/2+np.array([_dir(au)[1],-_dir(au)[0]])*(-out)*min(26,abs(bend)*.22)*s*.6;P=bez(S+_dir(au)*4*s,mid,E+_dir(au)*4*s,17);r=int(50*s)
    ec=tuple(np.round(E*16).astype(int));cv2.circle(q,ec,int((r+2.6*s)*16),(*INK,255),-1,cv2.LINE_AA,4);cv2.circle(q,ec,int((r-2.6*s)*16),(*COATD,255),-1,cv2.LINE_AA,4)
    sc=tuple(np.round((S+_dir(au)*0*s)*16).astype(int));cv2.circle(q,sc,int(58.7*s*16),(*INK,255),-1,cv2.LINE_AA,4);cv2.circle(q,sc,int(53.3*s*16),(*COAT,255),-1,cv2.LINE_AA,4)
    limb(q,P,112*s,98*s,COAT,COATD,-side,5.4,s=s,grow=.42);cv2.circle(q,tuple(np.round((S-_dir(au)*3*s)*16).astype(int)),int(52.6*s*16),(*COAT,255),-1,cv2.LINE_AA,4);iw=np.array([-side*1.,0.]);cv2.circle(q,tuple(np.round((S+iw*17*s+np.array([0,1*s]))*16).astype(int)),int(53*s*16),(*COAT,255),-1,cv2.LINE_AA,4)
    cv2.circle(q,ec,int((r-4.5*s)*16),(*COAT,255),-1,cv2.LINE_AA,4)
    if abs(bend)>18:
        g=E-_dir(au)*22*s;nn=np.array([_dir(au)[1],-_dir(au)[0]])*(-out)
        for k in(0,1):a_=g-nn*(-40+4*k)*s-_dir(au)*(16*k)*s;b_=g-nn*(-8)*s-_dir(au)*(4+20*k)*s;cv2.line(q,tuple(np.round(a_*16).astype(int)),tuple(np.round(b_*16).astype(int)),(*INK,255),max(1,int(3.4*s)),cv2.LINE_AA,4)
    # the rolled cuff
    c0,c1=E+fd*2*s,E+fd*62*s;limb(q,np.linspace(c0,c1,5),112*s,106*s,CUFF,CUFFD,-side,5.4,cap=True,s=s);e0=c0+fn*54*s;e1=c0-fn*54*s
    cv2.polylines(q,[np.round(np.vstack([bez(e0,c0-fd*13*s,e1,9)])*16).astype(np.int32)],False,(*INK,255),max(2,int(5*s)),cv2.LINE_AA,4)
    l0=E+fd*30*s;cv2.polylines(q,[np.round(np.vstack([bez(l0+fn*46*s,l0-fd*6*s,l0-fn*6*s,7)])*16).astype(np.int32)],False,(66,56,96,255),max(1,int(3*s)),cv2.LINE_AA,4);return q
# ---- the head: turns by sliding the features round it, more in the middle of the face than at the edges
_hy,_hx=np.mgrid[60:440,800:1130].astype(np.float32)
_B=np.exp(-((_hx-925)/78)**2-((_hy-318)/112)**2);_EAR=np.exp(-((_hx-1036)/42)**2-((_hy-300)/58)**2);_HM=pmask(HEADP)[60:440,800:1130]
_FM=pmask([(872,150),(1010,140),(1020,240),(1012,362),(1001,380),(976,409),(958,425),(925,426),(904,415),(886,385),(866,300)],14)[60:440,800:1130]/255.
def headim(im,yaw=0.,pitch=0.,brow=0.):
    """yaw -1 (further left) .. 1 (towards us and right). pitch + is chin down"""
    c=im[60:440,800:1130].copy();a=c[...,3]
    dx=yaw*(24*_B*_FM-9*_EAR);dy=pitch*(15*_B*_FM-6*_EAR);bw=np.exp(-((_hx-930)/70)**2-((_hy-250)/20)**2)*_FM;dy=dy-brow*9*bw
    w=cv2.remap(c,(_hx-800-dx).astype(np.float32),(_hy-60-dy).astype(np.float32),cv2.INTER_LINEAR);m=_HM.astype(np.uint16)[...,None];return ((w*m)//255).astype(np.uint8)
NECK=[(918,372),(1016,345),(1024,392),(1004,432),(962,470),(930,440)]
_S0,_S1=np.array([868.,497.]),np.array([1118.,500.])   # shoulders: far, near
def semm(d,T,M,p,keys=(),shadow=.0):
    """p: a dict of where everything is (see REST)"""
    s=float(M[0,0]);im=OH.im([k for k in keys if k]);n=lambda f,q=0:math.sin(T*f+q)
    hip=rot((960,860),p['hip'],(960+p['sx'],860));tx=lambda q,b:b[0]@np.array(q,float)+b[1];ch=rot((955,620),p['lean'],tx((955,620),hip)+np.array([0,p['drop']*.5]));up=(ch[0],ch[1]+np.array([0,p['drop']*.5-2.2*n(1.7)]))
    q=np.zeros((H,W,4),np.uint8);S=lambda c:M[:,:2]@c+M[:,2]
    sf,sn=tx(_S0,up)+np.array([0,-p['shr']]),tx(_S1,up)+np.array([0,-p['shr']])
    q=arm(q,S(sf),*p['far'][:3],p['fh'],s,-1,U=188,F=146,fs=p['far'][3])
    N=np.array([S(tx(c,up)) for c in NECK]);cv2.fillPoly(q,[np.round(N*16).astype(np.int32)],(*SKIND,255),cv2.LINE_AA,4)
    q=over4(q,TS_.draw([ID_,ch,up],M))
    q=arm(q,S(sn),*p['near'][:3],p['nh'],s,1,fs=p['near'][3])
    hb=rot((955,400),p['tilt'],tx((955,400),up)+np.array([p['hx'],p['hy']]));hi=headim(im,p['yaw'],p['pitch'],p['brow']);A=np.c_[hb[0],hb[1]];A=np.array([[*A[0]],[*A[1]]]);off=np.array([800.,60.]);A2=M[:,:2]@A[:,:2];q=over4(q,cv2.warpAffine(hi,np.c_[A2,A2@off+M[:,:2]@A[:,2]+M[:,2]],(W,H),flags=cv2.INTER_LINEAR if s>.6 else cv2.INTER_AREA))
    return over(d,q)
REST=dict(hip=0.,sx=0.,lean=0.,drop=0.,shr=0.,far=(97.,92.,92.,1.),near=(82.,96.,95.,1.),fh='rest',nh='rest',tilt=0.,yaw=0.,pitch=0.,brow=0.,hx=0.,hy=0.)
# ---- everything he does is a target, and his body follows it like a body: it starts late, swings past, settles
class Spring:
    def __init__(s,K,T0,T1,w,z=.62,f=96):
        """K: list of (time, value). w: how quick, z: how much it swings past (1 = not at all)"""
        n=int((T1-T0)*f)+2;x=np.zeros(n);X=K[0][1];v=0.;j=0;s.T0,s.f=T0,f;g=K[0][1]
        for i in range(n):
            t=T0+i/f
            while j<len(K) and K[j][0]<=t:g=K[j][1];j+=1
            v+=(w*w*(g-X)-2*z*w*v)/f;X+=v/f;x[i]=X
        s.x=x
    def __call__(s,T):u=max(0.,min(len(s.x)-1.001,(T-s.T0)*s.f));i=int(u);return s.x[i]+(s.x[i+1]-s.x[i])*(u-i)
_W=dict(hip=(5.5,.8),sx=(5.5,.8),lean=(6.5,.7),drop=(8.,.6),shr=(10.,.6),tilt=(8.5,.62),yaw=(10.,.72),pitch=(9.,.62),brow=(15.,.7),hx=(8.,.7),hy=(8.,.6))
class Act:
    """keys: [(time, {what: value})]. arms are far0..far3 (upper, fore, hand, foreshortening) and near0.. ; the fore arm trails the upper arm and the hand trails both"""
    def __init__(s,keys,T0,T1,rest=None):
        REST=rest or globals()['REST'];cur={**{k:v for k,v in REST.items() if not isinstance(v,(tuple,str))},**{f'{a}{i}':REST[a][i] for a in('far','near') for i in range(4)}};tr={k:[(T0-1,v)] for k,v in cur.items()};s.h=dict(fh=[(T0-1,'rest')],nh=[(T0-1,'rest')])
        for t,d in keys:
            for k,v in d.items():
                if k in s.h:s.h[k].append((t,v))
                elif k in('far','near'):
                    for i,q in enumerate(v):tr[f'{k}{i}'].append((t+(0,.035,.075,.0)[i],q))
                else:tr[k].append((t,v))
        s.c={}
        for k,K in tr.items():w,z=_W.get(k,((10.5,.62),(10.,.54),(9.5,.46),(9.,.8))[int(k[-1])] if k[-1].isdigit() else (8.,.7));s.c[k]=Spring(K,T0,T1,w,z)
    def __call__(s,T):
        p={k:s.c[k](T) for k in _W};p['far']=tuple(s.c[f'far{i}'](T) for i in range(4));p['near']=tuple(s.c[f'near{i}'](T) for i in range(4))
        for k,K in s.h.items():p[k]=[v for t,v in K if t<=T][-1]
        return p
# ---- Des, with his sandwich arm free
SK2,SK2D=(106,156,231),(78,114,196);SH2,SH2D=(114,117,112),(86,84,78)
_d=OG.g.copy();_d[:, :1235]=0;_db=cutp(_d,[(1236,380),(1420,380),(1420,455),(1434,488),(1435,530),(1434,664),(1428,672),(1236,760)],True);_n,_l,_st,_=cv2.connectedComponentsWithStats((_db[...,3]>40).astype(np.uint8));_db[(_l!=1+int(np.argmax(_st[1:,4])))]=0
_ink(_db,[(1442,480),(1435,500),(1434,560),(1433,664)],5);DBODY=_db
DS_=Skin(DBODY,[((1530,1075),(1530,920)),((1525,870),(1530,500)),((1500,420),(1540,130)),((1350,190),(1730,300)),((1740,640),(1620,760))],sig=54,step=22)
HAND['sand']=hand(_d,[(1236,410),(1418,410),(1418,500),(1372,584),(1338,581),(1330,592),(1286,598),(1236,560)],(1309,590),-124.5)
_DSH=np.array([1450.,508.]);_DWR=np.array([1309.,590.])
def des2(d,T,M,q_,keys=(),bl=()):
    """q_: lean, tilt, yaw, pitch, wx, wy (hand moved from where he usually holds it), wr (its angle), open"""
    s=float(M[0,0]);n=lambda f,p=0:math.sin(T*f+p);im=OG.im([k for k in keys if k]).copy();im[:, :1236]=0
    m=DBODY[...,3];im=np.where((m>0)[...,None],im,0).astype(np.uint8);_y=(slice(480,670),slice(1428,1448));im[_y]=pm(DBODY)[_y]
    im=turn(im,(1500,330),(66,86),(1604,330),(30,44),q_['yaw'],q_['pitch'],(1390,225,1700,480))
    t=rot((1525,920),.45*n(1.5,.5)+q_['lean']);p=lambda c:t[0]@np.array(c,float)+t[1];h=rot((1525,450),.6*n(1.1,.7)+q_['tilt'],p((1525,450)));S=lambda c:M[:,:2]@np.array(c,float)+M[:,2]
    sh=S(p(_DSH));w=S(p(_DWR+np.array([q_['wx'],q_['wy']+2*n(1.5)])));E,w=ik(sh,w,172*s,122*s,-1);L=np.zeros((H,W,4),np.uint8);au=(E-sh)/np.linalg.norm(E-sh);fd=(w-E)/np.linalg.norm(w-E)
    e_=tuple(np.round(E*16).astype(int));cv2.circle(L,e_,int(37.6*s*16),(*INK,255),-1,cv2.LINE_AA,4);cv2.circle(L,e_,int(32.4*s*16),(*SK2D,255),-1,cv2.LINE_AA,4);limb(L,np.linspace(sh,E,9),78*s,70*s,SK2,SK2D,1,5.2,s=s)
    P=np.linspace(sh-au*4*s,sh+au*112*s,9);c_=tuple(np.round((sh)*16).astype(int));cv2.circle(L,c_,int(50.6*s*16),(*INK,255),-1,cv2.LINE_AA,4);limb(L,P,96*s,112*s,SH2,SH2D,1,5.2,cap=True,s=s,grow=.5);cv2.circle(L,c_,int(45.4*s*16),(*SH2,255),-1,cv2.LINE_AA,4);nn=np.array([au[1],-au[0]]);z=sh+au*93*s;cv2.line(L,tuple(np.round((z+nn*52*s)*16).astype(int)),tuple(np.round((z-nn*52*s)*16).astype(int)),(*INK,255),max(1,int(3.4*s)),cv2.LINE_AA,4)
    L=over4(L,DS_.draw([ID_,t,h,h,t],M,im));an=math.degrees(math.atan2(fd[1],fd[0]))
    L=stamp(L,HAND['sand'],w-fd*3*s,-124.5+q_['wr'],s);cv2.circle(L,e_,int(32.4*s*16),(*SK2,255),-1,cv2.LINE_AA,4);limb(L,np.linspace(E-fd*4*s,w+fd*4*s,9),74*s,47*s,SK2,SK2D,-1,5.2,s=s);cv2.circle(L,e_,int(31.*s*16),(*SK2,255),-1,cv2.LINE_AA,4);L=arc(L,E,-au,fd,35*s,5.2*s)
    return over(d,L)
# ---- the other two can turn their heads as well
def turn(im,c,r,e,re,yaw,pitch,box):
    """slide the features of a face round the head. c, r: middle and size of the face. e, re: the ear"""
    x0,y0,x1,y1=box;yy,xx=np.mgrid[y0:y1,x0:x1].astype(np.float32);B=np.exp(-((xx-c[0])/r[0])**2-((yy-c[1])/r[1])**2);E=np.exp(-((xx-e[0])/re[0])**2-((yy-e[1])/re[1])**2);wn=np.clip(np.minimum(np.minimum(xx-x0,x1-xx),np.minimum(yy-y0,y1-yy))/26.,0,1);dx=yaw*(1.*B-.35*E)*wn;dy=pitch*(1.*B-.3*E)*wn;o=im.copy();o[y0:y1,x0:x1]=cv2.remap(im[y0:y1,x0:x1],(xx-x0-dx).astype(np.float32),(yy-y0-dy).astype(np.float32),cv2.INTER_LINEAR);return o
if __name__=='__main__':
    o=[];g=np.full((H,W,3),(150,165,170),np.uint8)
    for u in(dict(),dict(far=(112,196,170,1.),fh='palm',yaw=-.6,tilt=-3,brow=.6),dict(near=(66,-22,-2,1.),nh='palm',yaw=1.,tilt=4),dict(far=(108,185,165,.9),near=(72,-8,10,.9),fh='palm',nh='palm',shr=14,brow=1.),dict(far=(100,96,98,1.),near=(80,100,100,1.),drop=16,lean=1.5,pitch=1.,tilt=-4,hy=8),dict(near=(50,-95,-100,1.),nh='palm')):
        p=dict(REST);p.update(u);o.append(cv2.resize(semm(g.copy(),1.,sc_(1.02,960,560,960,540),p),(960,540),interpolation=cv2.INTER_AREA)[:,180:780])
    cv2.imwrite('/tmp/z.jpg',np.vstack([np.hstack(o[:3]),np.hstack(o[3:])]))
