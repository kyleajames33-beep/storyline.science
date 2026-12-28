# washing with plain water: Semmelweis's hands from depth/washing.png again (as in washp, same coordinates), but with the suds turned back into skin and each hand cut out by its own skin, so nothing of the coat comes along
from trace import *
F=1.5;A=lambda P:[(x*F,y*F) for x,y in P]
g=cv2.resize(rd('depth/washing.png'),None,fx=F,fy=F,interpolation=cv2.INTER_CUBIC);mx=g.max(2).astype(np.float32);G=(g*(.40+.60*np.clip((mx-50)/40,0,1))[...,None]).astype(np.uint8)
SK,SKS,LN='#fbc39c','#dd9270','#a8603f';hs=cv2.cvtColor(g,cv2.COLOR_BGR2HSV);h,s,v=(hs[...,i].astype(int) for i in range(3))
skin=(v>165)&(s>48)&(s<165)&((h<17)|(h>174));suds=(v>165)&(s<=62)
def hand(P,extra=None,cutout=None,r=12):
    m=pm(g.shape,A(P));sd=suds&m;q=G.copy();q=cv2.inpaint(q,cv2.dilate(sd.astype(np.uint8),np.ones((5,5),np.uint8))*255,5,cv2.INPAINT_TELEA);k=(skin|sd)&m
    if cutout is not None:k&=~pm(g.shape,A(cutout))
    if extra is not None:
        e=pm(g.shape,spline(A(extra)));q[e&~k]=hx(SK);k|=e
    k=cv2.morphologyEx(k.astype(np.uint8),cv2.MORPH_OPEN,np.ones((5,5),np.uint8));n,l,st,_=cv2.connectedComponentsWithStats(k);k=(l>0)&np.isin(l,[i for i in range(1,n) if st[i][4]>250]);k=cv2.morphologyEx(k.astype(np.uint8),cv2.MORPH_CLOSE,cv2.getStructuringElement(2,(17,17)))
    c,_=cv2.findContours(k,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE);c=max(c,key=cv2.contourArea);k=np.zeros_like(k);cv2.drawContours(k,[c],-1,1,-1);k=(cv2.GaussianBlur(k.astype(np.float32),(0,0),2)>.5).astype(np.uint8)
    R=cv2.dilate(k,cv2.getStructuringElement(2,(r*2-1,)*2));o=np.full_like(g,255);o[R>0]=hx(INK);in_=cv2.erode(k,np.ones((3,3),np.uint8))>0;o[in_]=q[in_];p=Pic(o,30);p.U=in_;p.X=(R>0)&~in_;return p
P={}
p=hand([(786,626),(836,626),(960,656),(1000,642),(1034,640),(1046,656),(1078,700),(1080,738),(1058,744),(1030,744),(1000,750),(960,732),(932,716),(850,712),(790,706),(780,668)],cutout=[(1046,640),(1120,640),(1120,700),(1084,690),(1062,664)]);P['hN']=p.trace([SK,SKS,LN],th=70,grow=2)
p=hand([(946,600),(1000,584),(1030,632),(1064,628),(1114,654),(1114,676),(1080,680),(1104,696),(1104,744),(1080,754),(1040,752),(1044,700),(1000,652),(954,644)],extra=[(956,628),(1000,606),(1050,640),(1086,664),(1096,706),(1092,738),(1060,744),(1036,732),(1000,690),(966,652)]);P['hF']=p.trace([SK,SKS,LN],th=70,grow=2)
save('wash5',P)
