# the brewer and his men again (29 Dec, rigging): whole arms straight off brewer.png, no line across the shoulder. the other three get the same arms in their own colours
import sys;import lon
from rigcut import *
T=sys.argv[1] if len(sys.argv)>1 else 'art';old=lambda n:json.load(open(f'art/{n}.json'))
lon.LUT[:]=[[0,20,33,46,62,110,255],[0,20,62,86,98,125,255]]
SK,SKS,CH,SKH,LN='#f4bf9b','#cc866b','#f0a085','#fbd9bf','#8a4f3a';WH,WHS='#f2ede1','#c1b6a9';WO,WOS,WOD,HO,HOS,FO,FOS='#9a6a3e','#7a5230','#553823','#8d8e8a','#60615e','#fdf5df','#e4d5ac'
D=old('brewer');P=D['parts'];C=lambda:Cut('brewer',up=False);Ac=[SK,SKS,CH,WH,WHS,LN]
NEAR=[(200,700),(240,640),(300,520),(380,486),(420,500),(440,560),(456,610),(464,650),(469,700),(466,750),(456,782),(438,802),(440,834),(434,872),(418,894),(406,888),(408,940),(402,1010),(398,1066),(398,1080),(200,1080)]
def near(p):return p.take(NEAR).trim(60,2500).hand([(260,1060),(396,1060),(430,1090),(446,1140),(458,1180),(440,1200),(412,1190),(424,1240),(408,1270),(260,1270)],r=7,ink=44).keepbig(400)
P['armN']=near(C()).out(Ac)
FAR=[(836,496),(862,516),(896,570),(930,650),(962,684),(1000,696),(1040,690),(1048,630),(1076,606),(1084,584),(1108,582),(1112,540),(1200,508),(1300,560),(1300,830),(1200,836),(1100,820),(1070,836),(1010,874),(950,910),(926,890),(908,830),(894,790),(884,740),(868,660),(844,580)]
p=C();p.take(FAR).trim(60,900).keepbig(400);P['armFm']=p.out(Ac+[WO,WOS,WOD,HO,HOS,FO,FOS])
HD=[(1040,700),(1050,634),(1078,612),(1092,620),(1104,650),(1107,770),(1088,788),(1054,834),(1020,800)]
p=C();p.paper|=~pm(p.M.shape,HD)&pm(p.M.shape,[(1044,560),(1300,500),(1300,840),(1056,838),(1090,790),(1110,770),(1108,650),(1092,616),(1078,608),(1046,630)]);p.wash([(1080,628),(1092,624),(1104,650),(1107,770),(1088,786),(1066,772),(1068,700),(1086,670)],SKS)
p.take(FAR).trim(60,900).line([(1100,640),(1106,664),(1107,766),(1090,786),(1058,830)],7).keepbig(400);P['armFg']=p.out(Ac)
json.dump(D,open(T+'/brewer.json','w'))
O=old('brewer')['parts']
for n in('brewer2','brewer3','brewer4'):
    E=old(n);Q=E['parts'];MP={}
    for k in O:
        if k in Q:
            for (a,_),(b,_) in zip(O[k]['cols'],Q[k]['cols']):MP.setdefault((k,a),b);MP.setdefault(a,b)
    for k in('armN','armFm','armFg'):Q[k]=dict(sil=P[k]['sil'],cols=[[MP.get((k,c),MP.get(c,c)),q] for c,q in P[k]['cols']])
    json.dump(E,open(T+f'/{n}.json','w'))
