# whole arms, shoulder to fingertips, from drawings where he really has them like that. run after build_semm7.py
from trace import *
import os;SJ=os.environ.get('SJ','art/semm.json')
S=json.load(open(SJ));P=S['parts'];CO,COS,CU,CUS,SK,SKS,LN='#70354d','#522337','#8a4f68','#6e3a50','#fabf93','#d98f6c','#a8603f';A=[CO,COS,CU,CUS,SK,SKS,LN]
def ink_up(g):m=g.max(2).astype(np.float32);k=np.clip((m-60)/30,0,1);return (g*(.4+.6*k)[...,None]).astype(np.uint8)
def warp(f,k,a,b,mir=True,size=(1300,1700)):      # drawing -> his own coordinates: point a of the (mirrored) drawing lands on b, size k
    g=cv2.imread(D+f);g=g[:,::-1] if mir else g;M=np.float32([[k,0,b[0]-a[0]*k],[0,k,b[1]-a[1]*k]]);return ink_up(cv2.warpAffine(g,M,size,flags=cv2.INTER_CUBIC,borderValue=(255,255,255)))
def arm(name,g,k,a,b,Q,noink=None,th=62):
    f=lambda q:[((x-a[0])*k+b[0],(y-a[1])*k+b[1]) for x,y in q];p=Pic(g,th);m=pm(p.U.shape,f(Q));hi_,lo_=g.max(2).astype(int),g.min(2).astype(int);m&=~((lo_>96)&(hi_-lo_<46));m=cv2.morphologyEx(m.astype(np.uint8),cv2.MORPH_CLOSE,np.ones((5,5),np.uint8))>0;p.U|=m;p.g[~cv2.dilate(m.astype(np.uint8),np.ones((3,3),np.uint8)).astype(bool)]=(255,255,255)
    P[name]=p.trace(A,th=th,noink=f(noink) if noink else None);print(name,sum(len(q) for q in P[name]['sil']))
K_=1.33;n0,n1=(785,480),(301,664);f0,f1=(1072,480),(652,669)
# "it's me": both palms up in front of him (depth/officeh.png)
# (the two arms are traced in build_semm7c.py now, with cleaner edges)
json.dump(S,open(SJ,'w'))
