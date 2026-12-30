# when each word is said, from the speech sounds phones.py already found. python3 words.py -> lips/words.json {scene:[[t0,t1,'word',line,who],...]}
import json,re,sys
src=open('/home/claude/w/kit/phones.py').read().split("def align(")[0];exec(src)
def prons(w):
    o=[]
    for i in range(1,6):
        p=D.lookup_word(w if i==1 else f'{w}({i})')
        if p:o.append(p.split())
    return o
out={};bad_=0
for k,v in T.items():
    R=[]
    for li,l in enumerate(v['lines']):
        shown=[w for w in l['text'].split() if re.search(r"[A-Za-z0-9]",w)];ph=[q for q in l.get('ph',[]) if q[0]!='SIL'];ws=[];i=0;ok=True
        for w in shown:
            ts=toks(w)
            if not ts:ok=False;break
            a=None
            for t in ts:
                hit=None
                for p in sorted(prons(t),key=len,reverse=True):
                    if [q[0] for q in ph[i:i+len(p)]]==p:hit=len(p);break
                if hit is None:ok=False;break
                a=ph[i][1] if a is None else a;b=ph[i+hit-1][2];i+=hit
            if not ok:break
            ws.append([round(l['t']+a,2),round(l['t']+b,2),w,li,l['who']])
        if not ok or len(ws)!=len(shown):
            bad_+=1;n=sum(len(w)+1.5 for w in shown);x=0;ws=[]
            for w in shown:c=len(w)+1.5;ws.append([round(l['t']+l['d']*x/n,2),round(l['t']+l['d']*(x+c)/n,2),w,li,l['who']]);x+=c
            if k in('1','3','5','6'):print('by length:',k,l['text'])
        R+=ws
    out[k]=R
json.dump(out,open('/home/claude/w/kit/lips/words.json','w'));print('lines by length only:',bad_,'words',sum(map(len,out.values())))
