# how much of the sound energy is really voiced (a whisper is near 0, normal speech above .7)
import numpy as np,json
from flags import G,aud,med
def ev(y):
    N=D=0
    for k in range(0,len(y)-640,160):
        s=y[k:k+640]*np.hanning(640);e=np.sum(s**2)
        a=np.correlate(s,s,'full')[639:];l=np.argmax(a[36:220])+36
        D+=e;N+=e*(a[l]>.5*a[0])
    return N/max(D,1e-9)
if __name__=='__main__':
    B={}
    for (k,i),C in G.items():
        for c in C:
            c['ev']=round(float(ev(aud(c['take'])[int(c['a']*16000):int(c['b']*16000)])),2);B.setdefault(k[0],[]).append(c['ev'])
    print({k:(round(np.median(v),2),round(np.percentile(v,10),2)) for k,v in B.items()})
    T={k:v[1] for k,v in json.load(open('prompts.json')).items()}
    import re
    for (k,i),C in sorted(G.items()):
        if C and max(c['ev'] for c in C)<.72:print(k,i,re.sub(r'\[[^\]]*\]','',T[k].split('[long pause]')[i]).strip(),[(c['take'],c['ev'],round(c['lvl']-med[k[0]])) for c in C])
    json.dump({f'{k}|{i}':C for (k,i),C in G.items()},open('aud/cands.json','w'))
