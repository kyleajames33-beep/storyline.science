"""Episode 1, scene 4: the board. Des reads it like a mower with a fault"""
from p45parts import *
import pwall as WL
from puppet import _dir,_ink
import ep1s3 as _e3
from ep1s3 import office,clasp,trio
_e3.OFA=_e3.OFC   # the list still has the line Jayden photographed
LN4=[('des',*ln('des1a',1,1.35)),('semm',*ln('semm1b',7,3.75)),('des',*ln('des1a',2,4.75)),('semm',*ln('semm1b',8,10.0)),('des',*ln('des1a',3,12.7)),('semm',*ln('semm1b',9,20.75)),('jay',*ln('jay1a',6,24.7)),('semm',*ln('semm1a',10,27.55)),
     ('des',*ln('des1a',4,31.3)),('semm',*ln('semm1a',11,33.0)),('des',*ln('des1a',5,37.1)),('semm',*ln('semm1a',12,39.75)),('jay',*ln('jay1a',7,43.1))]
END=45.6
LN[:]=LN4   # the mouths follow this scene's lines
B4=Cast('board4',IN,dict(jay=((985,404,80,78),(1024,442),15),semm=((1458,340,112,66),(1512,366),16)),dict(des=[(473,302,14,17,455,335)],jay=[(977,370,22,20,1000,400),(1041,365,14,18,1003,400)],semm=[(1488,268,18,14,1515,290),(1550,273,24,17,1520,290)]))
# Des is in profile: his chin moves, so his mouths are cut from the talking drawing
_b,_t=B4.raw,rd('board4-talk');_m=np.zeros(_b.shape[:2],np.uint8);cv2.fillPoly(_m,[np.array([(446,352),(530,352),(530,440),(440,440),(440,400)],np.int32)],255);_m=cv2.GaussianBlur(_m,(0,0),2)[...,None]/255.
_mix=lambda q:(_b*(1-_m)+q*_m).astype(np.uint8)
_yy,_xx=np.mgrid[0:1080,0:1920].astype(np.float32);_s=np.where(_yy<378,_yy,np.where(_yy<388,378+(_yy-378)*1.9,np.where(_yy<460,397+(_yy-388)*63/72,_yy)))
B4.drawn('desopen',_mix(_t),IN);B4.drawn('deshalf',_mix(cv2.remap(_t,_xx,_s.astype(np.float32),cv2.INTER_LINEAR)),IN)
import expr
_SP=[(1482,261,6,6.5),(1541,268,6.3,8)];B4.drawn('semmdown',expr.slide(B4.raw,_SP,(1,1),(6,7)),IN);B4.drawn('semmout',expr.slide(B4.raw,_SP,(8,14),(3,4)),IN)
_c=lambda P:np.round(np.array(P)*1.4545).astype(np.int32)
def _mask(P):
    m=np.zeros((1080,1920),np.uint8);cv2.fillPoly(m,[_c(P)],255);return m>0
_da=_mask([(306,303),(395,300),(440,130),(540,130),(540,420),(350,420),(338,388)]);_ja=_mask([(762,325),(790,318),(830,170),(902,170),(902,400),(800,428),(764,428)])
_col=lambda a,b:(np.arange(1920)[None]>=a)&(np.arange(1920)[None]<b)&np.ones((1080,1),bool)
_db=_col(0,772)&~_da;_jb=_col(772,1312)&~_ja;_sb=_col(1312,1920)
def _lay(m):o=B4.g.copy();o[~m]=0;return o
DBs=Skin(_lay(_db),[((400,1075),(400,760)),((390,740),(390,480)),((400,430),(370,180)),((240,560),(205,830))],sig=54,step=22);DAs=Skin(_lay(_da),[((473,502),(600,505)),((625,500),(690,370)),((698,356),(738,226))],sig=30,step=16)
JBs=Skin(_lay(_jb),[((980,1075),(980,880)),((980,850),(980,540)),((985,480),(960,280)),((835,640),(820,930))],sig=54,step=22);JAs=Skin(_lay(_ja),[((1122,545),(1150,545)),((1164,540),(1225,410)),((1236,385),(1280,285))],sig=30,step=16)
SBs=Skin(_lay(_sb),[((1545,1075),(1545,920)),((1545,880),(1545,470)),((1560,395),(1580,170))],sig=54,step=22)
_nn=lambda T,f,p=0:math.sin(T*f+p)
CRo=Cast('crew3b',IN,dict(jay=((955,232,92,78),(1010,257),13)),dict(jay=[(982,197,20,18,1010,200),(1036,196,14,17,1010,200)]));CJo=Skin(lay(CRo.g,640,1250),[((980,1060),(980,780)),((970,740),(980,430)),((990,370),(980,90)),((1092,400),(1112,690)),((860,560),(850,860))],sig=46,step=22)
def _part(im,m):o=im.copy();o[~m]=0;return o
def des4(T,M,sh=0,el=0,wr=0,lean=0,head=0,bl=()):
    """layer with Des. sh, el, wr: how far shoulder, elbow and wrist turn (degrees, + is down)"""
    im=B4.im([mo('des',T),blink('des',T,bl)]);t=rot((400,900),.5*_nn(T,1.5)+lean);P=lambda q,b:b[0]@np.array(q,float)+b[1];h=rot((395,440),.8*_nn(T,1.1)+head+1.2*_nn(T,2.7)*said('des',T),P((395,440),t));la=rot((240,560),.9*_nn(T,1.7),P((240,560),t))
    a=rot((473,502),sh,P((473,502),t));f=rot((625,500),sh+el,P((625,500),a));w=rot((698,356),sh+el+wr,P((698,356),f));q=np.zeros((H,W,4),np.uint8)
    q=over4(q,DAs.draw([a,f,w],M,_part(im,_da)));return over4(q,DBs.draw([ID_,t,h,la],M,_part(im,_db)))
def jay4(T,M,sh=0,el=0,wr=0,lean=0,head=0,bl=()):
    im=B4.im([mo('jay',T),blink('jay',T,bl)]);t=rot((980,950),.5*_nn(T,1.6)+lean);P=lambda q,b:b[0]@np.array(q,float)+b[1];h=rot((985,490),.9*_nn(T,1.2)+head+1.2*_nn(T,2.7)*said('jay',T),P((985,490),t));la=rot((835,640),1.*_nn(T,1.5),P((835,640),t))
    a=rot((1112,505),sh,P((1112,505),t));f=rot((1164,540),sh+el,P((1164,540),a));w=rot((1236,385),sh+el+wr,P((1236,385),f));q=np.zeros((H,W,4),np.uint8)
    q=over4(q,JAs.draw([a,f,w],M,_part(im,_ja)));return over4(q,JBs.draw([ID_,t,h,la],M,_part(im,_jb)))
# a lowered arm: the cut-out sleeve can't turn that far, so the sleeve is drawn fresh for every frame, over the cut-out forearm
def _bez(a,c,b,n=14):u=np.linspace(0,1,n)[:,None];a,b,c=(np.array(v,float) for v in(a,b,c));return (1-u)**2*a+2*u*(1-u)*c+u*u*b
_arm=lambda x0,x1:_col(x0,x1)
_dj=np.zeros((1080,1920),np.uint8);cv2.fillPoly(_dj,[np.vstack([_bez((462,430),(430,508),(478,578)),[(640,578),(640,430)]]).astype(np.int32)],255);_dj[:440]=0
_jj=np.zeros((1080,1920),np.uint8);cv2.fillPoly(_jj,[np.array([(1050,480),(1058,530),(1083,614),(1190,620),(1190,470)],np.int32)],255)
_ds=_mask([(396,300),(440,130),(540,130),(540,420),(396,420)]);_ds&=_col(583,772);_js=_ja&_col(1151,1312)
_dt=_db&~(_dj>0)&_col(0,583);_dt|=_da&~(_dj>0)&_col(0,583);_jt=(_jb|_ja)&~(_jj>0)&_col(772,1120)
_jt[:, :]&=~((np.mgrid[0:1080,0:1920][1]>1084)&(np.mgrid[0:1080,0:1920][0]>470)&(np.mgrid[0:1080,0:1920][0]<622))
_dt[:, :]&=~((np.mgrid[0:1080,0:1920][1]>503)&(np.mgrid[0:1080,0:1920][0]>440)&(np.mgrid[0:1080,0:1920][0]<582))
DTs=Skin(_lay(_dt),[((400,1075),(400,760)),((390,740),(390,480)),((400,430),(370,180)),((240,560),(205,830))],sig=54,step=22);JTs=Skin(_lay(_jt),[((980,1075),(980,880)),((980,850),(980,540)),((985,480),(960,280)),((835,640),(820,930))],sig=54,step=22)
DFs=Skin(_lay(_ds),[((600,500),(690,370)),((698,356),(738,226))],sig=30,step=16);JFs=Skin(_lay(_js),[((1155,535),(1225,410)),((1236,385),(1280,285))],sig=30,step=16)
_px=lambda x,y:tuple(int(v) for v in np.median(B4.g[y-3:y+4,x-3:x+4,:3].reshape(-1,3),0))
_INK=(18,16,24)
_SLV=dict(des=dict(J=(478,505),C=(592,497),w=106,pre=[(460,456),(436,500),(446,560),(480,584),(498,592),(496,530),(476,462)],side=[(497,596),(495,560),(490,525)],Bt=(452,449),Bb=(494,574),col=_px(520,520),pc=_px(425,520),st=None),jay=dict(J=(1072,545),C=(1156,540),w=98,pre=[(1046,504),(1040,560),(1070,622),(1081,626),(1080,540),(1064,506)],side=[(1081,632),(1080,590),(1077,545)],Bt=(1044,499),Bb=(1083,606),col=_px(1125,560),pc=_px(1030,620),st=(_px(1062,530),_px(1080,530),_px(1096,515))))
def sleeve(q,M,t,who,sh):
    v=_SLV[who];J,C=np.array(v['J'],float),np.array(v['C'],float);L=np.linalg.norm(C-J);r=math.radians(sh);R=np.array([[math.cos(r),-math.sin(r)],[math.sin(r),math.cos(r)]]);d=R@((C-J)/L);n=np.array([d[1],-d[0]]);C=J+R@(C-J);w=v['w']/2;Bt,Bb=np.array(v['Bt'],float),np.array(v['Bb'],float)
    Co,Ci=C+n*w-d*3,C-n*w;dn=min(1,max(0,sh/60.));top=_bez(Bt,J+n*(w+9)+d*L*(.18-.10*dn),Co);B1=Bb*(1-dn)+(C-n*w*.96-d*62)*dn;bot=_bez(Ci,(Ci+B1)/2-n*3,B1);s=float(np.hypot(M[0,0],M[1,0]))
    f=lambda P:np.round(((np.atleast_2d(P)@t[0].T+t[1])@M[:,:2].T+M[:,2])*16).astype(np.int32)
    lay=np.zeros((H,W,3),np.uint8);m=np.zeros((H,W),np.uint8);shape=np.vstack([top,bot]);arm=_bez(B1,J-n*w*.5-d*30,Bt);u0=np.zeros((H,W),np.uint8);cv2.fillPoly(u0,[f(np.array(v['pre'],float))],255,cv2.LINE_AA,4);q=over4(q,cv2.merge([cv2.multiply(np.full((H,W,3),v['pc'],np.uint8),cv2.merge([u0]*3),scale=1/255.),u0]));u1=np.zeros((H,W),np.uint8);cv2.polylines(u1,[f(np.array(v['side'],float))],False,255,max(2,round(5.*s)),cv2.LINE_AA,4);q=over4(q,cv2.merge([cv2.multiply(np.full((H,W,3),_INK,np.uint8),cv2.merge([u1]*3),scale=1/255.),u1]));cv2.fillPoly(m,[f(np.vstack([shape,arm]))],255,cv2.LINE_AA,4);lay[:]=v['col']
    if v['st']:
        for c,a,b in((v['st'][0],-.30,.16),(v['st'][1],.12,.38),(v['st'][2],.34,.60)):
            p=lambda k:np.vstack([J+d*L*k+n*90,J+d*L*(k-.06),J+d*L*(k+.02)-n*90]);A,B=p(a),p(b);cv2.fillPoly(lay,[f(np.vstack([_bez(A[0],A[1],A[2]),_bez(B[2],B[1],B[0])]))],c,cv2.LINE_AA,4)
    sd=np.zeros((H,W),np.uint8);cv2.fillPoly(sd,[f(np.vstack([_bez(C-n*w*.42+d*9,J+d*L*.5-n*w*.35,J-n*w*.55),J-n*160,C-n*160]))],255,cv2.LINE_AA,4);lay=np.where(sd[...,None]>127,(lay*.84).astype(np.uint8),lay)
    ln_=lambda P,k:cv2.polylines(lay,[f(P)],False,_INK,max(1,round(k*s)),cv2.LINE_AA,4)
    ln_(np.vstack([Co-d*13,Ci-d*13+n*2]),2.6);o=np.zeros((H,W),np.uint8);cv2.polylines(o,[f(np.vstack([top,Ci[None],bot]))],False,255,max(2,round(5.4*s)),cv2.LINE_AA,4)
    if who=='des':a2=np.zeros((H,W),np.uint8);cv2.polylines(a2,[f(arm[4:])],False,255,max(1,round(2.6*s)),cv2.LINE_AA,4);o=np.maximum(o,a2)
    k=o[...,None]/255.;lay=(lay*(1-k)+np.array(_INK)*k).astype(np.uint8);m=np.maximum(m,o);return over4(q,cv2.merge([cv2.multiply(lay,cv2.merge([m]*3),scale=1/255.),m]))
def desd(T,M,sh=50,el=0,wr=0,lean=0,head=0,bl=()):
    """Des with that arm lowered"""
    im=B4.im([mo('des',T),blink('des',T,bl)]);t=rot((400,900),.5*_nn(T,1.5)+lean);P=lambda q,b:b[0]@np.array(q,float)+b[1];h=rot((395,440),.8*_nn(T,1.1)+head+1.2*_nn(T,2.7)*said('des',T),P((395,440),t));la=rot((240,560),.9*_nn(T,1.7),P((240,560),t))
    v=_SLV['des'];a=rot(v['J'],sh,P(v['J'],t));f=rot((596,462),sh+el,P((596,462),a));w=rot((698,356),sh+el+wr,P((698,356),f))
    q=DTs.draw([ID_,t,h,la],M,_part(im,_dt));q=over4(q,DFs.draw([f,w],M,_part(im,_ds)));return sleeve(q,M,t,'des',sh)
def jayd(T,M,sh=50,el=0,wr=0,lean=0,head=0,bl=()):
    im=B4.im([mo('jay',T),blink('jay',T,bl)]);t=rot((980,950),.5*_nn(T,1.6)+lean);P=lambda q,b:b[0]@np.array(q,float)+b[1];h=rot((985,490),.9*_nn(T,1.2)+head+1.2*_nn(T,2.7)*said('jay',T),P((985,490),t));la=rot((835,640),1.*_nn(T,1.5),P((835,640),t))
    v=_SLV['jay'];a=rot(v['J'],sh,P(v['J'],t));f=rot((1160,500),sh+el,P((1160,500),a));w=rot((1236,385),sh+el+wr,P((1236,385),f))
    q=JTs.draw([ID_,t,h,la],M,_part(im,_jt));q=over4(q,JFs.draw([f,w],M,_part(im,_js)));return sleeve(q,M,t,'jay',sh)
def semm4(T,M,head=0,lean=0,key=None,bl=()):
    im=B4.im([mo('semm',T),blink('semm',T,bl),key]);t=rot((1545,900),.5*_nn(T,1.35)+lean);h=rot((1560,400),.8*_nn(T,1.05)+head+1.3*_nn(T,2.7)*said('semm',T),t[0]@np.array([1560,400.])+t[1]);return SBs.draw([ID_,t,h],M,_part(im,_sb))
def over4(a,b):
    """premultiplied layer b over layer a"""
    k=cv2.merge([255-b[...,3]]*4);return cv2.add(cv2.multiply(a,k,scale=1/255.),b)
def put(d,q,dx=34,dy=16,k=.30):
    """somebody standing close to the wall: one flat shadow on it, then them"""
    s=cv2.warpAffine(q[...,3],np.float32([[1,0,dx],[0,1,dy]]),(W,H));s=cv2.convertScaleAbs(cv2.GaussianBlur(s,(0,0),1.6),alpha=k);d=cv2.multiply(d,cv2.merge([255-s]*3),scale=1/255.);return over(d,q)
COLX=lambda i:881+339.5*(i+.5)
def atwall(cam,p):return cv2.perspectiveTransform(np.float32([[p]]),WL.H(cam))[0,0]
def aim(s,local,scr):return np.array([[s,0,scr[0]-s*local[0]],[0,s,scr[1]-s*local[1]]],float)
# ---------------------------------------------------------------- the shots
BRE=lambda T:6*math.sin(T*1.25)
from pwall import at,person
# ---- Des with his back to us. the pointing arm is an arm: shoulder, elbow, wrist, found from where the finger has to be
DSH4,DEL4,DWR4,DTIP=np.array([478.,503.]),np.array([628.,496.]),np.array([697.,352.]),np.array([739.,224.])
_dau=_da&_col(0,532)
_SHD=tuple(int(v) for v in np.median(B4.g[600:650,455:478,:3].reshape(-1,3),0))
def desb(T,M,tip,ha=-72.,lean=0,head=0,lat=0.,bl=(),dip=0.,yaw=0.,pitch=0.):
    """tip: finger on screen. ha: which way the hand points on screen (drawn: -72)"""
    s=float(M[0,0]);im=B4.im([mo('des',T),blink('des',T,bl)]);t=rot((400,1050),.35*_nn(T,1.5)+lean,(400,1050+dip-2.*_nn(T,1.7)));P=lambda q,b:b[0]@np.array(q,float)+b[1]
    if yaw or pitch:im=turn(im,(470,320),(60,92),(300,350),(40,60),yaw,pitch,(330,200,560,470))
    h=rot((395,440),.8*_nn(T,1.1)+head+1.1*_nn(T,5.4)*said('des',T),P((395,440),t));la=rot((240,560),.9*_nn(T,1.7)+lat,P((240,560),t))
    tl=np.linalg.inv(M[:,:2])@(np.array(tip,float)-M[:,2]);S=P(DSH4,t);l1,l2=np.hypot(*(DEL4-DSH4)),np.hypot(*(DWR4-DEL4));hv=DTIP-DWR4;hl=np.hypot(*hv);W0=tl-_dir(ha)*hl;D=np.hypot(*(W0-S))
    if D>306:W0=S+(W0-S)*306/D
    E,W1=ik(S,W0,l1,l2,1);A=aff(DSH4,DEL4,S,E);F_=aff(DEL4,DWR4,E,W1);w=rot(DWR4,ha-math.degrees(math.atan2(hv[1],hv[0])),W1);q=np.zeros((H,W,4),np.uint8)
    pt=np.round(((np.array([(440,470),(505,470),(520,545),(491,600),(490,660),(430,660)],float)@t[0].T+t[1])@M[:,:2].T+M[:,2])*16).astype(np.int32);cv2.fillPoly(q,[pt],(*_SHD,255),cv2.LINE_AA,4)
    a0=math.degrees(math.atan2(*(DEL4-DSH4)[::-1]));a1=math.degrees(math.atan2(*(E-S)[::-1]));hf=rot(DSH4,(a1-a0)*.42+lean*.4,S);q=over4(q,DAs.draw([hf,hf,hf],M,_part(im,_dau)))   # the shoulder half way round, so the shirt never opens
    q=over4(q,DAs.draw([A,F_,w],M,_part(im,_da)));return over4(q,DBs.draw([ID_,t,h,la],M,_part(im,_db)))
# ---- Jayden with that arm up, from the board drawing: same sums as Des
JSH4,JEL4,JWR4,JTIP=np.array([1082.,548.]),np.array([1200.,518.]),np.array([1238.,376.]),np.array([1272.,284.])
JW4=Skin(_lay(_jb|_ja),[((980,1075),(980,880)),((980,850),(990,540)),((985,480),(960,280)),((835,640),(820,930)),((1128,546),(1186,522)),((1206,500),(1230,405)),((1240,366),(1275,286))],sig=34,step=12)
def jayb(T,M,p,tip,ha=-70.,k=1.,ey=None,bl=()):
    s=float(M[0,0]);im=B4.im([mo('jay',T),blink('jay',T,bl),ey]);im=turn(im,(1015,380),(62,78),(930,385),(26,40),p['yaw']*12,p['pitch']*7,(850,230,1080,500))
    t=rot((980,1000),p['lean']+.35*_nn(T,1.6),(980+p['sx'],1000+p['drop']-1.8*_nn(T,1.75)));P=lambda q,b:b[0]@np.array(q,float)+b[1];h=rot((985,490),p['tilt']+.6*_nn(T,1.2),P((985,490),t)+np.array([0,-p['shr']*.3]));la=rot((835,640),1.*_nn(T,1.5),P((835,640),t))
    tl=np.linalg.inv(M[:,:2])@(np.array(tip,float)-M[:,2]);S=P(JSH4,t)+np.array([0,-p['shr']]);l1,l2=np.hypot(*(JEL4-JSH4)),np.hypot(*(JWR4-JEL4));hv=JTIP-JWR4;W0=tl-_dir(ha)*np.hypot(*hv);D=np.hypot(*(W0-S));W0=S+(W0-S)*min(1,(l1+l2)*.985/D)
    E,W1=ik(S,W0,l1,l2,1);q=np.zeros((H,W,4),np.uint8);return JW4.draw([ID_,t,h,la,aff(JSH4,JEL4,S,E),aff(JEL4,JWR4,E,W1),rot(JWR4,ha-math.degrees(math.atan2(hv[1],hv[0])),W1)],M,_part(im,_jb|_ja))
# ---- Semmelweis with his arms folded: he breathes under them, and they tighten when it hurts
FAs=Skin(_lay(_sb),[((1545,1075),(1545,920)),((1545,860),(1545,760)),((1545,500),(1545,420)),((1560,395),(1580,170)),((1400,660),(1620,600))],sig=54,step=22)
def semf(T,M,A,ey=None,bl=(),tight=None):
    p=A(T);im=B4.im([mo('semm',T),blink('semm',T,bl),pick(T,ey) if ey else None]);im=turn(im,(1512,320),(70,92),(1650,300),(34,50),p['yaw']*13,p['pitch']*8,(1430,130,1720,480));br=_nn(T,1.75)
    hip=rot((1545,1000),p['hip'],(1545+p['sx'],1000));tx=lambda q,b:b[0]@np.array(q,float)+b[1];t=rot((1545,860),p['lean']+.3*_nn(T,1.35),tx((1545,860),hip)+np.array([0,p['drop']*.5]));up=(t[0],t[1]+np.array([0,p['drop']*.5-p['shr']-2.6*br]));k=tight(T) if tight else 0
    ar=rot((1520,640),-1.6*k,tx((1520,640),t)+np.array([0,-4.2*br-9*k-p['shr']*.6+p['drop']*.4]),1-.022*k);h=rot((1560,400),p['tilt']+.7*_nn(T,1.05)+1.1*_nn(T,5.4)*said('semm',T),tx((1560,400),up)+np.array([p['hx'],p['hy']]));return FAs.draw([hip,t,up,h,ar],M,_part(im,_sb))
def off2(d,M,Zc=2.62,X=-.16):
    """the office at the size these people really are"""
    return OFC.draw(roomcam(OFC,M,'og',Zc,X,(18,0)),b=0,dark=.92)
def des_step(xs,w=5.2):return Spring([(a,b) for a,b in xs],-2,END+1,w,.86)
# 1 ------------------------------------------------ "does it do it all the time?"
W1=Trk(dict(x=[(-1,COLX(0)+30),(1.38,COLX(0)+30),(1.62,COLX(1)-10),(2.7,COLX(1)+40),(3.2,COLX(1)-20)],y=[(-1,1640),(1.38,1640),(1.45,1590),(1.62,1500),(2.05,1530),(2.7,1478),(3.2,1510)],bx=[(-1,0.),(1.45,190.)],lean=[(-1,0),(1.45,1.2),(2.8,.6)],head=[(-1,-2.),(.5,1.5),(1.5,.5),(2.85,-3.)]),0,5,dict(x=(10.,.62),y=(10.,.6),bx=(4.5,.9)))
def s_wide(t):
    """the board, and him in front of it the way he stands in front of a mower that won't start"""
    T=t;k=ez(t,-.3,4.4);cam=(2170+60*k,1650-14*k,3230-250*k,0,540);d=WL.view(cam,2239,0,0,.92);p=W1(T);M=person(cam,COLX(0)-430+p['bx'],280,(400,270),1030);f,_=at(cam,p['x'],p['y'])
    q=desb(T,M,f,ha=-70+3*math.sin(T*1.8),lean=p['lean'],head=p['head'],bl=(.9,3.1));return finish(motes(put(d,q,20,10),T,.35,16,21),t,max(0,1-ez(t,0,.4))*0)
# 2 ------------------------------------------------ "sorry?" / "the fault. is it always there, or does it come and go?"
A2a=Act([(3.62,dict(yaw=.9,tilt=3.,pitch=-.3,brow=.9,lean=1.)),(3.76,dict(shr=9,drop=-4)),(4.3,dict(shr=2,drop=0))],3.0,4.7,rest=dict(SREST,yaw=-.5,tilt=-2.,pitch=.4))
S2a=lambda d,T,M:over(d,layer(semm2,T,M,*sem(T,A2a,[(3.,'semmdown'),(3.66,'semmside')],(3.68,))))
A2b=Act([(4.9,dict(yaw=1.,tilt=2.5)),(6.05,dict(brow=.8,tilt=-1.,pitch=.1)),(7.45,dict(shr=8,brow=1.)),(7.6,dict(shr=2)),(7.75,dict(tilt=3.,yaw=1.05)),(8.75,dict(pitch=.7,yaw=.1,tilt=-2.5,drop=8,brow=.3,near=(84.,98.,103.,1.)))],4.5,9.2,rest=dict(SREST,yaw=.9,tilt=1.5,brow=.4))
K2b=Trk(dict(tilt=[(4.5,1.),(4.8,-3.),(6.2,1.5),(7.2,-2.),(7.9,2.),(8.8,-1.)],yaw=[(4.5,-6),(4.8,-11),(6.4,-6),(7.4,-12)],pitch=[(4.5,0),(5.4,3),(5.9,0),(8.5,2)],lean=[(4.5,0),(4.85,-1.1),(6.3,.4),(7.35,-1.3)],wx=[(4.5,0),(4.95,-26),(5.6,-8),(6.3,-22),(6.75,10),(7.3,-34),(7.7,16),(8.4,-6)],wy=[(4.5,0),(4.95,-30),(5.6,10),(6.3,-8),(6.75,-14),(7.3,-20),(7.7,4),(8.4,26)],wr=[(4.5,0),(4.95,-10),(5.6,4),(6.75,12),(7.3,-12),(7.7,10),(8.4,0)]),4.5,9.3,dict(wx=(9.,.6),wy=(9.,.6),wr=(9.,.5)))
def two(t0,dur,s0,cx,cy,X,Y,who,dx=60,Zc=2.62,Xr=-.16,sx=0):
    def f(t):
        T=t+t0;k=ez(t,-.5,dur);s=s0*(1+.04*k);M=sc_(s,cx,cy,X,Y);d=off2(None,M,Zc,Xr+.02*k)
        for w,o in who:d=w(d,T,M@mv(o))
        return finish(motes(d,T,.4,18,8),t)
    return f
def D_(K,bl,ey=None,chew=False):return lambda d,T,M:over(d,layer(des3,T,M,*dessand(T,K,bl,ey,chew)))
def S_(A,ey,bl):return lambda d,T,M:over(d,layer(semm2,T,M,*sem(T,A,ey,bl)))
two2b=two(4.6,8,1.22,1232,470,960,520,[(D_(K2b,(5.5,7.35)),62),(S_(A2b,[(4.5,'semmside'),(8.85,'semmdown')],(6.0,8.8)),-20)])
# 3 ------------------------------------------------ "it comes and goes"
A3=Act([(9.2,dict(yaw=-.8,tilt=-2.)),(9.95,dict(shr=6,tilt=1.5)),(10.15,dict(shr=0)),(10.7,dict(yaw=.5,tilt=2.5,pitch=-.2)),(11.35,dict(yaw=-.6,tilt=-2.,pitch=.5,drop=6))],9.,12.4,rest=dict(REST,yaw=.4,pitch=.5))
def s_comes(t):
    """nobody has asked him that. he looks at his own board"""
    T=t+9.15;k=ez(t,-.4,4);cam=(2860-40*k,1560,2010-120*k,-7+1.5*k,372);d=WL.view(cam,2700,0,0,.92);M=person(cam,3130,300,(1515,270),1030)
    q=semf(T,M,A3,[(9.1,'semmdown'),(9.5,None),(11.85,'semmdown')],(9.44,11.8),lambda T:bit(T,9.9,.3,1.2,.6));return finish(motes(put(d,q),T,.35,16,22),t)
# 4 ------------------------------------------------ his finger along the months, and we go with him
_w0=12.7
_U=[(-.6,0,40,60),(-.12,0,-8,-40),(.04,0,-4,0),(.35,0,10,-26),(1.02,.0,40,-20),(1.22,.55,0,-105),(1.42,1,-6,0),(1.75,1,8,-24),(2.45,1,36,-30),(2.66,1.6,0,-95),(2.92,2,0,-20),(3.25,2.6,0,-70),(3.55,3,0,-16),(4.05,3,20,-26),(4.3,3.5,0,-105),(4.62,4,-6,0),(4.95,4,8,-26),(5.12,4.45,0,-95),(5.46,5,-60,0),(5.85,5,-46,-30),(6.6,5,-20,-20),(7.2,5,-60,-34)]   # (time, column, a bit to the side, off the marks)
F4x=Spring([(_w0+a,COLX(c)+x) for a,c,x,_ in _U],11.5,21,17.,.66);F4y=Spring([(_w0+a,1500.+y) for a,_,_,y in _U],11.5,21,17.,.6);F4h=Spring([(_w0+a,-72+(16 if y<-80 else 0)) for a,_,_,y in _U],11.5,21,12.,.5)
B4x=Spring([(11.,COLX(0)),(_w0+1.12,COLX(1)-24),(_w0+2.62,COLX(2)-10),(_w0+3.1,COLX(3)-8),(_w0+4.2,COLX(4)-10),(_w0+5.02,COLX(5)-46)],11.,21,6.2,.9)
B4h=Trk(dict(head=[(12.3,-1),(13.6,1.5),(14.2,-1.),(15.4,1.5),(17.1,-1),(18.9,-3.6),(19.7,-1.5)],lat=[(12.3,0),(18.95,-6),(19.4,2)],pitch=[(12.3,0),(18.95,-3)]),12,20.6)
def s_read(t):
    T=t+12.3;k=ez(t,-.5,9);bx=B4x(T);v=(B4x(T+.04)-B4x(T-.04))/.08/340.;st=(bx-COLX(0))/170.;vv=min(1,abs(v)*1.4)
    cam=(bx-130-40*k,1560+BRE(T),1880-60*k,5+1.*k,462);d=WL.view(cam,bx+200,0,0,.92);M=person(cam,bx-500,290,(400,270),1030);f,_=at(cam,F4x(T),F4y(T));h=B4h(T)
    q=desb(T,M,f,ha=F4h(T),lean=2.2*max(-1,min(1,v))+.8*math.sin(st*math.pi)*vv,head=h['head']-1.2*v,lat=h['lat']-5*v+4*math.sin(st*math.pi)*vv,dip=9*abs(math.sin(st*math.pi))*vv,pitch=h['pitch'],bl=(13.9,17.0,18.95));return finish(motes(put(d,q,40,18),T,.35,16,23),t)
# 5 ------------------------------------------------ "nothing. they gave my job to somebody else for the winter"
A5=Act([(20.5,dict(shr=12,drop=-5,far=(92.,108.,116.,1.),tilt=1.,yaw=.6,brow=.6)),(20.72,dict(shr=5,drop=0,far=SF(110,186,None,.92),tilt=-3.,sx=-8,lean=-1.,brow=1.)),(20.8,dict(fh='palm')),(21.35,dict(far=SF(107,178,None,.92),drop=3)),(21.62,dict(far=SF(114,202,None,.95),yaw=-.9,tilt=-4.,drop=-3)),(22.05,dict(far=SF(110,190,None,.95),drop=1)),(22.55,dict(far=SF(114,204,None,.95),shr=6)),(22.85,dict(far=SF(110,192,None,.95),shr=1)),(23.42,dict(far=(98.,96.,92.,1.),near=(84.,97.,102.,1.),drop=14,shr=-5,pitch=.9,tilt=-2.5,yaw=-.2,lean=.8,sx=0,brow=.3)),(23.52,dict(fh='rest'))],20.2,24.4,rest=dict(SREST,yaw=.7,tilt=1.5))
def s_winter(t):
    T=t+20.35;k=ez(t,-.4,4);cam=(2930-30*k,1600,2230-90*k,-5,318);d=WL.view(cam,2900,0,0,.92);M=person(cam,3090,300,(925,285),986)
    return finish(motes(put(d,layer(semm2,T,M,*sem(T,A5,[(20.,'semmside'),(21.5,'semmjay'),(23.45,'semmdown')],(21.55,23.4)))),T,.35,16,24),t)
# 6 ------------------------------------------------ "what's under here?"
def _edge(l):
    h,w=WL.SH.shape[:2];return np.array([WL.BX+WL.PX,WL.BY+WL.PY+h-2*l*h],float)
A6=Act([(24.35,dict(yaw=.9,pitch=1.,tilt=3.,lean=1.2,sx=5)),(24.95,dict(drop=10,lean=2.6,sx=12)),(25.7,dict(drop=2,lean=1.2,pitch=-.2,yaw=1.1,tilt=-2.)),(26.1,dict(pitch=-.6,tilt=-3.5))],24.,28,rest=dict(RESTJ,yaw=.4))
LFT=Spring([(24.,0.),(25.62,-.012),(25.74,.20)],24,27.,8.,.8)
def _lift(T):return max(0.,LFT(T))
def s_lift(t):
    T=t+24.2;l=_lift(T);k=ez(t,-.3,2.5);u=ez(T,25.66,.7);cam=(3060+30*k,1960-170*u,1880-50*k,2,560);d=WL.view(cam,3250,0,l,.92);g=_edge(l);M=person(cam,2775,300,(430,285),986);p,ky=jy(T,A6,[(24.2,'jaylow'),(25.75,None)],(24.5,))
    f,_=at(cam,g[0]+46,g[1]-16);r=ez(T,24.62,.5);h=mx(96,46,r)-88*ez(T,25.72,.55);p['fh']='pinch' if T>24.8 else 'rest';p['far']=jayreach(T,M,p,f,h,r);return finish(motes(put(d,layer(jay2,T,M,p,ky)),T,.35,16,25),t)
A6b=Act([(26.4,dict(drop=-6,pitch=-.8,tilt=-4.,yaw=1.1)),(26.95,dict(shr=6,lean=-1.2)),(27.3,dict(shr=-3,drop=4,pitch=-.2,tilt=1.5))],25.8,29,rest=dict(RESTJ,yaw=1.,pitch=-.4,tilt=-3.,drop=2,lean=1.2))
def s_april(t):
    """fifty-seven. he flips the sheet up out of the way"""
    T=t+26.35;l=2. if t>1.02 else .20+.80*ez(t,-.12,1.12);k=ez(t,.05,1.1);cam=(3330+20*k,1800-330*k,1330+70*ez(t,.9,1.6),-3,540);d=WL.view(cam,3420,0,l,.92);M=person(cam,2800,300,(985,270),1030);p=A6b(T);g=_edge(min(l,.35));dn=ez(t,.60,.5);f,_=at(cam,g[0]+40-60*dn,g[1]-14+240*dn);d=put(d,jayb(T,M,p,f,-38-26*ez(t,.1,.4)+30*dn,bl=(27.5,)));return finish(motes(d,T,.35,16,26),t)
# 7 ------------------------------------------------ "fifty-seven"
A7=Act([(28.8,dict(drop=6,pitch=.8)),(29.25,dict(yaw=.9,pitch=.2,tilt=2.)),(29.6,dict(shr=5)),(30.3,dict(shr=-3,drop=9,yaw=0,pitch=.9,tilt=-2.5))],28.5,31.2,rest=dict(REST,pitch=.6,yaw=-.2))
def s_quiet(t):
    T=t+28.75;k=ez(t,-.4,3.2);cam=(3190,1540,1700-90*k,-6,352);d=WL.view(cam,3300,0,2.,.86);M=person(cam,3130,300,(1515,270),1030)
    q=semf(T,M,A7,[(28.7,'semmdown'),(29.35,'semmout'),(30.55,'semmdown')],(29.3,30.5),lambda T:ez(T,29.3,.5)-.7*ez(T,30.4,.6));return finish(motes(put(d,q),T,.35,16,27),t)
# 8 ------------------------------------------------ "what'd you change?" "nothing. i got my job back."
A8=Act([(31.45,dict(yaw=.9,tilt=2.)),(32.0,dict(pitch=0,brow=.7)),(32.78,dict(shr=10,drop=-4,far=(92.,106.,112.,1.),near=(90.,106.,110.,1.))),(32.98,dict(shr=8,drop=0,far=SF(109,184,None,.92),near=SN(74,-4,None,.76),brow=1.,tilt=-2.)),(33.06,dict(fh='palm',nh='palm')),(33.45,dict(far=SF(106,176,None,.92),near=SN(77,6,None,.76),shr=3)),(33.9,dict(shr=-6,drop=15,far=(97.,95.,90.,1.),near=(83.,97.,101.,1.),pitch=1.,yaw=-.2,tilt=-3.5,lean=1.,brow=.4)),(33.98,dict(fh='rest',nh='rest'))],30.8,35.,rest=dict(SREST,yaw=0.,pitch=.5))
K8=Trk(dict(tilt=[(31.,1.),(31.25,-3.),(32.2,1.),(33.7,3.)],yaw=[(31.,-5),(31.25,-11),(33.8,-7)],pitch=[(31.,0),(33.9,3)],lean=[(31.,.3),(31.25,-1.2),(33.8,.6)],wx=[(31.,0),(31.3,-32),(31.75,6),(33.8,-6)],wy=[(31.,0),(31.3,-26),(31.75,4),(33.8,34)],wr=[(31.,0),(31.3,-12),(31.75,6),(33.8,-6)]),31,35,dict(wx=(9.,.6),wy=(9.,.6),wr=(9.,.5)))
two8=two(31.,7,1.22,1232,470,960,520,[(D_(K8,(32.6,)),72),(S_(A8,[(31.,'semmdown'),(31.5,'semmside'),(33.95,'semmdown')],(32.55,34.65)),-34)])
# 9 ------------------------------------------------ he nearly takes a bite. "this other bloke. was he any good?"
K9=Trk(dict(tilt=[(34.8,2),(35.9,0),(37.05,-3.),(38.,1.5),(38.6,-1.5)],yaw=[(34.8,-3),(36.,3),(36.95,-9),(38.4,-12)],pitch=[(34.8,3),(35.75,5),(36.1,0),(37.0,-1)],lean=[(34.8,.5),(35.6,-1.2),(36.15,.4),(37.05,-1.)],wx=[(34.8,-6),(35.3,-14),(35.55,66),(36.2,40),(36.9,-12),(37.3,-34),(37.9,0),(38.5,-20),(39.,0)],wy=[(34.8,34),(35.3,42),(35.55,-14),(36.2,26),(36.9,18),(37.3,-22),(37.9,14),(38.5,-10),(39.,20)],wr=[(34.8,-6),(35.55,16),(36.2,6),(37.3,-12),(37.9,6),(38.5,-6),(39.,0)]),34.8,39.6,dict(wx=(9.,.66),wy=(9.,.66),wr=(9.,.55)))
def des9(d,T,M):return over(d,layer(des3,T,M,*dessand(T,K9,(35.0,37.0,38.9),[(34.,None),(35.95,'desaway'),(36.4,None)])))
two9=two(34.85,7,1.62,1470,440,960,520,[(des9,0)],Zc=2.5,Xr=.0)
# 10 ----------------------------------------------- "not really. he hardly ever went downstairs." "what's downstairs?"
A10=Act([(39.75,dict(shr=6,yaw=-.7,tilt=1.5)),(40.0,dict(shr=0,tilt=-1.5)),(40.95,dict(pitch=.9,tilt=-2.5,drop=6)),(42.9,dict(yaw=-1.,pitch=.2,tilt=1.)),(44.5,dict(yaw=.5,pitch=.8,tilt=-3.,drop=10))],39.,46.,rest=dict(REST,yaw=-.4,pitch=.3))
J10=Act([(39.85,dict(yaw=1.1,tilt=-2.5)),(41.2,dict(pitch=.3,tilt=1.)),(42.85,dict(shr=10,drop=-4,tilt=-3.5,lean=1.2,far=(74.,60.,54.,1.),near=(104.,108.,112.,1.))),(42.93,dict(fh='open')),(43.2,dict(shr=4,drop=0,far=(70.,56.,50.,1.))),(43.6,dict(far=(66.,46.,38.,1.),shr=7)),(44.45,dict(far=(85.,84.,90.,1.),near=(97.,86.,88.,1.),shr=-5,drop=9,pitch=.6,tilt=2.)),(44.55,dict(fh='rest'))],39.,46.,rest=dict(RESTJ,yaw=.6))
K10=Trk(dict(x=[(39.,COLX(3)-20),(40.1,COLX(3)-50),(41.05,COLX(3)-10),(43.,COLX(3)-60)],y=[(39.,1530),(40.1,1560),(41.05,1650),(43.,1700)],ha=[(39.,-60),(41.05,-48),(43.,-40)],head=[(39.,1.),(39.95,4.),(41.1,1.),(42.95,-2.5),(44.7,1.)],lean=[(39.,.5),(39.95,1.4),(43.,.2)]),39,46)
def s_three(t):
    T=t+39.4;k=ez(t,-.4,6.5);cam=(2430+50*k,1640,2600-150*k,0,430);d=WL.view(cam,2700,0,2.,.92)
    Md,Mj,Ms=person(cam,1430,330,(400,270),1030),person(cam,2490,330,(430,285),986),person(cam,3270,330,(1515,270),1030)
    h=K10(T);f,_=at(cam,h['x'],h['y']);qd=desb(T,Md,f,ha=h['ha'],head=h['head'],lean=h['lean'],lat=2*_nn(T,1.1),bl=(40.4,42.55))
    qj=layer(jay2,T,Mj,*jy(T,J10,None,(41.3,44.6)));qs=semf(T,Ms,A10,[(39.3,None),(40.95,'semmdown'),(42.95,None),(44.62,'semmout')],(40.9,44.55),lambda T:bit(T,40.9,.4,2.,.6)+.8*ez(T,44.5,.5))
    for q in(qd,qj,qs):d=put(d,q,20,10)
    return finish(motes(d,T,.35,16,28),t,ez(t,5.75,.42))
S4=[(0,3.6,s_wide),(3.6,1.0,two(3.6,3,1.86,945,360,930,500,[(S2a,0)],Zc=2.5,Xr=-.1)),(4.6,4.55,two2b),(9.15,3.15,s_comes),(12.3,8.05,s_read),(20.35,3.85,s_winter),(24.2,2.15,s_lift),(26.35,2.4,s_april),(28.75,2.25,s_quiet),(31.,3.85,two8),(34.85,4.55,two9),(39.4,6.2,s_three)]
def frame(T):
    for a,n,f in S4:
        if T<a+n-1e-6:return f(T-a)
    return s_three(6.15)
