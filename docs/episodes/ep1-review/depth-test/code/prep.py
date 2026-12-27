import sys;sys.path.insert(0,'/home/claude/w/depth')
import cv2,numpy as np,cut
cut.S='/home/claude/w/masters/ep1/depth/'
cut.HO.clear();cut.HO.update({'annanurse':[(822,685),(930,933)],'semmanna':[(697,755)],'crew3':[(1052,300),(238,550),(1498,517),(872,545)]})
for n in('annanurse','semmanna','crew3'):cut.HO[n+'-talk']=cut.HO[n]
for n in('annanurse','semmanna','crew3','podes','pod-empty'):cut.cut(n);(n!='pod-empty') and cut.cut(n+'-talk')
# doctor for the stairs
a=cv2.imread('/home/claude/w/masters/ep1/vienna/semm-wash.png');cv2.imwrite('/tmp/semmw.png',a);cut.S='/tmp/';cut.HO['semmw']=[(638,897),(690,922)];cut.cut('semmw')
# corridor and stairs, twice the size and crisp; hands of the clock at twenty to four
def big(n,f=None):
    a=cv2.imread('/home/claude/w/masters/ep1/'+n+'.png')[...,:3];a=cv2.resize(a,(1920,1080),interpolation=cv2.INTER_AREA) if a.shape[1]!=1920 else a;b=cv2.resize(a,(3840,2160),interpolation=cv2.INTER_LANCZOS4);b=cv2.bilateralFilter(b,7,14,3);b=cv2.addWeighted(b,1.7,cv2.GaussianBlur(b,(0,0),2.),-.7,0)
    if f:b=f(b)
    cv2.imwrite('cut/bg-'+n.split('/')[-1]+'.png',b)
def clock(b):
    # centre and size measured on the close-up (crop origin 940,330, scale 2.6)
    cx,cy=(940+624/2.6)*2,(330+385/2.6)*2;r=38/2.6*2
    face=np.percentile(b[int(cy-45):int(cy+45),int(cx-45):int(cx+45)].reshape(-1,3),72,axis=0);cv2.circle(b,(int(cx),int(cy)),int(62/2.6*2),tuple(float(v) for v in face),-1,cv2.LINE_AA)
    for h,l,w in((3+40/60,30,8),(8,46,5)):
        A=np.radians(h*30-90);q=(cx+np.cos(A)*l,cy+np.sin(A)*l);cv2.line(b,(int(cx*8),int(cy*8)),(int(q[0]*8),int(q[1]*8)),(26,28,32),w,cv2.LINE_AA,3)
    cv2.circle(b,(int(cx),int(cy)),6,(26,28,32),-1,cv2.LINE_AA);cv2.imwrite('/tmp/ck.jpg',b[int(cy-160):int(cy+160),int(cx-200):int(cx+200)]);return b
big('depth/corridor',clock);big('depth/stairs');big('sets/ward-bedside')
