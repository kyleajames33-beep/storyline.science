# des5: Des with his near hand closed on something (the sleeve of Jakob's coat), from the hand library. Run after build_handlib.py and des.json is final
import json,math
from armhands import *
D=json.load(open('art/des.json'));P=D['parts'];H=json.load(open('art/handlib.json'));print([c for c,q in P['armN']['cols']])
C=[c for c,q in P['armN']['cols']];M=dict(zip([SK,SKS,LN,NL],['#fcad7c','#d9854f','#a85a30','#fdc195']))
M=json.loads(json.dumps(M));
def hand(n,T,ang,k,mirror=True):
    h=H[n];A,W=np.array(h['A']),np.array(h['W']);u=(W-A)/np.hypot(*(W-A));v=np.array([-u[1],u[0]])*(-1 if mirror else 1);a=math.radians(ang);U=np.array([math.cos(a),math.sin(a)]);V=np.array([-U[1],U[0]])
    f=lambda p:[float(q) for q in np.array(T)+k*(np.dot(np.array(p)-W,u)*U+np.dot(np.array(p)-W,v)*V)];p=h['part'];return dict(sil=[[f(q) for q in r] for r in p['sil']],cols=[[MC[c],[[f(q) for q in r] for r in Q]] for c,Q in p['cols']])
MC=None
if __name__=='__main__':
    B={'#':0}
    skin=[c for c in C];sk,sh=skin[0],skin[1];MC={SK:sk,SKS:sh,LN:'#a4552f',NL:sk};T=(302,1112)
    h=hand('hold',T,92,.66);g1,o=raster(h);g2,_=raster(P['armN']);yy=np.arange(g1.shape[0])/Z+o[1]
    g=g1.copy();cut=T[1]-26;m=(yy<cut);g[m]=g2[m]
    P['holdN']=tr(g,o,pal=[sk,sh,'#a4552f'],names={},w=3,holes=70);D2=dict(D);json.dump(D2,open('art/des5.json','w'));print(h['cols'][0][0])
