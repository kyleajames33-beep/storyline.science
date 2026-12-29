# the London workman again (29 Dec, rigging). workman.png has him holding a crowbar in both hands, so that is one of his poses, whole (barN, barF, bar). he was never drawn with his arms hanging:
# those are the brewer's (same artist, same rolled cream sleeve, same bare forearm), and one arm up in greeting is the old man's. each one whole, shoulder to fingertips, in his colours
import sys;import lon
from rigcut import *
T=sys.argv[1] if len(sys.argv)>1 else 'art';S=json.load(open('art/navvy.json'));P=S['parts'];C=lambda:Cut('workman',up=False)
SK,SKS,SKH,LN='#f3b184','#d98b62','#fbc7a0','#8a4a34';ST,STS,STD='#eadfc4','#c9bb9b','#a8946c';IR,IRS,IRH='#5a5a62','#3d3d44','#8f8f98';GN,GNS,GNH='#4a5a33','#36432a','#5d6e42';A=[ST,STS,SK,SKS,LN]
# ---- both arms on the bar
BAR=[(300,540),(360,540),(496,738),(486,752),(446,782),(436,782)]
FN=[(414,836),(430,794),(446,770),(470,752),(500,722),(526,716),(564,742),(572,790),(594,830),(592,868),(562,897),(520,924),(470,926),(440,880)]
SL=[(404,576),(430,586),(452,620),(468,665),(472,715),(464,750),(475,742),(500,722),(526,716),(564,742),(572,790),(594,830),(592,868),(562,897),(520,924),(470,926),(425,950),(372,994),(330,1010),(275,1018),(230,1010),(198,980),(180,930),(194,850),(212,830),(210,800),(248,745),(274,700),(290,650),(328,610),(366,584)]
p=C();p.wash([(318,590),(362,572),(380,584),(472,712),(484,740),(446,778),(430,790)],ST);p.only(SL,[ST,STS,STD,SK,SKS,LN],[GN,GNS,GNH,IR,IRS,'#7a5433'],mn=80,hole=500).under([(360,584),(404,576),(430,586),(452,620),(440,700),(340,660),(326,612)],ST).line([(326,612),(350,596),(374,584),(404,580)],8).keepbig(500);P['barN']=p.out(A+[STD])
p=C();p.only(FN,[SK,SKS,SKH,LN],[GN,GNS,GNH,IR,IRS,IRH,ST],r=7,mn=80,hole=300).keepbig(400);P['barNh']=p.out([SK,SKS,LN])
FA=[(816,600),(842,608),(882,650),(910,735),(942,805),(972,850),(1006,930),(1006,994),(977,1032),(942,1082),(922,1142),(892,1182),(886,1216),(862,1254),(815,1270),(765,1247),(735,1214),(698,1202),(696,1150),(728,1114),(770,1086),(826,1082),(838,1040),(836,970),(826,900),(838,780),(830,680)]
p=C();p.only(FA,[ST,STS,STD,SK,SKS,LN],[GN,GNS,GNH,IR,IRS,'#7a5433','#5a3b22'],mn=80,hole=500).keepbig(500);P['barF']=p.out(A+[STD])
# ---- hanging, from the brewer: near, and mirrored for the far side
b=json.load(open(T+'/brewer.json'))['parts'];MP={'#f4bf9b':SK,'#cc866b':SKS,'#f0a085':SKS,'#f2ede1':ST,'#c1b6a9':STS,'#8a4f3a':LN}
def mv(q,f,mp=MP):return dict(sil=[[f(v) for v in a] for a in q['sil']],cols=[[mp.get(c,c),[[f(v) for v in a] for a in A_]] for c,A_ in q['cols']])
k=.90;N=lambda v:[round(400+(v[0]-404)*k,1),round(676+(v[1]-600)*k,1)];F=lambda v:[round(862-(v[0]-404)*k*.94,1),round(686+(v[1]-600)*k*.98,1)]
P['armN']=mv(b['armN'],N);P['armF']=mv(b['armN'],F)
# ---- one arm up, open hand: the old man's
o=json.load(open(T+'/oldman.json'))['parts'];MO={'#ece3d0':ST,'#c8bba3':STS,'#f6c49e':SK,'#d9997a':SKS,'#f0a182':SKS};W=lambda v:[round(868+(v[0]-826)*1.02,1),round(698+(v[1]-740)*1.02,1)];P['waveF']=mv(o['armF'],W,MO)
for n,f,q in(('down N',N,None),('down F',F,None)):print(n,'E',f((322,872)),'W',f((338,1078)),'S',f((404,600)))
print('wave E',W((912,930)),'W',W((1050,760)),'S',W((826,740)))
for k_ in('armNs','armNf','armFs','armFf'):P.pop(k_,None)
json.dump(S,open(T+'/navvy.json','w'))
