import cv2,numpy as np,sys
from trace import *
import os;PV=os.environ.get('PV','/tmp/main/des')
g=rd(sys.argv[1]+'.png');th=int(sys.argv[3]) if len(sys.argv)>3 else 62;L=g.max(2);non=cv2.morphologyEx((L>=th).astype(np.uint8),cv2.MORPH_OPEN,np.ones((3,3),np.uint8))
sp=int(sys.argv[4]) if len(sys.argv)>4 else 0;p=Pic(g,th,sp);l=p.l;n=p.n;s=[None]*n
for i in range(n):
    m=(l==i);a=int(m.sum())
    if a:x_,y_,w_,h_=cv2.boundingRect(m.astype(np.uint8));s[i]=[x_,y_,w_,h_,a]
    else:s[i]=[0,0,0,0,0]
o=(g*.75+60).clip(0,255).astype(np.uint8)
r=np.random.default_rng(2);C=r.integers(40,255,(n,3)).astype(np.uint8);o=cv2.addWeighted(g,.55,C[l],.45,0);o[l==0]=0
for i in range(1,n):
    if s[i][4]>60 and s[i][4]<900000:
        ys,xs=np.where(l==i);k=len(xs)//2;d=cv2.distanceTransform((l[s[i][1]:s[i][1]+s[i][3],s[i][0]:s[i][0]+s[i][2]]==i).astype(np.uint8),2,3);y,x=np.unravel_index(d.argmax(),d.shape);x+=s[i][0];y+=s[i][1];cv2.putText(o,str(i),(int(x)-10,int(y)+7),0,.62,(0,0,0),4);cv2.putText(o,str(i),(int(x)-10,int(y)+7),0,.62,(255,255,255),2)
for x in range(0,o.shape[1],100):cv2.putText(o,str(x),(x,14),0,.45,(0,0,255),1);cv2.line(o,(x,0),(x,6),(0,0,255),1)
for y in range(0,o.shape[0],100):cv2.putText(o,str(y),(0,y+5),0,.45,(0,0,255),1)
b=[int(v) for v in sys.argv[2].split(',')];cv2.imwrite(PV+'/lab.jpg',o[b[1]:b[3],b[0]:b[2]])
