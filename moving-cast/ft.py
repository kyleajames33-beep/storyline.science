"""Fine tracing, for whole drawn arms and coats (29 Dec). A piece keeps the drawing's own lines, thin ones too. Its edge is inked only where the drawing has a line there: where it was cut out of the rest (a sleeve at the shoulder) there is no line and no seam.
a=Art('snow'); a.paint([...],'#4c5f6d'); a.ink([...],8); P['armN']=a.part(outline,[('#4c5f6d',),...],seeds=[(x,y)])   coordinates = the drawing's"""
import cv2,numpy as np,json
INK='#1a1512';U=3;R2='/home/claude/w/masters/ep2/people/'
hx=lambda h:[int(h[i:i+2],16) for i in(5,3,1)]
el=lambda r:cv2.getStructuringElement(2,(2*r+1,2*r+1))
def pm(sh,P):m=np.zeros(sh[:2],np.uint8);cv2.fillPoly(m,[np.round(np.array(P,float)*16).astype(np.int32)],1,cv2.LINE_8,4);return m>0
def spline(P,closed=False,n=10):
    P=np.array(P,float);N=len(P);o=[]
    for i in range(N if closed else N-1):
        a,b,c,d=(P[(i+k)%N] if closed else P[min(max(i+k,0),N-1)] for k in(-1,0,1,2))
        for t in np.linspace(0,1,n,endpoint=False):o.append(.5*((2*b)+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3))
    if not closed:o.append(P[-1])
    return [tuple(q) for q in np.array(o)]
def poly(m,x0,y0,eps=.36,mn=5):      # m: mask at U times the size
    a=cv2.copyMakeBorder(m.astype(np.uint8)*255,6,6,6,6,cv2.BORDER_CONSTANT);a=(cv2.GaussianBlur(a,(0,0),1.5)>127).astype(np.uint8);c,_=cv2.findContours(a,cv2.RETR_CCOMP,cv2.CHAIN_APPROX_NONE);o=[]
    for k in c:
        if cv2.contourArea(k)<mn*U*U:continue
        q=k[:,0].astype(np.float32);w=7
        if len(q)>40:ker=np.hanning(w+2)[1:-1];ker/=ker.sum();pd=np.vstack([q[-w:],q,q[:w]]);q=np.stack([np.convolve(pd[:,j],ker,'same')[w:-w] for j in(0,1)],1)
        q=cv2.approxPolyDP(q.reshape(-1,1,2).astype(np.float32),eps*U,True)[:,0];q=(q+.5)/U-6/U+[x0,y0]-0;r=[]
        for i in range(len(q)):
            u,v=q[i],q[(i+1)%len(q)];n=max(1,int(np.hypot(*(v-u))/16));r+=[(u+(v-u)*t/n).round(1).tolist() for t in range(n)]
        if len(r)>2:o.append(r)
    return o
class Art:
    """lut: lifts very dark cloth so that its lines show (pairs [in...],[out...]). warp: 2x3 matrix from the drawing to the person's own coordinates. white: outlines whose white is not paper. gaps: then only white that reaches the edge of the page is paper, and the gaps at these points"""
    def __init__(s,f,lut=None,warp=None,size=None,white=(),paper=244,gaps=None):
        g=f if isinstance(f,np.ndarray) else cv2.imread(f if '/' in f else R2+f+'.png',cv2.IMREAD_UNCHANGED)
        if g.ndim==3 and g.shape[2]==4:a=g[...,3:]/255.;g=(g[...,:3]*a+255*(1-a)).astype(np.uint8)
        if warp is not None:g=cv2.warpAffine(g,np.float32(warp),size or (g.shape[1],g.shape[0]),flags=cv2.INTER_CUBIC,borderValue=(255,255,255))
        s.raw=g;s.lut=lut;w=(g.min(2)>=paper);
        for q in white:w&=~pm(g.shape,q)
        n,l,st,_=cv2.connectedComponentsWithStats(w.astype(np.uint8));edge=set(l[0])|set(l[-1])|set(l[:,0])|set(l[:,-1]);s.ext=np.isin(l,[i for i in range(1,n) if st[i,4]>140]) if gaps is None else np.isin(l,[i for i in (edge|{int(l[int(y),int(x)]) for x,y in gaps})-{0}]);s.g=s.lift(g);s.pad=np.zeros(g.shape[:2],bool);s.X=s.pad.copy()
    def lift(s,g):
        if s.lut is None:return g.copy()
        m=g.max(2).astype(np.float32);T=np.interp(m,*s.lut);return np.clip(g*(T/np.maximum(m,1))[...,None],0,255).astype(np.uint8)
    def L(s,c):return [int(v) for v in s.lift(np.array([[hx(c)]],np.uint8))[0,0]]
    def paint(s,P,c,curve=False):m=pm(s.g.shape,spline(P,True) if curve else P);s.g[m]=s.L(c);s.pad|=m;s.ext&=~m;s.X&=~m;return s
    def ink(s,P,w=8,curve=True):
        q=np.round(np.array(spline(P) if curve else P,float)*16).astype(np.int32);cv2.polylines(s.g,[q],False,s.L('#0c0a0a'),int(w),cv2.LINE_AA,4);k=np.zeros(s.g.shape[:2],np.uint8);cv2.polylines(k,[q],False,1,max(1,int(w)),cv2.LINE_8,4);s.X|=k>0;s.pad|=cv2.dilate(k,el(2))>0;s.ext&=~(cv2.dilate(k,el(1))>0);return s
    def wipe(s,P):m=pm(s.g.shape,P);s.g[m]=255;s.ext|=m;s.pad&=~m;s.X&=~m;return s      # this part of the drawing isn't there
    def dark(s,P,hi=95):m=pm(s.g.shape,P)&(cv2.GaussianBlur(s.raw,(0,0),.8).max(2)>hi);s.g[m]=255;s.ext|=m;return s      # inside P only what is dark is there (a brow on a face)
    def only(s,P,hi=102,ch=0):m=pm(s.g.shape,P)&(cv2.GaussianBlur(s.raw,(0,0),.8)[...,ch]>hi);s.g[m]=255;s.ext|=m;return s      # inside P only what has little blue is there (ginger hair on skin)
    def nohair(s,P,skin,lo=100):m=(cv2.GaussianBlur(s.raw,(0,0),.8)[...,0]<lo)&(s.raw.max(2)>92);m=cv2.morphologyEx(m.astype(np.uint8),cv2.MORPH_OPEN,el(3));m=(cv2.dilate(m,el(1))>0)&pm(s.g.shape,P)&~s.pad;s.g[m]=s.L(skin);s.pad|=m;s.ext&=~m;return s      # and the other way round: under the ginger hair the skin goes on
    def join(s,o,P):m=pm(s.g.shape,P);s.g[m]=o.g[m];s.ext[m]=o.ext[m];s.pad[m]=o.pad[m];return s
    def part(s,P,pal,seeds=(),most=.6,grow=9,th=56,ridge=26,noink=None,drop=(),small=30,allin=False,walls=(),rv=150):
        """P: outline round the piece. shapes that lie mostly in it belong to it; seeds: points in shapes that go on past the outline and are cut off there. walls: lines that part two shapes the drawing leaves joined (no ink is added). pal: [(colour in the drawing, colour to paint),...], the first is the ground"""
        pal=[(p,p) if isinstance(p,str) else (p[0],p[-1]) for p in pal];H,W=s.g.shape[:2];PM=pm(s.g.shape,P)
        for q in drop:PM&=~pm(s.g.shape,q)
        ys,xs=np.where(PM);y0,y1,x0,x1=max(ys.min()-170,0),min(ys.max()+171,H),max(xs.min()-170,0),min(xs.max()+171,W);S=(slice(y0,y1),slice(x0,x1))
        g=s.g[S];PM=PM[S];ext=s.ext[S];X=s.X[S];v=g.max(2).astype(np.float32);bv=cv2.GaussianBlur(v,(0,0),.7);bh=cv2.morphologyEx(bv,cv2.MORPH_BLACKHAT,el(5));ink=(bv<th)|((bh>ridge)&(bv<rv));ink&=~ext
        rim=cv2.dilate(ext.astype(np.uint8),el(3))>0;non=(~ink&~ext&~(rim&~s.pad[S])).astype(np.uint8);non=cv2.morphologyEx(non,cv2.MORPH_OPEN,np.ones((3,3),np.uint8));WL=np.zeros((H,W),np.uint8)
        for q in walls:cv2.polylines(WL,[np.round(np.array(q,float)).astype(np.int32)],False,1,3)
        non[WL[S]>0]=0;n,l=cv2.connectedComponents(non,connectivity=4);a=np.bincount(l.ravel(),minlength=n);b=np.bincount(l[PM],minlength=n);sd={int(l[int(y)-y0,int(x)-x0]) for x,y in seeds if 0<=int(y)-y0<l.shape[0] and 0<=int(x)-x0<l.shape[1]}-{0}
        full=[i for i in range(1,n) if a[i]>6 and b[i]/a[i]>most];cut=[i for i in range(1,n) if i not in full and (i in sd or allin)];M=np.isin(l,full)&(cv2.dilate(PM.astype(np.uint8),el(5))>0);mc=(np.isin(l,cut)&PM).astype(np.uint8);_,lc=cv2.connectedComponents(mc,connectivity=4);kc=np.unique(lc) if allin else [int(lc[int(y)-y0,int(x)-x0]) for x,y in seeds if 0<=int(y)-y0<l.shape[0] and 0<=int(x)-x0<l.shape[1]];M|=np.isin(lc,[i for i in kc if i])&(mc>0)
        n2,l2,st,_=cv2.connectedComponentsWithStats(M.astype(np.uint8));M=np.isin(l2,[i for i in range(1,n2) if st[i][4]>10]);M|=(cv2.dilate(M.astype(np.uint8),el(3))>0)&(WL[S]>0)&~ext;M|=(cv2.dilate(M.astype(np.uint8),el(grow))>0)&(ink|X)&PM;M=cv2.morphologyEx(M.astype(np.uint8),cv2.MORPH_CLOSE,np.ones((3,3),np.uint8))
        # loose bits of somebody else's line
        n2,l2,st,_=cv2.connectedComponentsWithStats(M);M=np.isin(l2,[i for i in range(1,n2) if st[i][4]>120]).astype(np.uint8)
        ys,xs=np.where(M);b0,b1,a0,a1=max(ys.min()-12,0),ys.max()+13,max(xs.min()-12,0),xs.max()+13;z=(slice(b0,b1),slice(a0,a1));M=M[z];g=g[z];ext=ext[z];X=X[z];ink=ink[z];y0,x0=y0+b0,x0+a0;S=(slice(y0,y0+M.shape[0]),slice(x0,x0+M.shape[1]))
        up=lambda m:cv2.resize(m.astype(np.float32),None,fx=U,fy=U,interpolation=cv2.INTER_LINEAR);g3=cv2.resize(g,None,fx=U,fy=U,interpolation=cv2.INTER_CUBIC);ne=cv2.dilate(ext.astype(np.uint8),el(4));ex3=(up(ne)>.5)&(g3.min(2)>135)&(up(s.pad[S]&~ext)<.5);ex3|=up(ext)>.5
        M3=(up(M)>.5)|((up(cv2.dilate(M,el(3)))>.5)&(up(cv2.dilate(ext.astype(np.uint8),el(5)))>.5));M3&=~ex3
        v3=cv2.GaussianBlur(g3.max(2).astype(np.float32),(0,0),1.5);b3=cv2.morphologyEx(v3,cv2.MORPH_BLACKHAT,el(15));i3=((v3<th)|((b3>ridge)&(v3<rv)))
        near=(up(cv2.dilate(ext.astype(np.uint8),el(4)))>.5)&(up(cv2.dilate(ink.astype(np.uint8),el(3)))>.5);i3|=near&(g3.max(2)<150);i3&=M3      # the soft outer half of the outline is ink too
        if noink is not None:i3&=~(up(pm(s.g.shape,noink)[S])>.5)
        # colours: only pixels well clear of a line are asked, the rest take after their neighbour
        C=np.array([s.L(c) for c,_ in pal],np.uint8);LC=cv2.cvtColor(C[None],cv2.COLOR_BGR2LAB)[0].astype(np.float32);IL=cv2.cvtColor(cv2.bilateralFilter(g,7,26,4),cv2.COLOR_BGR2LAB).astype(np.float32);q=np.argmin(((IL[:,:,None]-LC[None,None])**2*np.array([.7,1.3,1.3],np.float32)).sum(3),2).astype(np.uint8)
        sure=(cv2.dilate((ink|ext).astype(np.uint8),el(1))==0)&(M>0);sure|=(s.pad[S]&~ink&(M>0));w=np.full(g.shape[:2],255,np.uint8);w[sure]=0
        if sure.any():
            _,lb=cv2.distanceTransformWithLabels(w,2,5,labelType=cv2.DIST_LABEL_PIXEL);T=np.zeros(lb.max()+1,np.uint8);T[lb[sure]]=q[sure];q=T[lb]
        q=cv2.medianBlur(q,5)
        for j in range(1,len(pal)):
            n2,l2,st,_=cv2.connectedComponentsWithStats(((q==j)&(M>0)).astype(np.uint8));bad=np.isin(l2,[i for i in range(1,n2) if st[i][4]<small]);
            if bad.any():q[bad]=0 if j<3 else 255
        if (q==255).any():w=np.full(q.shape,255,np.uint8);w[q!=255]=0;_,lb=cv2.distanceTransformWithLabels(w,2,5,labelType=cv2.DIST_LABEL_PIXEL);T=np.zeros(lb.max()+1,np.uint8);T[lb[q!=255]]=q[q!=255];q=T[lb]
        C3=M3&~(cv2.dilate(ex3.astype(np.uint8),el(6))>0)|(M3&~i3);cols=[[pal[0][1],poly(C3,x0,y0)]];soft=[cv2.GaussianBlur(up(q==j),(0,0),2.2) for j in range(len(pal))];best=np.argmax(np.stack(soft),0)
        for j in range(1,len(pal)):
            m=(cv2.dilate((best==j).astype(np.uint8),el(3))>0)&C3      # a hair over the one before, so nothing shows between them
            if (best==j).sum()<60:continue
            if m.sum()<60:continue
            k=poly(m,x0,y0,mn=8)
            if k:cols.append([pal[j][1],k])
        k=poly(i3,x0,y0,eps=.3,mn=3)
        if k:cols.append([INK,k])
        core=(cv2.erode(M3.astype(np.uint8),el(4))>0)|i3|(M3&(up(cv2.dilate(ext.astype(np.uint8),el(4)))>.5));return dict(sil=poly(core,x0,y0),cols=cols)
def save(name,P,eyes=None,**k):
    json.dump(dict(parts=P,eyes=eyes or {},**k),open(f'/home/claude/w/kit/art/{name}.json','w'));print(name,'points',sum(len(a) for v in P.values() for a in v['sil'])+sum(len(a) for v in P.values() for c in v['cols'] for a in c[1]))
rnd=lambda S_:[[round(float(x),1),round(float(y),1)] for x,y in spline(S_,True)]
