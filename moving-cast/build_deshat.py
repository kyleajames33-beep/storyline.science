# Des's hat off his head (30 Dec), and the hand that holds it: `hatW` = the whole hat (crown and rim as drawn, the underside of the brim closed where his head used to be, with the opening for the head),
# `wBrimN` = his near arm from depth/coat.png (wSandN) without the sandwich: the fingers lie over a flat thing, the thumb is behind it. only in desl. run after build_des3d.py
import json,os,math
from shapely.geometry import Polygon,Point
from shapely import affinity as AF
from shapely.ops import unary_union
from build_des3d import shape,rings,chaikin
f='art/desl.json';D=json.load(open(f));P=D['parts'];H=P['hat'];LI,BRS,BA='#c1a06a','#93754b','#51433c'
sil=shape(H['sil']);C={}
for c,R in H['cols']:C[c]=shape(R)
light,under,band=C[LI],C[BRS],C[BA]
big=lambda g,a:unary_union([q for q in(g.geoms if hasattr(g,'geoms')else[g]) if q.area>a])
light=big(light.difference(under.buffer(.5)).difference(Polygon([(560,190),(560,240),(500,300),(420,420),(200,420),(200,360),(270,330),(330,300),(420,268)]).intersection(sil).difference(light.buffer(-.1))),150)      # the light colour also lay under the shaded brim
ring=[(253,343),(258,318),(284,290),(329,268),(420,240),(507,218),(600,204),(684,190),(750,176),(803,166),(850,176),(873,205),(870,232),(847,261),(790,300),(721,342),(640,373),(560,392),(470,404),(384,407),(330,405),(290,390),(264,368),(253,343)]
def closed(P,n=3):
    P=P[:-1]
    for _ in range(n):P=[q for i in range(len(P)) for a,b in[(P[i],P[(i+1)%len(P)])] for q in((a[0]*.75+b[0]*.25,a[1]*.75+b[1]*.25),(a[0]*.25+b[0]*.75,a[1]*.25+b[1]*.75))]
    return Polygon(P)
brim=closed(ring);top=Polygon([(200,0),(900,0),(900,160),(803,178),(684,204),(507,232),(400,258),(329,284),(200,360)])
dent=unary_union([g for g in(under.geoms if hasattr(under,'geoms')else[under]) if g.centroid.y<170])
U=brim.buffer(-9.5).difference(light.buffer(5)).difference(band.buffer(5))
U=max(U.geoms,key=lambda g:g.area) if hasattr(U,'geoms') else U
hole=AF.rotate(AF.scale(Point(556,300).buffer(1,64),132,43),-10,origin=(556,300));hi=hole.buffer(-7);lin=hi.difference(AF.translate(hi,5,13))
S=unary_union([sil.intersection(top),light.buffer(9),band.buffer(8),brim.buffer(.5)]).buffer(5).buffer(-5);S=Polygon(max(S.geoms,key=lambda g:g.area).exterior) if hasattr(S,'geoms') else Polygon(S.exterior)
P['hatW']=dict(sil=rings(S),cols=[[BRS,rings(U.difference(hole))+rings(dent)],[LI,rings(light)],[BA,rings(band)+rings(hi)],['#3b302b',rings(lin)]])
# the arm
A=P['wSandN'];FOOD={'#f1dcae','#dcc08a','#b27a47','#7fa04a','#c8696b'};sa=shape(A['sil']);HAND=Polygon([(200,500),(520,500),(420,900),(372,1000),(372,1090),(400,1112),(412,1140),(404,1152),(384,1152),(372,1160),(369,1180),(374,1204),(388,1232),(394,1250),(390,1262),(379,1264),(377,1278),(370,1286),(356,1284),(338,1275),(318,1262),(302,1246),(292,1224),(288,1200),(285,1190),(276,1186),(200,1180)])
food=unary_union([shape(R) for c,R in A['cols'] if c in FOOD]).intersection(Polygon([(200,1120),(600,1120),(600,1400),(200,1400)]));keep=HAND.difference(food.buffer(.6))
cols=[[c,shape(R).intersection(HAND)] for c,R in A['cols'] if c not in FOOD];skin=unary_union([g for _,g in cols]).intersection(Polygon([(200,1095),(600,1095),(600,1400),(200,1400)]))
skin=big(skin,90).buffer(4).buffer(-4);cols=[[c,big(g,14)] for c,g in cols]
s2=unary_union([sa.intersection(keep),skin.buffer(7.5)]).buffer(1.5).buffer(-1.5);s2=max(s2.geoms,key=lambda g:g.area) if hasattr(s2,'geoms') else s2
P['wBrimN']=dict(sil=rings(s2),cols=[[c,rings(g)] for c,g in cols])
json.dump(D,open(f+'.tmp','w'));os.replace(f+'.tmp',f);print('ok')
