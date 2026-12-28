# edge='paper': only edges against white paper get the black line put right, cuts through the middle of a drawing stay plain (use it when a figure is cut into pieces)
# hi(): the careful tracer. It traces a drawing at three times its size, so lines, nails and small parts survive, with no coloured rim outside the outline.
#   from hitrace import *;  part=hi('depth/scope.png',[outline of the piece in the drawing's own pixels],['#..' its colours],ink=60,holes_=600)
#   holes_: paper-white areas bigger than this (px) inside the outline are see-through. paint: [(outline,colour)] fills what was hidden behind something. pre: [(outline,colour,how white)] paints over first (a drawn mouth, say). flat: below this y no outline (cut edge)
#   save into a rig:  D=json.load(open('art/x.json'));D['parts']['name']=part;json.dump(D,open('art/x.json','w'))
import json
from trace import *
def hi(f,Q,pal,k=3,ink=70,holes_=None,w=1,paint=(),flat=None,pre=(),edge='all'):
    g0=f if isinstance(f,np.ndarray) else (cv2.imread(f) if f.startswith('/') else rd(f));Q=np.array(Q,float);x0,y0=np.floor(Q.min(0)).astype(int)-10;x1,y1=np.ceil(Q.max(0)).astype(int)+10;c=cv2.resize(g0[y0:y1,x0:x1],None,fx=k,fy=k,interpolation=cv2.INTER_CUBIC);c=cv2.bilateralFilter(c,9,40,7);H,W=c.shape[:2]
    for Q2,col,lo in pre:z=pm(c.shape,(np.array(Q2,float)-[x0,y0])*k)&(c.min(2)>=lo);c[z]=hx(col)
    wh=(c.min(2)>=236).astype(np.uint8);n,l,st,_=cv2.connectedComponentsWithStats(wh);e=set(l[0])|set(l[-1])|set(l[:,0])|set(l[:,-1]);paper=np.isin(l,[i for i in range(1,n) if i in e or st[i,4]>(holes_ or 1e9)*k*k])
    m=pm(c.shape,(Q-[x0,y0])*k)&~(cv2.dilate(paper.astype(np.uint8),cv2.getStructuringElement(2,(5,5)))>0);m=cv2.morphologyEx(m.astype(np.uint8),cv2.MORPH_OPEN,cv2.getStructuringElement(2,(5,5)));nn,ll,ss,_=cv2.connectedComponentsWithStats(m);m=np.isin(ll,[i for i in range(1,nn) if ss[i,4]>.02*ss[1:,4].max()]).astype(np.uint8)
    for Q2,col in paint:
        z=pm(c.shape,(spline(Q2)-[x0,y0])*k)&(m==0);c[z]=hx(col);m[z]=1
    C=np.array([hx(INK)]+[hx(q) for q in pal],np.uint8);LC=cv2.cvtColor(C[None],cv2.COLOR_BGR2LAB)[0].astype(np.float32);IL=cv2.cvtColor(c,cv2.COLOR_BGR2LAB).astype(np.float32);q=np.argmin(((IL[:,:,None]-LC[None,None])**2*np.array([.7,1.2,1.2],np.float32)).sum(3),2).astype(np.uint8);q[c.max(2)<ink]=0;q=cv2.medianBlur(q,7)
    # soft brown edge pixels right at the outside belong to the line
    dt=cv2.distanceTransform(m,2,5) if edge=='all' else np.where(m>0,np.maximum(.5,cv2.distanceTransform((~paper).astype(np.uint8),2,5)-2.6),0);q[(dt<4.2*k/3)&(m>0)&(c.max(2)<215)&(True if flat is None else (np.arange(H)[:,None]/k+y0<flat))]=0
    if w:
        m2=cv2.dilate(m,cv2.getStructuringElement(2,(2*w+1,)*2))
        if edge!='all':near=cv2.dilate(paper.astype(np.uint8),np.ones((5,5),np.uint8));m2=np.where((m>0)|((m2>0)&(near>0)),1,0).astype(np.uint8)
        if flat is not None:m2[int((flat-y0)*k):]=m[int((flat-y0)*k):]
        q[(dt==0)]=0;m=m2
    dv=lambda P_:[[[round(x/k+x0,1),round(y/k+y0,1)] for x,y in r] for r in P_];o=dict(sil=dv(poly(m,0,0,1,.5)),cols=[])
    for i in range(1,len(pal)+1):
        z=((q==i)&(m>0)).astype(np.uint8);z=cv2.dilate(z,np.ones((3,3),np.uint8))&((q>0)|(z>0)).astype(np.uint8);P_=poly(z,0,0,1,.5)
        if P_:o['cols'].append([pal[i-1],dv(P_)])
    return o
