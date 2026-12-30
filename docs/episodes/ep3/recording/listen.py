# listen.py FILE...  what a machine hears, line by line, with length, level, echo and pitch movement
import sys,json,re,subprocess,numpy as np
from faster_whisper import WhisperModel
exec(open('/home/claude/w/ep2d/cutlines.py').read().split("for f in sorted")[0].replace("O=json.load(open('aud/lines.json')) if glob.glob('aud/lines.json') else {}","O={}"))
def f0(x):
    P=[]
    for k in range(0,len(x)-640,160):
        s=x[k:k+640]
        if np.sqrt(np.mean(s**2))<.012:continue
        a=np.correlate(s,s,'full')[639:];l=np.argmax(a[36:200])+36
        if a[l]>.45*a[0]:P.append(16000/l)
    return (np.median(P),12*np.log2(np.percentile(P,90)/np.percentile(P,10))) if len(P)>5 else (0,0)
if __name__=='__main__':
    for f in sys.argv[1:]:
        x=pcm(f);w=json.load(open(f[:-4]+'.json'));E=20*np.log10(np.sqrt(np.array([np.mean(x[i:i+160]**2) for i in range(0,len(x)-160,160)]))+1e-6)
        print(f,round(len(x)/16000,1),'s  floor',round(np.percentile(E,5)-np.percentile(E,95),1))
        for l in split(w):
            a,b=max(0,l[0][1]-.05),l[-1][2]+.12;y=x[int(a*16000):int(b*16000)];h=' '.join(t.text for t in m.transcribe(np.concatenate([np.zeros(4000,np.float32),y,np.zeros(4000,np.float32)]),condition_on_previous_text=False)[0]).strip();p=f0(y)
            print(f"  {a:6.2f} {b-a:5.2f}s  {20*np.log10(np.sqrt(np.mean(y**2))+1e-6):6.1f} dB  pitch {p[0]:4.0f} range {p[1]:4.1f} st | {' '.join(t[0] for t in l)} << {h}")
