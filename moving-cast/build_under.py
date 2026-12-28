"""Under Broad Street (Episode 2 scenes 12 and 13), from masters/ep2/sets/under.png. Layers: room (pit empty, well drained lower), sludge, front (the broken front of the pit, so someone can stand behind it).
The water in the well sits lower than painted, so the seep can drip into it. The water, the drips and the flow are drawn by sL12.js"""
from bg import *
g=cv2.imread('/home/claude/w/masters/ep2/sets/under.png')[:,:,:3].copy();H,W=g.shape[:2];Z=(H,W)
def fine(g,mask,k,mn=110,ink=78,z=2):
    G=cv2.resize(g,None,fx=z,fy=z,interpolation=cv2.INTER_CUBIC);M=cv2.resize(mask.astype(np.uint8),None,fx=z,fy=z,interpolation=cv2.INTER_LINEAR)>0
    return [[c,[[[round(x/z,2),round(y/z,2)] for x,y in q] for q in Q]] for c,Q in shapes(G,M,k,mn,.8,2,ink=ink)]
# a flat cartoon needs its shadows to be seen
def lift(a,p=.80,add=4,sat=1.1):
    v=a.max(2).astype(np.float32);k=(255*(v/255)**p+add)/np.maximum(v,1);a=np.clip(a*k[...,None],0,255).astype(np.uint8);h=cv2.cvtColor(a,cv2.COLOR_BGR2HSV).astype(np.float32);h[...,1]=(h[...,1]*sat).clip(0,255);return cv2.cvtColor(h.astype(np.uint8),cv2.COLOR_HSV2BGR)
SL=pm(Z,[(328,630),(352,614),(400,602),(450,587),(500,587),(550,583),(610,587),(640,587),(651,572),(660,585),(690,597),(742,606),(742,700),(700,790),(650,840),(600,880),(566,888),(440,888),(400,860),(366,810),(338,750),(328,690)])
FR=pm(Z,[(256,498),(302,502),(333,533),(333,690),(343,702),(348,722),(362,744),(367,765),(382,775),(387,800),(410,814),(414,840),(446,852),(449,876),(520,880),(558,882),(560,852),(608,848),(608,818),(643,810),(643,777),(660,768),(660,743),(688,733),(682,700),(680,676),(690,664),(688,640),(710,630),(710,604),(727,597),(727,568),(732,530),(778,518),(800,503),(828,497),(852,497),(854,790),(842,806),(806,862),(782,882),(700,908),(600,934),(520,936),(400,928),(300,888),(262,822)])
sl=g.copy()
# the empty pit: the bricks of the back wall carry on down, darker. pieces run into each other over a few rows, so no seam shows
def run(dst,src,y,k=1.,f=18):
    h=len(src);a=np.ones(h,np.float32);a[:f]=np.linspace(0,1,f);r=dst[y:y+h].astype(np.float32);dst[y:y+h]=(r*(1-a)[:,None,None]+src.astype(np.float32)*np.array(k,np.float32).reshape(-1,1,1)*a[:,None,None]).clip(0,255).astype(np.uint8)
b=g.copy();q=b[:,300:745].copy();n=g[:,300:745];run(q,n[462:584],572,np.linspace(.95,.80,122));run(q,n[462:584],676,np.linspace(.80,.62,122));run(q,n[462:584],780,np.linspace(.62,.5,122));m=SL&~FR;t=b.copy();t[:,300:745]=q;b[m]=t[m]
# the well: water lower down
q=g[:,1237:1552].copy();n=q.copy();run(q,n[478:592],586);run(q,n[478:592],686);run(q,n[572:692],782);run(q,n[640:692],880)
q[690:912,1396-1237:1438-1237]=n[640:641,1396-1237:1438-1237];q[588:690,1396-1237:1438-1237]=n[588:690,1396-1237:1438-1237];b[:912,1237:1552]=q[:912];b[:398,1237:1552]=g[:398,1237:1552]
# no old water line left on the bricks
w=np.zeros(Z,bool);w[700:906,1222:1246]=1;w[700:906,1544:1566]=1;w&=(b[...,0].astype(int)-b[...,2]>14);b=cv2.inpaint(b,cv2.dilate(w.astype(np.uint8),np.ones((3,3),np.uint8))*255,4,cv2.INPAINT_TELEA)
G=lift(b);S_=lift(sl);F_=lift(g)
# behind the pump the street is pale already: leave it as painted
G[:400]=cv2.addWeighted(g[:400],.5,G[:400],.5,0)
full=np.ones(Z,bool)
L={'room':fine(G,full,34),'sludge':fine(S_,SL,14),'front':fine(F_,FR,16)}
bgsave('under',L)
