"""Jayden's hand round the phone, as drawn (30 Dec, Kyle: "hand is in the phone"): the ball of the thumb and the palm lie in front of the phone's right side, four fingertips come round the left side from behind"""
from trace import *
S=json.load(open('art/jayback.json'));P=S['parts'];G=rd('depth/jayphone.png');SK=['#cd8454','#a9623f'];K=3
G=cv2.resize(G,None,fx=K,fy=K,interpolation=cv2.INTER_CUBIC);X=lambda Q:[((640+x/2)*K,(180+y/2)*K) for x,y in Q]
def cutout(Q,grow,noink=None):
    p=Pic(G,70);h=cv2.cvtColor(G,cv2.COLOR_BGR2HSV).astype(int);g=G.astype(int);sk=(g[...,2]-g[...,0]>45)&(g.max(2)>80)&pm(G.shape,Q);sk=cv2.morphologyEx(sk.astype(np.uint8),cv2.MORPH_OPEN,np.ones((5,5),np.uint8))>0
    p.U=sk;p.X[:]=False;q=p.trace(SK,grow=grow,th=70,noink=noink);r=lambda A:[[[round(x/K,2),round(y/K,2)] for x,y in a] for a in A];return dict(sil=r(q['sil']),cols=[[c,r(v)] for c,v in q['cols']])
P['heel']=cutout(X([(508,356),(514,332),(540,324),(566,344),(594,374),(604,398),(620,432),(640,404),(700,404),(690,480),(660,600),(566,610),(566,548),(552,524),(546,488),(550,444),(530,400)]),12,X([(640,390),(720,390),(720,700),(480,700),(480,560),(552,548),(570,566),(618,566)]))
P['fing']=cutout(X([(380,260),(446,262),(436,330),(430,380),(424,420),(416,480),(380,480)]),12)
json.dump(S,open('art/jayback.json','w'))
