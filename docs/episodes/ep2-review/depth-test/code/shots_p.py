"""Episode 2 opening, moving parts + right sizes + flat look. frame3(T) and END3 as in shots3.py, same lengths, same sound"""
import look_p
from look_p import Spring,turn,_b4
import shots3 as O
from shots3 import *
import shots as _s1,shots2 as _s2,pump as _pm
def label(d,sp_,x,y,o):
    if o<=0:return d
    sh=sp_.m[0].copy();sh[...,:3]=0;q=np.float32([[1,0,x-sp_.w/2],[0,1,y-sp_.h/2]]);s=cv2.warpAffine(sh,q,(W,H));d=over(d,_b4(s,6),o*.9);return over(d,cv2.warpAffine(sp_.m[0],q,(W,H)),o)
_s1.label=label;_s2.label=label
# the street was painted from 95 cm up (doors 2.2 units, lamp 3.7): a man's eyes are 1.68 units off the ground. camera goes up to them
EYE=1.68
# the old street smeared its walls down over the road (the road's own mask was empty). here is a true road, two walls and the sky
def _masks():
    vx,vy=ST.VP;yy,xx=np.mgrid[0:H,0:W].astype(np.float32);G=np.where(xx<vx,(yy-vy)>(vx-xx)*(ST.bl[1]-vy)/(vx-ST.bl[0]),(yy-vy)>(xx-vx)*(ST.br[1]-vy)/(ST.br[0]-vx));L=lambda p:(xx-vx)*(p[1]-vy)-(yy-vy)*(p[0]-vx)
    sky=(yy<vy)&(L((560,0))>0)&(L((1330,0))<0);far=(np.abs(xx-vx)<62)&(yy<vy+22)&(yy>vy-190);st=np.zeros((H,W),np.uint8)
    for P in([(214,722),(385,722),(432,760),(432,792),(330,822),(214,820)],[(596,686),(660,686),(688,704),(688,728),(640,736),(596,734)],[(1498,704),(1610,704),(1610,810),(1520,818),(1422,786),(1422,756),(1470,742),(1470,722)],[(1254,686),(1322,686),(1322,734),(1280,738),(1228,724),(1228,706)]):cv2.fillPoly(st,[np.array(P,np.int32)],255)   # doorsteps go with their houses
    G=G&(st==0)&~far;K=(sky|far);LW=(xx<vx)&~G&~K;RW=(xx>=vx)&~G&~K;return [cv2.GaussianBlur(cv2.dilate(m.astype(np.uint8),np.ones((5,5),np.uint8))*255,(0,0),1.3) for m in(G,LW,RW)]
_MK=_masks()
def street(cam,dark=1.):
    o=(0,0,0,1,*ST.VP);k=cam[3]*(1+cam[2]*.012);M=np.array([[k,0,cam[4]-ST.VP[0]*k-cam[0]*3],[0,k,cam[5]-ST.VP[1]*k]],float);d=cv2.warpAffine(ST.sky,M,(W,H),flags=cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE);z0=cam[2]+.62;zf=60
    for i in(0,1,2):
        if i==0:q=[(ST.xl*1.02,1,z0),(ST.xr*1.02,1,z0),(ST.xr*1.02,1,zf),(ST.xl*1.02,1,zf)]
        else:x=(ST.xl,ST.xr)[i-1];q=[(x,1.,z0),(x,-9.,z0),(x,-9.,zf),(x,1.,zf)]
        HM=cv2.getPerspectiveTransform(np.float32([ST.P(*p,o) for p in q]),np.float32([ST.P(*p,cam) for p in q]));im=cv2.warpPerspective(ST.a,HM,(W,H),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE);m=cv2.warpPerspective(_MK[i],HM,(W,H),flags=cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)
        if i==0:im=cv2.addWeighted(im,1.7,cv2.GaussianBlur(im,(0,0),4),-.7,0)
        m3=cv2.merge([m]*3);d=cv2.add(cv2.multiply(d,255-m3,scale=1/255.),cv2.multiply(im,m3,scale=1/255.))
    return cv2.convertScaleAbs(d,alpha=dark) if dark!=1 else d
def scam(X,etf,x,y,zoom,Zc):
    """etf: pixels from his eyes to his feet, (x,y) where the horizon goes: y = his eyes, Zc: how far down the street he stands"""
    return (X,1-EYE,Zc-ST.f*zoom/(etf/EYE),zoom,x,y)
msk=_pm.msk
# ================================================================ 1  scooping and drinking: one body, one head, his arms do it all
_C,_CW,_D=rd('catch'),rd('catch-water'),rd('d-man')
FAR=[(1140,520),(1100,560),(1090,640),(1075,700),(1055,750),(1035,765),(1010,805),(1000,830),(1180,830),(1250,800),(1262,790),(1215,720),(1190,660),(1172,610),(1150,560)]
AC=[(1005,798),(960,775),(900,760),(805,740),(784,752),(790,790),(860,818),(820,830),(750,812),(725,832),(740,870),(790,960),(870,985),(950,990),(1010,1005),(1060,1030),(1130,1050),(1200,1046),(1250,1015),(1262,975),(1300,985),(1400,1010),(1520,1040),(1640,1040),(1700,1030),(1724,1000),(1728,960),(1715,900),(1680,850),(1640,815),(1610,803),(1500,822),(1400,832),(1290,832),(1265,800),(1235,780),(1180,775),(1100,772),(1088,785),(1085,800)]
AD_=[(1055,548),(1100,562),(1130,578),(1150,583),(1165,580),(1185,578),(1200,592),(1235,600),(1270,598),(1277,578),(1292,570),(1310,574),(1335,580),(1355,588),(1385,606),(1404,634),(1414,662),(1424,700),(1460,722),(1540,764),(1600,775),(1650,777),(1690,800),(1722,840),(1748,890),(1764,950),(1765,990),(1750,1016),(1720,1024),(1640,1012),(1560,972),(1500,932),(1440,880),(1390,840),(1358,818),(1300,816),(1255,806),(1252,850),(1272,890),(1292,930),(1290,950),(1268,1000),(1215,1048),(1150,1062),(1100,1040),(1060,990),(1032,930),(1032,880),(1048,840),(1072,815),(1100,800),(1080,770),(1050,742),(1030,700),(1014,665),(1016,630),(1030,590),(1045,575)]
def skin_(im,P,extra=(),grow=6):
    """the skin (and water) inside P with its own ink line round it, nothing else"""
    m=msk(P)>127;b,g,r=[im[...,i].astype(int) for i in range(3)];c=((((r-b>48)&(r>120)&(g>70))|((b-r>-6)&(b>120)))&m&(im[...,3]>120)).astype(np.uint8)*255;c=cv2.morphologyEx(c,cv2.MORPH_OPEN,np.ones((3,3),np.uint8));c=cv2.morphologyEx(cv2.copyMakeBorder(c,40,40,40,40,cv2.BORDER_CONSTANT),cv2.MORPH_CLOSE,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(19,19)))[40:-40,40:-40]
    cn,_=cv2.findContours(c,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE);cn=[v for v in cn if cv2.contourArea(v)>2500];f=np.zeros_like(c);cv2.drawContours(f,cn,-1,255,-1)
    for Q in extra:f|=msk(Q)
    return f
def piece(im,core,grow=6,ink=(20,24,36),poly_=None,g2=2,inked=1):
    f=cv2.GaussianBlur(cv2.dilate(core,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(2*grow+1,2*grow+1))),(0,0),1.1);o=im.copy();a=o[...,:3].astype(float);t=np.clip((a.mean(2)-52)/34.,0,1)*(cv2.erode(core,np.ones((3,3),np.uint8))==0)*inked;o[...,:3]=(a*(1-t[...,None])+np.array(ink)*t[...,None]).astype(np.uint8);o[...,3]=cv2.min(cv2.min(f,msk(poly_,g2)) if poly_ else f,im[...,3]);return o
_kA=skin_(_C,AC);_kD=skin_(_D,AD_,extra=[[(1112,806),(1250,812),(1258,850),(1280,895),(1288,935),(1284,955),(1262,1000),(1212,1044),(1150,1058),(1102,1036),(1064,986),(1037,930),(1037,884),(1052,842),(1076,818)]])
def _body():
    g=lambda m,n:cv2.dilate(m,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(2*n+1,2*n+1)))
    m,c=g(_kD,9)>127,g(_kA,8)>127;c[:,1540:]&=(msk(AC,5)>127)[:,1540:];f=msk(FAR)>127;face=(msk([(1000,60),(1520,60),(1520,560),(1470,640),(1500,820),(1250,840),(1240,720),(1190,650),(1160,590),(1110,470),(1000,430)])>127)&~f
    E_=_D.copy();E_[m]=_C[m];E_[face]=_C[face];lost=(m|face)&c;late=E_.copy()
    rg=(msk([(1262,790),(1300,770),(1420,790),(1700,790),(1790,1000),(1700,1080),(1294,1080),(1298,985),(1290,900)])>127)&lost
    def fill(B):
        ho=((B[...,3]<200)|lost).astype(np.uint8);sm=cv2.resize(B[...,:3],None,fx=.25,fy=.25,interpolation=cv2.INTER_AREA);sm=cv2.resize(cv2.inpaint(sm,(cv2.resize(ho*255,None,fx=.25,fy=.25)>0).astype(np.uint8),4,cv2.INPAINT_TELEA),(1920,1080),interpolation=cv2.INTER_LINEAR);B[lost]=0;src=B.copy();B[rg,:3]=sm[rg];B[rg,3]=255
        for x in range(1262,1760):   # just above the arm: carry on what is there (buttons, edges) instead of a smear
            ys=np.where(rg[:,x])[0]
            if len(ys)<4:continue
            y0=ys[0];n=min(56,len(ys));u=src[np.maximum(0,y0-1-np.arange(n)),x];k=u[:,3]>200;B[y0+np.arange(n)[k],x,:3]=u[k,:3]
        cr=np.median(_D[955:1000,1440:1475,:3].reshape(-1,3),0);w_=rg.copy();w_[:,:1345]=False;w_[:,1640:]=False;B[w_,:3]=cr
        cv2.polylines(B,[np.array([(1258,788),(1276,840),(1290,900),(1298,985),(1294,1080)],np.int32)],False,(20,24,36,255),8,cv2.LINE_AA);return B
    late=fill(late);late[f]=0;B=fill(E_);B[f]=0;cut_=msk([(960,700),(1192,690),(1222,740),(1256,790),(1286,900),(1293,985),(1290,1080),(960,1080)])>127;B[cut_&(msk([(1190,650),(1262,790),(1300,790),(1300,650)])==0)]=0;late[cut_]=0
    e=cv2.GaussianBlur(msk([(1118,402),(1330,372),(1362,470),(1300,500),(1215,490),(1150,512),(1118,480)]),(0,0),5)[...,None]/255.;sh=lambda B:np.dstack([(B[...,:3]*(1-e)+_D[...,:3]*e).astype(np.uint8),B[...,3]]);S_=sh(B);L_=sh(late)
    q=cv2.GaussianBlur(msk([(1150,500),(1345,480),(1440,520),(1430,640),(1300,680),(1180,640)]),(0,0),6)[...,None]/255.;K_=L_.copy();K_[...,:3]=(L_[...,:3]*(1-q)+np.where(m[...,None],_C[...,:3],_D[...,:3])*q).astype(np.uint8);z=f&~m&(msk([(1090,480),(1170,480),(1170,610),(1090,610)])>127);K_[z]=_D[z];[v.__setitem__((slice(None),slice(None),3),cv2.GaussianBlur(v[...,3],(0,0),1.3)) for v in(B,S_,L_,K_)];return B,S_,L_,K_
_BODY=_body()
GN=dict(side=-1,k=.62,amb=(.74,.54,.44));BG=[grade(v,**GN) for v in _BODY];BPM=[pmul(v) for v in BG]
_un=BG[0].copy();_un[...,3]=np.maximum(BG[0][...,3],BG[3][...,3]);B1S=Skin(_un,[((1850,1040),(1750,560)),((1450,560),(1250,240))],sig=90,step=30)
_cut=lambda g,P:_pm.lay(g,msk(P,1))
_fa_=_cut(grade(_C,**GN),FAR);_fv=msk([(1165,620),(1300,620),(1300,836),(1215,806),(1180,800)]);_fq=(_fv>127)&(_fa_[...,3]<200);_fa_[_fq]=(*np.median(grade(_C,**GN)[740:800,1255:1275,:3].reshape(-1,3),0)*.9,255);FARS=Sp(_fa_)
EA,WA,TA=np.array([1728.,925.]),np.array([1285.,905.]),np.array([900.,880.]);ED2,WD,TD=np.array([1752.,925.]),np.array([1420.,765.]),np.array([1130.,665.])
A0=[Skin(piece(grade(v,**GN),_kA,poly_=AC,g2=9,inked=j),[(EA,WA),(WA,TA)],sig=60,step=20) for j,v in((1,_C),(0,_CW))]
A2_=Skin(piece(grade(_D,**GN),_kD,grow=8,poly_=AD_,g2=1,inked=0),[(ED2,WD),(WD,TD),((1165,1000),(1165,860))],sig=60,step=20)
R0=1.42;UP=Spring([(0,0.),(.12,.0),(R0-.10,-.10),(R0,1.)],0,3.6,11.5,.72);HD=Spring([(0,0.),(R0-.02,-2.2),(R0+.18,3.4),(R0+.55,2.),(R0+1.1,5.5)],0,3.6,8.,.62);TP=Spring([(0,0.),(R0+.55,1.),],0,3.6,4.2,.9);SW=R0+.17
def a_(v,d):c,s=math.cos(math.radians(d)),math.sin(math.radians(d));return np.array([c*v[0]-s*v[1],s*v[0]+c*v[1]])
def c1(t):
    k=ez(t,0,4);cam=(.1,.0,2.2+.25*k,1.5,1120,560);d=street(cam,dark=.80);d=ST.drawLamp(d,cam,t);d=fog(d,t,.35,700)
    zz=1.05+.05*k;lx,ly=-20*k+2+800*zz,520+(706-540)*zz;run=ez(t,.18,.2)*(1-ez(t,1.12,.25));s=1.07+.02*k;u=UP(t);P=pl(1750,1080,1744,1100+2.5*math.sin(t*20)*run,s);gulp=max(0,math.sin((t-R0-.5)*2*math.pi*1.7))*(t>R0+.5)*(t<R0+1.7);tip=TP(t)
    T0=rot((1850,1080),.8*u+.5*math.sin(t*1.9));H_=rot((1500,640),HD(t)+1.2*gulp+.7*math.sin(t*2.3+1),T0[0]@np.array([1500,640])+T0[1]+np.array([0,-3*gulp]));early=t<SW
    if early:d=over(d,FARS.warp(np.c_[P[:,:2]@T0[0],P[:,:2]@T0[1]+P[:,2]]+np.array([[0,0,18*u],[0,0,-60*u]]),1.))
    bi=0 if t<R0+.05 else(1 if early else(2 if t<SW+.09 else 3));d=over(d,B1S.draw([T0,H_],P,BPM[bi]))
    E=T0[0]@(EA if early else ED2)+T0[1]
    if early:
        dip=2*run;v=a_(WA-EA,27*u-1.0*run)*(1-.17*max(0,u));W1=E+v+np.array([0,dip]);h=a_(TA-WA,9*u);T1=W1+h*(1-.06*u);Q=[aff(EA,WA,E,W1),aff(WA,TA,W1,T1)];w=ez(t,.42,.30);q=A0[0].draw(Q,P) if w<=0 else(A0[1].draw(Q,P) if w>=1 else cv2.addWeighted(A0[0].draw(Q,P),1-w,A0[1].draw(Q,P),w,0))
        hx,hy=P@np.array([*(Q[1][0]@np.array([893.,870.])+Q[1][1]),1]);S=stream(d,lx,ly,hy+14,46,t,run);d=over(d,S);d=over(d,q)
        if run>.2:d=splash(d,lx,hy+10,36,t,run)
    else:
        g=u-1.;v=a_(WD-ED2,27*g+3.2*tip+1.*gulp)*(1+.03*g);W1=E+v;h=a_(TD-WD,16*g+7.5*tip+1.6*gulp);Q=[aff(ED2,WD,E,W1),aff(WD,TD,W1,W1+h)];FB=(Q[1][0],Q[1][1]);fe=np.array([1165.,1000.]);fw=np.array([1165.,800.]);fw1=FB[0]@fw+FB[1];Q.append(aff(fw,fe,fw1,fw1+a_(fe-fw,-4*g-3*tip)));d=over(d,A2_.draw(Q,P));q=P@np.array([*(FB[0]@np.array([1060.,800.])+FB[1]),1]);d=drops(d,q[0]+10,q[1],1200,t,.5,6)
    p=sp('d-pump',side=1,k=.8,amb=(.62,.46,.38),rim=1.2);d=put(d,p,0,540,2-20*k,520,zz)
    if run<.05 and t>1:d=drops(d,lx,ly,1200,t,.8,9)
    return finish(d,t,1-ez(t,.10,.45))
# ================================================================ Des holding the kettle: body and head, and in front of them the two hands with the kettle, solid
KP=[(748,572),(812,577),(806,602),(815,614),(835,620),(870,632),(950,636),(966,611),(1002,597),(1003,552),(1015,525),(1030,506),(1048,494),(1038,484),(1034,460),(1028,420),(1035,383),(1060,363),(1080,352),(1095,352),(1115,328),(1135,320),(1160,325),(1182,342),(1207,353),(1214,383),(1240,398),(1258,440),(1252,470),(1234,500),(1240,545),(1270,530),(1300,494),(1340,510),(1314,570),(1292,612),(1248,642),(1238,672),(1180,688),(1150,692),(1080,714),(1040,714),(970,691),(940,685),(800,693),(743,686),(730,665),(740,610)]
class Kettled:
    def __init__(s,n,shut_,off=(0,0),**g):
        """off: how far this drawing sits from the 'deslow' one that the outlines were traced on"""
        s.off=np.array(off,float);mv=lambda q:cv2.warpAffine(q,np.float32([[1,0,-off[0]],[0,1,-off[1]]]),(1920,1080)) if off[0] else q
        o=mv(rd(n));shut_=mv(shut_);K_=[(1050,492) if p==(1048,494) else (1046,478) if p==(1038,484) else (1042,460) if p==(1034,460) else (1031,424) if p==(1028,420) else p for p in KP] if off[0] else KP;s.im=[];h=msk(K_,2)
        for v in(o,shut_):
            q=v.copy();sh_=np.median(o[560:600,900:930,:3].reshape(-1,3),0);m=msk([(745,574),(812,577),(812,600),(835,600),(930,560),(985,440),(1011,431),(1028,451),(1046,470),(1053,498),(1036,560),(1038,640),(1044,713),(806,713),(808,690),(806,640),(812,612)])>127;hh=cv2.dilate(h,np.ones((17,17),np.uint8))>127;hh[712:,:]=False;hh[352:712,1052:]=True;hh[560:712,1046:]=True;hh[712:745,1058:]=True;hh[:560,:812]=False;q[hh]=0;f=hh&m&(np.mgrid[0:1080,0:1920][1]>806);q[f,:3]=sh_;q[f,3]=255
            cv2.polylines(q,[np.array([(1008,429),(1028,450),(1047,470),(1053,500),(1046,530),(1040,560),(1040,640),(1043,708)],np.int32)],False,(28,26,30,255),7,cv2.LINE_AA);cv2.polylines(q,[np.array([(808,717),(850,709),(900,704),(950,702),(1000,706),(1043,715)],np.int32)],False,(28,26,30,255),6,cv2.LINE_AA);cv2.polylines(q,[np.array([(812,600),(806,650),(804,690),(806,704)],np.int32)],False,(28,26,30,255),7,cv2.LINE_AA);cv2.line(q,(957,634),(961,704),(28,26,30,255),4,cv2.LINE_AA);s.im.append(grade(q,**g))
        s.body=Skin(s.im[0],[((950,1050),(940,430)),((935,335),(975,90)),((770,260),(1140,180)),((915,372),(992,372))],sig=34,step=16);s.pm=[pmul(v) for v in s.im];s.arm=Skin(_pm.lay(grade(o,**g),cv2.min(cv2.max(msk(K_,1),msk([(1074,300),(1400,300),(1400,800),(1052,800),(1052,500),(1074,490)])),np.full((1080,1920),255,np.uint8) if off[0] else 255-msk([(1049,445),(1058,462),(1064,482),(1056,494),(1050,492)]))),[((764,590),(772,655)),((800,662),(940,662)),((1030,640),(1200,640)),((1180,470),(1190,380)),((1040,430),(1240,440)),((1270,590),(1310,520))],sig=34,step=14)
    def draw(s,P,tr,hd,k,rk,yaw=0,shut_=0,pitch=0):
        """tr: body, hd: head (A,b). k: where the kettle hand is moved to, rk: kettle tilt"""
        P=np.array(P,float).copy();P[:,2]+=P[:,:2]@s.off;im=s.pm[shut_];im=turn(im,(985,280),(56,70),(885,270),(22,34),yaw,pitch,(850,165,1100,400));L=s.body.draw([tr,hd,hd,hd],P,im);C=lambda A,B:(A[0]@B[0],A[0]@B[1]+A[1]);wr=np.array([965.,660.]);K=C(tr,rot((1100,640),rk,(1100+k[0],640+k[1])));w1=K[0]@wr+K[1];e=tr[0]@np.array([775.,660.])+tr[1];F_=aff((775,660),wr,e,w1);return over4_(L,s.arm.draw([tr,F_,K,K,K,K],P))
def over4_(a,b):k=cv2.merge([255-b[...,3]]*4);return cv2.add(cv2.multiply(a,k,scale=1/255.),b)
KD3=Kettled('deslow',rd('deslow-shut'),side=-1,k=.65,spread=1.,**NIGHT);KD8=Kettled('desfull',O.shut(DU,[(967,239,21,15,997,250),(1022,247,19,16,997,252)]),off=(17,10),**KGG)
# ================================================================ 3  he wipes his mouth; Des is next, with the kettle ready
HW=(1355,330);WSET={}
def wman(im,yaw,pitch):return turn(im,HW,(78,100),(1525,300),(34,48),yaw,pitch,(1215,120,1600,520))
WMO,WMS=pmul(WMN),WMsh
wy=Spring([(0,-4),(.15,2),(1.05,-6),(1.45,16)],0,3.,9.,.62);wt=Spring([(0,0),(.12,3.2),(.80,-1.),(1.45,-3.6),(1.62,-1.8)],0,3.,9.,.55);wup=Spring([(0,0.),(.10,1.),(.60,.45),(.72,1.),(.90,0.)],0,3.,13.,.62);wdn=Spring([(0,0.),(.90,1.)],0,3.,8.5,.55);wl=Spring([(0,0.),(1.45,1.)],0,3.,7.,.7)
dk=Spring([(0,0.),(1.42,-.10),(1.55,1.),(1.90,.80)],0,3.,11.,.52);dh=Spring([(0,0.),(1.50,-4.5),(1.95,-2.)],0,3.,9.,.6);db=Spring([(0,0.),(1.50,1.)],0,3.,8.,.6)
DLK=Skin(grade(rd('deslow'),side=-1,k=.65,spread=1.,**NIGHT),[((950,1050),(940,430)),((935,335),(975,90)),((1050,600),(1250,560)),((790,660),(960,662)),((1180,470),(1190,380)),((770,260),(1140,180))],sig=54,step=26)
DLO=pmul(grade(rd('deslow'),side=-1,k=.65,spread=1.,**NIGHT))
def c3(t):
    k=ez(t,0,3.);cam=scam(.05,1960*(1+.02*k),1060,300,1.4,3.3);d=street(cam,dark=.95);d=ST.drawLamp(d,cam,t);d=fog(d,t,.35,560)
    s=.945;P=pl(950,1079,968,300+(1079-240)*s,s,.5*math.sin(t*1.9),1);y_=lambda v:v;q=KD3.draw(P,rot((950,1079),1.2*db(t)),rot((938,345),dh(t),(938,345-4*db(t))),np.array([4*dk(t),-40-100*dk(t)]),-3*dk(t)+3*(dk(t-.06)-dk(t)),3*db(t),int(.5<t<.62 or 2.25<t<2.36));d=over(d,q)
    B=pl(1500,1080,1560+14*k,1084,1.03+.03*k,.3*math.sin(t*2.2)-1.0*wl(t));nod=wt(t);im=wman(WMS if .30<t<.80 else WMO,wy(t),0);d=over(d,BOD.draw([ID,rot((1400,560),nod)],B,im))
    u,dn=wup(t),wdn(t);a1_=-3.*u-34*dn;e=El+np.array([10,-4])*u*(1-dn);sq=1-.17*u*(1-dn);w=e+a_(Wr-El,a1_)*sq;tp=w+a_(Tp-Wr,a1_-10*wdn(t-.06)+4*(wup(t-.05)-u))
    A=np.array([[kw,0,1302-1279*kw],[0,kw,286-281*kw]]);BA=np.c_[B[:,:2]@A[:,:2],B[:,:2]@A[:,2]+B[:,2]];d=over(d,UAR.warp(BA,1.));d=over(d,ARM.draw([aff(El,Wr,e,w),aff(Wr,Tp,w,tp)],BA))
    B2=pl(0,1080,-30-14*k,1084,1.03+.03*k);d=over(d,NP.warp(B2,1.));d=over(d,WHS.warp(B2,1.));return finish(d,t)
# ================================================================ 4  all yours
HO4=(1010,280);oy=Spring([(0,-3),(.05,-9),(1.30,-3),(1.95,-7)],0,3.,8.,.65);ot=Spring([(0,0),(.05,-3.),(.40,-1.2),(1.34,3.2),(1.72,.6)],0,3.,9.,.55);ora=Spring([(-1,.40),(-.02,1.),(1.28,.18)],-1,3.,9.,.62);oop=Spring([(0,0.),(.30,1.),(1.28,0.)],0,3.,12.,.5);osh=Spring([(-1,0),(.0,1.),(.45,.35),(1.30,-.2)],-1,3.,9.,.6)
dn4=Spring([(0,0),(1.42,1.),(1.62,0.)],0,3.,11.,.6);dt4=Spring([(0,0),(.35,-2.2),(1.0,.4),(1.9,-1.2)],0,3.,6.,.7)
def c4(t):
    k=ez(t,0,3.);cam=scam(.30-.2*k,1343*(1.10+.02*k),940,222,1.12,3.3);d=street(cam,dark=.95);d=ST.drawLamp(d,cam,t);d=fog(d,t,.35,520);op=MO(t+.15);q='offer' if op<.25 else('offer-half' if op<.6 else 'offer-ah')
    if 1.95<t<2.07:q='shut'
    up_=505.;d=put(d,PUMPN,130,510,812-10*k,222+EYE*up_,1.75*up_/490)
    r,o=ora(t),oop(t-.05);th=-34+40*r-9*o;ph=-38+48*ora(t-.05)-8*o;wh_=5*(ora(t-.10)-r);lean=2.4*(r-.3);B=pl(1150,1080,1330-20*k,1130-10*osh(t),1.10+.02*k);T0=[rot((1050,1080),-lean),rot((1060,480),-lean+ot(t))]
    d=over(d,OBS.draw(T0,B,turn(OB[q],HO4,(56,72),(1120,262),(24,34),oy(t),2*o,(905,130,1180,410))));S2=T0[0][0]@OS+T0[0][1];E=S2+a_(OE-OS,th);Wp=E+a_(OW-OE,th+ph);Tp_=Wp+a_(OT-OW,th+ph*1.12+wh_*3);d=over(d,OA.draw([aff(OS,OE,S2,E),aff(OE,OW,E,Wp),aff(OW,OT,Wp,Tp_),T0[0]],B))
    n=dn4(t);d=put(d,sp('desback',side=1,k=.75,amb=(.50,.38,.33),rim=1.3),540,1080,300-40*k,1250+22*n,1.42+.04*k,rot=math.radians(dt4(t)+2.4*n+.5*math.sin(t*1.7)));return finish(d,t)
# ================================================================ 5  strolling home. horizon at his eyes, boots tied to the street's speed
wlh=Spring([(0,0),(.9,-8),(1.7,4)],0,3.,5.,.8)
def c5(t):
    zc=3.4-1.05*t;hor=280+4*math.sin(t*2);s=.80+.03*ez(t,0,2.3);fy=1452-10*ez(t,0,2.3);cam=(-.05,1-EYE,zc,1.05,960,hor);d=street(cam,dark=.95);X=(ST.lampbase[0]-ST.VP[0])/ST.f*ST.lampZ
    x,y=ST.P(X-1.05,1.,ST.lampZ+.2,cam);u=ST.f/(ST.lampZ+.2-zc)*1.05;d=put(d,PUMPN,130,510,x,y,1.75*u/490);x2,y2=ST.P(X+.62,1.,ST.lampZ+.9,cam);u2=ST.f/(ST.lampZ+.9-zc)*1.05;d=shadow(d,x2,y2,.42*u2,.09*u2,.5,3);d=put(d,DK,DK.ax,DK.ay,x2,y2,2.08*u2/DK.hh,fl=1,rot=.02*math.sin(t*3));d=ST.drawLamp(d,cam,t);d=fog(d,t,.38,520)
    v=1.05;ph=t/1.16+.05;p=walk2(ph,s,fy,hor,stride=.10);n_=p['neck'];hd=math.radians(2.6*math.sin(ph*2*math.pi+.9)-1.5);p['head']=(n_[0]+250*math.sin(hd),n_[1]-250*math.cos(hd)+5*math.sin(ph*4*math.pi+1.2))
    e=WHE[min(len(WHE)-1,int(t*24))];n='b' if 1.05<t<1.17 else('o' if e>.38 else 'n');im=list(WLK[0][n]);im[0]=turn(im[0],(624,300),(70,92),(500,300),(20,30),wlh(t),0,(490,150,760,440));d=drawMan(d,p,im,WAL[0][0],WAL[0][1],place(960,fy,s));return finish(d,t)
# ================================================================ 7  Des on the lever
def c7(t):
    k=ez(t,-.3,6.2);z_=1.02+.07*k;cam=scam(.1-.25*k,1666*z_,1000,300,1.25,3.3);d=street(cam,dark=.95);d=ST.drawLamp(d,cam,t);d=ST.wall(d,POD,1,cam[2]+5.9,cam[2]+8.3,.82,-1.60,cam,light=.26);d=fog(d,t,.32,600)
    P=np.array([[z_,0,960-985*z_-10*k],[0,z_,540-560*z_+18]],float);d=pumpfig(d,t,P,t0=.1,filled=ez(t,1.,4.4));return finish(d,t)
# ================================================================ 8  a full kettle, and a good sniff
KA=Spring([(0,0.),(1.38,-.10),(1.5,1.),(2.88,.0)],0,4.,8.5,.6);KH=Spring([(0,0.),(1.55,.62),(2.42,-.6),(3.15,0.)],0,4.,8.,.55);KY=Spring([(0,0),(.35,2.6),(1.4,0),(2.45,-2.4),(3.2,-1)],0,4.,7.,.7);KIN=Spring([(-1,1.),(-.05,0.)],-1,4.,8.,.55);DUO=pmul(grade(DU,**KGG))
def c8(t):
    k=ez(t,-.4,5);s=1.08+.03*k;cam=scam(.55-.25*k,1240*s,880+30*k,1150-(1079-240)*1.08+4,1.42,3.7);d=street(cam,dark=.95);d=ST.drawLamp(d,cam,t);d=ST.wall(d,POD,1,cam[2]+5.6,cam[2]+8.0,.82,-1.60,cam,light=.26);d=fog(d,t,.32,560)
    sn,h_,inn=KA(t),KH(t),KIN(t);sh=1.72<t<2.95 or .72<t<.84;P=pl(950,1079,790+14*k,1150+16*max(0,inn),s,.35*math.sin(t*1.7));kt=np.array([-34*sn,34*inn-78*sn]);tr=rot((950,1079),-1.6*max(0,sn)-1.0*h_*.6)
    hh_=rot((938,345),8*max(0,h_)+5*min(0,h_),tr[0]@np.array([938,345])+tr[1]+np.array([0,-6*h_]));d=over(d,KD8.draw(P,tr,hh_,kt,-3*sn+3.5*(KA(t-.07)-sn)+1.2*inn*math.sin(t*7),KY(t),int(sh)))
    d=put(d,sp('d-pump',side=1,k=.55,amb=(.40,.30,.26),rim=1.1),0,0,-660-50*k,-330-20*k,1.5+.05*k);zq=1.5+.05*k;d=drops(d,-660-50*k+800*zq,-330-20*k+700*zq,1200,t,1.4,13,col=(200,170,140));return finish(d,t)
SHP=[(0,3.4,c1),SH2[1],(6.6,2.6,c3),(9.2,2.5,c4),(11.7,2.3,c5),(14.0,6.2,_s2.a6),(20.2,5.3,c7),(25.5,3.9,c8),(29.4,5.,_s2.a9)]
END3=O.END3
def frame3(T):
    for a,n,f in SHP:
        if T<a+n-1e-6:return f(T-a)
    return _s2.a9(4.95)
if __name__=='__main__':
    import sys;n=int(sys.argv[1]);out=sys.argv[2];o=[cv2.resize(frame3(float(v)),(1920//n,1080//n),interpolation=cv2.INTER_AREA) for v in sys.argv[3:]];o+=[o[-1]*0]*(-len(o)%n);cv2.imwrite(out,np.vstack([np.hstack(o[i:i+n]) for i in range(0,len(o),n)]))
