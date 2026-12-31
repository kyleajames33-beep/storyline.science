"""Like thin.py, but gentler with fine drawings (Episode 3, scenes 4 and 8): only broad areas grow into the freed space, fine coloured lines (planks) keep their width, crumbs beside the outlines go. python3 m4thin.py street3 street3T .45"""
import json,sys
from shapely.geometry import Polygon,MultiPolygon
from shapely.ops import unary_union
a,b,d=sys.argv[1],sys.argv[2],float(sys.argv[3]);D=json.load(open(f'art/{a}.json'));SK=set(sys.argv[4].split(',')) if len(sys.argv)>4 else set()
def geo(Q):
    g=Polygon()
    for q in Q:
        if len(q)<3:continue
        p=Polygon(q);p=p if p.is_valid else p.buffer(0);g=g.symmetric_difference(p)
    return g
P=lambda g:[p for p in(g.geoms if hasattr(g,'geoms') else [g]) if p.geom_type=='Polygon' and not p.is_empty]
def out(g):
    o=[]
    for p in P(g):
        if p.area<2:continue
        for r in [p.exterior,*p.interiors]:
            c=[[round(x,1),round(y,1)] for x,y in list(r.simplify(.12).coords)[:-1]]
            if len(c)>2:o.append(c)
    return o
n=0
for k,L in D['layers'].items():
    if k in SK:continue
    R=[];G=[(c,geo(Q)) for c,Q in L];lim=unary_union([g for c,g in G]).buffer(-d)
    for c,g in G:
        if c in('#1a1512','#17110e'):g=g.buffer(-d-.35,join_style=1,quad_segs=4).buffer(.35,join_style=1,quad_segs=4)
        else:
            keep=[p for p in P(g) if p.area>16 or not p.buffer(-.75).is_empty];g=unary_union(keep) if keep else Polygon();f=g.buffer(-2.4).buffer(2.4+d+.5,join_style=1,quad_segs=3);g=unary_union([g,f]).intersection(lim)
        q=out(g)
        if q:R.append([c,q]);n+=sum(map(len,q))
    D['layers'][k]=R
json.dump(D,open(f'art/{b}.json','w'),separators=(',',':'));print(b,n,'points')
