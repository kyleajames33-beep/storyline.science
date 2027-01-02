# reads gl_log's files: python3 glitch2.py OUT.json LOG.json...   every event inside a shot: swap (one drawing exchanged for another), jump (a part leaps), slide (a foot glides over the ground), pop (somebody appears or vanishes)
import json,sys,numpy as np
OFF=dict(zip(['sN%d'%k for k in range(1,17)],np.cumsum([0,717,714,889,916,1488,1175,939,854,1098,1323,907,672,1163,743,1193])))
OFF['sP1']=0
E=[]
for f in sys.argv[2:]:
    for sc,d in json.load(open(f)).items():
        cut=sorted(int(np.ceil(c*24-1e-4)) for c in d["cut"]);fr=d['fr']
        def shot(i):return sum(1 for c in cut if c<=i)
        A=[]
        for F in fr:
            q={}
            for id_,n,cx,cy,x0,y0,x1,y1 in F:
                if n.startswith('brow'):continue
                q.setdefault(id_,{})[n]=(cx,cy,x0,y0,x1,y1)
            A.append(q)
        vis=lambda b:b[4]>0 and b[2]<1920 and b[5]>0 and b[3]<1080
        for i in range(1,len(A)):
            if shot(i)!=shot(i-1):continue
            for id_ in set(A[i])|set(A[i-1]):
                a,b=A[i-1].get(id_),A[i].get(id_);who=id_.split('#')[0]
                if not a or not b:
                    z=a or b
                    if any(vis(v) for v in z.values()):E.append(dict(sc=sc,f=i,t=round(i/24,2),T=round((i+int(OFF.get(sc,0) if hasattr(OFF,'get') else 0))/24,2),kind='pop',who=who,what='appears' if b else 'vanishes',size=int(max((v[4]-v[2])*(v[5]-v[3]) for v in z.values())),box=[min(v[2] for v in z.values()),min(v[3] for v in z.values()),max(v[4] for v in z.values()),max(v[5] for v in z.values())]))
                    continue
                lost=[n for n in a if n not in b and vis(a[n])];got=[n for n in b if n not in a and vis(b[n])]
                if lost or got:
                    z=[a[n] for n in lost]+[b[n] for n in got];bx=[min(v[2] for v in z),min(v[3] for v in z),max(v[4] for v in z),max(v[5] for v in z)]
                    E.append(dict(sc=sc,f=i,t=round(i/24,2),T=round((i+int(OFF.get(sc,0) if hasattr(OFF,'get') else 0))/24,2),kind='swap',who=who,what=','.join(lost)+' > '+','.join(got),size=int((bx[2]-bx[0])*(bx[3]-bx[1])),box=bx))
            # leaps
            if 2<=i<len(A)-2 and shot(i-2)==shot(i+2):
                for id_ in A[i]:
                    for n,v in A[i][id_].items():
                        try:P=[A[j][id_][n] for j in(i-2,i-1,i,i+1,i+2)]
                        except KeyError:continue
                        if not vis(v):continue
                        D=[np.hypot(P[j+1][0]-P[j][0],P[j+1][1]-P[j][1]) for j in range(4)]
                        if D[1]>16 and D[1]>2.6*max(D[0],D[2],3):E.append(dict(sc=sc,f=i,t=round(i/24,2),T=round((i+int(OFF.get(sc,0) if hasattr(OFF,'get') else 0))/24,2),kind='jump',who=id_.split('#')[0],what=n+' %d px'%D[1],size=int(D[1]*100),box=[v[2],v[3],v[4],v[5]]))
        # feet
        for id_ in {k for q in A for k in q}:
            for n in {m for q in A for m in q.get(id_,{}) if m.lower().startswith(('shoe','foot','boot'))}:
                run=[]
                for i in range(1,len(A)+1):
                    ok=i<len(A) and shot(i)==shot(i-1) and id_ in A[i] and id_ in A[i-1] and n in A[i][id_] and n in A[i-1][id_]
                    if ok:
                        p,q=A[i-1][id_][n],A[i][id_][n];ok=abs(q[5]-p[5])<1.5 and abs(q[0]-p[0])>2.2 and vis(q) and q[5]<1075
                    if ok:run.append((i,abs(q[0]-p[0])))
                    else:
                        if len(run)>=4 and sum(r[1] for r in run)>26:
                            j=run[0][0];v=A[j][id_][n];E.append(dict(sc=sc,f=j,t=round(j/24,2),T=round((j+int(OFF.get(sc,0) if hasattr(OFF,'get') else 0))/24,2),kind='slide',who=id_.split('#')[0],what='%s %d px in %d frames'%(n,sum(r[1] for r in run),len(run)),size=int(sum(r[1] for r in run)*100),box=[v[2],v[3],v[4],v[5]]))
                        run=[]
json.dump(E,open(sys.argv[1],'w'));from collections import Counter;print(len(E),Counter(e['kind'] for e in E));print(Counter((e['sc'],e['kind']) for e in E))
