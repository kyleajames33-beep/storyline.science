"""A place drawn with thinner outlines, for shots that go close to it (the camera makes the lines of a set thicker than those of the people in it). python3 thin.py deskitn deskitnT .85   (how much comes off each side of every line, in the set's own units)
In a scene: W.A=new (require('./set3').Art3)('deskitnT')"""
import json,sys
from shapely.geometry import Polygon,MultiPolygon
from shapely.ops import unary_union
CLIP={q.split(':')[0]:float(q.split(':')[1]) for q in sys.argv[4:]}      # table:645 = nothing of this layer above y 645 (stubs of lines that ran into it)
from shapely.geometry import box as BX
a,b,d=sys.argv[1],sys.argv[2],float(sys.argv[3]);D=json.load(open(f'art/{a}.json'))
def geo(Q):
    g=Polygon()
    for q in Q:
        if len(q)<3:continue
        p=Polygon(q);p=p if p.is_valid else p.buffer(0)
        g=g.symmetric_difference(p)
    return g
def out(g):
    o=[]
    for p in(g.geoms if hasattr(g,'geoms') else [g]):
        if p.is_empty or p.geom_type!='Polygon' or p.area<1.2:continue
        for r in [p.exterior,*p.interiors]:
            c=[[round(x,1),round(y,1)] for x,y in list(r.simplify(.12).coords)[:-1]]
            if len(c)>2:o.append(c)
    return o
dark=lambda c:max(int(c[i:i+2],16) for i in(1,3,5))<46
n=0
for k,L in D['layers'].items():
    R=[];lim=unary_union([geo(Q) for c,Q in L]).buffer(-d)
    for c,Q in L:
        ink=dark(c) and c in('#1a1512','#17110e');g=geo(Q).buffer(-d if ink else d*1.5,join_style=1,quad_segs=3);g=g if ink else g.intersection(lim)
        if k in CLIP:g=g.intersection(BX(-500,CLIP[k],3000,3000))
        q=out(g)
        if q:R.append([c,q]);n+=sum(map(len,q))
    D['layers'][k]=R
json.dump(D,open(f'art/{b}.json','w'),separators=(',',':'));print(b,n,'points')
