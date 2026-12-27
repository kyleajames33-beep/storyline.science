"""Episode 1, scene 6 from 'Doctor, please!' to the bench"""
from ep1s6 import *
import ep1s6
from wallclock import clock
L6B=[('anna',*ln('anna1b',4,.2)),('semm',*ln('semm3b',3,2.0)),('nurse',*ln('nurse1b',2,5.85)),('semm',*ln('semm3b',4,14.5)),('semm',*ln('semm3b',5,25.6))]
END=32.9
L6S=[('anna',*ln('anna1b',4,.2)),('semm',*ln('semm3b',3,2.0)),('nurse',*ln('nurse1b',2,5.85)),('semm',*ln('semm3b',4,15.35)),('semm',*ln('semm3b',5,28.9))]
LN[:]=L6B
def comp(im,i):
    """one of the people in a drawing: i counts from the left"""
    al=(im[...,3]>40).astype(np.uint8);n,l,s,_=cv2.connectedComponentsWithStats(al);c=sorted([(s[k,0],k) for k in range(1,n) if s[k,4]>3000]);m=cv2.dilate((l==c[i][1]).astype(np.uint8),np.ones((7,7),np.uint8));o=im.copy();o[m==0]=0;return o
def lipshut(im,c,rx,top,h,f,room):
    """an open mouth drawn part closed: the opening squeezed up towards the top lip, the chin left where it is"""
    yy,xx=np.mgrid[0:im.shape[0],0:im.shape[1]].astype(np.float32);g=np.clip((1.5*rx-np.abs(xx-c))/(.5*rx),0,1);F=1-(1-f)*g*g*(3-2*g);d=yy-top;a=F*h;b=h+room
    s=np.where(d<=0,d,np.where(d<a,d/F,np.where(d<b,h+(d-a)*(b-h)/np.maximum(b-a,1),d)));return cv2.remap(im,xx,(top+s).astype(np.float32),cv2.INTER_LINEAR)
CGx=dict(fit=dict(lit=(.86,.90,.92)))
_r=rd('recoil');RC=comp(_r,0);_R=lambda f:grade(lipshut(RC,366,26,283,31,f,9),**CGx);RCo,RCh,RCs=_R(1.),_R(.55),_R(.12)
MWa,MWb=[pmul(grade(comp(_r,i),**CGx)[:, ::-1].copy()) for i in(1,2)];MLa,MLb=[grade(comp(_r,i),**CGx) for i in(1,2)]
_n=rd('nurseanna');NC=comp(_n,0);_N=lambda f:grade(lipshut(NC,672,20,252,19,f,8)[:, ::-1].copy(),**CGx);NCo,NCh,NCs=_N(1.),_N(.55),_N(.12);NA=grade(comp(_n,1),**CGx)
_b=rd('bench');BB=grade(comp(_b,0),**CGx);BF=grade(comp(_b,1),**CGx)
P3=lambda v:tuple(pmul(q) for q in v)
RCp=P3((RCs,RCh,RCo));NCp=P3((NCs,NCh,NCo))
def three(who,T,P):m=mo(who,T);return P[2] if m and m.endswith('open') else(P[1] if m else P[0])
RCS=Skin(RCs,[((330,560),(335,360)),((340,300),(335,120)),((240,400),(140,420)),((130,390),(130,300)),((130,250),(130,140)),((420,390),(520,390)),((540,370),(510,270)),((505,240),(485,120)),((330,620),(260,1000)),((400,640),(600,980)),((250,540),(190,860)),((480,560),(560,680))],sig=40,step=18)
NCS=Skin(NCs,[((1920-500,980),(1920-520,560)),((1920-520,520),(1920-520,320)),((1920-560,270),(1920-580,80)),((1920-430,360),(1920-330,410)),((1920-320,415),(1920-230,460)),((1920-590,360),(1920-680,450)),((1920-600,410),(1920-530,370))],sig=40,step=18)
BBS=Skin(BB,[((500,925),(500,1050)),((470,920),(480,700)),((560,920),(560,700)),((540,660),(530,340)),((530,290),(500,150)),((620,280),(680,230)),((672,210),(690,120)),((693,100),(745,55)),((450,360),(385,470)),((375,500),(340,570))],sig=36,step=16)
BFS=Skin(BF,[((1375,930),(1375,1050)),((1375,900),(1375,560)),((1375,530),(1375,330)),((1375,270),(1375,90)),((1290,340),(1240,440)),((1235,460),(1170,530)),((1465,340),(1515,440)),((1520,460),(1590,530))],sig=40,step=18)
# ---------------------------------------------------------------- the end of the corridor, seen flat on
EX,EY,EW,EH,ES=1500,560,1720,1280,2.4
_e=cv2.imread(CUT+'bg-corridor.png')[EY:EY+EH,EX:EX+EW].copy();_m=np.zeros(_e.shape[:2],np.uint8);cv2.circle(_m,(2360-EX,958-EY),104,255,-1);cv2.circle(_m,(2370-EX,968-EY),104,255,-1)
_e=np.where(cv2.GaussianBlur(cv2.dilate(_m,np.ones((9,9),np.uint8)),(0,0),2)[...,None]>90,np.median(_e[_m*0+cv2.dilate(_m,np.ones((31,31),np.uint8))-_m>0].reshape(-1,3),0).astype(np.uint8),_e)
_e=cv2.resize(_e,None,fx=ES,fy=ES,interpolation=cv2.INTER_CUBIC);_e=cv2.bilateralFilter(_e,9,22,5);EWALL=cv2.addWeighted(_e,1.8,cv2.GaussianBlur(_e,(0,0),4),-.8,0)
E_=lambda x,y:((x-EX)*ES,(y-EY)*ES)
CKX,CKY=E_(2360,958+28);CR_=96*ES
(DX0,DY0),(DX1,DY1)=E_(2466,1155),E_(2663,1494);DXM=(DX0+DX1)/2
_leafL=EWALL[int(DY0):int(DY1),int(DX0):int(DXM)].copy();_leafR=EWALL[int(DY0):int(DY1),int(DXM):int(DX1)].copy()
def inside():
    h,w=int(DY1)-int(DY0),int(DX1)-int(DX0);a=np.zeros((h,w,3),np.uint8);a[:]=(56,72,96);cv2.fillPoly(a,[np.array([(0,h),(w*.22,h*.80),(w*.80,h*.80),(w,h)],np.int32)],(58,82,108),cv2.LINE_AA)
    cv2.fillPoly(a,[np.array([(w*.30,h*.10),(w*.72,h*.10),(w*.72,h*.52),(w*.30,h*.52)],np.int32)],(150,196,216),cv2.LINE_AA)
    for x in(.44,.58):cv2.line(a,(int(w*x),int(h*.10)),(int(w*x),int(h*.52)),(40,50,66),9,cv2.LINE_AA)
    for y in(.24,.38):cv2.line(a,(int(w*.30),int(h*y)),(int(w*.72),int(h*y)),(40,50,66),9,cv2.LINE_AA)
    cv2.rectangle(a,(int(w*.30),int(h*.10)),(int(w*.72),int(h*.52)),(34,40,54),12,cv2.LINE_AA);return a
INS=inside()
def endwall(hm,door=0.,folk=None):
    """the wall at its own size. folk: what is drawn inside the doorway, behind the leaves"""
    a=EWALL.copy();clock(a,CKX,CKY,CR_,*hm)
    if door>0:
        x0,y0,x1,y1=int(DX0),int(DY0),int(DX1),int(DY1);a[y0:y1,x0:x1]=INS[:y1-y0,:x1-x0]
        if folk is not None:folk(a)
        w=DXM-DX0;an=door*math.radians(78);c,s=math.cos(an),math.sin(an)
        for im,hx,sg in((_leafL,DX0,1),(_leafR,DX1,-1)):
            h_,w_=im.shape[:2];fx=hx+sg*w*c;k=.085*s;H0=DY1-DY0;q=np.float32([(hx,DY0),(fx,DY0+H0*k*.6),(fx,DY1-H0*k),(hx,DY1)]);src=np.float32([(0,0),(w_,0),(w_,h_),(0,h_)] if sg>0 else [(w_,0),(0,0),(0,h_),(w_,h_)]);HM=cv2.getPerspectiveTransform(src,q);bx0,bx1=int(min(hx,fx))-4,int(max(hx,fx))+5;T0=np.float32([[1,0,-bx0],[0,1,-DY0],[0,0,1]]);n=(bx1-bx0,int(DY1-DY0))
            L_=cv2.warpPerspective(im,T0@HM,n,flags=cv2.INTER_AREA);m=cv2.warpPerspective(np.full((h_,w_),255,np.uint8),T0@HM,n)[...,None]/255.;R=a[int(DY0):int(DY0)+n[1],bx0:bx1];R[:]=(R*(1-m)+L_*(1-.30*s)*m).astype(np.uint8);cv2.line(a,(int(fx),int(DY0+H0*k*.6)),(int(fx),int(DY1-H0*k)),(20,22,28),6,cv2.LINE_AA)
    return a
_EC={}
def eview(c,hm,door=0.,folk=None,dark=.92,shake=0):
    """c=(x,y in wall pixels at the middle of the picture, zoom)"""
    k=(round(hm[0]*60+hm[1],2),round(door,3))
    if folk is None and k in _EC:a=_EC[k]
    else:
        a=endwall(hm,door,folk)
        if folk is None:_EC.clear();_EC[k]=a
    M=np.float64([[c[2],0,960-c[0]*c[2]],[0,c[2],540-c[1]*c[2]]]);d=cv2.warpAffine(a,M,(W,H),flags=cv2.INTER_AREA if c[2]<.7 else cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE);return (cv2.convertScaleAbs(d,alpha=dark) if dark!=1 else d),M
def wsh(d,q,dx,dy,k=.26):
    s=cv2.warpAffine(q[...,3],np.float32([[1,0,dx],[0,1,dy]]),(W,H));s=cv2.convertScaleAbs(cv2.GaussianBlur(s,(0,0),1.6),alpha=k);return over(cv2.multiply(d,cv2.merge([255-s]*3),scale=1/255.),q)
# the corridor clock keeps up with the story
def hallclock(h,m):a=cv2.imread(CUT+'bg-corridor.png');clock(a,2360,958,96,h,m);return a
H355,H400=hallclock(3,55),hallclock(4,0)
def hall(cam,dark,im=None):
    o=HALL.im;HALL.im=H355 if im is None else im;d=HALL.draw(cam,b=0,dark=dark);HALL.im=o;return d
# ---------------------------------------------------------------- 1  Anna
_g1=talk6(-.05,2.25,1470,400,960,520,4,ha=lambda T:3.2*ez(T,.1,.3))
def g1(t):
    o=HALL.im;HALL.im=H355;d=_g1(t);HALL.im=o;return d
# ---------------------------------------------------------------- 2  he's off
def recoil(d,T,M,land,wallk=True):
    """land: 0 in the air .. 1 down"""
    j=.7*math.sin(T*29)+.5*math.sin(T*43);sq=math.exp(-max(0,T-land)*7)*math.sin(max(0,T-land)*22)*(T>land);im=three('semm',T,RCp)
    t=rot((330,600),-2.6*sq+.6*n_(T,1.8));h=rot((340,300),1.6*n_(T,2.3)+tk('semm',T)*1.6+3*sq,t[0]@np.array([340,300.])+t[1]);P=lambda c:t[0]@np.array(c,float)+t[1]
    ul=rot((240,400),-3*sq+.5*j,P((240,400)));fl=rot((130,390),2.4*math.sin(T*3.1)+j-3*sq,ul[0]@np.array([130,390.])+ul[1]);ur=rot((420,390),3*sq-.5*j,P((420,390)));fr=rot((530,380),-2.4*math.sin(T*2.8+1)-j+3*sq,ur[0]@np.array([530,380.])+ur[1])
    return RCS.draw([t,h,ul,ul,fl,ur,fr,fr,ID_,ID_,rot((250,540),2.5*sq+1.2*n_(T,1.4)),rot((480,560),-2.5*sq+1.2*n_(T,1.6,1))],M,im)
def g2(t):
    """she reaches. he's across the corridor before he knows it"""
    T=t+1.75;p=ez(t,-.05,.30)*.55+ez(t,.24,.34)*.35+ez(t,.62,.40)*.10;k=ez(t,.1,2.4);cam=(.40-.05*k,.05,3.05+.05*k,1.02,960,430);d=hall(cam,.86);d=pair1(d,T,cam,look=-2.,dread=-1.6*ez(t,0,.25),bl=((2.6,),(3.1,)),away=['nursestare','annastare']);X=mx(.50,-.20,p);M,s,x,y=at(HALL,cam,X,4.55,1.32,960,330,1030);M=M.copy();b=bit(t,-.04,.13,.0,.15)+.55*bit(t,.28,.12,.0,.16);M[1,2]-=30*b;M[1,2]+=16*math.exp(-max(0,t-.58)*6)*math.sin(max(0,t-.58)*18)*(t>.58)
    q=recoil(d,T,M,2.33);return finish(motes(wsh(d,q,46,16,.18),T,.4,18,3),t)
def q_over(d,q,f,s,k=1.):
    m=np.zeros((H,W),np.uint8);cv2.ellipse(m,(int(f[0]+20*s),int(f[1]-4*s)),(int(300*s*k),int(34*s*k)),0,0,360,int(110*k),-1,cv2.LINE_AA);m=cv2.GaussianBlur(m,(0,0),2.2);d=cv2.multiply(d,cv2.merge([255-m]*3),scale=1/255.);return over(d,q)
def g3(t):
    T=t+3.55;k=ez(t,-.4,3);cam=(-.55,.30,3.1+.12*k,1.05,960,330);d=hall(cam,.84);s=1.72*(1+.05*k);q=recoil(d,T,sc_(s,320,330,900,600),2.11);return finish(motes(wsh(d,q,60,20,.16),T,.4,16,3),t)
# ---------------------------------------------------------------- 3  door two
def g4(t):
    T=t+5.65;k=ez(t,-.4,3.6);s=1.18*(1+.05*k);cam=(.55,.22,3.2+.15*k,1.04,1390,400);d=hall(cam,.86);im=three('nurse',T,NCp);e=bit(T,5.9,.16,.5,.2)+bit(T,6.95,.14,.9,.3);t_=rot((1420,980),.6*n_(T,1.6)+1.3*e);P=lambda c,b:b[0]@np.array(c,float)+b[1]
    h=rot((1360,280),1.*n_(T,1.2)+tk('nurse',T)*1.3-1.5*e,P((1360,280),t_));ua=rot((1490,360),-2.*e+.8*n_(T,1.9),P((1490,360),t_));fa=rot((1600,415),-3.5*e+1.2*n_(T,2.3),P((1600,415),ua));oa=rot((1330,370),1.4*e,P((1330,370),t_))
    q=NCS.draw([ID_,t_,h,ua,fa,oa,oa],sc_(s,1420,430,690,560),im);return finish(motes(wsh(d,q,60,18,.16),T,.4,18,3),t)
# ---------------------------------------------------------------- 4  the clock
def g5(t):
    k=ez(t,-.1,1.3);d,M=eview((CKX,CKY+20,1.10+.32*k),(3,55));return finish(d,t)
_tip=lambda m:(CKX+math.sin(m*math.pi/30)*CR_*.60,CKY-math.cos(m*math.pi/30)*CR_*.60)
def mins(T):return 55+.5*ez(T,10.55,.3)+1.1*ez(T,10.95,.5)+3.4*ez(T,11.55,.30)
_bn=rd('bench').copy();_bn[:, :1100]=0;_bn[914:959,1238:1514]=_bn[914:959,1236:1237];_bn[:914]=0;_bn[917:920,1214:1536]=(28,40,56,255);BNp=pmul(grade(_bn,**CGx))   # the bench with nobody on it
_mn=BF.copy();_mn[956:]=0;_w=_mn[914:956];_x=np.arange(1920);_w[:, (_x<1240)|(_x>1512)]=0;_w[(_w[...,2].astype(int)-_w[...,0]>26)&(_w[...,2]>84)]=0;MNp=pmul(_mn)   # and him with no bench
def g5b(t):
    """the bench skids in under the clock, and he's up on it"""
    x=mx(-1250,0,min(1,1-(1-cl((t+.04)/.42))**2.4));hit=t>.70;j=math.exp(-max(0,t-.70)*11)*math.sin(max(0,t-.70)*46)*hit;d,M=eview((CKX+10*t,DY1-60,1.02),(3,56),dark=.90);d=d if abs(j)<.01 else cv2.warpAffine(d,np.float32([[1,0,0],[0,1,5*j]]),(W,H),borderMode=cv2.BORDER_REPLICATE)
    s=1.30;f=M@np.array([CKX+x,DY1+225,1.]);S_=s*M[0,0];rk=(2.2*math.sin(t*38)*(1-cl(t/.5))+1.2*j);m=np.zeros((H,W),np.uint8);cv2.ellipse(m,(int(f[0]+10),int(f[1]-4)),(int(290*S_),int(26*S_)),0,0,360,110,-1,cv2.LINE_AA);d=cv2.multiply(d,cv2.merge([255-cv2.GaussianBlur(m,(0,0),2)]*3),scale=1/255.)
    b=person(BNp,1375,1050,f[0],f[1]+4*j,S_,rk);d=over(d,b)
    if t>.36:
        u=cl((t-.36)/.34);X=mx(-1000,0,u**.85);Y=mx(130,0,u)-250*4*u*(1-u)*.9;q=.05*j;l=person(MNp,1375,956,f[0]+X*M[0,0],f[1]+(956-1050)*S_+(Y+4*j)*M[0,0],S_,-9*(1-u)+(-1.2*j),1-abs(q) if hit else 1.03);d=wsh(d,l,30,10,.18)
    return finish(motes(d,t+9.4,.3,12,31),t)
def g6(t):
    """up on the bench. he pushes it to twelve himself"""
    T=t+9.7;k=ez(t,-.3,4.4);r=ez(T,9.95,.5);m=mins(T);dn=ez(T,12.35,.55);jolt=math.exp(-max(0,T-11.85)*6)*math.sin(max(0,T-11.85)*40)*(T>11.85)
    d,W_=eview((CKX-40+10*k,CKY+330-30*k,.84+.05*k),(3,m) if m<60 else (4,0),dark=.92);d=d if abs(jolt)<.01 else cv2.warpAffine(d,np.float32([[1,0,2.2*jolt],[0,1,3.*jolt]]),(W,H),borderMode=cv2.BORDER_REPLICATE)
    S_=1.34;foot=(CKX-215,CKY+1215);A=np.array([[S_,0,foot[0]-S_*510],[0,S_,foot[1]-S_*1050]]);tx,ty=_tip(m);tgt=np.array([tx-6,ty+34]);loc=(tgt-A[:,2])/S_;rest=np.array([700,150.])
    loc=loc*r*(1-dn)+rest*(1-r*(1-dn));lean,arm=0.,0.
    def pose(lean,arm):
        tt=rot((510,920),lean);P=lambda c,b:b[0]@np.array(c,float)+b[1];ua=rot((612,290),lean+arm*.45,P((612,290),tt));fa=rot((674,215),lean+arm,P((674,215),ua));return tt,ua,fa,P((742,62),fa)
    for _ in range(12):
        e=loc-pose(lean,arm)[3];J=np.stack([(pose(lean+.05,arm)[3]-pose(lean,arm)[3])/.05,(pose(lean,arm+.05)[3]-pose(lean,arm)[3])/.05],1);st=np.linalg.lstsq(np.vstack([J,np.eye(2)*[1.4,.35]]),np.r_[e,-lean*1.4,-arm*.35],rcond=None)[0];lean+=st[0];arm+=st[1]
    tt,ua,fa,_x=pose(lean,arm);P=lambda c,b:b[0]@np.array(c,float)+b[1];strain=.35*math.sin(T*33)*ez(T,10.6,.2)*(1-ez(T,11.8,.1));h=rot((530,300),lean+strain+1.*n_(T,1.4)-2.*r+4.*dn,P((530,300),tt));oa=rot((450,350),lean-5*r+2*strain+5*dn,P((450,350),tt))
    q=BBS.draw([ID_,ID_,ID_,tt,h,ua,fa,fa,oa,oa],W_[:,:2]@A@np.eye(3) if False else np.c_[W_[:,:2]@A[:,:2],W_[:,:2]@A[:,2]+W_[:,2]]);return finish(motes(wsh(d,q,44,20,.24),T,.35,16,31),t)
# ---------------------------------------------------------------- 5  it opens
MLp,MLq=pmul(MLa),pmul(MLb);NAp=pmul(NA)
def person(p,ax,ay,x,y,s,r=0,sy=1.):
    c,z=math.cos(math.radians(r)),math.sin(math.radians(r));A=np.array([[c*s,-z*s*sy],[z*s,c*s*sy]]);return cv2.warpAffine(p,np.c_[A,np.array([x,y])-A@np.array([ax,ay],float)],(W,H),flags=cv2.INTER_AREA if s<.7 else cv2.INTER_LINEAR)
def onbench(d,T,M,look=0.,sh=.20):
    """him on the bench between the doors, hands held out"""
    S_=1.02;A=np.array([[S_,0,CKX-S_*1375],[0,S_,DY1+185-S_*1050]]);tt=rot((1375,900),.45*n_(T,1.1));P=lambda c,b:b[0]@np.array(c,float)+b[1];br=rot((1375,560),.2*n_(T,1.4),P((1375,560-2.5*n_(T,1.6)),tt));h=rot((1375,300),1.*n_(T,.9)+1.5*ez(T,20.8,.8)-3.6*ez(T,24.15,.45)+look,P((1375,300),br));j=.7*math.sin(T*27)*(.5+.5*math.sin(T*1.3))
    al=rot((1290,340),1.2*n_(T,1.2)+.4*j,P((1290,340),br));fl=rot((1235,455),2.*n_(T,1.2)+j,P((1235,455),al));ar=rot((1465,340),-1.2*n_(T,1.2)-.4*j,P((1465,340),br));fr=rot((1518,455),-2.*n_(T,1.2)-j,P((1518,455),ar))
    q=BFS.draw([ID_,tt,br,h,al,fl,ar,fr],np.c_[M[:,:2]@A[:,:2],M[:,:2]@A[:,2]+M[:,2]]);f=M@np.array([CKX,DY1+185,1.]);m=np.zeros((H,W),np.uint8);cv2.ellipse(m,(int(f[0]+14),int(f[1]-6)),(int(270*M[0,0]),int(24*M[0,0])),0,0,360,105,-1,cv2.LINE_AA);d=cv2.multiply(d,cv2.merge([255-cv2.GaussianBlur(m,(0,0),2)]*3),scale=1/255.)
    return wsh(d,q,34,12,sh)
def g7(t):
    """the door flies open. they don't ask"""
    T=t+14.2;o=ez(t,.18,.20)+.05*bit(t,.36,.06,.02,.12);k=ez(t,-.3,3);cam=(DXM-190+20*k,DY0+330,.98+.05*k);d,M=eview(cam,(4,0),min(1.04,o),dark=.92);d=onbench(d,T,M,3.*ez(t,.35,.3));S=lambda x,y:M@np.array([x,y,1.])
    L_=[]
    for p,ax,t0,x1,sg,ph in((MLq,1540,.42,DXM-760,1.10,0),(MLp,950,.72,DXM-150,1.02,1.3)):
        u=ez(t,t0,1.15)
        if t<t0:continue
        x=mx(DX1+190,x1,ez(t,t0-.12,1.2));s=mx(.66,sg,u)*cam[2];st=math.sin((t-t0)*11+ph);hop=abs(st)*16*(1-.8*ez(t,t0+1.0,.4));y0=mx(DY1+30,DY1+430,u);sx,sy=S(x,y0);q=person(p,ax,1010,sx,sy-hop*s,s,1.6*st*(1-u*.6))
        if u<.35:
            x0,xx=S(DX0+6,0)[0],S(DX1-6,0)[0];a=ez(u,.16,.22);c=q.copy();c[:, :max(0,int(x0-600*a))]=0;c[:,int(xx+600*a):]=0;c[:max(0,int(S(0,DY0)[1]))]=0;q=c
        L_.append((u,q))
    for u,q in L_[::-1]:d=wsh(d,q,40*u+8,14*u+4,.22)
    return finish(motes(d,T,.35,16,33),t)
def g8(t):
    """on her feet, holding on to the nurse"""
    T=t+16.4;x=-1.05+.62*t;cam=(x+.55,.24,3.0,1.05,960,350);d=hall(cam,.86,H400);st=math.sin(T*6.4);s=1.42;q=person(NAp,1380,330,930+22*math.sin(T*3.2),470+13*abs(st),s,1.1*math.sin(T*3.2))
    b=person(MWb,1920-1500,330,mx(60,330,ez(t,0,1.6)),500+15*abs(math.sin(T*7.1+1)),1.38,1.4*math.sin(T*7.1));d=wsh(d,b,50,16,.16);return finish(motes(wsh(d,q,60,18,.16),T,.4,18,3),t)
def g9(t):
    """through, and shut"""
    T=t+18.;cam=(DXM-170,DY0+330,1.0);shut_=ez(t,1.72,.24);op=1-shut_
    def folk(a):
        # already inside the doorway: smaller and in the shade, seen between the leaves
        u=cl((t-.95)/.85);W2=person_big(a,u) 
    d,M=eview(cam,(4,0),max(op,0),folk if .95<=t<1.9 and op>0 else None,dark=.92) if op>0 else eview(cam,(4,0),0,None,dark=.92);d=onbench(d,T,M,3.-1.5*ez(t,1.8,.3));S=lambda x,y:M@np.array([x,y,1.]);u=t/.95
    if t<.95:
        x=mx(DXM-760,DXM-10,ez(u,-.35,1.35));s=mx(1.06,.70,ez(u,-.1,1.05));y=mx(DY1+420,DY1+20,ez(u,-.1,1.05));st=math.sin(T*6.6);sx,sy=S(x,y);q=person(NAp,1390,1010,sx,sy-11*abs(st)*s,s,1.*math.sin(T*3.3));a=ez(u,.62,.35)
        if a>0:c=q.copy();x0,x1=S(DX0+4,0)[0],S(DX1-4,0)[0];c[:,int(mx(W,x1,min(1,a*1.6))):]=0;c[:,:max(0,int(mx(0,x0,ez(u,.80,.2))))]=0;q=c;q=cv2.convertScaleAbs(q,alpha=1);q[...,:3]=cv2.convertScaleAbs(q[...,:3],alpha=1-.20*a)
        d=wsh(d,q,30*(1-a)+4,12*(1-a)+3,.22*(1-a))
    return finish(motes(d,T,.35,16,33),t)
def person_big(a,u):
    """the pair going away into the ward, painted into the wall picture"""
    s=mx(.70,.52,u);x=mx(DXM-10,DXM+50,u);y=mx(DY1+20,DY1-70,u);M=np.float64([[s,0,x-1390*s],[0,s,y-1010*s]]);x0,y0,x1,y1=int(DX0),int(DY0),int(DX1),int(DY1);M[:,2]-=[x0,y0];q=cv2.warpAffine(NAp,M,(x1-x0,y1-y0),flags=cv2.INTER_AREA);q[...,:3]=cv2.convertScaleAbs(q[...,:3],alpha=.80-.22*u);R=a[y0:y1,x0:x1];R[:]=over(R,q)
# ---------------------------------------------------------------- 6  left standing on the bench
def g10(t):
    """left standing. the clock says how long"""
    T=t+20.2;k=ez(t,.2,7.);w=ez(t,2.15,1.0);cam=(CKX+20,CKY+690-10*k,.62+.09*k)
    if w<1:d,M=eview(cam,(4,0),dark=.90)
    if w>0:
        e,M=eview(cam,(4,50),dark=.70);d=e if w>=1 else cv2.addWeighted(e,w,d,1-w,0)
    d=onbench(d,T,M);return finish(motes(d,T,.3,14,35),t)
def g11(t):
    T=t+24.9;k=ez(t,.0,5.5);d,M=eview((CKX+10,CKY+640,1.10+.10*k),(4,0),dark=mx(.78,.60,k));s=1.50+.12*k;q=hands_(np.zeros((H,W,3),np.uint8),T,sc_(s,975,400,960,520),1.,bl=(25.35,28.35),sh=.5);d=hands_(d,T,sc_(s,975,400,960,520),1.,bl=(25.35,28.35),sh=.5);return finish(motes(d,T,.25,12,35),t,ez(t,4.15,.5))
S6B=[(0,1.75,g1),(1.75,1.8,g2),(3.55,2.1,g3),(5.65,3.0,g4),(8.65,.75,g5),(9.4,1.15,g5b),(10.55,5.95,g6),(16.5,2.2,g7),(18.7,1.6,g8),(20.3,2.2,g9),(22.5,5.7,g10),(28.2,4.7,g11)]
def frame(T):
    for a,n,f in S6B:
        if T<a+n-1e-6:return f(T-a)
    return g11(4.65)
