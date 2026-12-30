# which take is used for each line. FIX = chosen by hand after checking; everything else = best words, then least breathy
import json,os,numpy as np
from whisper import ev
from cut import pcm
O=json.load(open('/home/claude/w/ep3d/aud/lines.json'));_A={}
def aud(n):
    if n not in _A:_A[n]=pcm(f'/home/claude/w/ep3d/aud/{n}.mp3')
    return _A[n]
FIX={('Y1',0):('Y4c',5.50,8.45),('Y1',10):('Y4a',4.10,12.62),('Y1',12):('Y1b',40.70,41.36),('Y2',3):('Y4a',15.90,18.12),('Y2',7):('Y4a',21.27,22.85),('Y2',8):('Y4c',39.03,39.90),('Y2',9):('Y4a',25.38,26.60),('Y2',10):('Y4b',31.80,32.75),('Y2',11):('Y4c',49.39,51.50),('Y3',0):('Y4c',58.04,58.75),('Y3',5):('Y4c',59.36,60.16),
('J1',2):('J1a',4.86,6.64),('J1',5):('J4b',6.03,7.22),('J1',9):('J4c',3.04,4.85),('J2',4):('J4a',10.68,12.38),
('D1',5):('D4b',.02,1.76),('D1',9):('D4a',2.87,3.78),('D1',10):('D4a',5.06,6.12),('D2',13):('D4a',6.98,7.45),
('A1',12):('A4a',.03,2.18),('A2',5):('A4b',2.88,4.46),('A2',9):('A2b',30.19,33.05),('A2',11):('A2a',39.69,40.42),('A3',4):('A4b',7.18,8.50),
('M2',2):('M4a',2.72,3.46),('K1',2):('K1b',4.98,5.64),('G1',0):('G2b',.11,2.26),('G1',1):('G2b',3.29,4.10)}
SAY={('Y1',10):'The one in Maine was the worst. Nine in the house, and seven down with it. Me and Mr Drayton nursed the lot of them. He gave me fifty dollars.',('Y2',7):'You had two helpings.',('J1',9):'I licked the whole bowl.'}
P='/home/claude/w/ep3d/aud/picks.json'
def build():
    from scenes import SC,text
    R={}
    for s in SC.values():
        for k,i,*c in s:
            if k in'*#':continue
            if (k,i) in FIX:n,a,b=FIX[k,i];h=''
            else:
                C=[dict(c,n=k+t) for t in'ab' if k+t in O for c in O[k+t][i]['c']]
                if not C:print('NOTHING',k,i,text(k,i));continue
                for c in C:c['ev']=float(ev(aud(c['n'])[int(c['a']*16000):int(c['b']*16000)]))
                r=max(c['r'] for c in C);C=[c for c in C if c['r']>=r-.03];lm=np.median([c['lvl'] for c in C])
                c=max(C,key=lambda c:min(c['ev'],.85)*10-abs(c['lvl']-lm)*.1-(c['n'][-1]=='b')*.05);n,a,b,h=c['n'],c['a'],c['b'],c['heard']
            R[f'{k}|{i}']=dict(n=n,a=a,b=b,t=SAY.get((k,i),text(k,i)),heard=h)
    json.dump(R,open(P,'w'),indent=0);return R
if __name__=='__main__':
    R=build();print(len(R));from cut import hear,nz
    from scenes import SC
    for s in SC.values():
        for k,i,*c in s:
            if k in'*#' or (k,i) not in FIX:continue
            q=R[f'{k}|{i}'];h=hear(aud(q['n'])[int(q['a']*16000):int(q['b']*16000)]);print(k,i,q['t'],'' if nz(h)==nz(q['t']) else '<<'+h+'>>')
