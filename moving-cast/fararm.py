# whole far sleeves for people whose far arm came out as a strip (their body hides it in the drawing): their own near sleeve, bent to the far shoulder, elbow and wrist, with their own far hand.  python3 fararm.py
from armhands import *
R_=lambda a:np.array([[np.cos(np.radians(a)),-np.sin(np.radians(a))],[np.sin(np.radians(a)),np.cos(np.radians(a))]])
def limb(s0,e0,w0,s1,e1,w1,k):
    s0,e0,w0,s1,e1,w1=[np.array(v,float) for v in(s0,e0,w0,s1,e1,w1)];a=lambda p,q:np.degrees(np.arctan2(q[1]-p[1],q[0]-p[0]));n=lambda v:v/np.hypot(*v);k1=np.hypot(*(e1-s1))/np.hypot(*(e0-s0));k2=np.hypot(*(w1-e1))/np.hypot(*(w0-e0));A1,A2=R_(a(s1,e1)-a(s0,e0)),R_(a(e1,w1)-a(e0,w0));u,v=n(e0-s0),n(w0-e0);b=n(u+v)
    def f(p):
        q=np.array(p,float);t=np.clip(((q-e0)@b+46)/92,0,1);t=t*t*(3-2*t)
        def bone(p0,p1,dr,A_,kk):d=q-p0;al=d@dr;ac=d-al*dr;return (al*kk*dr+ac*k)@A_.T+p1
        return bone(s0,s1,u,A1,k1)*(1-t)+bone(e0,e1,v,A2,k2)*t
    return f
def fix(name,SN,EN,WN,SF,EF,WF,cutN,cutF,k=.9,sx=(0,0),ink=46):
    A=json.load(open(f'art/{name}.json'));P=A['parts'];src=P.setdefault('armF0',P['armF']);n=P['armN'];cn=[c for c,_ in n['cols']];cf=[c for c,_ in src['cols']]
    big=[(-2000,-2000),(4000,-2000)];S2=[SF[0]+sx[0],SF[1]+sx[1]];g,o=raster(n,box=(150,480,1300,1420),clip=big+[(4000,cutN),(-2000,cutN)],xf=None)
    # draw the near sleeve moved over, then the far hand over its end
    f=limb(SN,EN,WN,S2,EF,WF,k);y1=cutN;pts=lambda Q:[[list(f(p)) for p in q] for q in Q]
    clip=[list(f(p)) for p in [(SN[0]-400,300),(SN[0]+400,300),(WN[0]+260,y1),(WN[0]-260,y1)]]
    a,o=raster(dict(sil=pts(n['sil']),cols=[[c,pts(q)] for c,q in n['cols']]),box=(500,480,1400,1420),clip=clip)
    h,_=raster(src,box=(500,480,1400,1420),clip=[(400,cutF),(1500,cutF),(1500,1420),(400,1420)]);m=h.min(2)<250;b=h.copy();z=a.min(2)<250;b[z]=a[z]
    P['armF']=tr(b,o,pal=list(dict.fromkeys(cn+cf)),names={},w=3,ink=ink,holes=1e9);json.dump(A,open(f'art/{name}.json','w'));print(name,len(P['armF']['cols']))
if __name__=='__main__':
    fix('white',(480,640),(418,850),(436,1075),(842,640),(888,850),(922,1048),1078,1036,k=.86,sx=(-16,0),ink=34)
    fix('snow',(490,690),(440,930),(446,1190),(806,690),(822,930),(856,1170),1190,1150,k=.86,sx=(-10,0),ink=40)
    fix('cop',(470,690),(428,952),(434,1196),(868,700),(908,950),(942,1168),1200,1166,k=.86,sx=(-16,0),ink=34)
