"""moving parts for the opening: nurse and Anna on the floor, Semmelweis kneeling, the crew, the pod"""
import sys
import ep1 as E
from ep1 import *
from ep1 import _MK
import jaypup as JP, parts2 as P2
from jaypup import Low,lift,skinlift,cutp,pmask,pm,Spring,Act,turn,limb,arc,over4,INK,jay2,RESTJ,REST,aff,sleeve,curve
from puppet import _ink,_dir
def _tidy(g,a=260):
    n,l,st,_=cv2.connectedComponentsWithStats((g[...,3]>8).astype(np.uint8));k=st[:,4]<a;k[0]=False;o=g.copy();o[k[l]]=0;return o
def nearfill(g,R):
    """carry the flat colours of a layer on under whatever lies over it (region R), each spot taking the nearest colour that is not ink"""
    ok=(g[...,3]>200)&(g[...,:3].max(2)>=112)&~R;_,lab=cv2.distanceTransformWithLabels((~ok).astype(np.uint8),cv2.DIST_L2,5,labelType=cv2.DIST_LABEL_PIXEL);ys,xs=np.where(ok);L=np.zeros(lab.max()+1,np.int64);L[lab[ys,xs]]=np.arange(len(ys));k=L[lab[R]];o=g.copy();o[R,:3]=g[ys[k],xs[k],:3];o[R,3]=255;return o
def med(g,x,y,r=6):return tuple(float(v) for v in np.median(g[y-r:y+r+1,x-r:x+r+1,:3].reshape(-1,3),0))
def fillp(g,P,c):
    m=pmask(P)[...,None]/255.;g[...,:3]=(g[...,:3]*(1-m)+np.array(c[:3])*m).astype(np.uint8);g[...,3]=np.maximum(g[...,3],m[...,0]*255).astype(np.uint8)
def ang(a,b):return math.degrees(math.atan2(b[1]-a[1],b[0]-a[0]))
class Mv:
    """named movements in story time, each a list of (time, value); every stretch of film gets its own springs"""
    def __init__(s,T0,T1,**K):
        s.T0,s.T1=T0,T1;s.k={}
        for n,v in K.items():
            w,z=(8.,.62) if not isinstance(v,tuple) else v[1:];v=v[0] if isinstance(v,tuple) else v;s.k[n]=Spring(sorted(v,key=lambda q:q[0]),T0-1.5,T1+.2,w,z)
    def __call__(s,n,T):return float(s.k[n](T)) if n in s.k else 0.
def low(L,A,B,ah,s,flip=False):
    """a lower arm from the elbow A to the wrist B, both on screen"""
    d=np.array(B,float)-np.array(A,float);return L.draw(A,ang(A,B),ah,s,flip,float(np.hypot(*d))/(L.F*s))[0]
def skinpart(g,P,cuff=(),grow=5,lo=72,white=None):
    """skin inside P with its ink (and nothing of what is behind), plus a cuff cut by hand"""
    m=pmask(P)>127;b,gr,r=[g[...,i].astype(int) for i in range(3)];c=(r-b>lo)&(r>105)&(gr>60)
    if white is not None:c|=(pmask(white)>127)&(b>118)&(r-b<62)
    c=(c&m&(g[...,3]>120)).astype(np.uint8)*255;c=cv2.morphologyEx(c,cv2.MORPH_OPEN,np.ones((3,3),np.uint8));n,l,st,_=cv2.connectedComponentsWithStats(cv2.dilate(c,np.ones((13,13),np.uint8)));k=1+int(np.argmax(st[1:,4]));c[l!=k]=0
    c=cv2.morphologyEx(c,cv2.MORPH_CLOSE,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(13,13)));cn,_=cv2.findContours(c,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE);f=np.zeros_like(c);cv2.drawContours(f,cn,-1,255,-1);core=f.copy();f=cv2.GaussianBlur(cv2.dilate(f,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(2*grow+1,2*grow+1))),(0,0),1.)
    o=g.copy();a=o[...,:3].astype(float);t=np.clip((a.mean(2)-46)/30.,0,1)*(core==0);o[...,:3]=(a*(1-t[...,None])+np.array(INK)*t[...,None]).astype(np.uint8)
    if len(cuff):q=pmask(cuff);w=(q[...,None]/255.);o[...,:3]=(o[...,:3]*(1-w)+g[...,:3]*w).astype(np.uint8);f=np.maximum(f,q)
    o[...,3]=cv2.min(f,g[...,3]);return o
# ------------------------------------------------ nurse and Anna, on the floor
_g=AN.g;GREY=med(_g,690,520);GREYD=med(_g,560,640);CREAM=med(_g,690,900);SKN=med(_g,640,740);AP=med(_g,1000,690);SKIRT=med(_g,470,720)
_FARP=[(806,600),(812,560),(850,540),(900,556),(905,582),(960,600),(1000,588),(1050,590),(1092,618),(1092,640),(1060,640),(1030,644),(1000,652),(975,660),(840,662),(808,640)]
NFAR=skinpart(_g,_FARP,[(806,600),(812,560),(850,540),(900,556),(905,580),(880,592),(858,622),(856,662),(836,662),(808,640)])
_NEARP=[(508,640),(512,612),(560,592),(622,594),(638,610),(634,650),(622,662),(655,705),(700,742),(745,768),(772,792),(774,840),(752,856),(712,858),(680,830),(640,800),(560,706),(545,690),(520,672)]
NNEAR=skinpart(_g,_NEARP,[(511,640),(514,612),(560,594),(622,596),(633,612),(630,640),(600,646),(572,662),(556,690),(546,688),(522,670)])
_u=_g.copy()
# under the far hand: the top of Anna's knee
_kp=[(966,668),(985,650),(1010,634),(1040,624),(1070,622),(1098,630),(1098,652),(1030,664),(985,690)]
_x=cutp(_u,[(846,560),(900,556),(910,586),(1000,588),(1050,590),(1092,618),(1086,626),(1060,618),(1030,622),(1005,632),(985,646),(966,664),(840,664),(846,600)],True);_u=_x
fillp(_u,_kp,AP);_ink(_u,curve([(972,664),(988,648),(1012,632),(1042,623),(1070,623),(1103,633)]),4)
# under the near arm: only where the arm was
_n=_u.copy();fillp(_n,_NEARP,CREAM);fillp(_n,[(500,600),(530,600),(527,650),(529,690),(533,725),(541,752),(520,752),(505,672)],SKIRT);_ink(_n,curve([(527,640),(528,690),(533,725),(541,750),(551,769)]),4)
fillp(_n,[(508,560),(640,560),(640,615),(580,613),(518,622)],med(_g,590,566,4));_ink(_n,curve([(518,622),(560,615),(600,613),(640,614)]),4);_ink(_n,curve([(527,646),(570,642),(610,641),(640,641)]),3)
_o1=(NNEAR[...,3]>60).astype(np.uint8);_o=cv2.dilate(_o1,np.ones((3,3),np.uint8))>0;_o2=cv2.dilate(_o1,np.ones((13,13),np.uint8))>0;_o2[:694]=0;_o2[694:][(_n[694:,:,:3]!=np.array(CREAM).astype(np.uint8)).any(2)]=0;_o|=_o2;_u[_o]=_n[_o]
_dd=np.abs(_u.astype(int)-_g).max(2)>0;_ys,_xs=np.where(_dd);_R1=np.s_[_ys.min():_ys.max()+1,_xs.min():_xs.max()+1];UND1=pmul(_u)[_R1];UM1=_dd[_R1]
_ANP=[(700,1080),(722,1010),(728,968),(780,935),(820,905),(846,868),(866,840),(864,806),(905,740),(912,712),(965,664),(1010,628),(1050,616),(1098,622),(1180,640),(1190,470),(1290,60),(1750,60),(1750,1080)]
_nb=cutp(_u,_ANP,True);_ab=cutp(_u,_ANP)
NB=Skin(_nb,[((560,980),(640,760)),((700,640),(690,430)),((750,360),(750,110)),((610,230),(660,160)),((560,440),(560,590)),((815,440),(835,590))],sig=52,step=20)
AB=Skin(_ab,[((900,1000),(1400,930)),((1500,900),(1500,700)),((1430,470),(1440,430)),((1440,390),(1440,150)),((1250,570),(1480,590)),((1540,460),(1610,560)),((1570,360),(1490,520)),((1320,640),(1250,720))],sig=44,step=18)
NBm,ABm=(pmask(_ANP,0)<128),(pmask(_ANP,0)>=128)
LFAR=Low(NFAR,(838,602),(985,634),(1060,618),sig=24);LNEAR=Low(NNEAR,(572,628),(684,782),(740,822),sig=26)
FE,FW,FT=np.array([838.,602.]),np.array([985.,634.]),np.array([1060.,618.]);NE_,NW,NT=np.array([572.,628.]),np.array([684.,782.]),np.array([740.,822.])
ap=lambda t,p:t[0]@np.array(p,float)+t[1]
def pair(d,T,M,s,m,keys=()):
    """m(name,T): everything they do. returns the layer"""
    n=lambda f,p=0:math.sin(T*f+p);im=AN.im([k for k in keys if k]).copy();r=im[_R1];r[UM1]=UND1[UM1]
    im=turn(im,(800,280),(72,92),(690,275),(24,34),10*m('nyaw',T),6*m('npit',T),(610,120,905,400));im=turn(im,(1425,300),(76,86),(1550,300),(28,40),-10*m('ayaw',T),6*m('apit',T),(1330,140,1620,410))
    ni=im*NBm[...,None];ai=im*ABm[...,None];sh=m('nshr',T)
    t=rot((620,960),.30*n(1.6,1)+m('nlean',T));up=(t[0],t[1]+np.array([0,-sh*.35-1.6*n(1.6,1)]));shd=(t[0],up[1]+np.array([0,-sh]));h=rot((735,385),.7*n(1.3)+m('ntilt',T),ap(up,(735,385)));cap=rot((620,250),.5*m('ntilt',T-.07),ap(h,(620,250)));cap=(rot((0,0),1.25*(.7*n(1.3)+m('ntilt',T-.08)))[0],None);cap=(cap[0],ap(h,(640,240))-cap[0]@np.array([640.,240.]))
    q=NB.draw([ID_,up,h,cap,shd,shd],M,ni)
    br=n(2.1);tg=m('atight',T);ta=rot((1450,960),.30*br-.4*tg+m('alean',T));bb=(ta[0],ta[1]+np.array([0,-1.5*br]));sa=(ta[0],ta[1]+np.array([0,-2.4*br-9*tg-m('ashr',T)]));ha=rot((1450,400),.8*n(1.1,2)+m('atilt',T),ap(sa,(1450,400))+np.array([0,3*tg]));ar=rot((1370,590),-1.6*tg+.5*br+m('aarm',T),ap(sa,(1370,590))+np.array([5*tg,2.5*tg]));brd=rot((1570,370),.8*n(1.1,2)+.55*m('atilt',T-.16)+1.1*n(1.7),ap(ha,(1570,370)))
    q=over4(q,AB.draw([ID_,bb,sa,ha,ar,sa,brd,bb],M,ai));S=lambda p:M[:,:2]@np.array(p,float)+M[:,2]
    # her far hand stays on Anna's knee unless she lifts it
    W_=FW+np.array([m('hx',T),m('hy',T)-1.1*br*.6]);a0=ang(FW,FT)+m('hr',T);q=over4(q,low(LFAR,S(ap(shd,FE)),S(W_),a0,s))
    # her near hand lies in her lap, and comes up when she explains
    e=ap(shd,NE_);r=rot(NE_,m('gup',T),e);w=ap(r,NW)*(1-.0)+0;w=e+(w-e)*(1-.10*min(1,abs(m('gup',T))/45));q=over4(q,low(LNEAR,S(e),S(w),ang(NW,NT)+m('gup',T)+m('ghr',T),s));return q
# ------------------------------------------------ Semmelweis on one knee, and Anna
_h=SA.g;TRO=med(_h,880,930,4);TROD=tuple(v*.70 for v in TRO);STR=(TRO[0]*1.22,TRO[1]*1.22,TRO[2]*1.22)
_TW=[(664,930),(690,895),(800,885),(832,990),(828,1064),(770,1070),(742,1058),(738,1072),(690,1070),(660,1030)]
_FA=[(716,770),(738,730),(770,712),(830,700),(872,716),(872,770),(836,792),(802,822),(802,880),(830,985),(830,1068),(738,1078),(660,1040),(664,930),(664,905),(690,850),(702,800)]
SFAR=skinpart(_h,_FA,white=_TW)
_CF=[(752,757),(737,750),(738,700),(800,650),(870,660),(900,730),(886,770),(864,778),(872,745),(864,718),(820,706),(784,722),(760,752)]
_ex=np.zeros_like(_h);fillp(_ex,[(782,690),(858,694),(866,722),(862,745),(790,742)],med(_h,800,745,4));_e2=SFAR[...,3]<200;SFAR[_e2&(_ex[...,3]>0)]=_ex[_e2&(_ex[...,3]>0)]
_ink(SFAR,curve([(868,724),(868,752),(848,776),(818,796),(800,812)]),5)
SCUF=cutp(_h,_CF)
_v=_h.copy();_hole=[(735,752),(760,722),(784,708),(824,700),(868,712),(874,745),(862,772),(868,778),(890,769),(905,790),(860,860),(845,960),(840,1080),(655,1080),(655,900),(690,840),(706,806),(720,796)]
_mm_=pmask(_hole,0)>127;_only=cv2.dilate((SFAR[...,3]>60).astype(np.uint8),np.ones((13,13),np.uint8))>0;_only&=~(pmask(_CF)>127)
_fl=np.zeros_like(_h);fillp(_fl,[(640,842),(700,812),(760,794),(830,776),(885,768),(925,785),(950,850),(900,1085),(640,1085)],TRO);_sh=pmask([(640,842),(715,806),(722,880),(700,960),(705,1085),(640,1085)])>127;_fl[_sh,:3]=TROD
for _c in([(716,1085),(712,960),(738,880),(800,828),(860,806)],[(760,1085),(758,985),(778,905),(824,856),(870,838)],[(806,1085),(806,1000),(820,935),(852,888),(886,874)]):cv2.polylines(_fl,[np.round(curve(_c)*16).astype(np.int32)],False,(*STR,255),5,cv2.LINE_AA,4)
_ink(_fl,curve([(640,842),(700,812),(760,794),(830,776),(885,768)]),5)
_v[_only]=_fl[_only];_R2=(slice(690,1080),slice(650,910));UND2=pmul(_v)[_R2];UM2=_only[_R2]
_AP2=[(958,0),(958,900),(944,960),(922,1080),(1900,1080),(1900,0)];_vs=cutp(_v,_AP2,True);_va=cutp(_v,_AP2);SMm,SAm=pmask(_AP2,0)<128,pmask(_AP2,0)>=128
SB=Skin(_vs,[((300,1080),(900,1080)),((880,800),(700,1000)),((430,900),(450,560)),((590,470),(640,130)),((730,540),(850,690)),((300,560),(330,820)),((420,870),(640,1040)),((500,230),(480,150))],sig=50,step=20)
SAB=Skin(_va,[((950,1060),(1700,1060)),((1450,930),(1460,840)),((1480,600),(1480,560)),((1500,470),(1490,190)),((1250,740),(1590,770)),((1700,600),(1700,700)),((1640,440),(1560,600)),((1300,640),(1240,720))],sig=52,step=20)
SFAR=cutp(SFAR,[(740,690),(790,688),(880,692),(880,740),(870,780),(840,800),(800,1000),(840,1000),(840,1085),(640,1085),(640,900),(690,790)]) if 0 else SFAR
SFK=Skin(SFAR,[((822,728),(758,838)),((752,850),(735,930)),((745,975),(745,1060))],sig=24,step=10);SCK=pm(SCUF)
CUK=Skin(SCUF,[((760,740),(870,730))],sig=60,step=16)
def kneel(d,T,M,s,m,keys=(),dn=1.):
    n=lambda f,p=0:math.sin(T*f+p);im=SA.im([k for k in keys if k]).copy();r=im[_R2];r[UM2]=UND2[UM2]
    im=turn(im,(705,330),(78,104),(545,310),(30,48),12*m('syaw',T),8*m('spit',T),(590,90,800,480));im=turn(im,(1455,360),(80,92),(1615,365),(28,44),-11*m('ayaw',T),6*m('apit',T),(1345,180,1690,480))
    si=im*SMm[...,None];ai=im*SAm[...,None];off=np.array([30*(1-dn),-46*(1-dn)]);sh=m('sshr',T)
    t=rot((430,1050),-3.5*(1-dn)+.45*n(1.7)+m('slean',T),np.array([430.,1050.])+off);up=(t[0],t[1]+np.array([0,-sh*.35-1.8*n(1.7)]));sd=(t[0],up[1]+np.array([0,-sh]));h=rot((600,455),.8*n(1.2)+m('stilt',T),ap(up,(600,455))+np.array([0,m('shy',T)]));leg=(np.eye(2),np.array([20*(1-dn),-46*(1-dn)]))
    ua=rot((720,540),m('sua',T),ap(sd,(720,540)));q=SB.draw([leg,leg,up,h,ua,sd,((t[0]+np.eye(2))/2,(t[1]+leg[1])/2),h],M,si)
    E1=ap(ua,(822,728));fa=rot((822,728),m('sfa',T)+m('sua',T)*.3,E1);W1=ap(fa,(755,845));ha=rot((755,845),m('sfa',T-.07)*.55+m('sha',T),W1);tw=rot((745,960),.35*m('sfa',T-.16)+6*(m('sfa',T-.05)-m('sfa',T-.15))*.35+.8*n(1.3),ap(ha,(745,960)))
    q=over4(q,SFK.draw([fa,ha,tw],M));q=over4(q,CUK.draw([ua],M))
    br=n(2.1,1);ct=m('acon',T);ta=rot((1560,1010),.30*br+1.8*ct+m('alean',T)+.4*ct*math.sin(T*13));bb=(ta[0],ta[1]+np.array([0,-2.*br]));sa=(ta[0],ta[1]+np.array([0,-3*br-10*ct-m('ashr',T)]));ha=rot((1500,510),.8*n(1.3,2)+m('atilt',T)+2.5*ct,ap(sa,(1500,510))+np.array([0,5*ct]));tg=m('atight',T)+ct
    ar=rot((1420,740),-1.5*tg+.4*br,ap(sa,(1420,740))+np.array([6*tg,3*tg]));brd=rot((1650,430),.7*n(1.3,2)+.55*m('atilt',T-.16)+1.0*n(1.6),ap(ha,(1650,430)));return over4(SAB.draw([ID_,bb,sa,ha,ar,sa,brd,bb],M,ai),q)
# ------------------------------------------------ the pod: Des, his spanner arm, his sandwich, and Mate behind him, all loose from the painting
_pe,_pd=rd('pod-empty'),rd('podes');_df=(np.abs(_pe.astype(int)-_pd).max(2)>22).astype(np.uint8)*255;_df[:, :818]=0;_df[:,1233:]=0;_df[:230]=0;_df[950:]=0
_df=cv2.morphologyEx(_df,cv2.MORPH_CLOSE,np.ones((3,3),np.uint8));_n2,_l2,_s2,_=cv2.connectedComponentsWithStats(_df)
for _i in range(1,_n2):
    if _s2[_i,4]<900:_df[_l2==_i]=0
for _P in([(824,652),(846,600),(900,618),(930,660),(985,690),(960,702),(905,692),(850,672)],[(1066,628),(1090,612),(1130,604),(1150,612),(1160,690),(1140,704),(1095,710)],[(1138,730),(1160,712),(1231,716),(1231,734),(1200,750)]):cv2.fillPoly(_df,[np.array(_P,np.int32)],255)
for _x,_y,_r in((1160,532,24),(1203,530,24),(1131,431,20),(1110,464,12),(1055,382,14),(1094,384,11),(1150,665,14),(1155,640,10),(1155,682,10)):cv2.circle(_df,(_x,_y),_r,255,-1)
PDG=PD.g.copy();PDG[...,3]=cv2.GaussianBlur(_df,(0,0),.8)
_MTP=[(1233,380),(1180,396),(1116,390),(1106,404),(1114,420),(1113,434),(1124,446),(1121,455),(1112,462),(1096,456),(1088,474),(1078,492),(1052,494),(1072,520),(1088,560),(1101,606),(1100,626),(1062,640),(1056,680),(1050,760),(1062,800),(1071,850),(1068,860),(1066,960),(1233,960)]
_SWP=[(1060,640),(1070,622),(1094,612),(1110,600),(1134,600),(1154,614),(1156,626),(1170,644),(1170,668),(1166,690),(1146,694),(1146,706),(1122,718),(1088,716),(1076,700),(1062,664)]
_SPN=[(816,656),(838,602),(872,606),(884,618),(880,636),(934,656),(964,634),(984,636),(1000,600),(1000,566),(1030,564),(1054,582),(1058,598),(1036,622),(1010,650),(1014,674),(1004,684),(978,704),(962,704),(956,740),(930,756),(906,744),(906,716),(930,700),(900,694),(844,678)]
_drk=(cv2.dilate((PDG[...,:3].max(2)<104).astype(np.uint8),np.ones((5,5),np.uint8))>0)&(_df>0);_grow=lambda P,k=11:(pmask(P,0)>127)|((cv2.dilate(pmask(P,0),np.ones((k,k),np.uint8))>127)&_drk)
_SWM=_grow(_SWP);_notM=~(pmask(_MTP,0)>127);_DESM=(_notM|((cv2.dilate(_notM.astype(np.uint8),np.ones((13,13),np.uint8))>0)&_drk))&~_SWM
_isM=(pmask(_MTP,0)>127)&~_SWM;MTG=PDG.copy();MTG[~_isM]=0;_nr=lambda m,k:cv2.dilate(m.astype(np.uint8),np.ones((k,k),np.uint8))>0;_lo=cv2.dilate((PDG[...,:3].max(2)<128).astype(np.uint8),np.ones((3,3),np.uint8))>0;MTG[(_nr(_notM&(_df>0),17)|_nr(_SWM,13))&_lo]=0;MTG=_tidy(MTG)
# Mate goes on a little way behind him, so he can move without leaving a hole
_ho=((pmask(_SWP,0)>127)|((pmask(_MTP,0)<=127)&(cv2.dilate(_isM.astype(np.uint8)&(_df>0),np.ones((33,33),np.uint8))>0)&(_df>0)))
_hx=_ho.copy();_hx[:, :1040]=False
_ORG,_LEAF=med(PD.g,1130,545,4),med(PD.g,1074,500,3)
_mb=MTG.copy();fillp(_mb,[(1040,470),(1100,452),(1110,480),(1100,540),(1076,520),(1046,494)],_LEAF);_ow=MTG[...,3]>60;_mb[_ow]=MTG[_ow]
_st2=curve([(1138,574),(1112,596),(1092,640),(1084,700),(1084,740)]);_l=np.zeros((1080,1920,4),np.uint8);cv2.polylines(_l,[np.round(_st2*16).astype(np.int32)],False,(*INK,255),44,cv2.LINE_AA,4);cv2.polylines(_l,[np.round(_st2*16).astype(np.int32)],False,(*_ORG,255),35,cv2.LINE_AA,4)
_k=(_mb[...,3]<60);_mb[_k&(_l[...,3]>0)]=_l[_k&(_l[...,3]>0)]
_R=((_nr(_mb[...,3]>200,17)&_DESM)|(_nr(_mb[...,3]>200,7)&_SWM)|_nr(_SWM,9)&_nr(_mb[...,3]>200,9)&_lo)&(_mb[...,3]<=200)&(_df>0);_mb=nearfill(_mb,_R)
MTS=Skin(_mb,[((1085,945),(1085,780)),((1084,740),(1100,620)),((1160,560),(1200,500)),((1180,440),(1230,400)),((1060,500),(1090,470)),((1120,470),(1131,425)),((1130,740),(1230,740)),((1185,660),(1210,640)),((1205,610),(1198,715))],sig=20,step=10)
SWG=PDG.copy();SWG[~_SWM]=0;SWG=_tidy(SWG);SPG=PDG.copy();SPG[~_grow(_SPN,9)]=0;SPG=_tidy(SPG)
_b3=PDG.copy();_b3[~_DESM]=0;_b3[_nr(_SWM,3)&_lo]=0;_b3=_tidy(_b3);_f=_b3.copy();SHT,BLT,KHA=med(PD.g,960,600,5),med(PD.g,972,728,2),med(PD.g,930,800,5)
_o=_nr(SPG[...,3]>40,5)&(PDG[...,3]>60);_o[:, :900]=False;_b3=nearfill(_b3,_o|(_nr(_b3[...,3]>200,9)&_SWM&(np.arange(1080)[:,None]<700)));_b3[(SPG[...,3]>40)&(np.arange(1920)[None]<900)]=0
_dd=np.abs(_b3.astype(int)-PD.g).max(2)>0;UND3=pmul(_b3);DM3=(UND3[...,3]>0)
DSB=Skin(_b3,[((950,945),(1000,760)),((1000,720),(1000,540)),((1020,470),(1040,280)),((880,540),(870,600)),((1080,560),(1085,610))],sig=30,step=12)
SPS=Skin(SPG,[((835,640),(905,668)),((955,680),(1040,575)),((960,690),(935,735))],sig=16,step=8);SWS=Skin(SWG,[((1110,610),(1115,710)),((1150,640),(1155,690))],sig=40,step=14)
OPN=np.zeros((1080,1920),np.uint8);OPN[:, :1233]=255;SK3=med(PD.g,880,660,4)
PD.p['desblink']=PD.crop(pmul(grade(shut(PD.raw,[(1049,381,26,21,1072,372),(1094,384,17,19,1072,372)]),**E.PG)));PD.c.clear()
def crewpod(d,T,M,m,keys=(),pop=0.,bg=None):
    """everybody in the doorway. the doorway itself is already painted"""
    s=float(M[0,0]);n=lambda f,p=0:math.sin(T*f+p);S=lambda p:M[:,:2]@np.array(p,float)+M[:,2]
    pt=rot((1085,930),.5*n(1.4)+m('mlean',T),(1085+m('mx',T),930+pop));mh=rot((1110,600),1.0*n(1.6,1)+m('mtilt',T),ap(pt,(1110,600)));lf=lambda c,a,l:rot(c,a*n(1.9,l)+.6*m('mtilt',T-.12)-(m('mtilt',T)-m('mtilt',T-.12))*.8,ap(mh,c));w=m('write',T);pn=rot((1165,690),2.2*w*math.sin(T*21),ap(pt,(1165,690))+np.array([w*(3*math.sin(T*2.3)+2.2*math.sin(T*21)),w*1.6*math.sin(T*25+1)]))
    q=MTS.draw([ID_,pt,mh,lf((1175,480),3,0),lf((1095,500),-3,1),lf((1130,470),3,2),pt,pn,pn] if pop==0 else [pt,pt,mh,lf((1175,480),3,0),lf((1095,500),-3,1),lf((1130,470),3,2),pt,pn,pn],M);_cx=cv2.warpAffine(OPN,M,(W,H));q=cv2.multiply(q,cv2.merge([_cx]*4),scale=1/255.)
    im=PD.im([k for k in keys if k]).copy();im[...,3]=cv2.min(im[...,3],PDG[...,3]);im=((im.astype(np.uint16)*PDG[...,3:].astype(np.uint16))//255).astype(np.uint8);im[...,3]=UND3[...,3];zz=slice(545,960);im[zz]=UND3[zz];im[~DM3]=0
    im=turn(im,(1065,405),(62,82),(985,400),(22,36),11*m('dyaw',T),7*m('dpit',T),(900,310,1140,500))
    sh=m('dshr',T);t=rot((1000,740),.4*n(2.)+m('dlean',T));up=(t[0],t[1]+np.array([0,-1.4*n(2.)-sh*.5]));sd=(t[0],up[1]+np.array([0,-sh*.6]));h=rot((1010,480),.6*n(1.2)+m('dtilt',T)+m('chew',T)*.7*math.sin(T*9),ap(up,(1010,480))+np.array([0,m('chew',T)*1.5*math.sin(T*9)]))
    # sandwich hand: the forearm stays behind the sandwich
    b=np.array([m('bx',T),m('by',T)]);el=ap(sd,(1078,676));c=ap(up,(1112,662))+b;L=np.zeros((H,W,4),np.uint8);up_=max(0.,-b[1]-6)
    q=over4(q,DSB.draw([ID_,up,h,sd,sd],M,im))
    if up_>0:
        e2=el+np.array([10*min(1,up_/60),8*min(1,up_/60)]);cv2.circle(L,tuple(np.round(S(e2)*16).astype(int)),int(23*s*16),(*INK,255),-1,cv2.LINE_AA,4);limb(L,np.linspace(S(e2),S(c+np.array([4,10])),7),46*s,35*s,SK3,tuple(v*.88 for v in SK3),1,4.4,s=s);cv2.circle(L,tuple(np.round(S(e2)*16).astype(int)),int(18.6*s*16),(*SK3,255),-1,cv2.LINE_AA,4);q=over4(q,L)
    sw=rot((1112,662),m('br',T),c);q=over4(q,SWS.draw([sw,sw],M))
    e=ap(sd,(838,642));fa=rot((838,642),m('sp',T)+.5*n(1.7),e);wr=rot((958,684),m('sp',T)+m('spw',T)+.5*n(1.7),ap(fa,(958,684)));q=over4(q,SPS.draw([fa,wr,wr],M));return over(d,q)
# the close pod shot: the painting is never cut. one mesh, everybody bends inside it, the doorway is held still by its own edges
PWS=Skin(PD.g,[((785,60),(785,1030)),((1246,60),(1246,1030)),((820,75),(1210,75)),((820,985),(1210,985)),((858,210),(858,520)),((1000,945),(1000,770)),((985,720),(1000,540)),((1025,475),(1055,300)),((900,350),(1160,330)),((1030,250),(1030,200)),
  ((845,628),(905,664)),((952,682),(1036,578)),((960,692),(934,738)),((1112,612),(1115,706)),((1150,640),(1156,690)),((1085,945),(1088,770)),((1130,745),(1185,745)),((1160,555),(1205,505)),((1150,440),(1185,428)),((1100,500),(1110,470)),((1190,655),(1210,612))],sig=24,step=12)
JAMB=PE.copy();JAMB[:, :1235]=0
def crewwhole(d,T,M,m,keys=()):
    n=lambda f,p=0:math.sin(T*f+p);im=turn(PD.im([k for k in keys if k]).copy(),(1065,405),(62,82),(985,400),(22,36),8*m('dyaw',T),5*m('dpit',T),(900,310,1140,500))
    sh=m('dshr',T);t=rot((1000,760),.35*n(2.)+.7*m('dlean',T));up=(t[0],t[1]+np.array([0,-1.4*n(2.)-sh*.8]));c=m('chew',T);h=rot((1010,480),.6*n(1.2)+.8*m('dtilt',T)+c*.7*math.sin(T*9),ap(up,(1010,480))+np.array([0,c*1.5*math.sin(T*9)]))
    e=ap(up,(845,632));a=.55*m('sp',T)+.4*n(1.7);fa=rot((845,632),a,e);wr=rot((955,684),a+.6*m('spw',T),ap(fa,(955,684)));sw=rot((1112,680),.8*m('br',T)+.5*n(1.5),ap(up,(1112,680))+np.array([0,m('by',T)]))
    pt=rot((1088,930),.35*n(1.4)+.7*m('mlean',T));mh=rot((1120,590),.8*n(1.6,1)+.8*m('mtilt',T),ap(pt,(1120,590)));lf=rot((1150,480),2.*n(1.9)-1.2*(m('mtilt',T)-m('mtilt',T-.12)),ap(mh,(1150,480)));w=m('write',T);pn=rot((1195,680),1.6*w*math.sin(T*21),ap(pt,(1195,680))+np.array([w*(2.5*math.sin(T*2.3)+1.6*math.sin(T*21)),w*1.2*math.sin(T*25+1)]))
    return over(over(d,PWS.draw([ID_]*6+[up,h,h,h,fa,wr,wr,sw,sw,pt,pt,mh,lf,lf,pn],M,im)),cv2.warpAffine(JAMB,M,(W,H),flags=cv2.INTER_AREA))
# ------------------------------------------------ the crew at the wall
_c3=CR.g
_DAP=[(420,465),(462,438),(464,424),(453,398),(452,336),(470,305),(600,305),(600,530),(432,530),(428,490)];DA3=cutp(_c3,_DAP);DA3[:, :410]=0;DA3[:,640:]=0
_DSP=[(190,470),(196,452),(262,470),(246,560),(242,612),(256,644),(292,654),(330,660),(334,690),(324,724),(284,720),(260,694),(242,684),(240,694),(204,692),(180,660),(184,642),(140,646),(120,600),(150,580),(196,610),(192,540)]
DS3=cutp(_c3,_DSP);DS3[:,640:]=0;_db=_c3.copy();_db[:,640:]=0;_db=cutp(cutp(_db,_DAP,True),[(180,466),(250,470),(250,600),(243,700),(100,720),(100,560)],True)
_f=_db.copy();KH3=med(_c3,330,620,5);fillp(_f,[(252,590),(345,590),(345,722),(242,712)],KH3);_ink(_f,curve([(256,560),(251,620),(246,680),(243,712)]),4);_o=cv2.dilate((DS3[...,3]>60).astype(np.uint8),np.ones((9,9),np.uint8))>0;_o[:, :242]=False;_o[:560]=False;_db[_o]=_f[_o];DUND=pmul(_db);DUM=_o
DB3=Skin(_db,[((250,1060),(400,1060)),((330,900),(330,760)),((330,700),(340,430)),((325,370),(330,90)),((225,360),(225,450)),((420,340),(440,430)),((210,110),(230,150)),((470,170),(500,200))],sig=34,step=16)
DA3S=Skin(DA3,[((426,440),(448,486)),((462,494),(530,452)),((552,420),(500,350)),((470,420),(560,340)),((560,440),(575,370))],sig=17,step=9);DS3S=Skin(DS3,[((222,470),(216,610)),((215,650),(215,680)),((140,610),(310,695))],sig=24,step=10)
_ja=CR.g.copy();_ja[:, :640]=0;_ja[:,1250:]=0
JW=Skin(_ja,[((880,1040),(1050,1010)),((960,900),(980,780)),((980,720),(985,450)),((990,370),(980,90)),((850,400),(845,470)),((848,500),(850,680)),((1075,380),(1080,460)),((1082,500),(1094,670))],sig=36,step=16)
def three(d,T,M,m,keys=(),st=None,jay=True):
    s=float(M[0,0]);n=lambda f,p=0:math.sin(T*f+p);im=CR.im([k for k in keys if k]).copy();st=st or (lambda d,q:over(d,q))
    di=im.copy();di[:,640:]=0;di[...,3]=np.where(DUND[...,3]>0,di[...,3],0);di[DUND[...,3]==0]=0;di[DUM]=DUND[DUM];di=turn(di,(312,220),(52,70),(408,225),(20,30),9*m('dyaw',T),6*m('dpit',T),(240,125,440,305))
    sh=m('dshr',T);t=rot((330,745),.4*n(1.7)+m('dlean',T));up=(t[0],t[1]+np.array([0,-1.4*n(1.7)-sh*.4]));sd=(t[0],up[1]+np.array([0,-sh]));h=rot((328,370),.7*n(1.1)+m('dtilt',T),ap(up,(328,370)));br=rot((330,120),.0+.25*(m('dtilt',T-.1)-m('dtilt',T)),ap(h,(330,120)));br=(br[0]@h[0],ap(h,(330,120))-br[0]@h[0]@np.array([330,120.]))
    a=rot((424,400),m('da',T),ap(sd,(424,400)));f=rot((455,494),m('da',T)+m('df',T)+.7*n(1.7,.6),ap(a,(455,494)));w=rot((560,430),m('da',T)+m('df',T)+m('dw',T),ap(f,(560,430)));L=DA3S.draw([a,f,w,w,w],M);L=over4(L,DB3.draw([ID_,ID_,up,h,sd,sd,br,br],M,di))
    a2=rot((224,420),m('ds',T)+.6*n(1.5,2),ap(sd,(224,420)));w2=rot((215,640),m('ds',T)*1.2+m('dsw',T)+.6*n(1.5,2),ap(a2,(215,640)));L=over4(L,DS3S.draw([a2,w2,w2],M));d=st(d,L)
    if jay:
        ji=im.copy();ji[:, :640]=0;ji[:,1250:]=0;ji=turn(ji,(1008,205),(54,70),(915,225),(22,34),9*m('jyaw',T),6*m('jpit',T),(890,115,1062,300));sh=m('jshr',T);t=rot((975,770),.5*n(1.5,1)+m('jlean',T));up=(t[0],t[1]+np.array([0,-1.4*n(1.6,1)-sh*.4]));sd=(t[0],up[1]+np.array([0,-sh]));h=rot((985,365),.8*n(1.2,2)+m('jtilt',T),ap(up,(985,365)))
        a=rot((850,420),m('ja',T)+.7*n(1.5),ap(sd,(850,420)));b=rot((1078,410),m('jb',T)-.7*n(1.5,1),ap(sd,(1078,410)));d=st(d,JW.draw([ID_,ID_,up,h,sd,a,sd,b],M,ji))
    return mate(d,T,M,m,keys,st,im)
# Mate's talking jaw is bigger than her shut one: the whole jaw comes from the talking drawing for as long as a line lasts
_tk=rd('crew3b-talk');_mf=Face(CR.raw,_tk,(1475,280,195,100),(1605,330),13,None)
def _shutjaw():
    o=_mf.v['open'].copy();c=med(o,1572,326,3);P=np.array([(1586,338),(1590,326),(1604,314),(1622,311),(1630,314),(1627,330),(1622,344),(1610,349),(1594,348)],np.int32);m=np.zeros(o.shape[:2],np.uint8);cv2.fillPoly(m,[P],255,cv2.LINE_AA);m=m[...,None]/255.;o[...,:3]=(o[...,:3]*(1-m)+np.array(c)*m).astype(np.uint8)
    l=np.zeros(o.shape[:2],np.uint8);cv2.polylines(l,[np.round(curve([(1593,336),(1602,329),(1613,326),(1624,327)])*16).astype(np.int32)],False,255,4,cv2.LINE_AA,4);l=l[...,None]/255.;o[...,:3]=(o[...,:3]*(1-l)+np.array([14,22,52])*l).astype(np.uint8);return o
for _k,_v in(('mateopen',_mf.v['open']),('matehalf',_mf.v['half']),('mateshut',_shutjaw())):CR.p[_k]=CR.crop(pmul(grade(_v,**CG)))
CR.c.clear()
_mu=lay(CR.g,1250,1920);_mu[...,3]=np.maximum(_mu[...,3],lay(_mf.v['open'],1250,1920)[...,3]);CMT=Skin(_mu,CM.B,sig=27,step=14)
def matemouth(T):return mouth('mate',T) or ('mateshut' if 47.84<=T<51.80 else None)
def mate(d,T,M,m,keys=(),st=None,im=None):
    n=lambda f,p=0:math.sin(T*f+p);im=CR.im([k for k in keys if k]) if im is None else im;st=st or (lambda d,q:over(d,q))
    mi=im.copy();mi[:, :1250]=0;tm=rot((1570,760),.8*n(1.4,2)+m('mlean',T));hm=rot((1580,400),1.4*n(1.6,1)+m('mtilt',T),ap(tm,(1580,400))+np.array([0,m('mhy',T)]));lag=lambda q:(m('mtilt',T-q)-m('mtilt',T))*1.1+.8*(m('mlean',T-q)-m('mlean',T))
    A,F,HA=m('ma',T),m('mf',T),m('mh',T);ua=rot((1580,520),A,ap(tm,(1580,450))+rot((0,0),A)[0]@np.array([0.,70.]) if 0 else ap(tm,(1580,520)));fo=rot((1695,520),F,ap(ua,(1695,520)));hd=rot((1830,470),HA,ap(fo,(1830,470)));fg=lambda c,k:(lambda r:rot(c,HA+k*(m('mh',T-.06)-HA)*.5,ap(hd,c)))(0)
    l1=rot((1520,190),3.5*n(1.9)+lag(.10),ap(hm,(1520,190)));l2=rot((1640,180),-3.5*n(1.9,.8)+lag(.13),ap(hm,(1640,180)));l1=(rot((0,0),0)[0]@l1[0],l1[1]);d=st(d,CMT.draw([ID_,tm,hm,ua,fo,tm,l1,l2,hm,hd,hd,hd],M,mi));return d
if __name__=='__main__':
    which=sys.argv[1] if len(sys.argv)>1 else 'n'
    o=[];Z=lambda **k:(lambda n,T:k.get(n,0.))
    if which=='p':
        for k in(dict(),dict(by=-150,bx=-14,br=-12,dtilt=3),dict(sp=-12,spw=-6,dyaw=-1,dtilt=-5,mtilt=6),dict(mlean=4,mtilt=-7,dlean=-3,dshr=10)):
            g=np.full((H,W,3),(150,165,170),np.uint8);M=np.array([[1.,0,0],[0,1.,0.]]);g=cv2.warpAffine(PE,M,(W,H))[...,:3];o.append(crewpod(g,1.,M,Z(**k),['desopen' if 'by' in k else None])[60:1040,760:1330])
        cv2.imwrite('/tmp/A-t.jpg',np.hstack(o));sys.exit()
    if which=='c':
        for k in(dict(),dict(df=40,da=-6,dw=-14,dyaw=1,dtilt=4,dshr=8,ds=-8,ma=62,mf=96,mh=154,mtilt=-5,ja=5,jb=-5),dict(df=-14,ds=9,dtilt=-5,ma=50,mf=-30,mh=-6,mtilt=5,mlean=2,jtilt=-5,jyaw=1,jshr=10),dict(ma=45,mf=-5,mh=42,df=70)):
            g=np.full((H,W,3),(150,165,170),np.uint8);M=np.array([[1.,0,0],[0,1.,0.]]);o.append(three(g,1.,M,Z(**k)))
        cv2.imwrite('/tmp/A-t.jpg',np.vstack([np.hstack(o[:2]),np.hstack(o[2:])]));sys.exit()
    if which=='s':
        for k in(dict(),dict(sfa=30,sua=-6),dict(sfa=42,sua=-14,sha=-20,sshr=12,syaw=.8,stilt=-4),dict(sfa=-14,syaw=-1,stilt=5,spit=1,acon=1),dict(acon=0,ayaw=1,atilt=-5,atight=1),dict(sfa=60,sua=-20)):
            g=np.full((H,W,3),(150,165,170),np.uint8);M=np.array([[1,0,0],[0,1,0.]]);o.append(over(g,kneel(g,1.,M,1.,Z(**k)))[40:1080,150:1760])
    else:
     for k in(dict(),dict(hy=-22,hr=-14,nyaw=1,ntilt=3,atight=1,atilt=-4),dict(gup=-48,ghr=-10,nyaw=.8,nshr=8,ntilt=-3,ayaw=-1),dict(gup=-22,ghr=14,nyaw=-1.1,ntilt=-6,ayaw=1,atilt=4,apit=1),dict(gup=-75,ghr=20,hy=-6),dict(nlean=2,alean=-1.5,atight=1.4,ashr=8)):
        g=np.full((H,W,3),(150,165,170),np.uint8);M=np.array([[1,0,0],[0,1,0.]]);o.append(over(g,pair(g,1.,M,1.,Z(**k)))[40:1070,300:1660])
    cv2.imwrite('/tmp/A-t.jpg',np.vstack([np.hstack(o[i:i+2]) for i in(0,2,4)]))
