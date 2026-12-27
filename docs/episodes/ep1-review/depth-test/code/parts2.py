"""the drawn lower arms (rolled cuff + forearm + hand), lifted out of the drawings with their own ink"""
import sys
from puppet import *
from puppet import _dir,_ink
def lift(g,P,cuts=(),grow=5):
    """skin and cuff inside P, plus the ink round them"""
    m=pmask(P)>127;b,gr,r=[g[...,i].astype(int) for i in range(3)]
    skin=(r>150)&(b>92)&(r-b>50)&(gr>100);cuff=(b>68)&(b<175)&(r>98)&(r-gr>24)&(abs(r-b)<62)&(b>=gr-4)&(gr>60)
    c=((skin|cuff)&m).astype(np.uint8)*255;c=cv2.morphologyEx(c,cv2.MORPH_OPEN,np.ones((3,3),np.uint8));n,l,st,_=cv2.connectedComponentsWithStats(cv2.dilate(c,np.ones((9,9),np.uint8)));k=1+int(np.argmax(st[1:,4]));c[l!=k]=0
    c=cv2.morphologyEx(cv2.copyMakeBorder(c,40,40,40,40,cv2.BORDER_CONSTANT),cv2.MORPH_CLOSE,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(17,17)))[40:-40,40:-40]
    cn,_=cv2.findContours(c,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE);f=np.zeros_like(c);cv2.drawContours(f,cn,-1,255,-1);core=f.copy()
    f=cv2.dilate(f,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(2*grow+1,2*grow+1)));f=cv2.GaussianBlur(f,(0,0),1.1);o=g.copy()
    # the ring outside the colour is ink and nothing else
    ring=(core==0);a=o[...,:3].astype(float);lum=a.mean(2);t=np.clip((lum-46)/30.,0,1)*ring;o[...,:3]=(a*(1-t[...,None])+np.array(INK)*t[...,None]).astype(np.uint8)
    o[...,3]=cv2.min(o[...,3],f)
    for Q in cuts:o=cutp(o,Q,True)
    return o
LB=lift(OH.g,[(925,600),(1060,600),(1100,628),(1200,628),(1200,745),(1140,760),(1050,790),(1000,812),(925,812)])
LA=lift(OG.g,[(1100,668),(1235,655),(1235,760),(1195,960),(1140,985),(1108,980),(1085,935),(1130,840),(1125,752),(1106,720)])
# a lower arm is a mesh with two bones: forearm (elbow to wrist) and hand
class Low:
    def __init__(s,g,E,Wr,tip,sig=26):
        s.E,s.W,s.tip=[np.array(v,float) for v in(E,Wr,tip)];s.F=float(np.hypot(*(s.W-s.E)));s.sk=[None,None]
        for f in(0,1):
            q=g[:, ::-1].copy() if f else g;m=lambda p:(1919-p[0],p[1]) if f else tuple(p);s.sk[f]=(Skin(q,[(m(s.E),m(s.W)),(m(s.W),m(s.tip))],sig=sig,step=10),np.array(m(s.E),float),np.array(m(s.W),float),np.array(m(s.tip),float))
    def draw(s,E,af,ah,sc,flip,fs=1.):
        k,e,w,t=s.sk[int(flip)];L=s.F*fs;W1=np.array(E,float)+_dir(af)*L*sc;A=aff(e,w,np.array(E,float),W1,sc);a0=math.degrees(math.atan2(*(t-w)[::-1]));H1=rot(w,ah-a0,W1,sc);return k.draw([A,H1],np.array([[1,0,0],[0,1,0.]])),W1
_SM=grade(cv2.imread('/home/claude/w/ep1d/cut/showme.png',-1),**IN)
LP=lift(_SM,[(530,480),(700,480),(760,596),(800,592),(822,620),(832,655),(818,698),(780,712),(728,704),(716,676),(676,625),(530,625)])
LF=lift(_SM,[(730,545),(780,532),(838,530),(870,552),(1000,598),(1190,600),(1190,800),(1080,800),(1000,700),(890,632),(826,632),(796,584),(730,580)])
LOW=dict(palm=Low(LP,(806,662),(712,585),(610,568)),point=Low(LF,(1085,706),(905,585),(800,560)),rest=Low(LA,(1165,688),(1155,842),(1140,945)))
_S0,_S1=np.array([866.,500.]),np.array([1138.,500.]);UL=188.
_fp=lambda P:np.round(np.array(P,float)*16).astype(np.int32)
def curve(P,n=10):
    """smooth line through points"""
    P=np.array(P,float);Q=np.vstack([2*P[0]-P[1],P,2*P[-1]-P[-2]]);o=[]
    for i in range(1,len(Q)-2):
        a,b,c,d=Q[i-1:i+3]
        for u in np.linspace(0,1,n,endpoint=False):o.append(.5*((2*b)+(-a+c)*u+(2*a-5*b+4*c-d)*u*u+(-a+3*b-3*c+d)*u**3))
    return np.array(o+[P[-1]])
def sleeve(q,S,E,s,side,af,top,pit,fillin=None):
    """the coat sleeve, one shape from the slope of the shoulder to round the elbow. top: 2 points on the shoulder line, pit: the armpit (both move with the body)"""
    S,E=np.array(S,float),np.array(E,float);d=(E-S)/np.linalg.norm(E-S);n=np.array([d[1],-d[0]])*side;L=np.linalg.norm(E-S);p=lambda k,o,x=0.:S+d*(L*k+x*s)+n*o*s   # n points outwards
    fd=_dir(af);bend=abs(((af-math.degrees(math.atan2(d[1],d[0]))+180)%360)-180);b=min(1.,bend/90.);out=1. if (fd@n)<0 else -1.   # which side the elbow sticks out on
    wo,wi=51+7*b*(out>0),47+7*b*(out<0)
    O=curve([top[0],top[1],p(.10,48),p(.34,50.5),p(.62,wo-1),p(.86,wo+1),p(1.,wo-3,2)]);C=curve([p(1.,wo-3,2),p(1.,wo*.55,30+10*b),p(1.,0,38+10*b),p(1.,-wi*.55,30+10*b),p(1.,-wi+3,2)]);I=curve([p(1.,-wi+3,2),p(.80,-wi+1),p(.58,-43+4*b),pit])
    B=np.vstack([O,C,I]);m=np.zeros((H,W),np.uint8);full=np.vstack([B]+([fillin] if fillin is not None else []));cv2.fillPoly(m,[_fp(full)],255,cv2.LINE_AA,4);lay=np.zeros((H,W,3),np.uint8);x0,y0=np.maximum(B.min(0)-12,0).astype(int);x1,y1=B.max(0).astype(int)+14;R=(slice(y0,y1),slice(x0,x1));lay[R]=COAT
    # shade: always down the right hand side, as in the drawings, thin at the shoulder
    r=1 if n[0]>0 else -1;w=wo if r>0 else wi;sh=np.vstack([curve([p(.16,r*(w+6)),p(.42,r*w*.66),p(.70,r*w*.50),p(1.02,r*w*.34,10),p(1.,r*w*.2,60)]),[p(1.,r*90,60),p(.16,r*90)]]);cv2.fillPoly(lay,[_fp(sh)],COATD,cv2.LINE_AA,4)
    ln=lambda P,k,c=INK:cv2.polylines(lay,[_fp(P)],False,c,max(1,int(round(k*s))),cv2.LINE_AA,4)
    if b>.35:   # creases on the inside of the elbow
        z=-out;ln(curve([p(.80,z*(wi-4)),p(.77,z*22),p(.70,z*4)]),3.2);ln(curve([p(.90,z*(wi-6)),p(.90,z*20),p(.86,z*-2)]),3.2)
    else:ln(curve([p(.84,-18*r),p(.80,4*r),p(.80,24*r)]),3.);ln(curve([p(.84,-18*r),p(.87,2*r),p(.80,24*r)]),2.4);ln(curve([p(.70,-26*r),p(.61,-10*r)]),2.8)
    o=np.zeros((H,W),np.uint8);cv2.polylines(o,[_fp(B)],False,255,max(2,int(round(5.*s))),cv2.LINE_AA,4);
    if not m[R].size:return q
    a=o[R][...,None]/255.;l=lay[R]*(1-a)+np.array(INK)*a;mm=np.maximum(m[R],o[R]);v=q[R];v[:]=over4(v,np.dstack([(l*(mm[...,None]/255.)).astype(np.uint8),mm]));return q
def arm2(q,S,au,af,ah,hd,s,side,fs,top,pit,seam=None):
    E=np.array(S,float)+_dir(au)*UL*s;q=sleeve(q,S,E,s,side,af,top,pit,None if seam is None else np.vstack([np.array(seam)[:0:-1]-np.array([5.*s,0]),[np.array(seam[1])+np.array([-8.,-42.])*s]]))
    if seam is not None:cv2.polylines(q,[_fp(curve(seam))],False,(*INK,255),max(1,int(round(3.4*s))),cv2.LINE_AA,4)
    l,_=LOW[hd].draw(E,af,ah,s,(side>0)==(hd=='palm'),fs);return over4(q,l)
TORSO2=TORSO.copy();_ink(TORSO2,[(1093,560),(1100,600),(1109,640),(1104,668),(1101,696),(1105,730),(1113,765),(1122,795)],5)
TS2=Skin(TORSO2,[((960,1075),(960,860)),((955,800),(955,620)),((955,560),(955,440))],sig=70,step=26)
def semm2(d,T,M,p,keys=()):
    s=float(M[0,0]);im=OH.im([k for k in keys if k]);n=lambda f,q=0:math.sin(T*f+q)
    hip=rot((960,860),p['hip'],(960+p['sx'],860));tx=lambda q,b:b[0]@np.array(q,float)+b[1];ch=rot((955,620),p['lean'],tx((955,620),hip)+np.array([0,p['drop']*.5]));up=(ch[0],ch[1]+np.array([0,p['drop']*.5-2.2*n(1.7)]))
    q=np.zeros((H,W,4),np.uint8);S=lambda c:M[:,:2]@np.array(c,float)+M[:,2];sr=np.array([0,-p['shr']]);u=lambda c,k=1.:S(tx(c,up)+sr*k)
    q=arm2(q,u(_S0),*p['far'][:3],p['fh'],s,-1,p['far'][3],[u((893,411),0),u((847,441),.9)],u((868,600),0))
    N=np.array([S(tx(c,up)) for c in NECK]);cv2.fillPoly(q,[np.round(N*16).astype(np.int32)],(*SKIND,255),cv2.LINE_AA,4);q=over4(q,TS2.draw([ID_,ch,up],M))
    au=p['near'][0];rr=rot(_S1,(au-82)*.35);q=arm2(q,u(_S1),*p['near'][:3],p['nh'],s,1,p['near'][3],[u((1106,424),.0),u((1153,447),.9)],u((1100,592),.2),[u((1146,452),.9),u((1118,478),.8),u((1101,520),.5),u((1097,560),.3),u((1101,592),.2)])
    hb=rot((955,400),p['tilt'],tx((955,400),up)+np.array([p['hx'],p['hy']]));hi=headim(im,p['yaw'],p['pitch'],p['brow']);A=np.c_[hb[0],hb[1]];off=np.array([800.,60.]);A2=M[:,:2]@A[:,:2];q=over4(q,cv2.warpAffine(hi,np.c_[A2,A2@off+M[:,:2]@A[:,2]+M[:,2]],(W,H),flags=cv2.INTER_LINEAR if s>.6 else cv2.INTER_AREA));return over(d,q)
if __name__=='__main__':
    o=[];g=np.full((H,W,3),(150,165,170),np.uint8);R2=dict(REST);R2.update(near=(82.,93.,100.,1.),far=(98.,92.,86.,1.))
    for u in(dict(),dict(far=(112,192,158,1.),fh='palm',yaw=-.6,tilt=-3,brow=.6),dict(near=(68,-12,24,1.),nh='palm',yaw=1.,tilt=4),dict(far=(108,185,150,.95),near=(72,-4,30,.95),fh='palm',nh='palm',shr=14,brow=1.),dict(far=(100,96,92,1.),near=(78,100,100,1.),drop=16,lean=1.5,pitch=1.,tilt=-4,hy=8),dict(near=(52,-85,-80,1.),nh='palm')):
        p=dict(R2);p.update(u);o.append(semm2(g.copy(),1.,sc_(1.02,960,620,960,540),p)[250:1010,540:1380])
    cv2.imwrite('/tmp/z.jpg',np.vstack([np.hstack(o[:3]),np.hstack(o[3:])]))
