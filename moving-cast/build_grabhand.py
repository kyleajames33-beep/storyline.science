# somebody's hand in a plain grey sleeve, from the grip sheets: a fist and an open hand (scene 10, the coat is hung up)
from hitrace import *
D='depth/';P={}
import trace
g3=rd('depth/gripsheet3.png');g1=rd('depth/gripsheet.png')
A=['#9a4769','#7d3355','#b05f82','#eadbb0','#c9b592','#fcc49e','#d58d75','#a9694a','#fddcc4'];M={A[0]:'#5d646c',A[1]:'#454b53',A[2]:'#727a83',A[3]:'#e4ddcb',A[4]:'#bdb4a2',A[5]:'#efc19a',A[6]:'#c98f6c',A[7]:'#a9694a',A[8]:'#efc19a'}
bx=lambda a,b,c,d:[(a,b),(c,b),(c,d),(a,d)]
def go(n,g,Q):p=hi(g,Q,A,ink=62);p0=p['cols'];lim=1475 if n=='fist' else 850;p['cols']=[[M[c] if c not in A[3:5] else M[c],[r for r in q if c not in A[3:5] or max(x for x,y in r)<lim]] for c,q in p['cols']];sk=[r for c,q0 in p0 for r in q0 if c in A[3:5] and max(x for x,y in r)>=lim];p['cols'].insert(0,[M[A[5]],sk]);P[n]=p
go('fist',g3,bx(1290,190,1760,570));go('open',g1,bx(680,672,1290,930))
json.dump(dict(parts=P),open('art/grabhand.json','w'))
