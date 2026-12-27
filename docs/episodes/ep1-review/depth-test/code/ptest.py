"""test: one take, 'They've got midwives. We've got doctors.' everybody a puppet, everybody the right size for the room"""
from puppet import *
T0,T1=2.55,11.55;P=lambda a,b,c,f=.92:(a,b,c,f)
A=Act([(2.6,dict(yaw=-.1,pitch=.35)),(3.12,dict(yaw=-.75,tilt=-2.5,pitch=-.1,sx=-5)),(4.55,dict(tilt=-.5,sx=2,hip=.4)),
 (5.44,dict(shr=11,drop=-5,far=P(90,104,112),tilt=1.,brow=.35)),
 (5.64,dict(shr=3,drop=0,far=P(113,192,158),yaw=-1.,tilt=-5.,sx=-13,lean=-1.4,hip=-.6,brow=.7)),(5.73,dict(fh='palm')),
 (6.24,dict(far=P(116,205,186),tilt=-3.,drop=5)),(6.46,dict(far=P(112,193,164),drop=0)),
 (7.22,dict(near=P(93,108,118),shr=9,far=P(108,186,168),tilt=-1.)),
 (7.42,dict(near=P(74,-6,20,.76),yaw=1.05,tilt=4.5,sx=13,lean=1.6,hip=.7,shr=3,far=P(104,172,168))),(7.52,dict(nh='palm')),
 (7.93,dict(near=P(71,-20,-8,.76),tilt=2.5,drop=5)),(8.15,dict(near=P(71,-11,14,.8),drop=0)),
 (8.98,dict(shr=15,yaw=.1,tilt=0,sx=0,lean=0,hip=0,far=P(106,180,176),near=P(76,0,6,.8),brow=1.)),
 (9.42,dict(far=P(113,203,190),near=P(70,-21,-10,.8),drop=-6,pitch=-.5)),(9.66,dict(far=P(108,190,170),near=P(75,-9,8,.8),drop=2)),
 (10.16,dict(far=P(112,197,178),near=P(71,-16,0,.8),drop=-5,shr=17)),
 (10.42,dict(far=P(95,92,86),near=P(84,98,102),shr=-7,drop=17,lean=1.2,pitch=1.05,tilt=-4.,hy=9,yaw=-.25,brow=.45)),(10.52,dict(fh='rest',nh='rest')),
 (11.35,dict(drop=11,shr=-3,pitch=.55,tilt=-2.,yaw=-.65))],T0-.6,T1)
EY=[(2.,'semmdown'),(3.16,'semmjay'),(6.9,'semmdown'),(7.36,'semmside'),(8.9,'semmjay'),(10.36,'semmdown'),(11.5,'semmjay')];BLs=(3.14,4.9,7.36,8.94,10.40,11.48)
def Sp1(K,w=7.,z=.72):return Spring(K,T0-1,T1,w,z)
jy=Sp1([(0,-9),(3.0,9),(5.5,13),(7.5,8),(9.3,13),(11.2,5)],9.);jp=Sp1([(0,0),(3.0,-4),(4.1,3),(4.5,-3),(5.4,0),(7.1,5),(7.4,0),(10.5,4)],10.,.6);jt=Sp1([(0,0),(2.95,-3.2),(4.0,2.2),(5.3,-1.6),(7.0,1.6),(9.4,-2.),(11.,1.6)]);jb=Sp1([(0,0),(2.95,1.4),(5.3,-.9),(9.3,.8)],5.,.8);js=Sp1([(0,0),(3.0,9),(3.5,0),(5.0,7),(5.4,0)],11.,.6)
dy=Sp1([(0,8),(5.9,-10),(7.9,-14),(9.6,-6),(10.7,-16)],8.);dt=Sp1([(0,1.),(5.9,-2.5),(7.9,1.2),(10.6,-4)]);db=Sp1([(0,0),(5.8,-1.),(8.,.7),(10.6,-1.4)],5.,.8)
# the sandwich goes up, he bites, it comes down; at the end he forgets he's holding it
wx=Sp1([(0,0),(3.30,-10),(3.44,97),(4.14,-6),(10.7,-14)],10.,.68);wy=Sp1([(0,0),(3.30,16),(3.44,-20),(4.14,12),(4.5,0),(6.3,-8),(6.8,0),(10.7,58)],10.,.66);wr=Sp1([(0,0),(3.44,20),(4.14,-5),(4.5,0),(10.7,-14)],9.,.55);dp=Sp1([(0,0),(3.42,4),(4.14,0),(10.7,2)],10.,.6);dl=Sp1([(0,0),(3.42,-1.8),(4.14,.6),(5.8,-1.),(8.,.6),(10.6,-1.5)],6.,.75)
def jayd_(d,T,M):
    n=lambda f,p=0:math.sin(T*f+p);im=OG.im([mo('jay',T),'jayaway' if T<3.0 else None,blink('jay',T,(3.02,5.46,8.6,11.2))]);im=turn(im,(486,392),(62,78),(398,392),(26,40),jy(T),jp(T),(310,200,600,520))
    t=rot((430,900),.5*n(1.6)+jb(T),(430,900-js(T)*.5));h=rot((455,455),.7*n(1.15)+jt(T)+1.1*n(2.7)*said('jay',T),t[0]@np.array([455,455.])+t[1]+np.array([0,-js(T)*.6]));return over(d,OJ.draw([ID_,t,h,t,t],M,im))
def des_(d,T,M):
    ch=4.35<T<10.4;c=math.sin(T*8.4) if ch else 0;op=3.52<T<3.92
    return des2(d,T,M,dict(lean=dl(T),tilt=dt(T)+.6*c,yaw=dy(T),pitch=dp(T)+1.7*c,wx=wx(T),wy=wy(T),wr=wr(T)),['desopen' if op else('deschew' if 4.3<T<5.6 and int(T*3.4)%2==0 else None),'desaway' if T<3.3 else None,blink('des',T,(3.36,5.95,9.6,10.75))])
def shot(t):
    T=T0+t;k=ez(t,-1.,12.);s=.93+.07*k;cx,cy=mx(972,957,k),mx(497,537,k);M=sc_(s,cx,cy);ex,ey=M[:,:2]@np.array([925.,285.])+M[:,2];cam=fitcam(OFA,(ex+18,ey),986*s,mx(2.62,2.66,k),X=-.16+.03*k);d=OFA.draw(cam,b=0,dark=.92)
    a=A(T);ky=[mo('semm',T),pick(T,EY),blink('semm',T,BLs)];d=des_(d,T,M@np.array([[1,0,140],[0,1,0],[0,0,1.]]));d=jayd_(d,T,M@np.array([[1,0,-84],[0,1,0],[0,0,1.]]));d=semm(d,T,M,a,ky);return finish(motes(d,T,.4,18,8),t)
if __name__=='__main__':
    import sys;Q=[float(q) for q in sys.argv[2:]];n=int(sys.argv[1]);o=[cv2.resize(shot(q-T0),(1920//n,1080//n),interpolation=cv2.INTER_AREA) for q in Q];o+=[o[-1]*0]*(-len(o)%n);cv2.imwrite('/tmp/s.jpg',np.vstack([np.hstack(o[i:i+n]) for i in range(0,len(o),n)]))
