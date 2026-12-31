import json
from scenes import SC,WHO
R=json.load(open('/home/claude/w/ep4d/aud/picks.json'))
def plan(n):
    t=0;L=[];B=[];Pc=[]
    for a,b,*c in SC[n]:
        if a=='#':Pc.append((round(t,2),b))
        elif a=='*':
            b=b if (not c[0] or 'poorhouse' in c[0] or b<=1.2) else max(1.1,b*.8);B.append((round(t,2),round(t+b,2),c[0]));t+=b
        else:
            q=R[f'{a}|{b}'];lead=.05;A,E=max(0,q['a']-lead),q['b']+.06;t+=c[0];L.append((WHO[a[0]],q['n'],A,E,round(t-lead,3),q['t']));t+=q['b']-q['a']
    return L,B,Pc,round(t,2)
if __name__=='__main__':
    T=0
    for n in SC:
        L,B,Pc,e=plan(n);print(n,f'{e:.1f} s   starts {int(T//60)}:{T%60:04.1f}  talking {sum(l[3]-l[2] for l in L):.0f} s');T+=e
    print('total',f'{int(T//60)}:{T%60:04.1f}')
