# Whitehead's whole far sleeve (armF) with the hand and handkerchief of his 'low' drawing on the end, so the arm can straighten and reach a pocket
from armhands import *
import math,sys
D=json.load(open('art/white.json'));P=D['parts'];B=(650,380,1300,1400);Q0=(1010,757);T0=(921,1046);a=math.radians(158);ca,sa=math.cos(a),math.sin(a)
xf=lambda p:(T0[0]+(p[0]-Q0[0])*ca-(p[1]-Q0[1])*sa,T0[1]+(p[0]-Q0[0])*sa+(p[1]-Q0[1])*ca)
HAND=[(905,520),(1100,520),(1100,700),(1036,752),(1022,770),(998,762),(978,774),(960,758),(951,741),(938,726),(936,704),(905,690)]
g,o=raster(P['armF'],box=B,clip=[(700,560),(1000,560),(1000,1030),(973,1041),(950,1047),(925,1053),(892,1060),(868,1060),(700,1000)])
h,_=raster(P['armFd'],box=B,xf=xf,clip=[xf(p) for p in HAND])
b=h.copy();z=g.min(2)<250;b[z]=g[z];cv2.imwrite('/tmp/main/dM/hank.png',b)
cols=[];[cols.append(c) for k in('armF','armFd') for c,_ in P[k]['cols'] if c not in cols];print(cols)
P['armFw']=tr(b,o,pal=cols,names={},w=3,ink=34,holes=1e9);json.dump(D,open('art/white.json','w'));print(len(P['armFw']['cols']))
