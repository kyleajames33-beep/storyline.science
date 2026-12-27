"""Episode 1, scene 4: the board. Des reads it like a mower with a fault"""
from ep1s3 import *
import wall as WL
import ep1s3 as _e3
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
BRE=lambda T:9*math.sin(T*1.25)
def s_wide(t):
    """the board, and him in front of it the way he stands in front of a mower that won't start"""
    T=t;k=ez(t,-.3,4.4);cam=(2330,1195-30*k,3280-330*k,0,545);d=WL.view(cam,2239,0,0,.92);f=atwall(cam,(COLX(1)+60*bit(T,2.2,.4,.5,.4),1130+20*bit(T,1.9,.3,.6,.4)));s=.84*(1+.10*k)
    q=des4(T,aim(s,(738,226),f),sh=-3*bit(T,1.5,.25,1.2,.4),head=-2+3.5*ez(T,.5,.5)-2*ez(T,2.9,.4),lean=1.2*ez(T,.3,.6),bl=(.9,3.1));return finish(motes(put(d,q),T,.35,16,21),t,max(0,1-ez(t,0,.4))*0)
S2a=[lambda d,T,M:clasp(d,T,M,(3.68,),key=pick(T,[(3.5,'semmfloor'),(3.78,'semmdes')]),semm=-1.5+4.6*ez(T,3.66,.25),lean=1.*ez(T,3.66,.35))]
S2b=[lambda d,T,M:clasp(d,T,M,(6.0,8.95),key=pick(T,[(4.5,'semmdes'),(7.6,'semmtop'),(8.9,'semmfloor')]),semm=2.4+1.6*ez(T,7.55,.3)-3.4*ez(T,8.85,.35),lean=.6),lambda d,T,M:trio(d,T,M,((),(),(5.5,7.35)),'d',des=-2.5*ez(T,4.8,.3)+2.2*bit(T,6.3,.25,.35,.3)-1.8*bit(T,7.3,.25,.5,.3))]
def s_comes(t):
    """nobody has asked him that. he looks at his own board"""
    T=t+9.15;k=ez(t,-.4,4);cam=(3010-70*k,1210,2050-140*k,-9+2*k,540);d=WL.view(cam,2700,0,0,.92);s=1.10*(1+.04*k)
    q=semm4(T,sc_(s,1545,560,1420,640),head=-3+4*ez(T,9.2,.4)-2.4*bit(T,10.6,.3,.5,.4),key=pick(T,[(9.1,'semmdown'),(9.5,None),(11.85,'semmdown')]),bl=(9.44,11.8));return finish(motes(put(d,q),T,.35,16,22),t)
_w0=12.7
def _col_at(T):
    u=T-_w0;return ez(u,1.12,.36)+2*ez(u,2.62,1.15)+ez(u,4.2,.42)+ez(u,5.1,.40)
def s_read(t):
    """his finger along the months, and we go with him"""
    T=t+12.3;c=_col_at(T);x=COLX(c);u=T-_w0;k=ez(t,-.5,9);v=abs(_col_at(T+.05)-_col_at(T-.05))*10
    cam=(x-360,1130+BRE(T),1330+60*math.sin(min(1,v)*1.57),13+1.5*k,520);d=WL.view(cam,x,0,0,.92);tap=sum(bit(u,a,.09,.03,.14) for a in(.04,1.46,4.66,5.52));f=atwall(cam,(x-6,1015+7*math.sin(T*2.3)+16*min(1,v)));f=f+np.array([-13*(1-min(1,tap)),6*(1-min(1,tap))])
    b=-11*abs(math.sin(math.pi*c*1.5))*min(1,v);s=1.34;q=des4(T,aim(s,(738,226),f+np.array([0,b*.0])),sh=1.2*math.sin(T*1.9)+2.*math.sin(math.pi*c)*min(1,v),wr=-9*tap,lean=1.5*min(1,v)-1.*bit(u,6.6,.25,.5,.4),head=1.5*min(1,v)-3.2*ez(u,6.35,.3),bl=(13.9,17.0,18.95))
    return finish(motes(put(d,q,46,20),T,.35,16,23),t)
def s_winter(t):
    T=t+20.35;k=ez(t,-.4,4);cam=(3330-30*k,1190,1720-90*k,-6,535);d=WL.view(cam,3000,0,0,.92);s=1.36*(1+.04*k)
    q=semm4(T,sc_(s,1545,470,1330,560),head=2.*bit(T,20.7,.25,.5,.3)-2.6*ez(T,21.9,.4)+1.8*ez(T,23.4,.4),lean=.8*bit(T,20.65,.2,.6,.4),key=pick(T,[(20.3,None),(21.95,'semmout'),(23.45,'semmdown')]),bl=(21.9,23.4));return finish(motes(put(d,q),T,.35,16,24),t)
def _edge(l):
    h,w=WL.SH.shape[:2];return np.array([WL.BX+WL.PX,WL.BY+WL.PY+h-2*l*h],float)
DBG=0
def s_lift(t):
    T=t+24.2;l=.175*ez(T,25.72,.6);k=ez(t,-.3,2.5);cam=(3090+40*k,1720-190*ez(T,25.7,.7),1560,3,560);d=WL.view(cam,3250,0,l,.92);g=_edge(l);f=atwall(cam,(g[0]+40,g[1]-10));r=ez(T,24.95,.42)
    # his hand goes to the corner, pinches it, and goes up with it
    hold=np.array(f);rest=np.array([800.,1065.]);p=hold;s=1.22;up=ez(T,25.75,.62);sh=34*(1-r)+16*r-34*up;
    base=np.array([522-8*k,850-26*up]);S=np.array([1072,545.]);el=np.array([1160,500.]);wr=np.array([1287,280.]);L1=np.hypot(*(el-S))*s;L2=np.hypot(*(wr-el))*s
    M=aim(s,(980,640),base);sp=(M@np.array([1072,545,1]))[:2];v=p-sp;D_=min(np.hypot(*v),(L1+L2)*.995);v=v/np.hypot(*v)*D_;ca=(L1*L1+D_*D_-L2*L2)/(2*L1*D_);a1=math.atan2(v[1],v[0])+math.acos(max(-1,min(1,ca)));ex=np.array([math.cos(a1),math.sin(a1)])*L1;a2=math.atan2(v[1]-ex[1],v[0]-ex[0])
    d1=math.degrees(a1)-math.degrees(math.atan2(el[1]-S[1],el[0]-S[0]));d2=math.degrees(a2)-math.degrees(math.atan2(wr[1]-el[1],wr[0]-el[0]));e_=d2-d1;d1,e_=66+(d1-66)*r,60+(e_-60)*r;q=jayd(T,M,sh=d1,el=e_,wr=12*(1-r),head=-3*ez(T,24.4,.3)-4*up,lean=.8*r,bl=(24.5,))
    if DBG:print(round(T,2),round(d1),round(e_))
    return finish(motes(put(d,q),T,.35,16,25),t)
def s_april(t):
    """fifty-seven"""
    T=t+26.35;l=2. if t>1.02 else .20+.80*ez(t,-.12,1.12);k=ez(t,.05,1.1);cam=(3400-40*k,1560-520*k,1250+90*ez(t,.9,1.6),-4,540);d=WL.view(cam,3420,0,l,.92);return finish(motes(d,T,.35,16,26),t)
def s_quiet(t):
    T=t+28.75;k=ez(t,-.4,3.2);cam=(3560,1150,1500-90*k,-8,535);d=WL.view(cam,3300,0,2.,.86);s=1.72*(1+.05*k)
    q=semm4(T,sc_(s,1530,330,1120,470),head=-1.5+2.5*bit(T,29.3,.35,.8,.4),key=pick(T,[(28.7,'semmdown'),(29.35,'semmout'),(30.55,'semmdown')]),bl=(29.3,30.5));return finish(motes(put(d,q),T,.35,16,27),t)
S8=[lambda d,T,M:clasp(d,T,M,(32.55,34.65),key=pick(T,[(31.0,'semmfloor'),(32.0,'semmdes'),(34.0,'semmfloor')]),semm=2.6*ez(T,31.95,.3)-3.*ez(T,33.95,.35),lean=.6*ez(T,31.95,.4)),lambda d,T,M:trio(d,T,M,((),(),(32.6,)),'d',des=-2.4*ez(T,31.3,.25)+2.2*ez(T,33.6,.4))]
S9=[lambda d,T,M:trio(d,T,M,((),(),(35.55,37.0,38.9)),'d',des=3.*ez(T,34.9,.35)-5.2*ez(T,35.95,.45)+2.4*bit(T,38.6,.25,.4,.3),keys=['desaway'] if 35.6<T<36.0 or T<34.0 else [])]
def s_three(t):
    T=t+39.4;k=ez(t,-.4,6.5);cam=(2760+80*k,1200,2350-170*k,0,500);d=WL.view(cam,2700,0,2.,.92);s=1.13*(1+.04*k);M=sc_(s,960,560,930,730)
    qd=desd(T,M@np.array([[1,0,214],[0,1,0],[0,0,1.]]),sh=52,el=40,wr=4,head=4+1.5*bit(T,42.6,.3,.5),lean=1.,bl=(40.4,42.55))
    im=CRo.im([mo('jay',T),blink('jay',T,(41.3,44.6))]);tj=rot((975,770),.6*_nn(T,1.5,1)+1.*bit(T,43.0,.2,.8,.4),(975,770-2*_nn(T,1.7)));hj=rot((990,380),1.2*_nn(T,1.2,2)-1.5+3.*ez(T,42.95,.25)-1.*ez(T,44.4,.4)+1.2*_nn(T,2.7)*said('jay',T),tj[0]@np.array([990,380.])+tj[1]);q_=.96;qj=CJo.draw([ID_,tj,hj,hj,tj],M@np.array([[q_,0,1010-q_*990],[0,q_,505-q_*385],[0,0,1.]]),im)
    qs=semm4(T,M,head=1.4*bit(T,39.8,.2,.5)-2.8*ez(T,41.0,.35)+2.6*ez(T,44.5,.4),lean=.7*bit(T,39.75,.2,.6,.4),key=pick(T,[(39.3,None),(40.95,'semmdown'),(42.95,None),(44.62,'semmout')]),bl=(40.9,44.55))
    for q in(qd,qj,qs):d=put(d,q,22,11)
    return finish(motes(d,T,.35,16,28),t,ez(t,5.75,.42))
S4=[(0,3.6,s_wide),(3.6,1.0,office(3.6,1.9,942,350,3,S2a,X=900)),(4.6,4.55,office(4.6,1.55,1225,400,8,S2b)),(9.15,3.15,s_comes),(12.3,8.05,s_read),(20.35,3.85,s_winter),(24.2,2.15,s_lift),(26.35,2.4,s_april),(28.75,2.25,s_quiet),(31.,3.85,office(31.,1.55,1225,400,7,S8)),(34.85,4.55,office(34.85,2.05,1500,330,7,S9,X=960,Y=480)),(39.4,6.2,s_three)]
def frame(T):
    for a,n,f in S4:
        if T<a+n-1e-6:return f(T-a)
    return s_three(6.15)
