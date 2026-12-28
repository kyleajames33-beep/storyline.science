# Des and the glass (Episode 2 scene 14). armHs: his far arm with its fist a size smaller. armNf: his long near arm (armN) with the fist of armKet on it
from armhands import *
A=json.load(open('art/desl.json'));P=A['parts'];COLS=['#f3a56f','#d9805a','#a8552f','#f3a56e']
# his far fist (armH), a size smaller, for something slim: the forearm narrows to it, so there is no step at the wrist
E0,W0,K0=np.array([752.,874.]),np.array([868.,812.]),.72;D0=W0-E0;L0=np.hypot(*D0);D0/=L0;N0=np.array([-D0[1],D0[0]])
def sh(p):
    q=np.array(p,float)-W0;a,b=q@D0,q@N0
    if a>=0:r=W0+K0*q
    else:
        t=np.clip((a+L0)/L0,0,1);t=np.clip((t-.25)/.75,0,1);k=1+(K0-1)*(t*t*(3-2*t)) if p[0]>742 else 1;r=W0+D0*a+N0*b*k
    return [round(float(r[0]),1),round(float(r[1]),1)]
g=dict(sil=[[sh(p) for p in q] for q in P['armH']['sil']],cols=[[c,[[sh(p) for p in q] for q in Q]] for c,Q in P['armH']['cols']])
# near arm: the drawn forearm to the wrist, then the fist turned to hang from it
import math
B=(100,560,760,1420);Q0=(838,972);T0=(306,1122);a=math.radians(50);ca,sa=math.cos(a),math.sin(a);xf=lambda p:(T0[0]+(p[0]-Q0[0])*ca-(p[1]-Q0[1])*sa,T0[1]+(p[0]-Q0[0])*sa+(p[1]-Q0[1])*ca)
HAND=[(812,944),(846,930),(980,930),(980,1090),(820,1090),(818,1012),(796,1012),(790,985)]
r,o=raster(P['armN'],box=B,clip=[(200,560),(480,560),(480,900),(360,1128),(250,1128),(220,1000)]);h,_=raster(P['armKet'],box=B,xf=xf,clip=[xf(p) for p in HAND]);sk=lambda m:cv2.erode(m.astype(np.uint8),np.ones((5,5),np.uint8))>0
aG=r.min(2)<250;aH=h.min(2)<250;sG=sk(aG&(r.max(2)>60));out=h.copy();z=aG&~(aH&(h.max(2)>60));out[z]=r[z];out[sG]=r[sG]
n=tr(out,o,pal=['#f3a56f','#d9805a','#a8552f'],names={},w=5,ink=60)
# the same long near arm, pointing (for the knob on the stove): armNp
q=bare(P['armN'],[(200,560),(480,560),(480,900),(352,1096),(330,1110),(290,1106),(262,1090),(220,1000)],'gripsheet3.png',(157,598),(236,566),(140,440,430,660),(302,1062),(306,1116),.70,['#f3a56f','#d9805a','#f3a571','#f3a56e'],ang=0,w0=.87,box=(100,560,760,1420))
A=json.load(open('art/desl.json'));A['parts']['armNp']=q;A['parts'].pop('armGF',None);A['parts']['armHs']=g;A['parts']['armNf']=n;json.dump(A,open('art/desl.json','w'));print(len(g['cols']),len(n['cols']))
