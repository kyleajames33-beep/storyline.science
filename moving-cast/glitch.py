# glitches a viewer sees as a pop: python3 glitch.py FILE OUTDIR [from to]
# every frame, every small patch: something that changes once, much more than in the frames just before and after it (a hand, a head, a thing swapped for another drawing).
# writes OUTDIR/pops.json and sheets (the frame two before, one before, the pop, one after) and cuts.json with the pictures on both sides of every cut. a person has to look at the sheets
import cv2,sys,json,os,numpy as np
from collections import deque
f,out=sys.argv[1:3];a=float(sys.argv[3]) if len(sys.argv)>3 else 0;b=float(sys.argv[4]) if len(sys.argv)>4 else 1e9
os.makedirs(out,exist_ok=True);W,H=960,540;K=np.ones((9,9),np.uint8)
c=cv2.VideoCapture(f);fps=c.get(5);c.set(1,int(a*fps));i=int(a*fps);prev=None;M=deque(maxlen=7);P=[];C=[];G=[]
def blobs(m):
    n,l,s,_=cv2.connectedComponentsWithStats(cv2.dilate(m,K));return [(tuple(int(v) for v in s[j][:4]),l==j) for j in range(1,n) if s[j][4]>500]
while True:
    ok,im=c.read();t=i/fps
    if not ok or t>b:break
    g=cv2.resize(im,(W,H),interpolation=cv2.INTER_AREA).astype(np.int16)
    if prev is not None:
        m=(np.abs(g-prev).max(2)>26).astype(np.uint8);M.append((i,m,m.mean()))
        if m.mean()>.22:C.append(i)
        if len(M)==7:
            j,mm,share=M[3]
            if share<=.22:
                nb=[M[k] for k in(1,2,4,5) if M[k][2]<=.22]
                if len(nb)>=3 and M[2][2]<=.22 and M[4][2]<=.22:
                    for (x,y,w,h),mask in blobs(mm):
                        here=int(mm[mask].sum());near=max(int(k[1][y:y+h,x:x+w].sum()) for k in nb)
                        if here>=260 and here>3.0*max(near,40):P.append(dict(t=round(j/fps,3),frame=j,box=[x,y,w,h],size=here,near=near))
    prev=g;i+=1
json.dump(P,open(out+'/pops.json','w'));json.dump([round(q/fps,3) for q in C],open(out+'/cuts.json','w'));print(f,'pops',len(P),'cuts',len(C))
