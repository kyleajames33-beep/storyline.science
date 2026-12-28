# armhands.py: put any hand of the hand sheets on the end of a traced arm. The forearm is drawn out from the hand's own wrist (same outline, same shadow), so there is no join and no stretching.
#   lay(SHEET, A, W, s0, C, T, K, w0, thick)  ->  picture at Z px per figure unit: sheet hand with wrist W placed on T, forearm running back to C
#   SHEET 'gripsheet.png' etc; A,W: two points on the middle of the forearm (cuff end, wrist) on the 1320-wide sheet; s0: where the forearm is copied from (0 = A, 1 = W)
#   C: middle of the cuff on the figure, T: wrist on the figure, K: size (figure units per sheet px), w0: how much thicker the arm is at the cuff than at s0
import json
from hitrace import *
from build_handlib import G,R as RR,SRC,SK,SKS,LN,NL
Z=2;PEN=['#f0c14b','#c9962f','#4a4646'];CO,COS,CU,CUS='#70354d','#522337','#8a4f68','#6e3a50';INKB=np.array(hx(INK))
def best(g,W,u,n,L,lo=.6,hi_=1.0):      # the place on the forearm with the plainest cross-section: outline, skin, shadow, outline, and no hairs or creases
    C=np.array([hx(INK),(255,255,255)]+[hx(q) for q in SRC],np.uint8);LC=cv2.cvtColor(C[None],cv2.COLOR_BGR2LAB)[0].astype(np.float32);o=[]
    for s in np.arange(lo,hi_,.01):
        v=np.arange(-85,85,.5);p=W-(1-s)*L*u;c=cv2.remap(g,(p[0]+n[0]*v).astype(np.float32)[None],(p[1]+n[1]*v).astype(np.float32)[None],cv2.INTER_CUBIC);q=np.argmin(((cv2.cvtColor(c,cv2.COLOR_BGR2LAB)[0].astype(np.float32)[:,None]-LC[None])**2).sum(2),1);q[q==5]=2
        o.append(((np.diff(q)!=0).sum()+2.5*(q==4).sum()+3*abs(s-.88),s))
    return min(o)[1]
def lay(f,A,W,s0,C,T,K,w0=1.3,ang=0,erase=(),box=(-700,-200,1300,1500),shift=0,only=None):
    g=cv2.imread(G+f) if isinstance(f,str) else f;g=g.copy()
    for Q,c in erase:cv2.fillPoly(g,[np.int32(np.array(Q,float)*RR)],hx(c) if c else (255,255,255),cv2.LINE_AA)
    if only is not None:m=pm(g.shape,np.array(only,float)*RR);g[~m]=(255,255,255)
    A,W,C,T=[np.array(v,float) for v in(A,W,C,T)];A,W=A*RR,W*RR;L=np.hypot(*(W-A));u=(W-A)/L;n=np.array([-u[1],u[0]]);s0=best(g,W,u,n,L) if s0 is None else s0;LT=np.hypot(*(T-C));a=np.arctan2(*(T-C)[::-1])+np.radians(ang);U=np.array([np.cos(a),np.sin(a)]);N=np.array([-U[1],U[0]])
    x0,y0,x1,y1=box;X,Y=np.meshgrid((np.arange((x1-x0)*Z)+.5)/Z+x0-T[0],(np.arange((y1-y0)*Z)+.5)/Z+y0-T[1]);S=(X*U[0]+Y*U[1])/K;V=(X*N[0]+Y*N[1])/K        # sheet px, measured from the wrist
    s1=-(1-s0)*L;e=-LT/K;t=np.clip((s1-S)/(s1-e),0,1);wd=1+(w0-1)*(t*t*(3-2*t)*.6+t*.4);S2=np.where(S<s1,s1,S);V2=(V-shift*t)/wd
    mx=(W[0]+u[0]*S2+n[0]*V2).astype(np.float32);my=(W[1]+u[1]*S2+n[1]*V2).astype(np.float32);o=cv2.remap(g,mx,my,cv2.INTER_CUBIC,borderValue=(255,255,255))
    # the drawn-out part gets a clean cross-section: outline, light edge, skin, shadow, outline
    v=np.arange(-90,90,.5);p=W+s1*u;c=cv2.remap(g,(p[0]+n[0]*v).astype(np.float32)[None],(p[1]+n[1]*v).astype(np.float32)[None],cv2.INTER_CUBIC);PC=np.array([hx(INK),(255,255,255)]+[hx(q) for q in SRC],np.uint8);LC=cv2.cvtColor(PC[None],cv2.COLOR_BGR2LAB)[0].astype(np.float32);q=np.argmin(((cv2.cvtColor(c,cv2.COLOR_BGR2LAB)[0].astype(np.float32)[:,None]-LC[None])**2).sum(2),1);q[q==5]=2;q[q==4]=3
    r=[];i=0
    while i<len(q):
        j=i
        while j<len(q) and q[j]==q[i]:j+=1
        r.append((q[i],i,j));i=j
    big=[k for k in r if k[0]==2 and k[2]-k[1]>=30];top=big[0][1];sh=[k for k in r if k[0]==3 and k[1]>=big[-1][1] and k[2]-k[1]>=5];bot=sh[-1][2] if sh else big[-1][2];ss=sh[0][1] if sh else bot-14;ii=np.interp(V2,v,np.arange(len(v)));z=S<s1
    lw=11;prof=np.where(ii<top-lw,1,np.where(ii<top,0,np.where(ii<ss,2,np.where(ii<bot,3,np.where(ii<bot+lw,0,1)))));o[z]=PC[prof][z]
    o[S<e]=(255,255,255);return o,(x0,y0)
def tr(img,org,Q=None,pal=None,w=9,ink=74,holes=70,names=None,flat=None):   # trace a picture made by lay (or a rendered part) back into figure units
    pal=pal or SRC;names=names or dict(zip(SRC,[SK,SKS,LN,NL]));h,wd=img.shape[:2]
    if Q is None:q=[(12,12),(wd-12,12),(wd-12,h-12),(12,h-12)]
    else:q=[((x-org[0])*Z,(y-org[1])*Z) for x,y in Q]
    ys,xs=np.where(img.min(2)<236);q=np.array(q,float);q[:,0]=np.clip(q[:,0],max(12,xs.min()-14),min(wd-12,xs.max()+14));q[:,1]=np.clip(q[:,1],max(12,ys.min()-14),min(h-12,ys.max()+14))
    P=hi(img,q,pal,k=2,ink=ink,holes_=holes,w=w);f=lambda Q_:[[[round(x/Z+org[0],1),round(y/Z+org[1],1)] for x,y in r] for r in Q_];return dict(sil=f(P['sil']),cols=[[names.get(c,c),f(q_)] for c,q_ in P['cols']])
def raster(part,box=(-100,400,1300,1500),clip=None,xf=None):          # a traced part as a picture
    x0,y0,x1,y1=box;g=np.full(((y1-y0)*Z,(x1-x0)*Z,3),255,np.uint8);F=lambda Q:[np.round((np.array([xf(p) for p in q] if xf else q,float)-[x0,y0])*Z*16).astype(np.int32) for q in Q if len(q)>2]
    cv2.fillPoly(g,F(part['sil']),hx(INK),cv2.LINE_AA,4)
    for c,Q in part['cols']:cv2.fillPoly(g,F(Q),hx(c),cv2.LINE_AA,4)
    if clip is not None:g[~pm(g.shape,(np.array(clip,float)-[x0,y0])*Z)]=(255,255,255)
    return g,(x0,y0)
def bare(part,keep,sheet,A,W,only,C,T,K,cols,s0=None,ang=0,w0=1.12,box=(-100,400,1300,1500),w=6):   # a bare arm (Des, Jayden, Lizzie): the drawn arm up to the wrist (keep = outline of what stays) joined to a hand from the sheets
    """cols: this person's skin, shadow, crease, light. C, T: two points on the middle of the forearm near the wrist and at it"""
    x0,y0,x1,y1=only;g,o=raster(part,box=box,clip=keep);h,_=lay(sheet,A,W,s0,C,T,K,w0=w0,ang=ang,only=[(x0,y0),(x1,y0),(x1,y1),(x0,y1)],box=box)
    D=lambda a,b:np.abs(a.astype(int)-np.array(hx(b))).sum(2)
    for a,b in zip(SRC,cols):pass
    C_=np.array([hx(INK),(255,255,255)]+[hx(q) for q in SRC],np.uint8);LC=cv2.cvtColor(C_[None],cv2.COLOR_BGR2LAB)[0].astype(np.float32);IL=cv2.cvtColor(h,cv2.COLOR_BGR2LAB).astype(np.float32);q=np.argmin(((IL[:,:,None]-LC[None,None])**2).sum(3),2);h2=np.array([hx(INK),(255,255,255)]+[hx(c) for c in cols],np.uint8)[q]
    skin=lambda m:cv2.erode(m.astype(np.uint8),np.ones((5,5),np.uint8))>0
    aG=g.min(2)<250;aH=h2.min(2)<250;sG=aG&(g.max(2)>60);sH=aH&(h2.max(2)>60);out=np.full_like(g,255);out[aG]=g[aG];z=aH&~(skin(sG)&~sH);out[z]=h2[z];z=skin(sG)&~sH&aH;out[z]=g[z];z=sH;out[z]=h2[z]
    return tr(out,o,pal=list(cols),names={},w=w)
