# which take is used for each line. FIX = chosen by hand after checking; everything else = best words, then least breathy
import json,os,numpy as np
from whisper import ev
from cut import pcm
O=json.load(open('/home/claude/w/ep4d/aud/lines.json'));_A={}
def aud(n):
    if n not in _A:_A[n]=pcm(f'/home/claude/w/ep4d/aud/{n}.mp3')
    return _A[n]
FIX={('J1',8):('J7a',.12,1.22),('J1',2):('J6a',.15,1.33),('J2',3):('J6a',2.5,3.3),('J2',12):('J6a',4.28,6.76),('J3',12):('J6a',7.68,9.73),('J3',10):('J1a',2.45,3.25),('N1',4):('N6a',0,2.12),('N1',7):('N6a',4.14,7.16),('N3',0):('N6a',10.0,11.92),('N3',8):('N6a',12.84,17.22),('M2',8):('M3a',.04,4.24),('I1',0):('I4a',0,1.5),('B3',8):('B4a',.15,.94),('J3',4):('J3a',11.80,12.49),('J3',8):('J3a',18.40,19.23),('J3',14):('J3a',30.58,31.55),('J1',0):('J1a',.05,.9),('J1',1):('J1a',1.37,2.1),('D1',0):('D1a',.06,.78),('J2',2):('J2a',4.21,5.17),('J2',7):('J4a',.14,1.67),('J2',11):('J4a',2.92,4.06),('W1',1):('W1a',3.53,4.77),('J3',0):('J3a',.13,2.91),
('N2',3):('N7a',0,.9),('N2',8):('N7a',1.26,2.12),('N2',4):('N4a',.12,1.71),('N2',6):('Xna',0,4.79),('N2',9):('N2a',39.39,40.18),('N2',10):('N5a',13.2,14.24),('N3',3):('N4a',11.55,13.47),('N3',5):('N4a',25.78,29.78),('N3',6):('N4a',30.62,32.0),('N3',7):('N4a',17.18,18.02),
('I1',1):('I3a',.05,3.04),('I1',9):('I3a',4.92,6.26),('B1',0):('B1a',1.75,2.99),('B1',1):('B1a',13.02,14.06),('B1',4):('B1a',21.58,22.56),('B1',6):('B1a',30.17,30.86),('B1',7):('B1a',31.62,32.1),('B1',8):('B1a',32.86,33.77)}
MAP={}
SAY={('J3',12):'Why are all these boys on a ship?',('M2',8):"Every ten days they pass it on. From one boy's arm to the next.",('I1',1):"He's asleep. He's only just got the hang of it.",('J2',7):'Whooping cough and stuff.'}
def say(k,i):
    if (k,i) in SAY:return SAY[k,i]
    from scenes import text
    return text(*MAP.get((k,i),(k,i)))
P='/home/claude/w/ep4d/aud/picks.json'
def build():
    from scenes import SC,text
    R={}
    for s in SC.values():
        for k,i,*c in s:
            if k in'*#':continue
            if (k,i) in FIX:n,a,b=FIX[k,i];h=''
            else:
                K,I=MAP.get((k,i),(k,i));C=[dict(c,n=K+t) for t in'abc' if K+t in O for c in O[K+t][I]['c']]
                if not C:print('NOTHING',k,i,text(k,i));continue
                for c in C:c['ev']=float(ev(aud(c['n'])[int(c['a']*16000):int(c['b']*16000)]))
                r=max(c['r'] for c in C);C=[c for c in C if c['r']>=r-.03];lm=np.median([c['lvl'] for c in C])
                c=max(C,key=lambda c:min(c['ev'],.85)*10-abs(c['lvl']-lm)*.1-(c['n'][-1]=='b')*.05);n,a,b,h=c['n'],c['a'],c['b'],c['heard']
            R[f'{k}|{i}']=dict(n=n,a=a,b=b,t=say(k,i),heard=h)
    U={}
    for k,q in R.items():U.setdefault((q['n'],round(q['a'],1)),[]).append(k)
    for a,b in U.items():
        if len(b)>1:print('SAME RECORDING USED TWICE',a,b)
    json.dump(R,open(P,'w'),indent=0);return R
if __name__=='__main__':
    R=build();print(len(R));from cut import hear,nz
    from scenes import SC
    for s in SC.values():
        for k,i,*c in s:
            if k in'*#' or (k,i) not in FIX:continue
            q=R[f'{k}|{i}'];h=hear(aud(q['n'])[int(q['a']*16000):int(q['b']*16000)]);print(k,i,q['t'],'' if nz(h)==nz(q['t']) else '<<'+h+'>>')
