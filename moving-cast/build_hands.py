# Semmelweis's two hands from the front, traced again from depth/hands.png at three times the size: each hand and forearm is one stiff piece, each sleeve another
import sys;sys.argv=['x','lib']
from trace import *
g0=rd('depth/hands.png');k=3;F=1.6;M=lambda x,y:((x-976)*.723+990,(y-584)*.723+446)
SK,SKS,LN,NL='#fabf93','#d98f6c','#a8603f','#fcd9bf';CO,COS,CU,CUS='#70354d','#522337','#8a4f68','#6e3a50'
def crop(B):x0,y0,x1,y1=[int(v*F) for v in B];c=cv2.resize(g0[y0:y1,x0:x1],None,fx=k,fy=k,interpolation=cv2.INTER_CUBIC);return cv2.bilateralFilter(c,9,40,7),x0,y0
def quant(c,m,pal,ink):
    C=np.array([hx(INK)]+[hx(q) for q in pal],np.uint8);LC=cv2.cvtColor(C[None],cv2.COLOR_BGR2LAB)[0].astype(np.float32);IL=cv2.cvtColor(c,cv2.COLOR_BGR2LAB).astype(np.float32);q=np.argmin(((IL[:,:,None]-LC[None,None])**2*np.array([.7,1.2,1.2],np.float32)).sum(3),2).astype(np.uint8);q[c.max(2)<ink]=0;return cv2.medianBlur(q,7)
def part(c,m,x0,y0,pal,ink,w,only=None):
    q=quant(c,m,pal,ink);big=cv2.dilate(m,cv2.getStructuringElement(2,(2*w+1,)*2));q[m==0]=0;dv=lambda P_:[[[round(v,1) for v in M(x/k+x0,y/k+y0)] for x,y in r] for r in P_];o=dict(sil=dv(poly(big,0,0,1,.6)),cols=[])
    for i in range(1,len(pal)+1):
        z=((q==i)&(m>0)).astype(np.uint8);z=cv2.morphologyEx(z,cv2.MORPH_OPEN,np.ones((3,3),np.uint8));z=cv2.dilate(z,np.ones((5,5),np.uint8))&((q>0)&(m>0)).astype(np.uint8);P_=poly(z,0,0,1,.6)
        if P_:o['cols'].append([pal[i-1],dv(P_)])
    return o
def fillh(m):
    n,l,st,_=cv2.connectedComponentsWithStats((m==0).astype(np.uint8),connectivity=4);e=set(l[0])|set(l[-1])|set(l[:,0])|set(l[:,-1])
    for i in range(1,n):
        if i not in e and st[i,4]<900:m[l==i]=1
    return m
def side(flip):
    B=(330,300,590,630) if not flip else (640,300,890,630);c,x0,y0=crop(B);X=lambda Q:np.array([(((1223-x) if flip else x)*F-x0,y*F-y0) for x,y in Q])*k
    b,g,r=[c[...,i].astype(int) for i in range(3)];sk=((r>170)&(b>95)&(r-g>22)&(r-b>38)).astype(np.uint8);zone=pm(c.shape,X([(424,372),(430,360),(452,345),(470,330),(500,330),(540,338),(562,368),(572,410),(560,440),(520,480),(492,520),(478,560),(450,600),(380,602),(362,570),(376,520),(420,480),(432,440)])).astype(np.uint8);sk&=zone
    n,l,st,_=cv2.connectedComponentsWithStats(cv2.morphologyEx(sk,cv2.MORPH_CLOSE,np.ones((3,3),np.uint8)));sk=(np.isin(l,[i for i in range(1,n) if st[i,4]>.03*st[1:,4].max()])).astype(np.uint8);sk=fillh(cv2.morphologyEx(sk,cv2.MORPH_CLOSE,cv2.getStructuringElement(2,(7,7))))
    hand=part(c,sk,x0,y0,[SK,SKS,LN,NL],96,9)
    # the sleeve: what the hand hides is filled in with cloth
    z=X([(436,318),(462,322),(492,336),(504,370),(500,440),(478,520),(468,554),(454,578),(430,598),(402,606),(376,601),(360,588),(355,545),(371,502),(402,440),(418,380)]);m=pm(c.shape,spline(z)).astype(np.uint8);pw=(c.min(2)>225).astype(np.uint8);n,l,st,_=cv2.connectedComponentsWithStats(pw);e=set(l[0])|set(l[-1])|set(l[:,0])|set(l[:,-1]);m&=(cv2.dilate(np.isin(l,list(e-{0})).astype(np.uint8),cv2.getStructuringElement(2,(17,17)))==0).astype(np.uint8);d=c.copy();hid=cv2.dilate(sk,cv2.getStructuringElement(2,(25,25)))>0;notp=((r-b<14)|(g>110))&~((r<70)&(g<70)&(b<70));d[(hid|notp)&(m>0)]=hx(CO);cu=pm(c.shape,spline(X([(352,540),(384,520),(430,540),(472,560),(456,592),(430,604),(398,612),(372,606),(354,590)])));d[cu&(hid|notp)]=hx(CUS)
    slv=part(d,m,x0,y0,[CO,COS,CU,CUS],64,7);return hand,slv
D=json.load(open('art/semmf.json'));P=D['parts'];P['hL'],P['sL']=side(0);P['hR'],P['sR']=side(1);json.dump(D,open('art/semmf.json','w'));print({q:len(P[q]['cols']) for q in('hL','sL','hR','sR')},M(400*F,575*F),M((1223-400)*F,575*F),M(437*F,330*F))
