# Pasteur and Hervieux: whole arms and shoulders (29 Dec, rigging-rules.md). from fit/past2.png and fit/herv2.png. the arm that hangs on the far side is the student's (student1.png), dyed: neither of them was drawn with it down
exec(open('/home/claude/w/kit/build_six.py').read().split("import sys\nW_=")[0])
KA='/home/claude/w/kit/art/';B0=KA
def half(v):h=lambda q:[[round(x/2,1),round(y/2,1)] for x,y in q];return dict(sil=[h(q) for q in v['sil']],cols=[[c,[h(q) for q in Q]] for c,Q in v['cols']])
def place(v,a,b,k=1,M={}):h=lambda q:[[round((x-a[0])*k+b[0],1),round((y-a[1])*k+b[1],1)] for x,y in q];return dict(sil=[h(q) for q in v['sil']],cols=[[M.get(c,c),[h(q) for q in Q]] for c,Q in v['cols']])
def ren(v,M):v['cols']=[[M.get(c,c),q] for c,q in v['cols']];return v
PO,POS,HO,HOS='#745640','#5a4131','#43444b','#33343a';CR_,CRS_,SK_,SKS_,LN_='#f1ecdf','#cbc3b2','#f0c09c','#d9976f','#a8603f'
DP={'#78614b':PO,'#664c3c':POS};DH={'#5f605e':HO,'#403f44':HOS};SKN=['#efbf9c','#d49a78'];MS={'#efbf9c':SK_,'#d49a78':SKS_}
P=json.load(open(B0+'pasteur-base.json'));H=json.load(open(B0+'hervieux-base.json'));st=json.load(open(KA+'student.json'))['parts']
cp=Cut('fit/past2',2,th=58);ch=Cut('fit/herv2',2,th=52)
FARP=[(560,506),(578,516),(602,540),(624,588),(644,638),(668,688),(686,712),(702,716),(742,704),(792,676),(806,674),(830,646),(858,622),(868,598),(884,582),(902,584),(914,600),(908,622),(886,646),(960,636),(1005,624),(1018,638),(1024,654),(1014,668),(1002,682),(986,696),(970,714),(950,718),(922,744),(900,756),(852,762),(848,786),(838,806),(816,818),(760,844),(700,874),(655,888),(630,884),(610,868),(607,780),(601,690),(594,620),(584,566)]
P['parts']['armF']=ren(half(cp.part(FARP,list(DP)+[CR_,CRS_]+SKN)),{**DP,**MS})
P['parts']['shF']=ren(half(cp.part([(536,450),(560,480),(582,504),(604,538),(622,580),(604,606),(592,564),(580,560),(576,600),(562,574),(528,562),(554,546),(528,500)],list(DP))),DP)
P['parts']['shN']=ren(half(cp.part([(306,436),(284,446),(240,470),(120,506),(94,522),(80,552),(70,592),(98,604),(126,546),(148,530),(180,566),(204,630),(216,640),(300,580),(246,560),(250,470),(306,450)],list(DP))),DP)
FARH=[(556,462),(578,468),(604,498),(618,544),(634,572),(662,611),(698,644),(728,622),(778,560),(800,540),(812,540),(820,478),(848,440),(882,408),(900,406),(906,420),(904,440),(918,424),(930,414),(946,412),(956,424),(956,442),(948,450),(956,464),(955,484),(953,500),(955,522),(950,548),(930,580),(886,602),(890,622),(884,638),(890,660),(854,704),(794,774),(742,810),(700,826),(658,818),(602,770),(601,700),(598,600),(586,530)]
AH=half(ch.part(FARH,list(DH)+[CR_,CRS_]+SKN,cut=[[(903,406),(934,326),(980,340),(934,412),(921,425),(908,425)]],paint=[([(899,440),(908,428),(920,427),(926,452),(916,476),(898,492),(886,476)],'#d49a78')],ink=[([(903,414),(910,428),(921,426)],8)]))
H['parts']['armF']=ren(json.loads(json.dumps(AH)),{**DH,**MS});P['parts']['armC']=place(ren(AH,{'#5f605e':PO,'#403f44':POS,**MS}),(592,548),(596,590))
H['parts']['shF']=ren(half(ch.part([(474,414),(500,434),(572,462),(604,496),(618,544),(602,566),(588,530),(576,532),(574,560),(560,526),(520,508),(552,492),(500,446)],list(DH))),DH)
H['parts']['shN']=ren(half(ch.part([(300,366),(272,392),(246,416),(140,470),(110,492),(98,540),(126,550),(150,500),(166,498),(200,556),(212,610),(228,606),(300,520),(244,516),(248,440),(300,372)],list(DH))),DH)
GP={'#3b4f40':PO,'#2a382e':POS,'#4b6150':PO};GH={'#3b4f40':HO,'#2a382e':HOS,'#4b6150':HO};SM={'#f7c4a0':SK_,'#dc9a78':SKS_,'#b06a4c':SKS_,'#f0e8d4':CR_,'#cfc5ac':CRS_}
# they are stouter than he is: the sleeve half as wide again, less so towards the hand, and nothing above the shoulder
def stout(v,b,k,M):
    def f(x,y):u=min(1,max(0,(y-1090)/110));w=k*(1.55*(1-u)+1.12*u);Y=max((y-636)*k+b[1],b[1]+54);z=min(1,max(0,(Y-b[1]-50)/90));return[round((x-640)*w+b[0]-14*k-10*(1-z*z*(3-2*z)),1),round(Y,1)]
    return dict(sil=[[f(*z) for z in q] for q in v['sil']],cols=[[M.get(c,c),[[f(*z) for z in q] for q in Q]] for c,Q in v['cols']])
P['parts']['hangF']=stout(st['armF'],(608,520),1.1,{**GP,**SM});H['parts']['hangF']=stout(st['armF'],(608,472),1.13,{**GH,**SM})
H['parts']['hangN']=place(P['parts']['armN'],(105,512),(122,484),1,{PO:HO,POS:HOS})
for k in('shF','shN','armF','armC','hangF'):
    for J in(P,H):
        if k in J['parts']:tidy({k:J['parts'][k]},60,14)
json.dump(P,open(KA+'pasteur.json','w'));json.dump(H,open(KA+'hervieux.json','w'))
