# new hands for Pasteur and Hervieux (scene 11): a pinch and a writing grip, a relaxed hand, all from art/handlib.json, with their own sleeves. Run after build_paris.py, build_handlib.py and dehalo
import json
from armhands import *
import math
H=json.load(open('art/handlib.json'));M={SK:'#f0c09c',SKS:'#d9976f',LN:'#824f38',NL:'#f7d4b8'}
def put(n,T,ang,k,cm={},cut=None):      # hand n with its wrist on T, forearm pointing along ang (degrees), size k
    h=H[n];A,W=h['A'],h['W'];a=math.radians(ang)-math.atan2(W[1]-A[1],W[0]-A[0]);c,s=math.cos(a)*k,math.sin(a)*k;f=lambda p:[round(T[0]+(p[0]-W[0])*c-(p[1]-W[1])*s,1),round(T[1]+(p[0]-W[0])*s+(p[1]-W[1])*c,1)]
    P=h['part'];return dict(sil=[[f(q) for q in r] for r in P['sil']],cols=[[{**M,**cm}.get(col,col),[[f(q) for q in r] for r in Q]] for col,Q in P['cols']]),f
SLV=lambda part,Q,pal:tr(*raster(part,clip=Q),pal=pal,names={},w=2,ink=38,holes=1e9)
C0=[(540,430),(700,430),(790,582),(818,594),(846,630),(884,656),(912,664),(912,900),(540,900)]
def man(n,arm,dx,dy,pal):
    D=json.load(open(f'art/{n}.json'));P=D['parts'];Q=[(x+dx,y+dy) for x,y in C0];P['slC']=SLV(P[arm],Q,pal);return D,P
FA=-48.5
D,P=man('pasteur','armC',0,0,['#745640','#5a4131','#f1ecdf','#cbc3b2']);T=(872,632)
P['cRelax'],f=put('relax',T,FA,.74);P['cPinch'],f=put('pinch',T,FA,.78);print('pinch point',f((1163,283)))
# the pencil becomes a stub of chalk: white, and blunt at both ends
q,f=put('pencil',T,FA,.84);b,t=np.array([793.,505.]),np.array([1062.,507.]);u=(t-b)/np.hypot(*(t-b));n=np.array([-u[1],u[0]]);L=np.hypot(*(t-b));g,o=raster(q);pt=lambda a,d:tuple(np.int32(((b+u*a+n*d)-o)*Z*16));WD=17
def band(a0,a1,w,c):cv2.fillPoly(g,[np.int32([pt(a0,-w),pt(a1,-w),pt(a1,w),pt(a0,w)])],c,cv2.LINE_AA,4)
band(-40,56,24,(255,255,255));band(L-40,L+30,20,(255,255,255));g0=g.copy();A0,A1=24,L-20
band(A0-4,A1+4,19,hx(INK));band(A0+4,A1-4,11.5,hx('#f0c14b'));band(A0+4,A1-4,11.5,hx('#f0c14b'))
for a in(A0+4,):cv2.fillPoly(g,[np.int32([pt(a,3),pt(A1-4,3),pt(A1-4,11.5),pt(a,11.5)])],hx('#c9962f'),cv2.LINE_AA,4)
fz=lambda Q:np.int32((np.array(Q,float)-o)*Z)
for Q in([(900,565),(925,540),(955,508),(972,496),(988,500),(992,516),(985,536),(960,556),(935,580)],[(930,470),(990,478),(1008,488),(1006,502),(992,500),(975,492),(950,490)]):m=np.zeros(g.shape[:2],np.uint8);cv2.fillPoly(m,[fz(Q)],1);g[m>0]=g0[m>0]
G_=(M[SK],M[SKS],M[LN],M[NL]);P['cChalk']=tr(g,o,pal=list(G_)+['#f0c14b','#c9962f'],names={'#f0c14b':'#f4f2ea','#c9962f':'#d3d0c4'},w=1,holes=70);TP=b+u*(L-16);print('tip',TP)
json.dump(D,open('art/pasteur.json','w'))
D,P=man('hervieux','armF',-10,-44,['#43444b','#33343a','#f1ecdf','#cbc3b2']);T=(862,588)
P['hRelax'],f=put('relax',T,FA,.74);P['hPinch'],f=put('pinch',T,FA,.78);print('h pinch',f((1163,283)));json.dump(D,open('art/hervieux.json','w'))
