# Pasteur from behind: his raised arm whole, sleeve, cuff, hand and chalk in one piece as drawn (depth/pasteur-back.png). it used to be a hand on a made-up sleeve. the bit of sleeve that is behind him in the drawing is carried on, so he can reach further
src=open('/home/claude/w/kit/build_backs.py').read();exec(open('/home/claude/w/kit/build_six.py').read().split("import sys\nW_=")[0])
def remap(P,M):
    for v in P.values():v['cols']=[[M.get(c,c),Q] for c,Q in v['cols']]
    return P
import re
S0,S1='#3b2d2a','#241b19'
for l in src.split('\n'):
    if re.match(r"(B0,B1|P0,P1|MP=|K0,K1)",l):exec(l)
KA='/home/claude/w/kit/art/pastbk.json';J=json.load(open(KA));C=Cut('depth/pasteur-back',2,frm=(700,0),box=(860,2160),th=40)
Q=[(731,232),(738,221),(748,222),(764,228),(782,222),(800,220),(826,240),(834,282),(840,284),(850,288),(871,304),(1004,400),(1000,506),(846,380),(808,344),(803,322),(796,312),(778,296),(774,288),(764,284),(754,264),(752,250)]
m=pm(C.body.shape,C.w([(x,y) for x,y in Q if x<872]));C.g[~m]=255;C.g0[~m]=255;C.body&=m      # what is behind him in the drawing goes
pp=(C.g0.min(2)>=226).astype(np.uint8);n,l,st,_=cv2.connectedComponentsWithStats(pp,connectivity=4);pp=np.isin(l,[i for i in range(1,n) if st[i,4]>20000]).astype(np.uint8);near=cv2.dilate(pp,cv2.getStructuringElement(2,(17,17)))>0;C.body&=~(near&(C.g0.max(2)>=44)&(C.g0.max(2)<226)&~pm(C.body.shape,C.w([(728,226),(744,216),(812,246),(806,264),(790,262),(740,244)])))      # the soft outside of the line is paper, not sleeve
v=C.part(Q,[P0,P1,W0,W1,K0,K1,'#a8653f','#f4f2ea'],th=40,
  paint=[([(866,303),(1000,402),(976,496),(842,377)],P0),([(842,360),(1000,474),(976,496),(842,377)],P1)],ink=[([(862,300),(930,351),(1000,402)],9),([(840,374),(910,436),(976,496)],9)])
J['parts']['armR']=v;remap({'a':v},MP);tidy({'a':v},200,30);json.dump(J,open(KA,'w'));print(sum(len(q) for q in v['sil']),[c for c,_ in v['cols']])
