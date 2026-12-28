"""The brewery yard (Episode 2 scene 4) as flat shapes. The painted steam is taken out so real steam can move; the sign hangs by itself; the near barrel and the near sacks can stand in front of people"""
from bg import *
import re
src=open('build_rooms_c.py').read();exec(src[src.index('def room('):src.index("g=R('kleinroom')")].replace('ALL','np.ones(g.shape[:2],bool)'))
def room2(col,ln,k,mn,dark=22,lo=13):      # colours from the lifted picture, lines from the picture as painted
    t=src[src.index('def room('):src.index("g=R('kleinroom')")].replace('ALL','np.ones(g.shape[:2],bool)').replace('def room(','def _r(').replace('gr=g.max(2)','gr=LN_.max(2)').replace('<44',f'<{dark}').replace('th*.55',str(lo));ns=dict(globals());ns['LN_']=ln;exec(t,ns);return ns['_r'](col,k,mn)
g=cv2.imread('/home/claude/w/masters/ep2/sets/brewery.png')[:,:,:3].astype(np.float32);H,W=g.shape[:2];Z=(H,W)
R_=[[(205,30),(330,30),(330,180),(350,310),(345,372),(285,372),(240,300),(205,200)],[(1395,370),(1420,280),(1500,120),(1560,60),(1650,60),(1660,130),(1580,240),(1470,330),(1420,400)],[(1445,450),(1560,450),(1550,540),(1490,580),(1450,575)],[(850,370),(1050,370),(1010,470),(960,560),(860,560)],[(1090,420),(1172,440),(1172,660),(1100,660)],[(745,590),(800,590),(800,690),(745,690)],[(880,570),(1000,570),(990,690),(880,690)]]
m=np.zeros(Z,bool)
for P in R_:m|=pm(Z,P)
f=cv2.GaussianBlur(m.astype(np.float32),(0,0),14);S_=np.array([150,168,182],np.float32);dk=cv2.GaussianBlur(cv2.erode(g.min(2),cv2.getStructuringElement(2,(23,23))),(0,0),7);a=np.clip((dk-14)/136,0,.8)*f
o=np.clip((g-a[...,None]*S_)/(1-a[...,None]),0,255).astype(np.uint8);L=cv2.cvtColor(o,cv2.COLOR_BGR2LAB).astype(np.float32);w=(~m).astype(np.float32);n_=cv2.GaussianBlur(w,(0,0),45)+1e-4;u=np.clip(a*4,0,1)
for i in(1,2):L[...,i]=L[...,i]*(1-u)+u*cv2.GaussianBlur(L[...,i]*w,(0,0),45)/n_
o=cv2.cvtColor(L.clip(0,255).astype(np.uint8),cv2.COLOR_LAB2BGR)
raw=o.copy()
# a flat cartoon needs its dark bricks to be seen: lift the shadows, keep the warm colours
v=o.max(2).astype(np.float32);k_=(255*(v/255)**.78+4)/np.maximum(v,1);o=np.clip(o*k_[...,None],0,255).astype(np.uint8);h=cv2.cvtColor(o,cv2.COLOR_BGR2HSV).astype(np.float32);h[...,1]*=1.12;o=cv2.cvtColor(h.clip(0,255).astype(np.uint8),cv2.COLOR_HSV2BGR)
# the flame comes out of its lantern
lp=pm(Z,[(1308,372),(1366,372),(1356,424),(1320,424)])
# the sign and its chains, and the wall behind them
sg=pm(Z,[(690,91),(1229,91),(1229,247),(690,247)]);ch=pm(Z,[(731,0),(752,0),(752,95),(731,95)])|pm(Z,[(1167,0),(1189,0),(1189,95),(1167,95)])
sgn=o.copy();b=o.copy();b[80:262,684:1236]=o[262:80:-1,684:1236][:182] if 0 else b[80:262,684:1236]
tile=o[0:78,760:1160];
for y in range(76,262,34):h=min(34,262-y);b[y:y+h,684:1236]=cv2.resize(o[8:42,762:1160],(552,34))[:h]
b[0:96,728:756]=o[0:96,770:798];b[0:96,1164:1192]=o[0:96,1120:1148]
def ov(P,k=14):      # a thing cut out of the painting, as its own layer
    q=pm(Z,P);x0,y0=np.array(P).min(0)-8;x1,y1=np.array(P).max(0)+8;x0,y0=max(0,x0),max(0,y0);return q,(x0,y0,x1,y1)
def layer(src,q,k):
    C=shapes(src,q,k,40,.6,3,ink=70);return C
sL=layer(sgn,sg,20);cL=layer(sgn,ch,6)
bar=pm(Z,[(-2,776),(28,772),(90,773),(128,781),(134,792),(147,850),(151,900),(148,960),(137,1012),(120,1027),(70,1033),(10,1032),(-2,1026)])
sack=pm(Z,[(1702,798),(1724,792),(1748,797),(1744,816),(1750,832),(1754,826),(1922,818),(1922,972),(1830,976),(1752,944),(1734,960),(1690,960),(1632,936),(1628,912),(1650,868),(1680,832),(1712,820)])
rl=raw.copy();rl[80:262,684:1236]=60;rl[0:96,728:756]=raw[0:96,770:798];rl[0:96,1164:1192]=raw[0:96,1120:1148];rm=room2(b,rl,34,40)
bgsave('brewery',{'room':rm,'sign':sL,'chain':cL,'barrel':layer(o,bar,14),'sack':layer(o,sack,14)})
