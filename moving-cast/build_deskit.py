"""Des's kitchen, wide: day and night. The two drawings lie exactly on each other, so one set of outlines cuts both. python3 build_deskit.py [day|night]"""
from bg3 import *
HOLE=rect(527,166,964,418);DOOR=rect(1073,174,1272.5,634)
def go(name,f,night):
    VK=dict(tb=22,tt=6,merge=3.6,snap=2,ink='#04070d',lm=20) if night else dict(tb=52,tt=12,merge=8)
    a=Set(f);d=Set('des-kitchen') if night else a;spots={}
    # ---------------- what is seen through the window. the outlines are found on the day drawing
    vd=d.view(HOLE);sk=vd.sky(vd.full,near=34,hor=300);lamp=vd.m(rect(748,140,926,176));sk|=lamp&vd.full;lf,solid,G=vd.tree([(500,140),(770,140),(770,262),(722,250),(700,284),(640,284),(628,250),(560,250),(556,290),(500,290)],sk);solid&=~lamp
    if night:
        va=a.view(HOLE);n0=va.sky(va.full&sk,near=40,base=va.full&sk);G=va.g.copy();fix=lf&solid;src=solid&~lf;ww=np.where(src,0,255).astype(np.uint8);_,lb=cv2.distanceTransformWithLabels(ww,2,5,labelType=cv2.DIST_LABEL_PIXEL);T=np.zeros((lb.max()+1,3),np.uint8);T[lb[src]]=va.g[src];G[fix]=T[lb][fix];vv=va
    else:vv=vd
    vv.g=vv.g.copy();
    # the tap stands in front of the ground
    V=vv.copy();V.g=G
    if night:V.clone(rect(797,384,821,440),23);V.across(rect(728,376,799.6,440),700);V.ink([(800.6,384),(800.6,406)],3,'#04070d')
    else:V.across(rect(722,376,786,440),720)
    V.lay('view',solid,**VK);L=vv.copy();L.lay('leaf',lf,**VK)
    sky=vv.grad(176,330)
    # through the open door: the same hills and bushes, further along
    D=vv.copy();D.g=V.g.copy();D.full=D.m(rect(1060,150,1290,650));gy=D.col(690,392);D.g[D.full]=hx(gy);gl=372.6;D.clone(rect(1050,286,1300,gl+2),-474.5)
    s2=np.zeros_like(sk);s2[:]=1;m=cv2.warpAffine(solid.astype(np.uint8),np.float32([[1,0,474.5*Z],[0,1,0]]),(a.W,a.H))>0;dm=(m&D.m(rect(1060,284,1290,373)))|D.m(rect(1060,372,1290,650))
    D.lay('yard',dm,**VK)
    # ---------------- pieces
    TB=[(487,558),(1133,558),(1202,608),(1202,643),(1170,643),(1170,863),(1121,863),(1121,680),(496,680),(496,863),(449,863),(449,643),(416,643),(416,608)];tb=a.cut(TB);a.lay('table',tb)
    for nm,x0,ch,rough,holes,pts in[('chairL',446,rect(450,640,494,864),[(330,490),(392,480),(398,520),(414,640),(420,659),(552,659),(552,676),(538,690),(538,806),(526,806),(526,842),(498,842),(498,804),(388,804),(385,845),(350,845),(350,700)],[(373,565),(385,662),(391,742),(430,742),(498,742),(430,825)],(1,)),('chairR',1174,rect(1123,640,1168,864),[(1276,490),(1216,480),(1206,520),(1192,640),(1186,659),(1066,659),(1066,676),(1080,690),(1080,806),(1092,806),(1092,842),(1118,842),(1118,804),(1228,804),(1231,845),(1262,845),(1262,700)],[(1232,565),(1224,662),(1224,742),(1180,742),(1122,742),(1180,825)],(-1,))]:
        b=a.copy();b.across(ch,x0);s_=pts[0];X=lambda x:x if s_>0 else 1609.5-x      # the right chair is the left one turned over
        top,frt,sid=a.col(430,682),a.col(430,698),a.col(528,692,2)
        b.paint([(X(446),663),(X(546),663),(X(521),692.5),(X(446),692.5)],top);b.paint([(X(521),692.5),(X(546),663),(X(546),676),(X(523),703)],sid);b.ink([(X(440),663),(X(546),663)]);b.ink([(X(546),662),(X(546),675),(X(523),703)],3.6);b.ink([(X(546),663),(X(521),692.5),(X(521),703)],3);b.ink([(X(440),692.6),(X(521),692.6)],2)
        n=nm;b.lay(n,b.cut(rough,holes=holes))
    # the hat, the kettle, the lamp, the tap
    hat=a.cut([(1338,250),(1344,212),(1364,188),(1398,181),(1432,188),(1452,212),(1460,250),(1452,290),(1430,314),(1398,321),(1366,314),(1346,290)]);a.lay('hat',hat)
    ket=a.cut([(164,418),(180,414),(186,372),(256,372),(262,420),(264,476),(180,476)],holes=[(222,396)]);a.lay('kettle',ket)
    lam=a.cut([(829,-2),(844,-2),(844,74),(858,80),(864,100),(902,114),(928,150),(928,162),(880,176),(790,176),(745,162),(745,150),(772,116),(808,100),(814,80),(829,74)]);a.lay('lamp',lam)
    TD=[(733,455),(736,405),(740,393),(748,385),(757,383),(768,385),(776,394),(779,410),(779,416.6),(764,417),(763,402),(758,398.4),(754,399),(752,405),(752,438),(759,439),(760,434),(764,432),(767.4,435),(767.4,450),(763,453),(759,452),(753,450),(753,459),(755,461),(754,465),(734,465),(732,461),(734,458),(733,451),(727,451),(727,440),(733,440)]
    TN=[(741,382.6),(753,382.6),(753,397),(760,397),(760,405),(772,393),(782,391),(794,391),(806,398),(814,408),(816.4,416),(816.4,432.6),(797.6,432.6),(797.6,413),(793,407),(780,407),(770,420),(762,426),(759.6,426),(759.6,454),(763,458),(763,466),(759,468),(736,468),(732,466),(732,456),(735.4,453),(735.4,397),(741,397)]
    a.lay('tap',a.m(TN if night else TD),trim=True,mn=30,**(dict(tb=30) if night else {}))
    # ---------------- the room behind them
    a.paint(rect(829,70,844,104),a.col(870,84));a.smooth([(822,-2),(850,-2),(848,44.6),(824,44.6)]);a.across(rect(806,42.6,866,71),800);a.down(rect(744,72,930,137),75);a.across(rect(742,135.4,932,166),698)
    a.down(rect(330,484,457,606.5),478);a.paint(rect(456,487.6,466.4,606.5),a.col(440,520));a.across(rect(330,606,470,641),328);a.down(rect(455,556,1042,612),553);kb=a.col(480,520);a.paint(rect(471,609,1027,638),a.col(480,492));a.ink([(470,611),(1028,611)],2.4);a.across(rect(1032.5,606,1042,641),1322);a.down(rect(1041.4,556,1073,640),550);a.down(rect(1073,486,1273,634.5),484);a.ink([(468,638.4),(1310,638.4)],3.6)
    a.across(rect(331,640.4,1264,864),1312);a.across([(394,801),(494,785.5),(1122,785.5),(1220,801),(1230,841),(384,841)],700,src=a.raw)
    # the hook board where the hat was
    a.down(rect(1336,178,1462,330),176);bd=a.col(1488,238);
    if True:
        a.paint(rect(1326,220,1470,253),bd);a.ink([(1326,220),(1470,220)],3.4);a.ink([(1326,253),(1470,253)],3.4);a.ink([(1326,222),(1326,251)],3.4);a.clone(rect(1384,198,1412,252),77,src=a.raw)
    a.down(rect(160,366,266,467),364)
    g=a.col(272,476);a.paint([(152,470),(286,470),(284,478),(152,478)],g);a.ink([(150,469),(287,469)],3)
    a.across(rect(724,417,822,443),860);w=a.col(715,450);a.paint(rect(724,443,770,457.5),w);a.across(rect(728,442,768,448),716);a.ink([(739.6,442),(739.6,458)],1.8,a.col(686,450,1));a.across(rect(728,456.5,766,470),716)
    room=np.ones((a.H,a.W),bool)&~a.m(HOLE)&~a.m(DOOR);a.lay('room',room)
    leaf=a.copy();leaf.down(rect(1073,486,1273,634.5),484);a.lay('door',a.m(rect(1070.4,170.6,1275.6,637.6)))
    cf=a.cut([(1518,600),(1524,572),(1545,556),(1600,551),(1673,549),(1673,776),(1590,776),(1519,772)],r=4);a.lay('couchF',cf)
    a.save(name,sky=sky,hole=[[x*1920/1672,y*1920/1672] for x,y in HOLE],doorhole=[[x*1920/1672,y*1920/1672] for x,y in DOOR])
    cv2.imwrite('/tmp/pl/room_%s.jpg'%name,cv2.resize(a.g,(1672,941),interpolation=cv2.INTER_AREA))
    dbg=vd.g.copy();dbg[sk]=(255,0,255);dbg[lf]=(0,255,0);cv2.imwrite('/tmp/pl/view_%s.png'%name,cv2.resize(dbg[int(150*Z):int(430*Z),int(510*Z):int(980*Z)],None,fx=.8,fy=.8,interpolation=cv2.INTER_AREA))
if __name__=='__main__':
    if 'night' not in sys.argv:go('deskit','des-kitchen',False)
    if 'day' not in sys.argv:go('deskitn','des-kitchen-night',True)
