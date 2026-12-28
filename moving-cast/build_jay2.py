# jay2: Jayden with a second way to hold his far arm: hanging, relaxed (his own near arm, moved over). Run after build_jayden.py / dehalo
import json
def clip(r,f):   # keep the part of a ring where f>=0
    o=[]
    for i in range(len(r)):
        a,b=r[i-1],r[i];fa,fb=f(*a),f(*b)
        if (fa>=0)!=(fb>=0):u=fa/(fa-fb);o.append([round(a[0]+(b[0]-a[0])*u,1),round(a[1]+(b[1]-a[1])*u,1)])
        if fb>=0:o.append(b)
    return o
def each(P,g):
    P['sil']=[q for q in map(g,P['sil']) if len(q)>2];P['cols']=[[c,[q for q in map(g,R) if len(q)>2]] for c,R in P['cols']];return P
D=json.load(open('art/jayden.json'));cp=lambda n:json.loads(json.dumps(D['parts'][n]));dx,dy=322,8
A=each(cp('armN'),lambda r:clip([[round(x+dx,1),round(y+dy,1)] for x,y in r],lambda x,y:y-846))
ln=lambda o:(lambda x,y:(396-o+dx)-(x+(y-dy-850)*.34) if y<952 else 1)          # the thick line above his elbow, slimmed
A['sil']=[clip(r,ln(0)) for r in A['sil']];A['cols']=[[c,[clip(r,ln(7)) for r in R]] for c,R in A['cols']]
D['parts']['armFr']=A
# the bit of waistband that stuck out beside his shirt, and a navy speck at its hem
for n in('shorts','shortsF'):D['parts'][n]=each(D['parts'][n],lambda r:[[392 if y<1150 and x<392 else x,y] for x,y in r])
S=D['parts']['shirt'];S['cols']=[[c,[r for r in R if not(c=='#3f4358' and min(p[1] for p in r)>1100)]] for c,R in S['cols']]
json.dump(D,open('art/jay2.json','w'))
