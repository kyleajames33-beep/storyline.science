# Jayden's one set of painted colours (the right-hand values of build_jaypot.py) for the drawings of list R3 (Episode 4). pal(sk='#as drawn',...) -> pairs (as drawn, as painted)
import os;os.environ['MD']='/home/claude/w/masters/ep4/people/'
from regs import *
# the smoother edges worked out for the school kids (kidset.py), copied so that this set does not depend on it
import regs as _rg
from regs import _pm
from ft import *
class Reg(_rg.Reg):      # as Reg, but the outer edge of the lines is taken a little further out (edge), which makes it smoother
    edge=170;soft=4.5;rv=150
    # rv: up to this brightness a thin dark shape counts as line. 62 for cloth with dark folds and for wicker, which would else turn into ink
    def __init__(s,f,th=56,rv=150,**k):
        super().__init__(f,th=th,**k);s.rv=rv
        if rv!=150:s.ink0,s.n0,s.l0,s.st0=_rg.fields(s.g,s.ext,th,26,rv)
    # a stroke of ink keeps its own smooth shape (not the steps of a small mask)
    def ink(s,P,w=8,curve=True):
        s.__dict__.setdefault('strokes',[]).append((np.array(spline(P) if curve else P,float),w));return super().ink(P,w,curve)
    def piece(s,pal,ids=(),cut={},add=(),less=(),noink=None,grow=9,th=None,tiny=260,small=60,spur=5,own=True,ridge=26,**k):
        """spur: line ends thinner than this (radius) that stick out of the piece are taken off; 0 leaves them (hair)"""
        M=s.mask(ids,cut,tiny)
        if own and hasattr(s,'own'):M|=s.own
        for p in add:M|=_pm(s.g.shape,p)
        if hasattr(s,'gone'):M&=~s.gone
        for p in less:M&=~_pm(s.g.shape,p)
        th=th or s.th0;v=s.g.max(2).astype(np.float32);bv=cv2.GaussianBlur(v,(0,0),.7);bh=cv2.morphologyEx(bv,cv2.MORPH_BLACKHAT,el(5));ink=((bv<s.edge)|((bh>26)&(bv<s.rv))|s.X)&~s.ext
        other=(s.l0>0)&~M&~s.pad;G=cv2.dilate(M.astype(np.uint8),el(grow))>0;U=M|(G&ink&~other)
        for p in less:U&=~_pm(s.g.shape,p)
        y,x=np.where(U);z=(slice(max(y.min()-20,0),y.max()+20),slice(max(x.min()-20,0),x.max()+20));u=U[z].astype(np.uint8);u=cv2.morphologyEx(u,cv2.MORPH_CLOSE,el(2))
        if spur:u=cv2.morphologyEx(u,cv2.MORPH_OPEN,el(spur));u=(cv2.GaussianBlur(u.astype(np.float32),(0,0),1.8)>.5).astype(np.uint8)
        PM=np.zeros_like(U);PM[z]=u>0;PM=(PM|(M&~s.gone if hasattr(s,'gone') else PM|M))&~other&~(s.ext&~s.pad)
        s._less=less;s._other=other;return s.trace(PM,M,pal,noink,small,th,ridge,s.rv)
    def trace(s,PM,M,pal,noink=None,small=60,th=36,ridge=26,rv=150):
        """PM: everything the piece holds, its lines too. M: its fields. What lies in PM but outside the fields is line."""
        pal=[(p,p) if isinstance(p,str) else (p[0],p[-1]) for p in pal];y,x=np.where(PM);y0,y1,x0,x1=max(y.min()-12,0),y.max()+13,max(x.min()-12,0),x.max()+13;S=(slice(y0,y1),slice(x0,x1));g=s.g[S];PM=PM[S];M=M[S]&PM;pad=s.pad[S];n=1
        y0,x0=y0+0,x0+0;up=lambda m:cv2.resize(m.astype(np.float32),None,fx=U,fy=U,interpolation=cv2.INTER_LINEAR);g3=cv2.resize(g,None,fx=U,fy=U,interpolation=cv2.INTER_CUBIC);ex=s.ext[S]&~pad;K3=np.zeros((g.shape[0]*U,g.shape[1]*U),np.uint8)
        for Q_,w_ in getattr(s,'strokes',[]):cv2.polylines(K3,[np.round(((Q_-[x0,y0]+.5)*U-.5)*16).astype(np.int32)],False,255,int(round(w_*U)),cv2.LINE_AA,4)
        K3=(K3>127)&(up(cv2.dilate(s.X[S].astype(np.uint8),el(1)))>.3)&(up(cv2.dilate(M.astype(np.uint8),el(9)))>.5)
        PM=PM&~(s.X[S]&~M);PM=PM|((cv2.dilate(PM.astype(np.uint8),el(2))>0)&ex);S3=cv2.GaussianBlur(up(PM),(0,0),s.soft)>.47;S4=cv2.GaussianBlur(up(PM),(0,0),8)>.5;no=up(cv2.dilate(s._other[S].astype(np.uint8),el(5)))>.5;S3=np.where(no,S4,S3)
        # where paper lies outside, the line's own soft edge says where it ends, not the steps of the small mask
        S3&=~((up(cv2.dilate(ex.astype(np.uint8),el(4)))>.5)&(up(pad)<.5)&(cv2.GaussianBlur(g3.max(2).astype(np.float32),(0,0),1.1)>=150))
        ot=cv2.GaussianBlur(up(s._other[S]&~s.X[S]&~pad),(0,0),4)>.5;S3|=K3&~ot
        for q in s._less:
            m_=np.zeros(S3.shape,np.uint8);cv2.fillPoly(m_,[np.round(((np.array(q,float)-[x0,y0]+.5)*U-.5)*16).astype(np.int32)],1,cv2.LINE_8,4);S3&=~(m_>0)
        v3=cv2.GaussianBlur(g3.max(2).astype(np.float32),(0,0),1.5);b3=cv2.morphologyEx(v3,cv2.MORPH_BLACKHAT,el(15));dark=(v3<th)|((b3>ridge)&(v3<rv))|(up(s.X[S])>.5);near=up(cv2.dilate(M.astype(np.uint8),el(2)))>.5;i3=S3&((dark&(up(M|pad)<=1))|~near);
        rim=(~M)&(cv2.dilate((~PM).astype(np.uint8),el(4))>0);i3|=S3&(up(rim)>.5)&(g3.max(2)<150);i3|=K3&S3
        if noink is not None:i3&=~(up(_pm(s.g.shape,noink)[S])>.5)
        C=np.array([s.L(c) for c,_ in pal],np.uint8);LC=cv2.cvtColor(C[None],cv2.COLOR_BGR2LAB)[0].astype(np.float32);IL=cv2.cvtColor(cv2.bilateralFilter(g,7,26,4),cv2.COLOR_BGR2LAB).astype(np.float32);DQ=((IL[:,:,None]-LC[None,None])**2*np.array([.7,1.3,1.3],np.float32)).sum(3)
        for Q_,ok in getattr(s,'zones',[]):      # inside Q_ only these painted colours are there
            zm=_pm(s.g.shape,Q_)[S]
            for j in range(len(pal)):
                if pal[j][1] not in ok:DQ[zm,j]+=1e7
        q=np.argmin(DQ,2).astype(np.uint8)
        v=cv2.GaussianBlur(g.max(2).astype(np.float32),(0,0),.7);ink=((v<th)|((cv2.morphologyEx(v,cv2.MORPH_BLACKHAT,el(5))>ridge)&(v<rv)))|s.X[S];sure=cv2.erode((M&~ink).astype(np.uint8),el(1))>0;sure|=pad&~ink&M
        def spread(q,sure):
            if not sure.any():return q
            w=np.where(sure,0,255).astype(np.uint8);_,lb=cv2.distanceTransformWithLabels(w,2,5,labelType=cv2.DIST_LABEL_PIXEL);T=np.zeros(lb.max()+1,np.uint8);T[lb[sure]]=q[sure];return T[lb]
        q=cv2.medianBlur(spread(q,sure),5);bad=np.zeros(q.shape,bool)
        for j in range(len(pal)):
            n2,l2,st,_=cv2.connectedComponentsWithStats(((q==j)&M).astype(np.uint8));k=[i for i in range(1,n2) if st[i][4]<small]
            for i in k:
                z=(slice(max(st[i][1]-4,0),st[i][1]+st[i][3]+4),slice(max(st[i][0]-4,0),st[i][0]+st[i][2]+4));r=(cv2.dilate((l2[z]==i).astype(np.uint8),el(2))>0)&(l2[z]!=i)&M[z]
                if r.sum()>.25*st[i][4]**.5:bad[z]|=l2[z]==i      # a fleck inside another colour; a small shape with lines all round it stays
        if bad.any():q=spread(q,M&~bad&sure)
        C3=(cv2.erode(S3.astype(np.uint8),el(5))>0)|(S3&~i3);cols=[[pal[0][1],poly(C3,x0,y0)]];best=np.argmax(np.stack([cv2.GaussianBlur(up(q==j),(0,0),2.2) for j in range(len(pal))]),0)
        for j in range(1,len(pal)):
            m=(cv2.dilate((best==j).astype(np.uint8),el(3))>0)&C3
            if ((best==j)&C3&~i3).sum()<120:continue
            k=poly(m,x0,y0,mn=8)
            if k:cols.append([pal[j][1],k])
        k=poly(i3,x0,y0,eps=.3,mn=3)
        if k:cols.append([INK,k])
        core=(cv2.erode(S3.astype(np.uint8),el(4))>0)|i3;return dict(sil=poly(core,x0,y0),cols=cols)
JAY=dict(sk='#d08352',sks='#ac603e',sh='#7c838f',shs='#585c6c',nv='#41475e',cr='#f7e9cc',crs='#cfb9a1',br='#5a4134',brs='#47302a',bl='#5f708c',bls='#424c66',hm='#493024',hd='#37211a',hl='#6b4635',pp='#f3ebdc',pps='#dccdb8')
# as drawn in jay-pot and in the drawings brought to it by code (slide, stepchin, bent, laugh, wall, wallup, sleeve, sign, bandaid)
POT=dict(sk='#e08c52',sks='#bd6a3b',sh='#7c8a98',shs='#616d7c',nv='#353f57',cr='#fbedd5',crs='#e0c9ad',br='#5d3f2f',brs='#4d3427',bl='#71808f',bls='#566273',hm='#4b2f21',hd='#38221a',hl='#6f4630',pp='#f9f3e8',pps='#e6d8c7')
class Pal:
    def __init__(s,**k):
        s.d=dict(k);f=lambda *n:[(s.d[i],JAY[i]) for i in n if i in s.d]
        s.SK=f('sk','sks');s.SH=f('sh','shs');s.NV=f('nv');s.CR=f('cr','crs');s.BR=f('br','brs');s.BL=f('bl','bls');s.HA=f('hm','hd','hl');s.PP=f('pp','pps');s.SL=s.SK+s.SH+s.NV+s.CR;s.LEG=s.SK+s.CR+s.BL
        for i in s.d:setattr(s,i,s.d[i])
elp=lambda cx,cy,rx,ry,tl=0:[(cx+rx*np.cos(t)*np.cos(tl)-ry*np.sin(t)*np.sin(tl),cy+rx*np.cos(t)*np.sin(tl)+ry*np.sin(t)*np.cos(tl)) for t in np.linspace(0,2*np.pi,40)]
rnd=lambda P:[[round(float(x),1),round(float(y),1)] for x,y in spline(P,True)]
DK='#2e1c17'      # brows as painted
def brow(R,P,pad=12,c='#3c241c'):      # a brow on its own: R a fresh Reg, P its outline
    xs=[q[0] for q in P];ys=[q[1] for q in P];return R.paint([(min(xs)-pad,min(ys)-pad),(max(xs)+pad,min(ys)-pad),(max(xs)+pad,max(ys)+pad),(min(xs)-pad,max(ys)+pad)],c).part(P,[(c,DK)],allin=True,small=4,th=20,ridge=99)
