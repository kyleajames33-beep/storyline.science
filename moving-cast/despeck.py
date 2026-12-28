# clean a traced part: specks of the wrong colour (smaller than A square units) take the colour round them, nothing else changes.   python3 despeck.py NAME [A] [part…]
import json,sys
from trace import *
def clean(P,A=70,Z=3):
    pts=np.array([p for q in P['sil'] for p in q]);x0,y0=np.floor(pts.min(0))-6;x1,y1=np.ceil(pts.max(0))+6;W,H=int((x1-x0)*Z),int((y1-y0)*Z);F=lambda Q:[np.round((np.array(q,float)-[x0,y0])*Z*16).astype(np.int32) for q in Q if len(q)>2]
    q=np.zeros((H,W),np.uint8);m=np.zeros((H,W),np.uint8);cv2.fillPoly(m,F(P['sil']),1,cv2.LINE_8,4);q[m>0]=1
    for i,(c,Q) in enumerate(P['cols']):t=np.zeros((H,W),np.uint8);cv2.fillPoly(t,F(Q),1,cv2.LINE_8,4);q[t>0]=i+2
    n0=0
    for _ in range(2):
        for i in range(2,len(P['cols'])+2):
            n,l,st,_c=cv2.connectedComponentsWithStats((q==i).astype(np.uint8),connectivity=8)
            for k in range(1,n):
                if st[k,4]>=A*Z*Z:continue
                a,b,w,h=st[k,:4];a0,b0,a1,b1=max(0,a-5),max(0,b-5),min(W,a+w+5),min(H,b+h+5);r=(l[b0:b1,a0:a1]==k);ring=(cv2.dilate(r.astype(np.uint8),np.ones((7,7),np.uint8))>0)&~r;v=q[b0:b1,a0:a1][ring];v=v[v>1]
                if len(v)==0:q[b0:b1,a0:a1][r]=1;n0+=1;continue
                q[b0:b1,a0:a1][r]=np.bincount(v).argmax();n0+=1
    dv=lambda P_:[[[round(x/Z+x0,1),round(y/Z+y0,1)] for x,y in r] for r in P_];cols=[]
    for i,(c,_q) in enumerate(P['cols']):
        z=(q==i+2).astype(np.uint8);z=cv2.dilate(z,np.ones((3,3),np.uint8))&(q>1).astype(np.uint8)|z;p=poly(z,0,0,1,.5)
        if p:cols.append([c,dv(p)])
    return dict(sil=P['sil'],cols=cols),n0
if __name__=='__main__':
    n=sys.argv[1];A=float(sys.argv[2]) if len(sys.argv)>2 else 70;D=json.load(open(f'art/{n}.json'));ks=sys.argv[3:] or list(D['parts'])
    for k in ks:D['parts'][k],c=clean(D['parts'][k],A);print(k,c,end='  ')
    json.dump(D,open(f'art/{n}.json','w'));print()
