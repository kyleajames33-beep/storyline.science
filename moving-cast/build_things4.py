"""The things of Episode 4 (props/*.png) as flat shapes, in the pixels of their drawings. python3 build_things4.py"""
from propcut import *
L={};W={}
def white_out(p,pts=None,thr=232):      # gaps one can look through: all of them (pts None) or only those at these points
    wh=((p.g.min(2)>thr)&p.fig).astype(np.uint8);n,l,st,_=cv2.connectedComponentsWithStats(wh,connectivity=4);ids=[i for i in range(1,n) if st[i,4]>260] if pts is None else [l[int((y*p.q+20)*Z),int((x*p.q+20)*Z)] for x,y in pts];ids=[i for i in ids if i];m=np.isin(l,ids);p.fig&=~(dil(m,3)&(p.g.min(2)>120))
def one(n,gaps=False,tb=70,**k):
    p=Prop(n,tb=tb);key=n.replace('-','_');W[key]=[p.w,p.h]
    if gaps is not False:white_out(p,gaps)
    return p,key
def add(pre,p):L.update({pre+k:v for k,v in p.L.items()})
if __name__=='__main__':
    for n,g in (('biscuit',False),('biscuit-half',False),('pencil',False),('pot',False),('stool',None),('knife',False),('barrow',None),('bed',None),('jumper',False),('bucket-water',None),('bandaid',False),('cup',[(715,290)]),('notebook-page',False),('bench',None),('form-small',False),('esky',False),('galah3',False)):
        p,key=one(n,g);p.piece(key,None,**(dict(tt=7,mn=24) if n in('form-small','notebook-page') else {}));add('',p)
    p,k=one('form',tb=60);p.piece('form',None,tt=5,mn=24,lm=10);pc=p.at(500,640);q=p.copy();q.L={};q.g[p.M([(34,30),(890,30),(890,90),(958,98),(958,1356),(34,1356)])&~p.black()[0]]=hx(p.at(480,660));q.piece('form_blank',None);add('',p);add('',q)
    p,k=one('candle',[(980,630)]);p.hole([(405,0),(605,0),(605,262),(523,262),(523,246),(487,246),(487,262),(405,262)]);p.piece('candle',None);add('',p)
    p,k=one('lantern');gl=p.M([(150,400),(345,400),(345,830),(150,830)]);p.hole([(188,458),(312,458),(312,621),(258,624),(258,612),(236,612),(236,624),(188,621)]);white_out(p,[(247,100),(247,430),(150,500),(345,500),(150,830)]);p.piece('lantern',None,snap=1.5,merge=4);add('',p)
    p,k=one('letter');p.piece('letter',None,tt=6);q=p.copy();q.L={};q.flat([(40,62),(872,62),(880,100),(940,110),(940,385),(40,385)],(200,500));[q.line([(x,30),(x,395)],9,p.at(x,500,1),curve=False) for x in(334,656)];q.piece('letter_back',None,tt=6);add('',p);add('',q)
    p,k=one('esky-open');W['esky_open']=[p.w,p.h];q=p.copy();q.L={};p.piece('esky_box',[(0,313),(981,313),(981,842),(0,842)]);q.piece('esky_lid',[(40,0),(940,0),(940,326),(40,326)]);add('',p);add('',q)
    p,k=one('tray');gy=nearcol(p,p.at(550,90),12);P=[(292,120),(330,40),(385,42),(450,92),(540,170),(610,232),(606,290),(560,300),(510,272),(400,200),(330,165),(292,146)];m=fillh(p.M(P)&~gy);n_,l_,st_,_=cv2.connectedComponentsWithStats(opn(m,3).astype(np.uint8));m=ero(l_==1+int(np.argmax(st_[1:,4])),2);p.piece('tray',None);q=p.copy();q.L={};q.fig=m;q.piece('needle',None);r=p.copy();r.L={};r.g[p.M([(293,132),(294,108),(312,72),(330,46),(345,42),(385,46),(450,92),(540,168),(594,232),(594,284),(562,288),(510,268),(400,200),(330,166),(300,150)])]=hx(p.at(550,90));r.piece('tray_empty',None);[add('',x) for x in(p,q,r)]
    # --- the galah: body, and each wing up (galah1) and down (galah2)
    g,k=one('galah1',tb=46);b=g.copy();b.L={};g.piece('ga_nearU',[(296,750),(338,690),(436,527),(556,325),(645,196),(735,36),(850,0),(960,44),(1000,150),(1000,300),(900,565),(760,735),(640,826),(604,834),(560,842),(505,834),(440,778),(380,772),(330,764)]);g.piece('ga_farU',[(16,50),(60,36),(180,56),(265,136),(345,226),(425,336),(452,500),(436,538),(345,684),(318,638),(290,597),(240,566),(205,540),(165,480),(95,300)],ext=[(215,535),(345,690),(380,650),(360,780),(260,760)])
    b.flat([(286,752),(314,700),(345,672),(362,700),(322,764)],(300,780));b.flat([(425,700),(520,758),(604,824),(604,842),(560,846),(500,842),(440,794),(412,768)],(560,872));b.flat([(330,668),(420,700),(424,770),(380,800),(330,740)],(300,780));BP=[(0,530),(160,530),(250,584),(316,645),(420,690),(520,750),(604,820),(700,888),(1000,890),(1000,1082),(0,1082)];b.fig|=b.M([(316,660),(420,700),(520,762),(600,826),(560,900),(300,800)]);b.line([(312,655),(420,694),(520,754),(604,826)],10);b.piece('ga_body',BP);add('',g);add('',b)
    d,k=one('galah2',tb=46);d.piece('ga_nearD',[(192,1115),(259,930),(287,850),(319,768),(342,722),(366,702),(400,692),(440,702),(485,724),(532,800),(552,880),(556,985),(550,1100),(440,1144),(190,1144)]);d.piece('ga_farD',[(8,1045),(60,930),(152,800),(240,868),(262,922),(228,1040),(190,1066),(110,1088),(50,1074)],ext=[(152,800),(262,922),(310,890),(230,780)]);add('',d)
    save('e4things',L,size=W)
