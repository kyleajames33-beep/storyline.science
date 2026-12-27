import sys;sys.path.insert(0,'/home/claude/w/depth')
import cv2,numpy as np,cut
S='/home/claude/w/masters/ep1/depth/'
def bigf(src,out):
    a=cv2.imread(S+src+'.png')[...,:3];b=cv2.resize(a,(3840,2160),interpolation=cv2.INTER_LANCZOS4);b=cv2.bilateralFilter(b,7,12,3);b=cv2.addWeighted(b,1.5,cv2.GaussianBlur(b,(0,0),2.2),-.5,0);b[-8:]=b[-9];cv2.imwrite('cut/bg-'+out+'.png',b)
if __name__=='__main__':
    bigf('morgue-flat','morgue');bigf('wall-flat','ward-bedside')
    cut.S=S;cut.HO.clear();cut.HO.update({n:[] for n in('jayphone','slide','showme','priestwalk','priestwalk-talk')})
    cut.HO.update(jayphone=[(412,800),(405,740)],slide=[(1160,860),(530,905),(292,905),(980,840)]);
    # mouths for 'show me one', borrowed from the office drawing of the same head
    a=cv2.imread(S+'showme.png');b=cv2.imread(S+'office3-talk.png');m=np.zeros(a.shape[:2],np.uint8);cv2.ellipse(m,(924,385),(37,21),0,0,360,255,-1);m=cv2.GaussianBlur(m,(0,0),3)[...,None]/255.;b=cv2.warpAffine(b,np.float32([[1,0,-7],[0,1,6]]),(1920,1080),borderValue=(255,255,255));cv2.imwrite(S+'showme-talk.png',(a*(1-m)+b*m).astype(np.uint8));cut.HO['showme-talk']=[]
    for n in cut.HO:cut.cut(n)
