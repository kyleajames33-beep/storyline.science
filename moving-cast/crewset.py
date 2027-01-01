"""The crew of Episode 4 (list R5, 1 Jan 2027): one set of colours for Doctor Moala, Des, Mate and Blossom, and a few helpers for faces. from crewset import *
pairs are (as drawn, as painted); M(name) gives Moala's pairs for one drawing"""
import os;os.environ['MD']='/home/claude/w/masters/ep4/people/'
from regs import *
PD=os.environ['MD']
elp=lambda cx,cy,rx,ry,tl=0,n=40:[(cx+rx*np.cos(t)*np.cos(np.radians(tl))-ry*np.sin(t)*np.sin(np.radians(tl)),cy+rx*np.cos(t)*np.sin(np.radians(tl))+ry*np.sin(t)*np.cos(np.radians(tl))) for t in np.linspace(0,2*np.pi,n,endpoint=False)]
rnd=lambda P:[[round(float(x),1),round(float(y),1)] for x,y in spline(P,True)]
def hull(r,pts,g=0,more=()):
    """outline round the fields at pts (the white of an eye and its pupil), g wider"""
    m=np.isin(r.l0,[r.at(*p) for p in pts]).astype(np.uint8);c,_=cv2.findContours(m,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE);q=np.vstack([k[:,0] for k in c]+([np.array(more,np.int32)] if len(more) else []));h=cv2.convexHull(q.astype(np.int32))
    if g:
        z=np.zeros(r.l0.shape,np.uint8);cv2.fillPoly(z,[h],1);z=cv2.dilate(z,el(g));c,_=cv2.findContours(z,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE);h=max(c,key=len)
    return [tuple(map(float,p)) for p in h[:,0]]
def even(P,n=14,w=3):
    P=np.array(P,float);d=np.r_[0,np.cumsum(np.hypot(*(np.roll(P,-1,0)-P).T))];Q=np.vstack([P,P[:1]]);t=np.linspace(0,d[-1],n*8,endpoint=False);q=np.stack([np.interp(t,d,Q[:,i]) for i in(0,1)],1);k=np.hanning(8*w//2+2)[1:-1];k/=k.sum();L=len(k);e=np.vstack([q[-L:],q,q[:L]]);q=np.stack([np.convolve(e[:,i],k,'same')[L:-L] for i in(0,1)],1);return [tuple(a) for a in q[::8]]
eye=lambda r,pts,more=(),n=14:rnd(even(hull(r,pts,1,more),n))
def pupil(r,E,hi=140):
    """middle and half widths of the dark part inside an eye"""
    m=pm(r.g.shape,E)&(cv2.GaussianBlur(r.raw,(0,0),.8).max(2)<hi);m=cv2.morphologyEx(m.astype(np.uint8),cv2.MORPH_OPEN,el(1));n,l,s,c=cv2.connectedComponentsWithStats(m);i=1+np.argmax(s[1:,4]);x,y,w,h=s[i,:4];return 'pc %.1f,%.1f pr %.1f,%.1f'%(x+w/2,y+h/2,w/2,h/2)
def outline(r,pts,g=0):
    m=np.isin(r.l0,[r.at(*p) for p in pts]).astype(np.uint8);m=cv2.dilate(m,el(g)) if g else m;c,_=cv2.findContours(m,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE);return [tuple(map(float,p)) for p in max(c,key=len)[:,0]]
def off(r,P,c):r.paint(P,c);return r
move=lambda P,dx,dy:[(x+dx,y+dy) for x,y in P]
# ---- Doctor Moala
MC=dict(SK=['#cb865a','#aa6542'],GR=['#5f7e63','#48614d'],HA=['#32221b','#3a281f','#4f362c'],PA=['#d5be99','#b29879'],TU=['#48453e','#25221f'],ME=['#d6d3cd','#9d9790'],SH=['#7f5235','#583724'],WD=['#c98650','#a9683a','#8a5330'])
def pairs(**k):return {n:list(zip(v,MC[n])) for n,v in k.items()}
GREENP,SKINP=[('#608466','#5f7e63'),('#55775c','#567259'),('#47664f','#48614d')],[('#e39562','#cb865a'),('#be7447','#aa6542')]
def moala_seat(wood):
    """chair, legs and shoes of her three later seated drawings (the same in all of them): moala-formread.png, the back of the chair from moala-hold.png"""
    P={};O=lambda **k:Reg('moala-formread',th=40,gaps=[(740,850),(725,1135),(245,1228)],**k);H=lambda **k:Reg('moala-hold',th=40,gaps=[(840,610),(840,730),(890,840)],**k)
    w,ws,wd,wl=wood;r=H()
    for a,b in((530,580),(643,692),(761,816)):r.paint([(745,a),(800,a),(840,a),(840,b),(745,b)],'#c87c4b').ink([(745,a-4),(842,a-3)],9,False).ink([(745,b+4),(842,b+4)],9,False)
    P['chairB']=shift(r.piece([('#ce814d',w),('#9e5c34',ws),('#c87c4b',w)],[(950,700),(880,555),(880,668),(880,790)],small=60),-137.7,.8)
    P['chairS']=O().piece([('#b9713f',w),('#8a4e28',ws),('#7a4526',wd),('#c98a58',wl)],[(722,1030),(206,1040),(382,1047),(727,1084),(217,1182),(387,1098),(611,1094),(667,1103),(783,1121),(763,1247),(245,1264)],small=60)
    PA=[('#e9caa2','#d5be99'),('#c6a179','#b29879')];SH=[('#a56437','#7f5235'),('#87502b','#583724')]
    P['legF']=O().piece(PA,[(300,1000)],small=40);P['legN']=O().piece(PA,[(590,950)],small=40)
    P['shoeF']=O().piece(SH+[SKINP[0],('#b57545','#90603c')],[(250,1450)]+O().within([(205,1420),(250,1352),(280,1356),(370,1352),(396,1400),(396,1480),(320,1530),(205,1530)],.7),small=20)
    P['shoeN']=O().piece(SH+[SKINP[0],('#b57545','#90603c')],[(430,1450)]+O().within([(376,1470),(420,1380),(440,1360),(540,1360),(566,1400),(566,1480),(500,1535),(376,1535)],.7),small=20)
    return P
HALL=('#ae7044','#8f5833','#7a4a2a','#be7e4e');HOME=('#c98650','#a9683a','#8a5330','#d39560')
grow=lambda E,k:[tuple(q) for q in even(np.array(E,float)+(np.array(E,float)-np.mean(E,0))*k/18,24)]
TUP,MEP=[('#4f4a41','#48453e'),('#2b2623','#25221f')],[('#e8e5e1','#d6d3cd'),('#aba49d','#9d9790')]
BND=[('#f8caa0','#f3c69a'),('#dc9a6c','#d9966a')]      # the round bandaid
def browof(r,path,w,c,hi=105):
    """a brow that runs into the face: what is dark within w of a path"""
    q=np.zeros(r.l0.shape,np.uint8);cv2.polylines(q,[np.round(np.array(spline(path),float)).astype(np.int32)],False,1,int(w));m=(q>0)&(cv2.GaussianBlur(r.raw,(0,0),.7).max(2)<hi);n,l,s,_=cv2.connectedComponentsWithStats(m.astype(np.uint8));m=(l==1+np.argmax(s[1:,4])).astype(np.uint8)
    up=cv2.resize(m.astype(np.float32),None,fx=U,fy=U,interpolation=cv2.INTER_LINEAR);a=cv2.GaussianBlur(up,(0,0),2)>.48;b=cv2.erode(a.astype(np.uint8),el(7))>0;S=poly(a,0,0);return dict(sil=S,cols=[[c,S],[INK,poly(a&~b,0,0,mn=3)]])
# ---- Des (as painted: build_desstand.py)
DSK=[('#fcad75','#fbad79'),('#d77f58','#cd7955')];DSH=[('#7a8c97','#75818e'),('#56636e','#565f69')];DSO=[('#d2ab6f','#caa773'),('#a8804f','#9e7d53')];DBE=[('#744830','#744228'),('#5a3420','#5c3420')];DBU=[('#a5a09e','#a19b97')]
DBO=[('#b26d3b','#af6a38'),('#ca8049','#d0864d')];DEL=[('#54413a','#523e35')];DSL=[('#765943','#785844')];DKS=[('#c6bbb2','#bfb5aa'),('#9a8f88','#847b76')];DHT=[('#d3aa6c','#cda367'),('#a07b4b','#997549'),('#50392f','#4e3a32')];DHR=[('#b3aba6','#b0a59b'),('#736d6d','#696363')]
DBT=DBO+DEL+DSL+DKS+[('#8a5230','#8f5a34')]
WOOD=[('#d28d40','#cb8a42'),('#b06f30','#a96b30'),('#e0a75c','#dba35a')];IRON=[('#777978','#777978'),('#a4a6a5','#a4a6a5'),('#575a5b','#575a5b')]
DUN=[[404,440],[412,404],[424,360],[500,440],[498,466],[482,468],[478,530],[472,552],[448,512]]      # the skin under his chin, on yesterday's page
def dlegs(O,P,bt=None,**k):
    """Des's legs and boots, standing: N=(point on the leg, x0,x1 at the hem, y hem, x0,x1 at the sock, y sock, [outline round boot and sock])"""
    for s,(pt,a,b,y,c,d,z,box) in k.items():
        r=O();r.paint([(a+5,y-70),(b-5,y-70),(b-5,y+6),(a+5,y+6)],DSK[1][0]).paint([(c+5,z-12),(d-5,z-12),(d-5,z+36),(c+5,z+36)],DSK[0][0]);P['leg'+s]=r.piece(DSK,[pt],small=30);P['boot'+s]=O().piece(bt or DBT,O().within(box,.7),small=20)
