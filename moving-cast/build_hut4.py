"""The garden hut of Episode 4 at other hours: evening with the candle, the morning with the open window, winter; and the close drawings (table under the window, copper door). Same room as build_hut.py. python3 build_hut4.py [eve morning winter c evec doorc]"""
from r6lib import *
from build_hut import HOLE,DH
Q4=lambda x0,y0,x1,y1:rect(x0,y0,x1,y1)
GER=dict(eve=([(12,452),(16,432),(28,414),(44,410),(46,396),(58,378),(70,376),(74,366),(94,366),(106,378),(112,386),(124,382),(140,390),(150,410),(148,420),(160,430),(164,456),(146,460),(140,450),(138,474),(132,478),(126,520),(56,520),(50,478),(44,470),(42,460),(22,460)],[(44,452),(138,450),(135,472),(130,476),(124,516),(60,516),(52,476),(46,472)]),
 evec=([(86,348),(88,320),(100,306),(118,304),(116,288),(128,274),(148,272),(152,260),(180,256),(194,270),(200,280),(222,275),(240,292),(240,308),(254,322),(256,348),(232,352),(224,346),(223,364),(216,368),(210,411),(134,411),(128,366),(122,362),(120,346),(104,352)],[(123,344),(222,344),(220,363),(214,366),(207,409),(137,409),(130,366),(125,363)]),
 c=([(448,324),(448,300),(464,283),(480,274),(482,258),(494,246),(510,244),(520,234),(548,232),(562,252),(586,252),(606,272),(608,286),(620,298),(622,324),(590,328),(586,338),(578,380),(498,380),(482,338),(482,324),(470,326)],[(483,321),(587,321),(584,336),(576,378),(500,378),(485,338)]),
 morning=([(14.6,396),(24,394),(36,402),(56,400),(76,418),(76,438),(90,446),(92,470),(76,476),(72,474),(68,492),(62,520),(14.6,520)],[(14.6,462),(72,462),(67,486),(61,519),(14.6,519)]),winter=([(44,450),(64,449),(44,420),(54,414),(60,404),(86,404),(92,410),(106,412),(108,418),(130,414),(130,424),(112,450),(142,450),(143,474),(134,478),(128,522),(56,522),(48,478),(38,474),(38,450)],None))
# colours of the day drawing in another light: f(r,g,b). walls and woodwork do not change alike
def light(w,t,gr):
    def f(r,g,b):
        if g>r*.98 and g>b:return [v*k for v,k in zip((r,g,b),gr)]
        k=min(1,max(0,(r-137)/63));return [v*(a+(c-a)*k) for v,a,c in zip((r,g,b),w,t)]
    return f
LT=dict(eve=light((.50,.23,.18),(.70,.53,.43),(.40,.40,.42)),morning=light((1.5,1.49,1.2),(1.19,1.25,1.27),(1.10,1.12,1.0)),winter=light((.95,1.25,1.5),(1,1,1),(.95,.98,1.0)))
TOOLS=dict(rake1=[(658,284),(684,284),(684,540),(728,572),(728,632),(614,632),(614,572),(658,540)],spade1=[(768,284),(794,284),(794,508),(824,544),(824,600),(782,642),(738,600),(738,544),(768,508)],rake2=[(876,284),(904,284),(904,540),(946,572),(946,632),(834,632),(834,572),(876,540)],spade2=[(984,284),(1012,284),(1012,508),(1040,544),(1040,634),(956,634),(956,544),(984,508)])
def copper(a,f):      # ring, shut leaf, open leaf and what is behind it, from the day drawings, in this light
    d=Set('hut-door',tb=44);q=Set('hut-open',tb=44);k=Set('hut-rake',tb=44);ring=d.cut(rr(686,180,982,758,106,118),r=3)&~d.m(HOLE);e=d.copy();e.L={};e.down(rect(714,380,736,436),370);e.down(rect(714,586,736,641),560);e.paint(rect(945.6,451,954,483),d.col(968,415,1));e.lay('ring',ring);d.L.update(e.L)
    HG=[rect(717,381.6,734.6,434.4),rect(717,587.4,734.6,639.6)];d.lay('hingeC',d.any(*[rect(x0+1,y0+1,x1-1,y1-1) for (x0,y0),_,(x1,y1),_ in HG]));lf=d.view(HOLE,out=3);lf.lay('leafC',lf.full)
    op=q.any([(533.5,262),(536,232),(551,194),(571,176.5),(600,173.5),(622,181),(652,193),(672,209),(684,235),(691.4,270),(692.6,300),(692.6,640),(690.6,670),(681,706),(661,734),(640,748),(600,765),(571,766),(551,751),(537,715),(533.5,680)],rect(679,382.6,686,436),rect(682,395,718,421),rect(716.6,382,734,434.6),rect(679,588.6,686,643),rect(682,601.6,718,629),rect(716.6,588,734,640.6));q.lay('leafO',op,trim=True)
    for z,n in((q,'shed'),(k,'rakeback')):z.down(rect(716,378,737,438),372);z.down(rect(716,584,737,643),580);w=z.view(HOLE,out=4);w.lay(n,w.full);a.L.update(w.L)
    for s,n in((d,'ring'),(d,'hingeC'),(lf,'leafC'),(q,'leafO')):a.recol(n,f,s)
def geranium(a,n,still=False):
    P,K=GER[n];m=a.cut(P,r=1 if still else 2,keep=K);a.lay('ger',m,mn=40);return m
def disc(a,lit,dark,box,guess,cut=(),tol_=34,ex=None,trim=None):      # the candle's light on the wall: the room without it, and the lit wall as a layer of its own. -> middle and radii of the disc
    L=nearcol(a,lit,tol_);D=nearcol(a,dark,16);B=a.m(box)&~a.any(*cut) if cut else a.m(box)
    if ex is not None:B&=~ex
    L&=B;rim=dil(L,3)&dil(D,3)&B;ys,xs=np.where(rim&~dil(a.black()[0],1));pts=np.stack([xs,ys],1).astype(np.float32)
    c_=np.array([guess[0],guess[1],guess[2],guess[2]],float)*Z
    for tol in(.12,.07,.04,.02,.012):
        e=np.abs(np.hypot((pts[:,0]-c_[0])/c_[2],(pts[:,1]-c_[1])/c_[3])-1)<tol;q=(pts[e]-c_[:2])/Z;X,Y=q[:,0],q[:,1];so=np.linalg.lstsq(np.column_stack([Y*Y,X,Y,np.ones(len(X))]),-X*X,rcond=None)[0];B_,C,D_,E_=so;x0=-C/2;y0=-D_/2/B_;r2=x0*x0+B_*y0*y0-E_;c_=np.array([c_[0]+x0*Z,c_[1]+y0*Z,np.sqrt(r2)*Z,np.sqrt(r2/B_)*Z])
    cx,cy=c_[:2];w,h=2*c_[2:];t=0.;print('disc',c_/Z,len(q));yy,xx=np.mgrid[0:a.H,0:a.W];u=(xx-cx)*np.cos(t)+(yy-cy)*np.sin(t);v=-(xx-cx)*np.sin(t)+(yy-cy)*np.cos(t);R=np.hypot(u/(w/2),v/(h/2));bk,_=a.black();edge=(np.abs(R-1)<.024)&B&~dil(bk,1)&(dil(L,6)&dil(D,6))
    g0=a.g.copy();o=a.copy();o.L={};o.g[(D&B&(R<1.16)&(R>.9))|edge]=hx(lit);o.lay('lit',B&(R<1.14)&dil(L|edge|(D&(R<1.14)),7));a.L.update(o.L);a.g=g0;wl=L|edge;nr=(R<1.05)|a.m(rect(224,298,292,345));soft=dil(wl,4)&B&nr&~wl&~dil(bk,0);lum=a.g.astype(int).sum(2);soft&=(lum>sum(hx(dark))+24);a.g[wl|soft]=hx(dark)
    if trim:m=(wl|soft)&a.m(trim[0]);a.g[m]=hx(trim[1])
    return [round(float(v)*S19/Z,1) for v in(cx,cy,w/2,h/2)]
def wide(n):
    a=Set('hut-'+n,tb=30 if n=='eve' else 44);K={};f=LT[n]
    gm=geranium(a,n,n=='winter')
    if n!='winter':nearfill(a,dil(gm&~a.m(GER[n][1]),4))
    if n=='eve':P=[[(35.4,184),(114.6,194.6),(114.6,302.8),(35.4,297.4)],[(135.2,197.5),(212,208.4),(212.2,311.2),(135.2,305.4)],[(35.4,319),(114.6,323.8),(114.6,473.5),(35.4,473.5)],[(135.2,325),(211.6,330),(211.6,473.5),(135.2,473.5)]]
    if n=='winter':P=[[(35.4,183.5),(115.6,193),(115.6,303),(35.4,297)],[(135,196.5),(211.4,206),(211.4,311),(135,303)],[(35.4,319.5),(115.6,324),(115.6,487.6),(35.4,487.6)],[(135,326),(211.4,330),(211.4,487),(135,487.6)]]
    if n=='morning':P=[[(48.6,187.5),(246,209),(246,487),(48.6,492)]]
    hole=a.any(*P)
    if n=='winter':
        b=a.copy();b.L={};nearfill(b,dil(gm,4));sn=(a.g.min(2)>226)&a.any(rect(30,285,216,318));sn=a.any(rect(34,284,217,318))&dil(sn,3)&~a.m([(34,284),(217,284),(217,300),(150,294),(116,292),(34,286)])&(a.g.min(2)>196)&(nearcol(a,a.col(75,297),34)|(a.g[...,0].astype(int)-a.g[...,2]>24));a.lay('snowbar',big(sn,80));nearfill(b,dil(sn,3)&hole)
        v=b.view(b.any(*[shr(p,2.4) for p in P]),out=9);s=a.col(190,250);s2=a.col(150,350);br=v.full&v.m(rect(20,170,222,285))&((v.g[...,2].astype(int)-v.g[...,0]>22)|(v.g.max(2)<120));br=cls(dil(br,1),2)&v.full;v.lay('branch',big(br,120));nearfill(v,dil(br,5)&v.full);v.g[v.m(rect(20,170,222,318))]=hx(s);v.lay('viewW',v.full&v.m([(20,361),(56,358),(76,368),(114,363),(136,364),(176,369),(214,374),(222,374),(222,492),(20,492)]));K['sky']=[s,s,s2];a.L.update(v.L)
    else:
        v=through(a,P,2.2,9);
        if n=='eve':
            s=a.col(170,280);s2=a.col(170,340);hl=v.full&v.m([(20,351),(44,348),(74,358),(92,362),(116,356),(136,358),(166,352),(190,356),(222,362),(222,480),(20,480)]);v.lay('viewW',hl,mn=40);lw=v.full&v.m(rect(20,170,222,300))&~cls(nearcol(v,s,26)|nearcol(v,a.col(100,290),26),1);v.lay('leafW',big(lw,200),mn=40);K['sky']=[s,s,s2];K['ridge']=px([(20,351),(44,348),(74,358),(92,362),(116,356),(136,358),(166,352),(190,356),(222,362)])
        else:
            s=a.col(200,300);y=a.col(200,360);hl=v.full&v.m(rect(20,365,260,500))&~cls(nearcol(v,y,30),2);v.lay('viewW',big(hl,300),mn=40);lw=v.full&v.m([(40,170),(190,190),(190,225),(150,250),(110,262),(80,290),(40,290)])&~cls(nearcol(v,s,44),1);v.lay('leafW',big(lw,200),mn=40);K['sky']=[s];K['gold']=[y,round(346*S19,1)]
        a.L.update(v.L)
    # the table (with the candle on it) in front
    TB=dict(eve=[(-2,586),(108,584),(140,590),(140,578),(170,578),(170,540),(200,540),(202,578),(212,574),(226,566),(242,576),(240,598),(238,604),(240,632),(212,636),(212,824),(150,820),(150,768),(120,772),(120,816),(70,810),(70,782),(-2,800)],morning=[(-2,564),(112,558),(234,572),(234,606),(212,610),(212,824),(150,820),(150,768),(120,772),(120,816),(70,810),(70,782),(-2,800)])
    TB['winter']=TB['morning'];tb=a.cut(TB[n],holes=[(40,700),(135,690)]+([(222,584)] if n=='eve' else []),r=3)
    if n=='eve':      # the flame itself is drawn live
        fl=dil(nearcol(a,a.col(184,530),60)&a.m(rect(174,506,196,546)),4);a.g=a.lift(fl&a.m(rect(172,500,198,542.5)));K['flame']=px([(184.3,541),(184.3,513)])
    a.lay('table',tb);c=a.copy();c.L={}
    if n=='eve':lt=a.col(430,540);dk=a.col(580,690);K['disc']=disc(c,lt,dk,[(216,150),(600,150),(600,750.5),(150,752),(214,640),(244,600),(240,520),(220,500)],(264,540,226),trim=([(212,290),(243,290),(243,502),(212,502)],a.col(232,250)));c2=a.copy()
    for k,Pz in TOOLS.items():
        tm=unspur(c.cut(Pz,r=2),3);a.lay(k,tm) if False else c.lay(k,tm)
    wl=c.copy();wl.down(rect(596,142,1062,750.4),{'eve':140,'morning':140,'winter':140}[n])
    if n=='winter':
        c.L={k:v for k,v in c.L.items() if k not in TOOLS};q=c;OP=[(533.5,262),(536,232),(551,194),(571,176.5),(600,173.5),(622,181),(652,193),(672,209),(684,235),(691.4,270),(692.6,300),(692.6,640),(690.6,670),(681,706),(661,734),(640,748),(600,765),(571,766),(551,751),(537,715),(533.5,680)]
        fl_=rect(520,750,720,772);rg=q.cut(rr(686,180,982,758,106,118),r=3)&~q.m(HOLE);copper(wl,f);q.lay('leafO',q.any(OP,rect(679,382.6,686,436),rect(682,395,718,421),rect(716.6,382,734,434.6),rect(679,588.6,686,643),rect(682,601.6,718,629),rect(716.6,588,734,640.6)),trim=True);sh=q.copy();sh.L={};sh.down(rect(716,378,737,438),372);sh.down(rect(716,584,737,643),580);w=sh.view(HOLE,out=4);w.lay('shed',w.full);wl.L.update(q.L);wl.L.update(w.L)
        wl.down(rect(515,160,1070,750.4),150);wl.across(rect(515,750.4,1070,800),480)
        wl.lay('room',ALL(a)&~a.any(*P))
    else:
        c.down(rect(612,311,1044,640),740);[c.across(rect(x-15,262,x+15,311),x+22) for x in(671,780.5,889.5,998)];c.ink([(626,309.6),(1040,309.6)],4);c.lay('rackroom',c.m(rect(596,142,1062,752)));wl.L.update(c.L);copper(wl,f)
        wd=a.m(rect(1231.4,222.4,1480.4,751)) if n=='morning' else np.zeros_like(gm)
        if n=='morning':
            lf=a.view(rect(1231.4,222.4,1480.4,751),out=2);lf.lay('wleaf',lf.full);wl.L.update(lf.L);d=Set('hut-door',tb=44);d.lay('wsill',d.any(rect(1229,220,1497,754))&~d.m(DH));d.lay('wleafO',d.cut([(1494,208),(1560,172),(1634,140),(1664,150),(1664,812),(1634,814),(1560,784),(1494,758)],r=3)|d.m([(1498,212),(1630,150),(1654,154),(1654,804),(1630,802),(1498,750)]));wl.recol('wsill',f,d);wl.recol('wleafO',f,d);K['whole']=px(rect(1231.4,222.4,1480.4,751));K['wdoor']=px(DH)
            F=[(-2,770),(150,764),(660,764),(1000,700),(1000,942),(-2,942)];F=rect(-2,764,1000,942);tt=wl.m(TB['morning']);wl.lay('lines',flines(wl,F)&~dil(tt,2)&wl.m(rect(128,700,1000,942)),lines=False);oneline(wl,'lines','#5a2c14');unsun(wl,F,(1100,880));tb2=a.L['table'];void=0
        wl.lay('room',ALL(a)&~a.any(*P)&~wd)
    a.L.update(wl.L);a.save('e4hut'+n,hole=px(HOLE),panes=[px(p) for p in P],**K)
def close(n):
    a=Set('hut-C' if n=='c' else 'hut-eve-C',tb=44 if n=='c' else 30);K={};gm=geranium(a,n);nearfill(a,dil(gm&~a.m(GER[n][1]),4));P=[rect(480.5,94.3,657.6,202.2),rect(678.4,94.3,857.6,202.2),rect(480.5,219.7,657.4,348.1),rect(678.6,220,857.6,348.1)] if n=='c' else [rect(110.4,107.2,285.9,213.1),rect(310.7,107,486.1,213.1),rect(110.4,238.4,285.5,376.9),rect(311.1,238.4,485.7,376.9)]
    if n=='c':
        b=a.copy();b.L={};nearfill(b,rect(740,120,850,168),None);v=b.view(b.any(*[shr(p,2.2) for p in P]),out=12);s=a.col(800,110);s2=a.col(760,228);hl=v.full&v.m(rect(460,232,880,365))&~cls(nearcol(v,s2,26),2);v.lay('viewW',big(hl,300),mn=40);lw=v.full&v.m([(460,80),(770,80),(752,140),(700,150),(650,160),(575,200),(460,200)])&~(v.g[...,0].astype(int)-v.g[...,2]>30);v.lay('leafW',big(cls(lw,1),200),mn=40);K['sky']=[s,a.col(840,190),s2]
    else:
        v=through(a,P,2.2,12);s=a.col(430,130);s2=a.col(430,250);hl=v.full&v.m([(90,268),(130,262),(170,266),(230,275),(262,277),(300,279),(340,284),(380,276),(420,267),(460,268),(500,277),(500,390),(90,390)]);v.lay('viewW',hl,mn=40);lw=v.full&v.m([(100,90),(390,90),(390,160),(300,180),(210,230),(100,240)])&~cls(nearcol(v,s,24),1);v.lay('leafW',big(lw,200),mn=40);K['sky']=[s,s,s2]
        fl=dil(nearcol(a,a.col(523,372),60)&a.m(rect(514,352,534,386)),4);a.g=a.lift(fl&a.m(rect(512,348,536,383)));K['flame']=px([(523.4,383),(523.4,356)]);cn=a.cut([(510,382),(538,382),(540,410),(554,410),(556,400),(570,398),(584,408),(582,422),(570,428),(558,426),(546,436),(506,436),(482,418),(482,408),(510,408)],holes=[(568,413)],r=2);a.lay('candle',cn);lt=a.col(640,450);dk=a.col(820,450);K['disc']=disc(a,lt,dk,[(533,260),(780,260),(780,638),(570,638),(570,434),(590,434),(590,426),(540,410),(533,395)],(562,447,178),tol_=22,ex=dil(cn,1))
    a.L.update(v.L);a.lay('room',ALL(a)&~a.any(*P));a.save('e4hut'+n,panes=[px(p) for p in P],**K)
def doorc():
    a=Set('hut-doorC',tb=44);o=Set('hut-doorC-open',tb=44);HO=rr(675.5,66,995.5,823.5,96,100);print('hole test');HG=[rect(665,303.6,690,382),rect(665,605,690,683.6)]
    b=a.copy();b.L={};[b.across(r,672) for r in()];m=a.any(*[a.cut(rect(x0-2,y0-2,x1+2,y1+2),r=2) for (x0,y0),_,(x1,y1),_ in HG]);a.lay('hingeC',a.any(*[rect(x0+1,y0+1,x1-1,y1-1) for (x0,y0),_,(x1,y1),_ in HG]));lf=a.view(HO,out=3);lf.lay('leafC',lf.full);a.L.update(lf.L)
    k=a.m(rect(996.5,400,1014,455));a.g[k]=o.g[k];a.lay('room',ALL(a)&~a.m(HO));a.save('e4hutdoorc',hole=px(HO))
if __name__=='__main__':
    T=dict(eve=lambda:wide('eve'),morning=lambda:wide('morning'),winter=lambda:wide('winter'),c=lambda:close('c'),evec=lambda:close('evec'),doorc=doorc)
    for w in sys.argv[1:] or T:T[w]()
