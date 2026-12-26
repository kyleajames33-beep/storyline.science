from eng import *
from PIL import Image,ImageDraw,ImageFont
import functools
rd=lambda n:cv2.imread('/home/claude/w/depth/cut/'+n+'.png',-1)
ST=Street()
sp=functools.lru_cache(None)(lambda n,**k:Sp(grade(rd(n),**k)) if k else Sp(rd(n)))
NIGHT=dict(amb=(.80,.60,.50));POD=Sp(rd('pod')[380:1520,95:1080])
def txt(s,size,font='im-fell-double-pica',col=(236,226,206)):
    f=ImageFont.truetype(f'/home/claude/w/depth/font/{font}.ttf',size);b=f.getbbox(s);im=Image.new('RGBA',(b[2]-b[0]+40,b[3]-b[1]+40),(*col,0));ImageDraw.Draw(im).text((20-b[0],20-b[1]),s,font=f,fill=(*col,255));a=np.array(im);return a[...,[2,1,0,3]]
def label(d,sp_,x,y,o):
    if o<=0:return d
    sh=sp_.m[0].copy();sh[...,:3]=0;q=np.float32([[1,0,x-sp_.w/2],[0,1,y-sp_.h/2]]);s=cv2.warpAffine(sh,q,(W,H));d=over(d,blur4(s,6),o*.9);return over(d,cv2.warpAffine(sp_.m[0],q,(W,H)),o)
T_=lambda f:functools.lru_cache(None)(f)
def warpMan(im,t,amp,y0,cx):
    """walking towards us with hands in pockets: hips roll, one thigh lifts, then the other"""
    h,w=im.shape[:2];yy,xx=np.mgrid[0:h,0:w].astype(np.float32);k=np.clip((yy-y0)/260,0,1);side=np.clip((xx-cx)/90,-1,1);p=math.sin(t);dy=amp*p*side*k;dx=-amp*.55*p*np.clip((y0+160-yy)/500,-.6,1);return cv2.remap(im,xx+dx,yy+dy,cv2.INTER_LINEAR)
# ---------------------------------------------------------------- 1  right under the spout
def s1(t):
    k=ez(t,0,5);cam=(0,.0,6.5+.5*k,1.5,1120,560);d=ST.draw(cam,b=15,dark=.62);d=ST.drawLamp(d,cam,t,b=15);d=fog(d,t,.35,700)
    g=[0,0];q=t*1.45%1;nod=math.sin(min(1,q/.55)*math.pi)
    m=sp('d-man',side=-1,k=.62,amb=(.72,.52,.42),spread=1.);d=put(d,m,1750,1080,1735-18*k,1100+nod*3,1.02+.05*k,rot=.012*nod-.004)
    x,y=1010*1.02,840
    p=sp('d-pump',side=1,k=.8,amb=(.62,.46,.38),rim=1.2);z=1.06+.10*k;d=put(d,p,0,540,-50-60*k,520,z,b=0);lx,ly=-50-60*k+808*z,520+(712-540)*z;d=drops(d,lx-8,ly-6,1200,t,1.05,9)
    return finish(d,t,1-ez(t,.9,.9))
# ---------------------------------------------------------------- 2  from the rooftops
_R=[None]
def s2(t):
    if _R[0] is None:
        a=cv2.imread(S+'roof.png');Z=lambda P:[(int(x*1.4545),int(y*1.4545)) for x,y in P];m=np.zeros((H,W),np.uint8);cv2.fillPoly(m,[np.array(Z([(996,350),(1008,345),(1046,320),(1050,176),(1066,172),(1068,100),(1085,60),(1100,0),(1322,0),(1322,760),(892,760),(890,700),(908,686),(990,402)]),np.int32)],255,cv2.LINE_AA)
        n=np.zeros((H,W),np.uint8);cv2.fillPoly(n,[np.array(Z([(1140,760),(1142,660),(1156,652),(1156,524),(1166,512),(1190,512),(1190,470),(1220,460),(1242,470),(1240,520),(1254,524),(1258,478),(1280,470),(1300,482),(1296,520),(1322,520),(1322,760)]),np.int32)],255,cv2.LINE_AA)
        l=np.zeros((H,W),np.uint8);cv2.fillPoly(l,[np.array(Z([(0,155),(22,160),(34,235),(12,262),(18,275),(188,440),(188,490),(172,500),(0,612)]),np.int32)],255,cv2.LINE_AA)
        big=cv2.dilate(cv2.max(m,l),np.ones((9,9),np.uint8));sm=cv2.inpaint(cv2.resize(a,(W//4,H//4),interpolation=cv2.INTER_AREA),(cv2.resize(big,(W//4,H//4))>10).astype(np.uint8),5,cv2.INPAINT_TELEA);b=cv2.resize(sm,(W,H));K=cv2.merge([cv2.GaussianBlur(big,(0,0),3)]*3);b=cv2.add(cv2.multiply(a,255-K,scale=1/255.),cv2.multiply(b,K,scale=1/255.))
        _R[0]=(b,Sp(np.dstack([a,m])),Sp(np.dstack([a,n])),Sp(np.dstack([a,l])))
    b,m,n,l=_R[0];k=ez(t,-1.6,6.2);z=1.02+.62*k;cx,cy=1052,700;X,Y=mx(1052,930,k),mx(700,610,k);A=lambda q,sx=0,sy=0:np.array([[q,0,X+sx-cx*q],[0,q,Y+sy-cy*q]],float)
    d=cv2.warpAffine(b,A(z),(W,H),flags=cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE);at=lambda x,y:(X+(x-cx)*z,Y+(y-cy)*z)
    gx,gy=at(1052,770);d=glow(d,gx,gy,330*z,.20*flick(t));d=glow(d,*at(989,510),120*z,.55*flick(t))
    # the two of them in the pool of light. feet on the cobbles
    s=.150*z;nod=max(0,math.sin(t*6));x,y=at(1128,766);d=shadow(d,x+26*z,y-2,44*z,13*z,.55,7);d=put(d,sp('a-man',amb=(.55,.55,.60),side=-1,k=.75,rim=.7),720,1020,x,y,s,rot=.02*nod)
    x,y=at(1246,838);d=shadow(d,x+26*z,y-3,34*z,11*z,.55,7);r=.012*math.sin(t*1.3);d=put(d,sp('a-des',amb=(.55,.55,.60),side=-1,k=.75,rim=.7),1340,1020,x,y,s,rot=r)
    d=fog(d,t,.42,250,520,34);d=over(d,l.warp(A(z*(1.004+.03*k),-6*k,3*k),1.));d=over(d,blur4(m.warp(A(z*(1.004+.035*k),10*k,4*k),1.),.8*k));d=over(d,blur4(n.warp(A(z*1.01+.34*k,60*k,40*k),1.),4*k))
    d=label(d,TX['lon'],430,930,ez(t,.5,.6)*(1-ez(t,3.0,.5)));return finish(d,t)
# ---------------------------------------------------------------- 3  he wipes his mouth, and behind him somebody is waiting
def s3(t):
    k=ez(t,0,3.6);f=ez(t,1.45,.55);cam=(0,0,5.8+.3*k,1.4,1060,600);d=ST.draw(cam,b=mx(14,3.5,f),dark=.68);d=ST.drawLamp(d,cam,t,b=mx(14,4,f));d=fog(d,t,.35,690)
    bl=(2.35<t<2.47);q='deslow-shut' if bl else 'deslow';d=put(d,sp(q,side=-1,k=.65,spread=1.,**NIGHT),1000,1079,775,1085,.93+.02*k,fl=1,b=mx(9,0,f),rot=.006*math.sin(t*1.5))
    b=.004*math.sin(t*2.2);wipe=math.sin(cl(t/1.1)*math.pi*2)*5*(1-ez(t,.9,.4));d=put(d,WM,1500,1080,1530+14*k,1084,1.05+.04*k,rot=b,b=mx(0,7,f))
    d=put(d,sp('d-pump',side=1,k=.8,amb=(.62,.46,.38),rim=1.2),0,1080,-40-20*k,1084,1.05+.04*k,b=mx(0,7,f));d=put(d,WH,1500,1080,1530+14*k,1084,1.05+.04*k,rot=b,b=mx(0,7,f));return finish(d,t)
w=rd('w-all');hand=[(536,400),(700,392),(775,415),(786,470),(745,470),(720,478),(690,470),(640,500),(600,512),(560,500),(530,470)]
m=np.zeros(w.shape[:2],np.uint8);cv2.fillPoly(m,[np.array(hand,np.int32)],255,cv2.LINE_AA)
sk=(w[...,2].astype(int)-w[...,0]>70)|(cv2.dilate(((w[...,2].astype(int)-w[...,0]>90)*255).astype(np.uint8),np.ones((9,9),np.uint8))>0);h2=w.copy();h2[...,3]=np.where((m>0)&sk,w[...,3],0);h2[...,3]=cv2.GaussianBlur(h2[...,3],(0,0),.8)
g3=grade(w,side=-1,k=.62,amb=(.72,.52,.42),spread=1.);WH_=g3.copy();WH_[...,3]=h2[...,3];WH=Sp(WH_)
mn=np.zeros(w.shape[:2],np.uint8);cv2.fillPoly(mn,[np.array([(860,0),(1920,0),(1920,1080),(640,1080),(700,760),(780,700),(790,730),(895,700),(900,640),(872,590),(860,560)],np.int32)],255,cv2.LINE_AA);WM_=g3.copy();WM_[...,3]=cv2.min(WM_[...,3],mn);WM=Sp(WM_)
# ---------------------------------------------------------------- 4  over Des's shoulder
TALK=[(.62,1.),(.72,.5),(.80,1.),(.95,.5),(1.05,1.),(1.18,.5)] # set from the sound
def s4(t):
    k=ez(t,0,3.4);cam=(.35-.25*k,0,2.2+.5*k,1.12,1010,560);d=ST.draw(cam,b=3.5,dark=.80);d=ST.drawLamp(d,cam,t,b=3);d=fog(d,t,.35,640)
    op=MO(t);q='offer' if op<.25 else('offer-half' if op<.6 else 'offer-ah')
    if 2.3<t<2.42:q='offer-shut'
    up=ez(t,.15,.4);b=.005*math.sin(t*2);d=put(d,PUMPN,130,510,870-10*k,1190,1.62,b=1.5)
    d=put(d,OF(q),1150,1080,1330-26*k,1150+34*(1-up),1.10+.03*k,rot=b+.02*(1-up))
    nod=ez(t,1.72,.16)*(1-ez(t,1.95,.3));d=put(d,sp('desback',side=1,k=.75,amb=(.50,.38,.33),rim=1.3),540,1080,430-70*k,1240+16*nod,1.42+.05*k,rot=.014*math.sin(t*1.2)+.035*nod,b=3.2);return finish(d,t)
import json
_e=json.load(open('/home/claude/w/depth/mouth.json'));MO=lambda t:_e[min(len(_e)-1,max(0,int(round(t*24))))]
half=rd('offer-ah');cl_=rd('offer')
# half-open mouth: the open one squashed up to the top lip
Y0,Y1,X0,X1=300,376,950,1086;r=half[Y0:Y1,X0:X1].copy();hh=Y1-Y0;yy,xx=np.mgrid[0:hh,0:X1-X0].astype(np.float32);top=20;yy2=np.where(yy>top,top+(yy-top)*np.where(yy<48,1.55,1+(.55*28/(np.maximum(yy-top,1)))),yy).astype(np.float32);sq=cv2.remap(half,xx+X0,np.minimum(yy2+Y0,Y1+14),cv2.INTER_LINEAR);hf=half.copy();e_=np.zeros((hh,X1-X0),np.float32);cv2.ellipse(e_,((X1-X0)//2,hh//2),(60,34),0,0,360,1.,-1);e_=cv2.GaussianBlur(e_,(0,0),4)[...,None];hf[Y0:Y1,X0:X1]=(sq*e_+half[Y0:Y1,X0:X1]*(1-e_)).astype(np.uint8)
EY=[(981,253,14,15),(1054,253,15,15)]
_of={'offer':cl_,'offer-ah':half,'offer-half':hf,'offer-shut':lids(cl_,EY)}
OF=functools.lru_cache(None)(lambda n:Sp(grade(_of[n],side=-1,k=.66,spread=1.,amb=(.74,.54,.44))))
PUMPN=Sp(grade(rd('pump'),amb=(.75,.55,.45),side=1,k=.5,rim=.8))
# ---------------------------------------------------------------- 5  strolling home, straight at us, the street sliding away behind him
def relax(im,E,k=.62):
    o=im.copy()
    for x,y,rx,ry in E:
        m=np.zeros(im.shape[:2],np.uint8);cv2.ellipse(m,(x,y),(rx+1,ry+1),0,0,360,255,-1,cv2.LINE_AA);m[int(y-ry*(1-k)*1.0):]=0;sk=im[int(y-ry-6),int(x)][:3].astype(float) if im[int(y-ry-6),int(x)][:3].sum()>260 else np.array([118,160,222.]);a=m[...,None]/255.;o[...,:3]=(o[...,:3]*(1-a)+sk*a).astype(np.uint8);yl=int(y-ry*(1-k));cv2.ellipse(o,(x,yl),(rx+2,4),0,180,360,(26,26,34,255),4,cv2.LINE_AA)
    return o
WHR=relax(rd('whistle'),[(954,272,15,15),(1027,272,15,15)])
WHI=grade(WHR,side=1,k=.42,spread=.9,rim=1.35,amb=(.74,.54,.44));WHB=grade(lids(rd('whistle'),[(954,272,15,14),(1027,272,15,14)]),side=1,k=.42,spread=.9,rim=1.35,amb=(.74,.54,.44))
def s5(t):
    z=5.2-.92*t;cam=(-.05,0,z,1.05,960,600);step=t*math.pi*1.85;bob=abs(math.sin(step/1.));cam=(cam[0]+.02*math.sin(step*.5),0,z,1.05,960,600+4*bob)
    d=ST.draw(cam,b=2.2,dark=.85);X=(ST.lampbase[0]-ST.VP[0])/ST.f*ST.lampZ
    for (n,ax,ay,hx,dx,dz) in(('pump',130,510,490,-1.05,.2),('des',0,0,0,-.35,-.1)):
        x,y=ST.P(X+dx,1.,ST.lampZ+dz,cam);u=ST.f/(ST.lampZ+dz-z)*1.05;d=shadow(d,x,y,.45*u,.09*u,.5,6)
        if n=='pump':d=put(d,PUMPN,130,510,x,y,1.75*u/490,b=2)
        else:d=put(d,DK,DK.ax,DK.ay,x,y,2.12*u/DK.hh,fl=1,b=2,rot=.01*math.sin(t*1.4))
    d=ST.drawLamp(d,cam,t,b=2);d=fog(d,t,.38,640)
    im=WHB if any(a<t<a+.12 for a in(1.4,4.1)) else WHI;w=warpMan(im,step,13,560,978);sw=math.sin(step);q=Sp0(w);d=put(d,q,978,1080,960+9*sw,1144-13*bob,1.16,rot=.010*sw);return finish(d,t)
def Sp0(im):
    s=Sp.__new__(Sp);al=im[...,3:].astype(np.uint16);p=np.dstack([(im[...,:3]*al//255).astype(np.uint8),im[...,3]]);s.m=[p];s.h,s.w=p.shape[:2];return s
from cut import cut
import os
a=cv2.imread('/home/claude/w/masters/ep2/people/des-kettle.png');wh=(a.min(2)>236).astype(np.uint8);f=np.pad(wh,1,constant_values=1);n_,L=cv2.connectedComponents(f,connectivity=4);bg=(L==L[0,0])[1:-1,1:-1];ga=cv2.GaussianBlur((1-bg.astype(np.uint8))*255,(0,0),1.);ys,xs=np.where(ga>40);DK=Sp(grade(np.dstack([a,ga]),side=-1,k=.7,spread=1.,**NIGHT));DK.ax,DK.ay,DK.hh=(xs.min()+xs.max())/2-60,ys.max(),ys.max()-ys.min()
# ---------------------------------------------------------------- 6  inside his front hall
HL=cv2.imread(S+'hall.png');DR=rd('door')[75:1800,204:1051];DR[...,3]=255
x0,x1,y0,y1=851,1109,289,794
fl=np.zeros((H,W),np.float32)
MD=rd('mandoor');SIL=MD.copy();SIL[...,:3]=(MD[...,:3]*np.array([.36,.27,.22])).astype(np.uint8);er=cv2.erode(MD[...,3],np.ones((3,3),np.uint8),iterations=4)
rim=cv2.GaussianBlur(np.clip(er.astype(int)-np.roll(er,-10,1),0,255).astype(np.uint8),(0,0),2.);SILR=np.clip(SIL[...,:3].astype(int)+(rim[...,None]*np.array([.62,.44,.30])).astype(int),0,255).astype(np.uint8);SILR=np.dstack([SILR,MD[...,3]])
TB=np.zeros((H,W),np.uint8);cv2.fillPoly(TB,[np.array([(1547,783),(1560,776),(1920,765),(1920,1080),(1590,1080),(1588,960),(1575,900),(1570,815)],np.int32)],255,cv2.LINE_AA);TBL=Sp(np.dstack([cv2.convertScaleAbs(HL,alpha=.6),TB]))
CLOSE=(.75,1.55)
def s6(t):
    th=math.radians(66)*(1-ez(t,*CLOSE));o=math.sin(th);wd=x1-x0
    # how much street light still comes in, and where it falls on the boards
    open_=cl((1-math.cos(th))*1.7);L=np.zeros((H//4,W//4),np.float32);xe=x0+wd*math.cos(th)
    if open_>0:cv2.fillPoly(L,[np.array([(xe,y1),(x1,y1),(1285,1080),(mx(1230,756,cl((1-math.cos(th))/.6)),1080)],np.float32).astype(np.float64).__truediv__(4).astype(np.int32)],1.)
    L=cv2.resize(cv2.GaussianBlur(L,(0,0),5),(W,H));A=np.full((H,W),.80+.36*open_,np.float32);fl_=np.zeros((H//4,W//4),np.float32);cv2.fillPoly(fl_,[np.array([(x0-6,y1),(x1+6,y1),(1310,1080),(740,1080)])//4],1.);fl_=cv2.resize(cv2.GaussianBlur(fl_,(0,0),5),(W,H));A=A*(1-fl_)+fl_*(.55+.75*L);MB=np.zeros((H//4,W//4),np.float32);cv2.fillPoly(MB,[np.array([(x0,250),(x1,250),(760,1080),(300,1080),(330,800)])//4],1.);A+=.55*cv2.resize(cv2.GaussianBlur(MB,(0,0),14),(W,H))*(1-open_)*ez(t,CLOSE[0]+CLOSE[1]*.6,1.2);cv2.rectangle(A,(x0,190),(x1,272),.95,-1);A[y0:y1,x0:x1]=1.
    d=cv2.convertScaleAbs(HL);d=np.clip(d*A[...,None]*np.array([1.06,1.,.94],np.float32),0,255).astype(np.uint8)
    # the door: hinge on the left, swinging away from us
    C=(985,500);Z=1000.;pr=lambda x,y,z:((x-C[0])*Z/z+C[0],(y-C[1])*Z/z+C[1]);zf=Z-wd*1.9*math.sin(th);B=np.float32([pr(x0,y0,Z),pr(xe,y0,zf),pr(xe,y1,zf),pr(x0,y1,Z)]);h,w=DR.shape[:2];q=cv2.convertScaleAbs(DR,alpha=.55+.12*open_);q[...,3]=255;q=cv2.warpPerspective(q,cv2.getPerspectiveTransform(np.float32([(0,0),(w,0),(w,h),(0,h)]),B),(W,H),flags=cv2.INTER_AREA);d=over(d,q)
    if th<.02:cv2.line(d,(x0+6,y1-1),(x1-6,y1-1),(120,96,70),2,cv2.LINE_AA)
    # him: his hand is flat on the door all the way, he walks it shut
    hx=x0+wd*.90*math.cos(th);hz=Z-wd*1.9*.90*math.sin(th);px,py=pr(hx,560,hz);s=.375*Z/hz;walk=ez(t,*CLOSE);st=math.sin(walk*math.pi*3)*(0<walk<1);ds=ez(t,CLOSE[0]+CLOSE[1]+.35,.6)
    m=Sp0(warpMan(SILR,st*1.2,16,900,570)) if st else SR0;d=put(d,m,1092,570,px,py-abs(st)*5+ds*3,s,fl=1,rot=-.05*o+.012*ds)
    # camera: settles on the little boots
    k=ez(t,2.9,4.2);z=1.03+.43*k;cx,cy=mx(985,765,k),mx(560,690,k);M=np.array([[z,0,mx(960,900,k)-cx*z],[0,z,mx(540,600,k)-cy*z]],float);d=cv2.warpAffine(d,M,(W,H),flags=cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE);z2=z*1.15+.35*k;d=over(d,blur4(TBL.warp(np.array([[z2,0,1920-1740*z2+260*k],[0,z2,1000-930*z2+60*k]]),1.),6))
    bx,by=560*z+M[0,2],800*z+M[1,2];d=glow(d,bx,by,420,.10*k,(210,170,120));return finish(d,t,ez(t,6.6,.7))
SR0=Sp(SILR)
# ---------------------------------------------------------------- 7  and that is Desmond
def s7(t):
    k=ez(t,0,8);cam=(.55-.35*k,0,3.2+1.1*k,1.42,900+30*k,915);d=ST.draw(cam,b=4,dark=.85);d=ST.wall(d,POD,1,15.2,18.6,-.12,-2.6,cam,b=2.2,light=.42);d=ST.drawLamp(d,cam,t,b=4);d=fog(d,t,.32,880)
    sn=ez(t,2.0,.35)*(1-ez(t,3.3,.4));q='deslow-shut' if 2.05<t<3.45 or any(a<t<a+.12 for a in(1.1,5.2,7.1)) else 'deslow';br=.004*math.sin(t*1.7);d=put(d,sp(q,side=1,k=.72,spread=.9,**NIGHT),950,1079,850+16*k,1150-12*sn,1.08+.05*k,rot=br+.03*sn)
    d=put(d,sp('d-pump',side=1,k=.55,amb=(.40,.30,.26),rim=1.1),0,0,-640-60*k,-330-30*k,1.5+.08*k,b=11);z=1.5+.08*k;d=drops(d,-640-60*k+800*z,-330-30*k+700*z,1200,t,1.4,13,col=(200,170,140));return finish(d,t)
# ---------------------------------------------------------------- 8  title
def s8(t):
    k=ez(t,-.5,6);cam=(.0,0,7.2-1.6*k,1.35,900,740);d=ST.draw(cam,b=1.2,dark=.9);X=(ST.lampbase[0]-ST.VP[0])/ST.f*ST.lampZ;z=cam[2];x,y=ST.P(X-1.35,1.,ST.lampZ-1.0,cam);u=ST.f/(ST.lampZ-1.0-z)*1.35;d=ST.drawLamp(d,cam,t,b=.8);d=shadow(d,x+.1*u,y,.42*u,.08*u,.55,7);s=1.75*u/490;d=put(d,PUMPN,130,510,x,y,s)
    d=drops(d,x+(35-130)*s,y+(226-510)*s,y,t,1.05,5);d=fog(d,t,.45,760);a=ez(t,.5,.7);d=label(d,TX['t0'],960,178,a);d=label(d,TX['t1'],960,300,a);d=label(d,TX['t2'],960,430,ez(t,.9,.7));return finish(d,t,ez(t,4.3,.6))
def sq(s,size,ls,**k):
    f=[txt(c,size,**k) if c!=' ' else None for c in s];return f
TX=dict(lon=Sp(txt('London, 1854',84)),t0=Sp(txt('Des & Mate',56,col=(240,190,110))),t1=Sp(txt('THE BEST WATER',132)),t2=Sp(txt('IN LONDON',132)))
SH=[(0,4.4,s1),(4.4,3.9,s2),(8.3,3.3,s3),(11.6,3.2,s4),(14.8,6.1,s5),(20.9,7.3,s6),(28.2,8.3,s7),(36.5,5.,s8)]
END=41.5
def frame(T):
    for a,n,f in SH:
        if T<a+n-1e-6:return f(T-a)
    return s8(4.95)
