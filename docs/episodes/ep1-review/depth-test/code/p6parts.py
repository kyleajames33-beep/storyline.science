"""Episode 1 scene 6: everybody as separate moving parts, cut from the drawn art.
To drop in a new drawing later: replace the picture handed to Low(...) (hands) or add a face with Cast.drawn(name, picture, grade)."""
from ep1s5 import *
import ep1s3,puppet as PU,parts2 as PA,expr
from puppet import Spring,Act,REST,cutp,pmask,over4,turn,_ink,_dir
from parts2 import Low,lift,curve,_fp
INK=PU.INK
def bgrmed(g,P):m=pmask(P)>200;return tuple(float(v) for v in np.median(g[m][:,:3],0))
def paint(o,P,c,ink=None,w=5):
    """a flat patch on a cut-out, with an ink line along it if wanted"""
    m=pmask(P)[...,None]/255.;o[...,:3]=(o[...,:3]*(1-m)+np.array(c)*m).astype(np.uint8);o[...,3]=np.maximum(o[...,3],m[...,0]*255).astype(np.uint8)
    for L in ink or():_ink(o,L,w)
    return o
def warp_raw(im,s,dx,dy,flip=False):
    """a drawing moved and resized without dirty edges"""
    if flip:im=im[:, ::-1]
    r=im.astype(np.float32);a=r[...,3:]/255.;r=np.dstack([r[...,:3]*a,r[...,3]]);w=cv2.warpAffine(r,np.float32([[s,0,dx],[0,s,dy]]),(1920,1080),flags=cv2.INTER_CUBIC);A=np.clip(w[...,3:],0,255);c=np.where(A>1,w[...,:3]/np.maximum(A/255.,1e-3),0);return np.dstack([np.clip(c,0,255),A]).astype(np.uint8)
def Sp(K,w=7.,z=.70,T0=-1.,T1=40.):return Spring(K,T0,T1,w,z)
def warpM(M):return np.array([[1,0,0],[0,1,0.]])
def cloud(im,big=True):
    n,l,st,_=cv2.connectedComponentsWithStats((im[...,3]>40).astype(np.uint8));o=im.copy();o[l!=1+int(np.argmax(st[1:,4]))]=0;return o
# =============================================================== sitting on the corridor floor (all in the 'semmanna' drawing's place)
_G=grade(warp_raw(rd('grip'),1/1.02,.9,.6),**ROOM2)          # the drawing where she grips his hand, laid exactly over the other one
gr_=lambda P:[((x+1)/1.02,(y+.6)/1.02) for x,y in P]
_S=SA.g
if SA.raw is not None:SA.p['semmblink']=SA.crop(pmul(grade(shut(SA.raw,[(672,300,33,24,712,312),(752,299,23,24,712,312)]),**ROOM2)))
# ---- him: body from the grip drawing (nothing in front of it), his own talking face, arm in one piece, open hand
_sl=gr_([(652,470),(1000,470),(1200,640),(1200,840),(905,800),(870,812),(826,800),(800,770),(700,700),(655,620)])
KSB=_G.copy();KSB[:,int(1000):]=0
_arm=gr_([(1000,400),(1000,795),(905,797),(862,800),(822,797),(810,770),(812,712),(836,672),(866,658),(905,656),(925,640)])
KSB=cutp(KSB,_arm,True);KSB=cutp(KSB,gr_([(880,400),(1100,400),(1100,790),(905,797),(880,790)]),True)
_tr=bgrmed(_S,[(880,830),(925,830),(925,880),(880,880)])
KSB=paint(KSB,gr_([(812,806),(836,797),(868,793),(905,793),(930,800),(940,815),(900,830),(830,830)]),_tr,[gr_([(806,808),(836,797),(868,792),(905,792),(935,801),(950,814)])],6)
KSB=cloud(KSB);KSB[1050:]=KSB[1049:1050]
def kneelarm(P):
    """his cuff, forearm and open hand: the cuff's outline is traced, the skin finds itself"""
    a=_LG;C=curve([(846,657),(834,650),(822,668),(806,688),(799,716),(797,752),(800,782),(812,797),(840,800),(866,796),(888,784),(902,768),(866,779),(852,752),(850,712),(858,684),(870,672),(889,660),(882,652),(866,650),(855,656)]);o=cutp(a,[(888,650),(1005,565),(1055,465),(1130,465),(1202,495),(1202,560),(1190,610),(1062,668),(945,757),(900,780),(868,787),(846,745),(848,690),(868,664)]);q=cutp(_LG,C);_ink(q,np.vstack([C,C[:1]]),4);A=q[...,3:]/255.;o[...,:3]=(o[...,:3]*(1-A)+q[...,:3]*A).astype(np.uint8);o[...,3]=np.maximum(o[...,3],q[...,3]);return o
_LG=grade(rd('letgo'),**ROOM2);_skm=lambda g,P:np.median(g[(pmask(P)>200)&(g[...,2]>150)&(g[...,2].astype(int)-g[...,0]>50)][:,:3],0);_gn=_skm(_S,[(1230,700),(1560,700),(1560,830),(1230,830)])/_skm(_LG,[(1300,640),(1480,740),(1480,850),(1400,830)]);_LG[...,:3]=np.clip(_LG[...,:3]*_gn,0,255).astype(np.uint8)
_kp=[(812,640),(885,640),(1010,560),(1060,470),(1120,470),(1112,530),(1180,495),(1205,520),(1180,590),(1150,630),(1060,665),(935,765),(905,800),(812,812),(790,770),(790,690)];_kl=kneelarm(_kp)
_kc=bgrmed(_G,gr_([(760,640),(785,650),(785,680),(760,670)]));_kd=tuple(v*.74 for v in _kc);_E=gr_([(862,732)])[0];KLOW=Low(_kl,(842,728),(1018,628),(1120,575),sig=34);KLA=math.degrees(math.atan2(628-728,1018-842))
KSS=Skin(KSB,[((430,1040),(420,540)),((590,450),(640,130)),((480,250),(500,140)),((760,560),(845,700)),((640,900),(900,1000)),((300,900),(380,740))],sig=60,step=22)
KHM=pmask([(380,40),(860,40),(860,440),(770,470),(715,478),(640,478),(590,470),(560,440),(530,380),(430,330)],1.2)   # his head only
KSF=[(640,392)]
def kneel(q,T,M,p,keys):
    """p: up (upper arm), fo (forearm turn from drawn), ha (hand turn), tilt, yaw, pitch, lean, dip"""
    s=float(M[0,0]);im=SA.im([k for k in keys if k]);im=turn(im,(710,330),(74,100),(545,310),(30,46),p.get('yaw',0)*11,p.get('pitch',0)*8,(500,150,860,470))
    ts=rot((430,1050),.45*n_(T,1.7)+p.get('lean',0));P=lambda c,b:b[0]@np.array(c,float)+b[1];sh=rot((742,560),p.get('up',0),P((742,560),ts));hs=rot((590,450),.9*n_(T,1.2)+p.get('tilt',0),P((590,450),ts));dn=np.array([0,p.get('dip',0)*.4]);S=lambda c:M[:,:2]@c+M[:,2]
    body=pmul(KSB);a=KHM.astype(np.uint16)[...,None];h=((im*a)//255).astype(np.uint8);h[:,1000:]=0;body=over4((body*(1-(KHM>250)[...,None])).astype(np.uint8),h)
    q=over4(q,KSS.draw([ts,hs,hs,sh,ID_,ts],M,body));e=S(P(_E,sh));a0=KLA;hb=math.degrees(math.atan2(575-628,1120-1018));f=a0+p.get('up',0)+p.get('fo',0)
    PU.limb(q,np.linspace(S(P((792,706),sh)),e+(e-S(P((792,706),sh)))*.05,6),116*s,112*s,_kc,_kd,-1,4.,s=s)   # sleeve behind the cuff
    l,_=KLOW.draw(e,f,f+(hb-a0)+p.get('ha',0),s,False,p.get('fs',1.));return over4(q,l)
# ---- her: both arms are free. body and face from the talking drawing, arms from the new one
AB=_S.copy();AB[:, :1000]=0
_cr=bgrmed(_S,[(1450,870),(1480,870),(1480,900),(1450,900)]);_cd=bgrmed(_S,[(1470,922),(1500,900),(1510,910),(1480,935)]);_bl=bgrmed(_S,[(1338,646),(1366,650),(1366,682),(1342,676)]);_bd=bgrmed(_S,[(1600,880),(1610,880),(1610,900),(1600,900)])
AB=cutp(AB,[(1180,622),(1300,622),(1326,620),(1328,650),(1336,700),(1350,745),(1362,772),(1326,775),(1290,792),(1258,822),(1228,842),(1180,842)],True)
AB=paint(AB,[(1326,640),(1370,664),(1420,680),(1500,690),(1516,672),(1562,660),(1596,655),(1624,690),(1606,730),(1576,752),(1566,790),(1362,792),(1350,745),(1334,700)],_bl)
AB=paint(AB,[(1284,796),(1326,776),(1362,772),(1440,776),(1520,776),(1566,772),(1566,800),(1590,830),(1592,872),(1540,876),(1440,866),(1390,850),(1300,850),(1240,846),(1258,822)],_cr)
_ink(AB,curve([(1326,640),(1329,670),(1336,704),(1350,745),(1363,774)]),5);_ink(AB,curve([(1228,848),(1256,818),(1292,792),(1326,776),(1362,771),(1440,776),(1520,778),(1568,774)]),5);_ink(AB,curve([(1470,622),(1462,680),(1468,730),(1478,774)]),2);_ink(AB,curve([(1360,776),(1430,800),(1510,802),(1570,794)]),2)
_ink(AB,curve([(1560,774),(1572,800),(1587,826),(1593,850),(1594,884)]),5)
ABS=Skin(AB,[((1560,1010),(1490,600)),((1490,500),(1490,190)),((1050,1040),(1240,900)),((1690,200),(1600,560))],sig=62,step=22)
def armlift(P):
    """skin and rolled blue cuff inside P, with the ink round them"""
    xx_=np.arange(1920)[None,:];m=pmask(P)>127;b,gr,r_=[_LG[...,i].astype(int) for i in range(3)];wt=_LG[...,:3].min(2)>150;c=(((r_-b>40)&(r_>130)&(gr>90)&(gr<.84*r_))|((b>104)&(b>=r_-2)&(gr>88)&(xx_>1430)&~((r_<104)&(b-r_>24))))&m&~wt;c=c.astype(np.uint8)*255;c=cv2.morphologyEx(c,cv2.MORPH_OPEN,np.ones((3,3),np.uint8));c=cv2.morphologyEx(c,cv2.MORPH_CLOSE,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(15,15)));c[cv2.dilate(wt.astype(np.uint8),np.ones((3,3),np.uint8))>0]=0;n,l,st,_=cv2.connectedComponentsWithStats(cv2.dilate(c,np.ones((7,7),np.uint8)));c[l!=1+int(np.argmax(st[1:,4]))]=0;cn=cv2.findContours(c,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE)[0];core=np.zeros_like(c);cv2.drawContours(core,cn,-1,255,-1);core=cv2.morphologyEx(core,cv2.MORPH_OPEN,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(7,7)));k_,l,st,_=cv2.connectedComponentsWithStats(core);core[l!=1+int(np.argmax(st[1:,4]))]=0;core=(cv2.GaussianBlur(core,(0,0),2.2)>127).astype(np.uint8)*255;f=cv2.GaussianBlur(cv2.dilate(core,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(11,11))),(0,0),1.1);o=_LG.copy();a=o[...,:3].astype(float);t=np.clip((a.mean(2)-46)/30.,0,1)*(core==0);o[...,:3]=(a*(1-t[...,None])+np.array(INK)*t[...,None]).astype(np.uint8);o[...,3]=f;return o
_nr=armlift([(1226,578),(1230,532),(1246,513),(1262,519),(1276,511),(1290,521),(1306,515),(1319,516),(1333,532),(1345,570),(1344,612),(1382,664),(1428,706),(1462,700),(1500,708),(1552,755),(1560,805),(1530,852),(1492,872),(1472,862),(1441,836),(1400,798),(1349,735),(1291,648),(1255,628)])
_fr=armlift([(1196,558),(1208,492),(1262,466),(1288,482),(1282,506),(1262,511),(1244,514),(1231,532),(1228,574),(1242,604),(1262,628),(1258,700),(1250,752),(1240,818),(1206,836),(1172,806),(1166,748),(1180,708),(1206,640),(1210,612)])
ALOW=Low(_nr,(1490,800),(1305,640),(1262,540),sig=30);AFAR=Low(_fr,(1225,795),(1236,610),(1250,510),sig=30)
AEL=(1580,806);AFE=(1312,792);AFS=(1352,640)      # her near elbow, far elbow and far shoulder, sitting back
NA0,FA0=[math.degrees(math.atan2(L.W[1]-L.E[1],L.W[0]-L.E[0]))%360 for L in(ALOW,AFAR)];NH0,FH0=[math.degrees(math.atan2(L.tip[1]-L.W[1],L.tip[0]-L.W[0]))%360 for L in(ALOW,AFAR)]
def annasit(q,T,M,p,keys):
    """p: near arm ex,ey (elbow moved), fo (forearm direction, 221 as drawn), ha (hand turn). far arm gx,gy,go (270 is straight up),gh. tilt, yaw, pitch, lean"""
    s=float(M[0,0]);im=SA.im([k for k in keys if k]).copy();b=pmul(AB);b[60:520,1290:1760]=im[60:520,1290:1760];im=turn(b,(1455,360),(76,84),(1610,360),(34,40),p.get('yaw',0)*11,p.get('pitch',0)*8,(1300,190,1700,500))
    ta=rot((1560,1010),.5*n_(T,2.1,1)+p.get('lean',0));P=lambda c,b:b[0]@np.array(c,float)+b[1];ha=rot((1490,510),.9*n_(T,1.3,2)+p.get('tilt',0),P((1490,510),ta));S=lambda c:M[:,:2]@c+M[:,2]
    S0=S(P(AFS,ta));k=1.04;_nw=np.array([AEL[0]+p.get('ex',0),AEL[1]+p.get('ey',0)])+_dir(p.get('fo',225.))*ALOW.F*k*p.get('fs',1.);_fw=_nw+np.array([-69*k+p.get('gx',0),-30*k+p.get('gy',0)]);e2=S(P(_fw-_dir(p.get('go',273.))*AFAR.F*k,ta));c0,c1=PA.COAT,PA.COATD;PA.COAT,PA.COATD=_bl,_bd;q=PA.sleeve(q,S0,e2,s*.86,-1,p.get('go',273.),[S0+np.array([12*s,-40*s]),S0+np.array([-22*s,-26*s])],S(P((1350,720),ta)));PA.COAT,PA.COATD=c0,c1
    q=over4(q,ABS.draw([ta,ha,ID_,ha],M,im));f2=p.get('go',273.);l,_=AFAR.draw(e2,f2,f2+(FH0-FA0)+p.get('gh',0),s*k,False);q=over4(q,l)
    e=S(P((AEL[0]+p.get('ex',0),AEL[1]+p.get('ey',0)),ta));f=p.get('fo',225.);l,_=ALOW.draw(e,f,f+(NH0-NA0)+p.get('ha',0),s*k,False,p.get('fs',1.));return over4(q,l)
# =============================================================== him from the front, looking at his hands
HPUP=[(926.3,341.6,12.,11.2),(1030.6,341.6,12.,11.2)]
FACES=dict(suspect=(283,437,466,0),suspectL=(283,437,466,1),guilt=(880,1037,470,0),decided=(1487,1642,466,0))
def brows(C,g,F=None):
    F=rd('semmfaces') if F is None else F
    for n,(x0,x1,y,mir) in FACES.items():
        k=107/(x1-x0)*1.03;cx=(x0+x1)/2;a=F[...,:3].astype(np.float32);sk=lambda im,P:np.median(im[pmask(P)>200][:,:3],0);gn=sk(C.raw,[(890,388),(925,392),(925,405),(890,402)])/sk(F,[(cx-115,y+55),(cx-70,y+58),(cx-70,y+75),(cx-115,y+72)]);A=np.float32([[k*(-1 if mir else 1),0,977-cx*k*(-1 if mir else 1)],[0,k,341-y*k]]);w=np.clip(cv2.warpAffine(a,A,(1920,1080),flags=cv2.INTER_AREA)*gn,0,255);m=pmask([(884,262),(935,250),(1020,250),(1072,262),(1080,300),(1074,350),(1050,378),(1000,384),(990,366),(966,366),(956,384),(904,378),(880,350),(874,300)],2.6)[...,None]/255.;o=C.raw.copy();o[...,:3]=(o[...,:3]*(1-m)+w*m).astype(np.uint8);C.drawn(n,o,g)
def handsface(C,g):
    """eyes on one hand, then the other. another face: C.drawn('name', picture, g)"""
    def lids(o):   # the lower lid goes back over the moved eye
        for L in([(910,350),(918,352.8),(926,353.8),(934,353),(942,350)],[(1015,350),(1022,352.6),(1030,353.6),(1039,352.8),(1047,349.6)]):
            m=np.zeros(o.shape[:2],np.uint8);cv2.polylines(m,[_fp(curve(L))],False,255,2,cv2.LINE_AA,4);k=m[...,None]/255.;o[...,:3]=(o[...,:3]*(1-k)+np.array((30,28,44))*k).astype(np.uint8)
        return o
    C.drawn('eyeL',lids(expr.slide(C.raw,HPUP,(-10,-7),2)),g);C.drawn('eyeR',lids(expr.slide(C.raw,HPUP,(7,10),2)),g);C.drawn('eyeup',lids(expr.slide(C.raw,HPUP,0,-9)),g);brows(C,g)
class Hands:
    def __init__(s,HW,HP,g):
        s.HW,s.HP=HW,HP
        for C in(HW,HP):handsface(C,g)
        G=HP.g;X=lambda P:[(1952-x,y) for x,y in P];f=[(684,596),(705,585),(728,600),(752,540),(775,530),(795,548),(840,556),(862,570),(860,596),(884,596),(892,612),(886,640),(902,650),(909,668),(880,704),(840,750),(812,790),(770,820),(738,880),(700,935),(640,955),(610,930),(596,880),(612,830),(680,796),(702,760),(690,690)]
        s.low=[]
        b,gr,r=[G[...,i].astype(int) for i in range(3)];sk=((r-b>45)&(r>150)&(gr>105)&(b>88)&(G[...,3]>120)).astype(np.uint8)*255;s.er=np.zeros(G.shape[:2],np.uint8);col=bgrmed(G,[(820,860),(850,860),(850,890),(820,890)]);vs=bgrmed(G,[(910,800),(940,800),(940,840),(910,840)])
        clean=G.copy()
        for k,P in enumerate((f,X(f))):
            m=cv2.bitwise_and(sk,(pmask(P)>127).astype(np.uint8)*255);n,l,st,_=cv2.connectedComponentsWithStats(cv2.dilate(m,np.ones((9,9),np.uint8)));m[l!=1+int(np.argmax(st[1:,4]))]=0;m=cv2.morphologyEx(cv2.morphologyEx(m,cv2.MORPH_CLOSE,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(9,9))),cv2.MORPH_OPEN,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(13,13)));cn,_=cv2.findContours(m,cv2.RETR_CCOMP,cv2.CHAIN_APPROX_NONE);F=np.zeros_like(m)
            hi=cv2.findContours(m,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE)[0];cv2.drawContours(F,hi,-1,255,-1);core=F.copy();F=cv2.GaussianBlur(cv2.dilate(F,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(9,9))),(0,0),1.1);o=G.copy();a=o[...,:3].astype(float);t=np.clip((a.mean(2)-46)/30.,0,1)*(core==0);o[...,:3]=(a*(1-t[...,None])+np.array(INK)*t[...,None]).astype(np.uint8);o[...,3]=F
            c=(lambda p:p) if k==0 else (lambda p:(1952-p[0],p[1]));s.low.append(Low(o,c((640,900)),c((752,765)),c((800,640)),sig=36))
            e=cv2.dilate(core,np.ones((17,17),np.uint8));e=cv2.bitwise_or(e,((pmask([c((900,640)),c((720,520)),c((680,590)),c((690,800)),c((820,790)),c((900,700))])>127)&(cv2.dilate(core,np.ones((31,31),np.uint8))>0)).astype(np.uint8)*255);inn=np.arange(1920)[None,:]>883 if k==0 else np.arange(1920)[None,:]<1952-883
            q=(e>0)&(G[...,3]>0);clean[...,:3][q&~np.broadcast_to(inn,q.shape)]=col;clean[...,:3][q&np.broadcast_to(inn,q.shape)]=vs
            c2=lambda P:curve([c(v) for v in P]);_ink(clean,c2([(790,520),(806,552),(858,561)][::1]),4);_ink(clean,c2([(858,561),(836,576),(792,598)]),4);_ink(clean,c2([(792,598),(800,680),(835,768),(866,850),(876,906)]),5);_ink(clean,c2([(881,590),(882,640),(884,760),(888,850)]),6);_ink(clean,c2([(716,530),(724,600),(740,690),(742,790)]),4)
        d=np.abs(clean[...,:3].astype(int)-G[...,:3]).max(2)>0;s.m=d;s.fill=pmul(clean)
        s.sk=Skin(clean,[((975,1075),(975,900)),((975,860),(975,600)),((975,470),(975,110)),((700,620),(640,800)),((1250,620),(1310,800))],sig=60,step=22)
    def draw(s,d,T,M,p,keys,pale=1.):
        """p: up (how far the hands have come up, 1 = as drawn), tn (0 edge on .. 1 flat to us) for L and R, w (wrist), sh (tremble), tilt, yaw, pitch, drop (shoulders)"""
        def im_(C):o=C.im([k for k in keys if k]).copy();o[s.m]=s.fill[s.m];return o
        im=im_(s.HW) if pale<=0 else im_(s.HP) if pale>=1 else cv2.addWeighted(im_(s.HP),pale,im_(s.HW),1-pale,0)
        im=turn(im,(977,360),(84,120),(977,900),(1,1),p.get('yaw',0)*10,p.get('pitch',0)*9,(790,190,1165,540));sc=float(M[0,0]);br=-3*n_(T,1.9);dr=p.get('drop',0)
        t=rot((975,960),.45*n_(T,1.5)+p.get('lean',0),(975,960+br));h=rot((975,520),.7*n_(T,1.1)+p.get('tilt',0),t[0]@np.array([975,520.])+t[1]+np.array([0,.35*dr]));A=lambda c,g:rot(c,g*dr*.10,(c[0],c[1]+dr+br));q=np.zeros((H,W,4),np.uint8)
        q=over4(q,s.sk.draw([ID_,t,h,A((690,560),-1),A((1262,560),1)],M,im));S=lambda c:M[:,:2]@np.array(c,float)+M[:,2]
        for k,(L,n) in enumerate(zip(s.low,'LR')):
            u=p['up'+n];g=1 if k==0 else -1;j=p.get('sh',0)*(math.sin(T*31+k*1.7)+.6*math.sin(T*43+k));tn=p.get('tn'+n,1.);e=L.E+np.array([g*(1-u)*-14,(1-u)*430+br+.5*j]);a0=math.degrees(math.atan2(*(L.W-L.E)[::-1]));h0=math.degrees(math.atan2(*(L.tip-L.W)[::-1]))
            f=a0-g*(1-u)*10+p.get('f'+n,0)+.35*j;hd=f+(h0-a0)+p.get('w'+n,0)+.8*j;k_,e_,w_,t_=L.sk[0];E=S(e);W1=E+_dir(f)*L.F*sc;wd=.45+.55*tn;A0=PA.aff(e_,w_,E,W1,sc*(.72+.28*tn));hl=np.hypot(*(t_-w_));H1=PA.aff(w_,t_,W1,W1+_dir(hd)*hl*sc,sc*wd);q=over4(q,k_.draw([A0,H1],np.array([[1,0,0],[0,1,0.]])))
        return over(d,q)

# =============================================================== the leap away: arms as parts, sleeves drawn into the shoulders
class Leap:
    K=.72
    def __init__(s,ims):
        """ims: the three mouths (shut, half, open), graded"""
        A=[(30,90),(216,90),(218,300),(236,328),(250,345),(253,395),(240,438),(30,438)];B=[(427,30),(610,30),(610,300),(565,365),(459,400),(451,372),(449,335),(457,300),(427,290)]
        s.b=[]
        for g in ims:
            o=cutp(cutp(g,A,True),B,True);_ink(o,[(238,436),(250,420),(254,390),(252,350)],4);_ink(o,[(458,400),(452,372),(450,336)],4);s.b.append(pmul(cloud(o)))
        g=ims[0];s.sk=Skin(cloud(cutp(cutp(g,A,True),B,True)),[((330,560),(335,390)),((340,300),(335,120)),((330,620),(260,1000)),((400,640),(600,980)),((250,540),(190,860)),((480,560),(560,680))],sig=40,step=18)
        s.L=Low(lift(g,[(40,100),(222,100),(222,225),(186,320),(176,372),(140,405),(88,400),(78,345)]),(126,372),(143,245),(140,165),sig=20)
        s.R=Low(lift(g,[(425,30),(600,30),(545,180),(560,240),(576,270),(566,300),(530,312),(494,290),(492,250),(480,190),(425,170)]),(533,284),(510,182),(500,110),sig=20)
        s.col=bgrmed(g,[(205,380),(235,380),(235,400),(205,400)]);s.dk=bgrmed(g,[(160,405),(210,414),(210,418),(160,410)])
    def draw(s,q,T,M,p,m=0):
        """p: lu lf lh / ru rf rh (which way upper arm, forearm, hand point; 90 is down; raised as drawn: 180 278 270 / 333 257 262), tilt, lean, dip, shr"""
        sc=float(np.hypot(M[0,0],M[1,0]));t=rot((330,600),p.get('lean',0)+.5*n_(T,1.8),(330,600+p.get('dip',0)));P=lambda c,b:b[0]@np.array(c,float)+b[1];sh=np.array([0,-p.get('shr',0)]);h=rot((340,300),p.get('tilt',0)+1.2*n_(T,2.3),P((340,300),t)+sh*.3);S=lambda c:M[:,:2]@np.array(c,float)+M[:,2];f=p.get('flap',0)
        q=over4(q,s.sk.draw([t,h,ID_,ID_,rot((250,540),f+1.2*n_(T,1.4)),rot((480,560),-f+1.2*n_(T,1.6,1))],M,s.b[m]))
        c0,c1=PA.COAT,PA.COATD;PA.COAT,PA.COATD=s.col,s.dk
        for L,S0,top,pit,seam,a,sd in((s.L,(262,372),[(304,316),(272,329)],(241,436),[(270,333),(256,352),(254,392),(240,432)],'l',-1),(s.R,(446,338),[(412,316),(441,306)],(455,398),[(444,310),(452,336),(453,372),(457,396)],'r',1)):
            au,af,ah=p[a+'u'],p[a+'f'],p[a+'h'];s0=P(S0,t)+sh;E=S(s0+_dir(au)*(137 if a=='l' else 102));tp=[S(P(top[0],t)+sh*.2),S(P(top[1],t)+sh)];pt=S(P(pit,t));sm=np.array([S(P(v,t)) for v in seam]);q=PA.sleeve(q,S(s0),E,sc*s.K*.92,sd,af,tp,pt,sm[::-1]-np.array([sd*4.*sc,0]));cv2.polylines(q,[_fp(curve(sm))],False,(*INK,255),max(1,int(round(3*sc*s.K))),cv2.LINE_AA,4);l,_=L.draw(E,af,ah,sc,False);q=over4(q,l)
        PA.COAT,PA.COATD=c0,c1;return q
UPL,UPR=dict(lu=180.,lf=278.,lh=270.),dict(ru=333.,rf=257.,rh=262.)
# =============================================================== the nurse calling: her pointing arm is a piece of its own (drawing already turned to face left)
class Caller:
    def __init__(s,ims):
        X=lambda P:[(1919-x,y) for x,y in P];A=X([(180,340),(400,340),(470,330),(505,300),(526,312),(541,345),(543,385),(530,412),(505,428),(470,470),(180,520)])
        s.arm=cutp(ims[0],A);g=ims[0];c=bgrmed(g,X([(560,400),(590,400),(590,420),(560,420)]));s.b=[]
        for g in ims:
            o=cutp(g,A,True);o=paint(o,X([(500,322),(524,308),(545,318),(546,400),(530,424),(514,440),(508,400),(498,360)]),c,[X([(546,304),(522,311),(507,324)]),X([(512,400),(516,430),(524,462)])],3);s.b.append(pmul(cloud(o)))
        s.sk=Skin(cloud(cutp(ims[0],A,True)),[(X([(500,980)])[0],X([(520,560)])[0]),(X([(560,500)])[0],X([(570,330)])[0]),(X([(640,270)])[0],X([(620,80)])[0]),(X([(720,480)])[0],X([(690,400)])[0]),(X([(690,430)])[0],X([(630,390)])[0])],sig=44,step=18)
        s.S,s.E,s.W=[np.array(X([v])[0],float) for v in((530,362),(425,425),(312,440))];s.ak=Skin(cloud(s.arm),[(s.S,s.E+(s.S-s.E)*.2),(s.E,s.W),(s.W,X([(230,440)])[0])],sig=26,step=12);s.c=c
    def draw(s,q,T,M,p,m=0):
        """p: up (degrees the whole arm hangs below pointing), el (extra at the elbow), wr, tilt, lean, chest (other hand pats)"""
        t=rot((1420,980),.5*n_(T,1.6)+p.get('lean',0));P=lambda c,b:b[0]@np.array(c,float)+b[1];b_=rot((1360,500),.4*n_(T,1.9),P((1360,500),t)+np.array([0,-p.get('br',0)]));h=rot((1300,285),.9*n_(T,1.2)+p.get('tilt',0),P((1300,285),b_));o=rot((1205,470),p.get('chest',0),P((1205,470),b_));q=over4(q,s.sk.draw([t,b_,h,b_,o],M,s.b[m]))
        a=rot(s.S,p.get('up',0),P(s.S,b_));f=rot(s.E,p.get('up',0)+p.get('el',0),P(s.E,a));w=rot(s.W,p.get('up',0)+p.get('el',0)+p.get('wr',0),P(s.W,f));sc=float(M[0,0]);u=p.get('up',0)
        if u>1:   # the round of the shoulder, as the arm hangs
            c=P(s.S,b_);v=np.radians(np.linspace(-105,-64+u,14));R=np.c_[c[0]+59*np.cos(v),c[1]+59*np.sin(v)]@M[:,:2].T+M[:,2];C=M[:,:2]@c+M[:,2];l=np.zeros((H,W,4),np.uint8);cv2.fillPoly(l,[_fp(np.vstack([R,C]))],(*s.c,255),cv2.LINE_AA,4);cv2.polylines(l,[_fp(R)],False,(*INK,255),max(2,int(round(5*sc))),cv2.LINE_AA,4);q=over4(q,l)
        return over4(q,s.ak.draw([a,f,w],M))
# =============================================================== walking under a long skirt: each boot is planted, lifted, put down again
class Skirt:
    def __init__(s,g,cuts,feet,patch=None,legs=()):
        s.legs=legs
        """cuts: what to take off the drawing. feet: (polygon of a boot, its ankle (x,y), its sole y, degrees to lay it flat, where it stands under her (x), front?)"""
        o=g
        for P in cuts:o=cutp(o,P,True)
        if patch:o=patch(o)
        s.b=pmul(cloud(o));s.f=[(pmul(cutp(g,P)),np.array(a,float),so,fl,x) for P,a,so,fl,x in feet];s.g=o;s.sk=None
    def step(s,D,k,S,duty,lift):
        """where a foot is after walking D: (ahead of the hip, off the floor, turn)"""
        C=2*S/duty;u=(D/C+k)%1.
        if u<duty:v=u/duty;return S-2*S*v,0.,(-10*(1-v/.16) if v<.16 else(12*(v-.80)/.2 if v>.80 else 0.))
        v=(u-duty)/(1-duty);e=v*v*(3-2*v);return -S+2*S*e,lift*math.sin(math.pi*v)**.9,mx(26,-10,e)
    def draw(s,M,D,dr=1,S=58,duty=.6,lift=26,ground=1012,bob=9,phase=0.,sway=1.2,img=None,pair=(0,.5,.25,.75),skin=True):
        """dr: which way she walks (1 right, -1 left). gives a layer"""
        q=np.zeros((H,W,4),np.uint8);C=2*S/duty;w=2*math.pi*(D/C+phase)
        for i,(p,a,so,fl,x) in enumerate(s.f):
            ah,up,tn=s.step(D+phase*C,pair[i],S,duty,lift);r=rot(a,dr*tn+fl,(x+dr*ah,a[1]+ground-so-up));B=M[:,:2]@r[0]
            if i<len(s.legs):
                lw,lc,ld=s.legs[i];an=M[:,:2]@np.array(r[0]@a+r[1])+M[:,2];hp=M[:,:2]@np.array([x+dr*ah*.45,a[1]-150.])+M[:,2];sc=abs(np.linalg.det(M[:,:2]))**.5;PU.limb(q,np.linspace(hp,an,6),lw*1.2*sc,lw*sc,lc,ld,1,5.,s=sc)
            q=over4(q,cv2.warpAffine(p,np.c_[B,M[:,:2]@r[1]+M[:,2]],(W,H),flags=cv2.INTER_LINEAR))
        r=rot((np.mean([f[4] for f in s.f]),ground),sway*math.sin(w+.6),(np.mean([f[4] for f in s.f]),ground-bob*abs(math.sin(w+.9))));B=M[:,:2]@r[0];return over4(q,cv2.warpAffine(s.b if img is None else img,np.c_[B,M[:,:2]@r[1]+M[:,2]],(W,H),flags=cv2.INTER_LINEAR))
SKF_,SKD_=(118,158,212),(96,128,190)
def pairskirt(NA):
    gs=bgrmed(NA,[(1500,900),(1540,900),(1540,930),(1500,930)])
    b1=[(1118,868),(1132,888),(1180,903),(1184,940),(1174,962),(1194,1000),(1194,1032),(1108,1032),(1098,985),(1084,960),(1092,932),(1116,900)];b2=[(1330,908),(1380,905),(1392,925),(1400,950),(1450,985),(1458,1015),(1450,1034),(1326,1032),(1318,1000),(1326,935)];n2=[(1558,958),(1588,938),(1612,926),(1640,934),(1745,920),(1745,985),(1660,1000),(1612,1004),(1572,1010),(1556,985)]
    cuts=[[(1080,872),(1112,872),(1132,890),(1180,906),(1250,905),(1296,911),(1296,1040),(1080,1040)],[(1318,913),(1382,909),(1396,898),(1440,955),(1475,968),(1475,1040),(1300,1040),(1300,938)],[(1552,960),(1580,944),(1612,930),(1650,930),(1760,900),(1760,1015),(1552,1015)]]
    def patch(o):return paint(o,[(1296,905),(1384,902),(1402,888),(1446,884),(1450,958),(1400,951),(1340,938),(1298,920)],gs,[curve([(1300,914),(1314,928),(1345,939),(1400,951),(1452,962)])],4)
    return Skirt(NA,cuts,[(n2,(1604,940),1006,9.,1470),(n2,(1604,940),1006,9.,1560),(b1,(1155,900),1026,6.,1200),(b2,(1356,916),1028,0.,1300)],patch,[(44,(60,56,62),(46,42,48))]*2+[(44,SKF_,SKD_)]*2)
def runner(g,i):
    """the two midwives, running left"""
    if i==0:f=[(760,934),(858,934),(864,908),(885,916),(916,936),(918,1030),(760,1030)];c=[f,[(1170,1000),(1174,918),(1215,908),(1237,880),(1256,872),(1280,880),(1280,1000)]];a,so,x=(888,930),1024,(930,1080)
    else:f=[(1360,938),(1454,938),(1461,903),(1480,906),(1509,920),(1506,1030),(1360,1030)];c=[f,[(1760,975),(1762,897),(1795,874),(1808,846),(1845,850),(1845,975)]];a,so,x=(1482,926),1026,(1540,1680)
    return Skirt(g,c,[(f,a,so,-22.,x[1]),(f,a,so,-22.,x[0])],None,[(34,(120,142,176),(98,118,150))]*2)
# =============================================================== on the bench, facing us: lower arms are parts
class Alone:
    def __init__(s,g):
        X=lambda P:[(2752-x,y) for x,y in P];s.lo=[];o=g.copy();c=bgrmed(g,[(1300,520),(1312,520),(1312,535),(1300,535)])
        for k,f in enumerate((lambda P:P,X)):
            P=[(1115,455),(1195,460),(1212,440),(1232,418),(1262,425),(1294,446),(1296,470),(1286,494),(1236,520),(1212,590),(1115,592)];s.lo.append(Low(lift(g,f(P),grow=4),f([(1258,452)])[0],f([(1206,505)])[0],f([(1180,560)])[0],sig=20));o=cutp(o,f([(1110,446),(1200,452),(1214,438),(1228,432),(1262,440),(1290,452),(1291,500),(1236,524),(1212,595),(1110,595)]),True)
            o=paint(o,f([(1288,440),(1302,440),(1302,505),(1290,505)]),c,[f([(1290,436),(1289,470),(1290,505)])],4)
        s.g=cloud(o);s.sk=Skin(s.g,[((1375,930),(1375,1050)),((1375,900),(1375,560)),((1375,530),(1375,350)),((1375,270),(1375,90)),((1272,345),(1250,430)),((1480,345),(1502,430))],sig=40,step=18)
    def draw(s,T,M,p):
        """p: ho (0 arms hanging .. 1 held out as drawn), drop, tilt, sh, breath"""
        t=rot((1375,900),.4*n_(T,1.1));P=lambda c,b:b[0]@np.array(c,float)+b[1];br=rot((1375,560),.2*n_(T,1.4),P((1375,560-2.5*n_(T,1.6)+p.get('drop',0)*.6),t));h=rot((1375,300),.9*n_(T,.9)+p.get('tilt',0),P((1375,300+p.get('drop',0)*.7),br));ho=p.get('ho',1.);S=lambda c:M[:,:2]@np.array(c,float)+M[:,2];sc=float(M[0,0]);q=np.zeros((H,W,4),np.uint8);A=[];Q=[]
        for k,g in((0,1),(1,-1)):
            c0=(1272,345) if k==0 else (1480,345);a=rot(c0,g*(-9*(1-ho)+p.get('drop',0)*.05),P((c0[0],c0[1]+p.get('drop',0)*.5),br));A.append(a);L=s.lo[k];a0=math.degrees(math.atan2(*(L.W-L.E)[::-1]));h0=math.degrees(math.atan2(*(L.tip-L.W)[::-1]));j=p.get('sh',0)*(math.sin(T*27+k)+.5*math.sin(T*39));f=a0-g*36*(1-ho)+.6*j+g*.8*n_(T,1.2,k);Q.append((L,S(P(L.E,a)),f,f+(h0-a0)-g*(-14)*(1-ho)+j))
        q=over4(q,s.sk.draw([ID_,t,br,h,A[0],A[1]],M))
        for L,E,f,hh in Q:l,_=L.draw(E,f,hh,sc,False);q=over4(q,l)
        return q
# =============================================================== a closed hand that can hold things (right hand, seen from the back)
def fist(g_):
    """g_: grade settings. returns a mirrored fist and where its wrist is"""
    h=grade(rd('grip'),**g_);P=[(1124,577),(1126,545),(1146,528),(1148,512),(1165,500),(1190,503),(1220,522),(1246,538),(1262,556),(1263,600),(1258,612),(1214,664),(1190,646),(1166,630),(1146,610)];h=cutp(h,P);_ink(h,curve([(1262,606),(1258,560),(1245,539),(1220,523),(1190,504),(1165,501),(1149,513),(1146,531),(1128,547),(1127,576),(1148,608),(1168,628),(1190,642),(1213,660)]),5);return pmul(h[:, ::-1].copy()),(1919-1236,634)

# =============================================================== from behind, reaching up: the reaching arm is a part
class Reach:
    K=.70
    def __init__(s,g):
        A=[(596,288),(612,262),(626,200),(640,30),(800,30),(800,250),(700,275),(626,380),(612,360),(598,330),(588,305)];o=cutp(g,A,True);_ink(o,[(592,292),(585,318),(594,345),(616,374)],4);s.b=pmul(o)
        s.L=Low(lift(g,[(636,30),(790,30),(790,100),(715,130),(704,215),(704,262),(676,272),(640,252),(618,232),(630,196),(664,160),(668,110)]),(658,232),(698,122),(722,72),sig=16);s.S=np.array([616.,332.]);s.U=float(np.hypot(658-616,232-332));s.c=bgrmed(g,[(560,420),(580,420),(580,440),(560,440)]);s.sk=bgrmed(g,[(668,170),(682,170),(680,190),(664,190)])
    def draw(s,q,M,tt,skin,T,au,af,ah,fist=None,sh=0.):
        """tt: where the body is. fist: (picture, its wrist, its middle) when he is holding something"""
        sc=float(np.hypot(M[0,0],M[1,0]));P=lambda c:tt[0]@np.array(c,float)+tt[1]+np.array([0,sh]);S=lambda c:M[:,:2]@np.array(c,float)+M[:,2];q=over4(q,skin);E=S(P(s.S)+_dir(au)*s.U);c0,c1=PA.COAT,PA.COATD;PA.COAT,PA.COATD=s.c,tuple(v*.74 for v in s.c);sm=np.array([S(P(v)) for v in((590,296),(586,318),(596,346),(617,374))]);q=PA.sleeve(q,S(P(s.S)),E,sc*s.K,1,af,[S(P((574,298))),S(P((594,290)))],S(P((618,376))),sm[::-1]-np.array([5*sc,0]));PA.COAT,PA.COATD=c0,c1;l,W1=s.L.draw(E,af,ah,sc,False)
        if fist is None:return over4(q,l)
        l,_=fist.draw(E,af,ah,sc*fist.k,False);return over4(q,l)
        im,w,c=fist;m=np.zeros((H,W),np.uint8);f=_dir(af);n=np.array([-f[1],f[0]]);b=W1-f*16*sc;cv2.fillPoly(m,[_fp([b+n*300,b-n*300,b-n*300-f*900,b+n*300-f*900])],255,cv2.LINE_AA,4);l=cv2.merge([cv2.min(l[...,i],m) for i in range(4)]);q=over4(q,l);k=.62*sc;a=math.radians(ah+math.degrees(math.atan2(-(c[1]-w[1]),c[0]-w[0])));z=np.array([[math.cos(a)*k,-math.sin(a)*k],[math.sin(a)*k,math.cos(a)*k]]);PU.limb(q,np.linspace(b-f*2*sc-n*4*sc,W1+f*9*sc,5),28*sc,36*sc,s.sk,s.sk,1,3.4,s=sc);return over4(q,cv2.warpAffine(im,np.c_[z,W1+f*4*sc-z@np.array(w,float)],(W,H),flags=cv2.INTER_LINEAR))

def clockfist(g_):
    """his sleeve, forearm and fist. the bit of rod between his fingers stays: that's the minute hand going through"""
    g=grade(rd('clockhand'),**g_);b,gr,r=[g[...,i].astype(int) for i in range(3)];g=cutp(g,[(1262,-20),(1302,-20),(1302,234),(1290,240),(1270,248),(1262,236),(1268,200)],True);cu=((g[...,3]>60)&(gr>58)&(b>66)).astype(np.uint8);_=cu
    o=cutp(g,[(545,905),(560,880),(600,868),(660,880),(720,920),(765,970),(795,1020),(808,1085),(870,1085),(905,1015),(960,1000),(1450,800),(1450,150),(1230,150),(700,720),(540,820)]);L=Low(o,(745,935),(1050,560),(1280,300),sig=90);L.k=.208;L.g2=float(np.hypot(1282-1050,318-560))*L.k;L.ga=math.degrees(math.atan2(318-560,1282-1050));L.th=math.degrees(math.atan2(300-560,1280-1050));return L
