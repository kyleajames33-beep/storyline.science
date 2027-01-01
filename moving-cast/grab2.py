"""Join saved zoom pieces of ONE ChatGPT picture at full size. Every helper passes his own files, so nobody gets somebody else's pieces.
  python3 grab2.py OUT.png WIDTH HEIGHT FILE@x,y FILE@x,y ...      WIDTH HEIGHT = naturalWidth naturalHeight; x,y = how far the picture was shifted, in CSS pixels (what went into __p(x,y)); devicePixelRatio 1.5
Says OK only if the overlaps fit."""
import sys,cv2,numpy as np
out,W,H,*P=sys.argv[1:];W,H=int(W),int(H);o=np.zeros((H,W,3),np.uint8);done=np.zeros((H,W),bool);worst=0
for q in P:
    f,xy=q.rsplit('@',1);x,y=[round(float(v)*1.5) for v in xy.split(',')];a=cv2.imread(f);assert a is not None,f
    a=a[:-2,:-2];h,w=min(a.shape[0],H-y),min(a.shape[1],W-x);a=a[:h,:w];m=done[y:y+h,x:x+w]
    if m.any():worst=max(worst,float(np.abs(o[y:y+h,x:x+w].astype(int)-a)[m].mean()))
    o[y:y+h,x:x+w][~m]=a[~m];done[y:y+h,x:x+w]=True
miss=(~done).mean()
# a last line or column of a pixel or two may be missing: repeat the neighbour
if miss and miss<.01:
    ys=np.flatnonzero(done.any(1));xs=np.flatnonzero(done.any(0));o[ys.max()+1:]=o[ys.max()];o[:,xs.max()+1:]=o[:,xs.max():xs.max()+1];miss=0
cv2.imwrite(out,o);print(out,(W,H),'overlap %.2f'%worst,'missing %.1f%%'%(miss*100),'OK' if worst<3 and miss==0 else 'BAD: wrong offsets or wrong files')
