# Des's shorts, far leg (30 Dec): its inner edge and the inner end of its hem had no outline, and the shading on it ended in a ragged block. run after build_des3.py / 3b / 3c. works on the finished pieces, so it can be run again.
import json,os,sys
from shapely.geometry import Polygon,LineString
from shapely.ops import unary_union
from shapely.validation import make_valid
INK=9.5;BR,BRS='#c1a06a','#93754b'
def shape(rings):
    r=None                                                      # rings overlap = hole (even-odd, as they are filled)
    for q in rings:
        if len(q)<3:continue
        p=make_valid(Polygon(q));r=p if r is None else r.symmetric_difference(p)
    return r
def rings(g,least=12):
    o=[]
    for p in(g.geoms if hasattr(g,'geoms')else[g]):
        if p.geom_type!='Polygon' or p.area<least:continue
        for q in[p.exterior,*p.interiors]:
            if Polygon(q).area>=least:o.append([[round(x,1),round(y,1)] for x,y in list(q.coords)[:-1]])
    return o
def chaikin(P,n=3):
    for _ in range(n):P=[P[0]]+[q for a,b in zip(P,P[1:]) for q in((a[0]*.75+b[0]*.25,a[1]*.75+b[1]*.25),(a[0]*.25+b[0]*.75,a[1]*.25+b[1]*.75))]+[P[-1]]
    return P
def leg(part):
    sil=shape(part['sil']);col=[(c,shape(R)) for c,R in part['cols']];cloth=unary_union([g for c,g in col if c in CL]);return sil,cloth,col
def fix(f):
    D=json.load(open(f));P=D['parts'];F=P['wShortsF'];global CL;CL=[c for c,_ in F['cols']];sil=shape(F['sil']);cols=[(c,shape(R)) for c,R in F['cols']]
    if F.get('lined'):print(f,'already done');return
    whole=unary_union([sil]+[g for _,g in cols]).buffer(3).buffer(-3)
    if hasattr(whole,'geoms'):whole=max(whole.geoms,key=lambda g:g.area)
    whole=Polygon(whole.exterior)
    # the inner edge and the hem, drawn as one smooth line from the crotch down and across to where the old hem line starts
    inner=chaikin([(518,1036),(520,1120),(521,1190),(520,1250),(519,1290),(519,1313),(524,1318),(546,1321.5),(580,1323.5),(606,1324)],3)
    edge=unary_union([LineString(inner).buffer(INK/2,cap_style=1),LineString([(520,1268),(545,1274),(574,1277)]).buffer(2.4)])
    body=unary_union([whole,Polygon(chaikin([(520,1036),(521,1190),(519,1314),(560,1322),(606,1324),(640,1322),(660,1200),(640,1036)],2))])
    TICK=Polygon([(562,1240),(580,1240),(580,1268),(562,1268)])
    ink=unary_union([sil.difference(TICK).difference(unary_union([g for _,g in cols])),edge])
    # shading: a narrow band along the inside of the leg that runs out to a point at the top
    sh=Polygon(chaikin([(518,1150),(528,1196),(545,1250),(553,1326),(500,1340),(500,1150)],3)).intersection(body)
    out=body.union(edge);light=body.difference(sh).difference(ink)
    old=dict(cols);names=[c for c,_ in cols];b,s=names[0],names[1] if len(names)>1 else BRS
    F['sil']=rings(out);F['cols']=[[b,rings(light)],[s,rings(sh.difference(ink))]];F['lined']=1
    # near leg: a thin strip of shading lay outside its outline
    Q=P['wShorts'];R=Polygon([(541,1187),(572,1187),(572,1300),(536,1300)]);s2=shape(Q['sil']);c2=[(c,shape(r)) for c,r in Q['cols']];cut=unary_union([g.intersection(R) for c,g in c2 if c==s]).buffer(.4);Q['sil']=rings(s2.difference(cut));Q['cols']=[[c,rings(g.difference(cut) if c==s else g)] for c,g in c2]
    json.dump(D,open(f+'.tmp','w'));os.replace(f+'.tmp',f);print(f,names,'ok')
if __name__=="__main__":
  for f in sys.argv[1:] or['art/des.json','art/des5.json','art/des_thumb.json','art/desl.json']:fix(f)
