# James Phipps at thirty (Episode 4): his one set of colours. each of his four drawings came out a little differently: pal('tie','SK','SH') gives (as drawn, as painted) pairs
from kidset import *
PAINT=dict(SK=['#f7a672','#e48c58'],BD=['#dc9a6a'],HA=['#693c24','#7a4a2d','#54301c'],SH=['#f7e2c6','#cdb799'],VE=['#8f5936','#684328'],PA=['#76533a','#5f432d'],CU=['#c49e70','#a5805c'],SO=['#57351f'],BO=['#96603a','#7f4f2e'],SL=['#5c3c24'],PT=['#c0936a'],LC=['#a87040'])
DRAWN={'james30':dict(SK=['#fca772','#e88f5c'],BD=['#db9868'],HA=['#5f3621','#74452a','#4c2a19'],SH=['#f7e1c4','#ccb598'],VE=['#8b5834','#644026'],PA=['#735139','#5d4129'],CU=['#c09b6d','#a27e5a'],SO=['#543322'],BO=['#8d5936','#7c4b2c'],SL=['#573822'],PT=['#b98d5f'],LC=['#a0693d']),
 'arm':dict(SK=['#fcb07b','#ea9762'],BD=['#e8a876'],HA=['#774627','#8a5433','#5f361f'],SH=['#f9e2c7','#d0ba9c'],VE=['#99613d','#744a2d'],PA=['#835b3f','#66452f'],CU=['#c5996c','#ae845c'],SO=['#673c24'],BO=['#a5653c','#8a5230'],SL=['#6a432b'],PT=['#c59869'],LC=['#b27442']),
 'tie':dict(SK=['#fbae74','#ee965c'],BD=['#dfa56f'],HA=['#713d1f','#87502b','#59301a'],SH=['#fbe4c5','#d9c2a2'],VE=['#995a31','#7a4626'],PA=['#885a3a','#6d452c'],CU=['#d19f71','#bb8e64'],SO=['#714226'],BO=['#a8622f','#8d5026'],SL=['#6b4026'],PT=['#cf9c6f'],LC=['#b8713a']),
 'sit':dict(SK=['#fcac77','#eb935e'],BD=['#dc9b6d'],HA=['#7c4424','#8f5430','#63351d'],SH=['#fae4c9','#d8c3a7'],VE=['#9c5f37','#75482a'],PA=['#865b3e','#734e35'],CU=['#d9a976','#c49565'],SO=['#663f27'],BO=['#af673b','#95552e'],SL=['#6e472c'],PT=['#d7a36d'],LC=['#b8743f'])}
def pal(w,*ks):return [(a,b) for k in ks for a,b in zip(DRAWN[w][k],PAINT[k])]
# the small round scars, pale, in a row: painted out of the drawing, drawn by the program
def scars(f,box,paper=238):
    g=cv2.imread(MD+f+'.png');x0,y0,x1,y1=box;z=g[y0:y1,x0:x1];m=(z.min(2)>=205).astype(np.uint8);n,l,s,c=cv2.connectedComponentsWithStats(m);return [[round(float(c[i][0]+x0),1),round(float(c[i][1]+y0),1)] for i in range(1,n) if 25<s[i][4]<220 and max(s[i][2],s[i][3])<20 and min(s[i][2],s[i][3])>5]
# trousers above the turn-ups, boots and socks below: which colours may be where (mixed, the stains get specks)
def zones(r,top):
    up=PAINT['PA']+PAINT['PT'];lo=[c for n in('CU','SO','BO','SL','LC') for c in PAINT[n]];r.zones=[([(0,0),(1100,0),(1100,top),(0,top)],up),([(0,top),(1100,top),(1100,1536),(0,1536)],lo)];return r
