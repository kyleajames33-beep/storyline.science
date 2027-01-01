"""Things and germs of Episode 4: one drawing on white -> pieces. All points are pixels of the drawing (props/NAME.png), and so is everything that comes out.
p=Prop('pox')  p.fig = the drawing without its white page.  p.piece('legL',outline,ext=outline behind the body)  p.flat(P,(x,y)) paints P in the colour found at x,y  p.line([...],w)  p.save()"""
from r6lib import *
import os
PD='/home/claude/w/masters/ep4/props/'
class Prop(Set):
    def __init__(s,f,tb=70,png=None,box=None,**k):
        g=cv2.imread(png or PD+f+'.png',cv2.IMREAD_UNCHANGED)
        if g.shape[2]==4:al=g[...,3:]/255.;g=(g[...,:3]*al+255*(1-al)).astype(np.uint8)
        if box:x0,y0,x1,y1=box;g=g[y0:y1,x0:x1]
        h,w=g.shape[:2];s.q=min(900/h,1620/w,1.7);c=np.full((941,1672,3),255,np.uint8);r=cv2.resize(g,(round(w*s.q),round(h*s.q)),interpolation=cv2.INTER_AREA if s.q<1 else cv2.INTER_CUBIC);c[20:20+r.shape[0],20:20+r.shape[1]]=r;t='/tmp/r6/_prop_%d.png'%os.getpid();cv2.imwrite(t,c);super().__init__(t,tb=tb,**k);os.remove(t);s.name=f;s.w,s.h=w,h
        wh=(s.g.min(2)>238).astype(np.uint8);n,l,st,_=cv2.connectedComponentsWithStats(wh,connectivity=4);e=set(np.unique(l[0]))|set(np.unique(l[-1]))|set(np.unique(l[:,0]));e-={0};bg=np.isin(l,list(e));s.fig=opn(~bg,2);s.fig=big(s.fig,300);s.fig&=~(dil(bg,3)&(s.g.min(2)>150))      # the pale rim of the page goes
    def copy(s):o=super().copy();o.fig=s.fig.copy();return o
    def c(s,P):return P if isinstance(P,np.ndarray) else [(x*s.q+20,y*s.q+20) for x,y in P]
    def M(s,P):return s.m(s.c(P))
    def at(s,x,y,r=3):return s.col(x*s.q+20,y*s.q+20,r)
    def flat(s,P,at):s.g[s.M(P) if not isinstance(P,np.ndarray) else P]=hx(s.at(*at) if not isinstance(at,str) else at);return s
    def line(s,P,w,c=None,curve=True):s.ink(s.c(P),w*s.q,c or s.K,curve=curve);return s
    K='#0c0a0a'
    def hole(s,P):s.fig&=~s.M(P);return s
    def piece(s,n,P=None,ext=None,sp=0,minus=None,**k):      # ext: where the piece goes on behind something else, in its own nearest colours
        m=(s.fig if P is None else s.M(P)&s.fig);g=s.g
        if minus is not None:m&=~minus
        if sp:m=opn(m,int(sp*s.q*Z))      # thin stubs of the neighbour's line go
        m=big(m,200)
        if ext is not None:E=s.M(ext)&~m;g=s.lift(E,ok=m&~dil(s.g.max(2)<90,3) if (m&~dil(s.g.max(2)<90,3)).any() else m);m=m|E
        o=s.copy();o.L={};o.g=g;o.lay(n,m,**{**dict(mn=60,ink='#0c0a0a',merge=6),**k});s.L[n]=[[c,[[[round((x/S19-20)/s.q,1),round((y/S19-20)/s.q,1)] for x,y in p] for p in Q]] for c,Q in o.L[n]];return m
def save(name,L,**k):json.dump(dict(layers=L,**k),open(OUT+name+'.json','w'),separators=(',',':'));print(name,{n:(len(v),sum(len(q) for c in v for q in c[1])) for n,v in L.items()},round(os.path.getsize(OUT+name+'.json')/1e3),'kB')
