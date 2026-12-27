import sys;sys.path.insert(0,'/home/claude/w/depth')
import cv2,numpy as np,cut
S='/home/claude/w/masters/ep1/depth/'
def bigf(src,out):
    a=cv2.imread(S+src+'.png')[...,:3];b=cv2.resize(a,(3840,2160),interpolation=cv2.INTER_LANCZOS4);b=cv2.bilateralFilter(b,7,12,3);b=cv2.addWeighted(b,1.5,cv2.GaussianBlur(b,(0,0),2.2),-.5,0);b[-8:]=b[-9];cv2.imwrite('cut/bg-'+out+'.png',b)
if __name__=='__main__':
    cut.S=S;cut.HO.clear();cut.HO.update({n:[] for n in('board4','board4-talk','jaystand','bench','nurseanna','recoil','basin7')})
    cut.HO.update(board4=[(262,690),(865,770)],jaystand=[(604,500),(784,540)],nurseanna=[(1405,270)],basin7=[(130,760),(596,800),(950,900),(880,1000),(1010,1000),(1130,900)],bench=[(505,800),(1378,780)])
    cut.HO['board4-talk']=cut.HO['board4']
    for n in cut.HO:cut.cut(n)
