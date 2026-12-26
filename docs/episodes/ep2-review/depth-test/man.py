# the man, front on, with working joints
from rig import *
rd=lambda n:cv2.imread('/home/claude/w/depth/cut/'+n+'.png',-1)
F=rd('front');B0=rd('front-noarm');K=1.5
for P_ in([(230,305),(262,312),(252,335),(250,400),(259,452),(262,480),(230,480)],[(602,305),(570,312),(580,335),(582,400),(573,452),(570,480),(602,480)]):
    _m=np.zeros(B0.shape[:2],np.uint8);cv2.fillPoly(_m,[(np.array(P_)*1.5).astype(np.int32)],255,cv2.LINE_AA);B0[...,3]=cv2.min(B0[...,3],255-_m)
J=dict(neck=(624,450),chest=(624,640),pelvis=(624,1000),head=(624,200),SL=(385,530),EL=(300,800),WL=(285,1020),TL=(318,1180),SR=(863,530),ER=(948,800),WR=(963,1020),TR=(930,1180),HL=(500,1060),NL=(452,1374),AL=(440,1620),FL=(400,1735),HR=(748,1060),NR=(800,1374),AR=(812,1620),FR=(850,1735))
EY=[(582,284,20,20),(668,284,20,20)];SKIN=(150,186,236)
aL=[(272,300),(238,318),(190,400),(130,480),(130,820),(248,820),(244,640),(256,570),(262,500),(264,440),(270,380)];aR=[(832-x,y) for x,y in aL]
AL,AR=poly(F,aL,K),poly(F,aR,K)
# whistling lips, moved over from the other drawing
wh=rd('whistle');k=57/51*1.5/(1920/1320);M=np.float32([[k,0,582-954.5*k],[0,k,284-272*k]]);wp=cv2.warpAffine(wh,M,(B0.shape[1],B0.shape[0]),flags=cv2.INTER_CUBIC);mm=np.zeros(B0.shape[:2],np.float32);cv2.ellipse(mm,(622,372),(74,44),0,0,360,1.,-1);mm=cv2.GaussianBlur(mm,(0,0),7)[...,None]
def whistle(im,a):
    """a 0..1: how open the pucker is"""
    q=wp
    if a<1:
        yy,xx=np.mgrid[330:420,560:690].astype(np.float32);cx,cy=628,366;d=np.hypot(xx-cx,yy-cy);z=1+(1/(.55+.45*a)-1)*np.clip(1-d/26,0,1);r=cv2.remap(wp,cx+(xx-cx)*z,cy+(yy-cy)*z,cv2.INTER_LINEAR);q=wp.copy();q[330:420,560:690]=r
    o=im.copy();o[...,:3]=(o[...,:3]*(1-mm)+q[...,:3]*mm).astype(np.uint8);return o
BB=[('pelvis','chest'),('chest','neck'),('neck','head'),('HL','NL'),('NL','AL'),('AL','FL'),('HR','NR'),('NR','AR'),('AR','FR')]
_b=[(J[a],J[b]) for a,b in BB]+[((500,1010),(748,1010))];part=lambda im,k:poly(im,[[(0,0),(1248,0),(1248,1184),(0,1184)],[(0,1090),(624,1090),(624,1872),(0,1872)],[(624,1090),(1248,1090),(1248,1872),(624,1872)]][k])
sB=Skin(part(B0,0),_b);sG=[Skin(part(B0,1),_b,off=(6,7,8)),Skin(part(B0,2),_b,off=(3,4,5))]
sL=Skin(AL,[(J['SL'],J['EL']),(J['EL'],J['WL']),(J['WL'],J['TL'])],sig=32,step=22);sR=Skin(AR,[(J['SR'],J['ER']),(J['ER'],J['WR']),(J['WR'],J['TR'])],sig=32,step=22)
# the arm with a flat palm, for pushing: taken from the other drawing and mirrored
MD=rd('mandoor')[:, ::-1].copy();mw=MD.shape[1];pp=[(500,322),(540,330),(600,410),(625,430),(680,400),(690,300),(750,300),(760,480),(640,560),(560,560),(552,470),(530,400)];PL=poly(MD,[(mw/K-x,y) for x,y in pp],K)
JP=dict(S=(mw-540*K,352*K),E=(mw-592*K,508*K),W=(mw-692*K,452*K),T=(mw-712*K,340*K));PALM=(mw-734*K,405*K)
sP=Skin(PL,[(JP['S'],JP['E']),(JP['E'],JP['W']),(JP['W'],JP['T'])],sig=26,step=20)
def body(p):
    """p: joint name -> where it is now (drawing units). missing ones follow the pelvis"""
    g=lambda n:p.get(n,J[n]);T=[]
    for a,b in BB:
        T.append(aff(J[a],J[b],g(a),g(b),p.get('w'+a,1.)))
    T.append(aff((500,1010),(748,1010),p.get('pl',(500,1010)),p.get('pr',(748,1010))));return T
def arm(side,S,E,W,T,ws=(1,1,1)):
    n='LR'[side>0];return[aff(J['S'+n],J['E'+n],S,E,ws[0]),aff(J['E'+n],J['W'+n],E,W,ws[1]),aff(J['W'+n],J['T'+n],W,T,ws[2])]
def place(x,y,s):return np.array([[s,0,x-624*s],[0,s,y-1749*s]],float)
def pm3(im):return [pmul(part(im,k)) for k in(0,1,2)]
def pmul(im):a=im[...,3:].astype(np.uint16);return np.dstack([(im[...,:3]*a//255).astype(np.uint8),im[...,3]])
# ------------------------------------------------ walking straight at us. ph in turns; feet stay on the ground, which slides away under him
def walk(ph,s,fy,hor,stride=.11):
    """fy: ground line (screen) under his hips, hor: horizon. returns joints. stride: half a step, as a part of his distance"""
    p={};c=math.cos(ph*2*math.pi);up=.5-.5*math.cos(ph*4*math.pi) # highest as the feet pass
    bob=-16*up+6;sway=-20*math.sin(ph*2*math.pi);tilt=.055*math.sin(ph*2*math.pi);dz=(fy-hor)/s
    for n,o in(('L',0.),('R',.5)):
        u=(ph+o)%1
        if u<.5:z=mx(-stride,stride,u/.5);lift=0. # on the ground, going away from us
        else:v=(u-.5)/.5;z=mx(stride,-stride,v*v*(3-2*v));lift=math.sin(v*math.pi)**1.2
        k=1/(1+z);sd=-1 if n=='L' else 1;gy=1749+dz*(k-1);fx=624+sd*(124*k-34*lift*0)-sd*16;H_=(J['H'+n][0]+sway-sd*0,J['H'+n][1]+bob+sd*tilt*124)
        A=(fx,gy-129*k-72*lift);toe=(fx+sd*34*k,gy-14*k-46*lift+(10*lift));kn=((H_[0]+A[0])/2+sd*(10+10*lift),(H_[1]+A[1])/2+(-6-34*lift)+(6 if z<0 else 0));p.update({'H'+n:H_,'N'+n:kn,'A'+n:A,'F'+n:toe,'wA'+n:k,'wN'+n:(1+k)/2+.05*lift})
    pv=(624+sway,1000+bob);p['pelvis']=pv;p['pl']=(500+sway,1010+bob-tilt*124);p['pr']=(748+sway,1010+bob+tilt*124);ct=-.040*math.sin(ph*2*math.pi)
    p['chest']=(624+sway*.55,640+bob);p['neck']=(624+sway*.15-190*ct*.2,450+bob*1.05);p['head']=(p['neck'][0]+3*math.sin(ph*2*math.pi+.6),p['neck'][1]-250+2*up);p['turn']=ct
    for n,o in(('L',.5),('R',0.)): # arms swing against the legs
        sd=-1 if n=='L' else 1;w=math.cos((ph+o+.04)*2*math.pi);S=(J['S'+n][0]+sway*.3,J['S'+n][1]+bob+sd*ct*240);f=max(0,w);b=max(0,-w) # w>0: hand forward, towards us
        E=(S[0]+sd*(80-14*f+8*b),S[1]+270-34*f-26*b);W=(E[0]-sd*(18+52*f-4*b),E[1]+215-78*f-40*b);T=(W[0]-sd*(28+10*f),W[1]+160*(1+.10*f-.08*b));p['a'+n]=(S,E,W,T,(1,1+.08*f-.05*b,1+.17*f-.10*b))
    return p
def drawMan(d,p,im,al,ar,pl,b=0):
    T=body(p);d=over(d,blur4(sG[0].draw(T,pl,im[1]),b));d=over(d,blur4(sG[1].draw(T,pl,im[2]),b));d=over(d,blur4(sB.draw(T,pl,im[0]),b))
    for n,sk,a in(('L',sL,al),('R',sR,ar)):
        if 'a'+n in p:q=p['a'+n];s_=sB.at(J['S'+n],T);v=(s_[0]-q[0][0],s_[1]-q[0][1]);q=tuple((a_[0]+v[0]*g_,a_[1]+v[1]*g_) for a_,g_ in zip(q[:4],(1,.8,.5,.4)))+q[4:];d=over(d,blur4(sk.draw(arm(-1 if n=='L' else 1,*q),pl,a),b))
    return d
