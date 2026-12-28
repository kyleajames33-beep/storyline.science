"""Scene 13's places: the Thames in the summer of 1858 (the painted smoke and stink taken out, so they can move), the new sewer, and Whitehead's room years later (Snow's room without the plan)"""
from bg import *
import sys
D2='/home/claude/w/masters/ep2/sets/'
def fine(g,mask,k,mn=110,ink=78,z=2):
    G=cv2.resize(g,None,fx=z,fy=z,interpolation=cv2.INTER_CUBIC);M=cv2.resize(mask.astype(np.uint8),None,fx=z,fy=z,interpolation=cv2.INTER_LINEAR)>0
    return [[c,[[[round(x/z,2),round(y/z,2)] for x,y in q] for q in Q]] for c,Q in shapes(G,M,k,mn,.8,2,ink=ink)]
A=sys.argv[1:] or ['river','tunnel','oldroom']
if 'river' in A:
    g=cv2.imread(D2+'river.png')[:,:,:3].copy();H,W=g.shape[:2];Z=(H,W);yy,xx=np.mgrid[0:H,0:W]
    def move(q,box,dx,f=26):      # the same rows from further along
        x0,y0,x1,y1=box;m=np.zeros(Z,np.float32);m[y0:y1,x0:x1]=1;m=cv2.GaussianBlur(m,(0,0),f/2.4)[...,None];s=np.roll(q,-dx,1);return (q*(1-m)+s*m).clip(0,255).astype(np.uint8)
    g=move(g,(345,498,700,585),420);g=move(g,(330,560,700,612),380);g=move(g,(480,400,660,500),0)
    g=move(g,(1340,505,1870,640),-560);g=move(g,(1360,500,1560,560),-520)
    # smoke out of the sky
    m=np.zeros(Z,np.uint8)
    for P in([(350,310),(400,240),(470,170),(600,150),(640,220),(560,270),(440,290),(372,322)],[(1450,290),(1480,220),(1600,160),(1660,200),(1640,260),(1520,250),(1470,300)],[(1716,244),(1730,190),(1800,120),(1925,70),(1925,220),(1850,230),(1790,286),(1770,290),(1780,240),(1748,244)],[(1630,300),(1690,250),(1700,280),(1650,315)],[(100,360),(140,345),(170,362),(120,372)]):cv2.fillPoly(m,[np.array(P,np.int32)],1)
    keep=(g.max(2)<118)&(yy>244);sm_=cv2.GaussianBlur(np.where(m[...,None]>0,0,g).astype(np.float32),(0,0),46)/(cv2.GaussianBlur((m==0).astype(np.float32),(0,0),46)[...,None]+1e-3);k=cv2.GaussianBlur(m.astype(np.float32),(0,0),5)[...,None]*(~keep)[...,None];g=(g*(1-k)+sm_*k).clip(0,255).astype(np.uint8)
    bgsave('river',{'room':fine(g,np.ones(Z,bool),36)})
if 'tunnel' in A:
    g=cv2.imread(D2+'tunnel.png')[:,:,:3].copy();v=g.max(2).astype(np.float32);k=(255*(v/255)**.84+4)/np.maximum(v,1);g=np.clip(g*k[...,None],0,255).astype(np.uint8)
    # the flames are drawn by code
    m=np.zeros(g.shape[:2],np.uint8);cv2.ellipse(m,(423,488),(12,24),0,0,360,1,-1);cv2.ellipse(m,(837,556),(7,12),0,0,360,1,-1);bgsave('tunnel',{'room':fine(g,np.ones(g.shape[:2],bool),34)})
if 'oldroom' in A:
    src=open('build_room.py').read();src=src[:src.index('# daylight')];src=src.replace("bgsave('snowroom',L);","").replace("L=dict(room=shapes(base,ALL,30,36,.45,3,ink=62),front=shapes(g,ket|logs,18,14,.4,3,ink=66))","")
    exec(src);lab=cv2.cvtColor(d,cv2.COLOR_BGR2LAB).astype(np.float32);wall=(lab[...,1]<128).astype(np.float32);wall=cv2.GaussianBlur(wall,(0,0),2)
    lab[...,1]+=7*wall;lab[...,2]+=9*wall;lab[...,0]=255*np.clip(lab[...,0]/255,0,1)**.92;d=cv2.cvtColor(lab.clip(0,255).astype(np.uint8),cv2.COLOR_LAB2BGR);bgsave('oldroom',dict(room=shapes(d,ALL,30,36,.45,3,ink=62)))
