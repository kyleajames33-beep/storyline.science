# cut3: take one piece out of a drawing where it touches its neighbours, traced at three times the size (hitrace.py's method).
#   cut(g, outline a little outside the piece, colours, outs=[points in the neighbours' colours: everything the ink line shuts off from the piece there is removed],
#       bars=[lines that stop a leak where the drawing has no line], open_=[areas whose cut edge gets no ink], pre=[(outline,colour)] painted first, inkl=[(line,width)] drawn first
from trace import *
def ed(g,pre=(),inkl=()):
    g=g.copy();S=4
    for Q,col in pre:
        q=spline(Q) if len(Q)>4 else np.array(Q,float);x0,y0=np.maximum(np.floor(q.min(0)).astype(int)-2,0);x1,y1=np.ceil(q.max(0)).astype(int)+3;y1=min(y1,g.shape[0]);x1=min(x1,g.shape[1]);m=np.zeros(((y1-y0)*S,(x1-x0)*S),np.uint8);cv2.fillPoly(m,[np.round((q-[x0,y0])*S).astype(np.int32)],255);a=cv2.resize(m,(x1-x0,y1-y0),interpolation=cv2.INTER_AREA)[...,None]/255.;r=g[y0:y1,x0:x1];g[y0:y1,x0:x1]=(r*(1-a)+np.array(hx(col))*a).round().astype(np.uint8)
    for L,w,*c in inkl:q=spline(L,False) if len(L)>2 else np.array(L,float);cv2.polylines(g,[np.round(q*16).astype(np.int32)],False,hx(c[0] if c else INK),int(w),cv2.LINE_AA,4)
    return g
def cut(g0,Q,pal,outs=(),bars=(),open_=(),pre=(),inkl=(),k=3,ink=74,barrier=76,w=1,auto=True,small=.12,thin=11,paper=236,keep=.02,min_=0,edge=215,med=7,bhat=40,zone=(),sl=9,ins=(),foreign=(),far=30,fillh=90,cap=0,big=15):
    if isinstance(g0,str):g0=rd(g0)
    g=ed(g0,pre,inkl);Q=np.array(Q,float);x0,y0=np.floor(Q.min(0)).astype(int)-10;x1,y1=np.ceil(Q.max(0)).astype(int)+10;x0=max(x0,0);y0=max(y0,0)
    c0=g[y0:y1,x0:x1];c=cv2.resize(c0,None,fx=k,fy=k,interpolation=cv2.INTER_CUBIC);H,W=c.shape[:2];Pin=pm(c.shape,(Q-[x0,y0])*k)
    free=(c.max(2)>=barrier).astype(np.uint8)
    for L in bars:cv2.polylines(free,[np.round((np.array(L,float)-[x0,y0])*k).astype(np.int32)],False,0,5)
    free[~Pin]=0;n,l=cv2.connectedComponents(free,connectivity=4);bad=(c.min(2)>=paper)&Pin;nb,lb,sb,_=cv2.connectedComponentsWithStats(bad.astype(np.uint8));bad=np.isin(lb,[i for i in range(1,nb) if sb[i,4]>big*k*k]);
    O=np.zeros((H,W),bool)
    for z in open_:O|=pm(c.shape,(np.array(z,float)-[x0,y0])*k)
    band=Pin&~(cv2.erode(cv2.copyMakeBorder(Pin.astype(np.uint8),1,1,1,1,cv2.BORDER_CONSTANT,value=0),np.ones((5,5),np.uint8))[1:-1,1:-1]>0)&~O;ar=np.bincount(l.ravel(),minlength=n);AU={int(i) for i in np.unique(l[band]) if i and ar[i]<small*Pin.sum()} if auto else set()
    ids=AU|{int(l[min(max(int((y-y0)*k),0),H-1),min(max(int((x-x0)*k),0),W-1)]) for x,y in outs}-{0};ids-={int(l[min(max(int((y-y0)*k),0),H-1),min(max(int((x-x0)*k),0),W-1)]) for x,y in ins};bad|=np.isin(l,list(ids)) if ids else False
    if foreign:      # anything drawn in a neighbour's colours goes
        CC=np.array([hx(q) for q in list(pal)+list(foreign)],np.uint8);LL=cv2.cvtColor(CC[None],cv2.COLOR_BGR2LAB)[0].astype(np.float32);cb=cv2.cvtColor(cv2.bilateralFilter(c,9,40,7),cv2.COLOR_BGR2LAB).astype(np.float32);b_=np.full((H,W),1e9,np.float32);w_=np.zeros((H,W),np.uint8)
        for i in range(len(CC)):d=((cb-LL[i])**2*np.array([.5,1.3,1.3],np.float32)).sum(2);z=d<b_;b_[z]=d[z];w_[z]=i
        z=((w_>=len(pal))&(c.max(2)>=max(barrier,90))).astype(np.uint8);z=cv2.morphologyEx(z,cv2.MORPH_OPEN,cv2.getStructuringElement(2,(7,7)));nb,lb,sb,_=cv2.connectedComponentsWithStats(z);bad|=np.isin(lb,[i for i in range(1,nb) if sb[i,4]>far*k*k])
    m=(Pin&~(cv2.dilate(bad.astype(np.uint8),cv2.getStructuringElement(2,(5,5)))>0)).astype(np.uint8);m=cv2.morphologyEx(m,cv2.MORPH_OPEN,cv2.getStructuringElement(2,(9,9)))
    nn,ll,ss,_=cv2.connectedComponentsWithStats(m);mx=ss[1:,4].max();m=np.isin(ll,[i for i in range(1,nn) if ss[i,4]>keep*mx and ss[i,4]>min_*k*k]).astype(np.uint8)
    if foreign and fillh:n_,l_,s_,_=cv2.connectedComponentsWithStats((m==0).astype(np.uint8),connectivity=4);e_=set(l_[0])|set(l_[-1])|set(l_[:,0])|set(l_[:,-1]);m[np.isin(l_,[i for i in range(1,n_) if i not in e_ and s_[i,4]<fillh*k*k])]=1
    c=cv2.bilateralFilter(c,9,40,7);C=np.array([hx(INK)]+[hx(q) for q in pal],np.uint8);LC=cv2.cvtColor(C[None],cv2.COLOR_BGR2LAB)[0].astype(np.float32);IL=cv2.cvtColor(c,cv2.COLOR_BGR2LAB).astype(np.float32);best=np.full((H,W),1e9,np.float32);q=np.zeros((H,W),np.uint8);bl=best.copy();ql=q.copy();lit=[i for i in range(1,len(C)) if C[i].max()>=150]
    for i in range(len(C)):
        d=((IL-LC[i])**2*np.array([.7,1.2,1.2],np.float32)).sum(2)
        for z,no in zone:      # in this area these colours do not occur
            if i and pal[i-1] in no:d[pm(c.shape,(np.array(z,float)-[x0,y0])*k)]=1e9
        z=d<best;best[z]=d[z];q[z]=i;z=(d<bl)&(i in lit);bl[z]=d[z];ql[z]=i
    q[c.max(2)<ink]=0;Lx=c.max(2);bh=cv2.morphologyEx(Lx,cv2.MORPH_CLOSE,cv2.getStructuringElement(2,(21,21))).astype(int)-Lx;q[(bh>bhat)&(Lx<158)]=0
    r=np.zeros((H,W),bool);dark=[i for i in range(1,len(C)) if C[i].max()<150]
    if dark and len(dark)<len(C)-1:      # the soft edge of a line between light colours is line, not a dark colour
        z=np.isin(q,dark).astype(np.uint8);lt=((q>0)&(z==0)).astype(np.uint8);fat=cv2.dilate(cv2.morphologyEx(z,cv2.MORPH_OPEN,cv2.getStructuringElement(2,(thin,thin))),np.ones((5,5),np.uint8))>0;r=(z>0)&~fat&(cv2.dilate(lt,np.ones((9,9),np.uint8))>0);q[r&(Lx<120)]=0;r&=Lx>=120
    U=r&(q>0);q[U]=0;F=np.zeros((H,W),np.uint8)      # a hair of the wrong colour along a line takes the colour next to it
    for i in range(1,len(C)):z=cv2.morphologyEx((q==i).astype(np.uint8),cv2.MORPH_OPEN,cv2.getStructuringElement(2,(sl,sl)));F[z>0]=i
    if (F>0).any():_,lb=cv2.distanceTransformWithLabels((F==0).astype(np.uint8),2,5,labelType=cv2.DIST_LABEL_PIXEL);LT=np.zeros(lb.max()+1,np.uint8);LT[lb[F>0]]=F[F>0];r=U|(q>0)&(F==0)&(cv2.dilate((q==0).astype(np.uint8),np.ones((7,7),np.uint8))>0);q[r]=LT[lb][r]
    q=cv2.medianBlur(q,med);dt=cv2.distanceTransform(m,2,5);q[(dt<4.6*k/3)&(m>0)&(c.max(2)<edge)&~O]=0
    sm=np.zeros((H,W),bool)      # crumbs join what is around them
    for i in range(1,len(C)):nz,lz,sz,_=cv2.connectedComponentsWithStats(((q==i)&(m>0)).astype(np.uint8));sm|=np.isin(lz,[j for j in range(1,nz) if sz[j,4]<=9*k*k])
    B=(q>0)&~sm&(m>0)
    if sm.any() and B.any():_,lb=cv2.distanceTransformWithLabels((~B).astype(np.uint8),2,5,labelType=cv2.DIST_LABEL_PIXEL);LT=np.zeros(lb.max()+1,np.uint8);LT[lb[B]]=q[B];q[sm]=LT[lb][sm]
    if cap:      # a neighbour in the dark is not part of the line: keep the line this wide at most
        r_=int(cap*k);rg=((m>0)&~(cv2.dilate(((q>0)&(m>0)).astype(np.uint8),cv2.getStructuringElement(2,(2*r_+1,)*2))>0));m[rg]=0;m=cv2.morphologyEx(m,cv2.MORPH_OPEN,cv2.getStructuringElement(2,(7,7)))
    if w:m2=cv2.dilate(m,cv2.getStructuringElement(2,(2*w+1,)*2));m2[O]=m[O];q[(dt==0)]=0;m=m2
    # colour that sits outside the line as a thin rim is line
    dv=lambda P_:[[[round(x/k+x0,1),round(y/k+y0,1)] for x,y in r] for r in P_];o=dict(sil=dv(poly(m,0,0,1,.5)),cols=[])
    body=((q>0)&(m>0)).astype(np.uint8);bd=cv2.dilate(body,np.ones((3,3),np.uint8));bd[(m==0)]=0
    xt=lambda z:z|(cv2.dilate(z,np.ones((9,9),np.uint8))&O.astype(np.uint8));bd=xt(bd)      # at a cut edge the colour runs right over the end, so no hairline shows at the joint
    o['cols'].append([pal[0],dv(poly(bd,0,0,1,.5))])
    for i in range(2,len(pal)+1):
        z=((q==i)&(m>0)).astype(np.uint8);z=xt(cv2.dilate(z,np.ones((5,5),np.uint8))&bd);P_=poly(z,0,0,1,.5)
        if P_:o['cols'].append([pal[i-1],dv(P_)])
    return o
def move(p,f):r=lambda S:[[[round(v,1) for v in f(x,y)] for x,y in q] for q in S];return dict(sil=r(p['sil']),cols=[[c,r(q)] for c,q in p['cols']])
def put_in(name,parts,**k):
    D=json.load(open(f'art/{name}.json'));D['parts'].update(parts);D.update(k);json.dump(D,open(f'art/{name}.json','w'));print(name,list(parts))
