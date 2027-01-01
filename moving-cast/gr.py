# numbered grid over a drawing: python3 gr.py FILE x0 y0 x1 y1 zoom OUT [step]
import cv2,sys
D=(__import__('os').environ.get('MD') or '/home/claude/w/masters/ep3/people/');f,x0,y0,x1,y1,k,out=sys.argv[1:8];x0,y0,x1,y1=map(int,(x0,y0,x1,y1));k=float(k);st=int(sys.argv[8]) if len(sys.argv)>8 else 50
g=cv2.imread(f if '/' in f[:1] else D+f);c=cv2.resize(g[y0:y1,x0:x1],None,fx=k,fy=k,interpolation=cv2.INTER_CUBIC)
for x in range((x0//st+1)*st,x1,st):cv2.line(c,(int((x-x0)*k),0),(int((x-x0)*k),c.shape[0]),(255,0,200) if x%100==0 else (255,190,240),1);cv2.putText(c,str(x),(int((x-x0)*k)+2,11),0,.42,(255,0,0),1)
for y in range((y0//st+1)*st,y1,st):cv2.line(c,(0,int((y-y0)*k)),(c.shape[1],int((y-y0)*k)),(255,0,200) if y%100==0 else (255,190,240),1);cv2.putText(c,str(y),(2,int((y-y0)*k)-2),0,.42,(255,0,0),1)
cv2.imwrite(out,c)
