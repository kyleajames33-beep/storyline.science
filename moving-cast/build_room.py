# Doctor Snow's room (masters/ep2/sets/room.png) as flat layers, 1920x1080. snowroom: his wall with the street plan, fire and lamp. snowback: the opposite wall in April daylight (fire out, no plan), for the copper door
from bg import *
g=cv2.imread('/home/claude/w/masters/ep2/sets/room.png');H,W=g.shape[:2];ALL=np.ones((H,W),bool)
Z=lambda P:[(90+x/2,560+y/2) for x,y in P]
hsv=cv2.cvtColor(g,cv2.COLOR_BGR2HSV);h_,s_,v_=[hsv[...,i].astype(int) for i in range(3)]
def comp(m,mn=60):n,l,s,_=cv2.connectedComponentsWithStats(m.astype(np.uint8));return np.isin(l,[i for i in range(1,n) if s[i,4]>=mn])
def fillh(m):c,_=cv2.findContours(m.astype(np.uint8),cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE);f=np.zeros(m.shape,np.uint8);cv2.drawContours(f,c,-1,1,-1);return f>0
kz=pm((H,W),Z([(340,116),(392,120),(396,170),(378,205),(376,248),(402,246),(404,272),(436,274),(452,330),(448,368),(458,398),(478,356),(518,354),(492,446),(466,474),(444,512),(296,512),(278,440),(286,388),(306,372),(296,316),(326,272),(340,258),(346,200),(340,160)]))
ket=fillh(comp(cv2.morphologyEx((kz&((v_<100)|(s_<95))).astype(np.uint8),cv2.MORPH_CLOSE,np.ones((5,5),np.uint8))>0,40))
hole=pm((H,W),Z([(322,296),(372,286),(424,296),(434,340),(424,362),(392,350),(384,334),(364,334),(350,350),(322,374),(312,332)]))&(s_>95)&(v_>48);ket&=~cv2.morphologyEx(hole.astype(np.uint8),cv2.MORPH_OPEN,np.ones((3,3),np.uint8)).astype(bool)
logs=pm((H,W),Z([(205,664),(212,634),(238,620),(262,597),(294,602),(294,624),(310,634),(306,610),(316,596),(338,596),(350,612),(346,636),(384,642),(386,618),(470,596),(480,618),(486,634),(484,572),(480,556),(490,540),(508,540),(518,556),(510,576),(512,646),(540,676),(544,694),(520,690),(498,668),(488,714),(462,714),(470,684),(380,724),(390,748),(376,766),(344,726),(312,786),(280,786),(300,740),(206,716)]))
fl=pm((H,W),Z([(206,250),(300,250),(300,505),(452,508),(456,600),(480,640),(470,650),(206,700)]))&(v_>150)&(s_>95)&~ket&~logs
fl=cv2.dilate(fl.astype(np.uint8),np.ones((5,5),np.uint8))>0
def nofire(q):
    m=((fl|ket|logs)&pm((H,W),Z([(206,40),(528,40),(528,700),(206,730)]))).astype(np.uint8);q=q.copy();q=cv2.inpaint(q,cv2.dilate(m,np.ones((5,5),np.uint8)),5,cv2.INPAINT_TELEA);q[pm((H,W),Z([(207,300),(528,300),(528,640),(207,690)]))&m.astype(bool)]=(38,66,112);b=cv2.GaussianBlur(q,(0,0),16);k=cv2.GaussianBlur(m.astype(np.float32),(0,0),3)[...,None];return (q*(1-k)+b*k).astype(np.uint8)
base=nofire(g)
# the lamp's own flame is drawn by code
lf=pm((H,W),[(1790,318),(1818,318),(1822,356),(1786,356)])&(v_>235);base=cv2.inpaint(base,cv2.dilate(lf.astype(np.uint8),np.ones((5,5),np.uint8)),3,cv2.INPAINT_TELEA)
L=dict(room=shapes(base,ALL,30,36,.45,3,ink=62),front=shapes(g,ket|logs,18,14,.4,3,ink=66))
bgsave('snowroom',L);cv2.imwrite('/tmp/main/dF/base.png',base)
# ---- the other wall, by day
def lowfill(q,x0,y0,x1,y1,f=34):
    q=q.copy();r=70;R=q[y0-f:y1+f,x1+6:x1+r].reshape(y1-y0+2*f,-1,3);c=np.median(R,1).astype(np.float32);top=np.median(q[118:166,700:1240].reshape(-1,3),0).astype(np.float32);u=np.clip((np.arange(len(c))/170.),0,1)[:,None];c=top*(1-u)+c*u;c=cv2.GaussianBlur(c[None],(0,0),30)[0]
    F=np.repeat(c[:,None],x1-x0+2*f,1);m=np.zeros(F.shape[:2],np.float32);m[f-8:-f+8,f-8:-f+8]=1;m=np.clip(cv2.GaussianBlur(m,(0,0),f/3.2)*1.0,0,1)[...,None];o=q[y0-f:y1+f,x0-f:x1+f].astype(np.float32);hard=np.zeros(m.shape,np.float32);hard[f-4:-f+4,f-4:-f+4]=1;m=np.maximum(m,hard)
    q[y0-f:y1+f,x0-f:x1+f]=(o*(1-m)+F*m).clip(0,255).astype(np.uint8);return q
d=nofire(g);yb=d[395:628,500:640].astype(np.float32);tg=np.median(d[395:628,1310:1440].reshape(-1,3),0).astype(np.float32);k9=np.zeros((H,W),np.float32);k9[395:628,560:660]=1;k9=cv2.GaussianBlur(k9,(0,0),5)[...,None];low=cv2.GaussianBlur(d,(0,0),40).astype(np.float32);d=(d+(tg-low)*k9*.9).clip(0,255).astype(np.uint8)
d=lowfill(d,612,172,1306,600)
# blotches of older paint, borrowed from the side walls
def lend(q,sx,sy,w,h,dx,dy,k=.8):
    s=g[sy:sy+h,sx:sx+w].astype(np.float32);s=s-cv2.GaussianBlur(s,(0,0),60)+cv2.GaussianBlur(q[dy:dy+h,dx:dx+w].astype(np.float32),(0,0),40);m=np.zeros((h,w),np.float32);cv2.ellipse(m,(w//2,h//2),(int(w*.40),int(h*.38)),0,0,360,1,-1);m=cv2.GaussianBlur(m,(0,0),16)[...,None]*k;q[dy:dy+h,dx:dx+w]=(q[dy:dy+h,dx:dx+w]*(1-m)+s*m).clip(0,255).astype(np.uint8)
lend(d,1300,360,180,250,1090,330);lend(d,100,20,330,230,650,200);lend(d,490,120,130,300,900,250,.7);lend(d,1300,360,180,250,545,372,.95);lend(d,130,30,300,220,1000,150)
# daylight: the orange of fire and lamp goes, everything lifts
lab=cv2.cvtColor(d,cv2.COLOR_BGR2LAB).astype(np.float32);yy,xx=np.mgrid[0:H,0:W];fz=np.exp(-(((xx-300)/330.)**2+((yy-820)/260.)**2));lz=np.exp(-(((xx-1800)/300.)**2+((yy-330)/260.)**2));k=np.clip(np.maximum(fz,lz)*1.25,0,1)
lab[...,1]=128+(lab[...,1]-128)*(1-.42*k);lab[...,2]=128+(lab[...,2]-128)*(1-.45*k)-5*k;lab[...,0]*=(1-.26*k)
lab[...,0]=255*np.clip(lab[...,0]/255,0,1)**.80;d=cv2.cvtColor(lab.clip(0,255).astype(np.uint8),cv2.COLOR_LAB2BGR)
glass=pm((H,W),[(1782,250),(1826,250),(1834,320),(1820,362),(1788,362),(1774,320)]);d[glass]=(cv2.GaussianBlur(d,(0,0),7)[glass]*np.array([.98,.90,.82])).astype(np.uint8);cv2.polylines(d,[np.array([(1784,250),(1779,290),(1776,322),(1790,360)],np.int32)],False,(176,184,176),2,cv2.LINE_AA)
fb=pm((H,W),Z([(207,42),(528,42),(528,660),(207,790)])); d[fb]=(d[fb]*np.array([.62,.60,.62])).astype(np.uint8)
d=cv2.flip(d,1);cv2.imwrite('/tmp/main/dF/day.png',d);bgsave('snowback',dict(room=shapes(d,ALL,28,40,.45,3,ink=66)))
