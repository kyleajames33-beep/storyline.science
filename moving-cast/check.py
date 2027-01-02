"""THE GATE. One command, and it says PASS or FAIL against Episodes 1 and 2.
  python3 check.py film FILM.mp4 [REASONS.json]     the finished film (or a finished piece of it)
  python3 check.py picture PICTURE...               one background or still
  python3 check.py script SCRIPT.md                 how the story is built (needs the scene heads, see docs/SYSTEM.md)
The limits are the worse one of Episodes 1 and 2, with a little room. They are never moved to let a film through."""
import sys,os,re,json,subprocess,hashlib,numpy as np,cv2
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import look
LIM=dict(loud=(0,.06),loudsec=(0,.06),empty=(0,.24),emptysec=(0,.06),dark=(.38,.66),chroma=(0,18.5),still=(0,.19),shot=(4.0,9),jump=(0,0),edge=(0,0))
SAY=dict(loud='loud colour, share of the picture',loudsec='seconds in which a quarter of the picture is loud',empty='bare, undrawn areas',emptysec='seconds in which nearly half the picture is bare',
 edge='seconds with a black line along an edge of the picture',dark='dark part of the picture (light and shade)',chroma='strength of colour',still='seconds in which almost nothing moves',shot='average length of a shot, seconds',jump='big one-frame jumps without a written reason')
def motion(f):
    W,H=320,180;p=subprocess.Popen(['ffmpeg','-v','error','-i',f,'-vf',f'fps=12,scale={W}:{H},format=gray','-f','rawvideo','-'],stdout=subprocess.PIPE);prev=None;mv=[];cut=[]
    while True:
        b=p.stdout.read(W*H)
        if len(b)<W*H:break
        a=np.frombuffer(b,np.uint8).astype(np.int16)
        if prev is not None:c=(np.abs(a-prev)>12).mean();mv.append(c*100);cut.append(c>.30)
        prev=a
    mv=np.array(mv);cut=np.array(cut);T=(len(mv)+1)/12;L=np.diff(np.r_[0,np.flatnonzero(cut)/12,T]);L=L[L>.25]
    sec=np.array([mv[i:i+12][~cut[i:i+12]].mean() if (~cut[i:i+12]).any() else 0 for i in range(0,max(1,len(mv)-11),12)]);return (sec<.5).mean(),L.mean()
def jumps(f,reasons):
    out='/tmp/check-'+hashlib.md5(f.encode()).hexdigest()[:8]
    if not os.path.exists(out+'/pops.json') or os.path.getmtime(out+'/pops.json')<os.path.getmtime(f):subprocess.run([sys.executable,os.path.join(os.path.dirname(os.path.abspath(__file__)),'glitch.py'),f,out],check=True,stdout=subprocess.DEVNULL)
    P=json.load(open(out+'/pops.json'));C=json.load(open(out+'/cuts.json'));F={}
    for p in P:F[p['frame']]=F.get(p['frame'],0)+p['size']/(960*540)
    t=[round(k/24,2) for k,v in sorted(F.items()) if v>.02 and min([abs(k/24-c) for c in C] or [9])>.13]
    return [x for x in t if not any(abs(x-float(r))<.1 for r in reasons)],len(F)
def edges(f):
    c=cv2.VideoCapture(f);n=0;i=0
    while c.grab():
        if i%24==12:
            a=c.retrieve()[1].max(2).astype(float);a=np.stack([a[:,:].mean(1)[[0,1,-1,-2]],a.mean(1)[[14,14,-15,-15]],a.mean(0)[[0,1,-1,-2]],a.mean(0)[[14,14,-15,-15]]])
            n+=bool(((a[0]<5)&(a[1]>25)).any() or ((a[2]<5)&(a[3]>25)).any())
        i+=1
    return n
def verdict(V,extra=''):
    bad=0
    for k,v in V.items():
        a,b=LIM[k];ok=a<=v<=b;bad+=not ok;pc=k in('loud','loudsec','empty','emptysec','dark','still')
        print('  %-4s %-58s %8s   allowed %s to %s'%('ok' if ok else 'FAIL',SAY[k],('%.1f%%'%(v*100)) if pc else '%.1f'%v,*[('%d%%'%(x*100)) if pc else '%g'%x for x in(a,b)]))
    print('PASS' if not bad else 'FAIL (%d)'%bad,extra);return not bad
def timing(*K):
    # pauses between the lines, from lips/talk.json. Measured on 2 Jan 2027: Episode 1 median .76, Episode 2 .52, batch 1 as Kyle heard it 1.30 ("the timing is off")
    import json
    D=json.load(open('/home/claude/w/kit/lips/talk.json'));g=[];talk=tot=0
    for k in K:
        L=sorted(D[k]['lines'],key=lambda l:l['t']);tot+=D[k]['END'];talk+=sum(l['d'] for l in L);B=sorted(D[k].get('acts',[]));g+=[(b['t']-a['t']-a['d'],a['text'],b['text'],[q for q in B if a['t']+a['d']<q<b['t']]) for a,b in zip(L,L[1:])]
        # something that we see AND hear in a pause (a spit, two hands clapping: `acts` of the scene) breaks it: what counts is the longest stretch without word or deed
        g=[(q if not q[3] else (max(y-x for x,y in zip([0]+[z-(q0['t']+q0['d']) for z in q[3]],[z-(q0['t']+q0['d']) for z in q[3]]+[q[0]])),)+q[1:]) if (q0:=next((l for l in L if l['text']==q[1]),None)) else q for q in g]
    v=np.array([q[0] for q in g]);ok=True
    for n,x,lo,hi in (('pause between two lines, the middle one, seconds',np.median(v),0,.85),('three out of four pauses are shorter than',np.percentile(v,75),0,1.6),('share of the time somebody speaks, %',talk/tot*100,48,75)):
        w=lo<=x<=hi;ok&=w;print(f"  {'ok  ' if w else 'FAIL'} {n:58s}{x:7.2f}   allowed {lo} to {hi}")
    print('PASS' if ok else 'FAIL');[print(f'  long pause {q[0]:.1f} s: "{q[1]}" ... "{q[2]}"') for q in g if q[0]>1.5];return ok
def film(f,reasons=None):
    R=json.load(open(reasons)) if reasons else {};x=look.film(f);m=x.mean(0);st,sh=motion(f);j,n=jumps(f,R)
    print(os.path.basename(f));V=dict(loud=m[0],loudsec=(x[:,0]>.25).mean(),empty=m[1],emptysec=(x[:,1]>.45).mean(),dark=m[3],chroma=m[4],still=st,shot=sh,jump=len(j),edge=edges(f))
    cap=cv2.VideoCapture(f);T_=cap.get(cv2.CAP_PROP_FRAME_COUNT)/max(1,cap.get(cv2.CAP_PROP_FPS))
    # a small batch is one moment: Episodes 1 and 2 have up to 5 shots in 14 seconds in one window out of five (17% and 27%), never more than 8. Measured 2 Jan
    if T_<30:LIM['shot']=(2.6,14)
    ok=verdict(V);print('  big jumps at (s):',j,'| all one-frame jumps, to look through by eye:',n);return ok
ONE=dict(loud=.08,empty=.40,chroma=20.7)      # one picture alone: what 95 of 100 pictures in Episodes 1 and 2 stay under
def picture(f):
    a=cv2.resize(cv2.imread(f)[:,:,:3],(look.W,look.H),interpolation=cv2.INTER_AREA);m=look.one(a);V=dict(loud=m[0],empty=m[1],chroma=m[4]);bad=[k for k in V if V[k]>ONE[k]]
    print('%-5s %-40s'%('FAIL' if bad else 'PASS',os.path.basename(f)),'loud %.1f%% (to 8%%)  bare %.1f%% (to 40%%)  strength of colour %.1f (to 20.7)'%(m[0]*100,m[1]*100,m[4]));return not bad
if __name__=='__main__':
    k,*a=sys.argv[1:]
    if k=='film':sys.exit(0 if film(*a) else 1)
    if k=='picture':sys.exit(0 if all([picture(f) for f in a]) else 1)
    if k=='timing':sys.exit(0 if timing(*a) else 1)
    if k=='script':import check_script;sys.exit(0 if check_script.go(a[0]) else 1)
    if k=='lines':import check_lines;sys.exit(0 if check_lines.go(*a) else 1)
