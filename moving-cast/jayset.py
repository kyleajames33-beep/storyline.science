# Jayden's one set of colours (build_jayden3.py, his hair from up/jayden.png) for the drawings of Episode 3: (as drawn, as painted)
import json,numpy as np
SK=[('#da9262','#d08352'),('#b9694a','#ac603e')];SH=[('#75808c','#7c838f'),('#565d6c','#585c6c')];NV=[('#3f4559','#41475e')];CR=[('#f4e5ce','#f7e9cc'),('#cbb39b','#cfb9a1')];BR=[('#624434','#5a4134'),('#492f27','#47302a')];BL=[('#6a7786','#5f708c'),('#4c5464','#424c66')]
HA=[('#513328','#493024'),('#3c231c','#37211a'),('#744b37','#6b4635')]
PL=[('#ae4031','#ab3b2d'),('#8a3028','#872f27'),('#6c2b26','#682a25'),('#532421','#4f2320'),('#cd7a3c','#cb7739')]
sk,sks,sh,shs,nv,cr,crs,br,brs,rd,rm,rk,rx=SK[0][0],SK[1][0],SH[0][0],SH[1][0],NV[0][0],CR[0][0],CR[1][0],BR[0][0],BR[1][0],PL[0][0],PL[1][0],PL[2][0],PL[3][0]
SL=SK+SH+NV+CR;SHOE=CR+BL
def warp(p,M):
    M=np.array(M,float);f=lambda Q:[[[round(M[0,0]*x+M[0,1]*y+M[0,2],1),round(M[1,0]*x+M[1,1]*y+M[1,2],1)] for x,y in q] for q in Q];return dict(sil=f(p['sil']),cols=[[c,f(q)] for c,q in p['cols']])
def headfrom(M,P):      # his head as traced for jaystand (it is the same drawing in all of them), laid on this drawing by M; gives the eyes
    J=json.load(open('/home/claude/w/kit/art/jaystand.json'))
    for n in('head','browNT','browNA','browFT','browFA'):P[n]=warp(J['parts'][n],M)
    return {k:warp(dict(sil=[v],cols=[]),M)['sil'][0] for k,v in J['eyes'].items()}
