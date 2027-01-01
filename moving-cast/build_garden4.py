"""The garden of the hut (Episode 4): wide, close, under the apple tree, the hut door open, dusk, the door at dusk, the step at night. python3 build_garden4.py [garden dusk c tree hutdoor duskdoor night]"""
from r6lib import *
hexof=lambda a,L:[a.col(x,y) for x,y in L]
def far_hedge(a,sk,box,hedge,tree=None,extra=0):      # hills and hedge, each going on behind what is in front of it
    hd=a.cut(hedge,r=4);hd&=~sk
    if tree is not None:hd&=~tree
    fr=a.m(box)&~sk&~hd
    if tree is not None:fr&=~tree
    fr=big(fillh(fr)&~hd&(~tree if tree is not None else True),2500);b=a.copy();b.L={};over=hd if tree is None else hd|tree;m,g=under(a,fr,over,10);b.lay('far',m,g=g,mn=60)
    if tree is None:b.lay('hedge',hd)
    else:m,g=under(a,hd,tree,9);b.lay('hedge',m,g=g)
    a.L.update(b.L);return fr,hd
APL=lambda a,L:a.any(*[circ(x,y,r) for x,y,r in L])
def garden(dusk=False):
    a=Set('garden-dusk' if dusk else 'garden',tb=30 if dusk else 44);c=hexof(a,[(540,90),(560,250),(600,330)]) if dusk else hexof(a,[(900,60),(900,180),(600,340)]);sk=skyof(a,c+([] if dusk else hexof(a,[(900,120)])),26);sk=opn(sk,1);G=greens(a.g)
    lB=moved(a,colcut(a,[(516,192),(518,140),(540,76),(620,58),(700,58),(780,80),(838,100),(842,174),(812,215),(790,258),(735,256),(700,294),(672,296),(600,284),(545,258)],G|APL(a,[(660,173,27),(704,210,25)]),sky=sk),'leafB',ok=browns(a.g))
    lT=moved(a,colcut(a,[(1166,-4),(1166,60),(1255,106),(1330,160),(1390,210),(1490,210),(1490,240),(1520,240),(1572,210),(1604,160),(1664,126),(1676,90),(1676,-4)],G|APL(a,[(1500,59,28),(1544,109,28)]),sky=sk),'leafT',ok=browns(a.g)&~greens(a.g))
    yl=(a.g[...,2].astype(int)-a.g[...,0]>90)&(a.g[...,1].astype(int)>a.g[...,2]*.6)&(a.g[...,2]>130)&~G
    lL=moved(a,colcut(a,[(-4,-4),(176,-4),(176,66),(134,126),(100,128),(64,170),(30,174),(-4,146)],G,sky=sk),'leafL',ok=yl)
    FL=[(-4,640),(18,606),(30,598),(42,600),(54,640),(62,682),(66,690),(106,688),(142,714),(142,738),(158,746),(158,774),(-4,774)];FR=[(1426,882),(1428,826),(1480,814),(1480,770),(1530,766),(1540,750),(1580,750),(1592,773),(1604,740),(1614,690),(1628,662),(1646,662),(1662,720),(1676,760),(1676,882)]
    lawn=nearcol(a,a.col(600,760),20);gg=~lawn&~browns(a.g)&~nearcol(a,a.col(600,760),30);pk=lambda g:(g[...,2].astype(int)-g[...,1]>60)&(g[...,0].astype(int)-g[...,1]>12)&(g[...,2]>170)
    moved(a,colcut(a,FL,(greens(a.g)&~lawn)|(a.g.min(2)>185)|pk(a.g)|nearcol(a,a.col(83,711),30),near=7,hole=300),'flowL',grow=7);moved(a,colcut(a,FR,(greens(a.g)&~lawn)|(a.g.min(2)>185)|pk(a.g)|nearcol(a,a.col(1510,797),30),near=7,hole=300),'flowR',grow=7)
    moved(a,colcut(a,[(42,508),(44,478),(50,436),(90,410),(130,410),(182,436),(182,502),(162,513),(76,513)],G|pk(a.g),near=6,hole=400),'ger',grow=5)
    TP=[(736,180),(800,196),(860,200),(950,191),(1050,206),(1160,239),(1300,224),(1420,244),(1506,273),(1550,266),(1552,214),(1526,150),(1516,-4),(1676,-4),(1676,870),(1500,866),(1400,862),(1280,872),(1310,836),(1168,834),(1178,810),(1300,738),(1370,690),(1436,620),(1474,520),(1470,450),(1424,392),(1350,354),(1200,350),(1080,342),(1000,306),(900,286),(800,276),(724,236)];tree=colcut(a,TP,browns(a.g),hole=6000,sky=sk,keep=[(742,196),(806,206),(806,262),(760,240),(735,222)])|a.m([(1562,214),(1556,160),(1534,90),(1520,-4),(1676,-4),(1676,860),(1560,850),(1560,300)])
    fr,hd=far_hedge(a,sk,rect(461,350,1490,600),[(461,452),(1478,452),(1486,520),(1470,602),(461,602)],tree);a.lay('tree',tree)
    hut=a.m([(-4,-4),(526,-4),(526,292),(464.6,292),(464.6,640),(-4,640)])&~sk&~a.m([(160,-4),(526,-4),(526,130),(300,66),(224,40),(160,18)]);hut=big(hut,3000);a.lay('land',a.m(rect(-4,598.6,1676,942))|hut);a.save('e4gardend' if dusk else 'e4garden',sky=c)
def gardenc():
    a=Set('garden-C',tb=44);c=hexof(a,[(900,40),(900,120),(900,190)]);sk=opn(skyof(a,c,26),1);G=greens(a.g)
    moved(a,colcut(a,[(1386,-4),(1386,60),(1424,110),(1514,140),(1566,134),(1630,144),(1670,144),(1676,90),(1676,-4)],G|APL(a,[(1582,86,37)]),sky=sk),'leafT')
    pk=(a.g[...,2].astype(int)-a.g[...,1]>60)&(a.g[...,0].astype(int)-a.g[...,1]>12)&(a.g[...,2]>170);br=G&(a.g[...,2]>100)&(a.g[...,1]>130)
    moved(a,a.cut([(1456,489),(1458,446),(1500,436),(1500,400),(1540,398),(1546,380),(1590,380),(1602,396),(1604,350),(1620,308),(1642,308),(1664,360),(1668,430),(1676,436),(1676,489)],r=1)|(a.m([(1480,489),(1500,452),(1676,452),(1676,489)])&(br|a.black()[0]))|(pk&a.m(rect(1600,306,1676,452))),'flowR',ok=~sk&a.m(rect(1300,310,1676,484)))
    hut=big(a.m([(-4,-4),(320,-4),(320,100),(272.4,106),(272.4,560),(-4,560)])&~sk,3000)
    far_hedge(a,sk,rect(269,176,1676,480),[(269,294),(1676,294),(1676,475),(269,475)]);a.lay('land',a.m(rect(-4,472,1676,942))|hut);a.save('e4gardenc',sky=c)
def tree():
    a=Set('garden-tree',tb=44);c=hexof(a,[(900,40),(900,200),(900,390)]);sk=opn(skyof(a,c,26),1);G=greens(a.g)
    moved(a,colcut(a,[(-4,160),(60,126),(140,126),(200,150),(256,196),(252,284),(200,290),(184,340),(140,396),(18,396),(-4,350)],G|APL(a,[(81,256,37),(136,308,36)]),sky=sk),'leafB',ok=browns(a.g));moved(a,colcut(a,[(1404,150),(1430,40),(1540,-4),(1676,-4),(1676,146),(1622,146),(1622,240),(1562,252),(1474,214)],G|APL(a,[(1574,136,41)]),sky=sk),'leafT',ok=browns(a.g)&~greens(a.g))
    TP=[(160,250),(270,266),(400,248),(520,248),(700,272),(880,276),(1080,258),(1260,244),(1380,250),(1540,272),(1586,262),(1604,232),(1606,100),(1620,-4),(1676,-4),(1676,942),(1424,942),(1470,886),(1276,896),(1284,876),(1400,800),(1500,766),(1556,690),(1580,600),(1584,520),(1556,440),(1500,394),(1400,360),(1260,354),(1100,368),(860,380),(680,372),(520,346),(400,342),(300,352),(200,338),(160,316)]
    tr=colcut(a,TP,browns(a.g),hole=9000,sky=sk,keep=[(160,262),(236,276),(236,332),(176,318)])|a.m([(1618,232),(1616,100),(1630,-4),(1676,-4),(1676,860),(1650,860),(1640,330)])
    far_hedge(a,sk,rect(-4,392,1600,594),[(-4,484),(1586,484),(1592,560),(1588,595),(-4,595)],tr);a.lay('tree',tr);a.lay('land',a.m(rect(-4,591,1676,942)));a.save('e4gardent',sky=c)
ARCH=rr(649,91,1030,1100,74,76);AR2=rr(588.5,81.5,1070.5,1100,78,74)
def strip(a,x,sk,hedge,y0,y1,eave):      # the piece of sky, hills and hedge beside the hut
    hut=big(a.m([(-4,-4)]+eave+[(x+.8,y1+300),(-4,y1+300)])&~sk,3000);fr,hd=far_hedge(a,sk,rect(x-2,y0,1676,y1),hedge,None);return hut
def hutdoor():
    a=Set('garden-hutdoor',tb=44);c=hexof(a,[(1550,20),(1550,170),(1550,270)]);sk=skyof(a,c,26);arch=[p for p in ARCH if p[1]<700]+[];arch=[(649,812.5)]+[(x,y) for x,y in sorted(ARCH[30:],key=lambda p:p[0]) if y<700]+[(x,y) for x,y in sorted(ARCH[:11],key=lambda p:p[0]) if y<700]+[(1030,812.5)]
    hut=strip(a,1434,sk,[(1432,448),(1676,448),(1676,700),(1432,700)],280,700,[(1480,-4),(1508,50),(1508,70),(1470,80),(1435,84)]);a.lay('land',(a.m(rect(-4,697.5,1676,942))|hut)&~a.m(arch));a.lay('step',a.cut([(618,880),(618,838),(640,808),(1046,808),(1064,838),(1064,884),(620,884)],r=3));a.save('e4gardenh',sky=c,hole=px(arch))
def door4(night):
    a=Set('garden-night-step' if night else 'garden-dusk-door',tb=24 if night else 30)
    if night:
        mo=a.m([(1506+56*np.cos(t),152+55*np.sin(t)) for t in np.linspace(0,6.28,50)]);b=a.g.copy();c=[a.col(1380,200),a.col(1380,330)];st=(a.g.min(2)>90)&a.m(rect(1332,10,1676,345))&~mo;n,l,s,cc=cv2.connectedComponentsWithStats(opn(st,1).astype(np.uint8));K=dict(stars=[[round(cc[i][0]/2,1),round(cc[i][1]/2,1),2.2] for i in range(1,n) if 8<s[i,4]<600]);a.g[dil(mo,4)|dil(st,4)]=hx(c[0]);sk=skyof(a,c,14)&a.m(rect(1326,-4,1676,385))
    else:c=hexof(a,[(1550,90),(1550,240),(1550,310)]);sk=skyof(a,c,24);K={}
    arch=[(588.5,817.5)]+[(x,y) for x,y in sorted(AR2[30:],key=lambda p:p[0]) if y<700]+[(x,y) for x,y in sorted(AR2[:11],key=lambda p:p[0]) if y<700]+[(1070.5,817.5)]
    hut=strip(a,1327.5,sk,[(1326,484),(1676,484),(1676,748.6),(1326,748.6)],334,748,[(1410,-4),(1420,30),(1418,56),(1382,62),(1368,76),(1340,90),(1328.5,96)]);st=a.cut([(290,922),(292,850),(330,812),(1324,812),(1366,846),(1368,922)],r=3);a.lay('step',st);lf=a.view(arch,out=3);lf.lay('leaf',lf.full);a.L.update(lf.L);a.lay('land',(a.m(rect(-4,746,1676,942))|hut)&~a.m(arch));a.save('e4nightstep' if night else 'e4duskdoor',sky=c,hole=px(arch),**K)
if __name__=='__main__':
    T=dict(garden=garden,dusk=lambda:garden(True),c=gardenc,tree=tree,hutdoor=hutdoor,duskdoor=lambda:door4(False),night=lambda:door4(True))
    for w in sys.argv[1:] or T:T[w]()
