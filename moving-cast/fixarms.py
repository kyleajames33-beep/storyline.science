# whole far arms for Semmelweis: his far sleeve used to be a strip, because his body hides it in the drawing. Built from his own near arm, so nothing is invented
import json,sys
from trace import *
A=json.load(open('art/semm.json'));P=A['parts'];SK,SKS,LN='#fabf93','#d98f6c','#a8603f';CO,COS='#70354d','#522337';CU,CUS='#8a4f68','#6e3a50';PAL=[CO,COS,CU,CUS,SK,SKS,LN]
R=lambda a:np.array([[np.cos(np.radians(a)),-np.sin(np.radians(a))],[np.sin(np.radians(a)),np.cos(np.radians(a))]])
Z=2;new=lambda:np.full((1500*Z,1300*Z,3),255,np.uint8)
def put(g,part,f=lambda q:q,clip=None):
    b=g.copy()
    def fill(Q,c):
        cs=[np.round(f(np.array(q,float))*Z*16).astype(np.int32) for q in Q if len(q)>2];m=np.zeros(g.shape[:2],np.uint8);cv2.fillPoly(m,cs,255,cv2.LINE_8,4);b[m>0]=hx(c)
    fill(part['sil'],INK)
    for c,q in part['cols']:fill(q,c)
    if clip is None:return b
    m=pm(g.shape,np.array(clip)*Z);g=g.copy();g[m]=b[m];return g
def grab(g):p=Pic(g,55,250);p.U=(g.min(2)<250)&(g.max(2)>=60);p.X=(g.min(2)<250)&~p.U;return p
def done(g,w=7):
    p=grab(g);m=p.U|p.X;d=(cv2.dilate(m.astype(np.uint8),cv2.getStructuringElement(2,(2*w*Z+1,)*2))>0)&~m;p.g[d]=hx(INK);p.X|=d;q=p.trace(PAL,th=60);dv=lambda Q:[[[round(x/Z,1),round(y/Z,1)] for x,y in k] for k in Q];return dict(sil=dv(q['sil']),cols=[[c,dv(k)] for c,k in q['cols']])
sub=lambda Q,c,pts:None
# the near arm with its front edge drawn in
def clean(g):
    p=Pic(g,55,250);E_=spline([(296,598),(318,650),(326,730),(318,820),(296,900),(262,900),(240,760),(250,620)]);cv2.fillPoly(p.g,[np.int32(E_*Z)],hx(CO));cv2.fillPoly(p.g,[np.int32(np.array([(330,590),(420,590),(420,900),(312,900),(328,800),(334,700)])*Z)],(255,255,255));return p.g
near=clean(put(new(),P['armN'],clip=[(100,560),(335,560),(335,820),(312,900),(400,1400),(100,1400)]))
s0,e0,w0=np.array([285,650.]),np.array([222,935.]),np.array([258,1165.])
def limb(s1,e1,w1,k=.95,cutw=None):       # the same arm, bent to a new shoulder, elbow and wrist
    a=lambda p,q:np.degrees(np.arctan2(q[1]-p[1],q[0]-p[0]));s1,e1,w1=map(lambda v:np.array(v,float),(s1,e1,w1));k1=np.hypot(*(e1-s1))/np.hypot(*(e0-s0));k2=np.hypot(*(w1-e1))/np.hypot(*(w0-e0));A1,A2=R(a(s1,e1)-a(s0,e0)),R(a(e1,w1)-a(e0,w0));u=(e0-s0)/np.hypot(*(e0-s0));v=(w0-e0)/np.hypot(*(w0-e0));b=(u+v)/np.hypot(*(u+v))
    def f(q):
        n=np.stack([(q-e0)@b],1);t=np.clip((n+46)/92,0,1);t=t*t*(3-2*t);W=lambda A_,kk,p0,p1:(((q-p0)*np.array([k,k]))@A_.T)+p1
        # along the bone it stretches to fit, across it keeps its width
        def bone(p0,p1,dr,A_,kk):d=q-p0;al=d@dr;ac=d-np.outer(al,dr);return ((np.outer(al*kk,dr)+ac*k)@A_.T)+p1
        return bone(s0,s1,u,A1,k1)*(1-t)+bone(e0,e1,v,A2,k2)*t
    return f
N_=dict(sil=[],cols=[])
def traced(g):return done(g,0)
nr=done(near,5)
SF=np.array([676,645.])
P['armF']=done(put(new(),nr,limb(SF+[-14,4],(690,925),(722,1140))),0)
# palm up: his sleeve to the elbow, then the drawn cuff, forearm and hand
up=put(new(),nr,limb(SF+[-14,4],(738,925),(760,1140)),clip=[(560,500),(860,500),(860,905),(800,955),(740,968),(690,950),(560,900)])
g=put(up,P['armFp0'] if 'armFp0' in P else P['armFp'],clip=[(716,820),(760,790),(840,740),(900,560),(1200,560),(1200,900),(900,900),(840,990),(720,990),(708,900)])
P.setdefault('armFp0',P['armFp']);P['armFp']=done(g,3)
wipe=lambda part,Q,w=0:(lambda g:done((cv2.fillPoly(g,[np.int32(np.array(Q)*Z)],(255,255,255)),g)[1],w))(put(new(),part))
P.setdefault('armNp0',P['armNp']);P.setdefault('armNw0',P['armNw'])
def wedge(part,Q):
    g=put(new(),part);m=(np.abs(g.astype(int)-np.array(hx(LN))).sum(2)<6)&pm(g.shape,np.array(Q)*Z);m=cv2.dilate(m.astype(np.uint8),cv2.getStructuringElement(2,(17,17)))>0;keep=(np.abs(g.astype(int)-np.array(hx(SKS))).sum(2)<6)|(np.abs(g.astype(int)-np.array(hx(SK))).sum(2)<6)|(np.abs(g.astype(int)-np.array(hx(CU))).sum(2)<6);g[m&~keep]=(255,255,255);return done(g,3)
P['armNp']=wedge(P['armNp0'],[(446,850),(560,850),(600,840),(660,830),(660,1000),(446,1000)])
P['armNw']=wipe(P['armNw0'],[(300,850),(336,896),(368,948),(394,968),(470,966),(470,1010),(300,1010)],2)
# pointing or writing with the far arm: the drawn pointing arm moved over
P['armFq']=done(put(new(),P['armNp'],lambda q:(q-s0)*.95+SF+[-14,4]),0)
json.dump(A,open('art/semm.json','w'))
def show(ks,o):
    c=np.full((900,700*len(ks),3),(176,196,185),np.uint8)
    for i,k in enumerate(ks):
        h=put(new(),P[k]);h[(h.min(2)>250)]=(176,196,185);h=cv2.resize(h,None,fx=1/Z,fy=1/Z,interpolation=cv2.INTER_AREA);x0=130 if 'N' in k else 560;c[:,700*i:700*i+700]=h[550:1450,x0:x0+700]
    cv2.imwrite(o,c)
show(['armF','armFp','armFq','armNp','armNw'],'/tmp/main/dM/t.png');print({k:len(P[k]['cols']) for k in('armF','armFp','armFq')})
