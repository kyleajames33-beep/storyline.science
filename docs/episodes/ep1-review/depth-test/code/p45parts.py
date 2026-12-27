"""parts for scenes 4 and 5: Des pointing (from behind), his reaching arm, Jayden's pinching hand, hands in a basin, and the true-size cameras"""
import sys
from jaypup import *
from jaypup import _c as _cj,_mm
from puppet import _dir,_ink
import parts2,jaypup,ep1s3 as _e3
def _purge(keep=('OG','OH','OFC')):
    """scenes 1 to 3 load all their drawings; these scenes don't need them, and the machine is small"""
    import ep1,gc;K=[getattr(_e3,k) for k in keep];kid={id(v) for v in K};big=lambda v:isinstance(v,(Skin,Cast,Room)) or (isinstance(v,np.ndarray) and v.nbytes>8000000);import eng,hall;kid|={id(v) for m in(eng,hall) for v in vars(m).values() if isinstance(v,np.ndarray)};bad={id(v) for m in(ep1,_e3) for v in vars(m).values() if big(v)}-kid
    for m in list(sys.modules.values()):
        if not getattr(m,'__file__',None) or '/w/' not in str(m.__file__):continue
        for n,v in list(vars(m).items()):
            if id(v) in bad:setattr(m,n,None)
    gc.collect();import ctypes;ctypes.CDLL('libc.so.6').malloc_trim(0)
_purge()
def layer(fn,*a):
    """the same puppet, but handed back as a see-through layer instead of drawn on a picture"""
    m=sys.modules[fn.__module__];o=m.over;m.over=lambda d,q:q
    try:return fn(None,*a)
    finally:m.over=o
def tint(q,r):
    """the light of another room: one flat colour change"""
    if r is None:return q
    c=cv2.split(q);return cv2.merge([cv2.min(cv2.convertScaleAbs(c[i],alpha=r[i]),c[3]) for i in range(3)]+[c[3]])
MORGUE=(1.02,.925,.845)
class Trk:
    """named springs: Trk(dict(yaw=[(time,value),..]),T0,T1)(T) -> dict"""
    def __init__(s,K,T0,T1,wz=None):
        wz=wz or {};s.c={k:Spring([(T0-1.5,v[0][1])]+list(v),T0-1,T1+.5,*wz.get(k,(8.,.66))) for k,v in K.items()}
    def __call__(s,T):return {k:f(T) for k,f in s.c.items()}
def mv(dx,dy=0):return np.array([[1,0,dx],[0,1,dy],[0,0,1.]])
# where a grown man's eyes are in each drawing, and how far it is from there to the floor
LV=dict(og=((925,285),986),b4=((1515,270),1030),sw=((560,292),1222),wa=((857,250),1010),ct=((1412,262),1000))
def roomcam(room,M,who,Zc,X=0.,off=(0,0)):
    """camera for Room.draw that makes the people in placement M the right size"""
    loc,ppu=LV[who];e=M[:,:2]@np.array(loc,float)+M[:,2];return fitcam(room,(e[0]+off[0],e[1]+off[1]),ppu*float(M[0,0]),Zc,X=X)
SREST=dict(REST);SREST.update(near=(82.,93.,99.,1.),far=(98.,92.,87.,1.))
def SF(a,b,c=None,f=.95):return (a,b,b-33 if c is None else c,f)      # far palm out to the left
def SN(a,b,c=None,f=.8):return (a,b,b+33 if c is None else c,f)       # near palm out to the right
def sem(T,A,ey=None,bl=(),dt=0.):
    """layer args for semm2 from an Act"""
    p=A(T);p['tilt']+=.8*math.sin(T*2.7*2)*said('semm',T)+dt;return p,[mo('semm',T),pick(T,ey) if ey else None,blink('semm',T,bl)]
def jy(T,A,ey=None,bl=()):
    p=A(T);p['tilt']+=.9*math.sin(T*2.7*2)*said('jay',T);return p,[mo('jay',T),pick(T,ey) if ey else None,blink('jay',T,bl)]
DZ=dict(lean=0.,tilt=0.,yaw=0.,pitch=0.,wx=0.,wy=0.,wr=0.)
def dessand(T,K,bl=(),ey=None,chew=False):
    """des3 from a Trk"""
    q=dict(DZ);q.update(K(T));c=math.sin(T*8.4) if chew and not mo('des',T) else 0;q['pitch']+=1.7*c;q['tilt']+=.6*c+.8*math.sin(T*5.2)*said('des',T)
    return q,[mo('des',T) or('deschew' if chew and int(T*3.4)%2==0 else None),pick(T,ey) if ey else None,blink('des',T,bl)]
# ---------------------------------------------------------------- Jayden's hand that takes hold of things (from the board drawing)
_B4g=grade(cv2.imread(CUT+'board4.png',-1),**IN)
_pe,_pw=np.array([1196.,512.]),np.array([1238.,372.]);_pf=(_pw-_pe)/np.linalg.norm(_pw-_pe);_pz=_pe+_pf*4;_pn=np.array([-_pf[1],_pf[0]])
LJ['far','pinch']=Low(cutp(skinlift(_B4g,[(1168,470),(1200,430),(1200,250),(1320,250),(1320,360),(1262,420),(1250,520),(1205,560),(1150,556),(1150,490)]),[_pz+_pn*200,_pz-_pn*200,_pz-_pn*200-_pf*300,_pz+_pn*200-_pf*300],True),_pe,_pw,(1262,300),sig=22);LJ['far','pinch1']=LJ['far','pinch'];WJ['far','pinch']=56
LJ['far','pinch'].sk=[(k[0],)+tuple(k[1:]) for k in LJ['far','pinch'].sk]
def jayS(T,M,p,far=True):
    """where Jayden's shoulder is on screen in jay2, same sums"""
    n=lambda f,q=0:math.sin(T*f+q);B0=(430,1000);hip=rot(B0,p['hip'],(B0[0]+p['sx'],B0[1]));tx=lambda q,b:b[0]@np.array(q,float)+b[1];ch0=rot((435,780),p['lean']+.35*n(1.6),tx((435,780),hip));ch=(ch0[0],ch0[1]+np.array([0,p['drop']-1.8*n(1.75)]))
    return M[:,:2]@(tx(SJF if far else SJN,ch)+np.array([0,-p['shr']]))+M[:,2]
def jayreach(T,M,p,tip,hand,k,rest=(85.,83.),side=1):
    """far arm goes to a point on screen. hand: which way his hand points (degrees). k 0..1: how much of the way from hanging"""
    s=float(M[0,0]);L=LJ['far','pinch'];S=jayS(T,M,p);hl=float(np.hypot(*(L.tip-L.W)))+14;W_=np.array(tip,float)-_dir(hand)*hl*s;E,W2=ik(S,W_,KU*s,L.F*s,side);a=math.degrees(math.atan2(*(E-S)[::-1]));f=math.degrees(math.atan2(*(W2-E)[::-1]))
    d=lambda x,y:y+(((x-y+180)%360)-180)*k
    return (d(a,rest[0]),d(f,rest[1]),d(hand,rest[1]+4),1.)
# ---------------------------------------------------------------- the morgue
def piece(g,P,b=.8):
    m=pmask(P,b);o=g.copy();o[...,3]=cv2.min(o[...,3],m);return o
SWARM=[(377,642),(398,624),(448,613),(457,626),(500,609),(541,573),(553,540),(571,503),(585,480),(580,455),(600,437),(622,425),(660,427),(678,409),(706,414),(722,430),(722,447),(752,447),(778,500),(757,582),(737,662),(702,700),(680,700),(632,645),(650,622),(683,600),(694,608),(704,592),(708,566),(650,580),(622,556),(604,590),(575,602),(541,642),(500,682),(442,717),(418,718),(396,692)]
NEARARM=[(782,664),(803,630),(835,641),(872,652),(902,661),(945,661),(985,648),(1030,641),(1040,650),(1036,661),(1021,665),(1046,680),(1064,690),(1080,704),(1079,725),(1064,738),(1044,746),(1022,745),(1016,750),(1006,748),(1002,733),(992,746),(984,744),(982,730),(960,724),(944,722),(940,712),(924,707),(782,708),(774,690)]
FARARM=[(955,640),(962,612),(980,602),(1004,595),(1021,608),(1036,630),(1060,631),(1086,642),(1111,655),(1112,668),(1096,674),(1100,690),(1107,705),(1106,729),(1097,741),(1086,743),(1074,754),(1058,753),(1042,748),(1000,735),(985,700),(960,662)]
CUFFN=[(720,692),(733,640),(760,610),(796,606),(818,634),(803,640),(789,660),(781,684),(781,704),(786,713),(750,717)]
CUFFF=[(928,600),(958,560),(1000,560),(1024,588),(1021,610),(1003,599),(976,606),(961,628),(961,650),(976,663),(945,654),(930,632)]
class Basin:
    """him at the basin: the body and table stay, the two forearms and hands are pieces of their own, and slide in and out of the rolled cuffs"""
    def __init__(s,C,raw):
        g=C.g;s.C=C;N,F_=pmask(NEARARM),pmask(FARARM);hole=cv2.dilate(np.maximum(N,F_),np.ones((5,5),np.uint8));b=g.copy()
        # what the arms were hiding: coat and waistcoat, then the inside of the bowl
        y0,y1,x0,x1=560,780,740,1130;q=b[y0:y1,x0:x1,:3].copy();q=cv2.inpaint(q,hole[y0:y1,x0:x1],5,cv2.INPAINT_TELEA);k=hole[y0:y1,x0:x1]>0;b[y0:y1,x0:x1,:3][k]=q[k]
        md=lambda x,y,r=4:tuple(float(v) for v in np.median(g[y-r:y+r+1,x-r:x+r+1,:3].reshape(-1,3),0));out=np.zeros((1080,1920),np.uint8);cv2.rectangle(out,(952,560),(1130,760),255,-1);bowl=np.zeros_like(out);cv2.ellipse(bowl,(1076,739),(167,51),0,0,360,255,-1,cv2.LINE_AA);cut=cv2.min(cv2.min(hole,out),255-bowl);b[...,3]=cv2.min(b[...,3],255-cut)
        w=np.zeros((1080,1920,3),np.uint8);cv2.ellipse(w,(1076,739),(167,51),0,0,360,md(1200,722,3),-1,cv2.LINE_AA);cv2.ellipse(w,(1076,745),(149,37),0,0,360,md(1140,706,4),-1,cv2.LINE_AA);cv2.ellipse(w,(1078,754),(130,26),0,0,360,md(1130,741,2),-1,cv2.LINE_AA);[cv2.ellipse(w,c_,r_,0,180,248,INK,4,cv2.LINE_AA) for c_,r_ in(((1076,739),(167,51)),((1076,744),(152,40)),((1078,753),(132,28)))]
        inb=(hole>0)&(bowl>127)&(np.mgrid[0:1080,0:1920][0]<768)&(np.mgrid[0:1080,0:1920][1]>932);b[inb,:3]=w[inb];b[inb,3]=255;s.hole=(hole>0)[...,None];s.fill=pm(b);s.b=b
        far=piece(g,FARARM);n=cv2.erode(cv2.dilate(N,np.ones((3,3),np.uint8)),np.ones((3,3),np.uint8))>60;sk=md(880,684,5);sk2=md(1000,632,3);far[n&(F_>0),:3]=sk;far=np.dstack([far[...,:3],cv2.min(far[...,3],F_)]);E_=pmask([(955,642),(1006,594),(990,574),(938,622)],.6);far[...,:3]=np.where((E_>127)[...,None]&(F_<128)[...,None],sk2,far[...,:3]);far[...,3]=np.maximum(far[...,3],E_);nr=piece(g,NEARARM);E2=pmask([(806,632),(776,692),(782,707),(748,704),(772,628)],.6);nr[...,:3]=np.where((E2>127)[...,None]&(N<128)[...,None],sk,nr[...,:3]);nr[...,3]=np.maximum(nr[...,3],E2);s.far=Skin(far,[((975,622),(1030,652)),((1045,680),(1080,735))],sig=22,step=8);s.near=Skin(nr,[((790,672),(925,686)),((965,690),(1060,722))],sig=26,step=10)
        s.B=Skin(b,[((720,1075),(720,860)),((700,760),(740,460)),((820,360),(820,130)),((735,650),(775,690)),((950,610),(1000,580)),((1000,800),(1300,900)),((880,900),(1340,880)),((930,745),(1230,745))],sig=34,step=16)
        mk=lambda P:pmask(P,.6);s.cn,s.cf=mk(CUFFN),mk(CUFFF)
    def draw(s,T,M,im,h_,rub,dig,lean=0.,dirtyf=None):
        """rub -1..1: the near hand runs along the far one. dig: how hard"""
        n=lambda f,p=0:math.sin(T*f+p);base=np.where(s.hole,s.fill,im);base=dirtyf(base) if dirtyf else base
        t=rot((720,900),.35*n(1.5)+lean,(720,900-1.6*n(1.7)));tx=lambda c:t[0]@np.array(c,float)+t[1];h=rot((820,410),h_+.8*n(1.1),tx((820,410)));u=np.array([.985,.17]);v=np.array([.62,.78]);a,c=(9+4*dig)*rub*u+np.array([0,2.5*dig*abs(rub)]),-(4.5+2*dig)*rub*v
        cn=(t[0],t[1]+.45*a);cf=(t[0],t[1]+.45*c);B_=[ID_,t,h,cn,cf,ID_,ID_,ID_];q=s.B.draw(B_,M,base);oj=lambda m:cv2.merge([cv2.multiply(x,m,scale=1/255.) for x in cv2.split(im)])
        e=tx((945,615));W1=np.array([1040.,668.])+c;q=over4(q,s.far.draw([rot((1000,640),.25*c[0],np.array([1000.,640.])+c),rot((1060,705),-5*rub*(.5+.5*dig),np.array([1060.,705.])+c*1.15)],M));q=over4(q,s.B.draw(B_,M,oj(s.cf)))
        q=over4(q,s.near.draw([rot((850,680),1.1*rub,np.array([850.,680.])+a),rot((965,690),4.5*rub+1.5*n(13.)*dig,np.array([965.,690.])+a+np.array([0,1.*rub]))],M));return over4(q,s.B.draw(B_,M,oj(s.cn)))
class Holding:
    """Des with the sandwich in both hands: the arms and the sandwich are one piece hung from his two elbows"""
    def __init__(s,C,body):
        g=C.g;s.C=C;P=pmask(SWARM);hole=cv2.dilate(P,np.ones((17,17),np.uint8));sl=pmask([(340,470),(455,470),(470,622),(448,611),(398,622),(376,640),(372,656),(340,660)]);sr=pmask([(628,440),(666,478),(700,592),(688,598),(680,594),(648,615),(631,642),(628,644)]);b=g.copy();b[:,900:]=0;k=(hole>0)&~((sl>127)&(P<30));b[k]=body[k];y,x=np.mgrid[0:1080,0:1920];b[k&(x<409)]=0;b[k&(x>641)]=0;fx=(pmask([(436,606),(486,600),(486,650),(436,650)])>127)&~((sl>127)&(P<30));b[fx]=body[fx];b[fx&(y>604)&(x<470)]=(*np.median(body[560:590,470:490,:3].reshape(-1,3),0),255);q=(sr>127);b[q]=body[q];s.sl=sl
        m=pmask([(409,600),(462,600),(475,640),(470,720),(420,745),(400,720)])>127;c=np.median(body[640:700,455:475,:3].reshape(-1,3),0);z=m&k&(x<470);b[z]=(*c,255);s.hole=(k|q)[...,None];s.fill=pm(b);s.b=b;a=piece(g,SWARM);s0=np.median(g[655:665,420:440,:3].reshape(-1,3),0);E_=pmask([(379,640),(450,612),(444,588),(374,612)],.6);a[...,:3]=np.where((E_>127)[...,None]&(P<128)[...,None],s0,a[...,:3]);a[...,3]=np.maximum(a[...,3],E_);s.a=a
        s.B=Skin(b,[((530,1075),(530,1000)),((530,900),(520,500)),((530,400),(520,140)),((320,330),(720,170)),((400,520),(400,620))],sig=52,step=20)
        s.A=Skin(a,[((405,668),(548,592)),((590,520),(690,480)),((620,470),(740,520)),((692,682),(728,590))],sig=30,step=10)
    def draw(s,T,M,im,lean=0.,tilt=0.,yaw=0.,pitch=0.,dx=0.,dy=0.,wr=0.):
        n=lambda f,p=0:math.sin(T*f+p);im=turn(im,(565,320),(66,86),(455,340),(30,44),yaw,pitch,(380,200,680,470));base=np.where(s.hole,s.fill,im);base[:,900:]=0
        t=rot((530,1000),.4*n(1.5)+lean,(530,1000-2*n(1.7)));tx=lambda c:t[0]@np.array(c,float)+t[1];h=rot((525,440),.8*n(1.1)+tilt,tx((525,440)));sl=rot((400,500),.25*dx*.1,tx((400,500)));q=s.B.draw([ID_,t,h,h,sl],M,base)
        d=np.array([dx,dy]);el,er=tx((405,668))+d*np.array([.12,.10]),tx((692,682))+d*np.array([.25,.12]);wl,wr_=np.array([560.,585.]),np.array([728.,590.]);c=tx((650,510))+d;G=rot((650,510),wr,c);gp=lambda p:G[0]@p+G[1]
        q=over4(q,s.A.draw([aff((405,668),wl,el,gp(wl)),G,G,aff((692,682),wr_,er,gp(wr_))],M));return over4(q,s.B.draw([ID_,t,h,h,sl],M,cv2.merge([cv2.multiply(v,s.sl,scale=1/255.) for v in cv2.split(base)])))
class Reach:
    """Des reaching out: sleeve, forearm and hand on their own, behind his body, with his thumb able to come over the front of what he takes hold of"""
    ARMP=[(628,474),(660,480),(692,596),(700,604),(757,556),(772,500),(800,470),(806,470),(828,492),(836,500),(832,514),(815,524),(808,560),(796,588),(757,622),(700,694),(676,694),(630,650)]
    def __init__(s,C):
        g=C.g;s.C=C;b=g.copy();b[:,834:]=0;R_=[(631,548),(650,547),(690,537),(706,440),(900,440),(900,1080),(664,1080),(664,960),(646,760),(648,735),(633,650)];b=cutp(cutp(b,R_,True),[(706,300),(840,300),(840,700),(706,700)],True);s.S,s.E,s.W=np.array([640.,520.]),np.array([684.,662.]),np.array([778.,560.]);a=piece(g,s.ARMP);hm=pmask([(752,455),(845,455),(845,560),(800,590),(752,560)])>127;a[hm,:3]=np.clip(C.raw[hm,:3]*np.array([.86,.84,.80]),0,255).astype(np.uint8);a=cutp(a,[(600,440),(700,440),(682,516),(628,512)],True)
        k=(a[...,0].astype(int)+60>a[...,2])&(np.mgrid[0:1080,0:1920][1]>795)&(a[...,:3].mean(2)>50);a[k,3]=0
        # a fist where the coat used to hide his fingers
        f=np.zeros((1080,1920,4),np.uint8);cv2.ellipse(f,(803,528),(30,40),24,0,360,(*INK,255),-1,cv2.LINE_AA);cv2.ellipse(f,(803,528),(25,35),24,0,360,(*SKDES(g),255),-1,cv2.LINE_AA)
        for y in(520,540):cv2.line(f,(806,y),(824,y+4),(*INK,255),3,cv2.LINE_AA)
        A=a[...,3:]/255.;m=f.copy();m[...,:3]=(f[...,:3]*(1-A)+a[...,:3]*A).astype(np.uint8);m[...,3]=np.maximum(f[...,3],a[...,3]);s.E=np.array([692.,652.]);SV=[(600,440),(700,440),(706,520),(700,592),(690,601),(683,600),(650,622),(635,649),(620,655)];FS=[(640,560),(700,560),(708,596),(676,640),(668,700),(640,720)];s.a=m;s.E0=np.array([684.,662.]);s.WH=Skin(m,[(s.S,(662,600)),((690,655),s.W),((786,540),(815,505))],sig=24,step=10);s.SL=Skin(cutp(m,SV),[(s.S,(662,600)),(s.S,(650,610))],sig=60,step=12)
        fm=cutp(cutp(m,SV,True),[(600,560),(690,560),(706,604),(690,628),(664,668),(640,700),(600,700)],True);s.A=Skin(fm,[(s.E+(14,-13),s.W),((786,540),(815,505))],sig=24,step=10);s.sk=tuple(float(v) for v in np.median(g[640:660,690:710,:3].reshape(-1,3),0));s.skd=tuple(v*.80 for v in s.sk);g=g.copy();g[hm]=np.dstack([a[...,:3],g[...,3]])[hm];s.th=piece(g,[(786,500),(800,490),(818,486),(836,488),(838,512),(818,526),(806,545),(790,560),(780,540)]);s.TH=Skin(s.th,[(s.E+(14,-13),s.W),((786,540),(815,505))],sig=24,step=10)
        _ink(b,[(631,548),(631,570),(633,650),(643,700)],2.6);s.b=b;s.bp=pm(b);s.m=b[...,3:]>0
        s.B=Skin(b,[((530,1075),(530,1000)),((530,900),(520,500)),((530,400),(520,140)),((320,330),(720,170)),((360,640),(390,900))],sig=52,step=20)
    def draw(s,T,M,im,tip,k=1.,lean=0.,tilt=0.,yaw=0.,pitch=0.,sw=0.,step=0.):
        """tip: where his thumb is, in the drawing's own measure. k: 0 arm hanging, hand in his back pocket, 1 at the tip. returns body-with-arm, and the thumb to lay over the coat"""
        n=lambda f,p=0:math.sin(T*f+p);im=turn(im,(565,320),(66,86),(455,340),(30,44),yaw,pitch,(380,200,680,470));base=np.where(s.m,im,0).astype(np.uint8);e=(slice(440,745),slice(622,652));base[e]=s.bp[e]
        t=rot((530,1000),.4*n(1.5)+lean,(530+step,1000-2*n(1.7)));tx=lambda c:t[0]@np.array(c,float)+t[1];h=rot((525,440),.8*n(1.1)+tilt,tx((525,440)));sd=rot((360,640),sw+.8*n(1.4),tx((360,640)))
        S0=tx(s.S);l1,l2=np.hypot(*(s.E-s.S)),np.hypot(*(s.W-s.E));E,W1=ik(S0,np.array(tip,float)-(np.array([826.,500.])-s.W),l1,l2,1);an=lambda v:math.degrees(math.atan2(v[1],v[0]));a1,a2=an(E-S0),an(W1-E);d0=an(s.W-s.E);a2=mx(118.,a2,k);a1=mx(74.,a1,k)+44*math.sin(math.pi*min(1,max(0,k)));E=S0+_dir(a1)*l1;W1=E+_dir(a2)*l2;hk=(a2-d0)*.92*(1-k) if k<1 else 0.
        sc=float(M[0,0]);P=lambda c:M[:,:2]@np.array(c,float)+M[:,2];B_=[aff(s.E,s.W,E,W1),rot(s.W,hk+(a2-d0)*k*.5,W1)];w=62*sc;eo=P(E);e_=tuple(np.round(eo*16).astype(int));q=np.zeros((H,W,4),np.uint8);u1,u2=_dir(a1),_dir(a2)
        cv2.circle(q,e_,int((w/2+2.2*sc)*16),(*INK,255),-1,cv2.LINE_AA,4);sa=aff(s.S,s.E,S0,E);limb(q,np.linspace(P(sa[0]@np.array([660.,604.])+sa[1]),eo,7),w*.86,w,s.sk,s.skd,1,5.,s=sc);limb(q,np.linspace(eo,eo+u2*54*sc,6),w,w*.90,s.sk,s.skd,1,5.,s=sc);q=over4(q,s.A.draw(B_,M));cv2.circle(q,e_,int((w/2-2.4*sc)*16),(*s.sk,255),-1,cv2.LINE_AA,4);q=arc(q,eo,-u1,u2,w/2,5*sc);q=over4(q,s.SL.draw([aff(s.S,s.E,S0,E)]*2,M))
        if k>.9:   # holding on: the arm just as it was drawn
            l1,l2=np.hypot(*(s.E0-s.S)),np.hypot(*(s.W-s.E0));E,W1=ik(S0,np.array(tip,float)-(np.array([826.,500.])-s.W),l1,l2,1);B0=[aff(s.S,s.E0,S0,E),aff(s.E0,s.W,E,W1),rot(s.W,0,W1)];q=s.WH.draw(B0,M);B_=B0[1:]
        return over4(q,s.B.draw([ID_,t,h,h,sd],M,base)),s.TH.draw(B_,M)
def SKDES(g):return tuple(float(v) for v in np.median(g[540:560,780:795,:3].reshape(-1,3),0))
