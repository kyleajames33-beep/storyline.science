"""Des, traced from his approved drawing (des-day.png) into separate flat shapes. Hidden edges are finished so joints can bend."""
import cv2,numpy as np,json
D='/home/claude/w/masters/ep1/';INK='#1a1512'
def rd(p):return cv2.imread(D+p)
def hx(h):return [int(h[i:i+2],16) for i in(5,3,1)]
def pm(shape,P):m=np.zeros(shape[:2],np.uint8);cv2.fillPoly(m,[np.array(P,np.int32)],255);return m>0
def spline(P,closed=True,n=10):
    P=np.array(P,float);N=len(P);o=[]
    for i in range(N if closed else N-1):
        a,b,c,d=(P[(i+k)%N] if closed else P[min(max(i+k,0),N-1)] for k in(-1,0,1,2))
        for t in np.linspace(0,1,n,endpoint=False):o.append(.5*((2*b)+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3))
    if not closed:o.append(P[-1])
    return np.array(o)
class Pic:
    def __init__(s,g):
        s.g=g.copy();L=g.max(2);non=cv2.morphologyEx((L>=62).astype(np.uint8),cv2.MORPH_OPEN,np.ones((3,3),np.uint8));s.n,s.l=cv2.connectedComponents(non,connectivity=4);s.U=np.zeros(L.shape,bool);s.X=np.zeros(L.shape,bool)
    def keep(s,labs,within=None):
        m=np.isin(s.l,labs)
        if within is not None:m&=pm(m.shape,within)
        s.U|=m;return s
    def paint(s,P,c,curve=False):      # new flat colour where something was in the way
        q=spline(P) if curve else np.array(P,float);m=pm(s.U.shape,q);s.g[m]=hx(c);s.U|=m;return s
    def ink(s,P,w=11,curve=True):
        q=spline(P,False) if curve else np.array(P,float);cv2.polylines(s.g,[np.round(q*16).astype(np.int32)],False,hx(INK),w,cv2.LINE_AA,4);k=np.zeros(s.U.shape,np.uint8);cv2.polylines(k,[np.round(q).astype(np.int32)],False,1,w);s.X|=k>0;return s
    def cut(s,P):s.U&=~pm(s.U.shape,P);s.X&=~pm(s.U.shape,P);return s
    def trace(s,pal,grow=10,box=None,noink=None,th=86,zone=None):
        dark=(s.g.max(2)<70);near=cv2.dilate(s.U.astype(np.uint8),cv2.getStructuringElement(2,(2*grow+1,)*2))>0;M=s.U|(near&dark)|s.X
        if noink is not None:M&=~(pm(M.shape,noink)&~s.U)
        M=M.astype(np.uint8);O=cv2.morphologyEx(M,cv2.MORPH_OPEN,cv2.getStructuringElement(2,(13,13)));M=((O>0)|s.U|s.X).astype(np.uint8);M=cv2.morphologyEx(M,cv2.MORPH_CLOSE,np.ones((5,5),np.uint8));n,l,st,_=cv2.connectedComponentsWithStats(M);M=np.isin(l,[i for i in range(1,n) if st[i][4]>150]).astype(np.uint8)
        C=np.array([hx(c) for c in[INK]+pal],np.uint8);LC=cv2.cvtColor(C[None],cv2.COLOR_BGR2LAB)[0].astype(np.float32);IL=cv2.cvtColor(cv2.bilateralFilter(s.g,7,30,5),cv2.COLOR_BGR2LAB).astype(np.float32)
        ys,xs=np.where(M);y0,y1,x0,x1=max(ys.min()-8,0),ys.max()+9,max(xs.min()-8,0),xs.max()+9;S=(slice(y0,y1),slice(x0,x1))
        q=np.argmin(((IL[S][:,:,None]-LC[None,None])**2*np.array([.7,1.2,1.2],np.float32)).sum(3),2).astype(np.uint8);q=cv2.medianBlur(q,5);q[s.g.max(2)[S]<th]=0
        if zone is not None:z=pm(M.shape,zone)[S];q[(q>2)&~z]=2
        m=M[S]
        out=dict(sil=poly(m,x0,y0),cols=[]);body=((q>0)&(m>0)).astype(np.uint8);body|=(cv2.dilate(body,np.ones((5,5),np.uint8))&(1-m));out['cols'].append([pal[0],poly(body,x0,y0)])
        for j in range(2,len(pal)+1):
            k=((q==j)&(m>0)).astype(np.uint8)
            if k.sum()<25:continue
            nl,ll,ss,_=cv2.connectedComponentsWithStats(k);k=np.isin(ll,[i for i in range(1,nl) if ss[i][4]>(14 if j>3 else 40)]).astype(np.uint8);k=(cv2.dilate(k,np.ones((3,3),np.uint8))&body)|(cv2.dilate(k,np.ones((7,7),np.uint8))&(1-m)&body);P=poly(k,x0,y0)
            if P:out['cols'].append([pal[j-1],P])
        return out
def poly(m,x0,y0,U=3,eps=.42):
    a=cv2.copyMakeBorder(m*255,4,4,4,4,cv2.BORDER_CONSTANT);a=cv2.resize(a,None,fx=U,fy=U,interpolation=cv2.INTER_CUBIC);a=(cv2.GaussianBlur(a,(0,0),2.6)>127).astype(np.uint8);c,_=cv2.findContours(a,cv2.RETR_CCOMP,cv2.CHAIN_APPROX_NONE);o=[]
    for k in c:
        if cv2.contourArea(k)<12*U*U:continue
        q=k[:,0].astype(np.float32);w=9
        if len(q)>40:ker=np.hanning(w+2)[1:-1];ker/=ker.sum();pd=np.vstack([q[-w:],q,q[:w]]);q=np.stack([np.convolve(pd[:,j],ker,'same')[w:-w] for j in(0,1)],1)
        q=cv2.approxPolyDP(q.reshape(-1,1,2).astype(np.float32),eps*U,True)[:,0];q=(q+.5)/U-4.5+[x0,y0]
        # long straight runs need points in the middle too, or they can't bend
        r=[]
        for i in range(len(q)):
            a,b=q[i],q[(i+1)%len(q)];n=max(1,int(np.hypot(*(b-a))/14));r+=[(a+(b-a)*t/n).round(1).tolist() for t in range(n)]
        if len(r)>2:o.append(r)
    return o
SK,SKS,LN='#f3a56f','#d9805a','#a8552f';SH,SHS='#75818b','#5b636b';KH,KHS,KHD='#bfa06b','#a08355','#8a6f48';G=rd('crew/des-day.png');P={}
# legs: the leg and boot that point the way he's going, used for both sides
p=Pic(G).keep([34,36]);p.paint([(578,1120),(676,1120),(672,1330),(576,1330)],SK).ink([(580,1120),(580,1240),(584,1335)]).ink([(676,1120),(676,1240),(671,1335)]).paint([(576,1700),(682,1700),(672,1790),(590,1790)],'#aaa29d').ink([(577,1700),(588,1792)],curve=False).ink([(682,1700),(674,1792)],curve=False);P['leg']=p.trace([SK,SKS,'#b0a8a3','#918a88',LN])
P['boot']=Pic(G).keep([38,40,42]).trace(['#a5683a','#8a5228','#c07d44','#6f5746','#51403a'],th=68)
# shorts and belt
p=Pic(G).keep([24,25,26,27,28,29,30,31,32,33]);p.paint([(378,1100),(420,1100),(420,1262),(362,1262),(370,1180)],KH).ink([(385,1020),(376,1090),(372,1160),(362,1255)],10);full=p
import copy
n_=copy.deepcopy(p);n_.cut([(556,1186),(614,1152),(660,1140),(720,1128),(720,1360),(537,1360),(540,1300)]);P['shorts']=n_.trace([KH,KHS,'#6f452c','#99948e',KHD],noink=[(566,1190),(616,1158),(720,1134),(760,1400),(545,1400)])
f_=copy.deepcopy(p);f_.cut([(300,900),(760,900),(760,1070),(470,1070),(470,1400),(300,1400)]);f_.cut([(300,1000),(549,1000),(549,1190),(541,1300),(541,1400),(300,1400)]);f_.paint([(500,1080),(676,1080),(684,1190),(556,1190),(552,1250),(546,1312),(538,1312),(541,1230),(500,1180)],KH);f_.ink([(552,1160),(545,1230),(538,1318)],10);P['shortsF']=f_.trace([KH,KHS,KHD],noink=[(300,900),(532,900),(532,1400),(300,1400)])
# shirt body, without either sleeve
p=Pic(G).keep([12,13,15,16,18,21,22,23]).cut([(672,560),(800,560),(800,900),(669,900)]).cut([(200,500),(440,560),(382,612),(426,692),(446,742),(412,860),(200,900)])
p.paint([(462,562),(412,586),(382,612),(392,690),(392,760),(388,860),(392,930),(470,930),(470,700)],SH).ink([(462,548),(424,568),(374,597)],12).ink([(374,602),(381,640),(386,690),(388,760),(383,856),(389,905)]).ink([(640,602),(662,620),(670,640),(670,780),(667,860)],8);P['shirt']=p.trace([SH,SHS])
# sleeves
p=Pic(G).keep([12],[(250,770),(340,610),(372,598),(388,614),(426,692),(442,738),(414,800),(399,840),(390,848),(340,870),(260,866)]);p.paint([(300,740),(362,618),(400,600),(426,640),(430,700),(434,742),(412,800)],SH);P['sleeveN']=p.trace([SH,SHS],noink=[(376,560),(440,560),(470,700),(446,735),(425,700),(412,640),(390,606)])
p=Pic(G).keep([13,17],[(646,590),(790,590),(790,860),(668,860),(668,640)]);p.paint([(640,626),(662,640),(600,650),(678,650),(692,706),(674,846),(652,790)],SH).ink([(640,650),(652,760),(670,850)],12);P['sleeveF']=p.trace([SH,SHS])
# near arm, hanging
p=Pic(G).keep([19]);p.paint([(303,850),(372,850),(406,770),(418,690),(354,690),(324,770)],SK).ink([(350,690),(316,770),(293,852)],10).ink([(422,690),(410,770),(378,853)],10);P['armN']=p.trace([SK,SKS,LN])
# far arm three ways: open palm, and holding the sandwich (from the approved crew drawing)
def farm(p):return p.paint([(676,862),(738,846),(710,770),(672,690),(636,690),(652,780)],SK).ink([(632,690),(648,780),(671,864)],10).ink([(676,690),(714,770),(745,852)],10)
P['armF']=farm(Pic(G).keep([14])).trace([SK,SKS,LN])
P['fist']=None
H=rd('crew/des-day-hold.png');q=Pic(H);lb=q.l[880,740];P['armH']=farm(q.keep([lb])).trace([SK,SKS,LN])
# neck, longer both ends
p=Pic(G).keep([11]);p.paint([(500,560),(494,470),(500,400),(590,400),(610,520),(590,600),(575,650)],SK).ink([(500,400),(504,470),(496,545)]);P['neck']=p.trace([SK,SKS])
# head
p=Pic(G).keep([9]);p.paint([(440,352),(520,352),(530,470),(470,440),(440,400)],'#8d8883');P['hairB']=p.trace(['#8d8883','#6f6b70'])
p=Pic(G).keep([7]);p.paint([(446,262),(470,225),(556,205),(552,252),(500,290)],'#6c6974');P['hairF']=p.trace(['#99938f','#6c6974'])
P['hat']=Pic(G).keep([2,3,4]).trace(['#c1a06a','#93754b','#51433c'],th=66);p=Pic(G);p.paint(spline([(352,330),(420,250),(560,215),(700,205),(740,260),(730,330),(690,380),(560,400),(430,400),(372,380)]),'#93754b');P['hatU']=p.trace(['#93754b'],noink=[(0,0),(1134,0),(1134,2016),(0,2016)])
P['browN']=Pic(G).keep([6]).trace(['#59514f','#6d6562']);P['browF']=Pic(G).keep([8]).trace(['#59514f','#6d6562'])
P['tash']=Pic(G).keep([10]).trace(['#a09995','#7f7a78'])
p=Pic(G).keep([5]);p.paint([(556,236),(560,190),(700,190),(722,240)],SKS)
S0=spline([(558,310),(566,270),(598,246),(648,236),(660,262),(652,280),(610,288),(576,312)]);p.paint(S0,SK);p.paint(spline([(680,284),(682,246),(704,244),(724,268),(724,300),(712,290)]),SK).ink([(702,214),(720,250),(724,285),(716,310)])
E0=spline([(578,338),(590,316),(618,306),(645,312),(648,335),(636,360),(606,364),(584,352)]);p.paint(E0,SK);p.paint(spline([(676,342),(676,322),(692,312),(706,316),(712,336),(705,358),(692,366)]),SK);p.paint([(478,345),(500,300),(560,236),(566,420),(530,432),(480,380)],SK)
p.paint([(531,480),(536,420),(560,400),(600,392),(650,408),(700,430),(722,430),(700,452),(690,486),(640,484),(590,476)],SK).ink([(684,492),(692,470),(716,436)],9).paint([(616,478),(672,478),(672,504),(616,504)],SK);P['face']=p.trace([SK,SKS,LN])
n=Pic(G).keep([5],[(660,372),(700,350),(760,380),(760,460),(700,460),(655,436),(618,412),(612,392)]);P['nose']=n.trace([SK,SKS,LN],noink=[(600,300),(700,300),(722,380),(690,372),(655,380),(622,408),(590,440)])
# eyes: the whites exactly as drawn
W=(G.min(2)>214);ey={}
for k,b in(('N',(576,298,652,372)),('F',(668,300,716,372))):
    m=np.zeros(W.shape,np.uint8);m[b[1]:b[3],b[0]:b[2]]=W[b[1]:b[3],b[0]:b[2]];n_,l_,s_,_=cv2.connectedComponentsWithStats(m);m=np.isin(l_,[i for i in range(1,n_) if s_[i][4]>60]).astype(np.uint8);ys,xs=np.where(m);h=cv2.convexHull(np.stack([xs,ys],1).astype(np.int32));m=np.zeros(W.shape,np.uint8);cv2.fillPoly(m,[h],1);ey[k]=poly(m,0,0)[0];print('eye',k,b,xs.min(),xs.max(),ys.min(),ys.max())
# the arm that holds the sandwich, from the approved crew drawing, brought up to the same size
C=rd('depth/crew3.png');k=1.838;A=np.array([[k,0,728-452*k],[0,k,942-512*k]]);C=cv2.warpAffine(C,A,(1134,1300),flags=cv2.INTER_CUBIC,borderValue=(255,255,255));cv2.imwrite('/tmp/main/des/c3.jpg',C)
BR,BRS,CRU,LET,CHE,HAM='#f1dcae','#dcc08a','#b27a47','#7fa04a','#e8b84a','#c8696b'
q=Pic(C);L_=q.l;ar=np.bincount(L_.ravel())
def ids(P_):m=pm(C.shape,P_);return [i for i in np.unique(L_[m]) if i and ar[i]<60000]
FP=[(664,848),(742,832),(800,812),(858,808),(872,826),(896,838),(770,965),(690,965)]
q.keep(ids(FP),FP);q.paint([(806,822),(862,778),(906,786),(886,832),(850,856)],SK);farm(q);P['limbF']=q.trace([SK,SKS,LN])
q=Pic(C);FP2=[(756,838),(800,812),(858,808),(872,826),(896,838),(790,965),(748,965)];q.keep(ids(FP2),FP2);q.paint([(806,822),(862,778),(906,786),(886,832),(850,856)],SK);P['foreF']=q.trace([SK,SKS,LN],noink=[(600,500),(752,500),(752,1000),(600,1000)])
ZN=[(722,640),(750,612),(800,588),(870,572),(930,615),(920,650),(886,648),(880,676),(867,690),(872,712),(882,740),(904,768),(918,790),(890,808),(810,824),(776,800),(722,690)]
HP=[(700,560),(960,560),(1000,640),(1000,760),(940,800),(886,832),(870,824),(856,806),(812,822),(780,812),(722,700)]
for nm,whole in(('handS',False),('handW',True)):
    q=Pic(C);q.keep(ids(HP),HP)
    if whole:q.paint([(792,606),(812,590),(838,580),(866,580),(876,612),(850,634),(806,630)],BR).ink([(788,606),(812,588),(838,579),(866,580)],8)
    P[nm]=q.trace([SK,SKS,BR,BRS,CRU,LET,CHE,HAM],zone=ZN)
del P['fist'];json.dump(dict(parts=P,eyes=ey),open('des.json','w'))
for k,v in P.items():print(k,'points',sum(len(a) for a in v['sil'])+sum(len(a) for c in v['cols'] for a in c[1]),[c[0] for c in v['cols']])
