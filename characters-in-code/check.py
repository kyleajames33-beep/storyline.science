import cv2,numpy as np,sys
c=cv2.VideoCapture(sys.argv[1]);p=None;D=[]
while True:
    ok,f=c.read()
    if not ok:break
    g=cv2.cvtColor(cv2.resize(f,(480,270),interpolation=cv2.INTER_AREA),cv2.COLOR_BGR2GRAY).astype(np.float32);D.append(0 if p is None else float(np.abs(g-p).mean()));p=g
D=np.array(D);print(len(D),'frames')
for i in range(2,len(D)-2):
    m=np.median(D[max(0,i-4):i+5])
    if D[i]>2.2*m+.5:print(i,round(i/24,2),round(D[i],2),'near',round(m,2))
