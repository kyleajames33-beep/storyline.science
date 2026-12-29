# Snow's writing hand (armNw): the traced pencil had scraps of skin and lip colour in it. Takes it out and gives him a plain cedar pencil with a point. Input /tmp/main/snow-r3.json (the art before), output art/snow.json
import json,sys
src=sys.argv[1] if len(sys.argv)>1 else 'art/snow.json';D=json.load(open(src));P=D['parts']['armNw'];n=0
def pen(q):
    X=[p[0] for p in q];Y=[p[1] for p in q];return min(Y)<862 and max(Y)<=873.5 and min(X)>=698 and max(X)<=773
def tip(c,q):
    X=[p[0] for p in q];Y=[p[1] for p in q];return c=='#374756' and min(X)>=808 and max(X)<=824 and min(Y)>=920 and max(Y)<=942
cols=[]
for c,Q in P['cols']:
    k=[q for q in Q if not pen(q) and not tip(c,q)];n+=len(Q)-len(k)
    if k:cols.append([c,k])
d=(.656,.755);m=(.755,-.656);T=(711,804.5);L=80
pt=lambda a,b:[round(T[0]+d[0]*a+m[0]*b,1),round(T[1]+d[1]*a+m[1]*b,1)]
P['sil']=[[pt(-7,12.8),pt(-9,0),pt(-7,-12.8),pt(L+2,-12.8),pt(L+2,12.8)],[[803,929],[817,920],[834,951],[828,950]]]+P['sil']
P['cols']=[['#8d6240',[[pt(-3,9.4),pt(-5,0),pt(-3,-9.4),pt(L-1,-9.4),pt(L-1,9.4)]]],['#ad7d52',[[pt(-3,8.8),pt(-3,3.2),pt(L-1,3.2),pt(L-1,8.8)]]],['#5b4030',[[pt(-3,9.4),pt(-5,0),pt(-3,-9.4),pt(5,-9.4),pt(5,9.4)]]]]+cols+[['#d9b98a',[[[809,929],[816.5,925],[826,941],[822,943]]]],['#2a2624',[[[822,943],[826,941],[831,949]]]]]
json.dump(D,open('art/snow.json','w'));print('taken out',n)
