# Des's near arm with a fist and the thumb out, for "we've got a thing for that": his own fist (armH) moved to the near shoulder, thumb drawn on
import json,numpy as np
from trace import spline,INK
D=json.load(open('art/des.json'));P=D['parts'];dx,dy=392-664,664-700
mv=lambda Q:[[[round(x+dx,1),round(y+dy,1)] for x,y in q] for q in Q]
A=P['armH'];C=[[c,mv(q)] for c,q in A['cols']]
T=[(847,798),(840,776),(838,752),(834,712),(836,672),(846,646),(866,640),(884,650),(890,676),(890,712),(900,740),(912,760)]
o=spline(T,False);c=np.mean(o,0);r=lambda q:[[round(float(x+dx),1),round(float(y+dy),1)] for x,y in q]
n=np.gradient(o,axis=0);n=np.stack([n[:,1],-n[:,0]],1)/np.hypot(n[:,0],n[:,1])[:,None]     # outward
outer=o+n*5.5;inner=o-n*5.5
SK=C[0][0]
C+=[[INK,[r(np.vstack([outer,[(916,778),(880,800)]]))]],[SK,[r(np.vstack([inner,[(908,772),(912,790),(870,806),(846,800)]]))]],['#d9805a',[r(spline([(876,668),(884,690),(886,720),(896,748),(884,742),(876,712)]))]],[INK,[r(np.vstack([spline([(850,676),(856,668),(866,668)],False)+[0,0],spline([(866,672),(857,672),(852,679)],False)]))]]]
P['armT']=dict(sil=mv(A['sil']),cols=C)
json.dump(D,open('art/des_thumb.json','w'));print(len(C),SK)
