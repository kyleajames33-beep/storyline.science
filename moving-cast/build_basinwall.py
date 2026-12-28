# the long wall (depth/wall-flat.png) without its little table: scene 7, the basin, the queue, and the pod door at the left
from bg import *
def fine(g,k):
    G=cv2.resize(g,None,fx=2,fy=2,interpolation=cv2.INTER_CUBIC);return [[c,[[[round(x/2,2),round(y/2,2)] for x,y in q] for q in Q]] for c,Q in shapes(G,np.ones(G.shape[:2],bool),k,130,.8,2,ink=84)]
g=cv2.imread('/home/claude/w/masters/ep1/depth/wall-flat.png');H,W=g.shape[:2];yy,xx=np.mgrid[0:H,0:W]
F=g.copy();dx=496            # the panels repeat: these come from further left
F[704:872,1140:1400]=g[704:872,1140-dx:1400-dx]
fl='#%02x%02x%02x'%tuple(int(v) for v in np.median(g[900:920,1160:1240].reshape(-1,3),0)[::-1]);m=pm((H,W),[(1150,868),(1400,868),(1390,880),(1330,892),(1170,892)]);F[m]=hx(fl)
for a,b in(((1144,872),(1132,884)),((1300,868),(1276,886)),((1276,886),(1268,896)),((1140,884),(1290,887)),((1290,887),(1420,881))):cv2.line(F,a,b,hx('#3c342e'),2,cv2.LINE_AA)
lab=cv2.cvtColor(F,cv2.COLOR_BGR2LAB).astype(int);s=(yy>890)&(lab[...,0]>172)&(lab[...,2]>139);s=cv2.morphologyEx(s.astype(np.uint8),cv2.MORPH_OPEN,np.ones((3,3),np.uint8));n,l,st,_=cv2.connectedComponentsWithStats(s);s=np.isin(l,np.where(st[:,4]>60)[0])&(l>0)
F=cv2.inpaint(F,cv2.dilate(s.astype(np.uint8),np.ones((7,7),np.uint8))*255,5,cv2.INPAINT_TELEA)
for a_,b_,c_,d_ in((270,988,318,1008),(380,936,410,952)):F[b_:d_,a_:c_]=hx(fl)
B_=F
for _ in range(4):B_=cv2.bilateralFilter(B_,11,13,7)
q=cv2.medianBlur(B_,21);d=cv2.dilate((cv2.absdiff(F,cv2.medianBlur(F,31)).max(2)>13).astype(np.uint8),np.ones((9,9),np.uint8))>0;F=np.where((yy>=860)[...,None],F,np.where(d[...,None],B_,q))
bgsave('basinwall',{'room':fine(F,20)},sun=bpoly(s.astype(np.uint8),3,.5))
