"""What people do while nobody is looking. For every cut INSIDE a scene: who is in the picture before and after it, and has another pose, or stands on the other side of somebody?
  python3 cut_log.py OUT.json NAMES LOG.json...     LOG from gl_log.js, NAMES = beginnings of the people's names, e.g. jay,des,mate,jenner,james,moala,sarah
'pose' = another drawing of the same person right after the cut: sat down, stood up, turned, took or lost something, and we never saw it. Each one is filmed, covered by a shot of somebody else of a second or more, or gets a written reason."""
import sys,json
out,names,*logs=sys.argv[1:];N=sorted(names.split(','),key=len,reverse=True);E=[];cuts=0;done=set()
def see(F):
    P={}
    for r in F:
        b=r[0].split('#')[0];n=next((k for k in N if b.startswith(k)),None)
        if not n:continue
        q=P.setdefault(n,dict(d=set(),x0=9e9,x1=-9e9,y0=9e9,y1=-9e9));q['d'].add(b);q['x0']=min(q['x0'],r[4]);q['x1']=max(q['x1'],r[6]);q['y0']=min(q['y0'],r[5]);q['y1']=max(q['y1'],r[7])
    R={}
    for n,q in P.items():
        w=max(1,q['x1']-q['x0']);h=max(1,q['y1']-q['y0']);v=max(0,min(1920,q['x1'])-max(0,q['x0']))*max(0,min(1080,q['y1'])-max(0,q['y0']))/(w*h)
        if v>.3:R[n]=(q['d'],(q['x0']+q['x1'])/2)
    return R
for f in logs:
    for sc,d in json.load(open(f)).items():
        if sc in done:continue
        done.add(sc)
        for c in d['cut'][1:]:
            i=round(c*24)
            if i<3 or i+2>=len(d['fr']):continue
            cuts+=1;a,b=see(d['fr'][i-2]),see(d['fr'][i+1]);both=[n for n in a if n in b]
            for n in both:
                if not a[n][0]&b[n][0]:E.append([sc,c,'pose',n,sorted(a[n][0]),sorted(b[n][0])])
            for k,n in enumerate(both):
                for m in both[k+1:]:
                    if (a[n][1]-a[m][1])*(b[n][1]-b[m][1])<0 and abs(a[n][1]-a[m][1])>120 and abs(b[n][1]-b[m][1])>120:E.append([sc,c,'sides',n,m,''])
json.dump(E,open(out,'w'),indent=0);p=sum(e[2]=='pose' for e in E);s=sum(e[2]=='sides' for e in E)
print(f'{cuts} cuts inside scenes: {p} times somebody is suddenly in another pose, {s} times two people have changed sides')
for e in E:print(' ',e[0],'%.2f'%e[1],*e[2:])
