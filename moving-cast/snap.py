# jumps between neighbouring frames that are not cuts: python3 snap.py FILE
import cv2,sys,numpy as np
c=cv2.VideoCapture(sys.argv[1]);p=None;D=[]
while True:
    ok,f=c.read()
    if not ok:break
    g=cv2.resize(cv2.cvtColor(f,cv2.COLOR_BGR2GRAY),(480,270),interpolation=cv2.INTER_AREA).astype(np.int16)
    if p is not None:D.append((np.abs(g-p)>28).mean()*100)
    p=g
D=np.array(D);cuts=[i for i in range(len(D)) if D[i]>14];print('cuts',[round((i+1)/24,2) for i in cuts])
out=[]
for i in range(2,len(D)-2):
    if i in cuts:continue
    n=[D[j] for j in(i-2,i-1,i+1,i+2) if j not in cuts]
    if n and D[i]>.55 and D[i]>3.2*max(n):out.append((round((i+1)/24,2),round(float(D[i]),2),round(float(max(n)),2)))
print('snaps',out)
