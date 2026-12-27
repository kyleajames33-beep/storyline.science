"""frame to frame change: finds cuts that aren't cuts. jump.py file [sheet.jpg from n step]"""
import cv2,sys,numpy as np
c=cv2.VideoCapture(sys.argv[1]);p=None;d=[];i=0
while 1:
    ok,f=c.read()
    if not ok:break
    g=cv2.resize(f,(320,180),interpolation=cv2.INTER_AREA).astype(np.int16)
    if p is not None:d.append(float(np.abs(g-p).mean()))
    p=g
d=np.array(d);m=np.array([np.median(d[max(0,k-8):k+9]) for k in range(len(d))])
print(len(d)+1,'frames. sudden:',[(round((k+1)/24,2),round(d[k],1),round(m[k],1)) for k in range(len(d)) if d[k]>max(6,3.2*m[k])])
