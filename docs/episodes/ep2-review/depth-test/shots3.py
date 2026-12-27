import cut as _c
from pump import *
from shots import _of
def shut(im,E,ink=(16,16,24)):
    """eyes closed: lid the colour of the skin beside it, one soft lash line. E=(cx,cy,rx,ry, skin sample x,y)"""
    o=im.copy()
    for x,y,rx,ry,a,b in E:
        sk=tuple(float(v) for v in np.median(o[b-3:b+4,a-3:a+4,:3].reshape(-1,3),0));cv2.ellipse(o,(x,y),(rx,ry),0,0,360,(*sk,255),-1,cv2.LINE_AA);cv2.ellipse(o,(x,y),(int(rx*.98),int(ry*.62)),0,10,170,(*ink,255),4,cv2.LINE_AA)
    return o
import pump;pump.DBb2=lay(grade(shut(pump._B,[(1373,344,18,20,1400,335),(1448,335,28,22,1400,335)]),**KG),DSM)
# ---- he lifts the full kettle and breathes it in
DU=rd('desfull');KGG=dict(side=1,k=.72,spread=.9,**NIGHT);DUs=pmul(grade(shut(DU,[(967,239,21,15,997,250),(1024,247,15,14,997,250)]),**KGG))
DUK=Skin(grade(DU,**KGG),[((950,1050),(940,430)),((935,335),(975,90)),((1050,600),(1250,560)),((790,660),(960,662)),((1180,470),(1190,380)),((770,260),(1140,180))],sig=54,step=26)
def p8(t):
    k=ez(t,-.4,5);cam=(.55-.25*k,0,3.2+.7*k,1.42,880+30*k,915);d=ST.draw(cam,b=4,dark=.85);d=ST.drawLamp(d,cam,t,b=4);d=ST.wall(d,POD,1,8.9,11.6,-.10,-2.6,cam,b=1.6,light=.26);d=fog(d,t,.32,880)
    en=ez(t,-.25,.8);sn=ez(t,1.5,.5)*(1-ez(t,2.9,.45));out=ez(t,2.45,.55)*(1-ez(t,3.2,.4));sh=1.72<t<2.95 or .72<t<.84;P=pl(950,1079,790+14*k,1150+16*(1-en),1.08+.03*k,.35*math.sin(t*1.7))
    kt=np.array([-34*sn,34*(1-en)-78*sn]);kr=rot((1150,600),-3*sn+1.2*(1-en)*math.sin(t*7),(1150+kt[0],600+kt[1]));tr=rot((950,1079),-1.6*sn+1.2*out);T=[tr,rot((938,345),8*sn-5*out,tr[0]@np.array([938,345])+tr[1]+np.array([0,-7*sn+5*out])),kr,rot((790,660),-6*sn,(790,660-6*sn)),kr,None];T[5]=T[1]
    d=over(d,DUK.draw(T,P,DUs if sh else None));d=put(d,sp('d-pump',side=1,k=.55,amb=(.40,.30,.26),rim=1.1),0,0,-660-50*k,-330-20*k,1.5+.05*k,b=11);zq=1.5+.05*k;d=drops(d,-660-50*k+800*zq,-330-20*k+700*zq,1200,t,1.4,13,col=(200,170,140));return finish(d,t)
# ---- water stays in his hands from the pump to his mouth
import shots2 as _s
catW=Skin(poly(grade(rd('catch-water'),**NG),ap),[(z([(1165,650)])[0],z([(860,620)])[0]),(z([(860,620)])[0],z([(560,590)])[0])],sig=60,step=30)
class Cat2:
    def __init__(s):s.t=0
    def draw(s,T,P):
        a=ez(s.t,.42,.30)
        if a<=0:return cat_.draw(T,P)
        return catW.draw(T,P) if a>=1 else cv2.addWeighted(cat_.draw(T,P),1-a,catW.draw(T,P),a,0)
cat_=_s.cat;_s.cat=_C2=Cat2()
def b1(t):_C2.t=t;return a1(t)
# ---- his offering arm: sleeve cut on its ink line, waistcoat carries on behind it
_vp=np.array([(930,418),(893,438),(866,500),(846,570),(832,640),(823,700),(817,756),(815,775),(880,775),(900,600),(935,470)],np.int32);_vb=tuple(float(v) for v in np.median(_of['offer'][600:680,872:884,:3].reshape(-1,3),0))
_no=[(1000,380),(899,434),(890,448),(882,468),(874,494),(866,522),(859,552),(853,582),(848,612),(845,642),(843,668),(838,692),(834,712),(831,736),(826,750),(819,759),(1000,790)]
_arm=lambda im:hole(poly(im,oa),_no)
def _ob2(n,lid=0,gx=-.75,gy=.15,raw=0):
    im=hole(eyes(_of[n],EY_O,gx,gy,lid,(150,186,236)),oa);m=np.zeros(im.shape[:2],np.uint8);cv2.fillPoly(m,[_vp],255,cv2.LINE_AA);L=im.copy();L[...,:3]=_vb;cv2.polylines(L,[_vp[1:8]],False,(20,24,36,255),9,cv2.LINE_AA);a=im[...,3:]/255.;h2=np.zeros_like(m);cv2.fillPoly(h2,[np.round(np.array(oa)).astype(np.int32)],255);h2=cv2.dilate(h2,np.ones((5,5),np.uint8));a=np.where(h2[...,None]>0,0,a);o=im.copy();o[...,:3]=(im[...,:3]*a+L[...,:3]*(1-a)).astype(np.uint8);o[...,3]=np.where(m>0,np.maximum(im[...,3],m),im[...,3]);return o if raw else pmul(grade(o,**OG))
_s.OB.update({n:_ob2(n,.16) for n in('offer','offer-ah','offer-half')});_s.OB['shut']=_ob2('offer',1.);_s.OBS=Skin(_ob2('offer',raw=1),[((1050,1080),(1060,560)),((1060,430),(1070,130))],sig=60,step=30)
_s.OA=Skin(_arm(grade(rd('offer'),**OG)),[(OS,OE),(OE,OW),(OW,OT),(z([(612,296)])[0],z([(588,500)])[0])],sig=34,step=20)
# ---- walking home, framed from the knees up: hips and shoulders carry it
def walk2(ph,s,fy,hor,stride=.11):
    """fy: ground line (screen) under his hips, hor: horizon. returns joints. stride: half a step, as a part of his distance"""
    p={};c=math.cos(ph*2*math.pi);up=.5-.5*math.cos(ph*4*math.pi) # highest as the feet pass
    bob=-30*up+14;sway=-40*math.sin(ph*2*math.pi);tilt=.085*math.sin(ph*2*math.pi);dz=(fy-hor)/s
    for n,o in(('L',0.),('R',.5)):
        u=(ph+o)%1
        if u<.5:z=mx(-stride,stride,u/.5);lift=0. # on the ground, going away from us
        else:v=(u-.5)/.5;z=mx(stride,-stride,v*v*(3-2*v));lift=math.sin(v*math.pi)**1.2
        k=1/(1+z);sd=-1 if n=='L' else 1;gy=1749+dz*(k-1);fx=624+sd*(124*k-34*lift*0)-sd*16;H_=(J['H'+n][0]+sway-sd*0,J['H'+n][1]+bob+sd*tilt*124)
        A=(fx,gy-129*k-72*lift);toe=(fx+sd*34*k,gy-14*k-46*lift+(10*lift));kn=((H_[0]+A[0])/2+sd*(10+10*lift),(H_[1]+A[1])/2+(-6-34*lift)+(6 if z<0 else 0));p.update({'H'+n:H_,'N'+n:kn,'A'+n:A,'F'+n:toe,'wA'+n:k,'wN'+n:(1+k)/2+.05*lift})
    pv=(624+sway,1000+bob);p['pelvis']=pv;p['pl']=(500+sway,1010+bob-tilt*124);p['pr']=(748+sway,1010+bob+tilt*124);ct=-.080*math.sin(ph*2*math.pi)
    p['chest']=(624+sway*.62,640+bob);p['neck']=(624+sway*.15-190*ct*.2,450+bob*1.05);p['head']=(p['neck'][0]-10*math.sin(ph*2*math.pi+.5),p['neck'][1]-250+7*up);p['turn']=ct
    for n,o in(('L',.5),('R',0.)): # arms swing against the legs
        sd=-1 if n=='L' else 1;w=math.cos((ph+o+.04)*2*math.pi);S=(J['S'+n][0]+sway*.3,J['S'+n][1]+bob+sd*ct*240);f=max(0,w);b=max(0,-w) # w>0: hand forward, towards us
        E=(S[0]+sd*(80-14*f+8*b),S[1]+270-34*f-26*b);W=(E[0]-sd*(18+52*f-4*b),E[1]+215-78*f-40*b);T=(W[0]-sd*(28+10*f),W[1]+160*(1+.10*f-.08*b));p['a'+n]=(S,E,W,T,(1,1+.08*f-.05*b,1+.17*f-.10*b))
    return p
def b5(t):
    zc=4.6-1.05*t;hor=560;fy=1452-10*ez(t,0,2.3);s=.80+.03*ez(t,0,2.3);cam=(-.05,0,zc,1.05,960,hor);d=ST.draw(cam,b=2.2,dark=.85);X=(ST.lampbase[0]-ST.VP[0])/ST.f*ST.lampZ
    x,y=ST.P(X-1.05,1.,ST.lampZ+.2,cam);u=ST.f/(ST.lampZ+.2-zc)*1.05;d=put(d,PUMPN,130,510,x,y,1.75*u/490,b=2);x2,y2=ST.P(X+.62,1.,ST.lampZ+.9,cam);d=put(d,DK,DK.ax,DK.ay,x2,y2,2.12*u/DK.hh,fl=1,b=2,rot=.02*math.sin(t*3));d=ST.drawLamp(d,cam,t,b=2);d=fog(d,t,.38,620)
    # his speed is the street's speed, so the boots don't slide
    D0=ST.f*1.05/((fy-hor)/1.);st=.26/ (D0/1.);v=1.05;T=1.16;ph=t/T+.05;p=walk2(ph,s,fy,hor,stride=.10);g=ez(t,-.2,2.6);e=WHE[min(len(WHE)-1,int(t*24))];n='b' if 1.05<t<1.17 else('o' if e>.38 else 'n');im=[lp(a,b,g) for a,b in zip(WLK[0][n],WLK[1][n])];al=lp(WAL[0][0],WAL[1][0],g);ar=lp(WAL[0][1],WAL[1][1],g)
    P=place(960,fy,s)
    d=drawMan(d,p,im,al,ar,P);return finish(d,t)
SH3=[(0,3.4,b1)]+SH2[1:4]+[(11.7,2.3,b5)]+SH2[5:6]+[(20.2,5.3,p7),(25.5,3.9,p8),(29.4,5.,a9)];END3=34.4
def frame3(T):
    for a,n,f in SH3:
        if T<a+n-1e-6:return f(T-a)
    return a9(4.95)
