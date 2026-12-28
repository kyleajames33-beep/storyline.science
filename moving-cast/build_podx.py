# the copper door in the wall (depth/pod-empty.png), Des's spanner arm and Mate's flat hand (depth/crew3.png)
from atools import *
import bg
SK,SKS,LN='#f3a56f','#d9805a','#a8552f'
g=rd('fit/des-crew3.png');p=PP(g).at((334,1180),(236,1167),(445,1264),(480,1300));p.paint([(303,872),(385,880),(420,780),(430,700),(366,700),(330,790)],SK).ink([(360,700),(326,790),(302,872)],10).ink([(436,700),(424,800),(388,882)],10)
q=p.trace([SK,SKS,LN,'#a9b0b8','#7d858f','#d3d8dc'],th=60);f=lambda Q,dx,dy:[[[round(x+dx,1),round(y+dy,1)] for x,y in z] for z in Q];P=dict(armNsp=dict(sil=f(q['sil'],-16,-28),cols=[[c,f(z,-16,-28)] for c,z in q['cols']]));save('desx',tidy(P))
g=rd('fit/mate-crew3.png');p=PP(g).at((1050,755),(700,810));p.paint([(560,768),(604,764),(604,824),(570,826)],'#dd7b3f');P=dict(armFw=p.trace(['#dd7b3f','#bd6130','#f0954f'],th=60));save('matex',tidy(P))
g=rd('depth/pod-empty.png');H,W=g.shape[:2];no=g.min(2)<206;no=cv2.morphologyEx(no.astype(np.uint8),cv2.MORPH_CLOSE,np.ones((5,5),np.uint8));n,l,s,_=cv2.connectedComponentsWithStats(no);no=cv2.erode((l==1+np.argmax(s[1:,4])).astype(np.uint8),np.ones((3,3),np.uint8))>0
inn=np.zeros((H,W),np.uint8);r=(892,156,1234,952)
from numpy import array
lab=cv2.cvtColor(g,cv2.COLOR_BGR2LAB).astype(int);lit=(lab[...,0]>205)&(np.arange(W)[None]>880)&(np.arange(W)[None]<1245)&(np.arange(H)[:,None]>150)&(np.arange(H)[:,None]<960);lit=cv2.morphologyEx(lit.astype(np.uint8),cv2.MORPH_CLOSE,np.ones((41,41),np.uint8));lit=cv2.morphologyEx(lit,cv2.MORPH_OPEN,np.ones((25,25),np.uint8))>0
hx_=812;xx=np.arange(W)[None]*np.ones((H,1));leaf=no&(xx<hx_);fr=no&(xx>=hx_)&~lit
def big(m,k):
    G=cv2.resize(g,None,fx=2,fy=2,interpolation=cv2.INTER_CUBIC);M=cv2.resize(m.astype(np.uint8),None,fx=2,fy=2,interpolation=cv2.INTER_LINEAR)>0;return [[c,[[[round(x/2,2),round(y/2,2)] for x,y in q] for q in Q]] for c,Q in bg.shapes(G,M,k,120,.8,2,ink=84)]
bg.bgsave('pod',{'frame':big(fr,16),'leaf':big(leaf,16)},open=bg.bpoly(lit.astype(np.uint8),2,.5))
