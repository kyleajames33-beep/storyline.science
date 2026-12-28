"""Tracing kit. Des, traced from his approved drawing (des-day.png) into separate flat shapes. Hidden edges are finished so joints can bend."""
import cv2,numpy as np,json
D='/home/claude/w/masters/ep1/';INK='#1a1512'
def rd(p):return cv2.imread(D+p)
def hx(h):return [int(h[i:i+2],16) for i in(5,3,1)]
def pm(shape,P):m=np.zeros(shape[:2],np.uint8);cv2.fillPoly(m,[np.array(P,np.int32)],255);return m>0
def spline(P,closed=True,n=10):
    P=np.array(P,float);N=len(P);o=[]
    for i in range(N if closed else N-1):
        a,b,c,d=(P[(i+k)%N] if closed else P[min(max(i+k,0),N-1)] for k in(-1,0,1,2))
        for t in np.linspace(0,1,n,endpoint=False):o.append(.5*((2*b)+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3))
    if not closed:o.append(P[-1])
    return np.array(o)
class Pic:
    def __init__(s,g,th=62,split=0):
        s.g=g.copy();L=g.max(2);non=cv2.morphologyEx((L>=th).astype(np.uint8),cv2.MORPH_OPEN,np.ones((3,3),np.uint8));s.n,s.l=cv2.connectedComponents(non,connectivity=4)
        if split:      # the outline has a gap: paper white and drawn colour are told apart by colour
            w=(g.min(2)>=split)&(non>0);k1,l1=cv2.connectedComponents((non>0).astype(np.uint8)&(~w).astype(np.uint8),connectivity=4);k2,l2=cv2.connectedComponents(w.astype(np.uint8),connectivity=4);s.l=np.where(l1>0,l1,np.where(l2>0,l2+k1-1,0)).astype(np.int32);s.n=k1+k2-1
        s.U=np.zeros(L.shape,bool);s.X=np.zeros(L.shape,bool)
    def keep(s,labs,within=None):
        m=np.isin(s.l,labs)
        if within is not None:m&=pm(m.shape,within)
        s.U|=m;return s
    def ids(s,P,most=.6,mn=60,mx=400000,k_=0,thin=0):      # every drawn shape that lies mostly inside this outline
        if not hasattr(s,'fat'):e=s.l>0;e[:,1:]&=s.l[:,1:]==s.l[:,:-1];e[1:]&=s.l[1:]==s.l[:-1];dt=cv2.distanceTransform(e.astype(np.uint8),2,3);s.fat=np.zeros(s.n,np.float32);np.maximum.at(s.fat,s.l.ravel(),dt.ravel())
        m=pm(s.U.shape,P);a=np.bincount(s.l.ravel(),minlength=s.n);b=np.bincount(s.l[m],minlength=s.n);lt=np.bincount(s.l.ravel(),s.g.min(2).ravel(),s.n)/np.maximum(a,1);return [i for i in range(1,s.n) if a[i]>mn and a[i]<mx and b[i]/a[i]>most and lt[i]<225 and s.fat[i]>=thin or a[i]<k_]
    def at(s,*Q):      # the drawn shapes under these points
        return s.keep([int(v) for v in {int(s.l[int(y),int(x)]) for x,y in Q}-{0}])
    def solid(s,P,paper=232,fill=False):      # everything drawn inside this outline, black or not
        m=pm(s.U.shape,P)&(s.g.min(2)<paper);pw=cv2.dilate((s.g.min(2)>=paper).astype(np.uint8),np.ones((7,7),np.uint8))>0;m&=~(pw&(s.g.max(2)>90))
        if fill:c,_=cv2.findContours(m.astype(np.uint8),cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE);f=np.zeros(m.shape,np.uint8);cv2.drawContours(f,c,-1,1,-1);m=f>0
        s.U|=m;return s
    def fill(s):      # close every hole inside what is kept so far (eyes, mouths, buttons)
        d=(s.g.max(2)<70)&(cv2.dilate(s.U.astype(np.uint8),np.ones((9,9),np.uint8))>0);m=(s.U|d).astype(np.uint8);c,_=cv2.findContours(m,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE);f=np.zeros(m.shape,np.uint8);cv2.drawContours(f,c,-1,1,-1);f=cv2.erode(f,np.ones((3,3),np.uint8));s.U|=(f>0);return s
    def area(s,P,most=.6):return s.keep(s.ids(P,most),None)
    def clip(s,P):return s.keep(s.ids(P,.02),P)
    def paint(s,P,c,curve=False):      # new flat colour where something was in the way
        q=spline(P) if curve else np.array(P,float);m=pm(s.U.shape,q);s.g[m]=hx(c);s.U|=m;return s
    def ink(s,P,w=11,curve=True,c=INK):
        q=spline(P,False) if curve else np.array(P,float);cv2.polylines(s.g,[np.round(q*16).astype(np.int32)],False,hx(c),w,cv2.LINE_AA,4);k=np.zeros(s.U.shape,np.uint8);cv2.polylines(k,[np.round(q).astype(np.int32)],False,1,w);s.X|=k>0;return s
    def cut(s,P):s.U&=~pm(s.U.shape,P);s.X&=~pm(s.U.shape,P);return s
    def pal(s,k=4,lo=60):          # the drawing's own colours, biggest first
        X=s.g[cv2.erode(s.U.astype(np.uint8),np.ones((3,3),np.uint8))>0].astype(np.float32);X=X[X.max(1)>lo];X=X[::max(1,len(X)//9000)];L=cv2.cvtColor(X[None].astype(np.uint8),cv2.COLOR_BGR2LAB)[0].astype(np.float32);cv2.setRNGSeed(3);_,l,c=cv2.kmeans(L,k,None,(3,40,.3),4,cv2.KMEANS_PP_CENTERS);n=np.bincount(l.ravel(),minlength=k);C=cv2.cvtColor(c[None].clip(0,255).astype(np.uint8),cv2.COLOR_LAB2BGR)[0];return ['#%02x%02x%02x'%tuple(int(v) for v in C[i][::-1]) for i in np.argsort(-n) if n[i]>len(X)*.004]
    def trace(s,pal=4,grow=10,box=None,noink=None,th=86,zone=None):
        pal=s.pal(pal,th-10) if isinstance(pal,int) else pal;dark=(s.g.max(2)<70);near=cv2.dilate(s.U.astype(np.uint8),cv2.getStructuringElement(2,(2*grow+1,)*2))>0;M=s.U|(near&dark)|s.X
        if noink is not None:M&=~(pm(M.shape,noink)&~s.U)
        M=M.astype(np.uint8);O=cv2.morphologyEx(M,cv2.MORPH_OPEN,cv2.getStructuringElement(2,(13,13)));M=((O>0)|s.U|s.X).astype(np.uint8);M=cv2.morphologyEx(M,cv2.MORPH_CLOSE,np.ones((5,5),np.uint8));n,l,st,_=cv2.connectedComponentsWithStats(M);M=np.isin(l,[i for i in range(1,n) if st[i][4]>150]).astype(np.uint8)
        C=np.array([hx(c) for c in[INK]+pal],np.uint8);LC=cv2.cvtColor(C[None],cv2.COLOR_BGR2LAB)[0].astype(np.float32);IL=cv2.cvtColor(cv2.bilateralFilter(s.g,7,30,5),cv2.COLOR_BGR2LAB).astype(np.float32)
        ys,xs=np.where(M);y0,y1,x0,x1=max(ys.min()-8,0),ys.max()+9,max(xs.min()-8,0),xs.max()+9;S=(slice(y0,y1),slice(x0,x1))
        q=np.argmin(((IL[S][:,:,None]-LC[None,None])**2*np.array([.7,1.2,1.2],np.float32)).sum(3),2).astype(np.uint8);q=cv2.medianBlur(q,5);q[s.g.max(2)[S]<th]=0
        if zone is not None:z=pm(M.shape,zone)[S];q[(q>2)&~z]=2
        m=M[S]
        out=dict(sil=poly(m,x0,y0),cols=[]);body=((q>0)&(m>0)&(cv2.dilate(s.U[S].astype(np.uint8),np.ones((3,3),np.uint8))>0)).astype(np.uint8);body|=(cv2.dilate(body,np.ones((5,5),np.uint8))&(1-m));out['cols'].append([pal[0],poly(body,x0,y0)])
        for j in range(2,len(pal)+1):
            k=((q==j)&(m>0)).astype(np.uint8)
            if k.sum()<25:continue
            nl,ll,ss,_=cv2.connectedComponentsWithStats(k);k=np.isin(ll,[i for i in range(1,nl) if ss[i][4]>(14 if j>3 else 40)]).astype(np.uint8);k=(cv2.dilate(k,np.ones((3,3),np.uint8))&body)|(cv2.dilate(k,np.ones((7,7),np.uint8))&(1-m)&body);P=poly(k,x0,y0)
            if P:out['cols'].append([pal[j-1],P])
        return out
def poly(m,x0,y0,U=3,eps=.42):
    a=cv2.copyMakeBorder(m*255,4,4,4,4,cv2.BORDER_CONSTANT);a=cv2.resize(a,None,fx=U,fy=U,interpolation=cv2.INTER_CUBIC);a=(cv2.GaussianBlur(a,(0,0),2.6)>127).astype(np.uint8);c,_=cv2.findContours(a,cv2.RETR_CCOMP,cv2.CHAIN_APPROX_NONE);o=[]
    for k in c:
        if cv2.contourArea(k)<12*U*U:continue
        q=k[:,0].astype(np.float32);w=9
        if len(q)>40:ker=np.hanning(w+2)[1:-1];ker/=ker.sum();pd=np.vstack([q[-w:],q,q[:w]]);q=np.stack([np.convolve(pd[:,j],ker,'same')[w:-w] for j in(0,1)],1)
        q=cv2.approxPolyDP(q.reshape(-1,1,2).astype(np.float32),eps*U,True)[:,0];q=(q+.5)/U-4.5+[x0,y0]
        # long straight runs need points in the middle too, or they can't bend
        r=[]
        for i in range(len(q)):
            a,b=q[i],q[(i+1)%len(q)];n=max(1,int(np.hypot(*(b-a))/14));r+=[(a+(b-a)*t/n).round(1).tolist() for t in range(n)]
        if len(r)>2:o.append(r)
    return o

def white(g,box,lo=205,mn=60):
    """the white of an eye with the pupil closed in, as one outline"""
    W=g.min(2)>lo;m=np.zeros(W.shape,np.uint8);x0,y0,x1,y1=box;m[y0:y1,x0:x1]=W[y0:y1,x0:x1];n,l,s,_=cv2.connectedComponentsWithStats(m);m=np.isin(l,[i for i in range(1,n) if s[i][4]>mn]).astype(np.uint8);ys,xs=np.where(m);h=cv2.convexHull(np.stack([xs,ys],1).astype(np.int32));m[:]=0;cv2.fillPoly(m,[h],1);return poly(m,0,0)[0]
def off(P,dx,dy):return [(x+dx,y+dy) for x,y in P]
def save(name,parts,eyes=None,**k):
    json.dump(dict(parts=parts,eyes=eyes or {},**k),open(f'/home/claude/w/kit/art/{name}.json','w'));print(name,'points',sum(len(a) for v in parts.values() for a in v['sil'])+sum(len(a) for v in parts.values() for c in v['cols'] for a in c[1]))
