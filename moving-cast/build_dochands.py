# The ship's doctor, only his two hands, his sleeves run off to the left: one held out open, one with the lancet (Episode 4, scene 12): dochands.png. python3 build_dochands.py
from r2lib import *
d=lambda h:'#%02x%02x%02x'%tuple(round(int(h[i:i+2],16)*.965) for i in(1,3,5));L_=lambda *h:[(q,d(q)) for q in h]
SK=L_('#fdb681');CO=L_('#2d2d4e');CR=L_('#fbebcc');WD=L_('#372720');ST=L_('#d3d3d3')
O=lambda **k:Reg('dochands',th=40,**k);P={}
P['sleeveA']=O().piece(CO+CR,[(300,350),(740,350)],small=60);P['handA']=O().paint([(744,246),(800,250),(800,420),(740,420)],SK[0][0]).undo([(770,230),(900,200),(900,460),(764,430),(776,330)]).ink([(740,244),(775,246)],11).ink([(736,420),(770,418)],11).piece(SK,[(1000,350)]+O().within([(780,30),(1400,30),(1400,450),(780,450)],.9),small=60)
P['sleeveB']=O().piece(CO+CR,[(300,800),(740,800)],small=60);P['handB']=O().paint([(740,718),(790,712),(790,900),(734,904)],SK[0][0]).undo([(766,700),(900,660),(900,920),(754,912),(770,800)]).ink([(736,720),(768,718)],11).ink([(726,908),(758,908)],11).piece(SK+WD+ST,[(900,800),(1100,580),(930,565),(1290,780),(1380,820)]+O().within([(780,540),(1430,540),(1430,920),(780,920)],.9),small=60)
if __name__=='__main__':save('dochands',P,{})
