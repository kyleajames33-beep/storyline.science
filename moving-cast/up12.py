"""Makes a drawing large and keeps its ink edges hard (for places that stay pictures). big(img, W) -> W wide. Used by lay12.py"""
import cv2,numpy as np
def big(g,W=3840,it=5,a=.55):
    Z=W/g.shape[1];o=cv2.resize(g,(W,round(g.shape[0]*Z)),interpolation=cv2.INTER_CUBIC);e=cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(3,3))
    for i in range(it):      # edges move toward the darker or the lighter side, whichever they belong to; flat colour stays
        v=cv2.GaussianBlur(cv2.cvtColor(o,cv2.COLOR_BGR2GRAY).astype(np.float32),(0,0),1.5);L=cv2.Laplacian(v,cv2.CV_32F,ksize=3);w=np.clip(np.abs(L)/9,0,1)[...,None]*a
        t=np.where(L[...,None]>0,cv2.erode(o,e),cv2.dilate(o,e));o=(o*(1-w)+t*w).astype(np.uint8)
    return o
if __name__=='__main__':
    import sys;cv2.imwrite(sys.argv[2],big(cv2.imread(sys.argv[1])))
