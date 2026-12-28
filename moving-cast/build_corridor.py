# the hospital corridor, the stairs and the long wall, as flat shapes
from bg import *
R=lambda n:cv2.imread(f'/home/claude/w/masters/ep1/depth/{n}-flat.png')
def sunlit(g,y0,x0=0,x1=1920):      # window light on the floor, its own layer: it breathes when a cloud passes. The cracks run through it, they don't break it up
    yy,xx=np.mgrid[0:g.shape[0],0:g.shape[1]];v=g.max(2);dk=((v<96)|(v.astype(int)<cv2.GaussianBlur(v,(0,0),6).astype(int)-22)).astype(np.uint8);h=cv2.inpaint(g,cv2.dilate(dk,np.ones((3,3),np.uint8))*255,4,cv2.INPAINT_TELEA);h=cv2.bilateralFilter(h,15,22,7);lab=cv2.cvtColor(h,cv2.COLOR_BGR2LAB).astype(int);s=(yy>y0)&(xx>x0)&(xx<x1)&(lab[...,0]>163)&(lab[...,2]>135);s=cv2.morphologyEx(s.astype(np.uint8),cv2.MORPH_CLOSE,np.ones((3,3),np.uint8));s=cv2.morphologyEx(s,cv2.MORPH_OPEN,np.ones((3,3),np.uint8));n,l,st,_=cv2.connectedComponentsWithStats(s);s=np.isin(l,np.where(st[:,4]>40)[0])&(l>0)
    # the floor underneath: the same stones without the light on them
    lit=cv2.dilate(s.astype(np.uint8),np.ones((9,9),np.uint8))>0;f=g.astype(np.float32);base=np.median(g[(yy>y0+20)&(xx>x1-200)&(xx<x1)&(v>120)],0);k=np.where(lit&(v>110),1,0)[...,None];f=f*(1-k)+(base*(np.clip(.96+.04*(v[...,None]-190)/40.,.9,1.02)))*k;return s,f.clip(0,255).astype(np.uint8)
def calm(g):      # the painting has square noise in its soft shadows: smooth it away between the lines, so the shadows get clean edges
    for _ in range(3):g=cv2.bilateralFilter(g,33,13,15)
    return g
def fine(g,k,ct=22,dk=116):      # traced at three times the size, lines found by how they stand out from what is around them, so they stay whole and smooth when the camera goes close
    Z=3;G=cv2.resize(g,None,fx=Z,fy=Z,interpolation=cv2.INTER_CUBIC);v=cv2.GaussianBlur(G.max(2),(0,0),1.9);bh=cv2.morphologyEx(v,cv2.MORPH_CLOSE,cv2.getStructuringElement(2,(29,29))).astype(int)-v;im=((bh>ct)&(v<dk)|(v<54)).astype(np.uint8)
    n,l,s,_=cv2.connectedComponentsWithStats(im);im=(np.isin(l,np.where((s[:,4]>110)&(np.maximum(s[:,2],s[:,3])>16))[0])&(l>0)).astype(np.uint8);im=cv2.morphologyEx(im,cv2.MORPH_CLOSE,cv2.getStructuringElement(2,(5,5)))
    lo=lambda m:cv2.resize(m,None,fx=2/Z,fy=2/Z,interpolation=cv2.INTER_AREA);H=cv2.resize(g,None,fx=2,fy=2,interpolation=cv2.INTER_CUBIC);msk=cv2.dilate((lo(im*255)>40).astype(np.uint8),np.ones((5,5),np.uint8));H=cv2.inpaint(H,msk*255,4,cv2.INPAINT_TELEA);S=shapes(H,np.ones(H.shape[:2],bool),k,190,.8,2);dv=lambda Q,z:[[[round(x/z,2),round(y/z,2)] for x,y in q] for q in Q]
    return [[c,dv(Q,2)] for c,Q in S]+[['#1f1713',dv(bpoly(im,2,.6,30),Z)]]
def panes(Q,nx,ny,gx=.07,gy=.10):      # a window's light lying on the floor: four corners, then the bars left out
    Q=np.array(Q,float);P=lambda u,v:((1-u)*(1-v)*Q[0]+u*(1-v)*Q[1]+u*v*Q[2]+(1-u)*v*Q[3]);o=[]
    for i in range(nx):
        for j in range(ny):a,b,c,d=(i+gx)/nx,(i+1-gx)/nx,(j+gy)/ny,(j+1-gy)/ny;o.append([[round(float(x),1) for x in P(u,v)] for u,v in((a,c),(b,c),(b,d),(a,d))])
    return o
SUN=panes([(1012,769),(1236,773),(1196,789),(972,785)],4,2)+panes([(868,831),(1204,838),(1146,880),(796,863)],4,2)+panes([(652,932),(1168,948),(1076,1056),(490,1012)],4,3,.06,.08)
g=R('corridor');H,W=g.shape[:2];full=np.ones((H,W),bool);yy,xx=np.mgrid[0:H,0:W]
# the end wall is drawn separately (doors that open, a clock that can be set), so it goes in plain here
wall=pm((H,W),[(1050,470),(1100,420),(1270,420),(1318,470),(1350,560),(1352,752),(1012,752),(1012,560)]);G=g.copy()
G[pm((H,W),[(1128,426),(1238,426),(1238,532),(1128,532)])]=(143,158,166);G[pm((H,W),[(1048,528),(1320,528),(1320,562),(1048,562)])]=(143,158,166)
b=pm((H,W),[(1012,556),(1356,556),(1356,752),(1012,752)]);G[b&(yy<623)]=(143,158,166);G[b&(yy>=623)&(yy<733)]=(103,132,118);G[b&(yy>=733)]=(48,64,96)
s,F=sunlit(G,752,380,1260);bgsave('corridor',{'room':fine(calm(F),20)},sun=SUN)
g=R('stairs');bgsave('stairs',{'room':fine(calm(g),22)})
s,F=sunlit(R('wall'),975);bgsave('longwall',{'room':fine(calm(F),20)},sun=bpoly(s.astype(np.uint8),3,.5))
