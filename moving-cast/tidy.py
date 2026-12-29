"""last wipe over a traced person: where a bit of colour pokes out past the black line it is pulled back inside. open ends (tops of sleeves, trouser tops) are left alone.
python3 tidy.py art/x.json [part prefixes...]"""
import json,sys,numpy as np,cv2
def tidy(S,pre=(),longest=70):
    n=0
    for k,p in S['parts'].items():
        if pre and not any(k.startswith(a) for a in pre):continue
        P=[a for q in p['sil'] for a in q]
        if not P or not p['cols']:continue
        A=np.array(P+[a for _,Q in p['cols'] for q in Q for a in q]);x0,y0=A.min(0)-14;x1,y1=A.max(0)+14;K=2.5;sh=(int((y1-y0)*K)+2,int((x1-x0)*K)+2);T=lambda q:np.round((np.array(q)-[x0,y0])*K).astype(np.int32)
        m=np.zeros(sh,np.uint8);cv2.fillPoly(m,[T(q) for q in p['sil']],1);c=np.zeros(sh,np.uint8)
        for _,Q in p['cols']:
            for q in Q:
                if len(q)>2:t=np.zeros(sh,np.uint8);cv2.fillPoly(t,[T(q)],1);c|=t
        o=cv2.dilate((c&(1-m)),np.ones((3,3),np.uint8));nl,l,st,_=cv2.connectedComponentsWithStats(o);sm=np.zeros(nl,bool)
        for i in range(1,nl):sm[i]=max(st[i][2],st[i][3])<longest*K
        if not sm.any():continue
        small=cv2.dilate((sm[l]&(l>0)).astype(np.uint8),np.ones((5,5),np.uint8))>0
        inn=cv2.erode(m,cv2.getStructuringElement(2,(9,9)));_,lab=cv2.distanceTransformWithLabels((1-inn).astype(np.uint8),cv2.DIST_L2,5,labelType=cv2.DIST_LABEL_PIXEL);ys,xs=np.where(inn>0);L=np.zeros(lab.max()+1,np.int64);L[lab[ys,xs]]=np.arange(len(ys))
        for col in p['cols']:
            for q in col[1]:
                for a in q:
                    X,Y=int(round((a[0]-x0)*K)),int(round((a[1]-y0)*K))
                    if 0<=Y<sh[0] and 0<=X<sh[1] and small[Y,X] and not inn[Y,X]:
                        j=L[lab[Y,X]];a[0]=round(xs[j]/K+float(x0),1);a[1]=round(ys[j]/K+float(y0),1);n+=1
    return n
if __name__=='__main__':
    f=sys.argv[1];S=json.load(open(f));print(f,'points pulled in:',tidy(S,sys.argv[2:]));json.dump(S,open(f,'w'))
