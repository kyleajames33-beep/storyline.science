# which take is used for each line. FIX = chosen by hand after checking; everything else = best words, then least breathy
import json,os,numpy as np
from whisper import ev
from cut import pcm
O=json.load(open('/home/claude/w/ep3d/aud/lines.json'));_A={}
def aud(n):
    if n not in _A:_A[n]=pcm(f'/home/claude/w/ep3d/aud/{n}.mp3')
    return _A[n]
FIX={('Y1',0):('Y9a',0,2.78),('Y1',10):('Y6b',.02,8.86),('Y1',11):('Y6a',10.31,15.62),('Y2',7):('Y9b',8.17,10.05),('Y2',10):('Y7c',14.69,15.88),('Y2',14):('Z1b',.03,3.22),('Y3',0):('Y8a',.06,.98),
('J1',2):('J1a',4.86,6.64),('J1',5):('J4b',6.03,7.22),('J1',9):('J4c',3.04,4.85),('J2',4):('J4a',10.68,12.38),('O1',0):('O2a',0,1.32),('N1',0):('N2b',1.05,3.08),
('D1',5):('D4b',.02,1.76),('D1',9):('D4a',2.87,3.78),('D1',10):('D4a',5.06,6.12),('D2',13):('D4a',6.98,7.45),
('A1',12):('A4a',.03,2.18),('A2',5):('A4b',2.88,4.46),('A2',9):('A2b',30.19,33.05),('A2',11):('A2a',39.69,40.42),('A3',4):('A4b',7.18,8.50),
('M2',2):('M4a',2.72,3.46),('K1',2):('K1b',4.98,5.64),('G1',0):('G2b',.11,2.26),('G1',1):('G2b',3.29,4.10)}
MAP={**{('Y1',i):('Y5',i) for i in range(10)},**{('Y1',10+i):('Y6',i) for i in range(6)},**{('Y2',i):('Y6',6+i) for i in range(4)},**{('Y2',4+i):('Y7',i) for i in range(11)},**{('Y3',i):('Y8',i) for i in range(6)},('M1',3):('M5',0),('M2',12):('M5',2),('M5',1):('M5',1),('J1',11):('J5',0),('A1',4):('A5',0),('R1',0):('R2',0),('P1',0):('P2',0),('N1',0):('N2',0),('M1',7):('M6',1),('J2',6):('J6',0),('J2',5):('J6',1),('D2',12):('D6',0),('M6',0):('M6',0)}
SAY={('Y1',0):'You. The plant. Do you work here?',('Y2',7):'You had two helpings.',('J1',9):'I licked the whole bowl.',('R1',0):'She... she died in the night, Mary.'}
def say(k,i):
    if (k,i) in SAY:return SAY[k,i]
    from scenes import text
    return text(*MAP.get((k,i),(k,i)))
P='/home/claude/w/ep3d/aud/picks.json'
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
    json.dump(R,open(P,'w'),indent=0);return R
if __name__=='__main__':
    R=build();print(len(R));from cut import hear,nz
    from scenes import SC
    for s in SC.values():
        for k,i,*c in s:
            if k in'*#' or (k,i) not in FIX:continue
            q=R[f'{k}|{i}'];h=hear(aud(q['n'])[int(q['a']*16000):int(q['b']*16000)]);print(k,i,q['t'],'' if nz(h)==nz(q['t']) else '<<'+h+'>>')
