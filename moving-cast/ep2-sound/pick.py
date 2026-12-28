import json,re
from difflib import SequenceMatcher as Q
O=json.load(open('/home/claude/w/ep2d/aud/lines.json'));exec(open('/home/claude/w/ep2d/lines.py').read().split("if __name__")[0])
def nz(v):
    v=v.lower().replace('-',' ').replace('dr.','doctor').replace('dr ','doctor ').replace('mr.','mr').replace('127','a hundred and twenty seven').replace('70','seventy').replace('year 9','year nine').replace('alright','all right').replace('ely','eley');return re.sub(r'[^a-z0-9 ]','',v).split()
T={}
for k in G:
    n=len(G[k])
    for t in'ab':
        if len(O[k+t])!=n:print('COUNT',k+t,len(O[k+t]),n)
    for i in range(n):
        r=[]
        for t in'ab':
            if i<len(O[k+t]):q=O[k+t][i];r.append((round(Q(None,nz(q['t']),nz(q['heard'])).ratio(),2),q['b']-q['a'],t))
        T[k,i]=r
def take(k,i):
    r=T[k,i];return max(r,key=lambda q:(q[0],q[2]=='a'))[2]
if __name__=='__main__':
    for (k,i),r in T.items():
        t=take(k,i);q=O[k+t][i]
        if max(x[0] for x in r)<1:print(k,i,r,q['t'],'<<',q['heard'])
