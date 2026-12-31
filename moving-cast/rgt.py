"""Helpers on top of ft.py for Mary and the New York people (Episode 3, 31 Dec). from rgt import *
A2(file): an Art with: flat(P,pal) colours inside P are set to the nearest of pal (hair stays hair, no skin crumbs in it), stroke(P,c,w) a painted band, eye(x,y) -> outline, pupil and radius read from the drawing, noeye(...) paints the eye away"""
from ft import *
D_='/home/claude/w/masters/ep3/people/'
SK,SKS,BL='#ffc59e','#e8a37c','#ffb08c';HA,HAS,HAH,HAD='#de9455','#b76d38','#eeac69','#8a5127';CL,CLS='#fff0da','#dccab1';BU,BUS,BUD='#445a72','#33465d','#26364e';BO,BOS,BOH='#4e463f','#39322c','#6b6157'
BR1,BR2='#8a4f28','#5e3216';ST,STS,STB,STBD='#f0c274','#d9a552','#5b4036','#432d25'      # straw hat and its band
HAIR=[HA,HAS,HAH,HAD];C2=[CL,CLS];S2=[SK,SKS,BL]
def hexof(b):return '#%02x%02x%02x'%(int(b[2]),int(b[1]),int(b[0]))
class A2(Art):
    def __init__(s,f,**k):super().__init__(f if '/' in f and f[0]=='/' else D_+f+'.png',**k)
    def flat(s,P,pal,small=60,drop=(),frm=None,tol=None,th=70):
        """frm: the colours as they are in the drawing, when pal is what they should become. tol: leave alone what is further than this from all of them"""
        m=pm(s.g.shape,P)
        for q in drop:m&=~pm(s.g.shape,q)
        g=cv2.bilateralFilter(s.g,7,26,4);v=s.g.max(2);C=cv2.cvtColor(np.array([[hx(c) for c in (frm or pal)]],np.uint8),cv2.COLOR_BGR2LAB)[0].astype(np.float32);L=cv2.cvtColor(g,cv2.COLOR_BGR2LAB).astype(np.float32);dd=((L[:,:,None]-C[None,None])**2).sum(3);q=np.argmin(dd,2).astype(np.uint8)
        if tol:m&=dd.min(2)<tol*tol
        bh=cv2.morphologyEx(cv2.GaussianBlur(v.astype(np.float32),(0,0),.7),cv2.MORPH_BLACKHAT,el(5));ink=(v<th)|((bh>(22 if th>50 else 9))&(v<150));ink=cv2.dilate(ink.astype(np.uint8),el(1))>0;m&=~ink&~s.ext;q=cv2.medianBlur(q,5)
        for j in range(len(pal)):
            n,l,st,_=cv2.connectedComponentsWithStats(((q==j)&m).astype(np.uint8))
            for i in range(1,n):
                if st[i][4]<small:
                    z=l==i;d=(cv2.dilate(z.astype(np.uint8),el(3))>0)&m&~z
                    if d.any():q[z]=np.bincount(q[d]).argmax()
        for j,c in enumerate(pal):s.g[m&(q==j)]=hx(c)
        return s
    def join(s,o,P):
        w=min(s.g.shape[1],o.g.shape[1]);m=pm(s.g.shape,P)[:,:w]
        for k in('g','ext','pad'):getattr(s,k)[:,:w][m]=getattr(o,k)[:,:w][m]
        return s
    def stroke(s,P,c,w=16):
        P=[np.array(p,float) for p in P];L=[];R=[]
        for i,p in enumerate(P):
            d=P[min(i+1,len(P)-1)]-P[max(i-1,0)];n=np.array([-d[1],d[0]])/(np.hypot(*d) or 1)*w/2;L.append(tuple(p+n));R.append(tuple(p-n))
        return s.paint(L+R[::-1],c)
    def eye(s,x,y,box=70,hull=True,wh=226):
        """the white of the eye at (x,y) (a point in the white): its outline, the pupil's middle and radii"""
        x,y=int(x),int(y);y0,x0=max(y-box,0),max(x-box,0);g=s.raw[y0:y+box,x0:x+box];w=((g.min(2)>wh)&(g.max(2).astype(int)-g.min(2)<22)).astype(np.uint8);n,l=cv2.connectedComponents(w,connectivity=4);k=l[y-y0,x-x0];assert k,'no white at %d %d: %s'%(x,y,s.raw[y,x]);m=(l==k).astype(np.uint8)
        # whites on the other side of the pupil belong to it too
        c,_=cv2.findContours(cv2.dilate(m,el(1)),cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE);c=max(c,key=cv2.contourArea);h=cv2.convexHull(c)[:,0] if hull else c[:,0]
        a=np.zeros(m.shape,np.uint8);cv2.fillPoly(a,[h.astype(np.int32)],1);dk=((g.max(2)<90)&(cv2.erode(a,el(2))>0)).astype(np.uint8);n,l,st,ce=cv2.connectedComponentsWithStats(dk);P=None
        if n>1:i=1+int(np.argmax(st[1:,4]));P=(round(float(ce[i][0]+x0),1),round(float(ce[i][1]+y0),1),st[i][2]/2,st[i][3]/2)
        c2,_=cv2.findContours(cv2.GaussianBlur(a*255,(0,0),1.6),cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE) if 0 else cv2.findContours(a,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE);q=max(c2,key=cv2.contourArea)[:,0].astype(float);L=len(q);t=[q[int(i*L/16)] for i in range(16)]
        return [(round(float(u+x0),1),round(float(v+y0),1)) for u,v in t],P
    def noeye(s,E,c=SK,r=11,keep=()):
        """paint the eye with this outline away, r beyond it; keep: outlines that stay as they are"""
        m=np.zeros(s.g.shape[:2],np.uint8);cv2.fillPoly(m,[np.round(np.array(spline(E,True))).astype(np.int32)],1);m=cv2.dilate(m,el(r))>0
        for q in keep:m&=~pm(s.g.shape,q)
        s.g[m]=s.L(c);s.pad|=m;s.ext&=~m;s.X&=~m;return s
def head(a,HP,face,eyes,brows,mouth=(),paints=(),hair=None,pal=None,hairpal=None,skin=SK,names=('N','F'),tag='',r=10,grow=13,browpal=None,browp=None,keep=(),facepal=None,drop=(),small=16,th=56,noink=None,wh=226,walls=(),ear=(),hfrm=None):
    """a whole head from a drawing: brows and eyes come off as things of their own, the mouth is painted away. face: the inside of the face (nothing is painted beyond it). eyes: a point in each white, or None, or a finished outline. returns parts, outlines, and what was measured"""
    P={};E={};I={};F=pm(a.g.shape,face);hairpal=hairpal or HAIR;browpal=browpal or [BR1,BR2]
    raw=a.g.copy()
    for n,b in zip(names,brows):
        if b:P['brow'+n+tag]=a.part(b,browpal,allin=False,most=.4,small=8,grow=6,**(browp or {}))
    M=np.zeros(F.shape,np.uint8)
    for n,e in zip(names,eyes):
        if e is None:continue
        if len(e)==2 and not hasattr(e[0],'__len__'):e,p=a.eye(*e,wh=wh)
        else:e,p=(e[0],e[1]) if len(e)==2 else (e,None)
        E[n+tag]=rnd(e)
        if p:I[n+tag]=[p[0],p[1],p[2],p[3]]
        m=np.zeros(F.shape,np.uint8);cv2.fillPoly(m,[np.round(np.array(spline(e,True))).astype(np.int32)],1);M|=cv2.dilate(m,el(r))
    for b in list(brows)+list(mouth):
        if b:M|=pm(F.shape,b).astype(np.uint8)
    m=(M>0)&F
    for q in keep:m&=~pm(F.shape,q)
    a.g[m]=a.L(skin);a.pad|=m;a.ext&=~m;a.X&=~m
    for q,c in paints:a.paint(q,c)
    sk0=next((q[0] for q in (pal or []) if not isinstance(q,str) and q[-1]==skin),skin)
    if hair is not None:a.flat(hair,list(hairpal)+[skin],drop=ear,frm=list(hfrm or hairpal)+[sk0])
    P['head'+tag]=a.part(HP,(pal or HAIR+S2),most=.55,small=small,grow=grow,drop=drop,th=th,noink=noink,walls=walls);return P,E,I
def shape(P,col,w=2.6,curve=True):
    """a small piece from an outline written by hand (a brow the tracer can't catch): colour inside, ink line w wide round it"""
    P=np.array(spline(P,True,6) if curve else P,float);x0,y0=np.floor(P.min(0)-10);m=np.zeros((int((P[:,1].max()-y0+12)*U),int((P[:,0].max()-x0+12)*U)),np.uint8);cv2.fillPoly(m,[np.round((P-[x0,y0])*U*16).astype(np.int32)],1,cv2.LINE_8,4);o=cv2.dilate(m,el(int(w*U/2)))>0;i=cv2.erode(m,el(int(w*U/2)))>0;return dict(sil=poly(o,x0,y0,mn=2),cols=[[col,poly(o,x0,y0,mn=2)],[INK,poly(o&~i,x0,y0,mn=2)]])
def trim(p,r=8,keep=()):
    """take the little stubs of other people's lines off the outline of a finished piece: whatever is thinner than 2r goes (not for hair, forks, spoons). keep: outlines where nothing is taken off"""
    A=[q for a in [p['sil']]+[c for _,c in p['cols']] for q in a];Z=np.concatenate([np.array(q,float) for q in A]);x0,y0=np.floor(Z.min(0)-14);w,h=(np.ceil(Z.max(0)-[x0,y0]+14)*U).astype(int)
    def ras(Q):m=np.zeros((h,w),np.uint8);cv2.fillPoly(m,[np.round((np.array(q,float)-[x0,y0])*U*16-8).astype(np.int32) for q in Q],1,cv2.LINE_8,4) if Q else None;return m
    al=np.zeros((h,w),np.uint8)
    for q in [p['sil']]+[c for _,c in p['cols']]:al|=ras(q)
    f=cv2.morphologyEx(al,cv2.MORPH_CLOSE,el(3));o=cv2.morphologyEx(f,cv2.MORPH_OPEN,el(int(r*U)));o=(cv2.dilate(o,el(2))&al)
    for k in keep:o|=ras([k])&al
    n,l,st,_=cv2.connectedComponentsWithStats(o)
    if n>2:o=(np.isin(l,[i for i in range(1,n) if st[i][4]>.02*st[1:,4].max()])).astype(np.uint8)
    pl=lambda m:poly(m,x0,y0,eps=.3,mn=3);cols=[]
    for c,q in p['cols']:
        k=pl(ras(q)&o)
        if k:cols.append([c,k])
    return dict(sil=pl(cv2.erode(ras(p['sil'])&o,el(3))),cols=cols)
def solid(p,r=6,col=None,w=5):
    """close gaps and notches (up to 2r wide) in a finished piece, a boot whose sole came out in bits: filled with col, inked where the filling reaches the outside"""
    A=[q for a in [p['sil']]+[c for _,c in p['cols']] for q in a];Z=np.concatenate([np.array(q,float) for q in A]);x0,y0=np.floor(Z.min(0)-20);w_,h=(np.ceil(Z.max(0)-[x0,y0]+20)*U).astype(int)
    al=np.zeros((h,w_),np.uint8)
    for q in [p['sil']]+[c for _,c in p['cols']]:
        m=np.zeros((h,w_),np.uint8);cv2.fillPoly(m,[np.round((np.array(k,float)-[x0,y0])*U*16-8).astype(np.int32) for k in q],1,cv2.LINE_8,4);al|=m
    f=cv2.morphologyEx(al,cv2.MORPH_CLOSE,el(r*U));new=(f>0)&(al==0);nw=cv2.dilate(new.astype(np.uint8),el(3))&f;rim=((f>0)&~(cv2.erode(f,el(w*U))>0)&(cv2.dilate(new.astype(np.uint8),el(4))>0)).astype(np.uint8)
    pl=lambda m:poly(m,x0,y0,eps=.3,mn=2);return dict(sil=pl(f),cols=[[col or p['cols'][0][0],pl(nw)]]+p['cols']+[[INK,pl(rim)]])
