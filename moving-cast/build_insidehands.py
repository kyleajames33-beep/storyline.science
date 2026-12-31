"""Three hands for the middle of scene 7: Mary's open hand, the same hand round the peach, the boy's fist with the spoon. flat shapes, outlines a little thinner so they sit with the rest. python3 build_insidehands.py"""
from bg import *
from build_yard2 import fine
el=lambda r:cv2.getStructuringElement(2,(2*r+1,2*r+1));A={}
for n_,f in(('open','hand-mary-open'),('peach','hand-mary-peach'),('spoon','hand-jay-spoon')):
    g=cv2.imread('/home/claude/w/masters/ep3/people/'+f+'.png')
    # only thick lines lose two pixels on each side; the fine ones stay
    ink=(g.max(2)<90).astype(np.uint8);thick=cv2.dilate(cv2.morphologyEx(ink,cv2.MORPH_OPEN,el(4)),el(4))>0;m=cv2.dilate(g,el(2));h=g.copy();h[thick]=m[thick]
    w=(h.min(2)>=244).astype(np.uint8);k,l,s,_=cv2.connectedComponentsWithStats(w);b=set(l[0])|set(l[-1])|set(l[:,-1])|set(l[:,0]);ext=np.isin(l,[i for i in range(1,k) if i in b and s[i,4]>400])
    # the arm goes on out of the picture: repeat the edge column
    P=700;h=np.concatenate([np.repeat(h[:,:1],P,1),h],1) if n_!='spoon' else np.concatenate([h,np.repeat(h[:,-1:],P,1)],1);ext=np.concatenate([np.repeat(ext[:,:1],P,1),ext],1) if n_!='spoon' else np.concatenate([ext,np.repeat(ext[:,-1:],P,1)],1)
    A[n_]=fine(h,~ext,13,merge=8)
bgsave('insidehands',A)
