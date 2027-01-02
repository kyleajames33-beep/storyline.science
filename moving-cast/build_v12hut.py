"""The hut of Episode 4, evening in May: wide (hut-copper.png) and toward the garden door (hut-door.png). python3 build_v12hut.py [wide door]"""
from lay12 import *
def opening(a,tag,P,land,hedge,sway=()):      # what is seen through an opening P: sky (goes on all round, so it can drift), what is far, what grows near
    B=a.m(P);G=dil(B,76);b=Pic.__new__(Pic);b.__dict__.update(a.__dict__);b.g=a.g.copy();b.L={}
    far=a._m(land)&B;b.fill(G&(far|~ero(B,8)),ero(B,14)&~dil(far,4),r=5);b.lay('sky'+tag,G)
    c=Pic.__new__(Pic);c.__dict__.update(a.__dict__);c.g=a.g.copy();c.L={};hd=a.m(hedge)&B;c.fill(G&~ero(B,5),ero(B,9),r=2);ext=lambda m:dil(m,14)&(G&~B)|m
    c.lay('far'+tag,ext(far)&~ero(hd,8));c.lay('hedge'+tag,ext(hd));a.L.update(b.L);a.L.update(c.L);return B
def hang(a,name,P,keep=None):
    m=a.cut(P,r=2);a.lay(name,m);a.fill(dil(m,5),~dil(m,5)&a.m(rect(1380,120,1672,420))|a.m(rect(1380,0,1672,120))&~dil(m,5),r=3);return m
def front(a,name,P,band,ok):      # something close to us: a layer of its own; behind its edge the room goes on a little
    m=a.cut(P,r=3);a.lay(name,m);e=m&dil(~m,band);a.fill(m,~dil(m,4)&a.m(ok),r=7);return m
def wide():
    a=Pic('hut-copper',up=.8);
    D=[(106,143),(243,189),(243,648),(106,672)];W=[(1106,248),(1243,248),(1243,430),(1106,430)];W0=[(1040,262),(1100,270),(1100,432),(1040,440)]
    B=opening(a,'D',D,[(95,372),(150,364),(182,352),(184,306),(216,306),(218,352),(255,344),(255,690),(95,690)],[(95,402),(120,388),(180,384),(255,384),(255,690),(95,690)])
    w1=a.m(W)
    V=opening(a,'W',W,big(opn(a.g.max(2)<118,2)&a.m(rect(1090,300,1260,440)),400),[(1025,390),(1340,390),(1340,450),(1025,450)])
    hang(a,'onions',[(1560,-4),(1604,-4),(1608,70),(1626,120),(1636,200),(1632,300),(1600,330),(1584,322),(1545,262),(1544,170),(1570,110)]);hang(a,'herbs',[(1486,40),(1514,40),(1520,110),(1544,200),(1548,262),(1508,326),(1488,322),(1458,232),(1464,170),(1488,110)])
    f=rect(0,600,1672,941);front(a,'table',[(1322,536),(1345,538),(1422,524),(1428,536),(1446,478),(1466,458),(1496,478),(1500,530),(1526,520),(1530,452),(1580,452),(1590,414),(1660,414),(1676,430),(1676,945),(1560,945),(1560,800),(1424,760),(1424,848),(1356,838),(1352,610),(1322,580)],10,rect(900,420,1672,941))
    front(a,'barrel',[(-4,666),(60,664),(140,682),(158,712),(182,790),(206,890),(208,945),(-4,945)],10,rect(150,660,700,941))
    a.lay('room',ALL(a)&~B&~w1);a.save('v12hut',door=px(D),win=[px(W)])
def copper(a):      # the copper door hangs on the wall on the right: taken from the wide drawing and laid into this wall (ChatGPT missed it, 2 Jan)
    b=Pic('hut-copper',up=.8);c=Pic('hut',up=.8);m=b.m(rr(523.5,167,800.5,677,124,124));q=lambda P:np.float32([[x*Z,y*Z] for x,y in P])
    def X(d):return 900+.8396*d/(1-.00041*d)
    l,r=X(200),X(472);top=lambda x:212-.422*(x-900);bot=lambda x:683+.262*(x-1010)
    H=cv2.getPerspectiveTransform(q([(525,160),(797,160),(797,668),(525,668)]),q([(l,top(l)),(r,top(r)),(r,bot(r)),(l,bot(l))]));g=cv2.warpPerspective(b.g,H,(a.W,a.H),flags=cv2.INTER_AREA);w=cv2.warpPerspective(cv2.GaussianBlur(m.astype(np.float32),(0,0),1),H,(a.W,a.H))[...,None];a.g=(a.g*(1-w)+g*w).astype(np.uint8);return [round(v*S19) for v in(l,r)]
def door():
    a=Pic('hut-door',up=.8);print('copper door from, to',copper(a));D=[(543,207),(789,236),(789,652),(543,654)]
    B=opening(a,'D',D,[(538,380),(600,378),(680,396),(720,396),(722,342),(764,342),(766,392),(805,382),(805,660),(538,660)],[(538,430),(620,420),(700,424),(805,422),(805,660),(538,660)])
    front(a,'bed',[(-4,606),(106,620),(106,576),(120,562),(218,566),(232,580),(238,945),(-4,945)],10,rect(238,690,500,941));a.lay('room',ALL(a)&~B);a.save('v12hutdoor',door=px(D))
T=dict(wide=wide,door=door)
for w in sys.argv[1:] or T:T[w]()
# NOTE 2 Jan 2027: the sky of `door` was painted wider afterwards (art12/v12hutdoor/skyD.webp): mirrored to both sides instead of smeared. Running this file again undoes that
