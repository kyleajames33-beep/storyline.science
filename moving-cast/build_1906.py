"""1906 and 1907: the verandah (wide, close), the kitchen window from outside, the kitchen in New York with its stairs (pantry or copper door), and Des's stove top. python3 build_1906.py [ver verc win hall stove]"""
from bg3 import *
from build_shed3 import rr
S19=1920/1672;px=lambda P:[[round(x*S19,1),round(y*S19,1)] for x,y in P]
def near(a,x,y,t=24):c=np.array(hx(a.col(x,y)),float);return np.abs(a.g.astype(float)-c).max(2)<t
def greens(a,R,r=11):      # bushes and ferns: whatever is green in R, with the black line round it
    v=cv2.GaussianBlur(a.g,(0,0),.8).astype(int);B_,G_,R_=v[...,0],v[...,1],v[...,2];g=(G_-B_>34)&(G_>R_-4)&(G_>70)&R;g=cv2.morphologyEx(g.astype(np.uint8),cv2.MORPH_OPEN,el(2));k,l,st,_=cv2.connectedComponentsWithStats(g);g=(st[:,4]>200)[l]&(g>0);bk,_=a.black();m=(g|(bk&(cv2.dilate(g.astype(np.uint8),el(r))>0)))&R;m=cv2.morphologyEx(m.astype(np.uint8),cv2.MORPH_CLOSE,el(3))>0;m&=R
    c,_=cv2.findContours(m.astype(np.uint8),cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE);f=np.zeros(m.shape,np.uint8);cv2.drawContours(f,[q for q in c if cv2.contourArea(q)>2500],-1,1,-1);return f>0
def ver():
    a=Set('verandah');sk=near(a,800,130,20)
    so=cv2.morphologyEx(sk.astype(np.uint8),cv2.MORPH_OPEN,el(2))>0
    for n,R in(('plantL',rect(190,88,406,314)),('plantR',rect(1372,88,1602,322))):
        q=(a.m(R)&~so).astype(np.uint8);q=cv2.morphologyEx(q,cv2.MORPH_OPEN,el(1));k,l,st,_=cv2.connectedComponentsWithStats(q);q=(l==1+int(np.argmax(st[1:,4])));bk,_=a.black();q&=bk|(cv2.erode(q.astype(np.uint8),el(3))>0)|(cv2.dilate(so.astype(np.uint8),el(3))==0);a.lay(n,q,mn=40)
    b=a.copy();b.L=a.L;b.lay('bush',greens(a,a.any(rect(184,340,434,481),rect(494,420,700,481),rect(1300,430,1450,481),rect(1462,370,1674,481))))
    P1=[(344,66),(588,66),(588,98),(540,102),(502,166),(496,206),(492,300),(494,440),(498,486),(432,486),(434,440),(438,300),(434,206),(426,166),(392,102),(344,98)];post=a.any(*[a.cut([(x+d,y) for x,y in P1],r=3) for d in(0,775.5)])|a.any(rect(289.6,70,308.4,89),rect(1482,70,1501,89));post&=~so;post|=a.any(rect(440,474,491.6,487),rect(1216,474,1268,487))
    # chairs: everything brown at the back of the table
    br=near(a,840,518,44);k,l,st,_=cv2.connectedComponentsWithStats(br.astype(np.uint8));br=(st[:,4]>300)[l]&br;cb=a.any(*[rect(x0,494,x1,614) for x0,x1 in((163,360),(457,649),(739,936),(1028,1226),(1320,1518))]);bk,_=a.black();ch=cb&(br|(bk&(cv2.dilate((br&cb).astype(np.uint8),el(10))>0)));ch=cv2.morphologyEx(ch.astype(np.uint8),cv2.MORPH_CLOSE,el(1))>0;a.lay('chairs',ch&cb)
    a.lay('table',~a.m(rect(-1,-1,1674,612))&a.cut([(8,836),(12,800),(44,648),(112,609),(1568,609),(1632,648),(1666,824),(1662,846),(1640,864),(1604,866),(1572,846),(1572,894),(1522,894),(1522,836),(148,836),(148,894),(98,894),(98,852),(72,866),(40,864)],r=5))
    gr,wh,wl=a.col(1284,560),a.col(1310,560,2),a.raw.copy()
    for x0,x1,c in((184,440,392),(490,1216,690),(1267,1524,1290)):
        a.across(rect(x0,484,x1,505),c,src=a.raw);a.paint(rect(x0,505,x1,716),gr)
    for x in(208,257,307,357,407,517,566,615,664,715,764,812,861,909,957,1008,1056,1105,1154,1203,1309,1361,1413,1464,1514):
        a.paint(rect(x-8.4,505,x+8.4,716),wh);a.ink([(x-8.6,503),(x-8.6,717)],2.6);a.ink([(x+8.6,503),(x+8.6,717)],2.6)
    for x0,x1 in((184,440),(490,1216),(1267,1524)):a.ink([(x0-2,502),(x1+2,502)],3.4)
    a.ink([(183,482),(183,717)],3.4);a.down(rect(438,506,492,716),505);a.down(rect(1214,506,1269,716),505);a.across(rect(182,716,1650,832),1655);a.down([(0,640),(182,560),(182,832),(0,832)],560) if False else None;a.across(rect(96,830,152,896),700);a.across(rect(1520,830,1574,896),700)
    a.lay('room',(~a.m(rect(183.6,80.6,1674,480.6)))|post);a.save('verw',sky=[a.col(930,100),a.col(930,200),a.col(930,390)],sea=a.col(800,418,2),cloud=a.col(712,220),hor=round(411*S19,1))
def verc():
    a=Set('verandah-C');P1=[(112,-5),(192,-5),(196,56),(196,112),(190,122),(191,440),(197,450),(197,495),(192,508),(112,508),(107,495),(107,450),(113,440),(114,122),(107,112),(107,56)];post=a.any(a.cut(P1,r=3),a.cut([(x+1368.4,y) for x,y in P1],r=3),rect(117,494,188,509),rect(1485.4,494,1556,509));g=a.col(60,390);b=a.copy();b.L=a.L
    b.paint([(112,383),(130,380),(150,384),(172,394),(192,406),(192,506),(112,506)],g);b.ink([(112,383),(130,380),(150,384),(172,394),(192,406)],4,curve=True);b.paint([(1480,424),(1500,414),(1530,400),(1558,384),(1558,506),(1480,506)],g);b.ink([(1480,424),(1500,414),(1530,400),(1558,384)],4,curve=True)
    b.lay('bush',greens(b,b.any(rect(-1,340,458,505),rect(1225,345,1674,505))))
    a.lay('table',a.m(rect(-1,680,1674,945)));a.down(rect(-1,678,1674,945),660);a.lay('room',a.m(rect(-1,503.6,1674,945))|post);a.save('verc',sky=[a.col(1200,20),a.col(1200,180),a.col(1200,360)],sea=a.col(760,392,2),cloud=a.col(860,180),hor=round(381.6*S19,1))
def win():
    a=Set('window-1906');H=rect(261.4,104.6,1410.6,762.6);BL=[[(-3,945),(-3,930),(20,896),(64,860),(110,844),(200,846),(300,872),(370,896),(420,945)],[(600,945),(612,908),(660,876),(760,868),(820,848),(890,872),(960,896),(1026,945)],[(1236,945),(1246,908),(1300,876),(1390,870),(1430,838),(1500,834),(1560,864),(1640,890),(1675,926),(1675,945)]]
    a.lay('bushes',a.any(*[a.cut(P,r=4) for P in BL]));gl=a.col(1256,300,2);a.paint([(1254,346),(1257,328),(1268,312),(1280,328),(1283,346),(1278,361),(1259,361)],gl)
    a.lay('lamp',a.cut([(1258,98),(1278,98),(1278,203),(1285,217),(1281,230),(1312,246),(1312,258),(1300,264),(1325,310),(1328,345),(1314,382),(1330,386),(1330,408),(1312,410),(1316,422),(1306,442),(1306,460),(1230,460),(1230,442),(1221,422),(1230,398),(1236,392),(1222,380),(1206,345),(1209,310),(1236,260),(1224,256),(1224,246),(1254,230),(1250,217),(1258,203)],holes=[(1226,330),(1312,330),(1267,218)],r=2),mn=30)
    a.lay('bench',a.view(H,out=4).full&a.m(rect(250,674,1420,770)));b=a.copy();y=a.col(900,300);b.paint(rect(1200,104.8,1340,470),y);b.paint(rect(255,670,1420,770),y);v=b.view(H,out=4);v.lay('in',v.full);a.L.update(v.L)
    a.across(rect(-1,836,1674,945),540);a.lay('frame',~a.m(H));a.save('win1906',hole=px(H))
PN=[[(102.5,113),(170.6,126),(170.6,216),(102.5,209.6)],[(184.6,128.6),(250.6,141),(250.6,228),(184.6,217.6)],[(102.5,226.4),(171,231),(171,320),(102.5,321)],[(184.8,232.4),(252,238.6),(252,325.4),(184.8,322)],[(102.5,338.6),(175.6,342),(175.6,431),(102.5,430)],[(189.4,343),(257,346.6),(257,432),(189.4,431.6)],[(102.5,441),(177,441.6),(177,529),(102.5,532)],[(189.4,441),(257,441),(257,523),(189.4,527)]]
HOLE=rr(787.6,231,992.4,697.6,62,66,62)
def hall(t=False):
    a=Set('hall-1907');d=Set('hall-1907-door')
    if t:
        o=[]
        for g,Q,b in((a.g.copy(),PN,(90,100,270,550)),(d.g.copy(),[HOLE],(600,180,1040,745))):
            for q in Q:cv2.polylines(g,[np.round(np.array(q)*Z).astype(np.int32)],True,(255,0,255),2)
            x0,y0,x1,y1=[int(v*Z) for v in b];g=g[y0:y1,x0:x1];o.append(cv2.resize(g,(int(g.shape[1]*1000/g.shape[0]),1000)))
        cv2.imwrite('/tmp/pl/a.png',np.hstack(o));return
    sky=a.col(140,250,2);w=a.any(*PN);sn=a.m([(100,532),(128,524),(160,531),(200,529),(240,519),(275,524),(290,545),(290,560),(100,560)])&(a.g.min(2)>200);a.g[w&~sn]=hx(sky)
    a.lay('table',a.cut([(-3,606),(20,606),(234,623),(234,660),(209,664),(209,908),(152,908),(152,708),(-3,736)],r=5))
    cream=near(a,1280,300,30)|near(a,1280,170,26);bk,_=a.black();tri=a.m(rect(1200,0,1500,485))&a.m([(1226,482),(1452,-3),(1460,-3),(1438,168),(1424,208),(1408,252),(1390,297),(1375,347),(1358,400),(1336,456),(1334,492),(1226,492)]);up=tri&~cv2.morphologyEx(cream.astype(np.uint8),cv2.MORPH_OPEN,el(1)).astype(bool)
    bal=a.any(*[rect(x0,488,x1,y) for x0,x1,y in((1229,1240,754),(1250.6,1264,676),(1278.6,1292.4,600),(1304.6,1317,522),(1328,1337,518))]);nw=a.cut([(1158,486),(1168,474),(1228,474),(1237,484),(1237,506),(1231,512),(1231,838),(1220,852),(1220,910),(1166,910),(1166,512),(1158,504)],r=3) if False else a.any([(1160.6,487),(1169,476),(1226,476),(1234,484),(1234,504),(1230,510),(1230,832),(1218.6,848),(1218.6,908),(1167,908),(1167,510),(1160.6,502)])
    hr=a.any([(1190,480),(1436,-3),(1453,-3),(1232,482)]);a.lay('rail',up|bal|nw|hr)
    v=d.view(HOLE,out=5);v.lay('shed',v.full);w=d.any(*PN);sn=d.m([(100,532),(128,524),(160,531),(200,529),(240,519),(275,524),(290,545),(290,560),(100,560)])&(d.g.min(2)>200);d.g[w&~sn]=hx(sky);d.lay('roomD',~d.m(HOLE));v2=a.view([(815,234),(993,226),(993,706),(815,709)],out=3);v2.lay('pantry',v2.full)
    a.lay('room',~a.m([(815,234),(993,226),(993,706),(815,709)]));[a.L.update(q.L) for q in(v,v2,d)];a.save('hall1907',panes=[px(p) for p in PN],hole=px(HOLE),sky=sky)
def stove():
    a=Set('stove-C');dk=a.col(448,712);a.paint(rect(90,566,800,850),a.col(830,700));t=np.linspace(0,2*np.pi,90);a.clone([(448+338*np.cos(q),714.5+126*np.sin(q)) for q in t],767,-2.2,src=a.raw);a.lay('room',np.ones((a.H,a.W),bool),tb=40);a.save('stovec')
if __name__=='__main__':
    w=sys.argv[1:] or ['ver','verc','win','hall','stove']
    if 'try' in w:hall(True);sys.exit()
    for k,f in dict(ver=ver,verc=verc,win=win,hall=hall,stove=stove).items():
        if k in w:f()
