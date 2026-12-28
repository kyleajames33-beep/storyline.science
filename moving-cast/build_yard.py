from bg import *
g=cv2.imread('art/yard-src.png');H,W=g.shape[:2];yy,xx=np.mgrid[0:H,0:W]
# sky colour for each row, read off clear sky
clr=np.zeros((H,W),bool);clr[0:330,560:1000]=1
for b in[(290,40,990,118),(890,230,1050,262),(290,210,565,252)]:clr[b[1]:b[3],b[0]:b[2]]=0
sky=np.zeros((H,3),np.float32);last=None
for y in range(H):
    v=g[y][clr[y]] if y<310 else []
    if len(v)>8:last=np.median(v,0)
    sky[y]=last if last is not None else g[0,700]
sky=cv2.GaussianBlur(sky[:,None],(1,41),0)[:,0]
d=np.abs(g.astype(np.float32)-sky[:,None]).max(2);cl=np.zeros((H,W),bool)
CB=[(290,40,990,118),(960,115,1500,200),(0,105,262,186),(290,212,565,250),(885,232,1050,258)];L={};clouds=[]
for x0,y0,x1,y1 in CB:
    m=np.zeros((H,W),np.uint8);t=((g[...,1].astype(int)-sky[:,None,1]>(12 if y0<200 else 5)))&(g.min(2)>100);m[y0:y1,x0:x1]=t[y0:y1,x0:x1];m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((9,25),np.uint8));n,l,s,_=cv2.connectedComponentsWithStats(m);m=(l==1+np.argmax(s[1:,4])).astype(np.uint8);cl|=cv2.dilate(m,np.ones((7,7),np.uint8))>0;c=g[(m>0)&(g.min(2)>120)];clouds.append(['#%02x%02x%02x'%tuple(int(v) for v in np.median(c,0)[::-1]),bpoly(cv2.GaussianBlur(m*255,(0,0),2)//128)])
hill=np.interp(np.arange(W),[0,60,170,360,430,515,700,780,880,960,1080,1250,1400,1920],[322,330,312,346,322,312,350,336,350,332,345,360,362,362])
land=(yy>hill[None])|((d>26)&~(cl&(g.min(2)>95)));leaf=np.zeros((H,W),bool)
up=(yy<300)&(xx>1255)&(d>24)&~(cl&(g.min(2)>110))
# leaves and twigs: what is green or thin; the big limbs stay with the trunk
lab=g.astype(int);green=(lab[...,1]-lab[...,0]>18)&(lab[...,2]-lab[...,1]<46)&(lab.max(2)<200)
lm=(up&(green|(g.max(2)<92))&(yy<272)).astype(np.uint8);limb=pm((H,W),[(1620,0),(1745,0),(1735,60),(1745,170),(1790,240),(1830,130),(1870,60),(1920,20),(1920,130),(1850,190),(1815,290),(1700,290),(1690,230),(1650,180),(1580,120),(1500,95),(1500,70),(1590,95),(1660,150),(1668,90)])
leaf=(cv2.morphologyEx(lm,cv2.MORPH_CLOSE,np.ones((3,3),np.uint8))>0)&up&~(limb&~green);leaf=cv2.dilate(leaf.astype(np.uint8),np.ones((3,3),np.uint8))>0;leaf&=up
land&=~(leaf&~limb);n,l,s,_=cv2.connectedComponentsWithStats(land.astype(np.uint8));land=(s[:,4]>400)[l]&land;h=(~land).astype(np.uint8);n,l,s,_=cv2.connectedComponentsWithStats(h,connectivity=4);land|=((s[:,4]<60)[l]&(h>0))
G2=g.copy();fill=leaf&limb;G2=cv2.inpaint(G2,(fill*255).astype(np.uint8),5,cv2.INPAINT_TELEA)
tb=pm((H,W),[(66,640),(120,602),(330,600),(330,585),(350,562),(480,562),(490,605),(585,602),(646,640),(646,664),(618,672),(618,702),(608,704),(608,932),(562,932),(560,870),(552,890),(516,890),(516,872),(306,872),(298,914),(208,914),(200,872),(190,890),(154,890),(148,872),(146,934),(100,934),(104,702),(92,700),(92,664),(66,660)])
tb=tb
# the tank, its stand and the tap
TAP=[(1260,588),(1308,588),(1308,603),(1293,604),(1293,613),(1312,618),(1318,611),(1334,621),(1334,647),(1318,657),(1306,651),(1304,643),(1284,644),(1272,649),(1268,665),(1243,661),(1247,640),(1258,622),(1277,614),(1278,604),(1260,602)]
tk=pm((H,W),[(1277,262),(1300,252),(1380,241),(1500,236),(1620,241),(1700,253),(1724,268),(1735,290),(1735,672),(1812,692),(1812,712),(1799,716),(1799,752),(1786,758),(1786,914),(1722,914),(1718,864),(1466,894),(1464,955),(1396,955),(1394,886),(1280,842),(1276,886),(1222,886),(1218,836),(1164,768),(1130,752),(1130,738),(1208,730),(1208,702),(1198,692),(1198,676),(1262,668),(1262,300)])
# the tank's wavy sides, found from its own outline
dk=cv2.GaussianBlur(g,(3,3),0).max(2)<92;lo=[];hi=[]
for y in range(262,676):
    a=np.where(dk[y,1268:1300])[0];b=np.where(dk[y,1704:1732])[0];lo.append(1268+a[0] if len(a) else np.nan);hi.append(1704+b[-1] if len(b) else np.nan)
fx=lambda v:np.round(cv2.medianBlur(np.interp(np.arange(len(v)),np.where(~np.isnan(v))[0],np.array(v)[~np.isnan(v)]).astype(np.float32)[:,None],5)[:,0]).astype(int)
lo,hi=fx(np.array(lo)),fx(np.array(hi))
for y in range(262,676):
    if y<664:tk[y,1190:lo[y-262]]=False
    if y<668:tk[y,hi[y-262]+1:1760]=False
tk|=pm((H,W),TAP)
tk=cv2.dilate(tk.astype(np.uint8),np.ones((3,3),np.uint8))>0;tb=cv2.dilate(tb.astype(np.uint8),np.ones((5,5),np.uint8))>0
# paint the ground in behind them
gap=cv2.dilate((tk|tb).astype(np.uint8),np.ones((9,9),np.uint8))>0;gap|=pm((H,W),[(66,860),(140,860),(800,870),(800,935),(66,940)])|pm((H,W),[(1200,860),(1800,860),(1800,950),(1200,960)])|pm((H,W),[(1180,845),(1232,845),(1232,940),(1180,940)]);F=G2.copy();todo=gap.copy()
for dx in(-480,-420,-560,640,560,720,-360,780,860):
    src=xx+dx;ok=todo&(src>=0)&(src<W);ys,xs=np.where(ok);good=~gap[ys,xs+dx];ys,xs=ys[good],xs[good];F[ys,xs]=G2[ys,xs+dx];todo[ys,xs]=False
print('left to fill',todo.sum());F=cv2.inpaint(F,(todo*255).astype(np.uint8),5,cv2.INPAINT_TELEA);F=np.where(gap[...,None]&True,F,G2)
land&=~(tk&(yy<hill[None]));land=(yy>hill[None])|land&~tk
L['land']=shapes(F,land,18,26);L['leaf']=shapes(g,leaf,7,10,.45);L['table']=shapes(g,tb,14,16,.4,3)
tap=pm((H,W),TAP);L['tank']=shapes(g,tk,18,16,.4,3);L['tap']=shapes(g,tap&tk,8,8,.35,3)
bgsave('yard',L,clouds=clouds,sky=[['%.4f'%(y/1080),'rgb(%d,%d,%d)'%tuple(int(v) for v in sky[y][::-1])] for y in range(0,360,20)],
 sway=[[-50,1290,528,398,4,60],[1012,1268,566,268,9,20],[1812,1980,556,298,6,20],[590,1220,702,565,5,50],[-50,150,745,600,5,40],[1120,1320,888,812,7,20],[1370,1500,955,900,5,20],[1650,1990,925,755,10,40],[1810,1990,1000,905,9,20],[930,1130,780,690,6,30]])
