# list R1 of Episode 4 (James and the drawings of several people): one set of painted colours for everybody, whatever a drawing's own are, and a few tools. from r1set import *
import os;os.environ['MD']='/home/claude/w/masters/ep4/people/'
from regs import *
# as painted: James and the stool, Doctor Jenner (jamesset.py, jennerset.py), Jayden (right-hand values of build_jaypot.py)
J=dict(sk='#f2a673',sks='#c5794d',ha='#87532d',has='#5b3a21',sh='#f3d2a7',shs='#bf9a73',br='#93633c',brs='#6b492c',pa='#b78454',bt='#ae8459',wd='#cb7a2c',wds='#ab5f20',bw='#6f4527')
D=dict(sk='#f2b380',sks='#cd8655',co='#33405c',cos='#212a3e',ve='#e0a84d',ves='#ba8233',br='#754e36',brs='#533624',wg='#c6bcad',wgs='#998f83',cr='#f2e5cf',crs='#cabda6',so='#443a33',sos='#302a25',sol='#5b4f46',bo='#2e2926',gd='#e5ad4b',inn='#1c2233',bw='#6f6358')
Y=dict(sk='#d08352',sks='#ac603e',sh='#7c838f',shs='#585c6c',nv='#41475e',cr='#f7e9cc',crs='#cfb9a1',br='#5a4134',brs='#47302a',bl='#5f708c',bls='#424c66',ha='#493024',has='#37211a',hal='#6b4635',bw='#2e1c17')
# mk(J,sk='#fbb77d',...) -> pairs (as drawn, as painted) by name; P('sk','sks') gives the list for piece()
class Pal:
    def __init__(s,base,**dr):s.p={k:(dr.get(k,v),v) for k,v in base.items()}
    def __call__(s,*k):return [s.p[i] for i in k]
    def __getitem__(s,k):return s.p[k][0]
# the white of an eye as it was drawn: everything pale inside the outline Q (and the points `more` where the pupil touches the rim), as one round shape, `grow` wider (to the middle of the rim)
def eye(r,Q,more=(),grow=2.4,v=205,n=26):
    m=_w=(r.raw.min(2)>v)&pm2(r.raw.shape,Q);k,l,st,_=cv2.connectedComponentsWithStats(m.astype(np.uint8));m=np.isin(l,[i for i in range(1,k) if st[i,4]>=6]);y,x=np.where(m);P=np.concatenate([np.stack([x,y],1),np.array(list(more) or np.zeros((0,2)),int).reshape(-1,2)]).astype(np.int32);h=cv2.convexHull(P)[:,0].astype(float)
    U_=8;x0,y0=h.min(0)-10;q=np.round((h-[x0,y0]+.5)*U_).astype(np.int32);M=np.zeros((int((h[:,1].max()-y0+12)*U_),int((h[:,0].max()-x0+12)*U_)),np.uint8);cv2.fillPoly(M,[q],255);M=(cv2.distanceTransform(255-M,2,5)<grow*U_).astype(np.uint8)*255;M=(cv2.GaussianBlur(M,(0,0),U_*1.2)>127).astype(np.uint8);c,_=cv2.findContours(M,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE);c=max(c,key=len)[:,0].astype(float);d=np.cumsum(np.hypot(*(c-np.roll(c,1,0)).T));t=np.linspace(0,d[-1],n,endpoint=False);i=np.searchsorted(d,t);return [[round(float(c[j%len(c)][0]/U_+x0-.5),1),round(float(c[j%len(c)][1]/U_+y0-.5),1)] for j in i]
# an outline made wider by g (to paint something out with its own rim)
def wider(P,g):
    c=np.mean(P,0);return [tuple(c+(np.array(p)-c)*(1+g/max(1e-6,np.hypot(*(np.array(p)-c))))) for p in P]
elp=lambda cx,cy,rx,ry,tl=0:[(cx+rx*np.cos(t)*np.cos(tl)-ry*np.sin(t)*np.sin(tl),cy+rx*np.cos(t)*np.sin(tl)+ry*np.sin(t)*np.cos(tl)) for t in np.linspace(0,2*np.pi,40)]
# every spot of bare paper that the figures enclose (between curls, between an arm and a body); skip: boxes (x0,y0,x1,y1) that are white but not paper (eyes)
def holes(name,skip=(),v=238,amin=10):
    g=cv2.imread(os.environ['MD']+name+'.png');m=(g.min(2)>=v).astype(np.uint8);n,l,st,_=cv2.connectedComponentsWithStats(m,connectivity=4);o=[];H,W=m.shape
    for i in range(1,n):
        x,y,w,h,a=st[i]
        if a<amin or x<=0 or y<=0 or x+w>=W or y+h>=H:continue
        q=np.argwhere(l[y:y+h,x:x+w]==i);py,px=q[len(q)//2];px+=x;py+=y
        if any(b[0]<=px<=b[2] and b[1]<=py<=b[3] for b in skip):continue
        o.append((int(px),int(py)))
    return o
# an eye as a clean ellipse (points for save()); lo, hi: cut off at this x where the face's edge runs
def ell_(cx,cy,rx,ry,tl=0,lo=None,hi=None,n=30):
    P=elp(cx,cy,rx,ry,tl)[:-1];return [[round(float(min(max(x,lo if lo is not None else -1e9),hi if hi is not None else 1e9)),1),round(float(y),1)] for x,y in P]
