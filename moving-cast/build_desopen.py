# Des's near arm (the one that ends in the fist, armKet moved to his near shoulder) with an open hand on it, back of the hand to us: armOpN. same elbow and wrist as 'fistN', so only the fingers open
from armhands import *
A=json.load(open('art/desl.json'));K=A['parts']['armKet'];mv=lambda Q:[[[x-272,y-36] for x,y in r] for r in Q];P=dict(sil=mv(K['sil']),cols=[[c,mv(q)] for c,q in K['cols']])
COLS=['#f3a56f','#d9805a','#f3a571','#f3a56e'];KEEP=[(300,560),(560,560),(500,800),(570,850),(575,888),(530,936),(500,950),(300,900)]
q=bare(P,KEEP,'gripsheet2.png',(157,598),(238,560),(140,420,440,650),(523,898),(560,928),.60,COLS,ang=0,w0=1.02,box=(200,560,900,1300))
A=json.load(open('art/desl.json'));A['parts']['armOpN']=q;json.dump(A,open('art/desl.json','w'));print(len(q['cols']))
