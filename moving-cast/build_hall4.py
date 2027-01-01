"""The school hall of Gumbowie (Episode 4): side on with its side door, the table, both again in the late afternoon, and from outside. python3 build_hall4.py [hall late table latetable outside]"""
from r6lib import *
W=[(370,160,520,470),(610,125,790,470),(890,78,1116,475),(1270,10,1578,485)];WT=[(240,30,575,520),(1098,30,1436,520)]
LF=[[(394,198),(450,196),(452,240),(424,270),(414,294),(394,296)],[(1395,40),(1545,40),(1545,225),(1494,220),(1478,150),(1404,148)]]
LT=[[(270,60),(394,60),(394,110),(382,152),(360,210),(330,240),(270,240)],[(1256,60),(1402,60),(1402,240),(1340,240),(1340,166),(1274,150),(1256,108)]]
def outside_(a,P,leaf,at,at2,sky=None,near=34):      # sky, what hangs into the window from above, trees and bushes
    v=through(a,P);b=None if sky is None else nearcol(v,sky,44);sk=v.sky(v.full,near=near,base=b)>0;sk=opn(sk,1);lf=v.any(*leaf)&v.full&~sk;v.lay('leaf',big(lf,60),mn=40,merge=9);v.lay('trees',big(v.full&~sk&~v.any(*leaf),60),mn=40,merge=9);return v,[a.col(*at),a.col(*at),a.col(*at2)]
DH=[(39.8,240.4),(171,253.6),(171,618.2),(39.8,624.6)]
def hall(late=False):
    day=Set('hall',tb=44);P=sum([panes(day,w) for w in W],[]);a=Set('hall-late',tb=44) if late else day
    v,sky=outside_(a,P,LF,(945,160),(935,345),a.col(930,160) if late else None)
    # the knob is drawn on the side of the hinge: it goes to the other side, where the open door has it
    K=[(157+14.5*np.cos(t),445+14*np.sin(t)) for t in np.linspace(0,6.28,40)];q=a.copy();k=q.cut([(138,432),(150,428),(166,430),(174,442),(172,458),(160,464),(146,460),(138,450)],r=2);G=q.g.copy();q.down(dil(k,9)&q.m(rect(130,420,166.6,470)),426);q.down(dil(k,9)&q.m(rect(166.6,420,178,470)),426)
    M=np.float32([[-1,0,2*104*Z],[0,1,0]]);G2=cv2.warpAffine(G,M,(a.W,a.H));k2=cv2.warpAffine(k.astype(np.uint8),M,(a.W,a.H))>0;q.g[k2]=G2[k2];lf=q.view(DH,out=3);lf.lay('leafS',lf.full);L=dict(v.L);L.update(lf.L)
    if not late:
        o=Set('hall-open',tb=44);dv=o.view(shr(DH,2.4),out=8);sk=dv.sky(dv.full&dv.m(rect(20,230,190,512.4)),near=40,hor=512)>0;gr=dv.m(rect(20,512.4,190,640))&dv.full
        t=dv.full&~sk&~gr;dv.lay('doortree',big(t|dv.cut([(82,505),(140,505),(140,536),(82,536)],r=1)|dv.m([(97.5,505),(116,505),(118,530),(94,530)]),300),mn=40);L.update(dv.L);gs=o.col(60,560)
        o.lay('leafO',o.any([(170.4,248.6),(186.6,249),(332.4,256),(332.4,612),(186.6,623.6),(170.4,620)]));o.lay('leafOF',o.m([(186.4,252),(332.4,257.4),(332.4,612),(186.4,623.4)]),trim=False);L.update(o.L)
    FL=[(-1,632),(40,629),(171,622.5),(331,614.6),(1673,735),(1673,942),(-1,942)];fl=(261,740) if late else (700,780)
    if not late:a.ink([(250,645.2),(366,657.6)],1.5,'#63421f')
    unsun(a,FL,fl) if late else None;a.lay('lines',flines(a,FL),lines=False);oneline(a,'lines','#5a2408' if late else '#4a2c16');unsun(a,FL,fl)
    a.lay('room',ALL(a)&~a.any(*P)&~a.m(DH));L.update(a.L);a.L=L;a.save('e4halll' if late else 'e4hall',panes=[px(p) for p in P],hole=px(DH),sky=sky,**({} if late else dict(dsky=dv.grad(244,500),ground=gs)))
def table(late=False):
    day=Set('hall-table',tb=44);P=sum([panes(day,w,er=6) for w in WT],[]);a=Set('hall-late-table',tb=44) if late else day;v,sky=outside_(a,P,LT,(480,110),(480,305),a.col(470,100) if late else None);b=a.copy();b.L={}
    TB=[(396,686),(436,656),(1234,656),(1270,684),(1270,702),(1260,728),(1250,732),(1250,920),(1210,920),(1210,884),(1190,884),(1190,738),(478,738),(478,884),(456,884),(456,920),(416,920),(416,732),(404,728),(396,702)]
    tb=a.cut(TB,holes=[(700,800),(1100,800),(520,800),(840,800),(840,748)],r=3);a.lay('table',unspur(tb))
    CH=[(738,568),(772,566),(772,576),(900,576),(900,566),(936,568),(936,664),(932,732),(940,758),(938,770),(934,772),(934,900),(902,900),(902,876),(898,876),(898,826),(772,826),(772,876),(768,900),(738,900),(738,770),(732,768),(732,752),(738,732),(738,664)]
    # the chair, whole: its posts go on behind the table top
    dk=a.col(754,620);ba=a.col(840,606);c=a.copy();c.L={};hid=c.m(rect(700,655,980,740));hole=rect(768.6,634,904.6,735);wallc=a.col(800,645)
    for x0,x1 in((743.4,766),(906.4,930)):c.down(rect(x0-2,656,x1+2,738),650)
    c.paint(rect(766.8,655,905.6,736),wallc);ch=c.cut(CH,holes=[(800,648),(880,648),(840,690),(840,796),(780,835)],r=2);ch&=~c.m(rect(768.8,634.6,903.8,723));ch|=c.m(rect(742.4,574,767.6,738))|c.m(rect(905.4,574,930.6,738))|c.m([(742,734),(934,734),(936,756),(736,756)]);c.paint(rect(768.6,725,904,734.4),a.col(840,606));c.ink([(768,724.6),(905,724.6)],3.4);ch|=c.m(rect(767,722.8,906,736))
    c.lay('chair',unspur(ch))
    # wall boards behind table and chair: the rows above go on, the chair's place from the rows over its back
    b.down(rect(736,562,938,739),556);b.down(rect(396,652,736,739),648);b.down(rect(938,652,1276,739),648);b.across(rect(396,734.6,1290,771),300)
    fl=(1400,850) if late else (600,900);F=rect(-1,770,1673,942);b.across(rect(-1,771,1455 if late else 1673,942),1440 if late else 1640);b.lay('lines',flines(b,rect(-1,774,1673,942)),lines=False);oneline(b,'lines','#4a1c06' if late else '#4a2c16');unsun(b,rect(-1,771,1455 if late else 1673,942),fl)
    b.lay('room',ALL(a)&~a.any(*P));L=dict(v.L);L.update(a.L);L.update(c.L);L.update(b.L);a.L=L;a.save('e4halltl' if late else 'e4hallt',panes=[px(p) for p in P],sky=sky)
def outside():
    a=Set('hall-outside',tb=44);a.full=ALL(a);yy=np.arange(a.H)[:,None]/Z;c1=a.col(500,200);c2=a.col(860,690);up=(yy<664.6);sk=(nearcol(a,c1,38)&up)|(nearcol(a,c2,30)&(yy>=663)&(yy<790)&(np.arange(a.W)[None]/Z>772));h=a.m([(-2,560),(20,476),(640,580),(776,655),(776,942),(-2,942)]);sk&=~h;sk=opn(sk,1)&~h;T_=a.m([(1204,640),(1264,640),(1258,800),(1198,830)])|a.m([(1499,640),(1582,640),(1562,760),(1550,840),(1418,840)]);n,l,st,_=cv2.connectedComponentsWithStats(sk.astype(np.uint8),connectivity=4);ins=np.bincount(l[T_],minlength=n)>.5*st[:,4];ins[0]=False;sk&=~ins[l];band=(yy>659)&(yy<670)&~T_&~h;sk|=cls(sk,7)&band&~dil(a.black()[0],2);sk=cls(sk,2)&~h
    big_=[(890,-4),(1676,-4),(1676,392),(1640,392),(1636,300),(1600,200),(1560,150),(1500,150),(1534,200),(1440,246),(1390,330),(1310,330),(1290,260),(1230,305),(1200,206),(1060,200),(960,190),(890,40)];mid=[(1078,500),(1120,440),(1180,390),(1350,385),(1440,440),(1440,600),(1376,616),(1352,560),(1300,520),(1240,520),(1210,560),(1170,630),(1090,596),(1078,540)]
    lf,solid,G=a.tree(big_,sk,wood=[[(1400,60),(1560,290),(1600,290),(1480,90)]]);l2,s2,G2=a.tree(mid,sk)
    M=a.m(mid)|a.m([(1060,370),(1460,370),(1460,640),(1060,640)]);solid=np.where(M,s2,solid).astype(bool);lf=np.where(M,l2,lf).astype(bool);G=np.where(M[...,None],G2,G).astype(np.uint8)
    b=a.copy();b.L={};b.g=G;U=b.m(rect(884,-1,1674,662))|(b.m(rect(884,660,1674,700))&dil(T_,24)&~sk);b.lay('trunk',big(solid&U,400))
    c=a.copy();c.L={};c.lay('leaf',lf&~M);c.lay('leaf2',lf&M)
    b.lay('land',solid);b.L.update(c.L);b.save('e4hallout',sky=[c1,a.col(950,500),c2],hor=px([(0,664.6)])[0][1])
if __name__=='__main__':
    T=dict(hall=hall,late=lambda:hall(True),table=table,latetable=lambda:table(True),outside=outside)
    for w in sys.argv[1:] or T:T[w]()
