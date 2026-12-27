"""Episode 1, scene 7: down into the cracks of his skin. violet beads in chains, and then the chlorine"""
import cv2,numpy as np,math
W,H=1920,1080
INK=(26,22,30);AA=cv2.LINE_AA
ez=lambda t,a,d:(lambda v:v*v*(3-2*v))(min(1.,max(0.,(t-a)/d)));mx=lambda a,b,k:a+(b-a)*k
P_=lambda q:np.round(np.asarray(q,float)*16).astype(np.int32)
def poly(d,q,c):cv2.fillPoly(d,[P_(q)],c,AA,4)
def line(d,q,c,w):cv2.polylines(d,[P_(q)],False,c,w,AA,4)
def blob(d,x,y,r,c):cv2.circle(d,(int(x*16),int(y*16)),int(max(.5,r)*16),c,-1,AA,4)
# the crack: walls of skin either side, layer behind layer. x runs across the picture, h(x) is the lip of each layer
LAY=[dict(z=.34,y=330,a=46,f=.0061,c=(74,66,120),s=1.),dict(z=.55,y=470,a=64,f=.0047,c=(92,92,164),s=2.3),dict(z=.80,y=650,a=78,f=.0036,c=(112,128,204),s=4.1),dict(z=1.15,y=872,a=84,f=.0029,c=(136,164,232),s=5.7)]
def lip(L,x,cx,up=1.):
    X=x+cx*L['z'];return L['y']+L['a']*(np.sin(X*L['f']+L['s'])+.45*np.sin(X*L['f']*2.3+L['s']*2)+.16*np.sin(X*L['f']*6.1+L['s']*3))*up
xs=np.arange(-40,W+60,20.)
def wall(d,L,cx,cy):
    y=lip(L,xs,cx)+cy*L['z'];b=[(W+60,H+60),(-40,H+60)];c=np.array(L['c'],float);q=np.c_[xs,y];poly(d,np.vstack([q,b]),tuple(int(v) for v in c))
    # one flat shade under the lip, and flakes of skin
    for k,off,dk in((0,34*L['z']+16,1.10),):
        up=np.c_[xs,y+off+9*np.sin(xs*.013+L['s'])];poly(d,np.vstack([q,up[::-1]]),tuple(int(min(255,v*dk)) for v in c))
    r=np.random.default_rng(int(L['s']*10))
    for i in range(9):
        X=(r.random()*3400-cx*L['z'])%3400-300;yy=lip(L,np.array([X]),cx)[0]+cy*L['z']+mx(90,330,r.random());w=mx(60,170,r.random())*L['z'];p=np.array([(X-w,yy+8),(X-w*.3,yy-12*L['z']),(X+w*.4,yy+4),(X+w,yy-9*L['z'])]);line(d,p,tuple(int(v*.72) for v in c),max(2,int(4*L['z'])))
    line(d,q,INK,max(3,int(8*L['z'])))
class Chain:
    def __init__(s,r,z):
        s.z=z;s.n=int(r.integers(7,14));s.r=mx(15,25,r.random())*z*1.35;s.x=r.random()*2600-300;s.y=mx(130,690,r.random())if z<1 else mx(240,800,r.random());s.v=mx(-26,26,r.random());s.a=r.random()*6.28;s.w=mx(.8,1.5,r.random());s.k=mx(.25,.50,r.random());s.pop=r.random(s.n)*.45;s.d=r.random((s.n,2))-.5
    def pts(s,t,cx,cy):
        x,y=s.x+s.v*t-cx*s.z,s.y+16*math.sin(t*s.w*.6+s.a)+cy*s.z;an=s.a+.18*math.sin(t*.5+s.a);o=[]
        for i in range(s.n):
            o.append((x,y));an+=.30*math.sin(i*s.k*1.9-t*s.w*2+s.a);x+=math.cos(an)*s.r*1.72;y+=math.sin(an)*s.r*1.72
        return o
_r=np.random.default_rng(17);CH=[Chain(_r,z) for z,n in((.45,9),(.68,10),(.98,9),(1.4,4)) for _ in range(n)]
VI={.45:(104,52,92),.68:(140,62,112),.98:(172,78,134),1.4:(186,88,146)}
def edge(y,t):
    """where the chlorine has got to"""
    return -260+2750*max(0,t)**1.25*.40+44*np.sin(y*.011+t*5)+22*np.sin(y*.031-t*8)
def bead(d,x,y,r,c,u):
    """u: how long since the chlorine reached it (0..1)"""
    if u<=0:
        blob(d,x,y,r+max(2,r*.13),INK);blob(d,x,y,r,c);blob(d,x-r*.12,y-r*.14,r*.74,tuple(int(min(255,v*1.22+8)) for v in c));blob(d,x-r*.34,y-r*.38,r*.20,(236,206,226));return
    if u<.42:
        k=u/.42;g=np.array(c,float)*(1-k)+np.array((206,214,214.))*k;j=r*.09*math.sin(u*90+x);R=r*(1+.16*math.sin(k*3.14));blob(d,x+j,y,R+max(2,r*.13),INK);blob(d,x+j,y,R,tuple(int(v) for v in g));line(d,[(x-R*.6,y-R*.2),(x-R*.1,y+R*.1),(x+R*.2,y-R*.3),(x+R*.65,y+R*.2)],INK,max(2,int(r*.12)));return
    if u<1:
        k=(u-.42)/.58
        for q in range(5):
            a=q*1.2566+x;R=r*.42*(1-k);rr=r*(.45+1.5*k);X,Y=x+math.cos(a)*rr,y+math.sin(a)*rr+34*k*k
            if R>1.2:blob(d,X,Y,R+2,INK);blob(d,X,Y,R,(214,222,222))
def micro(t,tide=4.6,fade=1.):
    """t from the moment we're inside. tide: when the chlorine comes"""
    cx=80*t+420*ez(t,-.5,9);cy=mx(-60,60,ez(t,-1,8));d=np.full((H,W,3),(52,40,66),np.uint8);poly(d,[(0,0),(W,0),(W,250),(1300,190),(700,260),(0,170)],(64,50,84));u=t-tide
    def life(z):
        for c in CH:
            if c.z!=z:continue
            q=c.pts(t,cx,cy)
            if u<=0 or q[0][0]>edge(q[0][1],u)+400:
                pass
            for i in range(c.n-1):
                (x,y),(x2,y2)=q[i],q[i+1]
                if u<=0 or x>edge(y,u):line(d,[(x,y),(x2,y2)],INK,max(3,int(c.r*.5)))
            for i,(x,y) in enumerate(q):
                if not(-80<x<W+80 and -80<y<H+80):continue
                k=0
                if u>0:
                    e=float(edge(y,u))
                    if x<e:k=min(1.,max(.02,(e-x)/1150-c.pop[i]*.35+.05)*1.5)
                bead(d,x,y,c.r,VI[z],k)
    for L,z in zip(LAY,(.45,.68,.98,1.4)):
        life(z) if z<1.4 else None;wall(d,L,cx,cy)
    life(1.4)
    # everything down here is wet: a few flat glints
    r=np.random.default_rng(5)
    for i in range(10):
        X=(r.random()*2600-cx*.9)%2200-140;Y=mx(420,1000,r.random());w=mx(26,70,r.random());cv2.ellipse(d,(int(X),int(Y)),(int(w),int(w*.16)),-8,200,340,(196,206,240),4,AA)
    if u>0:
        ys=np.arange(-20,H+40,14.);e=edge(ys,u);m=np.zeros((H,W),np.uint8);poly(m,np.vstack([np.c_[e,ys],[(-60,H+60),(-60,-60)]]),255);t_=np.full_like(d,(226,236,206));o=cv2.addWeighted(d,.66,t_,.38,0);d=np.where(m[...,None]>127,o,d)
        # the front of it: a rolling lip of foam
        F=[]
        for i in range(-1,30):
            y=i*40+((t*90)%40);h=math.sin(i*2.4)*.5+.5;R=30+22*h+5*math.sin(t*9+i*1.7);x=float(edge(y,u))-18+14*math.sin(i*4.1);F.append((x,y,R));F.append((x-34-10*h,y+19,R*.86));F.append((x-66+12*h,y+4,R*.62))
        for x,y,R in F:blob(d,x,y,R+8,INK)
        for x,y,R in F:blob(d,x,y,R,(218,232,214))
        for x,y,R in F:blob(d,x-R*.10,y-R*.16,R*.80,(246,253,247))
        rr=np.random.default_rng(8)
        for i in range(46):
            y=rr.random()*H;x=float(edge(y,u))-mx(40,900,rr.random()**1.6)-30*math.sin(t*3+i);R=mx(6,22,rr.random());y=(y-t*70*(.4+rr.random()))%H
            if x>-20:cv2.circle(d,(int(x),int(y)),int(R),(246,252,246),3,AA);blob(d,x-R*.3,y-R*.3,R*.22,(255,255,255))
    return d
if __name__=='__main__':
    o=[cv2.resize(micro(t),(960,540),interpolation=cv2.INTER_AREA) for t in(1.2,3,5.0,5.4,5.8,6.3,6.8,7.6)];cv2.imwrite('/tmp/z.jpg',np.vstack([np.hstack(o[i:i+2]) for i in range(0,8,2)]))
