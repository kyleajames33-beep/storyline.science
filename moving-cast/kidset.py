# The school kids of Gumbowie (Episode 4): Tilly and kid1 to kid6 stand on the same page in the same shirt. Colours (as drawn, as painted) and the pieces they share
import os;os.environ['MD']='/home/claude/w/masters/ep4/people/'
from regs import *
MD=os.environ['MD']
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
SH=[('#98c3e4','#97c0e0'),('#7098bb','#6f96b8')]
BR=[('#3b4d68','#3a4c67'),('#283549','#273449')];NV=[('#3c4f6b','#394b66'),('#2a3750','#2b3850')];WH=[('#f4f1eb','#f4f0e8'),('#cfccc8','#d3cec6')]
sh,shs,br,brs,nv,wh=SH[0][1],SH[1][1],BR[0][1],BR[1][1],NV[0][1],WH[0][1]
def near_(c,pal):      # the value "as drawn" that belongs to a painted colour
    return [a for a,b in pal if b==c][0]
elp=lambda cx,cy,rx,ry,tl=0:[(cx+rx*np.cos(t)*np.cos(tl)-ry*np.sin(t)*np.sin(tl),cy+rx*np.cos(t)*np.sin(tl)+ry*np.sin(t)*np.cos(tl)) for t in np.linspace(0,2*np.pi,40)]
# legs and shorts. O makes a Reg, d: how far this drawing lies to the right of Tilly's page. SK skin, SO shoe colours
def legs(O,P,SK,SO,d=0,shorts=None,th=40):
    m=lambda Q:[(x+d,y) for x,y in Q];sk,sks=SK[0][0],SK[1][0]
    W=lambda Q:O(th=th).within(m(Q),.6)
    r=O(th=th);r.paint(m([(360,850),(474,850),(459,1024),(360,1018)]),sks);P['legN']=r.piece(SK+WH+SO,W([(296,1020),(470,1020),(474,1130),(462,1300),(440,1385),(480,1440),(482,1530),(296,1530)]),less=[m([(280,800),(700,800),(700,872),(280,872)]),m([(280,850),(356,850),(354,1006),(280,1006)]),m([(477,850),(560,850),(560,1004),(466,1008)])],small=24)
    r=O(th=th);r.paint(m([(490,850),(604,850),(588,1012),(490,1006)]),sks);P['legF']=r.piece(SK+WH+SO,W([(480,1012),(600,1012),(610,1340),(692,1400),(694,1490),(462,1490),(466,1180)]),less=[m([(380,800),(760,800),(760,872),(380,872)]),m([(605,850),(760,850),(760,992),(597,996)]),m([(380,850),(486,850),(486,996),(380,996)])],small=24)
    o=shorts or O;r=o()
    # the far leg of the shorts goes on behind the near one, with an edge of its own
    r.paint(m([(500,800),(604,790),(604,830),(540,850),(520,860),(500,1003),(480,1001),(490,900)]),brs).ink(m([(502,798),(491,900),(480,1000)]),8).ink(m([(480,999),(494,1002),(510,1003)]),8);P['brF']=r.piece(BR,[],cut={(570+d,930):[m([(518,700),(518,861),(508,925),(496,1003),(496,1060),(760,1060),(760,700)])]},less=[m([(300,700),(660,700),(660,772),(600,780),(540,789),(480,791),(300,780)]),m([(607,780),(610,830),(616,890),(620,960),(622,990),(720,990),(720,780)]),m([(470,1008),(520,1009),(520,1040),(460,1040)])],small=60)
    r=o();HEM=[m([(300,700),(660,700),(660,772),(600,780),(540,789),(480,791),(420,786),(372,775),(340,764),(300,760)])];BE=[(364,772),(360,815),(355,860),(348,905),(338,945),(331,975)]
    r.paint(m(BE+[(340,985),(400,985),(400,772)]),br).paint(m(BE+[(352,988),(364,930),(378,850),(384,790)]),brs).ink(m(BE),8);less=[m([(x-4,y) for x,y in BE]+[(300,975),(300,760),(364,760)])]+HEM
    r.paint(m([(372,770),(604,770),(604,800),(560,838),(512,860),(372,840)]),br).paint(m([(520,800),(530,800),(524,838),(512,858)]),br);P['brN']=r.piece(BR,[],cut={(430+d,930):[m([(250,700),(530,700),(530,835),(511,862),(501,925),(489,1003),(489,1060),(250,1060)])]},less=less,small=60)
    return P
# shirt, neck, arms. B: a drawing with the whole shirt to be seen (Tilly's without plaits), le: how far the hidden back edge of the shirt lies to the right, rolled: near sleeve rolled up
def body(O,P,SK,d=0,le=0,rolled=True,B=None,neck=(0,0)):
    m=lambda Q:[(x+d,y) for x,y in Q];B=B or O;sk,sks=SK[0][0],SK[1][0];SL=SH+NV+WH;SHD,SHL=SH[1][0],SH[0][0]
    LE=[(x+le,y) for x,y in [(357,440),(359,462),(362,500),(368,560),(370,606)]];TE=[(572,380),(572,398),(577,420),(579,447),(583,480),(583,520),(583,580),(580,640),(586,690),(598,740),(606,790)]
    far=[m(TE+[(800,790),(800,380)])];tor=[m([(200,380)]+TE+[(606,840),(200,840)])]
    r=B()
    if not rolled:r.paint(m([(344,424),(376,400),(398,392),(410,407),(424,421),(446,440),(460,442),(470,470),(452,540),(405,560),(396,520),(392,470),(370,430)]),SHL).paint(m([(398,500),(404,498),(404,600),(392,600)]),SHD)
    r.paint(m([(352,414),(372,404)]+LE[::-1]+[(370+le,606),(405+le,606),(405,540),(425,500),(425,430),(372,402)][1:]),SHL).paint(m(LE+[(402,606),(404,540),(398,500),(384,450),(366,424)]),SHD).ink(m(LE),8)
    if rolled:r.ink(m([(344,419),(357,409),(370,402),(378,397.5)]),8)
    # the stripe on the collar, clean
    for S_,w in(([(408,375),(425,394),(444,414),(461,428)],11),([(536,383),(540,397),(541,415)],8)):stroke(r,spline(m(S_)),NV[0][0],w)
    for S_,w in(([(408,373),(425,391.5),(445,411.5),(463,426.5)],5),([(534.5,380),(538,397),(538,416)],4.5)):stroke(r,spline(m(S_)),WH[0][0],w)
    r.ink(m([(403.5,377),(413,393),(427,408.5),(445,427),(458,435)]),8).ink(m([(532,371),(540,383),(545,393),(547,410),(543,424)]),8)
    P['torso']=r.piece(SL,m([(445,392),(527,385),(513,445),(510,438),(515,475),(492,412)]),cut={(470+d,560):tor},less=[m([(200,436),(350,436)]+[(x-5,y) for x,y in LE]+[(365+le,606),(200,606)])],small=60)
    r=O();P['neck']=r.paint(m([(432,296),(470,300),(512,318),(512,352),(470,345),(436,320)]),sks).piece(SK,[],cut={(480+d,360):[m([(425,286),(445,290),(470,300),(525,322),(520,420),(400,420),(400,330)])]},own=False,small=60)
    r=O();P['armN']=r.piece(SK+SH+WH,m([(320,690),(345,520),(330,880)]+([(395,440),(360,450),(325,455),(318,470)] if rolled else [(340,500),(330,570)])+[(316,930),(330,945),(345,950),(310,915)]),less=[] if rolled else [m([(371,597),(396,597),(396,660),(371,660)])],small=40)
    AE=[(553,586),(550,640),(560,690),(584,731),(606,757),(618,781)]
    r=B();r.paint(m([(572,414),(565,412),(556,440),(549,586),(591,580),(592,500),(588,450)]),SHL).paint(m([(566,410),(556,440),(549,586),(591,580),(592,530),(584,470)]),SHD)
    r.ink(m([(566,408),(556,440),(551,500),(548,586)]),7).ink(m([(548,588),(566,587),(586,581)]),8).paint(m([(592,588)]+AE+[(620,772),(612,752),(598,706),(592,660),(588,620)]),sks).ink(m(AE),8)
    P['armF']=r.piece(SK+SH+WH,m([(600,610),(615,562),(646,870)]+[(636,908),(628,912),(634,925),(636,940),(643,930)]),cut={(470+d,560):far,(610+d,520):far},less=[m([(x-4.5,y+1) for x,y in AE]+[(560,800),(500,700),(500,592)])],small=30)
    return P
# the arm she holds out (tilly-hand.png)
# a brow as its own piece: what is darker than hi inside Q, its heart in col
def brow(f,Q,col,hi=118,ink='#1a1512'):
    g=f if isinstance(f,np.ndarray) else cv2.imread(MD+f+'.png');x0,y0=[int(min(q[i] for q in Q))-6 for i in(0,1)];x1,y1=[int(max(q[i] for q in Q))+7 for i in(0,1)];z=g[y0:y1,x0:x1];k=np.zeros(z.shape[:2],np.uint8);cv2.fillPoly(k,[np.round((np.array(Q,float)-[x0,y0])*16).astype(np.int32)],1,cv2.LINE_8,4)
    up=lambda m:cv2.resize(m.astype(np.float32),None,fx=U,fy=U,interpolation=cv2.INTER_CUBIC);v=cv2.GaussianBlur(up(z.max(2)),(0,0),1.2);m=((v<hi)&(up(k)>.5)).astype(np.uint8);n,l,st,_=cv2.connectedComponentsWithStats(m);m=(l==1+np.argmax(st[1:,4])).astype(np.uint8)
    return dict(sil=poly(m,x0,y0,eps=.25),cols=[[col,poly(cv2.erode(m,el(3)),x0,y0,eps=.25,mn=1)]] if ink!=col else [[col,poly(m,x0,y0,eps=.25)]])
