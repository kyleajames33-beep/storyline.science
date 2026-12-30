import json,glob,subprocess,os,numpy as np
V={}
for f in glob.glob('/tmp/claude-tool-results/*/*.txt'):
    try:d=json.load(open(f))
    except Exception:continue
    for v in d.get('voices',[]) if isinstance(d,dict) else []:
        if v.get('voice_id'):V[v['voice_id']]=(v['name'],v.get('preview_url'))
W=dict(l.split('|') for l in open('want.txt').read().split('\n') if l and not l.startswith('#'))
def pcm(p):return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar','24000','-f','f32le','-'],capture_output=True).stdout,np.float32)
for i,n in W.items():
    u=V.get(i,(n,None))[1] or os.environ.get(i);p=f'cast/{n}.mp3'
    if not os.path.exists(p):
        if not u:print(n,'no preview');continue
        r=subprocess.run(['curl','-sSfL','-o',p,u],capture_output=True,text=True)
        if r.returncode:print(n,r.stderr[:120]);continue
    x=pcm(p);h=240;E=20*np.log10(np.sqrt(np.array([np.mean(x[k:k+h]**2) for k in range(0,len(x)-h,h)]))+1e-6);top=np.percentile(E,95);floor=np.percentile(E,3)
    # how fast the sound dies after a word: time from -10 to -30 dB under the loud level
    T=[];k=0
    while k<len(E)-1:
        if E[k]>top-10 and E[k+1]<=top-10:
            j=k+1
            while j<len(E) and E[j]>top-30 and E[j]<top-6 and j-k<60:j+=1
            if j<len(E) and E[j]<=top-30:T.append((j-k)*10)
        k+=1
    S=np.abs(np.fft.rfft(x*np.hanning(len(x))))**2;f=np.fft.rfftfreq(len(x),1/24000);hi=10*np.log10(S[(f>6000)].sum()/S[(f>200)&(f<4000)].sum())
    # pitch
    P=[]
    for k in range(0,len(x)-1200,1200):
        s=x[k:k+1200]
        if 20*np.log10(np.sqrt(np.mean(s**2))+1e-6)<top-12:continue
        a=np.correlate(s,s,'full')[1199:];l=np.argmax(a[60:340])+60
        if a[l]>.4*a[0]:P.append(24000/l)
    print(f"{n:22s} {len(x)/24000:5.1f}s floor {floor-top:6.1f} dB  tail {np.median(T) if T else -1:4.0f} ms ({len(T)})  top end {hi:6.1f} dB  pitch {np.median(P) if P else 0:4.0f} Hz")
