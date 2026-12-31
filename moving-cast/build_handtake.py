"""Mary's hand taking hold of something (Episode 3, scene 1: she turns the girl's cloth). hand-mary-take.png as flat layers: the whole hand and arm, and the thumb again to lie over what she holds. python3 build_handtake.py"""
from bg import *
from build_yard2 import fine
el=lambda r:cv2.getStructuringElement(2,(2*r+1,2*r+1))
g=cv2.imread('/home/claude/w/masters/ep3/people/hand-mary-take.png')
ink=(g.max(2)<90).astype(np.uint8);thick=cv2.dilate(cv2.morphologyEx(ink,cv2.MORPH_OPEN,el(4)),el(4))>0;m=cv2.dilate(g,el(2));h=g.copy();h[thick]=m[thick]
w=(h.min(2)>=244).astype(np.uint8);k,l,s,_=cv2.connectedComponentsWithStats(w);b=set(l[0])|set(l[-1])|set(l[:,-1])|set(l[:,0]);ext=np.isin(l,[i for i in range(1,k) if i in b and s[i,4]>400])
P=900;h=np.concatenate([h,np.repeat(h[:,-1:],P,1)],1);ext=np.concatenate([ext,np.repeat(ext[:,-1:],P,1)],1)
bgsave('handtake',{'all':fine(h,~ext,13,merge=8)})
cv2.imwrite('/tmp/main/s1/take.jpg',g)
