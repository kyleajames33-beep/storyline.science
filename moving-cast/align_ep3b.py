# puts the older and the differently sized drawings of Des, Mate, Bev and Kevin on their base page (masters/ep3/people/al/): run before build_desstand, build_matestand, build_bev, build_kev if al/ is ever lost. alignset.py des-spoon 840 des-hathold des-bucket des-handles des-plate des-tub des-dry and alignset.py kev-sit 900 kev-caught come first
import cv2,numpy as np
D='/home/claude/w/masters/ep3/people/';O='/home/claude/w/masters/ep1/crew/';rd=lambda f:cv2.imread(f)[...,:3]
def put(src,M,size,out,soft=0):
    g=rd(src);g=cv2.GaussianBlur(g,(0,0),soft) if soft else g;cv2.imwrite(D+'al/'+out+'.png',cv2.warpAffine(g,np.float32(M),size,flags=cv2.INTER_AREA if soft else cv2.INTER_CUBIC,borderValue=(255,255,255)))
if __name__=='__main__':
    cv2.imwrite(D+'al/des-spoon.png',rd(D+'des-spoon.png'))
    for v,o,x,y in (('des-stand','stand',-.294,.453),('des-day','palm',-.376,.818),('des-hatoff','hatoff',-.336,.534),('des-day-hold','fist',-.569,1.34),('des-day-handup','up',-.603,1.223)):put(O+v+'.png',[[.829,0,x],[0,.829,y]],(1241,1672),'des-old-'+o)
    for n,M in (('door',[[1.22,-.0273,86.8068],[.0273,1.22,-28.4784]]),('drop',[[1.3568,.0194,28.0894],[-.0194,1.3568,-16.3419]]),('shock',[[1.2019,-.0021,3.184],[.0021,1.2019,3.8028]]),('point',[[1.2064,-.0022,.7977],[.0022,1.2064,-.5037]])):put(D+f'mate-{n}.png',M,(1500,2016),f'mate-{n}-m')
    put(D+'bev.png',[[1.0018,-.0053,-5.7475],[.0053,1.0018,17.2683]],(1100,1560),'bev-s');put(D+'bev-plate.png',[[.3744,.0075,288.0023],[-.0075,.3744,31.8269]],(1100,1560),'bev-plate-s',.9)
