"""Things of scene 13: the cardboard box in two layers (back with the inside and the side flaps, front with the front flap), Mary's old hat, her glasses. python3 build_locker.py"""
from bg import *
from build_yard2 import fine
el=lambda r:cv2.getStructuringElement(2,(2*r+1,2*r+1));P='/home/claude/w/masters/ep3/props/'
def ext(h):
    w=(h.min(2)>=244).astype(np.uint8);k,l,s,_=cv2.connectedComponentsWithStats(w);b=set(l[0])|set(l[-1])|set(l[:,-1])|set(l[:,0]);return np.isin(l,[i for i in range(1,k) if i in b and s[i,4]>300])
def pm(sh,Q):m=np.zeros(sh[:2],np.uint8);cv2.fillPoly(m,[np.int32(Q)],1);return m>0
g=cv2.imread(P+'cardboard.png');E=ext(g);F=pm(g.shape,[(232,318),(270,281),(1395,281),(1436,318),(1486,442),(1444,442),(1444,776),(224,776),(224,442),(184,442)])
bgsave('cardboard',{'back':fine(g,~E&~F|(~E&pm(g.shape,[(270,270),(1395,270),(1395,292),(270,292)])),9,merge=8),'front':fine(g,F&~E,7,merge=8)})
g=cv2.imread(P+'hatglasses.png');E=ext(g);L=np.zeros(g.shape[:2],bool);L[:,:980]=1
bgsave('hatglasses',{'hat':fine(g,~E&L,10,merge=8),'glasses':fine(g,~E&~L,9,merge=8)})
cv2.imwrite('/tmp/main/hg2.jpg',cv2.resize(g,None,fx=.6,fy=.6))
