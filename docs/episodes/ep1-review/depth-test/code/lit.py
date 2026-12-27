"""characters that belong to the room. relit() shades the drawing itself, settle() puts it into the frame:
shadow on the wall and floor, dark where it touches, light from the same window across both, soft edge that picks up the room"""
from rig import *
_g=np.random.default_rng(3);_N=sum(cv2.resize(_g.random((2016//c+2,1920//c+2)).astype(np.float32),(1920,2016),interpolation=cv2.INTER_CUBIC)*w for c,w in((4,.3),(12,.35),(46,.35)))-.5
_K={}
def _map(a,L,soft,figs):
    k=(a.shape,int(a.astype(np.int64).sum()),L,soft,figs)
    if k in _K:return _K[k]
    m=(a>127).astype(np.uint8);D=np.minimum(cv2.distanceTransform(m,cv2.DIST_L2,5),84)/84.;h0=np.sqrt(np.clip(1-(1-D)**2,0,1))*84;hb=lambda s:cv2.GaussianBlur(h0,(0,0),s);h=.45*hb(7)+.55*hb(20);gx=cv2.Sobel(h,cv2.CV_32F,1,0,ksize=5)/128;gy=cv2.Sobel(h,cv2.CV_32F,0,1,ksize=5)/128;n=np.sqrt(gx*gx+gy*gy+.40**2);l=math.hypot(*L);d=-(gx*L[0]+gy*L[1])/l/n
    # d is the slope away from the light: rising towards the light side is lit
    d=-d*-1;sd=np.zeros(a.shape,np.float32)
    for x0,x1 in(figs or ((np.where(m.max(0))[0].min(),np.where(m.max(0))[0].max()),)):
        c0,c1=max(0,int(x0)),min(a.shape[1],int(x1));u=np.linspace(0,1,c1-c0);sd[:,c0:c1]=(u if L[0]<0 else 1-u)[None]
    sd=cv2.GaussianBlur(sd,(0,0),40);t=np.clip((-d*-1+.30-.55*(sd-.30))/soft*.5+.5,0,1);t=t*t*(3-2*t);_K[k]=t;return t
def relit(im,L=(-1,-.35),lit=(.82,.87,.89),shade=(.61,.60,.60),width=30,sat=.94,figs=None,down=1.,solid=0,thick=104,**_):
    """flat colour, like a hand-drawn cartoon: one tone for the room, one flat shadow down the side away from the light. nothing else"""
    a=im[...,3];h,w=a.shape;m=np.pad((a>127).astype(np.uint8)*255,60);m0=m;m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((5,solid),np.uint8)) if solid else m;l=math.hypot(*L);sx,sy=L[0]/l*width,L[1]/l*width
    mv=cv2.warpAffine(m,np.float32([[1,0,sx],[0,1,sy]]),(m.shape[1],m.shape[0]));k=cv2.min(cv2.subtract(m,mv),m0);k=cv2.morphologyEx(k,cv2.MORPH_OPEN,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(9,9)));
    if thick:   # no shadow strip on fingers, wrists and other thin shapes: it reads as dirt
        q=cv2.resize(m0,None,fx=.25,fy=.25,interpolation=cv2.INTER_AREA);e=cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(thick//4|1,thick//4|1));q=cv2.morphologyEx((q>127).astype(np.uint8)*255,cv2.MORPH_OPEN,e);k=cv2.min(k,cv2.resize(q,(m0.shape[1],m0.shape[0]),interpolation=cv2.INTER_LINEAR));n_,l_,st_,_c=cv2.connectedComponentsWithStats((k>90).astype(np.uint8))
        sm_=np.isin(l_,[i for i in range(1,n_) if st_[i,4]<5200 or min(st_[i,2],st_[i,3])<34]);k[cv2.dilate(sm_.astype(np.uint8),np.ones((13,13),np.uint8))>0]=0
    k=cv2.GaussianBlur(k,(0,0),5);k=np.clip((k.astype(np.float32)-110)/36,0,1)[60:60+h,60:60+w]
    o=im[...,:3].astype(np.float32);g=(o@np.float32([.11,.59,.30]))[...,None];o=g+(o-g)*sat;K=np.stack([lit[i]+(shade[i]-lit[i])*k for i in range(3)],-1);return np.dstack([np.clip(o*K,0,255).astype(np.uint8),a])
def _q(a):return cv2.resize(a,(W//4,H//4),interpolation=cv2.INTER_AREA)
def _mul(d,m,a,tint=(1.,.98,.95)):
    m=cv2.resize(m,(W,H));return cv2.multiply(d,cv2.merge([255-cv2.convertScaleAbs(m,alpha=a*v) for v in tint]),scale=1/255.)
def window(pts,x,y,b=5):
    """a patch of window light, panes and bars. pts: its four corners on screen"""
    m=np.zeros((H//4,W//4),np.uint8);P=np.float32(pts)/4;nx,ny=x,y
    M=cv2.getPerspectiveTransform(np.float32([[0,0],[nx,0],[nx,ny],[0,ny]]),P)
    for i in range(nx):
        for j in range(ny):q=cv2.perspectiveTransform(np.float32([[[i+.07,j+.06],[i+.93,j+.06],[i+.93,j+.94],[i+.07,j+.94]]]),M)[0];cv2.fillPoly(m,[np.int32(q)],255,cv2.LINE_AA)
    return cv2.GaussianBlur(m,(0,0),b/2)
def settle(d,q,yf=None,wall=None,floor=None,touch=.85,win=None,wina=.30,wrap=0,edge=0,wallx=None):
    """q: the character on screen (premultiplied). yf: the line where it meets the ground. wall: (dx,dy,scale,dark,soft). floor: (lean,length,dark,soft)"""
    a=_q(q[...,3])
    if wall:
        dx,dy,s,k,b=wall;a_=a;
        if wallx:a=a.copy();a[:,:max(0,int(wallx/4))]=0
        xs=np.where(a.max(0)>127)[0];cx=(xs.min()+xs.max())/2 if len(xs) else W/8;y0=(yf or H)/4;m=cv2.warpAffine(a,np.float32([[s,0,cx-cx*s+dx/4],[0,s,y0-y0*s+dy/4]]),(W//4,H//4));d=_mul(d,cv2.GaussianBlur(m,(0,0),b/4),k);a=a_
    if yf:
        y0=yf/4
        if floor:
            ln,le,k,b=floor;m=cv2.warpAffine(a,np.float32([[1,-ln,ln*y0],[0,le,y0-y0*le]]),(W//4,H//4));d=_mul(d,cv2.GaussianBlur(m,(0,0),b/4),k)
        if touch:
            for sq,b,k in((.09,5,.55*touch),):
                m=cv2.warpAffine(a,np.float32([[1,0,0],[0,sq,y0-y0*sq+1.5]]),(W//4,H//4));d=_mul(d,cv2.GaussianBlur(m,(0,0),b/4),k)
    bg=_q(d);bg=cv2.resize(cv2.GaussianBlur(bg,(0,0),9),(W,H))
    if edge:q=cv2.GaussianBlur(q,(0,0),edge)
    o=over(d,q)
    if wrap:
        al=cv2.resize(cv2.GaussianBlur(a,(0,0),2.4),(W,H));m=cv2.multiply(cv2.multiply(255-al,q[...,3],scale=1/255.),np.full((H,W),255,np.uint8),scale=2*wrap/255.);M=cv2.merge([m]*3);o=cv2.add(cv2.multiply(o,255-M,scale=1/255.),cv2.multiply(bg,M,scale=1/255.))
    if win is not None:
        w=cv2.resize(win,(W,H));o=cv2.add(o,cv2.multiply(o,cv2.merge([cv2.convertScaleAbs(w,alpha=v) for v in(.72,.92,1.)]),scale=wina*2/255.))
    return o
