# The crowd in front of the print shop, seven people from behind (Episode 4, scene 11): crowd.png, brought up 1.7 times with thinner lines. points as in the drawing. python3 build_crowd1802.py
import copy
from r2lib import *
page=cv2.imread(D_+'crowd.png');K=1.7;P={}
SKN='#fabd93'
# x range | outline of the head (everything that turns with it) | what is painted in under it: (outline, colour) | fields that stay with the body | dark parts without a field
W_=[((18,244),[(40,70),(215,70),(215,250),(188,294),(165,290),(100,286),(60,260)],[([(100,296),(166,296),(160,272),(106,272)],'#f9e5c5')],[(112,294),(145,292)],[[(58,137),(100,143),(150,125),(158,116),(163,150),(170,196),(160,214),(140,228),(112,233),(86,226),(74,204)]]),
 ((222,445),[(240,165),(415,165),(415,300),(385,345),(350,372),(310,372),(275,345),(240,300)],[([(302,374),(358,374),(352,345),(308,345)],SKN)],[(330,382)],[]),
 ((416,702),[(450,160),(660,160),(660,290),(628,345),(600,322),(510,322),(485,345),(450,290)],[([(500,336),(618,336),(604,300),(512,300)],'#f4dfc0')],[(560,328)],[[(500,255),(540,278),(580,276),(610,245),(606,268),(580,288),(545,290),(515,280)]]),
 ((700,852),[(700,335),(840,335),(840,430),(800,470),(745,470),(708,430)],[([(754,474),(790,474),(790,446),(754,446)],SKN)],[(757,470),(786,470)],[]),
 ((852,1066),[(865,185),(1035,185),(1035,300),(990,350),(960,364),(930,364),(905,350),(865,300)],[([(915,372),(985,372),(978,345),(925,345)],'#fbe9ca')],[(950,372)],[]),
 ((1052,1306),[(1095,195),(1245,195),(1245,310),(1205,330),(1130,330),(1095,310)],[([(1130,330),(1200,330),(1195,300),(1135,300)],'#f9e7cc')],[],[]),
 ((1296,1530),[(1318,175),(1490,175),(1490,300),(1462,350),(1445,362),(1446,408),(1382,408),(1378,362),(1350,350),(1318,300)],[([(1366,380),(1458,380),(1450,345),(1372,345)],SKN),([(1380,386),(1444,386),(1444,408),(1380,408)],'#e9ad46')],[(1412,378),(1443,374),(1372,377)],[])]
GP=[[(74,470),(188,470)],[(294,465),(366,460)],[(478,474),(634,472)],[],[(907,480),(906,490),(993,482),(994,490),(992,474)],[(1108,480),(1108,488),(1109,495),(1107,501),(1219,480),(1219,488),(1220,495),(1226,503),(1229,510)],[(1366,470),(1450,470)]]
for i,((x0,x1),hd,pn,keep,dark) in enumerate(W_):
    g=page.copy();n_,l_=cv2.connectedComponents((page.min(2)<225).astype(np.uint8));me=l_[600:900,(x0+x1)//2-40:(x0+x1)//2+40];me=np.bincount(me[me>0]).argmax();g[~(cv2.dilate((l_==me).astype(np.uint8),el(3))>0)&~(cv2.morphologyEx((l_==me).astype(np.uint8),cv2.MORPH_CLOSE,el(1))>0)&np.isin(l_,[j for j in np.unique(l_) if j not in(0,me)])]=255;X0=max(x0-20,0);g=g[40:970,X0:x1+20];off=lambda Q:[(x-X0,y-40) for x,y in Q]
    r=Up(g,k=K,thin=.33,tth=45,th=40,gaps=[(x-X0,y-40) for x,y in GP[i]]);kp=[r.at(x-X0,y-40) for x,y in keep];H=[j for j in r.within(off(hd),.6) if j not in kp]
    mv=lambda p:dict(sil=[[[round(x+X0*K,1),round(y+40*K,1)] for x,y in q] for q in p['sil']],cols=[[c,[[[round(x+X0*K,1),round(y+40*K,1)] for x,y in q] for q in Q]] for c,Q in p['cols']])
    a=copy.deepcopy(r);pal=autopal(a,H)+([('#1d1c1d','#211e1d')] if i==0 else [('#150e09','#1f1712'),('#2e1c12','#2c1b12')] if i==2 else []);P['h%d'%(i+1)]=mv(a.piece(pal,H,add=[off(q) for q in dark],small=60,spur=3,ridge=40))
    BD=[j for j in r.within([(0,0),(400,0),(400,960),(0,960)],.9) if j not in H and not (np.median(r.raw[r.l0==j],0)>230).all()];a=copy.deepcopy(r);pal=autopal(a,BD)+([('#6b3040','#672e3e')] if i==1 else [])
    for q,cc in pn:a.paint(off(q),cc);pal.append((cc,'#%02x%02x%02x'%tuple(round(int(cc[k:k+2],16)*.965) for k in(1,3,5))))
    P['b%d'%(i+1)]=mv(a.piece(pal,BD,small=60,spur=3,ridge=40));print(i+1,len(H),len(BD),len(pal))
if __name__=='__main__':save('crowd1802',P,{})
