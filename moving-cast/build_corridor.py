# the hospital corridor, the stairs and the long wall, as flat shapes
from bg import *
R=lambda n:cv2.imread(f'/home/claude/w/masters/ep1/depth/{n}-flat.png')
def sunlit(g,y0,x0=0,x1=1920):      # window light on the floor, its own layer: it breathes when a cloud passes
    yy,xx=np.mgrid[0:g.shape[0],0:g.shape[1]];lab=cv2.cvtColor(g,cv2.COLOR_BGR2LAB).astype(int);s=(yy>y0)&(xx>x0)&(xx<x1)&(lab[...,0]>172)&(lab[...,2]>139);s=cv2.morphologyEx(s.astype(np.uint8),cv2.MORPH_OPEN,np.ones((3,3),np.uint8));n,l,st,_=cv2.connectedComponentsWithStats(s);s=np.isin(l,np.where(st[:,4]>60)[0])&(l>0);return s,cv2.inpaint(g,cv2.dilate(s.astype(np.uint8),np.ones((7,7),np.uint8))*255,5,cv2.INPAINT_TELEA)
def fine(g,k):      # traced at twice the size, so lines stay smooth when the camera goes close
    G=cv2.resize(g,None,fx=2,fy=2,interpolation=cv2.INTER_CUBIC);return [[c,[[[round(x/2,2),round(y/2,2)] for x,y in q] for q in Q]] for c,Q in shapes(G,np.ones(G.shape[:2],bool),k,130,.8,2,ink=84)]
g=R('corridor');H,W=g.shape[:2];full=np.ones((H,W),bool);yy,xx=np.mgrid[0:H,0:W]
# the end wall is drawn separately (doors that open, a clock that can be set), so it goes in plain here
wall=pm((H,W),[(1050,470),(1100,420),(1270,420),(1318,470),(1350,560),(1352,752),(1012,752),(1012,560)]);G=g.copy()
G[pm((H,W),[(1128,426),(1238,426),(1238,532),(1128,532)])]=(143,158,166);G[pm((H,W),[(1048,528),(1320,528),(1320,562),(1048,562)])]=(143,158,166)
b=pm((H,W),[(1012,556),(1356,556),(1356,752),(1012,752)]);G[b&(yy<623)]=(143,158,166);G[b&(yy>=623)&(yy<733)]=(103,132,118);G[b&(yy>=733)]=(48,64,96)
s,F=sunlit(G,752,380,1260);bgsave('corridor',{'room':fine(F,20)},sun=bpoly(s.astype(np.uint8),3,.5))
g=R('stairs');bgsave('stairs',{'room':fine(g,22)})
s,F=sunlit(R('wall'),975);bgsave('longwall',{'room':fine(F,20)},sun=bpoly(s.astype(np.uint8),3,.5))
