"""drawings of 27 Dec, midnight: the priest's walk, the microscope slide, 'show me one', the phone. loaded into ep1s3's namespace"""
# ---------------- the priest: three drawn steps, the planted foot pinned to the floor
_PC=[(375,308),(960,305),(1559,308)];_PX=[(60,700),(735,1262),(1262,1880)]
def _pfig(src,i):
    c=_PC[i];o=np.zeros((1080,900,4),np.uint8);a,b=_PX[i];dx=400-c[0];q=src[:,a:b];x=a+dx;o[:,max(0,x):min(900,x+b-a)]=q[:,max(0,-x):max(0,-x)+min(900,x+b-a)-max(0,x)]
    n,l,st,_=cv2.connectedComponentsWithStats((o[...,3]>8).astype(np.uint8));o[~np.isin(l,[k for k in range(1,n) if st[k,4]>1500])]=0;return o
_pw,_pt=rd('priestwalk'),rd('priestwalk-talk');_pm=np.zeros(_pt.shape[:2],np.uint8)
for c in _PC:cv2.ellipse(_pm,(c[0]+46,c[1]-42),(36,28),0,0,360,255,-1)
_k=cv2.GaussianBlur(_pm,(0,0),3)[...,None]/255.;_pn=(_pt*(1-_k)+_pw*_k).astype(np.uint8)
# in the walker's own frame the collar is always at (400,308). feet: (planted front, back), measured on the drawings
_PF=[dict(f=[(512,985),(590,960)],b=[(145,985),(235,1010)]),dict(f=[(470,985),(410,960)] and [(310,1010),(400,1022)],b=[(395,960),(450,985)]),dict(f=[(480,995),(590,965)],b=[(150,985),(235,1005)])]
_pb=lambda i:[((400,560),(400,330)),((400,240),(400,90)),((250,340),(230,560)),((230,600),(235,680)),((470,430),(560,470)),((560,410),(600,520)),((330,640),(450,640)),((_PF[i]['f'][0]),(_PF[i]['f'][1])),((_PF[i]['b'][0]),(_PF[i]['b'][1]))]
_mkp=lambda src:[Skin(grade(_pfig(src,i),**PRG),_pb(i),sig=44,step=26) for i in range(3)]
PWb,PWn=_mkp(_pw),_mkp(_pn);PWo=[pmul(grade(_pfig(_pt,i),**PRG)) for i in range(3)];STEP=350.
def walker(d,p,M,bell=True,ring=0,open_=False,nod=0,still=0,T=0):
    """p: steps taken, a smooth number. M puts the walker's frame (collar 400,308; floor 1025) in the picture, already carried along by STEP*p"""
    i=int(math.floor(p));u=p-i;A=0 if i%2==0 else 2;B=2-A;I=ID_;tr=lambda x,y:(np.eye(2),np.array([x,y],float))
    if still:g=1;pl=tr(0,0);ot=tr(0,6)
    elif u<.30:
        g=A;v=u/.30;h=_PF[g]['f'][0];r=rot(h,16*min(1,v*2.2));pl=(r[0],r[1]+np.array([-STEP*u,0]));ot=tr(-STEP*min(u,.12)-STEP*max(0,u-.12)*.15,-46*max(0,(u-.12)/.18)**1.3)
    elif u<.80:g=1;pl=tr(-STEP*u+196,0);ot=tr(230*(u-.56),-8)
    else:
        g=B;v=(1-u)/.20;pl=tr(STEP*(1-u),0);ot=tr(-60*v,-26*v)
    bob=(-15*math.sin(math.pi*u)**2+9*max(0,1-u/.22)*min(1,u/.08))*(not still)+(2.*math.sin(T*1.9) if still else 0);sw=.0 if still else math.cos(2*math.pi*(p/2));t=rot((400,600),.8*sw,(400,600+bob));P=lambda q:t[0]@np.array(q,float)+t[1]
    h=rot((400,270),nod-.7*sw+2.2*math.sin(2*math.pi*(u-.18))*(not still),P((400,270)));la=rot((250,340),(9 if A==0 else 5)*sw+2.5*math.sin(p*2.1),P((250,340)));ra=rot((470,430),1.5*sw+.25*ring,P((470,430)));w=(548,428);ha=rot(w,ring,ra[0]@np.array(w,float)+ra[1]);hip=tr(.35*pl[1][0] if not still else 0,bob*.5)
    S=(PWb if bell else PWn)[g];return over(d,S.draw([t,h,la,la,ra,ha,hip,pl,ot],M,PWo[g] if open_ else S.pm if hasattr(S,'pm') else None))
def c3(t):
    """what he means: the ward at night, a black hat, a bell"""
    T=t+16.;k=t/3.6;cam=(-.62+.66*k,-.10,2.7+.30*k,1.05,960,262);d=HALL.draw(cam,b=0,dark=.46);d=cv2.merge([cv2.convertScaleAbs(d[...,0],alpha=1.18),d[...,1],cv2.convertScaleAbs(d[...,2],alpha=.80)]);d=glow(d,1500,330,620,.16*flick(t),(90,170,255))
    p=(t+.59)/.74;hu=.98;X=-1.52+.352*p;M,s,x,y=at(HALL,cam,X,5.0,hu,985,400,1025);u=p%1;rg=17*math.sin(2*math.pi*(p*1.-.05))
    d=settle_floor(d,x,y,s);d=walker(d,p,M,ring=rg,T=T);d=fog(d,t,.25,800);return finish(d,t,max(1-ez(t,0,.18),0)*.6)
def settle_floor(d,x,y,s):
    m=np.zeros((H//4,W//4),np.uint8);cv2.ellipse(m,(int(x/4),int((y-4)/4)),(max(1,int(230*s/4)),max(1,int(34*s/4))),0,0,360,255,-1,cv2.LINE_AA);m=cv2.resize(cv2.GaussianBlur(m,(0,0),1.2),(W,H));return cv2.multiply(d,cv2.merge([cv2.convertScaleAbs(m,alpha=-.42,beta=0)]*3),scale=1/255.) if 0 else (d*(1-.40*m[...,None]/255.)).astype(np.uint8)
def c4(t):
    T=t+27.0;d=cv2.convertScaleAbs(_DW,alpha=.92);x0=float(_dp([(194,300)])[0,0]);tw=.62
    # three steps in, stop, 'ding', three steps out
    s=.80;q=STEP*s;n0=t/tw;stop=3.;p=min(n0,stop);go=max(0,t-3.15)
    e=lambda v:v*v*(3-2*v)
    if n0>stop-1 and n0<stop+.12:v=min(1,(n0-stop+1)/1.12);p=stop-1+.56+.44*0 if 0 else stop-1+.56*(1-(1-v)**2)
    pe=stop-1+.56;p=min(p,pe);still=p>=pe-1e-6 and go==0
    if go>0:p=pe+(go/tw)*min(1,go/.35)
    x=x0+(p-pe)*q-58*ez(t,1.5,.5)*(1-ez(t,3.0,.45));M=np.array([[s,0,x-400*s],[0,s,1190-1025*s]],float)
    B=walker(d.copy(),p,M,bell=False,ring=15*math.sin((t-2.35)*2*math.pi/.30)*(2.35<t<2.95),open_=mo('priest',T) is not None,nod=3*bit(t,2.3,.12,.35,.3),still=0,T=T)
    m=_dm[...,None].astype(np.uint16);d=((B*m+d*(255-m))//255).astype(np.uint8);d=motes(d,T,.4,16,3);z=1+.02*ez(t,0,4.4);d=cv2.warpAffine(d,np.float32([[z,0,960-960*z],[0,z,540-540*z]]),(W,H));return finish(d,t)
# ---------------- he slides the microscope over
_sl=rd('slide');_dk=_sl[948:1080].copy();_row=np.median(_dk[:,1060:1390],1)[:,None].repeat(1920,1);_fm=np.zeros((132,1920),np.float32)
for a_,b_ in((292,452),(556,690),(716,1032),(1424,1604)):_fm[:,a_:b_]=1
_fm=cv2.blur(_fm,(41,1))[...,None];_dk=(_dk*(1-_fm)+_row*_fm).astype(np.uint8)
_ks=1.4545;_bp=lambda P:np.round(np.array(P)*_ks).astype(np.int32)
_m=np.zeros((1080,1920),np.uint8);_m[:948,690:]=255;cv2.fillPoly(_m,[_bp([(501,640),(501,660),(508,668),(527,674),(527,690),(545,694),(640,684),(668,684),(699,676),(700,640)]),_bp([(985,640),(988,676),(1000,686),(1052,690),(1078,664),(1098,640)])],255,cv2.LINE_AA)
_S=_sl.copy();_S[...,3]=cv2.min(_S[...,3],_m);_J=_sl.copy();_J[:948,690:]=0;_J[948:,696:]=0;_J[948:]=_J[948:]*0;_hn=np.zeros((1080,1920),np.uint8);cv2.fillPoly(_hn,[_bp([(205,640),(228,672),(262,686),(296,684),(308,664),(302,645),(255,630)]),_bp([(385,640),(392,660),(428,670),(470,660),(468,648),(425,628)])],255,cv2.LINE_AA)
_J[948:]=_sl[948:];_J[...,3]=np.where(np.arange(1080)[:,None]>=948,cv2.min(_sl[...,3],_hn),_J[...,3])
_dg=np.zeros((1080,1920,4),np.uint8);_dg[948:]=_dk;_dg[948:,:,3]=255;DKg=pmul(grade(_dg,**IN));SLs=Skin(grade(_S,**IN),[((1450,940),(1440,480)),((1360,330),(1360,140)),((830,1000),(930,480)),((1060,740),(1190,725)),((1470,980),(1560,980)),((930,560),(1000,440)),((1450,860),(1540,900))],sig=52,step=22);SLb=pmul(grade(shut(_S,[(1280,318,22,15,1330,270),(1352,310,27,17,1330,270)]),**IN))
_jr=_J;JLs=Skin(grade(_jr,**IN),[((400,930),(400,600)),((455,440),(455,290)),((330,975),(420,985)),((580,960),(660,955))],sig=60,step=26);JLb=pmul(grade(shut(_jr,[(479,477,24,20,470,545),(553,480,17,18,470,545)]),**IN))
def slide(t):
    T=t+43.7;k=ez(t,-.4,7);s=1.02+.05*k;M=sc_(s,960-20*k,540-10*k);d=roomB(T,k,cam=(.12,.02,.75+.08*k,1.06,960,540));n=lambda f,p=0:math.sin(T*f+p);v=min(1,max(0,(t-.02)/.62));g=1-(1-v)**3;off=330*(1-g)
    d=over(d,cv2.warpAffine(DKg,M,(W,H),flags=cv2.INTER_AREA));off=118*(1-g);tr=(np.eye(2),np.array([off,-3.*math.sin(math.pi*g)]));b=rot((1500,985),3.4*(1-g)+.4*n(1.5));P_=lambda q:b[0]@np.array(q,float)+b[1];h=rot((1360,340),.8*n(1.2)-2*bit(T,44.75,.2,.4)-2.5*(1-g),P_((1360,340.)));el=P_((1290,690));wr=np.array([1010+off,735.]);a0=math.degrees(math.atan2(735-690,1010-1290));fa=rot((1010,735),(math.degrees(math.atan2(wr[1]-el[1],wr[0]-el[0]))-a0+180)%360-180,wr)
    lk=ez(T,44.35,.45);tj=rot((400,930),.4*n(1.6)+3.4*lk+1.4*bit(T,43.75,.2,.2,.3));hj=rot((455,450),.9*n(1.3)-3*(1-g)+6*lk,tj[0]@np.array([455,450.])+tj[1])
    d=over(d,JLs.draw([tj,hj,ID_,ID_],M,JLb if blink('jay',T,(44.3,)) else None));d=over(d,SLs.draw([b,h,tr,fa,ID_,tr,ID_],M,SLb if blink('semm',T,(44.62,)) else None));d=motes(d,T,.4,18,9);return finish(d,t)
# ---------------- 'show me one'
SH=Cast('showme',IN,dict(semm=((860,350,122,70),(919,382),17)),dict(semm=[(885,280,17,14,912,310),(951,283,25,16,912,310)]))
SHs=Skin(SH.g,[((960,940),(960,560)),((945,360),(945,150)),((700,610),(770,660)),((560,560),(690,560)),((880,590),(1000,650)),((745,560),(850,590)),((1130,640),(1130,480)),((880,1070),(1050,1070))],sig=46,step=24)
def showme(d,T,M,bl=()):
    n=lambda f,p=0:math.sin(T*f+p);M=M@np.array([[1,0,70],[0,1,0],[0,0,1.]]);t=rot((960,940),.5*n(1.4)-1.*ez(T,40.65,.3));P=lambda q:t[0]@np.array(q,float)+t[1];h=rot((945,370),1.1*n(1.1)+1.3*math.sin(T*2.7)*said('semm',T)-2*ez(T,41.7,.4),P((945,370)));up=22*(1-ez(T,40.5,.3));a=rot((770,680),1.*n(1.7)+up*.5,P((770,680)));tap=bit(T,40.98,.07,.03,.10)+bit(T,41.28,.07,.03,.12);f=rot((1000,670),-5*tap+3+.6*n(1.5),P((1000,670)));I=(t[0],t[1])
    return over(d,SHs.draw([t,h,a,a,f,f,t,ID_],M,SH.im([mo('semm',T),blink('semm',T,bl)])))
# ---------------- the phone goes up
_jp=rd('jayphone');JPg=grade(_jp,**IN);JPs=Skin(JPg,[((560,1070),(520,560)),((545,400),(545,150)),((340,640),(345,1000)),((690,540),(790,580)),((830,610),(920,470)),((905,440),(915,280)),((655,190),(655,420)),((600,440),(480,480)),((400,130),(400,420))],sig=36,step=20)
_scr=np.float32([(873,276),(947,277),(927,408),(857,402)]);_lst=cv2.resize(_w2[760:1330,1360:2660],(260,456)) if 0 else cv2.resize(_w2[560:1360,1420:1880],(260,456),interpolation=cv2.INTER_AREA)
def _screen(im,_lst):
    o=im.copy();m=np.zeros(o.shape[:2],np.uint8);cv2.fillPoly(m,[np.round(_scr).astype(np.int32)],255,cv2.LINE_AA);th=(o[...,2].astype(int)-o[...,0]>45);m[cv2.dilate(th.astype(np.uint8),np.ones((5,5),np.uint8))>0]=0;w=cv2.warpPerspective(_lst,cv2.getPerspectiveTransform(np.float32([(0,0),(260,0),(260,456),(0,456)]),_scr),(o.shape[1],o.shape[0]));k=m[...,None]/255.;o[...,:3]=(o[...,:3]*(1-k)+np.minimum(255,w*1.08)*k).astype(np.uint8);return o
_jpp=pmul(JPg)
def _shot(u):
    y=int(560+520*(1-u));x=int(1420+300*(1-u));a=cv2.resize(OFsrc[y:y+800,x:x+460],(260,456),interpolation=cv2.INTER_AREA);return cv2.GaussianBlur(a,(0,0),.6+5*(1-u)) if u<.97 else a
OFsrc=_w2
def phone(t):
    T=t+53.1;k=ez(t,-.3,2.6);d=OFB.draw((-.20+.03*k,-.16,1.15+.06*k,1.,960,540),b=.0,dark=.96);s=1.18;M=np.array([[s,0,-120],[0,s,-40+6*math.sin(T*1.8)]],float);u=ez(t,.05,.48);ov=math.exp(-max(0,t-.5)*8)*math.sin(max(0,t-.5)*22)*2.5;th=58*(1-u)+ov;tb=rot((560,1070),.4*math.sin(T*1.5));P=lambda q,b:b[0]@np.array(q,float)+b[1];h=rot((545,410),-2+3*u+.6*math.sin(T*1.2),P((545,410),tb));up=rot((690,520),th*.45,P((690,520),tb));fo=rot((830,630),th*1.35,P((830,630),up));ha=rot((905,450),th*.9-2.5*bit(t,1.25,.05,.03,.1),P((905,450),fo))
    d=over(d,JPs.draw([tb,h,tb,up,fo,ha,h,h,h],M,_screen(_jpp,_shot(ez(t,.25,.75)))));d=motes(d,T,.4,16,2);return finish(d,t)
