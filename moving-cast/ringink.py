# give a part its missing outline: where its edge has no black line, one is added outside.  python3 ringink.py NAME width part… (part:x0,y0,x1,y1 limits it to a box)
import json,sys
from trace import *
def ring(P,w=7,box=None,Z=3):
    pts=np.array([p for q in P['sil'] for p in q]);x0,y0=np.floor(pts.min(0))-w-8;x1,y1=np.ceil(pts.max(0))+w+8;W,H=int((x1-x0)*Z),int((y1-y0)*Z);F=lambda Q:[np.round((np.array(q,float)-[x0,y0])*Z*16).astype(np.int32) for q in Q if len(q)>2]
    m=np.zeros((H,W),np.uint8);cv2.fillPoly(m,F(P['sil']),1,cv2.LINE_8,4);col=np.zeros((H,W),np.uint8)
    for c,Q in P['cols']:cv2.fillPoly(col,F(Q),1,cv2.LINE_8,4)
    ink=(m>0)&(col==0);inkd=cv2.distanceTransform((~ink).astype(np.uint8),2,5);d,l=cv2.distanceTransformWithLabels((m==0).astype(np.uint8),2,5,labelType=cv2.DIST_LABEL_PIXEL);lab=np.zeros(l.max()+1,np.float32);lab[l[m>0]]=inkd[m>0]
    r=(m==0)&(d<=w*Z)&(lab[l]>3.2*Z)
    if box is not None:X,Y=np.meshgrid(np.arange(W)/Z+x0,np.arange(H)/Z+y0);r&=(X>=box[0])&(X<=box[2])&(Y>=box[1])&(Y<=box[3])
    r=cv2.morphologyEx(r.astype(np.uint8),cv2.MORPH_OPEN,np.ones((3,3),np.uint8));r=cv2.dilate(r,cv2.getStructuringElement(2,(5,5)));m2=((m>0)|(r>0)).astype(np.uint8);m2=cv2.morphologyEx(m2,cv2.MORPH_CLOSE,cv2.getStructuringElement(2,(9,9)))
    dv=lambda P_:[[[round(x/Z+x0,1),round(y/Z+y0,1)] for x,y in q] for q in P_];return dict(sil=dv(poly(m2,0,0,1,.5)),cols=P['cols'])
if __name__=='__main__':
    n,w=sys.argv[1],float(sys.argv[2]);D=json.load(open(f'art/{n}.json'))
    for a in sys.argv[3:]:k,_,b=a.partition(':');D['parts'][k]=ring(D['parts'][k],w,[float(v) for v in b.split(',')] if b else None)
    json.dump(D,open(f'art/{n}.json','w'))
