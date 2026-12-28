# small helpers for build_open*.py: put a picture together (what was hidden is painted in), then trace it into one rig part
import json
from hitrace import *
E2='/home/claude/w/masters/ep2/depth/'
SK,SKS,SKC,LN='#f7b592','#cd8060','#ee9a78','#7a4030';ST,STS='#cf9468','#b0714e';HA,HAS='#a3592f','#743a1c';CAP,CAPS,CAPH='#7d7065','#5d4a3e','#9a8272';SC,SCS='#ab3f32','#7a2822';WH,WHS,WHD='#efdcba','#bba284','#8a745c';VE,VES='#7a5537','#533422';TRO,TROS='#4f4137','#40332b'
MAN=[SK,SKS,SKC,LN,ST,STS,HA,HAS,CAP,CAPS,CAPH,'#fdf9f1','#4a1a1a','#3a1512']
load=lambda f:cv2.imread(f if f.startswith('/') else E2+f+'.png')
def M(g,Q,grow=0,sp=False):
    m=pm(g.shape,spline(Q) if sp else np.array(Q,float)).astype(np.uint8)
    if grow>0:m=cv2.dilate(m,cv2.getStructuringElement(2,(2*grow+1,)*2))
    if grow<0:m=cv2.erode(m,cv2.getStructuringElement(2,(1-2*grow,)*2))
    return m>0
def fill(g,Q,c,sp=False):cv2.fillPoly(g,[np.int32(np.round((spline(Q) if sp else np.array(Q,float))*16))],hx(c),cv2.LINE_AA,4);return g
def inkl(g,Q,w,c=INK,closed=False):cv2.polylines(g,[np.int32(np.round(spline(Q,closed)*16))],closed,hx(c),max(1,int(round(w))),cv2.LINE_AA,4);return g
def wipe(g,m):g[m]=(255,255,255);return g
def T(P,s=1,dx=0,dy=0):f=lambda Q:[[[round(x*s+dx,1),round(y*s+dy,1)] for x,y in q] for q in Q];return dict(sil=f(P['sil']),cols=[[c,f(q)] for c,q in P['cols']])
def go(D,n,g,Q,pal,k=3,ink=62,w=2,holes_=500,edge='paper',s=1,dx=0,dy=0,ren={},flat=None,**kw):
    if n.startswith('body') and WHS in pal and SK in pal:pal=pal+['#d3b190','#dfc4a0','#d8ab8c'];ren={**ren,'#d3b190':WHS,'#dfc4a0':WHS,'#d8ab8c':WHS}
    if n=='head' and SKC in pal:pal=[('#e58a68' if q==SKC else q) for q in pal];ren={**ren,'#e58a68':SKC}
    pd=24;g=cv2.copyMakeBorder(g,pd,pd,pd,pd,cv2.BORDER_REPLICATE);Q=[(x+pd,y+pd) for x,y in Q];dx,dy=dx-pd*s,dy-pd*s;flat=None if flat is None else flat+pd
    r=hi(g,Q,pal,k=k,ink=ink,holes_=holes_,w=w,edge=edge,flat=flat,**kw);m={}
    for c,q in r['cols']:m.setdefault(ren.get(c,c),[]).extend(q)
    r['cols']=[[c,q] for c,q in m.items()];D[n]=T(r,s,dx,dy) if (s!=1 or dx or dy) else r;print(n,len(r['cols']),sum(len(q) for q in r['sil']));return D[n]
rnd=lambda Q:[[round(float(x),1),round(float(y),1)] for x,y in spline(Q)]
def save_(name,P,eyes=None,**k):json.dump(dict(parts=P,eyes=eyes or {},**k),open(f'/home/claude/w/kit/art/{name}.json','w'));print('saved',name,sum(len(q) for v in P.values() for c in v['cols'] for q in c[1]))
