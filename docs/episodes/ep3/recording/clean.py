# echo and hiss per voice: how fast each line dies away after its last loud moment, and what is left between words
import json,numpy as np,glob
from cut import pcm
O=json.load(open('aud/lines.json'))
def tail(n):
    x=pcm(f'aud/{n}.mp3');h=80;E=20*np.log10(np.sqrt(np.array([np.mean(x[i:i+h]**2) for i in range(0,len(x)-h,h)]))+1e-6);E=np.convolve(E,np.ones(4)/4,'same');top=np.percentile(E,97);R=[]
    for l in O[n]:
        for c in l['c'][:1]:
            k=int((c['b']-.10)*16000/h);q=E[max(0,k-100):k+140]
            if len(q)<150:continue
            p=max(q[:100]);j=np.where(q>p-10)[0][-1]
            e=np.where(q[j:]<p-40)[0]
            if len(e):R.append(e[0]*h/16)
    gap=np.sort(E[E<top-20]);return (round(np.median(R)),len(R)) if R else None,round(np.percentile(E,10)-top,1)
for n in sorted(O):print(n,tail(n),end=' | ')
