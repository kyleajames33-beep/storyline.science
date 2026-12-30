import json,re,numpy as np
from cut import nz,pcm,f0
O=json.load(open('aud/lines.json'));G={}
for n,L in O.items():
    for i,l in enumerate(L):G.setdefault((n[:2],i),[]).extend([dict(c,take=n) for c in l['c'] if c['r']>.75])
A={}
def aud(n):
    if n not in A:A[n]=pcm(f'aud/{n}.mp3')
    return A[n]
med={}
for (k,i),C in G.items():
    for c in C:med.setdefault(k[0],[]).append(c['lvl'])
med={k:np.median(v) for k,v in med.items()}
if __name__=='__main__':
    T={n:json.load(open('prompts.json'))[n][1].split('[long pause]') for n in json.load(open('prompts.json'))}
    for k in T:
        for i,t in enumerate(T[k]):
            t=re.sub(r'\[[^\]]*\]','',t).strip();C=G.get((k,i),[])
            if not C:print(k,i,t,'  *** none');continue
            f=[]
            for c in C:
                q=[]
                if c['voiced']<.5:q.append(f"v{c['voiced']}")
                if c['lvl']<med[k[0]]-8:q.append(f"quiet{c['lvl']-med[k[0]]:.0f}")
                if nz(c['heard'])!=nz(t):q.append('<<'+c['heard'].strip()+'>>')
                f.append(q)
            if all(f):print(k,i,t,'|',' ; '.join(c['take']+' '+' '.join(q) for c,q in zip(C,f)))
