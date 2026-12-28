# Semmelweis's arms with the new hands. Far arm (his left): fPencil fPinch fGrip fPoint fFlat fRelax fPalm fUp fWave fHold. Near arm (his right): nPencil nPoint nPinch nBack. Sleeves come from the arms he already has.
from armhands import *
S=json.load(open('art/semm.json'));P=S['parts']
NQ=[(195,560),(420,560),(400,780),(452,800),(446,822),(431,846),(419,872),(414,902),(420,930),(434,950),(447,972),(442,1010),(195,1010)]     # the near sleeve up to the edge of its cuff
mv=lambda q:((q[0]-285)*.95+662,(q[1]-650)*.95+654)
SL=lambda part,Q:tr(*raster(P[part],clip=Q),pal=[CO,COS,CU,CUS],names={},w=2,ink=60,holes=1e9)
P['slNn']=SL('armNp0',NQ);P['slFn']=SL('armFq',[mv(q) for q in NQ])
nC,nW,K=(396,903),(622,806),.72;fC,fW=mv(nC),mv(nW);fK=K*.95
g1,g2,g3='gripsheet.png','gripsheet2.png','gripsheet3.png'
FAR=dict(fPencil=(g1,(157,266),(243,234),.86,(140,96,440,320)),fPinch=(g1,(575,265),(661,231),.86,(558,100,840,320)),fGrip=(g1,(990,186),(1066,197),.86,(975,130,1275,320)),fPoint=(g1,(157,578),(243,545),.86,(140,452,450,640)),fFlat=(g1,(572,548),(660,562),.8,(560,500,880,640)),fRelax=(g1,(1006,497),(1080,500),.75,(990,445,1250,690)),
  fPalm=(g2,(157,266),(243,234),.8,(140,100,460,320)),fUp=(g2,(1000,298),(1088,242),.75,(975,44,1200,340)),fWave=(g2,(600,618),(686,562),.75,(575,380,835,665)),fHold=(g2,(601,266),(687,232),.86,(585,130,815,315)),fFist=(g3,(1000,298),(1078,250),.8,(985,130,1200,340)))
NEAR=dict(nBack=(g2,(157,598),(232,566),.95,(140,420,440,650)),nPencil=(g3,(157,266),(238,238),.95,(140,96,440,320)),nPoint=(g3,(157,598),(236,566),.95,(140,440,430,660)))
def do(name,d,C,W,k,erase=()):
    f,A,B,s0,b=d;s0=.72 if name=='fWave' else None;x0,y0,x1,y1=b;pen='Pencil' in name;img,o=lay(f,A,B,s0,C,W,k,w0=1.4,only=[(x0,y0),(x1,y0),(x1,y1),(x0,y1)],erase=erase);P[name]=tr(img,o,pal=SRC+(PEN if pen else []));print(name,len(P[name]['cols']))
# the washing pair, from washsheet.png: near arm (back of the hand, thumb along the other one) and far arm (palm towards us). What the near hand hides on the far one is filled in, so they can slide
NW=[(240,262),(290,270),(400,288),(480,300),(503,299),(530,280),(560,264),(590,245),(625,241),(652,229),(682,228),(698,219),(712,213),(723,221),(725,238),(716,254),(702,264),(682,273),(662,276),(642,283),(637,291),(655,299),(684,308),(712,320),(747,332),(777,343),(807,355),(825,366),(835,384),(833,396),(842,408),(846,422),(839,438),(826,442),(819,454),(810,463),(790,465),(767,463),(767,473),(757,483),(735,486),(700,484),(650,475),(600,467),(560,458),(530,445),(505,431),(490,428),(400,436),(240,440)]
FW=[(430,118),(470,140),(520,193),(566,228),(600,214),(630,206),(660,200),(700,209),(735,211),(782,206),(799,220),(795,242),(773,258),(745,265),(712,264),(712,266),(762,298),(802,323),(842,355),(872,386),(874,406),(860,416),(850,413),(875,429),(881,446),(873,461),(856,465),(845,461),(851,471),(841,484),(820,486),(800,478),(787,472),(790,484),(780,498),(764,499),(740,488),(700,474),(650,440),(600,400),(545,350),(505,318),(478,306),(420,282),(340,250)]
def inside(g,Q,seed,grow=5):      # only what lies inside this hand's own outline, plus the outline itself
    m=((g.min(2)>70)&pm(g.shape,Q)).astype(np.uint8);m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((3,3),np.uint8));n,l,st,_=cv2.connectedComponentsWithStats(m,connectivity=4);k=(l==l[seed[1],seed[0]]).astype(np.uint8);c,_=cv2.findContours(k,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE);f=np.zeros_like(k);cv2.drawContours(f,c,-1,1,-1);return cv2.dilate(f,cv2.getStructuringElement(2,(2*grow+1,)*2))>0
def wash():
    g=cv2.imread(G+'washsheet.png');near=g.copy();near[~(pm(g.shape,NW)&inside(g,NW,(600,360)))]=(255,255,255);far=g.copy();h=pm(g.shape,NW);h=cv2.dilate(h.astype(np.uint8),cv2.getStructuringElement(2,(9,9)))>0;F=pm(g.shape,FW)
    far[h&F]=hx(SRC[0]);sh=pm(g.shape,spline([(478,300),(520,312),(575,350),(640,402),(700,448),(760,478),(740,492),(690,476),(600,408),(500,330)]));far[sh&h&F]=hx(SRC[1])
    for l in([(858,413),(815,390),(760,362),(716,338)],[(850,460),(806,434),(750,404),(706,376)],[(790,472),(752,450),(712,418),(690,398)]):cv2.polylines(far,[np.int32(spline(l,False)*16)],False,hx(INK),6,cv2.LINE_AA,4)
    cv2.polylines(far,[np.int32(spline([(470,300),(505,318),(545,350),(600,400),(650,440),(700,474),(742,488)],False)*16)],False,hx(INK),8,cv2.LINE_AA,4);far[~F]=(255,255,255)
    for n_,im,A,W_,C,T,k in(('nWash',near,(184,243),(342,249),nC,nW,.63),('fWash',far,(275,128),(354,181),fC,fW,.61)):
        i,o=lay(im,A,W_,None if n_[0]=='f' else .9,C,T,k,w0=1.4);P[n_]=tr(i,o);print(n_,len(P[n_]['cols']))
if __name__=='__main__':
    wash()
    for k,d in FAR.items():do(k,d,fC,fW,fK)
    for k,d in NEAR.items():do(k,d,nC,nW,K)
    json.dump(S,open('art/semm.json','w'));print('near E,W',nC,nW,'far',fC,fW)
    # the student has the same build: the same arms in his own colours
    A_=json.load(open('art/student.json'));MAP={CO:'#3b4e3f',COS:'#27362c',CU:'#587058',CUS:'#30453a',SK:'#f7c4a0',SKS:'#dc9a78',LN:'#b06a4c',NL:'#f9d8c2'}
    for k in('nWash','fWash','nBack','nPoint','fPalm','fPoint','fGrip','fRelax','fPinch','slNn','slFn'):
        dx,dy=(55,40) if k[0]=='n' or k=='slNn' else (-28,45);m_=lambda Q:[[[round(x+dx,1),round(y+dy,1)] for x,y in q] for q in Q];v=P[k];A_['parts'][k]=dict(sil=m_(v['sil']),cols=[[MAP.get(c,c),m_(q)] for c,q in v['cols']])
    json.dump(A_,open('art/student.json','w'))
