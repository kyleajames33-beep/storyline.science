# seg.py NAME FROM TO : pieces of a take, what is heard in each, and how voiced it is (a whisper is near 0)
import sys,numpy as np
from cut import pcm,hear
from whisper import ev
def seg(n,a,b,gap=18):
    x=pcm(f'aud/{n}.mp3');b=min(b,len(x)/16000);h=160;E=20*np.log10(np.sqrt(np.array([np.mean(x[i:i+h]**2) for i in range(0,len(x)-h,h)]))+1e-6);on=E>np.percentile(E,97)-36;S=[];s=None;q=0
    for i,v in enumerate(list(on[int(a*100):int(b*100)])+[False]*30):
        if v:
            s=i if s is None else s;q=0
        elif s is not None:
            q+=1
            if q>=gap:S.append((s,i-q));s=None;q=0
    return [(round(s/100+a,2),round(e/100+a,2),hear(x[max(0,int((a*100+s)*160)-900):int((a*100+e)*160)+1600]),round(float(ev(x[int((a*100+s)*160):int((a*100+e)*160)])),2)) for s,e in S if e-s>=5]
if __name__=='__main__':
    for q in sys.argv[1:]:print(q,*seg(q,0,999),sep='\n  ')
