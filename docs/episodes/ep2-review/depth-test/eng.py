# depth stage: paintings become real planes (ground, two walls, far end), people stand in them at a distance, the lens can blur near or far
import cv2,numpy as np,math
W,H,FPS=1920,1080,24
S='/home/claude/w/masters/ep2/depth/'
cl=lambda v,a=0.,b=1.:max(a,min(b,v))
def ez(t,a,d):v=cl((t-a)/d);return v*v*(3-2*v)
mx=lambda a,b,k:a+(b-a)*k
def key(t,K):
    v=np.array(K[0][1],float)
    for q in K[1:]:v=v+(np.array(q[1],float)-v)*ez(t,q[0],q[2])
    return v
def noise(t,s=0):return math.sin(t*1.7+s)*.5+math.sin(t*2.9+s*2.1)*.3+math.sin(t*5.3+s*.7)*.2
def flick(t):return 1+.035*math.sin(t*11)+.03*math.sin(t*17.3+1)+.03*math.sin(t*5.1+2)
class Sp:
    """a cut-out, premultiplied, with smaller copies so it stays clean when far away"""
    def __init__(s,im,off=(0,0)):
        al=im[...,3:].astype(np.uint16);p=np.dstack([(im[...,:3]*al//255).astype(np.uint8),im[...,3]]);s.m=[p];s.h,s.w=p.shape[:2]
        while min(s.m[-1].shape[:2])>120 and len(s.m)<5:s.m.append(cv2.resize(s.m[-1],None,fx=.5,fy=.5,interpolation=cv2.INTER_AREA))
    def warp(s,M,sc):
        k=0
        while k<len(s.m)-1 and sc<.6/2**k:k+=1
        q=s.m[k];f=s.w/q.shape[1];g=s.h/q.shape[0];A=np.array(M,float).copy();A[:,0]*=f;A[:,1]*=g
        return cv2.warpAffine(q,A,(W,H),flags=cv2.INTER_LINEAR)
def blur4(q,b):
    if b<.6:return q
    if b<5:return cv2.GaussianBlur(q,(0,0),b)
    f=4 if b>10 else 2;r=cv2.resize(q,(W//f,H//f),interpolation=cv2.INTER_AREA);r=cv2.GaussianBlur(r,(0,0),b/f);return cv2.resize(r,(W,H),interpolation=cv2.INTER_LINEAR)
def over(d,q,o=1.):
    if o<1:q=cv2.convertScaleAbs(q,alpha=o)
    a=255-q[...,3];d=cv2.multiply(d,cv2.merge([a,a,a]),scale=1/255.);return cv2.add(d,q[...,:3])
def put(d,sp,ax,ay,x,y,sc,rot=0,fl=0,b=0,o=1.,sy=1.):
    """anchor (ax,ay) in the drawing lands on (x,y) in the picture"""
    c,s=math.cos(rot),math.sin(rot);kx=-sc if fl else sc;A=np.array([[c*kx,-s*sc*sy],[s*kx,c*sc*sy]]);t=np.array([x,y])-A@np.array([ax,ay]);return over(d,blur4(sp.warp(np.c_[A,t],sc),b),o)
def grade(im,amb=(.72,.52,.42),keyc=(.45,.78,1.12),side=1,k=.75,rim=1.,spread=.8,y0=None,rimc=(70,150,235)):
    """night on a cut-out: blue shadow, warm lamp from one side (side 1 = right), bright warm edge. colours are b,g,r"""
    h,w=im.shape[:2];al=im[...,3];xs=np.where(al.max(0)>0)[0];x0,x1=xs.min(),xs.max();u=(np.arange(w)-x0)/(x1-x0);u=u if side>0 else 1-u;K=np.clip((u-(1-spread))/spread,0,1)**1.25*k
    er=cv2.erode(al,np.ones((3,3),np.uint8),iterations=4);sh=np.roll(er,-int(9*side),1);R=np.clip(er.astype(int)-sh,0,255).astype(np.uint8);R=cv2.GaussianBlur(R,(0,0),2.2).astype(np.float32)/255*rim
    L=np.empty((h,w,3),np.float32)
    for i in range(3):L[...,i]=amb[i]+K[None,:]*keyc[i]
    o=im[...,:3].astype(np.float32)*L+R[...,None]*np.array(rimc,np.float32);return np.dstack([np.clip(o,0,255).astype(np.uint8),al])
class Street:
    """street3d.png as a box: road and pavement flat, two walls, sky far away. The lamp is lifted out so it can stand in space."""
    f=1300.;VP=(1002.,642.);h=1.0
    def __init__(s):
        a=cv2.imread(S+'street3d.png');s.lampbase=(1183,741)
        # the lamp as its own thing
        g=np.zeros(a.shape[:2],np.uint8)
        for P in([(1150,372),(1183,352),(1216,372),(1208,470),(1159,470)],[(1150,462),(1214,462),(1214,490),(1150,490)],[(1172,480),(1194,480),(1196,650),(1200,745),(1166,745),(1171,650)]):cv2.fillPoly(g,[np.array(P,np.int32)],255)
        s.lamp=Sp(np.dstack([a,cv2.GaussianBlur(g,(0,0),1.2)]));k=cv2.dilate(g,np.ones((15,15),np.uint8));k[735:]=0;b=cv2.inpaint(a,cv2.dilate(g,np.ones((9,9),np.uint8)),7,cv2.INPAINT_TELEA);src=np.roll(a,-84,1)
        ys,xs=np.where(k>0);s.a=cv2.seamlessClone(src,b,k,(int((xs.min()+xs.max())//2),int((ys.min()+ys.max())//2)),cv2.NORMAL_CLONE)
        vx,vy=s.VP;yy,xx=np.mgrid[0:H,0:W].astype(np.float32);L=lambda p:(xx-vx)*(p[1]-vy)-(yy-vy)*(p[0]-vx)
        # base of the walls, and where the roofs meet the sky
        s.bl=(0,850);s.br=(W,880);ground=(yy>vy)&(L(s.bl)<0)&(L(s.br)>0)
        sky=(yy<vy)&(L((560,0))>0)&(L((1330,0))<0);far=(np.abs(xx-vx)<62)&(yy<vy+22)&(yy>vy-190)
        G=ground&~far;K=(sky|far);LW=(xx<vx)&~G&~K;RW=(xx>=vx)&~G&~K
        s.mask=[cv2.GaussianBlur((cv2.dilate(m.astype(np.uint8),np.ones((5,5),np.uint8))*255),(0,0),1.3) for m in(G,LW,RW)]
        # tile sizes: camera 1 above the road. wall x from where its base line crosses
        s.xl=(s.bl[0]-vx)/(s.bl[1]-vy);s.xr=(s.br[0]-vx)/(s.br[1]-vy)
        s.sky=cv2.GaussianBlur(s.a,(0,0),1.)
    def P(s,X,Y,Z,cam):
        cx,cy,cz,zoom,px,py=cam;z=max(.05,Z-cz);return((X-cx)*s.f/z*zoom+px,(Y-cy)*s.f/z*zoom+py)
    # cam = x, y (down is +), z forward, zoom, where the vanishing point sits on screen
    def draw(s,cam,b=0,dark=1.):
        o=(0,0,0,1,*s.VP);k=cam[3]*(1+cam[2]*.012);M=np.array([[k,0,cam[4]-s.VP[0]*k-cam[0]*3],[0,k,cam[5]-s.VP[1]*k-cam[1]*3]],float);d=cv2.warpAffine(s.sky,M,(W,H),flags=cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)
        z0=cam[2]+.62;zf=60
        for i in(1,2,0):
            if i==0:q=[(s.xl*1.02,1,z0),(s.xr*1.02,1,z0),(s.xr*1.02,1,zf),(s.xl*1.02,1,zf)]
            else:x=(s.xl,s.xr)[i-1];q=[(x,1.,z0),(x,-9.,z0),(x,-9.,zf),(x,1.,zf)]
            A=np.float32([s.P(*p,o) for p in q]);B=np.float32([s.P(*p,cam) for p in q]);HM=cv2.getPerspectiveTransform(A,B);im=cv2.warpPerspective(s.a,HM,(W,H),flags=cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE);m=cv2.warpPerspective(s.mask[i],HM,(W,H),flags=cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)
            m3=cv2.merge([m,m,m]);d=cv2.add(cv2.multiply(d,255-m3,scale=1/255.),cv2.multiply(im,m3,scale=1/255.))
        if dark!=1:d=cv2.convertScaleAbs(d,alpha=dark)
        return blur3(d,b)
    def wall(s,d,sp,side,z1,z2,y0,y1,cam,b=0,light=0):
        x=(s.xl if side<0 else s.xr);q=sp.m[0];h,w=q.shape[:2];A=np.float32([(0,0),(w,0),(w,h),(0,h)]);B=np.float32([s.P(x,y1,z1,cam),s.P(x,y1,z2,cam),s.P(x,y0,z2,cam),s.P(x,y0,z1,cam)])
        d=over(d,blur4(cv2.warpPerspective(q,cv2.getPerspectiveTransform(A,B),(W,H),flags=cv2.INTER_AREA),b));c=B.mean(0)
        return glow(d,c[0],c[1],abs(B[0][1]-B[3][1])*1.1,light,(110,190,255)) if light else d
    lampZ=1300./(741-642)
    def lampPos(s,cam):
        X=(s.lampbase[0]-s.VP[0])/s.f*s.lampZ;k=s.lampZ/max(.05,s.lampZ-cam[2])*cam[3];return s.P(X,1.,s.lampZ,cam),k
    def drawLamp(s,d,cam,t,b=0):
        (x,y),k=s.lampPos(cam);d=put(d,s.lamp,*s.lampbase,x,y,k,b=b);return glow(d,x,y-322*k,190*k+b*2,.55*flick(t))
def blur3(d,b):
    if b<.6:return d
    if b<5:return cv2.GaussianBlur(d,(0,0),b)
    f=4 if b>10 else 2;r=cv2.GaussianBlur(cv2.resize(d,(W//f,H//f),interpolation=cv2.INTER_AREA),(0,0),b/f);return cv2.resize(r,(W,H),interpolation=cv2.INTER_LINEAR)
_g=None
def glow(d,x,y,r,a,col=(90,170,255)):
    global _g
    if _g is None:v=np.linspace(-1,1,256);q=np.clip(1-np.hypot(*np.meshgrid(v,v)),0,1)**2.2;_g=(q*255).astype(np.uint8)
    n=int(r*2)
    if n<4:return d
    x0,y0=int(x-r),int(y-r);a0,b0,a1,b1=max(0,x0),max(0,y0),min(W,x0+n),min(H,y0+n)
    if a1<=a0 or b1<=b0:return d
    g=cv2.resize(_g,(n,n))[b0-y0:b1-y0,a0-x0:a1-x0];c=cv2.merge([cv2.convertScaleAbs(g,alpha=a*v/255) for v in col]);R=d[b0:b1,a0:a1];d[b0:b1,a0:a1]=cv2.add(R,cv2.multiply(255-R,c,scale=1/255.));return d
def stream(d,x,y0,y1,w,t,k=1.):
    """a pump's stream: solid, wobbling, breaking up at the bottom, lit from the right"""
    if k<=.02 or y1<=y0:return np.zeros((H,W,4),np.uint8)
    n=26;Y=np.linspace(y0,y1,n);u=(Y-y0)/(y1-y0);wd=w*k*(1.05-.28*u)*(1+.10*np.sin(u*9-t*34)+.06*np.sin(u*23-t*51));cx=x+3*np.sin(u*5-t*17)*u;L=np.c_[cx-wd/2,Y];R=np.c_[cx+wd/2,Y][::-1];q=np.zeros((H,W,4),np.uint8);P=np.r_[L,R].astype(np.int32);cv2.fillPoly(q,[P],(150,112,84,232),cv2.LINE_AA)
    cv2.polylines(q,[np.c_[cx+wd*.22,Y].astype(np.int32)],False,(250,236,205,255),max(1,int(w*k*.22)),cv2.LINE_AA);cv2.polylines(q,[np.c_[cx-wd*.25,Y].astype(np.int32)],False,(205,170,135,245),max(1,int(w*k*.14)),cv2.LINE_AA);cv2.polylines(q,[P],True,(46,34,30,255),2,cv2.LINE_AA)
    a=q[...,3:].astype(np.uint16);q[...,:3]=(q[...,:3]*a//255).astype(np.uint8);return q
def splash(d,x,y,w,t,k=1.):
    for i in range(9):
        u=(t*2.6+i*.37)%1;a=-math.pi*(.12+.76*((i*.618)%1));v=w*(1.5+1.4*((i*.37)%1));px=x+math.cos(a)*v*u;py=y+math.sin(a)*v*u*1.1+w*2.6*u*u;r=max(1,int(w*.13*(1-u*.6)*k));cv2.circle(d,(int(px),int(py)),r,(245,222,190),-1,cv2.LINE_AA)
    cv2.ellipse(d,(int(x),int(y)),(int(w*(1.1+.15*math.sin(t*30))),int(w*.26)),0,0,360,(225,196,160),2,cv2.LINE_AA);return d
rng=np.random.default_rng(4);_f=cv2.GaussianBlur(cv2.resize(rng.random((9,32)).astype(np.float32),(1920*2,540),interpolation=cv2.INTER_CUBIC),(0,0),30);_f=np.clip((_f-.42)*2.4,0,1)
def fog(d,t,a,y=560,hh=460,sp=26,col=(150,120,96)):
    x=int(t*sp)%1900;q=cv2.resize(_f[:,x:x+1920],(W,hh));v=np.sin(np.linspace(0,np.pi,hh))[:,None];m=(q*v*a*255).astype(np.uint8);y0=int(y-hh/2);a0,a1=max(0,y0),min(H,y0+hh)
    if a1<=a0:return d
    m=m[a0-y0:a1-y0];c=cv2.merge([cv2.convertScaleAbs(m,alpha=v/255) for v in col]);d[a0:a1]=cv2.add(d[a0:a1],c);return d
_yy,_xx=np.mgrid[0:H,0:W];_v=np.clip(1.12-.62*(((_xx-W/2)/(W/2))**2*.55+((_yy-H/2)/(H/2))**2*.6),0,1);VIG=cv2.merge([(_v*255).astype(np.uint8)]*3)
def shadow(d,x,y,rx,ry,a,b=10):
    m=np.zeros((H//4,W//4),np.uint8);cv2.ellipse(m,(int(x/4),int(y/4)),(max(1,int(rx/4)),max(1,int(ry/4))),0,0,360,int(a*255),-1,cv2.LINE_AA);m=cv2.resize(cv2.GaussianBlur(m,(0,0),b/4),(W,H));return cv2.multiply(d,cv2.merge([255-m]*3),scale=1/255.)
def finish(d,t,fade=0):
    d=cv2.multiply(d,VIG,scale=1/255.)
    if fade>0:d=cv2.convertScaleAbs(d,alpha=1-cl(fade))
    return d
def drops(d,x,y,yend,t,per=1.1,r=7,b=0,col=(255,226,190)):
    """water dripping off a lip: swells, falls, small splash"""
    u=(t%per)/per
    if u<.45:k=u/.45;cv2.ellipse(d,(int(x),int(y+r*k)),(max(1,int(r*.7*k)),max(1,int(r*k))),0,0,360,col,-1,cv2.LINE_AA)
    else:
        q=(u-.45)*per;yy=y+r+.5*2600*q*q
        if yy<yend:cv2.ellipse(d,(int(x),int(yy)),(max(1,int(r*.55)),max(1,int(r*1.5))),0,0,360,col,-1,cv2.LINE_AA)
    return d
def lids(im,E,ink=(26,26,34)):
    """same drawing with the eyes shut. E = [(cx,cy,rx,ry)]"""
    o=im.copy()
    for x,y,rx,ry in E:
        sk=o[int(y+ry+5),int(x)][:3].tolist();cv2.ellipse(o,(x,y),(rx+2,ry+2),0,0,360,(*sk,255),-1,cv2.LINE_AA);cv2.ellipse(o,(x,int(y-ry*.1)),(rx,int(ry*.55)),0,12,168,(*ink,255),4,cv2.LINE_AA)
    return o
