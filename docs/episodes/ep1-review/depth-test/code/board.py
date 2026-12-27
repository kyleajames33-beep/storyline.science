"""the other wall: every month, one chalk mark for every mother"""
import cv2,numpy as np
from PIL import Image,ImageDraw,ImageFont
CUT='/home/claude/w/ep1d/cut/';FT='/home/claude/w/depth/font/homemade-apple.ttf'
MON=[('Sept',39),('Oct',38),('Nov',32),('Dec',16),('Jan',10),('Feb',6),('March',11),('April',57)]
r=np.random.default_rng(7)
def noise(h,w,c,seed):
    q=np.random.default_rng(seed).random((max(2,h//c),max(2,w//c))).astype(np.float32);return cv2.resize(q,(w,h),interpolation=cv2.INTER_CUBIC)
BW,BH=2960,1800;FR=92;CW=(BW-2*FR-60)/8   # board, frame, column
def poly(im,P,w,c=255,close=False):cv2.polylines(im,[np.round(np.array(P)*8).astype(np.int32)],close,c,w,cv2.LINE_AA,3)
def stroke(L,a,b,w,wob=2.2):
    n=9 if np.hypot(b[0]-a[0],b[1]-a[1])>200 else 4;a=np.array(a,float);b=np.array(b,float);d=(b-a);q=np.array([-d[1],d[0]])/max(1,np.hypot(*d));P=[a+d*i/(n-1)+q*r.normal(0,wob) for i in range(n)];poly(L,P,w)
def make():
    n=noise(BH,BW,240,1)*.6+noise(BH,BW,60,2)*.3+noise(BH,BW,14,3)*.1;b=np.float32([54,58,50])[None,None]*(1.+0*n[...,None])   # slate
    # old rubbed-out chalk
    sm=np.zeros((BH,BW),np.uint8)
    for _ in range(26):
        x,y=r.integers(200,BW-200),r.integers(520,BH-200);cv2.ellipse(sm,(int(x),int(y)),(int(r.integers(120,330)),int(r.integers(26,60))),float(r.integers(-25,25)),0,360,int(r.integers(18,40)),-1,cv2.LINE_AA)
    b+=(cv2.GaussianBlur((sm>0).astype(np.uint8)*255,(0,0),1.5)/255.)[...,None]*np.float32([7,8,8])
    L=np.zeros((BH,BW),np.uint8)
    y0=FR+34
    for i in range(1,8):stroke(L,(FR+30+CW*i,y0),(FR+30+CW*i,BH-FR-40),5,1.6)
    stroke(L,(FR+40,y0+236),(BW-FR-40,y0+232),7,1.8)
    pil=Image.fromarray(L);d=ImageDraw.Draw(pil);fm=ImageFont.truetype(FT,74);fn=ImageFont.truetype(FT,122)
    for i,(m,k) in enumerate(MON):
        cx=FR+30+CW*(i+.5);w=d.textlength(m,font=fm);bb=d.textbbox((0,0),m,font=fm);d.text((cx-w/2,y0+118-(bb[1]+bb[3])/2),m,font=fm,fill=235)
        t=str(k);bb=d.textbbox((0,0),t,font=fn);d.text((cx-(bb[0]+bb[2])/2,y0+350-(bb[1]+bb[3])/2),t,font=fn,fill=255)
    L=np.array(pil);L=cv2.dilate(L,np.ones((3,3),np.uint8))
    for i,(m,k) in enumerate(MON):
        x0=FR+30+CW*i+34;gw=(CW-68)/2;g=0
        while k>0:
            q=min(5,k);k-=q;gx=x0+(g%2)*(gw+4);gy=y0+500+(g//2)*158;s=(gw-34)/4.
            for j in range(min(q,4)):stroke(L,(gx+16+s*j+r.normal(0,2),gy+r.normal(0,5)),(gx+14+s*j+r.normal(0,3),gy+104+r.normal(0,6)),8,.9)
            if q==5:stroke(L,(gx-6,gy+84+r.normal(0,5)),(gx+gw-10,gy+22+r.normal(0,5)),8,1.)
            g+=1
    gr=noise(BH,BW,3,9);a=(L/255.)*np.clip(.80+.5*gr,0,1)
    b=b*(1-a[...,None])+np.float32([222,236,238])*a[...,None]
    # wooden frame, inked like the paintings
    e=np.zeros((BH,BW),np.float32);wood=cv2.resize(np.random.default_rng(4).random((BH//9,7)).astype(np.float32),(BW,BH),interpolation=cv2.INTER_CUBIC);wv=cv2.resize(np.random.default_rng(5).random((5,BW//9)).astype(np.float32),(BW,BH),interpolation=cv2.INTER_CUBIC);top=np.zeros((BH,BW),np.uint8)
    for pts in([(0,0),(BW,0),(BW-FR,FR),(FR,FR)],[(0,BH),(BW,BH),(BW-FR,BH-FR),(FR,BH-FR)]):cv2.fillPoly(top,[np.int32(pts)],255)
    side=np.full((BH,BW),255,np.uint8);side[FR:BH-FR,FR:BW-FR]=0;side[top>0]=0
    for m,g,c in((top,wood,(44,66,98)),(side,wv,(38,58,88))):
        q=np.float32(c)[None,None]*(1.+0*g[...,None]);b=np.where((m>0)[...,None],q,b)
    b[BH-FR:BH]*=.86;sh=np.zeros((BH,BW),np.uint8);cv2.rectangle(sh,(FR,FR),(BW-FR,FR+34),255,-1);cv2.rectangle(sh,(FR,FR),(FR+22,BH-FR),255,-1);b*=1-.30*cv2.GaussianBlur(sh,(0,0),1.2)[...,None]/255
    ink=np.zeros((BH,BW),np.uint8)
    poly(ink,[(5,5),(BW-6,5),(BW-6,BH-6),(5,BH-6)],12,close=True);poly(ink,[(FR,FR),(BW-FR,FR),(BW-FR,BH-FR),(FR,BH-FR)],9,close=True)
    for p,q in(((5,5),(FR,FR)),((BW-6,5),(BW-FR,FR)),((5,BH-6),(FR,BH-FR)),((BW-6,BH-6),(BW-FR,BH-FR))):poly(ink,[p,q],7)
    for k in range(34):
        x=int(r.integers(120,BW-400));y=int(r.choice([r.integers(20,FR-16),BH-FR+r.integers(16,FR-18)]));stroke(ink,(x,y),(x+int(r.integers(90,330)),y+int(r.integers(-3,4))),3,1.2)
    b=b*(1-ink[...,None]/255.)+np.float32([18,22,30])*(ink[...,None]/255.)
    return np.clip(b,0,255).astype(np.uint8)
def paper():
    """the sheet pinned over the last month: BGRA"""
    w,h=int(CW)-4,1560;P=[(14,10),(w-18,16),(w-10,h*.5),(w-22,h-16),(w*.5,h-6),(12,h-22),(18,h*.45)];m=np.zeros((h,w),np.uint8);cv2.fillPoly(m,[np.int32(P)],255,cv2.LINE_AA);n=noise(h,w,150,11)*.8+noise(h,w,5,12)*.2;c=np.float32([172,206,226])[None,None]*(.97+0*n[...,None])
    f=np.zeros((h,w),np.float32);f[int(h*.33):int(h*.33)+3]=1;f[int(h*.66):int(h*.66)+3]=1;c*=1-.22*cv2.GaussianBlur(f,(0,0),1.2)[...,None]*2
    ink=np.zeros((h,w),np.uint8);poly(ink,P,8,close=True);c=c*(1-ink[...,None]/255.)+np.float32([24,30,42])*(ink[...,None]/255.)
    for x in(46,w-50):cv2.circle(c,(x,50),17,(20,26,34),-1,cv2.LINE_AA);cv2.circle(c,(x,50),12,(70,120,170),-1,cv2.LINE_AA);cv2.circle(c,(x-4,46),4,(170,210,240),-1,cv2.LINE_AA)
    return np.dstack([np.clip(c,0,255).astype(np.uint8),np.maximum(m,ink)])
PX,PY=int(FR+30+CW*7+2),FR+30    # where the sheet sits on the board
def title(W,cx,y):
    """a strip of paper over the board in his own writing"""
    f=ImageFont.truetype(FT,104);t='Door One: mothers who died';im=Image.new('L',(2200,300),0);d=ImageDraw.Draw(im);w=int(d.textlength(t,font=f));d.text((40,60),t,font=f,fill=255);a=np.array(im);ys,xs=np.where(a>40);a=cv2.dilate(a[ys.min():ys.max()+1,xs.min():xs.max()+1],np.ones((3,3),np.uint8));h,w=a.shape;pw,ph=w+170,h+58;x0=cx-pw//2
    P=np.array([(x0+6,y+5),(x0+pw*.4,y-3),(x0+pw-8,y+4),(x0+pw,y+ph-10),(x0+pw*.55,y+ph+2),(x0,y+ph-3)]);sh=np.zeros(W.shape[:2],np.uint8);cv2.fillPoly(sh,[np.int32(P+[14,16])],255,cv2.LINE_AA);W[:]=(W*(1-.32*(sh[...,None]/255.))).astype(np.uint8);cv2.fillPoly(W,[np.int32(P)],(172,206,226),cv2.LINE_AA);poly(W,P,8,(24,30,42),True)
    R=W[y+29:y+29+h,x0+85:x0+85+w];R[:]=(R*(1-a[...,None]/255.)+np.float32([34,34,46])*(a[...,None]/255.)).astype(np.uint8)
    for x in(x0+34,x0+pw-34):cv2.circle(W,(x,y+30),17,(20,26,34),-1,cv2.LINE_AA);cv2.circle(W,(x,y+30),12,(70,120,170),-1,cv2.LINE_AA);cv2.circle(W,(x-4,y+26),4,(170,210,240),-1,cv2.LINE_AA)
def _moon(q):
    """the lamp's painted circle is on this bit of wall: paint it out"""
    b=q.astype(int);m=((b[...,2]-b[...,0]>58)&(b[...,2]>212)).astype(np.uint8);m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((25,25),np.uint8));n,l,st,_=cv2.connectedComponentsWithStats(m);k=np.isin(l,[i for i in range(1,n) if st[i,4]>5000]);k=cv2.dilate(k.astype(np.uint8),np.ones((15,15),np.uint8));k=cv2.GaussianBlur(k*255,(0,0),6)[...,None]/255.;t=np.median(q[600:900,200:320].reshape(-1,3),0);return (q*(1-k)+t*k).astype(np.uint8)
if __name__=='__main__':
    b=make();p=paper();W=cv2.imread(CUT+'bg-office-noclock.png')[360:1650,1020:3010];W=cv2.resize(W,None,fx=2.25,fy=2.25,interpolation=cv2.INTER_CUBIC);x,y=(W.shape[1]-BW)//2,335;W[1840:,2478:]=W[1840:,:2000][:,::-1]
    sh=np.zeros(W.shape[:2],np.uint8);cv2.rectangle(sh,(x+20,y+30),(x+BW+40,y+BH+52),255,-1);W=(W*(1-.34*cv2.GaussianBlur(sh,(0,0),1.5)[...,None]/255.)).astype(np.uint8);W[y:y+BH,x:x+BW]=b;W[300:1846,3740:]=_moon(W[300:1846,3740:]);title(W,x+BW//2,96);cv2.imwrite(CUT+'wallboard.png',W);cv2.imwrite(CUT+'sheet.png',p);print(W.shape,x,y,PX,PY)
    o=W.copy();q=o[y+PY:y+PY+p.shape[0],x+PX:x+PX+p.shape[1]];a=p[...,3:]/255.;q[:]=q*(1-a)+p[...,:3]*a;cv2.imwrite('/tmp/b.jpg',np.hstack([cv2.resize(W,(1100,int(1100*W.shape[0]/W.shape[1]))),cv2.resize(o,(1100,int(1100*W.shape[0]/W.shape[1])))]))
