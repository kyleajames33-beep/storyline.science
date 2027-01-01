"""Every pose of every person in a film, ONCE, in the frame where it is seen biggest: arms, hands and head.
  python3 hands_sheet.py FILM.mp4 OUTDIR OFFSETS.json LOG.json...     LOG from gl_log.js; OFFSETS {"sN1":0,"sN2":717,...}: first frame of every scene in the film
Instead of hunting for a wrong hand in 15,000 pictures, every pose is looked at once. A pose that is wrong here is wrong wherever it is used. Writes OUTDIR/hands-NN.jpg and poses.json."""
import sys,json,os,re,cv2,numpy as np
film,out,off,*logs=sys.argv[1:];os.makedirs(out,exist_ok=True);OFF=json.load(open(off));B={}
body=re.compile(r'arm|hand|fore|palm|point|hang|stop|open|spread|fin|fist|pinch|hold|wash|rub|take|give',re.I);skip=re.compile(r'sleeve|slF|slD|harm$',re.I)
for f in logs:
    for sc,d in json.load(open(f)).items():
        cut=[round(c*24) for c in d['cut']]
        for i,F in enumerate(d['fr']):
            if any(abs(i-c)<4 for c in cut):continue
            P={}
            for r in F:P.setdefault(r[0],[]).append(r)
            for who,R in P.items():
                arms=[r for r in R if body.search(r[1])]
                if not arms:continue
                x0,y0,x1,y1=min(r[4] for r in R),min(r[5] for r in R),max(r[6] for r in R),max(r[7] for r in R)
                a=[r for r in arms if r[6]>40 and r[4]<1880 and r[7]>40 and r[5]<1040]
                if len(a)<len(arms):continue
                key=who.split('#')[0]+' | '+' '.join(sorted({r[1] for r in arms}));seen=(min(x1,1920)-max(x0,0))*(min(y1,1080)-max(y0,0))
                if seen>B.get(key,(0,))[0]:B[key]=(seen,OFF[sc]+i,sc,i,[max(0,x0-30),max(0,y0-30),min(1920,x1+30),min(1080,y1+30)])
c=cv2.VideoCapture(film);W,H=380,430;cells=[]
for n,(k,(s,fr,sc,i,b)) in enumerate(sorted(B.items(),key=lambda z:z[1][1])):
    c.set(1,fr);ok,im=c.read()
    if not ok:continue
    z=im.shape[1]/1920;x0,y0,x1,y1=[int(v*z) for v in b];q=im[y0:y1,x0:x1]
    if min(q.shape[:2])<20:continue
    m=min(W/q.shape[1],(H-44)/q.shape[0]);q=cv2.resize(q,None,fx=m,fy=m,interpolation=cv2.INTER_AREA if m<1 else cv2.INTER_CUBIC);a=np.full((H,W,3),24,np.uint8);a[:q.shape[0],(W-q.shape[1])//2:(W-q.shape[1])//2+q.shape[1]]=q
    t=fr/24;cv2.putText(a,f'{n+1}  {int(t//60)}:{t%60:04.1f}',(6,H-25),0,.6,(0,230,255),2);cv2.putText(a,k[:52],(6,H-7),0,.38,(210,210,210),1);cells.append((n+1,round(t,2),k,a))
N=5*4;json.dump([c_[:3] for c_ in cells],open(out+'/poses.json','w'),indent=0)
for p in range(0,len(cells),N):
    g=[x[3] for x in cells[p:p+N]];g+=[np.full((H,W,3),24,np.uint8)]*(N-len(g));cv2.imwrite(out+'/hands-%02d.jpg'%(p//N+1),np.vstack([np.hstack(g[r*5:r*5+5]) for r in range(4)]),[1,86])
print(len(cells),'poses on',(len(cells)+N-1)//N,'sheets')
