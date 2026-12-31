"""New York in the snow, the island (1907, about 1935), the steam laundry, the hospital of 1915, the two beds, the room of 1938 (wide, close), the freezer. python3 build_later.py [ny island late laundry hosp beds room roomc freezer]"""
from bg3 import *
from build_1906 import near,px,S19
ALL=lambda a:np.ones((a.H,a.W),bool)
def big(m,n):k,l,st,_=cv2.connectedComponentsWithStats(m.astype(np.uint8));return (st[:,4]>n)[l]&m
def ny():
    a=Set('ny-snow');top=a.m(rect(-1,-1,1674,96));sk=near(a,950,45,24)&top;sk=cv2.morphologyEx(sk.astype(np.uint8),cv2.MORPH_CLOSE,el(9))>0;sk=big(sk&top,3000);bk,_=a.black();sk&=~bk;c_,_=cv2.findContours(sk.astype(np.uint8),cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE);f_=np.zeros(sk.shape,np.uint8);cv2.drawContours(f_,c_,-1,1,-1);sk=f_>0
    L=[(395,294),(410,280),(413,266),(426,254),(439,266),(442,280),(458,294),(458,308),(449,352),(444,364),(444,598),(452,604),(452,613),(400,613),(400,604),(408,598),(408,364),(403,352),(394,308)]
    a.lay('lamps',a.any(a.cut(L,r=3),a.cut([(x+821.5,y) for x,y in L],r=3)));a.lay('land',~sk);a.save('nysnow',sky=[a.col(950,8),a.col(950,45),a.col(950,56)])
def isl(late):
    f='island-late' if late else 'island';a=Set(f);sky=[a.col(1000,10),a.col(1000,290),a.col(730,400)];sea=[a.col(1200,445),a.col(1200,700),a.col(1500,925)];cloud=a.col(660,100)
    W=[(-4,414),(300,412),(620,420),(705,427),(800,433),(905,450),(948,464),(950,480),(905,490),(850,494),(800,501),(750,507),(702,515),(652,527),(604,543),(574,557),(546,572),(531,588),(527,600),(535,614),(551,630),(575,644),(613,665),(671,690),(743,715),(823,745),(885,773),(995,815),(1115,855),(1235,895),(1386,934),(1386,945),(-4,945)]
    H=[(70,344),(74,326),(148,216),(194,216),(192,182),(204,164),(240,164),(250,182),(249,226),(384,238),(466,336),(462,346),(449,350),(449,500),(80,500),(84,350)]
    house=a.cut(H,r=3);land=a.cut(W,r=3)|house|a.m([(-1,427),(560,427),(900,462),(560,535),(505,600),(560,680),(760,760),(1000,860),(1160,940),(-1,942)]);R=a.m(rect(-1,-1,690,430) if late else rect(-1,60,215,430));so=near(a,1000,30,30)|near(a,730,300,26)|(near(a,660,100,26) if late else near(a,1000,30,30))|near(a,1000,290,26);so=cv2.morphologyEx(so.astype(np.uint8),cv2.MORPH_OPEN,el(1))>0
    tr=big(R&~so,500)&~house;c=a.copy();c.L={};c.lay('tree',tr,mn=30);k=dict(sky=sky,sea=sea,cloud=cloud)
    if late:
        T=[(778,845),(848,905),(916,973),(990,1051),(1055,1113),(1114,1198),(1198,1245),(1251,1323),(1330,1377),(1382,1461),(1463,1525),(1526,1584),(1592,1662)];up=a.m(rect(770,175,1674,433.6))&~so;tw=[]
        for i,(x0,x1) in enumerate(T):
            m=big(up&a.m(rect(x0,170,x1,433.6)),1500);ys=np.where((m.sum(1)>8))[0];c.lay('t%d'%i,m);tw.append([round(x0*S19,1),round(x1*S19,1),round(ys[0]/2,1)])
        k['towers']=tw
    else:
        m=a.m(rect(745,370,1674,437))&~so&~a.m([(-4,414),(620,420),(705,427),(800,440),(950,470),(950,500),(-4,500)]);c.lay('city',big(m,500))
    c.lay('land',land&~(tr&a.m(rect(-1,-1,700,414))));c.save('islandl' if late else 'island3',**k)
def laundry():
    a=Set('laundry');wl=a.col(560,370);wd=a.any(rect(31,27,248,410),rect(1476,27,1648,410));a.g[wd&(a.g.max(2)<165)]=hx(INK)
    SH=[(284,474,282,474,336),(492,688,494,690,348),(706,910,706,912,334),(1016,1156,1014,1154,334),(1160,1294,1160,1296,348),(1303,1441,1303,1444,328)]
    for i,(x0,x1,b0,b1,yb) in enumerate(SH):
        P=[(x0,136),(x0+14,112),(x1-14,106),(x1,130),(b1,yb-20),(b1-14,yb),(b0+10,yb),(b0,yb-12)];a.lay('s%d'%i,a.cut(P,r=2),mn=60)
    for i,(x0,x1,b0,b1,yb) in enumerate(SH):a.paint([(x0-4,186),(x1+4,186),(b1+4,yb+4),(b0-4,yb+4)],wl)
    for x,y in((371,408),(620,408),(848,408)):a.paint(rect(x-36,y-34,x+36,y+31),wl)
    tub=a.cut([(8,630),(20,602),(90,590),(200,580),(290,578),(400,580),(500,594),(570,618),(570,645),(566,660),(568,690),(564,712),(550,718),(532,806),(538,816),(532,840),(522,860),(516,900),(440,926),(300,934),(130,926),(52,892),(48,846),(38,836),(36,800),(42,800),(28,718),(12,712),(8,676),(14,660)],r=4)
    p=a.m([(160,506),(252,506),(256,550),(250,574),(225,583),(200,585),(160,586)])&~tub;a.across(p,265);tub&=~a.m([(158,506),(256,506),(256,580),(158,586)]);a.lay('tub',tub)
    t=np.linspace(np.pi,0,40);arc=[(289+250*np.cos(q),630+38*np.sin(q)) for q in t];a.lay('tubF',tub&a.m(arc+[(570,630),(570,945),(0,945),(0,630)]))
    wt=cv2.morphologyEx(((a.g.min(2)>206)&a.m(rect(96,598,480,646))).astype(np.uint8),cv2.MORPH_OPEN,el(2))>0;bk,_=a.black();a.lay('suds',big(wt|(bk&(cv2.dilate(wt.astype(np.uint8),el(9))>0)&a.m(rect(96,598,480,646))),800))
    a.lay('counter',a.cut([(1044,602),(1044,564),(1084,528),(1674,528),(1674,842),(1053,842),(1053,798),(1060,796),(1060,604)],r=5))
    a.across(rect(-1,583,570,945),600);a.across(rect(1042,526,1674,846),1030);a.lay('room',ALL(a));a.save('laundry3',sheets=[[round(v*S19,1) for v in(x0,x1,yb)] for x0,x1,_,_,yb in SH])
def hosp():
    a=Set('hospital-1915');D=[(127,131),(594.6,131),(594.6,691),(127,691)];v=a.view(D,out=4);v.lay('kit',v.full);a.L.update(v.L)
    a.lay('lamp',a.cut([(1092,14),(1130,14),(1130,34),(1117,38),(1117,78),(1128,88),(1130,96),(1150,108),(1166,140),(1164,170),(1140,196),(1110,202),(1080,196),(1057,170),(1055,140),(1072,108),(1092,96),(1094,86),(1105,78),(1105,38),(1092,34)],r=3));a.across(rect(1054,10,1168,204),1040);a.lay('room',~a.m(D));a.save('hosp15',doorhole=px(D))
def beds():
    a=Set('beds');P=[rect(x0,y0,x1,y1) for x0,x1 in((743.6,832.6),(839.4,928.6)) for y0,y1 in((60.6,152.6),(160,251),(263,349.6),(356.6,447.8))];w=a.any(*P);sky=[a.col(790,80),a.col(790,400)];a.lay('room',~w,snap=1.2,lm=12,merge=5);a.save('beds3',panes=[px(p) for p in P],sky=sky)
def room():
    a=Set('room-1938');P=[rect(175.6,64,315.4,212),rect(332.6,64,470.6,212),rect(175.6,229.6,315.4,381),rect(332.6,229.6,470.6,381)];w=a.any(*P);v=a.view(w,out=4);b=v.g.astype(int);yy=np.arange(a.H)[:,None]/Z;gr=(b[...,1]-b[...,0]>4)&(yy>281);m=v.full&((yy>315)|gr);m=cv2.morphologyEx(m.astype(np.uint8),cv2.MORPH_CLOSE,el(3))>0;wt=a.col(240,370,2)
    v.g[a.m(rect(170,334,476,386))]=hx(wt);v.lay('view',m&v.full,tt=7);a.L.update(v.L);cav=a.m([(818.6,571.4),(956,571.4),(956,749),(818.6,749)]);lk=a.cut([(794,556),(816,530),(972,530),(990,552),(990,566),(1058,574),(1058,776),(1044,776),(988,762),(988,810),(956,810),(950,772),(832,772),(822,810),(794,810)],holes=[(890,790)],r=3)
    a.lay('locker',lk&~cav);a.lay('chair',a.cut([(1094,448),(1124,448),(1124,452),(1220,452),(1220,448),(1250,448),(1250,616),(1276,634),(1276,660),(1270,660),(1270,810),(1238,810),(1238,784),(1220,784),(1220,752),(1126,752),(1126,784),(1112,784),(1112,810),(1080,810),(1080,660),(1074,660),(1074,634),(1094,616)],holes=[(1130,530),(1157,530),(1184,530),(1210,530),(1170,608),(1170,692),(1170,740)],r=2))
    a.lay('room',~w);a.save('room38',panes=[px(p) for p in P],sky=[a.col(240,80),a.col(240,270)],water=wt)
def roomc():
    a=Set('room-1938-C');cav=a.m([(123.6,309),(534,309),(534,781.6),(123.6,781.6)]);lk=a.cut([(70,262),(120,206),(546,206),(594,262),(594,306),(768,328),(768,836),(738,840),(592,810),(592,930),(520,930),(498,840),(164,840),(138,930),(70,930)],holes=[(330,860)],r=4);hg=a.any(rect(518,358,551,440),rect(518,644,551,728));a.lay('front',lk&(~cav|hg));a.lay('room',ALL(a));a.save('room38c')
def freezer():
    a=Set('freezer');a.lay('bags',a.cut([(160,186),(200,170),(262,160),(276,190),(372,214),(368,240),(338,360),(328,368),(216,342),(192,338),(186,300)],r=3));a.lay('ice',a.cut([(1230,186),(1500,186),(1508,210),(1506,320),(1490,342),(1240,342),(1230,320)],r=4));a.lay('room',ALL(a));a.save('freezer3')
if __name__=='__main__':
    T=dict(ny=ny,island=lambda:isl(False),late=lambda:isl(True),laundry=laundry,hosp=hosp,beds=beds,room=room,roomc=roomc,freezer=freezer)
    for w in sys.argv[1:] or T:T[w]()
