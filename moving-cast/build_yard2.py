"""Des's yard from the tank side (Episode 2, last scene): sky colours, clouds, everything that stands still, leaves. Traced from masters/ep2/sets/yard.png"""
from bg import *
g=cv2.imread('/home/claude/w/masters/ep2/sets/yard.png')[:,:,:3];H,W=g.shape[:2];yy,xx=np.mgrid[0:H,0:W]
clr=np.zeros((H,W),bool);clr[0:235,660:930]=1;clr[0:310,1040:1360]=1
CB=[(935,44,1632,118),(425,120,950,198),(872,234,1034,260),(1355,216,1630,252),(1668,110,1920,186)]
for x0,y0,x1,y1 in CB:clr[y0:y1,x0:x1]=0
sky=np.zeros((H,3),np.float32);last=None
for y in range(H):
    v=g[y][clr[y]] if y<305 else []
    if len(v)>8:last=np.median(v,0)
    sky[y]=last
sky=cv2.GaussianBlur(sky[:,None],(1,41),0)[:,0]
clouds=[];cm=np.zeros((H,W),bool)
for x0,y0,x1,y1 in CB:
    m=np.zeros((H,W),np.uint8);t=(g[...,1].astype(int)-sky[:,None,1]>(14 if y0<150 else 6))&(g.min(2)>110);m[y0:y1,x0:x1]=t[y0:y1,x0:x1];m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((7,25),np.uint8));m=cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((3,3),np.uint8));n,l,s,_=cv2.connectedComponentsWithStats(m);m=(l==1+np.argmax(s[1:,4])).astype(np.uint8);cm|=cv2.dilate(m,np.ones((9,9),np.uint8))>0;c=g[(m>0)&(g.min(2)>130)];clouds.append(['#%02x%02x%02x'%tuple(int(v) for v in np.median(c,0)[::-1]),bpoly(cv2.GaussianBlur(m*255,(0,0),2)//128)])
hill=np.interp(np.arange(W),[0,20,60,95,130,640,668,700,735,770,850,880,960,1060,1140,1210,1260,1380,1480,1560,1620,1740,1830,1920],[298,298,302,340,400,362,330,300,274,270,300,340,334,346,338,350,340,313,322,342,330,314,322,326])
d=np.abs(g.astype(np.float32)-sky[:,None]).max(2)
a=g.astype(int);up=(yy<272)&(xx<655)&~((xx>198)&(yy>236));green=((a[...,1]-a[...,0]>12)&(a[...,2]-a[...,1]<46)&(a.max(2)<205)&(a[...,1]>a[...,2]*.74)&(a[...,1]-a[...,0]>(a[...,2]-a[...,1])*.8))|(a.max(2)<70)
trunk=pm((H,W),[(165,0),(196,0),(214,60),(232,0),(290,0),(282,60),(250,146),(300,122),(330,82),(350,30),(356,0),(366,0),(352,80),(345,108),(400,92),(450,58),(520,40),(450,72),(412,104),(330,140),(270,172),(236,232),(205,262),(198,420),(180,560),(180,690),(108,700),(130,770),(0,800),(0,760),(40,680),(70,480),(100,330),(112,250),(90,180),(40,140),(0,100),(0,86),(50,120),(86,146),(84,100),(62,60),(84,70),(110,110),(116,60),(124,0),(130,0),(124,110),(112,170),(146,244),(170,170),(186,110),(180,50)])
lm=(up&green&(d>30)).astype(np.uint8);lm=cv2.morphologyEx(lm,cv2.MORPH_CLOSE,np.ones((3,3),np.uint8))>0
solid=pm((H,W),[(196,90),(236,90),(236,226),(205,258),(200,420),(182,560),(182,690),(40,760),(74,480),(106,330),(150,250),(190,120)])
core=trunk&~((a[...,1]-a[...,0]>26)&(a.max(2)<170))
leaf=lm&~core;leaf=cv2.dilate(leaf.astype(np.uint8),np.ones((3,3),np.uint8))>0;leaf&=up&~(core&~lm)
n,l,s,_=cv2.connectedComponentsWithStats(leaf.astype(np.uint8));leaf&=(s[:,4]>30)[l]
land=(yy>hill[None])|((d>22)&~cm)
land|=solid;land&=~(leaf&~core);land&=~((yy<366)&(d<24)&~solid&~((xx>198)&(xx<648)&(yy>238)));land&=~((yy<hill[None])&(yy<268)&(xx>655));n,l,s,_=cv2.connectedComponentsWithStats(land.astype(np.uint8));land=(s[:,4]>500)[l]&land;h=(~land).astype(np.uint8);n,l,s,_=cv2.connectedComponentsWithStats(h,connectivity=4);land|=((s[:,4]<60)[l]&(h>0)&(yy>270))
G=g.copy();G=cv2.inpaint(G,((leaf&core)*255).astype(np.uint8),5,cv2.INPAINT_TELEA)
dbg=G.copy();dbg[~land]=(255,0,255);dbg[leaf]=(0,255,0);cv2.imwrite('/tmp/main/dG/m.jpg',cv2.resize(dbg,None,fx=.7,fy=.7,interpolation=cv2.INTER_AREA))
def fine(g,mask,k,mn=110,ink=84,merge=0):
    Z=cv2.resize(g,None,fx=2,fy=2,interpolation=cv2.INTER_CUBIC);M=cv2.resize(mask.astype(np.uint8),None,fx=2,fy=2,interpolation=cv2.INTER_LINEAR)>0
    return [[c,[[[round(x/2,2),round(y/2,2)] for x,y in q] for q in Q]] for c,Q in shapes(Z,M,k,mn,.8,2,ink=ink,merge=merge)]
if __name__=='__main__':
    tk=pm((H,W),[(198,262),(260,246),(330,238),(420,235),(520,239),(600,250),(643,264),(645,280),(640,300),(640,586),(662,592),(660,602),(646,606),(650,616),(676,646),(672,664),(652,662),(644,656),(640,690),(560,706),(420,711),(280,703),(200,686),(203,280)])
    tb=pm((H,W),[(1276,640),(1340,602),(1434,602),(1448,570),(1470,560),(1556,560),(1584,574),(1592,602),(1790,602),(1856,640),(1852,664),(1828,668),(1828,700),(1818,704),(1818,934),(1772,934),(1770,872),(1720,872),(1718,900),(1700,918),(1630,918),(1610,896),(1612,870),(1360,870),(1358,934),(1312,934),(1312,704),(1302,700),(1302,664),(1276,662)])
    tb&=~pm((H,W),[(1404,706),(1560,706),(1566,760),(1600,784),(1626,790),(1612,800),(1404,800)])&~pm((H,W),[(1362,706),(1366,706),(1366,800),(1362,800)])
    st=pm((H,W),[(106,686),(200,674),(280,700),(420,712),(560,706),(640,690),(724,672),(724,700),(710,706),(710,730),(792,734),(794,752),(780,768),(704,834),(702,888),(646,890),(640,850),(528,890),(526,956),(456,954),(456,894),(210,866),(204,918),(134,920),(130,754),(108,716)])
    L={'land':fine(G,land,24),'leaf':fine(g,leaf,7,40,0),'stand':fine(G,st&land,14),'table':fine(G,tb,16),'tank':fine(G,tk,18)}
    bgsave('yard2',L,clouds=clouds,sky=[['%.4f'%(y/1080),'rgb(%d,%d,%d)'%tuple(int(v) for v in sky[y][::-1])] for y in range(0,360,20)],
     sway=[[640,900,420,262,3,20],[-50,100,520,296,3,20],[-60,140,900,770,7,20],[190,262,936,884,6,10],[690,790,882,812,7,12],[770,980,770,680,7,30],[720,930,700,584,4,30],[1000,1165,634,566,4,30],[1186,1340,680,556,4,30],[1824,1960,744,660,7,20],[1822,1870,930,852,7,10],[1270,1312,926,872,6,8],[-50,100,980,914,7,20],[525,560,950,904,6,8],[300,480,850,815,3,20]])
