# take away the thin coloured rim that tracing sometimes leaves outside the black outline.  python3 dehalo.py check | python3 dehalo.py fix NAME ...
import json,sys,glob,os
from trace import *
Z=2
def ras(part):
    A=np.array([p for q in part['sil'] for p in q],float);x0,y0=np.floor(A.min(0))-12;x1,y1=np.ceil(A.max(0))+12;W,H=int((x1-x0)*Z),int((y1-y0)*Z)
    if W*H>16e6 or W<4 or H<4:return None
    g=np.full((H,W,3),255,np.uint8);M=np.zeros((H,W),np.uint8)
    def fill(Q,c,mk=False):
        m=np.zeros((H,W),np.uint8);cv2.fillPoly(m,[np.round((np.array(q,float)-[x0,y0])*Z*16).astype(np.int32) for q in Q if len(q)>2],255,cv2.LINE_8,4);g[m>0]=hx(c)
        if mk:M[m>0]=1
    fill(part['sil'],INK,True)
    for c,q in part['cols']:
        if q:fill(q,c,True)
    return g,M,x0,y0
def rim(g,M):
    ink=np.abs(g.astype(int)-np.array(hx(INK))).sum(2)<8;col=(M>0)&~ink;out=M==0;near=cv2.dilate(out.astype(np.uint8),np.ones((5,5),np.uint8))>0;n,l,st,_=cv2.connectedComponentsWithStats(col.astype(np.uint8),connectivity=4);dt=cv2.distanceTransform(col.astype(np.uint8),2,3);mx=np.zeros(n);np.maximum.at(mx,l.ravel(),dt.ravel());t=np.bincount(l[near&col],minlength=n);bad=np.zeros(n,bool)
    for i in range(1,n):bad[i]=mx[i]<4.6*Z/2 and t[i]>.30*st[i,4] and st[i,4]>24
    return bad[l]&col
HARD=len(sys.argv)>1 and sys.argv[1]=='hard'
def hard(g,M):      # where the rim is joined to the inside through gaps in the line: everything coloured that lies outside the ink
    ink=np.abs(g.astype(int)-np.array(hx(INK))).sum(2)<8;col=(M>0)&~ink;out=cv2.distanceTransform((M>0).astype(np.uint8),2,5);dk=cv2.distanceTransform((~ink).astype(np.uint8),2,5);inner=cv2.distanceTransform(col.astype(np.uint8),2,5);fat=cv2.dilate((inner>9).astype(np.uint8),cv2.getStructuringElement(2,(19,19)))>0
    return col&(out<13)&(dk<13)&~fat
if __name__=='__main__':
    if sys.argv[1]=='check':
        R=[]
        for f in sorted(glob.glob('art/*.json')):
            try:D=json.load(open(f));P=D.get('parts')
            except Exception:continue
            if not isinstance(P,dict):continue
            for k,p in P.items():
                if not isinstance(p,dict) or not p.get('sil'):continue
                r=ras(p)
                if r is None:continue
                b=rim(r[0],r[1]).sum()/Z/Z
                if b>220:R.append((round(b),os.path.basename(f)[:-5],k))
        R.sort(reverse=True);by={}
        for b,f,k in R:by.setdefault(f,[]).append(f'{k}:{b}')
        for f,v in by.items():print(f,' '.join(v[:14]))
    else:
        for n in sys.argv[2:]:
            f=f'art/{n}.json';D=json.load(open(f));P=D['parts']
            for k,p in P.items():
                if not p.get('sil'):continue
                r=ras(p)
                if r is None:continue
                g,M,x0,y0=r;b=hard(g,M) if HARD else rim(g,M)
                if b.sum()/Z/Z<60:continue
                g[b]=255;M[b]=0;M=cv2.morphologyEx(M,cv2.MORPH_OPEN,np.ones((3,3),np.uint8));p2=Pic(g,55,250);p2.U=(M>0)&(np.abs(g.astype(int)-np.array(hx(INK))).sum(2)>=8);p2.X=(M>0)&~p2.U;q=p2.trace([c for c,_ in p['cols']],th=28);dv=lambda Q:[[[round(x/Z+x0,1),round(y/Z+y0,1)] for x,y in c] for c in Q];P[k]=dict(sil=dv(q['sil']),cols=[[c,dv(v)] for c,v in q['cols']])
            json.dump(D,open(f,'w'));print('fixed',n)
