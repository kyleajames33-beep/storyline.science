"""Doctor Jenner's garden hut, 1796 (Episode 4): hut-door.png = the room with the copper door shut, hut.png = the same with the rack of tools, hut-open.png = the copper door open. python3 build_hut.py"""
import os;os.environ['SD']='/home/claude/w/masters/ep4/sets/'
from bg3 import *
from build_shed3 import rr,px
S19=1920/1672
PN=[[(34.5,181.5),(117,193),(117,303.4),(34.5,297.6)],[(133.4,195),(212.6,206),(212.6,310.6),(133.4,304.6)],[(34.5,315.4),(117,321),(117,474),(34.5,474)],[(133.4,322),(212.6,328),(212.6,474),(133.4,474)]]
DH=rect(1233,227.4,1472.4,730)
HOLE=rr(723.4,217.2,944.4,722.8,72,82,80)
def ridge(s,x0,x1,y0,lim=196):      # the top of the hills, column by column: everything above it is open sky
    v=cv2.GaussianBlur(s.g.max(2),(0,0),1.2);m=np.zeros((s.H,s.W),bool)
    for x in range(int(x0*Z),int(x1*Z)):
        c=v[int(y0*Z):,x]<lim;k=np.argmax(c);m[int(y0*Z)+k:,x]=True
    return m
if __name__=='__main__':
    a=Set('hut-door',tb=44);h=Set('hut',tb=44)
    # --- the geranium on the sill, pot and all: only what is above the pot's rim will move
    G=[(12,428),(18,414),(40,408),(36,396),(44,378),(62,374),(72,364),(88,362),(106,372),(108,384),(124,382),(142,390),(152,408),(146,420),(160,428),(164,452),(158,464),(142,462),(138,474),(134,478),(126,516),(58,516),(48,478),(42,462),(20,462)]
    gm=a.cut(G,r=2,keep=[(46,455),(138,455),(137,470),(130,472),(124,514),(62,514),(52,472),(47,470)]);a.lay('ger',gm,mn=40)
    b=a.copy();b.L=a.L;wide=cv2.dilate(gm.astype(np.uint8),el(6))>0;MM=lambda p:b.m(p)&wide
    b.down(MM(rect(117,372,133.4,476)),368);b.down(MM(rect(8,400,34.5,480)),396);b.across(MM(rect(2,474,215,520)),200)
    for p in PN[2:]:
        m=b.m(p)&(cv2.dilate(gm.astype(np.uint8),el(9))>0);src=b.m(p)&~m
        for y in np.where(m.any(1))[0]:      # row by row: the same green as beside the flowers
            q=b.g[y][src[y]];b.g[y][m[y]]=np.median(q,0) if len(q)>20 else hx(b.col(200,440))
    # --- what is seen through window and door
    shr=lambda P,k:[(x+(k if x<sum(q[0] for q in P)/4 else -k),y+(k if y<sum(q[1] for q in P)/4 else -k)) for x,y in P]
    v=b.view(b.any(*[shr(p,3.2) for p in PN]),out=10);r1=ridge(v,26,222,352);v.lay('viewW',v.full&r1&v.m(rect(20,345,222,490)),mn=40,merge=9)
    bl=lambda s:(s.g[...,0].astype(int)-s.g[...,2]>20)
    c1=v.full&v.m([(26,170),(222,190),(222,256),(140,256),(100,282),(60,292),(26,276)])&~bl(v);c1=cv2.morphologyEx(c1.astype(np.uint8),cv2.MORPH_OPEN,el(2))>0;v.lay('leafW',cv2.morphologyEx(c1.astype(np.uint8),cv2.MORPH_CLOSE,el(2))>0,mn=40)
    d=a.view(shr(DH,3.6),out=10);r2=ridge(d,1226,1480,366);d.lay('viewD',d.full&r2,mn=40,merge=9)
    c2=d.full&d.m([(1326,218),(1482,218),(1482,362),(1430,356),(1386,346),(1350,330),(1316,296)])&~bl(d);c2=cv2.morphologyEx(c2.astype(np.uint8),cv2.MORPH_OPEN,el(2))>0;d.lay('leafD',cv2.morphologyEx(c2.astype(np.uint8),cv2.MORPH_CLOSE,el(2))>0,mn=40)
    sk=v.sky(v.full&v.m(rect(20,170,222,345)),near=60,hor=345);sw=v.grad(200,340);d.sky(d.full&d.m(rect(1226,220,1480,372)),near=60,hor=372);sd=d.grad(232,368)
    # --- the copper door: leaf and hinges
    HG=[rect(717,381.6,734.6,434.4),rect(717,587.4,734.6,639.6)]
    hc=a.any(*[a.cut(q,r=2) for q in HG]);a.lay('hingeC',a.any(*[rect(x0+1,y0+1,x1-1,y1-1) for (x0,y0),_,(x1,y1),_ in HG]))
    lf=a.view(HOLE,out=3);lf.lay('leafC',lf.full)
    # --- table in front, and the room behind everything
    tb=a.cut([(-2,566),(110,562),(232,574),(232,604),(210,608),(210,822),(148,816),(148,764),(120,770),(120,812),(70,808),(70,780),(-2,790),(-2,752),(70,742),(70,656),(-2,662)],holes=[(40,700),(135,690)],r=3);a.lay('table',tb)
    c=b.copy();c.down(rect(-2,560,236,660),545) if False else None
    c.paint(rect(945.6,451,954,483),a.col(968,415,1));c.down(rect(716,380,736,436),370);c.down(rect(716,586,736,641),560);
    c.lay('room',np.ones((a.H,a.W),bool)&~a.any(*PN)&~a.m(DH)&~a.m(HOLE))
    # --- the rack of tools (hut without the copper door)
    R=dict(rake1=[(658,284),(684,284),(684,540),(728,572),(728,632),(614,632),(614,572),(658,540)],spade1=[(768,284),(794,284),(794,508),(824,544),(824,600),(782,642),(738,600),(738,544),(768,508)],rake2=[(876,284),(904,284),(904,540),(946,572),(946,632),(834,632),(834,572),(876,540)],spade2=[(984,284),(1012,284),(1012,508),(1040,544),(1040,634),(956,634),(956,544),(984,508)])
    for k,P in R.items():h.lay(k,h.cut(P,r=2))
    h.down(rect(612,311,1044,640),740) ;h.across(rect(655,279,1014,305),740) if False else None
    [h.across(rect(x-15,262,x+15,311),x+22) for x in(671,780.5,889.5,998)]
    h.ink([(626,309.6),(1040,309.6)],4)
    h.lay('rackroom',h.m(rect(596,150,1062,752)))
    # --- the copper door open: the shed behind it, or only a rake
    q=Set('hut-open',tb=44);k=Set('hut-rake',tb=44)
    op=q.any([(533.5,262),(536,232),(551,194),(571,176.5),(600,173.5),(622,181),(652,193),(672,209),(684,235),(691.4,270),(692.6,300),(692.6,640),(690.6,670),(681,706),(661,734),(640,748),(600,765),(571,766),(551,751),(537,715),(533.5,680)],rect(679,382.6,686,436),rect(682,395,718,421),rect(716.6,382,734,434.6),rect(679,588.6,686,643),rect(682,601.6,718,629),rect(716.6,588,734,640.6));q.lay('leafO',op,trim=True)
    for z,n in((q,'shed'),(k,'rakeback')):
        z.down(rect(716,378,737,438),372);z.down(rect(716,584,737,643),580);w=z.view(HOLE,out=4);w.lay(n,w.full);a.L.update(w.L)
    for o in(h,b,c,v,d,lf,q):a.L.update(o.L)
    a.save('hut',hole=px(HOLE),panes=[px(p) for p in PN],door=px(DH),skyW=sw,skyD=sd)
