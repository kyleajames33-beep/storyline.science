"""the three night paintings with the paint texture smoothed away: flat areas, ink lines kept, colour lifted a little"""
import cv2,numpy as np
S='/home/claude/w/masters/ep2/depth/';O='/home/claude/w/depth/flat_p/'
def flat(a,lift=1.12,sat=1.16):
    ink=cv2.morphologyEx(a.max(2),cv2.MORPH_BLACKHAT,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(11,11)))   # thin dark lines
    b=cv2.pyrMeanShiftFiltering(a,9,15,maxLevel=1);
    for _ in range(3):b=cv2.bilateralFilter(b,9,20,9)
    k=np.clip((ink.astype(np.float32)-9)/16,0,1);k=cv2.GaussianBlur(k,(0,0),.6)[...,None];o=b*(1-k)+a.astype(np.float32)*.82*k
    g=o.mean(2,keepdims=True);return np.clip((g+(o-g)*sat)*lift,0,255).astype(np.uint8)
for n in('street3d','hall','roof'):cv2.imwrite(O+n+'.png',flat(cv2.imread(S+n+'.png')))
a=cv2.imread(S+'street3d.png');b=cv2.imread(O+'street3d.png');h=cv2.imread(O+'hall.png');r=cv2.imread(O+'roof.png');cv2.imwrite('/tmp/E-flat.jpg',np.vstack([np.hstack([a[150:690,1100:1900],b[150:690,1100:1900]]),np.hstack([h[200:740,200:1000],r[400:940,600:1400]])]))
