"""The field with Blossom (evening, close, morning), the lane, the stable of 1757 (Episode 4). python3 build_field4.py [field morning c lane stable]"""
from r6lib import *
hexof=lambda a,L:[a.col(x,y) for x,y in L]
FLW=lambda a,lawn,ye:(greens(a.g)&~nearcol(a,lawn,26))|(a.g.min(2)>190)|nearcol(a,ye,34)
def hills(a,sk,x0,x1,y0,yb,over,n=10):      # everything between sky and hedge, going on a little behind the hedge
    fr=a.m(rect(x0,y0,x1,yb))&~sk&~over;fr=big(fillh(fr)&~over,2500);b=a.copy();b.L={};m,g=under(a,fr,over,n);b.lay('far',m,g=g,mn=60);a.L.update(b.L)
def field(mor=False):
    a=Set('field-morning' if mor else 'field',tb=44);c=hexof(a,[(900,60),(900,200),(900,290),(150,288),(900,272)] if mor else [(900,60),(900,180),(900,260),(1276,256)]);K={}
    if not mor:K['sun']=[round(1276*S19,1),round(257*S19,1),round(49.6*S19,1)]
    SK=lambda:(lambda q:cls(q,3)&~dil(a.black()[0],1)|q)(opn(skyof(a,c,22)&a.m(rect(-4,-4,1676,372)),1));sk=SK()
    if mor:
        st=colcut(a,[(912,690),(924,640),(950,624),(990,622),(1004,650),(1060,636),(1084,640),(1084,672),(1010,690),(1006,702),(1084,714),(1084,744),(1060,752),(1062,776),(1020,780),(970,776),(912,774)],browns(a.g),near=7,hole=300);a.lay('stoolL',st);nearfill(a,a.m([(908,764),(1080,764),(1080,780),(908,780)])|dil(st,5),ok=a.m(rect(800,560,1300,860)))
    lw=a.col(800,800);ye=a.col(56,843)
    moved(a,colcut(a,[(-4,-4),(560,-4),(560,150),(520,160),(450,170),(372,150),(372,220),(300,242),(222,222),(222,170),(200,120),(60,150),(40,165),(-4,166)],greens(a.g),near=8,hole=250,sky=sk),'leafL',ok=browns(a.g)|sk,grow=5);sk=SK();tp=[(-4,140),(-4,-4),(230,-4),(420,-4),(430,120),(330,130),(260,170),(180,220),(130,290),(104,360),(98,440),(108,510),(150,540),(226,566),(226,576),(140,584),(-4,584)]
    tr=colcut(a,tp,browns(a.g),near=8,hole=500,sky=sk)
    moved(a,colcut(a,[(-2,930),(-2,860),(20,826),(50,816),(90,830),(116,838),(134,850),(134,876),(156,886),(156,896),(106,930)],FLW(a,lw,ye),near=6,hole=300),'flowL');moved(a,colcut(a,[(1506,896),(1506,880),(1530,870),(1536,848),(1560,836),(1584,844),(1590,822),(1616,814),(1648,828),(1650,860),(1672,870),(1672,880),(1610,930),(1564,930)],FLW(a,lw,ye),near=6,hole=300),'flowR')
    gt=colcut(a,[(1072,379),(1110,379),(1110,400),(1290,400),(1290,379),(1328,379),(1328,552),(1072,552)],browns(a.g),near=7,hole=60);a.lay('gate',gt)
    b=a.copy();b.g=a.lift(dil(gt,4),ok=a.m(rect(1000,404,1074,543))|a.m(rect(1326,404,1420,543))|a.m(rect(1106,340,1292,402)));b.paint(rect(1104,401,1296,543.4),a.col(1240,392))
    hd=topline(b,92,1092,388,420,545.4)|topline(b,1308,1674,388,420,545.4);b.ink([(1092,545),(1308,545)],3);b.L={};b.lay('hedge',hd&~(tr&False));over=hd|a.m(rect(1092,543,1308,560))
    fr=b.m(rect(-4,200,1676,545.4))&~sk&~hd&~(tr&~b.m(rect(90,280,400,420)));fr=big(fillh(fr)&~hd,4000);m,g=under(b,fr,over,10);b.lay('far',m&~b.m([(-4,-4),(98,-4),(98,560),(-4,560)]),g=g,mn=60);a.L.update(b.L)
    a.lay('tree',tr);a.lay('land',a.m(rect(-4,543.6,1676,942)));a.save('e4fieldm' if mor else 'e4field',sky=c,**K)
def fieldc():
    a=Set('field-C',tb=44);c=hexof(a,[(900,30),(900,90),(900,140),(1289,132)]);sk=opn(skyof(a,c,22)&a.m(rect(-4,-4,1676,240)),1)
    moved(a,colcut(a,[(-4,-4),(266,-4),(266,40),(256,90),(160,90),(100,110),(70,140),(-4,144)],greens(a.g),near=8,hole=250,sky=sk),'leafL',ok=sk)
    hd=topline(a,-1,1674,246,300,518);a.lay('hedge',hd);hills(a,sk,-4,1676,90,518,hd);a.lay('land',a.m(rect(-4,516.4,1676,942)));a.save('e4fieldc',sky=c,sun=[round(1289*S19,1),round(132.5*S19,1),round(52*S19,1)])
def lane():
    a=Set('lane',tb=44);c=hexof(a,[(900,60),(900,200),(900,280)]);sk=opn(skyof(a,c,24)&a.m(rect(-4,-4,1676,360)),1);cl_=a.any(rect(140,30,574,140),rect(1214,66,1496,142));sk|=cl_
    w=browns(a.g)&~nearc(a,1100,800,40)|((a.g.max(2)<120)&(a.g.max(2).astype(int)-a.g.min(2)<22));GP=[(-4,470),(50,470),(74,478),(74,524),(540,524),(544,470),(620,466),(622,900),(-4,900)]
    gt=a.cut([(-4,468),(40,468),(76,476),(76,524),(540,524),(542,474),(560,466),(606,466),(622,476),(622,884),(600,896),(540,884),(70,884),(-4,896)],holes=[(300,600),(520,610),(100,600),(200,690),(450,700),(520,700),(100,700),(350,780),(120,780),(500,790),(300,790),(200,790),(300,865),(500,865),(100,865)],r=2,keep=[(-4,490),(58,490),(58,880),(-4,880)])
    gs=a.cut([(-4,872),(70,876),(92,868),(120,874),(300,874),(520,866),(552,872),(620,874),(660,880),(700,904),(760,920),(800,942),(-4,942)],r=2,keep=[(-4,890),(640,892),(700,912),(780,941),(-4,941)]);gt&=~gs
    a.lay('grassF',gs);b=a.copy();b.L={};b.lay('gate',gt);rd=b.col(1100,800);m=dil(gt|gs,4);tr=b.m([(24,474),(60,470),(545,522),(625,530),(700,536),(700,942),(-4,942),(-4,480)]);b.g[m&tr]=hx(rd);nearfill(b,m&b.m(rect(-4,460,90,482))&~tr);b.clone(rect(546,460,621,534),92,4.8,src=a.raw)
    hd=b.cut([(277,458),(277,400),(300,384),(330,380),(600,372),(1000,370),(1672,366),(1676,366),(1676,556),(1000,520),(600,500),(400,484)],r=4,keep=[(300,400),(1676,396),(1676,540),(1000,510),(600,488),(300,450)]);b.lay('hedge',hd)
    fr=b.m(rect(-4,200,1676,942))&~sk;fr=big(fillh(fr),9000);g=b.lift(ero(hd,6),ok=None) if False else b.g;b.lay('far',fr,mn=60);a.L.update(b.L);a.save('e4lane',sky=c)
def stable():
    a=Set('stable',tb=36);SKW=[(959.4,169.6),(1175,160),(1175,306.6),(959.4,311)];c=a.col(1020,260);bars=[(995,1),(1044,1),(1091,1),(1139.4,1)]
    K={};b=a.copy();b.L={};
    sk=a.m(SKW)&~dil(a.black()[0],0);inb=a.any(*[rect(x-4.6,150,x+4.6,312) for x,_ in bars]);sk=a.m(SKW)&~inb
    gate=a.cut([(-4,345),(252,356),(268,402),(274,418),(274,446),(266,458),(256,470),(256,690),(270,694),(274,738),(256,746),(256,804),(-4,868)],r=3,keep=[(-4,352),(250,366),(250,800),(-4,860)])
    post=a.cut([(1244,296),(1256,284),(1304,282),(1332,298),(1332,318),(1480,374),(1480,716),(1334,842),(1334,892),(1306,914),(1244,908)],r=3,keep=[(1250,300),(1328,302),(1328,330),(1474,384),(1474,710),(1328,836),(1328,888),(1300,908),(1250,904)])
    up=[(x,824+9*np.sin(x*.021)+5*np.sin(x*.057)) for x in range(190,1250,10)];fs=a.m(up+[(1250,918),(150,918),(150,870)]);sc=nearcol(a,a.col(900,800),20);sw=colcut(a,up+[(1250,918),(150,918),(150,870)],sc,near=6,hole=300);a.lay('strawF',sw&~post)
    a.lay('gate',unspur(gate,4));a.lay('post',unspur(post,4));a.lay('room',ALL(a)&~sk);a.save('e4stable',win=px(SKW),sky=c,wall=a.col(1200,600),beam=px([(927,244),(927,324),(1164,319),(1021.4,668),(721,668),(721,543)]),straw=[a.col(900,800),a.col(1290,500)],moon=[round(1120*S19,1),round(208*S19,1),round(32.5*S19,1)])
if __name__=='__main__':
    T=dict(field=field,morning=lambda:field(True),c=fieldc,lane=lane,stable=stable)
    for w in sys.argv[1:] or T:T[w]()
