"""The back step at night (Episode 3, scene 9): backstep-close.png (two people sitting) and backstep.png (from the yard). Everything that stands still is 'land', leaves swing on their own, stars twinkle, the moon and a cloud are drawn live. python3 build_backstep.py"""
from bg import *
from build_yard2 import fine
SC=1920/1672
def go(name,f,up,trunk,moon,hill,sway,solid):
    g=cv2.imread('/home/claude/w/masters/ep3/sets/'+f+'.png');g=cv2.resize(g,(1920,1081),interpolation=cv2.INTER_CUBIC)[:1080];H,W=g.shape[:2];yy,xx=np.mgrid[0:H,0:W];a=g.astype(int);B,G_,R=a[...,0],a[...,1],a[...,2];P=lambda p:pm((H,W),[(x*SC,y*SC) for x,y in p])
    # the sky is the only strong blue; the hills are darker blue, below the hill line
    nav=(B>58)&(B-R>40)&(B-G_>18);hl=np.interp(np.arange(W),[x*SC for x,_ in hill],[y*SC for _,y in hill]);open_=P(up)
    sky=np.zeros((H,3),np.float32);last=None
    for y in range(H):
        v=g[y][nav[y]&open_[y]&(y<hl)];last=np.median(v,0) if len(v)>30 else last
        sky[y]=last if last is not None else (90,40,8)
    for y in range(H-1,-1,-1):
        if last is None:sky[y]=(90,40,8)
    sky=cv2.GaussianBlur(sky[:,None],(1,61),0)[:,0]
    mx,my,mr=[v*SC for v in moon];md=np.hypot(xx-mx,yy-my)
    area=open_&(yy<hl);d=np.abs(g.astype(np.float32)-sky[:,None]).max(2)
    # stars
    st=((g.min(2)>95)&area&(md>mr*2.2)&~P(trunk)).astype(np.uint8);n,l,s,c=cv2.connectedComponentsWithStats(st);stars=[[round(float(c[i][0]),1),round(float(c[i][1]),1),round(float(np.sqrt(s[i,4]/3.14)),2)] for i in range(1,n) if 2<=s[i,4]<70]
    green=(G_-B>10)&(G_>R*.88)&(a.max(2)>40);dark=a.max(2)<46;SO=np.zeros((H,W),bool)
    for q in solid:SO|=P(q)
    SO=SO&(d>20)&area;SO=cv2.morphologyEx(SO.astype(np.uint8),cv2.MORPH_CLOSE,np.ones((7,7),np.uint8))>0
    T=P(trunk);tr=(T&~green&(R>74)&(R>B-4)&area).astype(np.uint8);tr=cv2.morphologyEx(tr,cv2.MORPH_OPEN,np.ones((3,3),np.uint8));n,l,s,c=cv2.connectedComponentsWithStats(tr);k=s[:,4]>150;k[0]=0;tr=k[l]
    wood=tr|(cv2.dilate(tr.astype(np.uint8),cv2.getStructuringElement(2,(13,13)))>0)&T&(d>24)&~cv2.morphologyEx(green.astype(np.uint8),cv2.MORPH_OPEN,np.ones((5,5),np.uint8)).astype(bool)
    wood=cv2.morphologyEx(wood.astype(np.uint8),cv2.MORPH_CLOSE,np.ones((5,5),np.uint8))>0
    lf=area&(md>mr*1.6)&((d>26)|dark)&~tr&~SO&~st.astype(bool)
    lf=cv2.morphologyEx(lf.astype(np.uint8),cv2.MORPH_OPEN,np.ones((3,3),np.uint8));n,l,s,c=cv2.connectedComponentsWithStats(lf);core=cv2.morphologyEx(green.astype(np.uint8),cv2.MORPH_OPEN,np.ones((7,7),np.uint8))>0;gc=np.bincount(l[core],minlength=n);k=(s[:,4]>60)&(gc>30);k[0]=0;leaf=k[l]
    near=cv2.dilate((core&area).astype(np.uint8),cv2.getStructuringElement(2,(15,15)))>0;leaf&=near;leaf=cv2.dilate(leaf.astype(np.uint8),np.ones((3,3),np.uint8))>0;leaf&=area
    land=~(open_&(yy<hl))|wood|SO
    h=(~land).astype(np.uint8);n,l,s,c=cv2.connectedComponentsWithStats(h,connectivity=4);land|=(s[:,4]<60)[l];n,l,s,c=cv2.connectedComponentsWithStats(land.astype(np.uint8));k=s[:,4]>900;k[0]=0;land=k[l];cream=tr
    G=g.copy();G=cv2.inpaint(G,((leaf&T&~cream)*255).astype(np.uint8),5,cv2.INPAINT_TELEA)
    dbg=G.copy();dbg[~land]=(255,0,255);dbg[leaf]=(0,255,0);cv2.imwrite('/tmp/main/bs-'+name+'.jpg',cv2.resize(dbg,None,fx=.6,fy=.6,interpolation=cv2.INTER_AREA))
    m=md<mr*1.03
    bgsave(name,{'land':fine(G,land,40,merge=9),'leaf':fine(g,leaf,7,40,0,merge=5),'moon':fine(g,m,4,30,0)},stars=stars,moon=[round(mx,1),round(my,1),round(mr,1)],sky=[['%.4f'%(y/1080),'rgb(%d,%d,%d)'%tuple(int(v) for v in sky[y][::-1])] for y in range(0,700,25)],sway=[[round(v*SC,1) if i<4 else v for i,v in enumerate(q)] for q in sway]);print(len(stars),'stars')
import sys
if 'wide' not in sys.argv:go('bstepc','backstep-close',[(0,0),(567,0),(567,520),(0,520)],[(0,56),(50,74),(66,190),(90,150),(112,120),(108,0),(180,0),(156,90),(200,56),(230,0),(290,0),(240,70),(306,50),(312,78),(250,130),(186,170),(150,240),(100,330),(84,480),(0,480),(0,420),(20,300),(66,235),(50,170),(0,100)],(450.5,136.5,34.5),[(0,384),(60,374),(130,380),(200,392),(330,394),(400,404),(480,394),(567,383)],[[0,95,672,600,5,16],[175,262,650,598,5,14],[392,482,592,540,4,16]],[[(128,322),(134,300),(240,286),(342,298),(348,314),(348,420),(128,420)],[(390,372),(398,336),(430,314),(500,314),(530,370),(500,392),(480,420),(430,420),(390,404)]])
if 'close' not in sys.argv:go('bstepw','backstep',[(0,0),(780,0),(740,46),(742,72),(792,104),(792,560),(0,560)],[(0,84),(56,90),(66,180),(96,240),(120,170),(126,130),(140,0),(200,0),(180,110),(214,60),(230,0),(310,0),(262,72),(332,48),(338,78),(300,128),(214,196),(156,300),(110,420),(96,560),(0,560),(0,480),(30,360),(80,270),(50,190),(0,110)],(503,164,28.5),[(0,384),(50,384),(140,400),(370,410),(440,420),(540,418),(640,396),(740,380),(792,386)],[[0,106,752,672,5,16],[166,268,722,660,5,14],[420,502,644,592,4,14]],[[(132,336),(142,324),(250,314),(370,328),(372,430),(132,430)],[(422,378),(436,342),(500,330),(582,384),(566,406),(530,440),(470,440),(422,404)]])
