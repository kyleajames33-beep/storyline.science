# small helpers for the R2 list (Jenner and the grown-ups, Episode 4)
import os;os.environ['MD']='/home/claude/w/masters/ep4/people/'
from regs import *
import jennerset as _J
rnd=lambda P:[[round(float(x),1),round(float(y),1)] for x,y in spline(P,True)]
elp=lambda cx,cy,rx,ry,tl=0:[(cx+rx*np.cos(t)*np.cos(tl)-ry*np.sin(t)*np.sin(tl),cy+rx*np.cos(t)*np.sin(tl)+ry*np.sin(t)*np.cos(tl)) for t in np.linspace(0,2*np.pi,40)]
class C: pass
def jenner(**d):      # Jenner's colours for one more drawing: what the drawing has -> what he is always painted in. jenner(sk='#..',sks='#..',co=..)
    T=dict(sk=_J.SK[0][1],sks=_J.SK[1][1],co=_J.CO[0][1],cos=_J.CO[1][1],ve=_J.VE[0][1],ves=_J.VE[1][1],br=_J.BR[0][1],brs=_J.BR[1][1],wg=_J.WG[0][1],wgs=_J.WG[1][1],cr=_J.CR[0][1],crs=_J.CR[1][1],sh=_J.SH[0][1],shs=_J.SH[1][1],shl=_J.SH[2][1],bw=_J.BW[0][1],gd=_J.GD[0][1],inn=_J.INN[0][1])
    D=dict(sk=_J.sk,sks=_J.sks,co=_J.co,cos=_J.cos_,ve=_J.ve,ves=_J.ves,br=_J.br,brs=_J.brs,wg=_J.wg,wgs=_J.wgs,cr=_J.cr,crs=_J.crs,sh=_J.sh,shs=_J.shs,shl=_J.SH[2][0],bw=_J.BW[0][0],gd=_J.GD[0][0],inn=_J.INN[0][0]);D.update(d)
    c=C();c.__dict__.update(D);p=lambda *k:[(D[i],T[i]) for i in k];c.SK=p('sk','sks');c.CO=p('co','cos');c.VE=p('ve','ves');c.BR=p('br','brs');c.WG=p('wg','wgs');c.CR=p('cr','crs');c.SH=p('sh','shs','shl');c.BW=p('bw');c.GD=p('gd');c.INN=p('inn');c.p=p;return c
al=lambda n:D_+'al/'+n+'.png'      # a twin laid on its first drawing by alignset.py
def thinner(g,part=.27,th=62):      # every line loses this part of its width, half on each side
    f=3;G=cv2.resize(g,None,fx=f,fy=f,interpolation=cv2.INTER_CUBIC);v=cv2.GaussianBlur(G,(0,0),1.6).max(2);d=(v<th).astype(np.uint8);ds=cv2.distanceTransform(d,2,5);hw=cv2.dilate(ds,el(13));hw=cv2.GaussianBlur(hw,(0,0),6);ring=(d>0)&(ds<=np.minimum(part*hw,6))&(hw>3.2)
    sure=~(cv2.dilate(d,el(5))>0);w=np.where(sure,0,255).astype(np.uint8);_,lb=cv2.distanceTransformWithLabels(w,2,5,labelType=cv2.DIST_LABEL_PIXEL);T=np.zeros((lb.max()+1,3),np.uint8);T[lb[sure]]=G[sure];near=T[lb]
    fat=cv2.dilate(((ds>3.2)).astype(np.uint8),el(8))>0;halo=(d==0)&(cv2.dilate(d,el(4))>0)&fat;m=ring|halo;G[m]=near[m];return cv2.resize(G,(g.shape[1],g.shape[0]),interpolation=cv2.INTER_AREA)
class Up(Reg):
    """a drawing made small, brought to the size of the others (k times) and its lines to their thickness. all points are given as in the small drawing, the pieces come out k times as big"""
    def __init__(s,name,k=1.5,thin=.27,tth=62,**kw):
        s.k=k;g=name if isinstance(name,np.ndarray) else cv2.imread(name if '/' in name else D_+name+'.png');g=cv2.resize(g,None,fx=k,fy=k,interpolation=cv2.INTER_CUBIC);g=thinner(g,thin,tth) if thin else g;gp=[(x*k,y*k) for x,y in kw.pop('gaps',[])];super().__init__(g,gaps=gp,**kw)
    def q(s,P):return P if isinstance(P,np.ndarray) else [(x*s.k,y*s.k) for x,y in P]
    def at(s,x,y):return super().at(x*s.k,y*s.k)
    def paint(s,P,c,curve=False):return super().paint(s.q(P),c,curve)
    def ink(s,P,w=8,curve=True):return super().ink(s.q(P),w,curve)
    def undo(s,P):return super().undo(s.q(P))
    def within(s,P,*a,**k):return super().within(s.q(P),*a,**k)
    def core(s,P,c,r=3):return super().core(s.q(P),c,r)
    def mask(s,ids=(),cut={},tiny=260):return super().mask(ids,{i:(s.q(P) if np.isscalar(P[0][0]) else [s.q(p) for p in P]) for i,P in cut.items()},tiny)
    def piece(s,pal,ids=(),cut={},add=(),less=(),**k):return super().piece(pal,ids,cut,[s.q(p) for p in add],[s.q(p) for p in less],**k)
def autopal(r,ids,tol=26,share=.07,k=.965):      # the flat colours of these fields, biggest first, as (drawn, painted)
    o=[]
    for i in sorted(ids,key=lambda i:-r.st0[i][4]):
        if r.st0[i][4]<40:continue
        m=cv2.erode((r.l0==i).astype(np.uint8),el(2))>0;q=cv2.cvtColor(cv2.bilateralFilter(r.raw,7,26,4),cv2.COLOR_BGR2LAB)[m].astype(np.float32) if m.sum()>60 else r.raw[r.l0==i][:0]
        if len(q)<30:
            z=np.median(r.raw[r.l0==i],0)[::-1];c=[(1,z)]
        else:
            q=q[::max(1,len(q)//6000)];_,l,C=cv2.kmeans(q,3,None,(3,30,.4),3,cv2.KMEANS_PP_CENTERS);n=np.bincount(l.ravel(),minlength=3)/len(q);B=cv2.cvtColor(np.clip(C,0,255).astype(np.uint8)[None],cv2.COLOR_LAB2BGR)[0][:,::-1];c=sorted(((n[j],B[j]) for j in range(3)),key=lambda t:-t[0])
        for s,z in c:
            if s<share or all(v>243 for v in z):continue
            if all(np.abs(np.array(z,int)-np.array(y)).sum()>tol for y in o):o.append([int(v) for v in z])
    h=lambda z,f=1:'#%02x%02x%02x'%tuple(int(round(v*f)) for v in z);return [(h(z),h(z,k)) for z in o]
