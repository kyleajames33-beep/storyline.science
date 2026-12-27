from prep import *
cut.S='/home/claude/w/masters/ep1/depth/'
H={'office3':[(868,416),(1691,682),(1118,748)],'scope':[(799,752),(719,865),(586,933)],'sandwich':[(687,574)],'washing':[(938,652),(1095,1010),(1273,1027)],'coat':[(389,746)],'grip':[(1271,541),(795,773)],'hands':[],'semm-front':[]}
for n,h in H.items():
    cut.HO[n]=h;cut.cut(n)
    if n in('office3','scope','washing','coat','hands'):cut.HO[n+'-talk']=h;cut.cut(n+'-talk')
big('depth/office');big('depth/morgue')
a=cv2.imread('/home/claude/w/masters/ep1/vienna/priest.png');print('priest',a.shape);cv2.imwrite('/tmp/priest.png',a);cut.S='/tmp/';cut.cut('priest')
