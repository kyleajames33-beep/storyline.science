from shots2 import *
# ---- Des works the pump: iron lever on a real pivot, both hands stay on it, body drives it, kettle hangs and fills
KG=dict(side=1,k=.55,spread=1.,amb=(.80,.60,.50))
_P=rd('pumping');_B=rd('pumping-body').copy()
# take the drawn armhole ring off the shirt
_m=np.zeros(_B.shape[:2],np.uint8);cv2.ellipse(_m,(1713,592),(62,92),0,0,360,255,-1);_n=cv2.dilate(_m,np.ones((13,13),np.uint8));_n[:,1778:]=0
_B[...,:3]=cv2.inpaint(_B[...,:3],cv2.bitwise_and(_n,((_B[...,:3].max(2)<96)*255).astype(np.uint8)|cv2.subtract(_n,cv2.erode(_m,np.ones((9,9),np.uint8)))),9,cv2.INPAINT_TELEA)
def msk(P,g=0):
    m=np.zeros((1080,1920),np.uint8);cv2.fillPoly(m,[np.array(P,np.int32)],255,cv2.LINE_AA);return cv2.dilate(m,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(g*2+1,)*2)) if g else m
def lay(im,m):o=im.copy();o[...,3]=cv2.min(o[...,3],m);return o
KET=msk([(200,760),(330,760),(332,690),(345,660),(372,640),(384,652),(386,672),(400,690),(560,692),(566,668),(586,655),(606,690),(610,760),(660,760),(660,1060),(200,1060)])
DSM=msk([(1100,0),(1920,0),(1920,1080),(1100,1080)])
GB=grade(_B,**KG);GP=grade(_P,**KG);BP=pmul(lay(GB,cv2.bitwise_and(cv2.bitwise_not(KET),cv2.bitwise_not(DSM))));BP=Sp(lay(GB,cv2.bitwise_and(cv2.bitwise_not(KET),cv2.bitwise_not(DSM))))
KT=lay(_B,KET);KG2=dict(side=1,k=.35,spread=1.,amb=(.92,.72,.60),rim=.6);KTs=Sp(grade(KT,**KG2));KF=Sp(grade(lay(KT,cv2.bitwise_and(msk([(200,784),(300,784)]+[(490+88*math.cos(a),779+15*math.sin(a)) for a in np.linspace(math.pi*.97,math.pi*.03,20)]+[(660,784),(660,1060),(200,1060)]),KET)),**KG2))
DBi=lay(_B,DSM);DBg=lay(GB,DSM);DBD=Skin(DBg,[((1690,1080),(1600,620)),((1560,470),(1500,200))],sig=70,step=30)
EP=[(1372,342,16,24),(1445,336,19,25)]
FA=[(1428,533),(1406,540),(1398,560),(1394,600),(1386,640),(1372,670),(1362,672),(1350,705),(1360,722),(1368,726),(1356,752),(1340,750),(1320,758),(1290,773),(1284,770),(1275,758),(1262,741),(1245,736),(1222,741),(1214,752),(1212,764),(1185,778),(1167,800),(1169,815),(1181,831),(1187,848),(1205,863),(1225,874),(1245,880),(1277,869),(1287,850),(1286,826),(1292,806),(1312,822),(1380,827),(1410,816),(1421,800),(1441,757),(1445,767),(1467,764),(1480,732),(1480,722),(1462,680),(1442,640),(1434,600),(1430,560)]
NA=[(1716,506),(1690,514),(1668,531),(1653,556),(1644,580),(1638,605),(1632,640),(1624,662),(1616,670),(1610,690),(1606,707),(1615,720),(1620,724),(1611,764),(1590,764),(1560,776),(1515,798),(1460,816),(1420,826),(1395,823),(1360,818),(1333,817),(1313,829),(1288,855),(1276,870),(1278,886),(1268,900),(1272,916),(1300,920),(1320,928),(1345,940),(1365,946),(1387,941),(1392,928),(1400,914),(1422,904),(1442,886),(1500,879),(1560,874),(1610,864),(1650,854),(1682,836),(1694,815),(1712,762),(1740,764),(1754,750),(1764,720),(1764,706),(1768,660),(1772,628),(1768,585),(1752,543),(1736,516)]
HP=(1012,405)
FAs=Skin(lay(GP,msk(FA,1)),[((1420,585),(1420,775)),((1415,785),(1300,795)),((1285,800),(1200,810))],sig=34,step=18)
NAs=Skin(lay(GP,msk(NA,2)),[((1712,580),(1665,785)),((1655,800),(1450,850)),((1425,858),(1300,885))],sig=42,step=20)
# the lever, whole, also where the hands hide it
_h=np.zeros_like(_P);C=np.array([(1190,745),(1235,795),(1290,846),(1345,890),(1405,935)],np.int32)
for w,c in((60,(26,22,20,255)),(46,(52,48,44,255)),(18,(74,70,64,255))):cv2.polylines(_h,[C],False,c,w,cv2.LINE_AA)
hm=msk([(1030,372),(1050,392),(1082,450),(1108,505),(1130,590),(1165,680),(1217,752),(1186,790),(1130,738),(1092,672),(1072,590),(1048,510),(1012,455),(985,440),(968,405),(985,372)],3)|msk([(1398,915),(1425,905),(1448,945),(1440,970),(1418,980),(1392,970),(1386,945)],2);sk=cv2.dilate(((_P[...,2].astype(int)-_P[...,0]>70)*255).astype(np.uint8),np.ones((5,5),np.uint8));hm=cv2.subtract(hm,cv2.bitwise_and(sk,msk([(1160,690),(1500,690),(1500,1000),(1160,1000)])))
a_=np.minimum(hm,_P[...,3])[...,None]/255.;_h[...,:3]=(_P[...,:3]*a_+_h[...,:3]*(1-a_)).astype(np.uint8);_h[...,3]=np.maximum(_h[...,3],a_[...,0]*255);LEV=Sp(grade(_h,**KG))
PER=1.12
def lever(t,t1):
    """handle angle: slow lift, firm push down"""
    u=(t/PER)%1;q=ez(u,0,.46) if u<.46 else 1-ez(u,.50,.48)
    return q
def pumpfig(d,t,P,stop=9e9,t0=0.,filled=0.):
    """P: drawing -> screen"""
    M=np.array(P,float);k=np.hypot(M[0,0],M[1,0]);on=ez(t,t0,.3)*(1-ez(t,stop,.4));q=lever(t-t0+.0,0)*on;th=-6.5+13.5*q;R=rot(HP,th);lag=lever(t-t0-.07,0)*on
    cmp_=lambda T:np.c_[M[:,:2]@T[0],M[:,:2]@T[1]+M[:,2]]
    d=over(d,BP.warp(M,k))
    sag=9*filled;kw_=.8*math.sin(t*2*math.pi/PER-.8)*on;K=rot((490,650),kw_,(490,650+sag*.25));KM=cmp_(K);d=over(d,KTs.warp(KM,k))
    run=ez(t,t0+.42,.16)*(1-ez(t,stop+.15,.4))*(.70+.42*lever(t-t0-.20,0));sx,sy=M@np.array([486,674,1]);wy=(M@np.array([490,790-12*filled,1]))[1];S=stream(d,sx,sy,wy+8,46*k,t,run);S[:int(sy)+int(7*k)]=0
    d=over(d,S);d=over(d,KF.warp(KM,k))
    if run>.25:d=splash(d,sx,wy-4,22*k,t,run)
    d=over(d,LEV.warp(cmp_(R),k))
    lean=-4.2*lag+1.2;T=rot((1690,1080),lean,(1690-5*lag,1080+9*lag));hd=rot((1560,470),lean+3.4*lag,T[0]@np.array([1560,470])+T[1]);bl=any(b<t<b+.12 for b in(1.35,3.6,4.9));im=pmul(DBb2) if bl else None
    d=over(d,DBD.draw([T,hd],M,im))
    for A,S0,E0,W0,T0 in((FAs,(1420,585),(1418,780),(1292,797),(1200,810)),(NAs,(1712,580),(1660,793),(1438,854),(1300,885))):
        S0,E0,W0,T0=[np.array(v,float) for v in(S0,E0,W0,T0)];S1=T[0]@S0+T[1];W1=R[0]@W0+R[1];l1,l2=np.hypot(*(E0-S0)),np.hypot(*(W0-E0));sd=np.sign((W0-S0)[0]*(E0-S0)[1]-(W0-S0)[1]*(E0-S0)[0]);D=np.hypot(*(W1-S1));f=max(1.,D/((l1+l2)*.985));E1,_=ik(S1,W1,l1*f,l2*f,sd)
        d=over(d,A.draw([aff(S0,E0,S1,E1),aff(E0,W0,E1,W1),R],M))
    return d
DBb2=lay(grade(eyes(_B,EP,0,0,1.,(150,186,236)),**KG),DSM)
def p7(t):
    k=ez(t,-.3,6.2);cam=(.1-.25*k,0,3.4+.5*k,1.25,1000,700);d=ST.draw(cam,b=4,dark=.82);d=ST.drawLamp(d,cam,t,b=4);d=ST.wall(d,POD,1,8.6,11.2,-.02,-2.5,cam,b=2.,light=.26);d=fog(d,t,.32,760);z_=1.02+.07*k
    P=np.array([[z_,0,960-985*z_-10*k],[0,z_,540-560*z_+18]],float);d=pumpfig(d,t,P,t0=.1,filled=ez(t,1.,4.4));return finish(d,t)
if __name__=='__main__':
    import sys;q=[float(v) for v in sys.argv[2:]];n=int(sys.argv[1]);o=[cv2.resize(p7(v),(1920//n,1080//n),interpolation=cv2.INTER_AREA) for v in q];cv2.imwrite('/tmp/s.jpg',np.vstack([np.hstack(o[i:i+n]) for i in range(0,len(o),n)]))
