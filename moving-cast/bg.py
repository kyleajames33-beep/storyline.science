"""A painted background turned into flat shapes: sky (colours only), clouds, land, leaves. Everything is points, so anything can sway."""
from trace import *
def shapes(g,mask,k=14,mn=26,eps=.55,U=2,ink=0,merge=0):      # merge: colours closer than this (Lab) become one, so a plain board stays plain
    # ink=70..90: thin drawn lines darker than this are kept whole and drawn last (cracks, tiles, outlines)
    if ink:
        v=g.max(2);bl=cv2.GaussianBlur(v,(0,0),7);im=((v<ink)&(v.astype(int)<bl.astype(int)-14)|(v<ink*.62))&mask;im=im.astype(np.uint8);n,l,s,_c=cv2.connectedComponentsWithStats(im);im=(np.isin(l,np.where(s[:,4]>9)[0])&(l>0)).astype(np.uint8);g=cv2.inpaint(g,cv2.dilate(im,np.ones((3,3),np.uint8))*255,3,cv2.INPAINT_TELEA);out=shapes(g,mask,k,mn,eps,U);P=bpoly(im,3,.4,5);col=np.median(np.array(cv2.cvtColor(cv2.merge([v,v,v]),cv2.COLOR_BGR2LAB)[im>0]),0);out.append(['#1f1713',P]);return out
    f=cv2.bilateralFilter(g,9,28,7);f=cv2.bilateralFilter(f,9,22,7);L=cv2.cvtColor(f,cv2.COLOR_BGR2LAB).astype(np.float32);X=L[mask];cv2.setRNGSeed(5);r=np.random.default_rng(1);X=X[r.integers(0,len(X),40000)];_,_,c=cv2.kmeans(X,k,None,(3,50,.2),3,cv2.KMEANS_PP_CENTERS)
    if merge:
        n_=np.bincount(np.argmin(((X[:,None]-c[None])**2).sum(2),1),minlength=k).astype(float);c=c.copy()
        while True:
            D_=np.sqrt(((c[:,None]-c[None])**2).sum(2));D_[np.arange(len(c)),np.arange(len(c))]=1e9;i_,j_=np.unravel_index(D_.argmin(),D_.shape)
            if D_[i_,j_]>merge or len(c)<4:break
            c[i_]=(c[i_]*n_[i_]+c[j_]*n_[j_])/max(1,n_[i_]+n_[j_]);n_[i_]+=n_[j_];c=np.delete(c,j_,0);n_=np.delete(n_,j_)
        k=len(c)
    q=np.zeros(mask.shape,np.uint8);best=np.full(mask.shape,1e9,np.float32)
    for i in range(k):
        d=((L-c[i])**2*np.array([.8,1.2,1.2],np.float32)).sum(2);m=d<best;best[m]=d[m];q[m]=i+1
    q=cv2.medianBlur(q,3);q[~mask]=0
    # crumbs join whatever surrounds them
    for _ in range(2):
        bad=np.zeros(mask.shape,bool)
        for i in range(1,k+1):
            n,l,s,_c=cv2.connectedComponentsWithStats((q==i).astype(np.uint8),connectivity=4);bad|=(s[:,4]<mn)[l]&(q==i)
        z=q.copy();z[bad]=0
        for _i in range(14):
            h=(z==0)&mask
            if not h.any():break
            d=cv2.dilate(z,np.ones((3,3),np.uint8));z[h]=d[h]
        q=z
    C=cv2.cvtColor(c[None].clip(0,255).astype(np.uint8),cv2.COLOR_LAB2BGR)[0];hexs=['#%02x%02x%02x'%tuple(int(v) for v in x[::-1]) for x in C];n=np.bincount(q[mask],minlength=k+1);o=[]
    order=sorted([i for i in range(1,k+1) if n[i]],key=lambda i:-n[i]);o.append([hexs[order[0]-1],bpoly(mask.astype(np.uint8),U,eps)])
    for i in order[1:]:
        m=cv2.dilate((q==i).astype(np.uint8),np.ones((3,3),np.uint8))&mask.astype(np.uint8);P=bpoly(m,U,eps)
        if P:o.append([hexs[i-1],P])
    return o
def bpoly(m,U=2,eps=.55,small=10):
    a=cv2.copyMakeBorder(m*255,2,2,2,2,cv2.BORDER_REPLICATE);a=cv2.resize(a,None,fx=U,fy=U,interpolation=cv2.INTER_LINEAR);a=(cv2.GaussianBlur(a,(0,0),1.5)>127).astype(np.uint8);c,_=cv2.findContours(a,cv2.RETR_CCOMP,cv2.CHAIN_APPROX_NONE);o=[]
    for k in c:
        if cv2.contourArea(k)<small*U*U:continue
        q=cv2.approxPolyDP(k,eps*U,True)[:,0].astype(float);q=((q+.5)/U-2.5).round(1).tolist()
        if len(q)>2:o.append(q)
    return o
def bgsave(name,L,**k):json.dump(dict(layers=L,**k),open(f'/home/claude/w/kit/art/{name}.json','w'));print(name,{n:(len(v),sum(len(q) for c in v for q in c[1])) for n,v in L.items()})
