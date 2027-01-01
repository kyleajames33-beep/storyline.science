"""Both sides of every cut: the last picture before it and the first after it, in pairs, with the time.  python3 cuts_sheet.py FILM.mp4 OUTDIR [cuts.json from glitch.py]
Look at every pair: who sat down, arrived, turned or put something away while nobody was looking? same hands, same things, same clothes, same light, same sides?"""
import sys,os,json,hashlib,subprocess,cv2,numpy as np
film,out=sys.argv[1:3];os.makedirs(out,exist_ok=True);t='/tmp/check-'+hashlib.md5(film.encode()).hexdigest()[:8]
if not os.path.exists(t+'/cuts.json'):subprocess.run([sys.executable,os.path.join(os.path.dirname(os.path.abspath(__file__)),'glitch.py'),film,t],check=True,stdout=subprocess.DEVNULL)
C=json.load(open(sys.argv[3] if len(sys.argv)>3 else t+'/cuts.json'));c=cv2.VideoCapture(film);W,H=448,252;cells=[];last=-9
for x in C:
    f=int(round(x*24))
    if f-last<4:last=f;continue
    last=f;p=[]
    for k in(f-2,f+1):
        c.set(1,k);ok,a=c.read()
        if ok:p.append(cv2.resize(a,(W,H),interpolation=cv2.INTER_AREA))
    if len(p)<2:continue
    a=np.hstack([p[0],np.full((H,6,3),(0,230,255),np.uint8),p[1],np.full((H,14,3),0,np.uint8)]);cv2.putText(a,'%d  %d:%04.1f'%(len(cells)+1,x//60,x%60),(6,20),0,.6,(0,230,255),2);cells.append(a)
N=2*7
for p in range(0,len(cells),N):
    g=cells[p:p+N];g+=[np.zeros_like(cells[0])]*(N-len(g));cv2.imwrite(out+'/cuts-%02d.jpg'%(p//N+1),np.vstack([np.vstack([np.hstack(g[r*2:r*2+2]),np.zeros((8,2*cells[0].shape[1],3),np.uint8)]) for r in range(7)]),[1,84])
print(len(cells),'cuts on',(len(cells)+N-1)//N,'sheets')
