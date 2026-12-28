# Des's sandwich with a second bite out of it (scene 12). Made from the bitten sandwich he already holds (art/des.json handS): the same drawing, a second mouthful gone next to the first.
#   adds the part handS2 to art/des.json, changes nothing else. python3 build_bite2.py
import json,cv2,numpy as np
K=10;X0,Y0,W,H=700,550,300,310;f='art/des.json';D=json.load(open(f));P=D['parts'];S=P['handS']      # run again any time: it starts from handS
px=lambda q:np.round((np.array(q,float)-[X0,Y0])*K*16).astype(np.int32)
def mask(Q):m=np.zeros((H*K,W*K),np.uint8);cv2.fillPoly(m,[px(q) for q in Q],1,8,4);return m
def back(m,eps=.45):
    c,_=cv2.findContours(m,cv2.RETR_CCOMP,cv2.CHAIN_APPROX_NONE);o=[]
    for q in c:
        if cv2.contourArea(q)<K*K*3:continue
        q=cv2.approxPolyDP(q,eps*K,True)[:,0]
        if len(q)>2:o.append([[round(float(x)/K+X0,1),round(float(y)/K+Y0,1)] for x,y in q])
    return o
el=lambda r:cv2.getStructuringElement(2,(int(2*r*K)+1,)*2)
B=np.zeros((H*K,W*K),np.uint8)
for x,y,r in((737,634,29),(800,605,10),(752,626,27),(770,646,24),(787,656,20),(797,646,15),(775,606,24),(745,600,30),(789,625,14)):cv2.circle(B,(int((x-X0)*K),int((y-Y0)*K)),int(r*K),1,-1)
ink=cv2.dilate(B,el(7));crumb=cv2.dilate(B,el(13))
cols=[];bread=mask([q for c,Q in S['cols'] if c=='#f1dcae' for q in Q])
for c,Q in S['cols']:
    keep=[];ch=[]
    for q in Q:(ch if (mask([q])&ink).any() else keep).append(q)
    # a colour with holes is filled together, so holes that touch the bite are handled with the shape they are in
    if ch:m=mask(Q)&(1-ink);cols.append([c,back(m)])
    else:cols.append([c,Q])
    if c=='#f1dcae':cols.append(['#dcc08a',back(bread&crumb&(1-ink))])
P['handS2']=dict(sil=back(mask(S['sil'])&(1-B)),cols=cols);json.dump(D,open(f,'w'));print(len(P['handS2']['cols']))
