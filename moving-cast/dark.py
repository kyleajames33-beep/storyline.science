# black coats: lift the dark end so the drawn lines can be told from the cloth, trace, then put the real colours back
from trace import *
def lift(g):
    m=g.max(2).astype(np.float32);T=np.interp(m,[0,20,33,46,62,110,255],[0,20,62,86,98,125,255]);return np.clip(g*(T/np.maximum(m,1))[...,None],0,255).astype(np.uint8)
def grey(p,P,lo=30,hi=125,c=16):      # cloth only: neutral and dark, nothing pale and no wood
    g=p.g.astype(int);m=pm(p.U.shape,P)&(g.max(2)<hi)&(abs(g[...,2]-g[...,0])<c);p.U|=cv2.morphologyEx(m.astype(np.uint8),cv2.MORPH_OPEN,cv2.getStructuringElement(2,(7,7)))>0;return p
def recol(p,M):p['cols']=[[M.get(c,c),q] for c,q in p['cols']];return p
def pick(p,P,*Q,warm=None):      # the drawn shapes under these points, only inside this outline, without the soft rim of the paper
    ids=[int(p.l[int(y),int(x)]) for x,y in Q];m=(np.isin(p.l,[i for i in ids if i])&pm(p.U.shape,P)&(p.g.min(2)<244)).astype(np.uint8)
    if warm:m&=(cv2.GaussianBlur(p.g,(0,0),1.2).astype(int)[...,2]-cv2.GaussianBlur(p.g,(0,0),1.2).astype(int)[...,0]>warm).astype(np.uint8)
    m=m;p.U|=cv2.morphologyEx(m,cv2.MORPH_OPEN,cv2.getStructuringElement(2,(5,5)))>0;return p
def rim(p,lim=86):      # everything dark just outside the shape is its outline, not cloth
    m=~p.U&~p.X&(p.g.max(2)<lim);p.g[m]=hx(INK);return p
def ring(p,n=9):      # one even outline round the whole piece, nothing else outside it
    n_,l,st,_=cv2.connectedComponentsWithStats(p.U.astype(np.uint8));big=st[1:,4].max();p.U&=np.isin(l,[i for i in range(1,n_) if st[i,4]>big*.06])
    o=~p.U&~p.X;d=cv2.dilate(p.U.astype(np.uint8),cv2.getStructuringElement(2,(n,n)))>0;p.g[o]=(255,255,255);p.g[o&d]=hx(INK);return p
