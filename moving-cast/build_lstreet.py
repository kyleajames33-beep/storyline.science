# Broad Street, London, as flat layers in world size (the paintings x 1.85, so the doors fit the cast at office size). python3 build_lstreet.py [day dusk winter] [wide]
from bg import *
from lon import LP,_l,lift
import sys
D2='/home/claude/w/masters/ep2/sets/';K=1.85;W,H=1920,1080
S_=lambda P:[(x*K,y*K) for x,y in P]
NAMES=dict(day='street-day',dusk='street-nohandle',winter='street-snow')
PUMP=[(1426,498),(1500,496),(1496,452),(1482,440),(1500,404),(1520,390),(1514,370),(1530,346),(1548,370),(1542,390),(1566,410),(1580,440),(1572,460),(1596,470),(1596,500),(1572,524),(1574,548),(1564,560),(1564,616),(1570,640),(1562,650),(1566,760),(1578,776),(1578,824),(1594,834),(1590,848),(1500,848),(1492,824),(1486,770),(1500,756),(1500,650),(1492,628),(1500,612),(1504,564),(1492,540),(1500,532),(1470,536),(1462,566),(1426,564)]
DOOR=[(229,281,406,679),(1062,281,1243,679)]
def up(g,k=K):return cv2.resize(g,None,fx=k,fy=k,interpolation=cv2.INTER_CUBIC)
def feather(g,patch,box,r=9):
    x0,y0,x1,y1=box;m=np.zeros(g.shape[:2],np.float32);m[y0:y1,x0:x1]=1;m=cv2.GaussianBlur(m,(0,0),r/2)[...,None];q=g.astype(np.float32);p=q.copy();p[y0-r:y1+r,x0-r:x1+r]=patch;return (q*(1-m)+p*m).clip(0,255).astype(np.uint8)
def nopump(g):
    m=np.zeros(g.shape[:2],np.uint8);cv2.fillPoly(m,[np.array(PUMP,np.int32)],255);m=cv2.dilate(m,cv2.getStructuringElement(2,(19,19)));m[798:,:1520]=0;base=np.median(g[700:750,1390:1470].reshape(-1,3),0)
    g=cv2.inpaint(g,m,5,cv2.INPAINT_TELEA);r=9;a,b=1412,1604      # wall: bricks from the other side of the crack
    sr=g[340-r:672+r,812:950];sr=np.hstack([sr,sr[:,::-1]])[:,:b-a+2*r].copy();g=feather(g,sr,(a,340,b,672),r)
    q=g.copy();q[678:764,1470:1610]=g[678:764,1340:1480] if False else cv2.GaussianBlur(g[678:764,1470:1610],(0,0),9);g=q;g[679:763,1470:1610]=(g[679:763,1470:1610]*.4+base*.6).astype(np.uint8)
    for P in([(1466,676),(1614,676)],[(1466,765),(1614,764)]):cv2.polylines(g,[np.array(P,np.int32)],False,(22,24,28),3,cv2.LINE_AA)
    return g
def leaf_and_hall(day,g,t):
    """door leaves shut, and the hall behind, both in painting coordinates"""
    x0,y0,x1,y1=DOOR[0];one=g[y0:y1,x0:x1].copy();X0,Y0,X1,Y1=DOOR[1]
    two=g[Y0:Y1,X0:X1].copy() if t!='day' else cv2.resize(one[:,::-1],(X1-X0,Y1-Y0),interpolation=cv2.INTER_CUBIC)
    h=day[Y0:Y1,X0:X1].copy();h[:,:54]=h[:,56:57]*0+np.array([38,52,74],np.uint8);return one,two,h
def layer(g,k,mn,eps,ink,U=2,mask=None):return shapes(g,np.ones(g.shape[:2],bool) if mask is None else mask,k,mn,eps,U,ink=ink)
def sc(P,x,y):return [[c,[[[round(a+x,1),round(b+y,1)] for a,b in q] for q in Q]] for c,Q in P]
if __name__=='__main__':
    A=sys.argv[1:] or ['day','dusk','winter','pump','wide'];day=cv2.imread(D2+'street-day.png')
    for t in('day','dusk','winter'):
        if t not in A:continue
        g=cv2.imread(D2+NAMES[t]+'.png');one,two,hall=leaf_and_hall(day,g,t);b=nopump(g)
        for x0,y0,x1,y1 in DOOR:b[y0:y1,x0:x1]=(30,36,48)
        L=dict(room=layer(up(b),34,90,.8,78))
        for n,q,d in(('door1',one,0),('door2',two,1)):L[n]=sc(layer(up(q),9,60,.7,72),DOOR[d][0]*K,DOOR[d][1]*K)
        if t=='day':L['hall']=sc(layer(up(hall),12,70,.8,60),DOOR[1][0]*K,DOOR[1][1]*K)
        # what hangs in the windows, so the curtains can stir on their own
        for i,x in enumerate((612,1656)):L['win%d'%(i+1)]=sc(layer(up(b[214:524,x:x+180]),9,60,.8,0),x*K,214*K)
        bgsave('lstreet-'+t,L)

    if 'pump' in A:
        SIL=[(1530,359),(1534,360),(1541,376),(1548,380),(1547,386),(1540,391),(1542,399),(1556,406),(1566,420),(1569,429),(1577,433),(1577,440),(1569,445),(1566,450),(1566,460),(1580,463),(1590,468),(1594,480),(1590,490),(1580,500),(1570,518),(1566,524),(1567,541),(1571,545),(1570,552),(1563,558),(1560,566),(1560,618),(1566,624),(1566,630),(1559,635),(1561,740),(1562,758),(1573,768),(1574,774),(1573,780),(1576,824),(1586,828),(1590,834),(1586,841),(1560,845),(1535,846),(1505,843),(1486,838),(1480,832),(1486,826),(1487,806),(1490,780),(1489,770),(1500,759),(1503,740),(1503,634),(1498,629),(1498,622),(1503,618),(1503,562),(1494,551),(1494,546),(1500,541),(1490,539),(1472,537),(1465,541),(1462,549),(1464,556),(1463,562),(1455,564),(1440,562),(1430,556),(1427,552),(1430,548),(1435,546),(1437,530),(1445,516),(1460,509),(1490,506),(1497,500),(1497,452),(1492,446),(1486,440),(1488,434),(1496,430),(1505,412),(1520,401),(1523,392),(1517,383),(1518,378),(1524,376)]
        HAN=[(1590,479),(1598,484),(1605,494),(1610,510),(1613,540),(1614,580),(1619,610),(1627,645),(1636,665),(1645,675),(1652,679),(1660,676),(1663,668),(1661,658),(1655,649),(1649,648),(1647,653),(1643,648),(1641,638),(1641,632),(1645,628),(1651,636),(1660,641),(1668,655),(1673,668),(1673,680),(1668,688),(1658,691),(1645,688),(1634,678),(1625,662),(1616,640),(1608,615),(1602,585),(1599,555),(1596,525),(1592,508),(1585,499),(1578,496),(1573,488),(1571,478),(1574,468),(1580,464),(1587,467),(1590,474)]
        def iron(f,Q,n,k=4,rim=3.0,lum=1.):
            g=cv2.imread(D2+f);x0,y0=1400,340;
            if n==6:cv2.fillPoly(g,[np.array([(1470,790),(1492,806),(1518,824),(1523,832),(1523,848),(1470,848)],np.int32)],(66,62,58));cv2.polylines(g,[np.array([(1486,834),(1505,838),(1530,841)],np.int32)],False,(30,28,26),2,cv2.LINE_AA)
            q=up(g[y0:870,x0:1700],k);F=np.zeros(q.shape[:2],np.uint8);cv2.fillPoly(F,[np.round((np.array(spline(Q,n=4))-[x0,y0])*k*16).astype(np.int32)],255,cv2.LINE_AA,4);F=F>127
            I=cv2.erode(F.astype(np.uint8),cv2.getStructuringElement(2,(int(rim*k),)*2))>0;q=np.clip(cv2.GaussianBlur(q,(0,0),2)*lum,0,255).astype(np.uint8);p=Pic(q,1);p.U=I;p.X=F&~I
            L_=cv2.cvtColor(q,cv2.COLOR_BGR2LAB).astype(np.float32);X=L_[I];cv2.setRNGSeed(4);_,_,c=cv2.kmeans(X[::7],n,None,(3,50,.2),4,cv2.KMEANS_PP_CENTERS);d=np.stack([((L_-z)**2).sum(2) for z in c],2);l=cv2.medianBlur(d.argmin(2).astype(np.uint8),9);n_=np.bincount(l[I],minlength=n);O=[];hexs=['#%02x%02x%02x'%tuple(int(v) for v in z[::-1]) for z in cv2.cvtColor(c[None].clip(0,255).astype(np.uint8),cv2.COLOR_LAB2BGR)[0]]
            T=lambda P:[[[round(a/k+x0,2),round(b/k+y0,2)] for a,b in r] for r in P]
            for j in np.argsort(-n_):
                m=((l==j)&I).astype(np.uint8) if O else I.astype(np.uint8);O.append([hexs[j],T(bpoly(cv2.dilate(m,np.ones((3,3),np.uint8))&I.astype(np.uint8),1,.7,60))])
            return dict(sil=T(bpoly(F.astype(np.uint8),1,.5,60)),cols=O)
        save('lpump',dict(body=iron('street-day.png',SIL,6),handle=iron('street.png',HAN,3,rim=3.2,lum=1.25)))
        bas=[(1337,812),(1346,801),(1362,799),(1470,798),(1482,801),(1520,825),(1521,856),(1505,861),(1368,862),(1352,856),(1338,836)];L={}
        for t in('day','dusk','winter'):
            g=cv2.imread(D2+NAMES[t]+'.png')[780:880,1320:1540];m=pm((185,407),[((x-1320)*K,(y-780)*K) for x,y in bas]);L[t]=sc(layer(up(g),9,40,.6,74,2,m),1320*K,780*K)
        bgsave('lbasin',L)
