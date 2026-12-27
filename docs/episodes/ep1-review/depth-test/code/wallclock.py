"""a flat inked wall clock. (h, m) is the time it shows"""
import cv2,numpy as np
def clock(im,cx,cy,R,h,m):
    s=8;c=lambda r,col,dx=0,dy=0,w=-1:cv2.circle(im,(int((cx+dx)*s),int((cy+dy)*s)),int(r*s),col,w,cv2.LINE_AA,3);ink=(26,26,32)
    o=im.copy();cv2.circle(o,(int(cx+R*.10),int(cy+R*.10)),int(R*1.02),(70,78,82),-1,cv2.LINE_AA);im[:]=cv2.addWeighted(o,.55,im,.45,0)
    c(R,ink);c(R*.94,(52,74,104));c(R*.80,ink);c(R*.755,(190,214,222))
    P=lambda a,r:(int((cx+np.sin(a)*r)*s),int((cy-np.cos(a)*r)*s))
    for k in range(12):
        a=k*np.pi/6;big=k%3==0;cv2.line(im,P(a,R*(.52 if big else .60)),P(a,R*.69),ink,max(2,int(R*(.075 if big else .045))),cv2.LINE_AA,3)
    for a,l,w in(((h%12+m/60)*np.pi/6,.36,.085),(m*np.pi/30,.60,.055)):cv2.line(im,P(a+np.pi,R*.09),P(a,R*l),ink,max(2,int(R*w)),cv2.LINE_AA,3)
    c(R*.07,ink);return im
if __name__=='__main__':
    a=cv2.imread('cut/bg-office-noclock.png');clock(a,1205,765,138,3,45);cv2.imwrite('cut/bg-office.png',a)
