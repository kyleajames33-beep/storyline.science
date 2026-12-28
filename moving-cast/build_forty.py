"""Number forty (Episode 2 scene 11): Snow's room by daylight with the shelf and his bottles taken out, the walls another colour, and a real window. The sash is traced from sets/street-day.png. python3 build_forty.py"""
from bg import *
src=open('build_room.py').read();src=src.replace("bgsave('snowroom',L);","").replace("L=dict(room=shapes(base,ALL,30,36,.45,3,ink=62),front=shapes(g,ket|logs,18,14,.4,3,ink=66))","").replace("bgsave('snowback',dict(room=shapes(d,ALL,28,40,.45,3,ink=66)))","").replace("cv2.imwrite('/tmp/main/dF/day.png',d);","")
exec(src);Z2=(H,W);P=lambda q:np.array(q,np.int32)
# the shelf goes: its corner is the back wall again, seen from the side
box=[(505,112),(905,112),(905,862),(505,862)];q=[(0,-66),(345,112),(345,862),(0,975)];M=cv2.getPerspectiveTransform(np.float32(box),np.float32(q));side=cv2.warpPerspective(d,M,(W,H),flags=cv2.INTER_CUBIC);k=np.linspace(.80,.93,345)[None,:,None];side[:,:345]=(side[:,:345]*k).astype(np.uint8)
floor=cv2.flip(d,1)[:, :];m=np.zeros(Z2,np.uint8);cv2.fillPoly(m,[P(q)],1);beam=np.zeros(Z2,np.uint8);cv2.fillPoly(beam,[P([(0,0),(130,0),(345,75),(345,112),(120,0)])],1)
shelf=np.zeros(Z2,np.uint8);cv2.fillPoly(shelf,[P([(150,190),(470,190),(480,960),(150,960)])],1)
s2=d.copy();back=np.zeros(Z2,np.uint8);cv2.rectangle(back,(345,112),(520,862),1,-1);s2[112:863,345:521]=d[112:863,569:745];s2=np.where((back>0)[...,None],s2,d)
f0=(m>0)&(beam==0);s2=np.where(f0[...,None],side,s2)
# the floor under it: the boards all run to one point, so the ones beside it stretched about that point carry on
KX=1.8;fsrc=cv2.warpAffine(d,np.float32([[KX,0,890*(1-KX)],[0,1,0]]),(W,H),flags=cv2.INTER_CUBIC);fl=np.zeros(Z2,np.uint8);cv2.fillPoly(fl,[P([(0,975),(345,862),(556,862),(470,1080),(0,1080)])],1);fl[(m>0)|(back>0)]=0;fk=cv2.GaussianBlur(fl.astype(np.float32),(0,0),3)[...,None]*(1-np.maximum(m,back))[...,None];s2=(s2*(1-fk)+np.clip(fsrc*.94,0,255)*fk).astype(np.uint8)
cv2.line(s2,(345,112),(345,862),(66,58,74),2,cv2.LINE_AA);cv2.line(s2,(0,975),(345,862),(30,30,34),4,cv2.LINE_AA);cv2.line(s2,(345,862),(540,862),(30,30,34),4,cv2.LINE_AA);d=s2.astype(np.uint8)
# his bottles leave the mantelpiece
m=np.zeros(Z2,np.uint8);cv2.fillPoly(m,[P([(1618,392),(1706,344),(1826,336),(1826,464),(1618,481)])],1);pt=d.copy();pt[336:484,1606:1836]=d[212:360,1540:1770];k=cv2.GaussianBlur(m.astype(np.float32),(0,0),5)[...,None];cap=np.zeros(Z2,np.uint8);cv2.fillPoly(cap,[P([(1448,495),(1832,463),(1832,560),(1448,560)])],1);k=k*(1-cap)[...,None];d=(d*(1-k)+pt*k).astype(np.uint8);cv2.line(d,(1600,482),(1830,463),(30,30,34),3,cv2.LINE_AA)
# another colour of limewash
lab=cv2.cvtColor(d,cv2.COLOR_BGR2LAB).astype(np.float32);wl=((lab[...,1]<129)&(lab[...,0]>70)).astype(np.uint8);yy,xx=np.mgrid[0:H,0:W];wl[(yy>640)&(xx>345)]=0;wl=cv2.GaussianBlur(cv2.morphologyEx(wl,cv2.MORPH_CLOSE,np.ones((9,9),np.uint8)).astype(np.float32),(0,0),2)
lab[...,1]+=wl*13;lab[...,2]+=wl*3;lab[...,0]*=1-.04*wl;d=cv2.cvtColor(lab.clip(0,255).astype(np.uint8),cv2.COLOR_LAB2BGR)
# the window
g=cv2.imread('/home/claude/w/masters/ep2/sets/street-day.png')[:,:,:3];C=lambda x,y:(1600+x/3,170+y/3);X0,Y0,SX,SY=400,118,1.70/3,1.5/3;T=lambda x,y:(X0+(x-160)*SX,Y0+(y-125)*SY)
A=np.float32([C(160,125),C(705,125),C(160,1095)]);B=np.float32([T(160,125),T(705,125),T(160,1095)]);big=cv2.warpAffine(g,cv2.getAffineTransform(A,B),(W,H),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE)
R=lambda x0,y0,x1,y1:P([T(x0,y0),T(x1,y0),T(x1,y1),T(x0,y1)]);fr=np.zeros(Z2,np.uint8);cv2.fillPoly(fr,[R(160,125,705,1095)],1);cv2.fillPoly(fr,[R(119,1095,786,1193)],1)
for c0,c1,rows in[((196,360,523),(333,495,650),((168,355),(385,580))),((190,347,511),(325,485,635),((634,821),(847,1038)))]:
    for a,b_ in zip(c0,c1):
        for y0,y1 in rows:cv2.fillPoly(fr,[R(a,y0,b_,y1)],0)
hole=np.zeros(Z2,np.uint8);cv2.fillPoly(hole,[R(170,135,695,1090)],1)
big=np.clip(big.astype(np.float32)*np.array([.96,1.02,1.08]),0,255).astype(np.uint8);cv2.imwrite('/tmp/main/dG/forty.png',np.where((fr>0)[...,None],big,d))
bgsave('forty',dict(room=shapes(d,hole==0,28,40,.45,3,ink=66),sash=shapes(big,fr>0,12,20,.4,3,ink=60)))
