"""Jayden as a puppet: his own face from the office drawing, body and arms from the two standing drawings. Short sleeves hide the elbows' tops"""
import sys
from parts2 import *
from puppet import _dir,_ink
KJ=1.24;_MJ=np.array([[KJ,0,-423.],[0,KJ,106.]])
def jp(P,dx=0):return [((x+dx)*KJ-423,y*KJ+106) for x,y in P]
_raw=cv2.imread('/home/claude/w/ep1d/cut/jaystand.png',-1)
def _place(dx):
    r=_raw.astype(np.float32);a=r[...,3:]/255.;r=np.dstack([r[...,:3]*a,r[...,3]]);M_=_MJ.copy();M_[0,2]+=dx*KJ;w=cv2.warpAffine(r,M_,(1920,1080),flags=cv2.INTER_CUBIC);A=np.clip(w[...,3:],0,255);c=np.where(A>1,w[...,:3]/np.maximum(A/255.,1e-3),0);o=np.dstack([np.clip(c,0,255),A]).astype(np.uint8);return grade(o,**IN)
DX=-548   # the second figure moved over the first
_J1=_place(0);_J2=_place(DX);_J1[:,640:]=0;
_md=lambda g,P:np.median(g[pmask(P)>200][:,:3],0)
_ks=_md(OG.g,[(410,600),(450,600),(450,640),(410,640)])/_md(_J1,jp([(665,420),(700,420),(700,450),(665,450)]));print('shirt match',_ks.round(2)) if __name__=='__main__' else None
for _g in(_J1,_J2):_g[...,:3]=np.clip(_g[...,:3]*(1+(_ks-1)*1.),0,255).astype(np.uint8)
_sj=_md(OG.g,[(410,420),(440,420),(440,440),(410,440)])/_md(_J1,jp([(660,275),(690,275),(690,283),(660,283)]))
SKJ=tuple(float(v) for v in _md(_J1,jp([(558,520),(590,520),(590,590),(558,590)])));SKJD=tuple(v*.80 for v in SKJ)
def skinlift(g,P,grow=5,free=None):
    m=pmask(P)>127;b,gr,r=[g[...,i].astype(int) for i in range(3)];c=((r-b>45)&(r>105)&(gr>60)&(g[...,3]>120)&m).astype(np.uint8)*255;c=cv2.morphologyEx(c,cv2.MORPH_OPEN,np.ones((3,3),np.uint8));n,l,st,_=cv2.connectedComponentsWithStats(cv2.dilate(c,np.ones((11,11),np.uint8)));k=1+int(np.argmax(st[1:,4]));c[l!=k]=0
    c=cv2.morphologyEx(c,cv2.MORPH_CLOSE,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(11,11)));cn,_=cv2.findContours(c,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE);f=np.zeros_like(c);cv2.drawContours(f,cn,-1,255,-1)
    if free is not None:f=cv2.max(f,((pmask(free)>127)&(g[...,3]>200)).astype(np.uint8)*255)
    core=f.copy();f=cv2.GaussianBlur(cv2.dilate(f,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(2*grow+1,2*grow+1))),(0,0),1.1);o=g.copy();a=o[...,:3].astype(float);t=np.clip((a.mean(2)-46)/30.,0,1)*(core==0);o[...,:3]=(a*(1-t[...,None])+np.array(INK)*t[...,None]).astype(np.uint8);wh=cv2.dilate(((a.min(2)>118)&(a.max(2)-a.min(2)<48)&(cv2.erode(g[...,3],np.ones((5,5),np.uint8))>235)).astype(np.uint8),np.ones((3,3),np.uint8))>0;o[...,3]=np.where(wh,0,cv2.min(f,g[...,3]));n,l,st,_=cv2.connectedComponentsWithStats((o[...,3]>90).astype(np.uint8));k=1+int(np.argmax(st[1:,4]));o[(cv2.dilate((l==k).astype(np.uint8),np.ones((5,5),np.uint8))==0)]=0;return o
_q=lambda P,dx=0:jp(P,dx)
LJ=dict()   # each lower arm: elbow, wrist, middle of the hand, in the first figure's place
def _low(g,P,E,Wr,tip,dx=0,up=6,free=None):
    e,w,t=[np.array(v) for v in _q([E,Wr,tip],dx)];o=skinlift(g,_q(P,dx),free=_q(free,dx) if free else None);f=(w-e)/np.linalg.norm(w-e);z=e-f*up*KJ;n=np.array([-f[1],f[0]]);return Low(cutp(o,[z+n*200,z-n*200,z-n*200-f*300,z+n*200-f*300],True),e,w,t,sig=24)
LJ['near','rest']=_low(_J1,[(540,488),(600,500),(607,560),(600,620),(628,672),(618,680),(606,668),(606,712),(540,700)],(577,515),(585,628),(588,685),up=40,free=[(535,482),(597,500),(597,612),(585,640),(585,700),(575,714),(535,714)])
LJ['far','rest']=_low(_J1,[(783,492),(805,488),(825,520),(838,650),(820,700),(790,700),(796,655),(792,610)],(795,512),(808,625),(806,680),up=17)
LJ['near','open']=_low(_J2,[(1098,448),(1152,470),(1150,500),(1102,575),(1080,650),(995,655),(995,540),(1055,535),(1080,500)],(1120,462),(1079,555),(1045,620),DX)
LJ['near','open1']=_low(_J2,[(1098,430),(1165,460),(1150,500),(1102,575),(1080,650),(995,655),(995,540),(1055,535),(1080,500)],(1120,462),(1079,555),(1045,620),DX,up=32)
LJ['far','open1']=_low(_J2,[(1333,440),(1370,430),(1400,480),(1445,515),(1515,520),(1515,630),(1450,620),(1400,560),(1335,500)],(1360,478),(1428,545),(1485,590),DX,up=30)
LJ['far','open']=_low(_J2,[(1331,466),(1370,452),(1400,480),(1445,515),(1515,520),(1515,630),(1450,620),(1400,560),(1335,500)],(1360,478),(1428,545),(1485,590),DX)
_c=lambda P:_q(P)
# the sleeves, lifted off as pieces of their own
SLN=cutp(_J1,_c([(626,322),(600,336),(570,360),(520,470),(530,484),(612,512),(626,508),(632,470),(642,425),(648,402),(644,378),(634,350)]))
SLF=cutp(_J1,_c([(765,322),(776,335),(790,345),(805,380),(825,465),(800,488),(779,494),(777,440),(774,390),(768,356)]))
_ink(SLF,_c([(769,350),(774,392),(777,440),(779,490)]),3)
_b=_J1.copy()
for _P in([(500,500),(613,500),(613,604),(640,606),(640,1000),(500,1000)],[(774,486),(900,486),(900,1000),(774,1000)]):_k=pmask(_c(_P))>127;_b[_k]=_J2[_k]
_b=cutp(_b,_c([(545,372),(584,352),(640,400),(640,440),(632,452),(626,500),(606,500),(604,512),(500,512)]),True)
_b=cutp(_b,_c([(766,318),(776,340),(779,400),(782,486),(785,510),(796,552),(796,570),(800,602),(812,745),(900,745),(900,318)]),True)
_ink(_b,_c([(777,430),(779,460),(781,484),(783,500)]),2)
_shc=_md(_J1,_c([(625,530),(632,530),(632,560),(625,560)]))
def _under(o):   # the side of the shirt that the sleeve was hiding
    P=_c([(646,360),(652,420),(652,510),(607,510),(609,470),(607,430),(606,390),(612,350)]);m=pmask(P);u=np.zeros_like(o);u[...,:3]=_shc;u[...,3]=m;a=o[...,3:]/255.;r=o.copy();r[...,:3]=(o[...,:3]*a+u[...,:3]*(1-a)).astype(np.uint8);r[...,3]=np.maximum(o[...,3],m);z=(pmask(_c([(611,486),(638,470),(638,516),(611,516)]))>127);r[z&(r[...,:3].mean(2)<62),:3]=_shc;_ink(r,_c([(607,392),(607,430),(609,470),(607,512),(608,522)]),4);return r
_wz=(pmask(_c([(585,470),(613,470),(613,620),(585,620)]))>127)&(_b[...,:3].min(2)>118)&(_b[...,:3].max(2).astype(int)-_b[...,:3].min(2)<48);_b[cv2.dilate(_wz.astype(np.uint8),np.ones((3,3),np.uint8))>0]=0;_b=_under(_b);_b=cutp(_b,_c([(540,488),(607,488),(607,522),(540,522)]),True);n_,l_,st_,_=cv2.connectedComponentsWithStats((_b[...,3]>40).astype(np.uint8));_b[l_!=1+int(np.argmax(st_[1:,4]))]=0
# his head, neck and nothing else, from the office drawing
_R=[(200,100),(700,100),(700,470),(545,486),(486,494),(470,508),(463,536),(456,540),(425,518),(398,494),(388,472),(345,480),(200,480)]
HMSK=pmask(_R,1.2);_b[...,3]=np.where(pmask([(200,100),(700,100),(700,470),(560,488),(490,496),(474,500),(440,486),(396,482),(386,470),(345,480),(200,480)])>127,0,_b[...,3]);BODYJ=_b
_hs=_c([(700,340)])[0]
BJ=Skin(BODYJ,[(_c([(690,770)])[0],_c([(690,640)])[0]),(_c([(692,580)])[0],_c([(692,430)])[0]),(_c([(628,345)])[0],_c([(640,385)])[0]),(_c([(764,340)])[0],_c([(766,380)])[0])],sig=56,step=16)
_mm=lambda P:_c([P])[0]
SJN=_mm((598,392));SJF=_mm((784,385));KU=122*KJ
SKN=Skin(SLN,[(_mm((640,350)),_mm((640,400))),(_mm((590,390)),_mm((570,480)))],sig=60,step=14);SKF=Skin(SLF,[(_mm((770,340)),_mm((770,390))),(_mm((788,390)),_mm((800,470)))],sig=50,step=14)
RESTJ=dict(REST);RESTJ.update(near=(97.,86.,87.,1.),far=(85.,83.,92.,1.),fh='rest',nh='rest')
WJ={('near','rest'):60,('near','open'):62,('far','rest'):52,('far','open'):64}
def jarm(q,S,au,af,ah,hd,s,who,fs):
    S=np.array(S,float);a=_dir(au);E=S+a*KU*s;w=WJ[who,hd]*s;fd=_dir(af);lim=np.zeros((H,W,4),np.uint8);e_=tuple(np.round(E*16).astype(int));sd=1 if who=='near' else -1
    k0=.62 if who=='near' else .80;str_=hd=='rest' or abs(((af-au+180)%360)-180)<34;l,_=LJ['near','rest'].draw(E,af,ah,s*.88,True,fs) if (who,hd)==('far','rest') else LJ[who,hd+('1' if str_ and hd=='open' else '')].draw(E,af,ah,s,False,fs)
    if str_:limb(lim,np.linspace(S+a*KU*s*(.6 if who=='near' else .86),E-fd*14*s,7),w*(.97 if hd=='rest' else(.80 if who=='near' else .60)),w*(.97 if hd=='rest' else(.80 if who=='near' else .60)),SKJ,SKJD,sd,5.,s=s);return over4(q,over4(lim,l))
    f2=lambda P:[np.round(np.array(P)*16).astype(np.int32)];fn=np.array([-fd[1],fd[0]]);iw=2.0*s;st=30*s
    cv2.circle(lim,e_,int((w/2+iw)*16),(*INK,255),-1,cv2.LINE_AA,4);limb(lim,np.linspace(S+a*KU*s*k0,E,7),w,w,SKJ,SKJD,sd,4.4,s=s);qd=lambda hw,L:[E+fn*hw,E+fd*L+fn*hw,E+fd*L-fn*hw,E-fn*hw]
    cv2.fillPoly(lim,f2(qd(w/2+iw,st)),(*INK,255),cv2.LINE_AA,4);cv2.fillPoly(lim,f2(qd(w/2-2.4*s,st)),(*SKJ,255),cv2.LINE_AA,4);lim=over4(lim,l);cv2.circle(lim,e_,int((w/2-2.4*s)*16),(*SKJ,255),-1,cv2.LINE_AA,4);cv2.fillPoly(lim,f2(qd(w/2-3.2*s,st*.55)),(*SKJ,255),cv2.LINE_AA,4);return over4(q,lim)
# ---- Des: the whole drawn arm, sleeve and sandwich and all, bends as one piece
_dg=OG.g.copy();_dg=cutp(_dg,[(1230,396),(1418,396),(1440,478),(1440,655),(1427,662),(1408,690),(1392,714),(1230,714)]);_BP=[(1230,396),(1420,396),(1420,500),(1376,584),(1363,604),(1377,626),(1387,611),(1431,650),(1400,714),(1230,714)]
DAB=pm(cutp(_dg,_BP));DAA=pm(cutp(_dg,_BP,True));DSH,DEL,DWR=np.array([1444.,512.]),np.array([1388.,664.]),np.array([1312.,588.])
DARM=Skin(_dg,[(DSH,DEL+(DSH-DEL)*.22),(DEL+(DWR-DEL)*.22,DWR+(DEL-DWR)*.12),(DWR,(1330,480))],sig=30,step=10)
_HP=[(1230,396),(1420,396),(1420,500),(1376,584),(1356,612),(1312,652),(1230,652)]   # hand, sandwich and the first half of the forearm: a piece of its own, so the sandwich never bends
_dh=cutp(_dg,_HP);DAB=pm(cutp(_dg,[(1230,396),(1420,396),(1420,500),(1376,584),(1350,586),(1296,622),(1230,622)],True));DHAND=Skin(_dh,[(DEL,DWR+(DEL-DWR)*.22),(DWR+(1,-8),(1290,500)),((1352,560),(1392,470)),((1310,440),(1310,540))],sig=16,step=10)
def des3(d,T,M,q_,keys=()):
    s=float(M[0,0]);n=lambda f,p=0:math.sin(T*f+p);im=OG.im([k for k in keys if k]).copy();im[:, :1236]=0
    m=DBODY[...,3];im=np.where((m>0)[...,None],im,0).astype(np.uint8);_y=(slice(480,670),slice(1428,1448));im[_y]=pm(DBODY)[_y];im=turn(im,(1500,330),(66,86),(1604,330),(30,44),q_['yaw'],q_['pitch'],(1390,225,1700,480))
    t=rot((1525,920),.45*n(1.5,.5)+q_['lean']);p=lambda c:t[0]@np.array(c,float)+t[1];h=rot((1525,450),.6*n(1.1,.7)+q_['tilt'],p((1525,450)));S0=p(DSH);W0=p(DWR+np.array([q_['wx'],q_['wy']+2*n(1.5)]));l1,l2=np.hypot(*(DEL-DSH)),np.hypot(*(DWR-DEL));E0,W0=ik(S0,W0,l1,l2,-1)
    A=aff(DSH,DEL,S0,E0);B=aff(DEL,DWR,E0,W0);C=rot(DWR,q_['wr'],W0);L=DS_.draw([ID_,t,h,h,t],M,im);L=over4(L,DARM.draw([A,B,C],M,DAB));return over(d,over4(L,DHAND.draw([B,C,C,C],M)))
def jay2(d,T,M,p,keys=()):
    s=float(M[0,0]);n=lambda f,q=0:math.sin(T*f+q);im=OG.im([k for k in keys if k]);im=turn(im,(486,392),(62,78),(398,392),(26,40),p['yaw']*12,p['pitch']*7,(310,200,600,520))
    B0=(430,1000);hip=rot(B0,p['hip'],(B0[0]+p['sx'],B0[1]));tx=lambda q,b:b[0]@np.array(q,float)+b[1];ch0=rot((435,780),p['lean']+.35*n(1.6),tx((435,780),hip));ch=(ch0[0],ch0[1]+np.array([0,p['drop']-1.8*n(1.75)]));sr=np.array([0,-p['shr']]);S=lambda c:M[:,:2]@np.array(c,float)+M[:,2]
    q=np.zeros((H,W,4),np.uint8);an,af=p['near'],p['far'];sh=(ch[0],ch[1]+sr)
    q=jarm(q,S(tx(SJF,sh)),*af[:3],p['fh'],s,'far',af[3]);r=rot(SJF,(af[0]-85)*.75);sf=(sh[0]@r[0],sh[0]@r[1]+sh[1]);q=over4(q,SKF.draw([sh,sf],M))
    q=over4(q,BJ.draw([hip,ch,sh,sh],M))
    hb=rot((440,480),p['tilt'],tx((440,480),ch)+np.array([p['hx'],p['hy']+sr[1]*.25]));m=HMSK.astype(np.uint16)[190:545,250:640,None];h=((im[190:545,250:640]*m)//255).astype(np.uint8);A2=M[:,:2]@hb[0];off=np.array([250.,190.]);q=over4(q,cv2.warpAffine(h,np.c_[A2,A2@off+M[:,:2]@hb[1]+M[:,2]],(W,H),flags=cv2.INTER_LINEAR))
    q=jarm(q,S(tx(SJN,sh)),*an[:3],p['nh'],s,'near',an[3]);r=rot(SJN,(an[0]-97)*.75);sn=(sh[0]@r[0],sh[0]@r[1]+sh[1]);q=over4(q,SKN.draw([sh,sn],M));return over(d,q)
if __name__=='__main__':
    o=[];g=np.full((H,W,3),(150,165,170),np.uint8)
    for u in(dict(),dict(near=(110,118,121,1.),far=(66,50,44,1.),fh='open',nh='open',shr=14),dict(near=(100,95,95,1.),far=(70,20,5,1.),fh='open',yaw=.8,tilt=4),dict(near=(104,150,160,1.),nh='open',lean=-2),dict(near=(92,80,80,1.),far=(88,92,98,1.),drop=10,tilt=5),dict(far=(60,-40,-50,1.),fh='open')):
        p=dict(RESTJ);p.update(u);o.append(jay2(g.copy(),1.,sc_(1.02,430,620,960,540),p)[60:1010,660:1300])
    cv2.imwrite('/tmp/z.jpg',np.vstack([np.hstack(o[:3]),np.hstack(o[3:])]))
