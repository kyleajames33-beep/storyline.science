# washing with plain water: Semmelweis's hands from depth/washing.png, redrawn over the picture as clean shapes (no suds), in the same coordinates as art/washp.json. hN: near forearm and hand, hF: far hand
from trace import *
B=lambda P:[((560+x/2)*1.5,(540+y/2)*1.5) for x,y in P]       # measured on a 2x blow-up that starts at 560,540
SK,SKS,LN='#fbc39c','#dd9270','#a8603f';W0=np.full((1620,2880,3),255,np.uint8)
def sh(p,Q,c=SKS):
    m=pm(p.U.shape,spline(B(Q)))&p.U;p.g[m]=hx(c);return p
def tick(p,Q,w=5,c=LN):return p.ink(B(Q),w,True,c)
P={}
N_=[(446,186),(540,204),(620,223),(700,239),(760,243),(815,231),(870,214),(920,206),(950,207),(958,221),(944,237),(918,240),(962,246),(1002,266),(1030,294),(1038,318),(1030,334),(1014,331),(1030,346),(1035,360),(1024,374),(1006,366),(1008,380),(998,392),(980,386),(962,374),(958,392),(948,404),(928,400),(902,384),(872,366),(838,362),(800,357),(762,346),(735,333),(700,331),(600,334),(520,331),(432,318),(428,280),(434,230)]
p=Pic(W0,30);p.paint(spline(B(N_)),SK)
sh(p,[(432,330),(470,296),(520,304),(620,312),(700,312),(745,322),(790,338),(840,346),(880,350),(925,382),(950,398),(930,410),(860,380),(780,370),(700,344),(560,346)]);sh(p,[(430,200),(462,192),(456,240),(452,300),(430,320)])
sh(p,[(915,268),(950,284),(988,308),(1012,332),(1000,334),(960,306),(920,284)]);sh(p,[(905,300),(945,320),(985,348),(1004,366),(990,366),(950,340),(910,316)]);sh(p,[(892,336),(930,354),(962,374),(950,376),(915,360),(888,346)])
p.ink(B(N_[:12]),7).ink(B(N_[11:18]),7).ink(B(N_[17:22]),7).ink(B(N_[21:26]),7).ink(B(N_[25:39]),7)
p.ink(B([(908,262),(945,276),(985,302),(1014,331)]),5).ink(B([(902,294),(940,312),(978,340),(1006,366)]),5).ink(B([(888,328),(925,348),(962,374)]),5)
tick(p,[(1020,310),(1030,318),(1028,328)]);tick(p,[(1016,352),(1026,358),(1022,368)]);tick(p,[(990,374),(1000,380),(994,388)]);tick(p,[(872,250),(884,258),(882,268)]);tick(p,[(868,288),(878,294),(876,302)])
for i,x in enumerate(range(492,680,22)):tick(p,[(x+10,206+(x-480)*.18),(x+2,222+(x-480)*.17),(x-6,236+(x-480)*.15)],4)
P['hN']=p.trace([SK,SKS,LN],th=60,grow=2)
F_=[(764,150),(806,100),(866,86),(914,143),(946,184),(985,189),(1022,193),(1062,214),(1098,234),(1104,247),(1092,262),(1070,259),(1056,256),(1070,296),(1082,336),(1086,374),(1078,393),(1064,393),(1054,378),(1051,398),(1046,417),(1034,425),(1022,414),(1016,420),(1006,424),(995,416),(990,405),(980,413),(968,406),(958,388),(930,340),(880,280),(780,226)]
p=Pic(W0,30);p.paint(spline(B(F_)),SK)
sh(p,[(770,214),(770,140),(812,120),(816,176),(850,220),(850,250)]);sh(p,[(990,236),(1030,246),(1056,262),(1068,300),(1064,330),(1050,300),(1024,268),(985,250)]);sh(p,[(1040,330),(1056,350),(1058,384),(1048,384),(1036,356)]);sh(p,[(1008,350),(1022,376),(1024,412),(1012,404),(1000,372)]);sh(p,[(980,352),(994,380),(994,412),(982,398),(970,372)])
p.ink(B([(770,204),(806,232),(850,262),(890,296),(934,344)]),7).ink(B(F_[2:12]),7).ink(B(F_[11:18]),7).ink(B(F_[17:23]),7).ink(B(F_[22:27]),7).ink(B(F_[26:31]),7)
p.ink(B([(1036,318),(1050,348),(1054,380)]),5).ink(B([(1004,338),(1018,368),(1022,414)]),5).ink(B([(972,340),(986,372),(990,405)]),5).ink(B([(1000,226),(1030,238),(1056,256)]),5)
tick(p,[(1082,240),(1094,246),(1090,254)]);tick(p,[(1066,378),(1078,378),(1078,388)]);tick(p,[(1030,404),(1040,406),(1038,416)])
P['hF']=p.trace([SK,SKS,LN],th=60,grow=2);save('wash5',P)

# the same hands on the walking, talking Semmelweis (art/semm_wash.json) and on the student: his rolled sleeves (from semm.json armNw, armFw) without the old hands, and the new hands put into the cuffs
S_=json.load(open('art/semm.json'));K0=.74
def sleeve(v):
    g_=np.full((1300,1500,3),255,np.uint8);PU=np.zeros((1300,1500),np.uint8)
    for c,Q in v['cols']:
        q=[np.round(np.array(x)*16).astype(np.int32) for x in Q];cv2.fillPoly(g_,q,hx(c),cv2.LINE_AA,4);m=np.zeros_like(PU);cv2.fillPoly(m,q,1,8,4);PU=np.where(m>0,1 if c in('#70354d','#522337','#8a4f68','#6e3a50') else 0,PU)
    k=cv2.morphologyEx(PU.astype(np.uint8),cv2.MORPH_OPEN,np.ones((5,5),np.uint8));n,l,st,_=cv2.connectedComponentsWithStats(k);k=np.isin(l,[i for i in range(1,n) if st[i][4]>120]).astype(np.uint8);k=cv2.morphologyEx(k,cv2.MORPH_CLOSE,cv2.getStructuringElement(2,(13,13)))
    R=cv2.dilate(k,cv2.getStructuringElement(2,(17,17)));o=np.full_like(g_,255);o[R>0]=hx(INK);o[k>0]=g_[k>0];p=Pic(o,30);p.U=k>0;p.X=(R>0)&~(k>0);return p.trace(['#70354d','#522337','#8a4f68','#6e3a50'],th=50,grow=2)
def put(v,p0,to,ang):      # p0 on the 2x blow-up -> to in the figure's own coordinates
    a=np.deg2rad(ang);c_,s_=np.cos(a)*K0,np.sin(a)*K0;x0,y0=B([p0])[0];f=lambda Q:[[[round(float(to[0]+((x-x0)*c_-(y-y0)*s_)/.75),1),round(float(to[1]+((x-x0)*s_+(y-y0)*c_)/.75),1)] for x,y in q] for q in Q];return dict(sil=f(v['sil']),cols=[[c,f(q)] for c,q in v['cols']])
at=lambda q,p0,to,ang:(to[0]+K0*((q[0]-p0[0])*np.cos(np.deg2rad(ang))-(q[1]-p0[1])*np.sin(np.deg2rad(ang))),to[1]+K0*((q[0]-p0[0])*np.sin(np.deg2rad(ang))+(q[1]-p0[1])*np.cos(np.deg2rad(ang))))
NP=((434,252),(424,898),5.5);FP=((815,168),(700,884),0)
W_=dict(slN=sleeve(S_['parts']['armNw']),slF=sleeve(S_['parts']['armFw']),hN=put(P['hN'],*NP),hF=put(P['hF'],*FP));print('wrists',at((745,290),*NP),at((960,240),*FP))
S_['parts'].update(W_);json.dump(S_,open('art/semm_wash.json','w'))
A_=json.load(open('art/student.json'));MAP={'#70354d':'#3b4e3f','#522337':'#27362c','#8a4f68':'#587058','#6e3a50':'#30453a','#fbc39c':'#f7c4a0','#dd9270':'#dc9a78','#a8603f':'#b06a4c'}
for k,v in W_.items():
    dx,dy=(55,40) if k[-1]=='N' else (-28,45);mv=lambda Q:[[[round(x+dx,1),round(y+dy,1)] for x,y in q] for q in Q];A_['parts'][k]=dict(sil=mv(v['sil']),cols=[[MAP.get(c,c),mv(q)] for c,q in v['cols']])
json.dump(A_,open('art/student.json','w'))
