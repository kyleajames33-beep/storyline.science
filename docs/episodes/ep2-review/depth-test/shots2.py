from shots import *
from shots import _of
from man import *
Zm=1920/1320
z=lambda P:[(x*Zm,y*Zm) for x,y in P]
NG=dict(side=-1,k=.62,amb=(.74,.54,.44),spread=1.)
I2=np.array([[1,0,0],[0,1,0]],float)
def pl(ax,ay,x,y,s,r=0,fl=0):
    c,q=math.cos(math.radians(r))*s,math.sin(math.radians(r))*s;A=np.array([[-c if fl else c,-q],[-q if fl else q,c]]);return np.c_[A,np.array([x,y])-A@np.array([ax,ay])]
ID=(np.eye(2),np.zeros(2))
def hole(im,P):
    m=np.zeros(im.shape[:2],np.uint8);cv2.fillPoly(m,[np.round(np.array(P)).astype(np.int32)],255,cv2.LINE_AA);o=im.copy();o[...,3]=cv2.min(o[...,3],255-m);return o
# ------------------------------------------------------------------ A  water into his hands, up, down the hatch
CA=rd('catch');ap=z([(490,575),(535,500),(640,512),(700,543),(742,528),(832,530),(893,570),(1090,553),(1190,600),(1200,690),(1150,724),(1000,716),(885,676),(800,722),(700,694),(600,680),(530,640)])
G1=grade(CA,**NG);cat=Skin(poly(G1,ap),[(z([(1165,650)])[0],z([(860,620)])[0]),(z([(860,620)])[0],z([(560,590)])[0])],sig=60,step=30)
mk=np.zeros(CA.shape[:2],np.uint8);cv2.fillPoly(mk,[np.round(np.array(ap)).astype(np.int32)],255);mk=cv2.dilate(mk,np.ones((9,9),np.uint8));sm=cv2.resize(cv2.inpaint(cv2.resize(G1[...,:3],None,fx=.25,fy=.25,interpolation=cv2.INTER_AREA),(cv2.resize(cv2.max(mk,(G1[...,3]<200).astype(np.uint8)*255),None,fx=.25,fy=.25)>0).astype(np.uint8),4,cv2.INPAINT_TELEA),(W,H));CB=G1.copy();CB[...,:3]=np.where(mk[...,None]>0,sm,CB[...,:3]);hh=np.zeros_like(mk);cv2.fillPoly(hh,[np.array(z([(480,480),(700,480),(712,600),(850,690),(890,760),(480,760)]),np.int32)],255);CB[...,3]=np.where((mk>0)&(hh>0),0,CB[...,3]);DK_=grade(rd('d-man'),**NG);dm=np.zeros_like(mk);cv2.fillPoly(dm,[np.array(z([(872,560),(935,566),(1000,600),(1080,690),(1120,757),(872,757)]),np.int32)],255);dm=cv2.min(dm,mk);CB=np.where(dm[...,None]>0,DK_,CB);lm=np.zeros_like(mk);cv2.fillPoly(lm,[np.array([(0,640),(1010,640),(1075,770),(1180,800),(1275,815),(1290,1080),(0,1080)],np.int32)],255);CB[...,3]=np.where((lm>0)&(mk>0),0,CB[...,3])
cbS=Skin(CB,[((1850,1000),(1750,560)),((1480,600),(1240,240))],sig=90,step=34);DM=Skin(grade(rd('d-man'),**NG),[((1860,1040),(1760,560)),((1500,640),(1210,330)),((1480,820),(1130,640))],sig=100,step=34)
CSH=lids(G1,[]);RAISE=(1.42,.46)
def a1(t):
    k=ez(t,0,4);cam=(0,.0,6.5+.4*k,1.5,1120,560);d=ST.draw(cam,b=15,dark=.62);d=ST.drawLamp(d,cam,t,b=15);d=fog(d,t,.35,700);up=ez(t,*RAISE)
    zz=1.05+.05*k;lx,ly=-20*k+2+800*zz,520+(706-540)*zz;run=ez(t,.18,.2)*(1-ez(t,1.12,.25));off=0;s=1.07+.02*k;P=pl(1750,1080,1744+off,1100+3*math.sin(t*20)*run,s)
    if up<.62:
        d=over(d,cbS.draw([ID,rot((1500,640),3*up)],P));dip=7*run;v=np.array([215*up,-205*up-46*math.sin(up*math.pi)+dip]);E0,H0,T0=[np.array(q) for q in z([(1165,650),(860,620),(560,590)])];r=12*up;d_=T0-H0;c,q=math.cos(math.radians(r)),math.sin(math.radians(r));d_=np.array([c*d_[0]-q*d_[1],q*d_[0]+c*d_[1]]);El=E0+np.array([10,-20])*up
        hx,hy=(P@np.array([*(z([(615,585)])[0]+v),1]));S=stream(d,lx,ly,hy+20,46,t,run);d=over(d,S);d=over(d,cat.draw([aff(E0,H0,El,H0+v),aff(H0,T0,H0+v,H0+v+d_)],P))
        if run>.2:d=splash(d,lx,hy+14,36,t,run)
    else:
        u=t-RAISE[0]-RAISE[1];rem=(1-up);til=11*ez(u,.0,1.1);g=1.5*max(0,math.sin(u*2*math.pi*1.7))*(u<1.35);R=rot((1540,680),til+g);R2=rot((1540,680),til+g*.4-7*rem,(1540-30*rem,680-6*g+95*rem));d=over(d,DM.draw([rot((1850,1080),1.2*til/11),R,R2],P));q=P@np.array([1060,900,1]);d=drops(d,q[0]+10,q[1]-60,1200,t,.5,6)
    p=sp('d-pump',side=1,k=.8,amb=(.62,.46,.38),rim=1.2);d=put(d,p,0,540,2-20*k,520,zz)
    if run<.05 and t>1:d=drops(d,lx,ly,1200,t,.8,9)
    return finish(d,t,1-ez(t,.10,.45))
# ------------------------------------------------------------------ B  rooftops: he drinks, Des waits his turn
GS=dict(amb=(.55,.55,.60),side=-1,k=.75,rim=.7);AM=Skin(grade(rd('a-man'),**GS),[((640,1000),(690,790)),((780,720),(520,300))],sig=70,step=30);AD=Skin(grade(rd('a-des'),**GS),[((1240,1010),(1275,720)),((1290,660),(1310,400)),((1300,300),(1400,120)),((1475,800),(1470,980))],sig=48,step=26)
_o=over
def a2(t):
    # same picture as before, with living people instead of still ones
    global over
    k=ez(t,-1.6,6.2);zq=1.02+.62*k;s=.150*zq
    def fig(d,sp_,ax,ay,x,y,sc,rot=0,fl=0,b=0,o=1.,sy=1.):
        rot_=rot;rot=globals()["rot"]
        if sp_ is MA:
            u=-7*ez(t,1.7,.5)*0+2.2*math.sin(t*5.2)*(t<1.9)+9*ez(t,2.0,.5);return over(d,AM.draw([ID,rot((720,800),u)],pl(ax,ay,x,y,sc)))
        if sp_ is DA:
            w=2.4*math.sin(t*2.3);T1=rot((1275,730),w);lk=-7*ez(t,.8,.3)*(1-ez(t,1.7,.3))+5*ez(t,2.1,.3);hd=rot((1310,330),lk,T1[0]@np.array([1310,330])+T1[1]);kt=rot((1480,790),9*math.sin(t*2.3+.9),T1[0]@np.array([1480,790])+T1[1]);return over(d,AD.draw([ID,T1,hd,kt],pl(ax,ay,x,y,sc)))
        return _put(d,sp_,ax,ay,x,y,sc,rot_,fl,b,o,sy)
    import shots;_put=shots.put;shots.put=fig
    try:return shots.s2(t)
    finally:shots.put=_put
MA=sp('a-man',amb=(.55,.55,.60),side=-1,k=.75,rim=.7);DA=sp('a-des',amb=(.55,.55,.60),side=-1,k=.75,rim=.7)
# ------------------------------------------------------------------ C  a proper wipe; Des lifts his kettle: me next?
WI=grade(rd('w-all'),**NG);WN=grade(rd('wipe-noarm'),**NG);kw=1.0275
wa=z([(850,300),(880,262),(960,258),(1015,290),(1048,312),(1105,325),(1180,318),(1310,395),(1322,470),(1295,548),(1185,552),(1165,575),(1112,500),(1085,432),(1000,374),(955,364),(905,380),(865,350)])
# only skin and sleeve of that arm, not the chin or scarf it covers
El,Wr,Tp=[np.array(q,float) for q in((1859,691),(1468,476),(1287,470))]
_fa=[(1250,452),(1258,439),(1275,419),(1300,400),(1340,394),(1375,387),(1395,386),(1420,397),(1485,429),(1530,451),(1570,469),(1620,491),(1680,511),(1735,523),(1757,533),(1800,530),(1830,544),(1852,552),(1868,566),(1880,596),(1901,640),(1901,700),(1888,723),(1860,753),(1830,776),(1795,788),(1760,785),(1735,787),(1716,772),(1690,746),(1672,719),(1640,696),(1598,653),(1560,613),(1525,574),(1478,534),(1460,536),(1425,531),(1395,506),(1380,494),(1355,503),(1345,521),(1337,537),(1322,542),(1312,536),(1300,534),(1286,529),(1280,517),(1268,513),(1268,490),(1272,470),(1262,469),(1250,458)]
_ua=[(1638,500),(1655,485),(1680,476),(1710,479),(1740,496),(1757,514),(1780,517),(1800,530),(1830,544),(1868,566),(1880,596),(1901,640),(1901,700),(1888,723),(1860,753),(1830,776),(1795,788),(1716,786),(1702,811),(1685,826),(1665,823),(1640,801),(1615,756),(1600,701),(1598,655)]
_ws=rd('w-all');_n0={**NG,'rim':0.};wam=poly(grade(_ws,**_n0),_fa);ARM=Skin(wam,[(El,Wr),(Wr,Tp)],sig=48,step=24)
_us=_ws.copy();_ih=np.zeros(_us.shape[:2],np.uint8);cv2.fillPoly(_ih,[np.array([(1630,505),(1760,526),(1826,556),(1860,600),(1880,650),(1880,700),(1850,745),(1795,772),(1716,768),(1672,712),(1606,652)],np.int32)],255);_us[...,:3]=np.where(_ih[...,None]>0,(np.median(_ws[735:750,1640:1655,:3].reshape(-1,3),0)*.35+np.median(_ws[488:498,1675:1690,:3].reshape(-1,3),0)*.65).astype(np.uint8),_us[...,:3]);_us[...,3]=np.where(_ih>0,255,_us[...,3]);cv2.polylines(_us,[np.array([(1642,498),(1622,545),(1606,600),(1602,655)],np.int32)],False,(20,24,36,255),7,cv2.LINE_AA);UAR=Sp(poly(grade(_us,**_n0),_ua))
mnn=np.zeros(WN.shape[:2],np.uint8);cv2.fillPoly(mnn,[np.array([(880,0),(1920,0),(1920,1080),(640,1080),(700,800),(700,740),(860,740),(912,715),(918,660),(890,600),(880,560)],np.int32)],255,cv2.LINE_AA);_b=rd('wipe-noarm');_b[...,3]=cv2.min(_b[...,3],mnn);_ed=np.zeros_like(mnn);cv2.polylines(_ed,[np.array([(700,740),(860,740),(912,715),(918,660),(890,600),(880,560)],np.int32)],False,255,22);_rg=np.zeros_like(mnn);cv2.fillPoly(_rg,[np.array([(770,490),(886,597),(930,640),(925,744),(800,744),(740,690)],np.int32)],255);_sk=np.median(_ws*0+rd('wipe-noarm'),axis=(0,1))*0+np.array([*np.median(rd('wipe-noarm')[640:700,926:936,:3].reshape(-1,3),0),255]);_b[738:760,690:800,3]=0;_f=(_rg>0)&((_b[...,3]<128)|(_ed>0));_b[_f]=_sk.astype(np.uint8);cv2.line(_b,(770,488),(888,596),(20,24,36,255),9,cv2.LINE_AA);WMN=grade(_b,**NG)
hp=[(545,410),(700,398),(800,420),(806,478),(770,478),(730,486),(700,478),(650,508),(610,520),(570,508),(540,480)];hm=np.zeros(WN.shape[:2],np.uint8);cv2.fillPoly(hm,[np.array(hp,np.int32)],255,cv2.LINE_AA);r0=rd('wipe-noarm');skn=cv2.dilate(((r0[...,2].astype(int)-r0[...,0]>78)*255).astype(np.uint8),np.ones((7,7),np.uint8));WHN=WN.copy();WHN[...,3]=cv2.GaussianBlur(cv2.min(cv2.min(WN[...,3],hm),skn),(0,0),.8)
EW=[(1303,287,16,19),(1415,288,18,19)];BOD=Skin(WMN,[((1400,1080),(1400,640)),((1400,500),(1410,150))],sig=70,step=34);_c=np.median(WMN[236:246,1354:1366,:3].reshape(-1,3),0)*.95;_ws2=eyes(WMN,[(1300,287,24,21),(1410,288,28,21)],0,0,1.,tuple(float(v) for v in _c))
for _x,_r in((1300,21),(1410,25)):cv2.ellipse(_ws2,(_x,292),(_r+4,24),0,0,360,(*[float(v) for v in _c],255),6,cv2.LINE_AA);cv2.ellipse(_ws2,(_x,288),(_r,11),0,8,172,(16,16,24,255),4,cv2.LINE_AA)
WMsh=pmul(_ws2);WHS=Sp(WHN)
NP=Sp(poly(WN,[(0,0),(930,0),(930,430),(838,440),(832,470),(856,510),(876,560),(890,610),(897,650),(908,660),(919,675),(921,692),(915,712),(900,726),(860,739),(800,748),(760,760),(520,760),(520,1080),(0,1080)]))
DL=Skin(grade(rd('deslow'),side=-1,k=.65,spread=1.,**NIGHT),[((950,1050),(930,420)),((930,330),(960,90)),((1010,620),(1290,500))],sig=60,step=30);DLs=pmul(grade(rd('deslow-shut'),side=-1,k=.65,spread=1.,**NIGHT))
def desT(up,hd,by=0):return[rot((950,1079),0),rot((925,350),hd),(np.eye(2),np.array([0,-up]))]
def a3(t):
    k=ez(t,0,3.);f=ez(t,1.25,.40);cam=(0,0,5.8+.3*k,1.4,1060,600);d=ST.draw(cam,b=mx(14,3.5,f),dark=.68);d=ST.drawLamp(d,cam,t,b=mx(14,4,f));d=fog(d,t,.35,690)
    up=96*ez(t,1.55,.30)-18*ez(t,1.85,.25);d=over(d,blur4(DL.draw(desT(up,-3*ez(t,1.5,.3)),pl(950,1079,800,1085,.93,.6*math.sin(t*2),1),DLs if .5<t<.62 or 2.25<t<2.36 else None),mx(9,0,f)))
    B=pl(1500,1080,1560+14*k,1084,1.03+.03*k,.3*math.sin(t*2.2));wp_=ez(t,.12,.55);dn=ez(t,.86,.42);nod=2.5*math.sin(wp_*math.pi)-2.*ez(t,1.0,.35);d=over(d,blur4(BOD.draw([ID,rot((1400,560),nod)],B,WMsh if .30<t<.80 else None),mx(0,7,f)))
    q=lambda a:np.array([[math.cos(a),-math.sin(a)],[math.sin(a),math.cos(a)]]);a1_=math.radians(-34*dn-3*math.sin(wp_*math.pi));e=El+np.array([10,-4])*wp_*(1-dn);sq=1-.17*wp_*(1-dn);w=e+q(a1_)@(Wr-El)*sq;tp=w+q(a1_*1.0-math.radians(10*dn))@(Tp-Wr)
    A=np.array([[kw,0,1302-1279*kw],[0,kw,286-281*kw]]);BA=np.c_[B[:,:2]@A[:,:2],B[:,:2]@A[:,2]+B[:,2]]
    d=over(d,blur4(UAR.warp(BA,1.),mx(0,7,f)));d=over(d,blur4(ARM.draw([aff(El,Wr,e,w),aff(Wr,Tp,w,tp)],BA),mx(0,7,f)))
    B2=pl(0,1080,-30-14*k,1084,1.03+.03*k);d=over(d,blur4(NP.warp(B2,1.),mx(0,7,f)));d=over(d,blur4(WHS.warp(B2,1.),mx(0,7,f)));return finish(d,t)
# ------------------------------------------------------------------ D  all yours / ta. the arm comes up, and goes down again
oa=z([(285,335),(395,335),(442,402),(500,393),(560,322),(618,292),(600,345),(585,420),(570,505),(560,520),(520,535),(420,476),(340,462),(290,405)]);OS,OE,OW,OT=[np.array(q) for q in z([(598,350),(515,460),(425,425),(312,392)])]
OG=dict(side=-1,k=.66,spread=1.,amb=(.74,.54,.44));OA=Skin(poly(grade(rd('offer'),**OG),oa),[(OS,OE),(OE,OW),(OW,OT),(z([(612,296)])[0],z([(588,500)])[0])],sig=34,step=20)
def _ob(n,lid=0,gx=-.75,gy=.15):return pmul(grade(hole(eyes(_of[n],EY_O,gx,gy,lid,(150,186,236)),oa),**OG))
EY_O=[(981,253,15,17),(1054,253,16,17)];OB={n:_ob(n,.16) for n in('offer','offer-ah','offer-half')};OB['shut']=_ob('offer',1.);OBS=Skin(hole(_of['offer'],oa),[((1050,1080),(1060,560)),((1060,430),(1070,130))],sig=60,step=30)
def a4(t):
    k=ez(t,0,3.);cam=(.35-.25*k,0,2.2+.5*k,1.12,1010,560);d=ST.draw(cam,b=3.5,dark=.80);d=ST.drawLamp(d,cam,t,b=3);d=fog(d,t,.35,640);op=MO(t+.15);q='offer' if op<.25 else('offer-half' if op<.6 else 'offer-ah')
    if 1.95<t<2.07:q='shut'
    d=put(d,PUMPN,130,510,880-10*k,1190,1.62,b=1.5);r=.58+.42*ez(t,.0,.40);o=ez(t,.36,.22);b=ez(t,1.28,.5);th=-30+36*r-12*o-11*b;ph=-34+44*r-10*o-12*b;lean=2.2*r-2.2*b;B=pl(1150,1080,1330-20*k,1130,1.10+.02*k);T0=[rot((1050,1080),-lean),rot((1060,480),-lean-3*r+2.5*ez(t,1.35,.3)*(1-ez(t,1.75,.3)),None)]
    d=over(d,OBS.draw(T0,B,OB[q]));S2=T0[0][0]@OS+T0[0][1];R=lambda v,a:np.array([math.cos(math.radians(a))*v[0]-math.sin(math.radians(a))*v[1],math.sin(math.radians(a))*v[0]+math.cos(math.radians(a))*v[1]]);E=S2+R(OE-OS,th);Wp=E+R(OW-OE,th+ph);Tp_=Wp+R(OT-OW,th+ph*1.15);d=over(d,OA.draw([aff(OS,OE,S2,E),aff(OE,OW,E,Wp),aff(OW,OT,Wp,Tp_),T0[0]],B))
    nod=ez(t,1.42,.16)*(1-ez(t,1.64,.3));d=put(d,sp('desback',side=1,k=.75,amb=(.50,.38,.33),rim=1.3),540,1080,300-40*k,1250+20*nod,1.42+.04*k,rot=.014*math.sin(t*1.2)+.04*nod,b=3.2);return finish(d,t)
# ------------------------------------------------------------------ E  strolling home
SE=dict(side=1,spread=.95,amb=(.76,.56,.46));wi=whistle(eyes(B0,EY,-.05,.12,.30,SKIN),1.);wn=whistle(eyes(B0,EY,-.05,.12,.30,SKIN),.35);wb=whistle(eyes(B0,EY,0,0,1.,SKIN),1.)
def trio(im,**g):q=grade(im,**g);return q
LV=[dict(k=.55,rim=1.15),dict(k=.26,rim=.35)];WLK=[{n:[pmul(part(grade(i,**SE,**v),j)) for j in(0,1,2)] for n,i in(('o',wi),('n',wn),('b',wb))} for v in LV];WAL=[(pmul(grade(AL,**SE,**v)),pmul(grade(AR,**SE,**v))) for v in LV]
lp=lambda a,b,u:cv2.addWeighted(a,1-u,b,u,0)
import json as _j;WHE=_j.load(open('/home/claude/w/depth/whistle.json'))
def a5(t):
    zc=4.6-1.05*t;hor=560;fy=1000;s=.50;cam=(-.05,0,zc,1.05,960,hor);d=ST.draw(cam,b=2.2,dark=.85);X=(ST.lampbase[0]-ST.VP[0])/ST.f*ST.lampZ
    x,y=ST.P(X-1.05,1.,ST.lampZ+.2,cam);u=ST.f/(ST.lampZ+.2-zc)*1.05;d=put(d,PUMPN,130,510,x,y,1.75*u/490,b=2);x2,y2=ST.P(X+.62,1.,ST.lampZ+.9,cam);d=put(d,DK,DK.ax,DK.ay,x2,y2,2.12*u/DK.hh,fl=1,b=2,rot=.02*math.sin(t*3));d=ST.drawLamp(d,cam,t,b=2);d=fog(d,t,.38,620)
    # his speed is the street's speed, so the boots don't slide
    D0=ST.f*1.05/((fy-hor)/1.);st=.26/ (D0/1.);v=1.05;T=4*.26/v;ph=t/T+.05;p=walk(ph,s,fy,hor,stride=.26/D0);g=ez(t,-.2,2.6);e=WHE[min(len(WHE)-1,int(t*24))];n='b' if 1.05<t<1.17 else('o' if e>.38 else 'n');im=[lp(a,b,g) for a,b in zip(WLK[0][n],WLK[1][n])];al=lp(WAL[0][0],WAL[1][0],g);ar=lp(WAL[0][1],WAL[1][1],g)
    P=place(960,fy,s)
    for n_,sd in(('L',-1),('R',1)):
        q=P@np.array([*p['A'+n_],1]);zf=J['A'+n_][1];sh=1.;d=shadow(d,q[0]+sd*8,min(1075,fy+ (p['wA'+n_]-1)*(fy-hor)),86,17,.62,9)
    d=drawMan(d,p,im,al,ar,P);return finish(d,t)
# ------------------------------------------------------------------ F  he shuts the door, and lets go of the day
SF=dict(side=-1,spread=1.);LF=[dict(amb=(.66,.54,.47),keyc=(1.0,.76,.55),k=.55,rim=.75,rimc=(215,170,125)),dict(amb=(.62,.51,.45),keyc=(.8,.60,.45),k=.24,rim=.10,rimc=(215,170,125))]
EF=dict(door=eyes(B0,EY,-.9,.15,.26,SKIN),fwd=eyes(B0,EY,-.1,.25,.40,SKIN),boots=eyes(B0,EY,-.75,.85,.34,SKIN),half=eyes(B0,EY,-.3,.6,.62,SKIN),shut=eyes(B0,EY,0,0,1.,SKIN));EFG={n:[pm3(grade(i,**SF,**v)) for v in LF] for n,i in EF.items()};AF=[(pmul(grade(AL,**SF,**v)),pmul(grade(AR,**SF,**v)),pmul(grade(PL,**SF,**v))) for v in LF]
PU=(.18,.78);REL=.90;SHUT=1.50
HOLD={}
def _last():
    if 'end' not in HOLD:a6(REL-1e-4);HOLD['end']=HOLD['a']
    return HOLD['end']
def theta(t):
    if t<REL:return mx(66,47,ez(t,*PU)**1.15)
    if t<SHUT:u=(t-REL)/(SHUT-REL);return 47*(1-(.55*u+.45*u*u))
    u=t-SHUT;return 1.2*math.exp(-u*14)*abs(math.sin(u*40))
def a6(t):
    th=math.radians(theta(t));wd=x1-x0;xe=x0+wd*math.cos(th);open_=cl((1-math.cos(th))*1.7);L=np.zeros((H//4,W//4),np.float32)
    if open_>0:cv2.fillPoly(L,[(np.array([(xe,y1),(x1,y1),(1285,1080),(mx(1230,756,cl((1-math.cos(th))/.6)),1080)])/4).astype(np.int32)],1.)
    L=cv2.resize(cv2.GaussianBlur(L,(0,0),5),(W,H));A=np.full((H,W),.80+.36*open_,np.float32);fl_=np.zeros((H//4,W//4),np.float32);cv2.fillPoly(fl_,[np.array([(x0-6,y1),(x1+6,y1),(1310,1080),(740,1080)])//4],1.);fl_=cv2.resize(cv2.GaussianBlur(fl_,(0,0),5),(W,H));A=A*(1-fl_)+fl_*(.55+.75*L);MB=np.zeros((H//4,W//4),np.float32);cv2.fillPoly(MB,[np.array([(x0,250),(x1,250),(760,1080),(300,1080),(330,800)])//4],1.);A+=.60*cv2.resize(cv2.GaussianBlur(MB,(0,0),14),(W,H))*(1-open_)*ez(t,SHUT-.2,1.4);cv2.rectangle(A,(x0,190),(x1,272),1.,-1);A[y0:y1,x0:x1]=1.;d=np.clip(HL*A[...,None]*np.array([1.06,1.,.94],np.float32),0,255).astype(np.uint8)
    C=(985,500);Zz=1000.;pr=lambda x,y,q:((x-C[0])*Zz/q+C[0],(y-C[1])*Zz/q+C[1]);zf=lambda f:Zz-wd*1.9*f*math.sin(th);B=np.float32([pr(x0,y0,Zz),pr(xe,y0,zf(1)),pr(xe,y1,zf(1)),pr(x0,y1,Zz)]);h,w=DR.shape[:2];q=cv2.convertScaleAbs(DR,alpha=.58+.14*open_);q[...,3]=255;d=over(d,cv2.warpPerspective(q,cv2.getPerspectiveTransform(np.float32([(0,0),(w,0),(w,h),(0,h)]),B),(W,H),flags=cv2.INTER_AREA))
    if th<.02:cv2.line(d,(x0+6,y1-1),(x1-6,y1-1),(120,96,70),2,cv2.LINE_AA)
    s=.475;P=place(1262,1048,s);iv=lambda x,y:np.array([(x-P[0,2])/s,(y-P[1,2])/s]);g=ez(t,REL-.1,.5)
    pu=ez(t,.02,.30)*(1-ez(t,REL-.02,.55));go=ez(t,*PU);sig=ez(t,SHUT+.42,.45);out=ez(t,SHUT+.92,.75);bow=ez(t,SHUT+1.5,.9);br=math.sin(t*1.9)*3
    lean=-46*pu+16*go*pu;sq=10*pu;p=dict(pelvis=(624+lean*.55,1000+sq*.8),chest=(624+lean*1.15,640+sq-10*sig+16*out+br*.4),neck=(624+lean*1.75-6*bow,450+sq-16*sig+26*out+10*bow+br),pl=(500+lean*.55,1010+sq*.8+5*pu),pr=(748+lean*.55,1010+sq*.8-5*pu))
    n_=p['neck'];hd=-13*pu-3*sig-9*bow;hr=math.radians(hd);p['head']=(n_[0]+250*math.sin(hr),n_[1]-250*math.cos(hr)*(1-.035*bow));kn=9*pu
    p.update(HL=(500+lean*.55,1060+sq*.8),HR=(748+lean*.55,1060+sq*.8),NL=(452+lean*.35-kn,1374+sq*.4),NR=(800+lean*.25+kn*.2,1374+sq*.3))
    k6='door' if t<SHUT+.12 else('fwd' if t<SHUT+.80 else('shut' if t<SHUT+1.28 else('half' if t<SHUT+1.40 else 'boots')))
    if 3.75<t<3.88 or 5.0<t<5.12:k6='shut'
    im=[lp(a,b,g) for a,b in zip(EFG[k6][0],EFG[k6][1])];T=body(p);SL=np.array(sB.at(J['SL'],T));SR_=np.array(sB.at(J['SR'],T))
    rs=np.array([10*pu,0]);p['aR']=(J['SR'],(J['ER'][0]+14*pu,J['ER'][1]-6*pu),(J['WR'][0]+30*pu,J['WR'][1]-16*pu),(J['TR'][0]+34*pu,J['TR'][1]-18*pu),(1,1,1))
    if t<REL:
        cx,cy=pr(x0+wd*.95*math.cos(th),545,zf(.95));tg=iv(cx,cy);S_=SL.copy();v=tg-S_;v/=np.hypot(*v);sc=mx(1.,.88,go);W_t=tg-v*96*sc+np.array([0,16]);f_=max(.62,min(1.,1.10*np.hypot(*(W_t-S_))/504));E_,W_=ik(S_,W_t,283*f_,221*f_,-1);tip=W_+np.array([-150,-46+30*go])*sc*.98
        n0=np.array(J['SL']);p['aL']=(tuple(n0),tuple(E_-S_+n0),tuple(W_-S_+n0),tuple(tip-S_+n0),(1.,sc,sc));p['fix']=1;d=drawMan(d,p,im,lp(AF[0][0],AF[1][0],g),lp(AF[0][1],AF[1][1],g),P);HOLD['a']=p['aL']
    else:
        u=t-REL;w_=ez(t,REL,.48);sw=math.radians(13*math.exp(-u*2.6)*math.sin(u*7.2)*(u>.0))*w_;h0=_last();n0=np.array(J['SL']);hang=[np.array(J[q],float) for q in('SL','EL','WL','TL')];c_,s_=math.cos(sw),math.sin(sw);hang=[n0+np.array([[c_,-s_],[s_,c_]])@(q-n0) for q in hang];arc=np.array([-46,70])*math.sin(w_*math.pi);pts=[tuple(np.array(a_)*(1-w_)+b_*w_+arc*f_) for a_,b_,f_ in zip(h0[:4],hang,(0,.35,1.,1.2))];ws=tuple(mx(a_,1.,w_) for a_ in h0[4]);p['aL']=(*pts,ws);d=drawMan(d,p,im,lp(AF[0][0],AF[1][0],g),lp(AF[0][1],AF[1][1],g),P)
    k=ez(t,SHUT+.7,4.0);zz=1.03+.40*k;cx,cy=mx(985,830,k),mx(560,700,k);M=np.array([[zz,0,mx(960,900,k)-cx*zz],[0,zz,mx(540,610,k)-cy*zz]],float)
    d=cv2.warpAffine(d,M,(W,H),flags=cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE);z2=zz*1.15+.35*k;d=over(d,blur4(TBL.warp(np.array([[z2,0,1960-1740*z2+300*k],[0,z2,1010-930*z2+70*k]]),1.),6));bx_,by_=560*zz+M[0,2],800*zz+M[1,2];d=glow(d,bx_,by_,420,.10*k,(210,170,120));return finish(d,t)
# ------------------------------------------------------------------ G  and that is Desmond
DG=grade(rd('deslow'),side=1,k=.72,spread=.9,**NIGHT);DG1=Skin(DG,[((950,1050),(930,420)),((930,330),(960,90)),((1010,620),(1290,500))],sig=60,step=30);DGs=pmul(grade(rd('deslow-shut'),side=1,k=.72,spread=.9,**NIGHT))
def a7(t):
    k=ez(t,0,4);cam=(.55-.25*k,0,3.2+.7*k,1.42,880+30*k,915);d=ST.draw(cam,b=4,dark=.85);d=ST.drawLamp(d,cam,t,b=4);d=ST.wall(d,POD,1,8.9,11.6,-.10,-2.6,cam,b=1.6,light=.26);d=fog(d,t,.32,880)
    sn=ez(t,1.55,.35)*(1-ez(t,2.75,.35));lk=ez(t,2.75,.3);sh=1.62<t<2.72 or .7<t<.82;P=pl(950,1079,800+14*k,1150,1.08+.03*k,.35*math.sin(t*1.7));T=[rot((950,1079),-1.2*sn),rot((925,350),6*sn-7*lk),(np.eye(2),np.array([-26*sn,-58*sn+20*lk]))];d=over(d,DG1.draw(T,P,DGs if sh else None))
    d=put(d,sp('d-pump',side=1,k=.55,amb=(.40,.30,.26),rim=1.1),0,0,-660-50*k,-330-20*k,1.5+.05*k,b=11);zq=1.5+.05*k;d=drops(d,-660-50*k+800*zq,-330-20*k+700*zq,1200,t,1.4,13,col=(200,170,140));return finish(d,t)
# ------------------------------------------------------------------ H  he came for the water
DF=rd('desfill');ra=z([(430,125),(560,125),(562,225),(680,318),(716,328),(724,398),(640,398),(555,325),(470,262),(432,245)]);DFg=grade(DF,side=1,k=.62,spread=1.,amb=(.80,.60,.50));RA=Sp(poly(DFg,ra));_p=rd('d-pump');PX=Sp(grade(np.vstack([_p[:1070],np.flipud(_p[870:1070]),_p[870:1070]]),side=1,k=.8,amb=(.62,.46,.38),rim=1.2));DB=hole(DFg,ra);EFl=[]
DBS=Skin(DB,[((1480,1080),(1400,700)),((1330,430),(1240,120)),((1300,760),(1100,640)),((1020,700),(1020,1000))],sig=62,step=30)
ED=[(1131,335,16,20),(1208,328,19,20)];DBb=pmul(hole(grade(eyes(DF,ED,0,0,1.,(150,186,236)),side=1,k=.62,spread=1.,amb=(.80,.60,.50)),ra))
def a8(t):
    k=ez(t,0,6.6);cam=(.1-.2*k,0,3.4+.5*k,1.25,1000,700);d=ST.draw(cam,b=4,dark=.82);d=ST.drawLamp(d,cam,t,b=4);d=ST.wall(d,POD,1,8.6,11.2,-.02,-2.5,cam,b=2.,light=.26);d=fog(d,t,.32,760)
    zz=1.0+.03*k;px,py=-30-14*k,470-6*k;lx,ly=px+806*zz,py+(706-540)*zz;inn=ez(t,.0,.55);ov=.10*math.sin(cl((t-.40)/.4)*math.pi)
    per=.92;st=max(0,t-.62);c=math.sin(st/per*2*math.pi)*(st>0);dn=max(0,-math.cos(st/per*2*math.pi))*(st>0);run=ez(t,.95,.2)*(.80+.20*math.sin(st/per*2*math.pi-.9));fin=ez(t,5.3,.3);run*=1-fin
    ang=-13+6*math.sin(st/per*2*math.pi)*(st>0)*(1-fin);bob=11*math.sin(st/per*2*math.pi+.3)*(st>0)*(1-fin);P=pl(1021,778,lx+80+320*(1-inn),ly+212+90*(1-inn)+bob*.4,.98,3*(1-inn))
    q=P@np.array([735*Zm,365*Zm,1]);a=math.radians(ang-20*(1-inn));RM=pl(735*Zm,365*Zm,q[0],q[1]+bob*.6,.98,math.degrees(a));SQ=np.array([[1.34,0],[0,1.06]]);RM=np.c_[SQ@RM[:,:2],SQ@(RM[:,2]-q[:2])+q[:2]];d=over(d,RA.warp(RM,1.));d=put(d,PX,0,540,px,py,zz)
    oy=(P@np.array([1021,782,1]))[1];S=stream(d,lx,ly,oy+6,44,t,run);d=over(d,S);full=ez(t,1.0,4.2);kt=bob*.5;lean=-1.6*c;hd=-2.5*c-5*ez(t,3.9,.35)*(1-ez(t,5.2,.4));bl=any(b<t<b+.12 for b in(1.6,3.5,5.75))
    d=over(d,DBS.draw([rot((1480,1080),lean*.6),rot((1330,470),hd,(1330+lean*2,470+bob)),(np.eye(2),np.array([0,bob*.3])),rot((1040,560),7,(1022,560))],P,DBb if bl else None))
    hy=(P@np.array([0,474*Zm,1]))[1];S[:int(hy)]=0;S[int(oy)+4:]=0;d=over(d,S)
    if run>.25:d=splash(d,lx,oy-2,24,t,run)
    return finish(d,t)
def a9(t):
    k=ez(t,-.5,6);cam=(.0,0,7.2-1.6*k,1.35,900,740);d=ST.draw(cam,b=1.2,dark=.9);X=(ST.lampbase[0]-ST.VP[0])/ST.f*ST.lampZ;z=cam[2];x,y=ST.P(X-1.35,1.,ST.lampZ-1.0,cam);u=ST.f/(ST.lampZ-1.0-z)*1.35;d=ST.drawLamp(d,cam,t,b=.8);d=shadow(d,x+.1*u,y,.42*u,.08*u,.55,7);s=1.75*u/490;d=put(d,PUMPN,130,510,x,y,s)
    d=drops(d,x+(35-130)*s,y+(226-510)*s,y,t,1.05,5);d=fog(d,t,.45,760);a=ez(t,.5,.7);d=label(d,TX['t0'],770,214,a);d=label(d,TX['t1'],770,330,a);d=label(d,TX['t2'],770,446,ez(t,.9,.7));return finish(d,t,ez(t,4.3,.6))
TX['t0']=Sp(txt('Des & Mate',54,col=(240,190,110)));TX['t1']=Sp(txt('THE BEST WATER',112));TX['t2']=Sp(txt('IN LONDON',112))
SH2=[(0,3.4,a1),(3.4,3.2,a2),(6.6,2.6,a3),(9.2,2.5,a4),(11.7,2.3,a5),(14.0,6.2,a6),(20.2,3.3,a7),(23.5,6.3,a8),(29.8,5.,a9)];END2=34.8
def frame2(T):
    for a,n,f in SH2:
        if T<a+n-1e-6:return f(T-a)
    return a9(4.95)
