"""Inside the body (Episode 3, scene 7): gallbladder, pipe, ice cream hill, throat. Whole pictures as flat shapes; the cave in two layers (wall, stones), so the wall can breathe. python3 build_inside.py"""
from bg import *
from build_yard2 import fine
SC=1920/1672
def load(f):
    g=cv2.imread('/home/claude/w/masters/ep3/sets/'+f+'.png');return cv2.resize(g,(1920,1081),interpolation=cv2.INTER_CUBIC)[:1080]
g=load('gallbladder');H,W=g.shape[:2];full=np.ones((H,W),bool)
# the stones are the only yellow
a=g.astype(int);y=((a[...,1]-a[...,0]>38)&(a[...,2]>120)&(a[...,1]*1.0>a[...,2]*.52)&(np.mgrid[0:H,0:W][0]>520)).astype(np.uint8);y=cv2.morphologyEx(y,cv2.MORPH_CLOSE,cv2.getStructuringElement(2,(9,9)));n,l,s,c=cv2.connectedComponentsWithStats(y);k=s[:,4]>3000;k[0]=0;y=k[l].astype(np.uint8);y=cv2.dilate(y,cv2.getStructuringElement(2,(9,9)))
cn,_=cv2.findContours(y,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_SIMPLE);st=np.zeros((H,W),np.uint8);cv2.drawContours(st,cn,-1,1,-1);st=st>0
# behind the stones: the wall's colour goes on down
G=g.copy();col=np.median(g[(np.mgrid[0:H,0:W][0]>600)&(np.mgrid[0:H,0:W][0]<700)&~st&(np.mgrid[0:H,0:W][1]>500)&(np.mgrid[0:H,0:W][1]<760)],0);G[cv2.dilate(st.astype(np.uint8),np.ones((5,5),np.uint8))>0]=col
dbg=g.copy();dbg[~st]=(dbg[~st]*.3).astype(np.uint8);cv2.imwrite('/tmp/main/me/in.jpg',np.hstack([cv2.resize(dbg,(960,540)),cv2.resize(G,(960,540))]))
bgsave('cave',{'wall':fine(G,full,14,merge=8),'stones':fine(g,st,12,merge=8)})
for n_,f in(('pipe','pipe'),('icehill','icehill'),('throat','throat')):
    q=load(f);bgsave(n_,{'all':fine(q,full,16,merge=5 if f=='pipe' else 7)})
