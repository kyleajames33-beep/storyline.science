# tracing whole pieces of a person out of one full drawing (Jayden, Des, Mate; 29 Dec). hitrace.py does the tracing at three times the size.
#   a=Sheet('ep1/crew/jayden.png')           the drawing (under masters/)
#   a.paint(outline,colour) a.ink(line,width) finish what was hidden behind something, before tracing; a.wipe(outline,[colours]) makes those colours paper inside the outline (a hand in front of shorts)
#   P['name']=a.cut(outline,[colours])       everything drawn inside the outline. edges against paper get the black line, edges that run through the drawing stay plain
from hitrace import *
M_='/home/claude/w/masters/'
class Sheet:
    def __init__(s,f,k=1,at=None,to=None,mir=False,size=(1134,2016),crisp=0):      # k, at -> to: bring a drawing of another size to the person's own coordinates
        g=cv2.imread(M_+f) if isinstance(f,str) else f.copy()
        if mir:g=g[:,::-1].copy()
        if at is not None:g=cv2.warpAffine(g,np.float32([[k,0,to[0]-at[0]*k],[0,k,to[1]-at[1]*k]]),size,flags=cv2.INTER_CUBIC,borderValue=(255,255,255))
        if k>1.15 or crisp:      # a drawing brought up in size has soft lines: crisp again, so that paper meets black and not grey
            f=g.astype(np.float32);f=np.minimum(np.clip(f+1.5*(f-cv2.GaussianBlur(f,(0,0),1.25*k)),0,255),cv2.dilate(cv2.GaussianBlur(g,(0,0),1.2),np.ones((5,5),np.uint8)).astype(np.float32));m=f.max(2);u=np.clip((m-88)/26,0,1);u=np.where(cv2.GaussianBlur(g.astype(np.float32),(0,0),1.5)@np.float32([1,0,-1])>12,1,u);f*=(.25+.75*u)[...,None];lo=f.min(2);z=(lo>205)&(m-lo<22);f[z]=255;g=np.clip(f,0,255).astype(np.uint8)
        s.g=g;s.g0=g.copy()
    def new(s):s.g=s.g0.copy();return s
    def paint(s,Q,c,curve=False):
        q=spline(Q) if curve else np.array(Q,float);cv2.fillPoly(s.g,[np.round(q*16).astype(np.int32)],hx(c),cv2.LINE_AA,4);return s
    def ink(s,Q,w=10,c=INK,curve=True):
        q=spline(Q,False) if curve else np.array(Q,float);cv2.polylines(s.g,[np.round(q*16).astype(np.int32)],False,hx(c),w,cv2.LINE_AA,4);return s
    def wipe(s,Q,cs,d=26):      # these colours inside the outline become paper
        m=pm(s.g.shape,Q);L=cv2.cvtColor(s.g,cv2.COLOR_BGR2LAB).astype(int);z=np.zeros(m.shape,bool)
        for c in cs:z|=np.abs(L-cv2.cvtColor(np.uint8([[hx(c)]]),cv2.COLOR_BGR2LAB)[0,0].astype(int)).sum(2)<d
        z=cv2.morphologyEx((z&m).astype(np.uint8),cv2.MORPH_OPEN,np.ones((3,3),np.uint8));s.g[cv2.dilate(z,np.ones((3,3),np.uint8))>0]=(255,255,255);return s
    def tidy(s,to,n=900):      # sharpening can push a pale colour to pure white, which counts as paper: small white islands that sit in that colour get it back
        L=cv2.cvtColor(s.g,cv2.COLOR_BGR2LAB).astype(int);c=cv2.cvtColor(np.uint8([[hx(to)]]),cv2.COLOR_BGR2LAB)[0,0].astype(int);near=(np.abs(L-c).sum(2)<34).astype(np.uint8);w=s.g.min(2)>=226;k,l,st,_=cv2.connectedComponentsWithStats(w.astype(np.uint8),connectivity=4);N=cv2.dilate(near,np.ones((5,5),np.uint8))>0
        for i in range(1,k):
            x,y,ww,hh,ar=st[i]
            if ar<n:
                q=l[y:y+hh,x:x+ww]==i
                if N[y:y+hh,x:x+ww][q].mean()>.3:s.g[y:y+hh,x:x+ww][q]=hx(to)
        s.g0=s.g.copy();return s
    def blank(s,Q):s.g[pm(s.g.shape,Q)]=(255,255,255);return s
    def cut(s,Q,pal,ink=64,holes_=14,w=2,edge='paper',curve=False,peel=6,**k):
        if curve:Q=[tuple(p) for p in spline(Q)]
        if peel:      # slivers of a neighbour's colour outside the line, where the outline of the piece runs just beside a drawn line
            m=pm(s.g.shape,Q);col=(s.g.max(2)>=78)&m&(s.g.min(2)<236);n,l,st,_=cv2.connectedComponentsWithStats(col.astype(np.uint8),connectivity=4);dt=cv2.distanceTransform(np.pad(col,1).astype(np.uint8),2,5)[1:-1,1:-1];mx=np.zeros(n);np.maximum.at(mx,l.ravel(),dt.ravel());rim=m&~(cv2.erode(m.astype(np.uint8),np.ones((3,3),np.uint8))>0);t=np.bincount(l[rim],minlength=n)
            s.g[np.isin(l,[i for i in range(1,n) if mx[i]<peel and t[i]>2])]=(255,255,255)
        r=hi(s.g,Q,pal,ink=ink,holes_=holes_,w=w,edge=edge,**k)
        # where a piece is cut through plain cloth its colour goes a hair over the black underneath, so no thin line shows at the seam
        q=np.array(Q,float);n=len(q);ar=sum(q[i-1][0]*q[i][1]-q[i][0]*q[i-1][1] for i in range(n));pts,nor=[],[]
        for i in range(n):
            a,b=q[i-1],q[i];L=np.hypot(*(b-a))
            if L<.5:continue
            t=np.arange(0,L,2)/L;pts.append(a+(b-a)*t[:,None]);v=np.array([b[1]-a[1],a[0]-b[0]])/L*(1 if ar>0 else -1);nor.append(np.repeat(v[None],len(t),0))
        pts,nor=np.vstack(pts),np.vstack(nor);dk=cv2.distanceTransform((~((s.g.max(2)<78)|(s.g.min(2)>=236))).astype(np.uint8),2,5);H,W=dk.shape
        for c,rs in r['cols']:
            for ring in rs:
                R=np.array(ring);D2=((R[:,None]-pts[None])**2).sum(2);j=D2.argmin(1);d=np.sqrt(D2[np.arange(len(R)),j])
                for i in range(len(R)):
                    if d[i]<3:
                        x,y=np.clip(R[i]-nor[j[i]]*3,0,[W-1,H-1]).astype(int)
                        if dk[y,x]>1.5:R[i]=R[i]+nor[j[i]]*1.6
                ring[:]=[[round(float(x),1),round(float(y),1)] for x,y in R]
        return r
def shift(p,dx,dy):f=lambda a:[[round(x+dx,1),round(y+dy,1)] for x,y in a];return dict(sil=[f(a) for a in p['sil']],cols=[[c,[f(a) for a in q]] for c,q in p['cols']])
def join(*ps):      # several pieces as one
    o=dict(sil=[],cols=[])
    for p in ps:o['sil']+=p['sil'];o['cols']+=p['cols']
    return o
def clipart(p,R_,K=6):      # the piece of a traced part inside an outline, cut from the tracing itself so both lie exactly on each other (to lay a forearm once more over a body or a book)
    R_=np.array(R_,float)
    def clip(r,g=0):
        x0,y0=np.floor(np.min(r,0)).astype(int)-4;x1,y1=np.ceil(np.max(r,0)).astype(int)+4;a=np.zeros(((y1-y0)*K,(x1-x0)*K),np.uint8);b=a.copy();f=lambda q:[np.round((np.array(q,float)-[x0,y0])*K*16).astype(np.int32)];cv2.fillPoly(a,f(r),1,8,4);cv2.fillPoly(b,f(R_),1,8,4);b=cv2.dilate(b,cv2.getStructuringElement(2,(2*g+1,)*2)) if g else b;c,_=cv2.findContours(a&b,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE);return [[[round(float(x)/K+x0,1),round(float(y)/K+y0,1)] for x,y in cv2.approxPolyDP(q,1.6,True)[:,0]] for q in c if len(q)>8]
    return dict(sil=[q for r in p['sil'] for q in clip(r)],cols=[[c,[q for r in Q for q in clip(r,10)]] for c,Q in p['cols']])
def specks(p,n,keep=()):      # drop specks smaller than n square points (dirt from a drawing brought up in size), fills and holes alike
    A=lambda r:abs(sum(r[i-1][0]*r[i][1]-r[i][0]*r[i-1][1] for i in range(len(r))))/2
    p['cols']=[[c,[r for r in Q if c in keep or A(r)>=n]] for c,Q in p['cols']];return p
