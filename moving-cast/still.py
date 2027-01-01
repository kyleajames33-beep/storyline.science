import subprocess,numpy as np,sys
def go(f):
    W,H=320,180
    p=subprocess.Popen(['ffmpeg','-v','error','-i',f,'-vf',f'fps=12,scale={W}:{H},format=gray','-f','rawvideo','-'],stdout=subprocess.PIPE)
    prev=None;mv=[];cut=[];n=0
    while True:
        b=p.stdout.read(W*H)
        if len(b)<W*H:break
        a=np.frombuffer(b,np.uint8).astype(np.int16).reshape(H,W)
        if prev is not None:
            d=np.abs(a-prev);ch=(d>12).mean();mv.append(ch*100);cut.append(ch>.30)
        prev=a;n+=1
    mv=np.array(mv);cut=np.array(cut);T=n/12
    m=mv[~cut];cuts=np.flatnonzero(cut)/12;L=np.diff(np.r_[0,cuts,T]);L=L[L>.25]
    sec=[mv[i:i+12][~cut[i:i+12]].mean() if (~cut[i:i+12]).any() else 0 for i in range(0,len(mv)-11,12)]
    sec=np.array(sec)
    print(f.split('/')[-1][:44],'| min %.1f | moving part of picture, median %.2f%% mean %.2f%% | seconds with almost nothing moving (<0.5%%): %d%% | shots %d, mean %.1f s, over 5 s: %d'%(T/60,np.median(m),m.mean(),100*(sec<.5).mean(),len(L),L.mean(),(L>5).sum()),flush=True)
for f in sys.argv[1:]:go(f)
