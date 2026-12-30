"""A whole new pose of somebody we already have: bring the drawing to that person's own size, neck in the same place, NOT turned. The head of the rig then goes on it turned by `turn` degrees (posed.js). python3 posewarp.py
P: name -> (drawing, flipped?, drawing the person was traced from, box to match in it, neck joint in it, size of the new page, page offset)"""
from align import *
import json
M2='ep2/people/';V='ep1/vienna/';D='ep1/depth/'
P={'ebE':(M2+'eley-bend.png',0,M2+'eley.png',(400,0,1000,600),(690,525),(1600,2100),(0,0)),'llL':(M2+'lizzie-lift.png',0,M2+'lizzie.png',(400,100,1000,640),(686,580),(1700,2100),(0,0)),'lpL':(M2+'lizzie-pump.png',0,M2+'lizzie.png',(400,100,1000,640),(686,580),(1700,2100),(0,0)),'bbB':(M2+'brewer-barrel.png',0,M2+'brewer.png',(400,0,900,540),(640,480),(1900,2100),(0,0)),
   'pulD':(M2+'snow-pulse.png',0,'ep1/crew/des-day.png',(200,0,900,560),(538,560),(1500,2100),(0,0)),
   'pulS':(M2+'snow-pulse.png',1,M2+'snow.png',(500,0,900,620),(680,560),(1700,2100),(0,0)),
   'lean':(M2+'cop-lean.png',0,M2+'cop.png',(400,0,1000,620),(690,590),(1500,2000),(0,0)),
   'clC':(M2+'cop-lizzie.png',0,M2+'cop.png',(400,0,1000,620),(690,590),(1700,2000),(0,0)),
   'clL':(M2+'cop-lizzie.png',1,M2+'lizzie.png',(400,100,1000,640),(686,580),(1700,2000),(0,0)),
   'cbC':(M2+'cop-lizzie-back.png',0,M2+'cop-back.png',None,(640,545),(1700,2000),(0,0)),
   'cbL':(M2+'cop-lizzie-back.png',1,M2+'lizzie-back.png',None,(626,560),(1700,2000),(0,0)),
   'slow':(M2+'snow-lower.png',0,M2+'snow.png',(500,0,900,620),(680,560),(1500,2100),(0,0)),
   'wlow':(M2+'white-lower.png',0,M2+'white.png',(400,0,900,560),(668,520),(1500,2100),(0,0)),
   'offA':(M2+'officials-stand.png',0,M2+'officials.png',(0,0,860,1296),None,(1500,2100),(0,0)),
   'offB':(M2+'officials-stand.png',0,M2+'officials.png',(860,0,1728,1296),None,(2400,2100),(0,0))}
def run(names=None):
    try:O=json.load(open(M+'al/poses.json'))
    except Exception:O={}
    for n in names or P:
        a,f,b,box,neck,size,off=P[n];_,T,c,r=align(a,b,box=box,flip=bool(f));s=np.hypot(T[0,0],T[1,0]);th=np.degrees(np.arctan2(T[1,0],T[0,0]))
        if neck is None:X=T.copy();th0=th
        else:q=np.linalg.solve(T[:,:2],np.array(neck)-T[:,2]);X=np.array([[s,0,neck[0]-s*q[0]],[0,s,neck[1]-s*q[1]]])
        g=rd(a);g=g[:,::-1].copy() if f else g;W=cv2.warpAffine(g,X,size,flags=cv2.INTER_CUBIC,borderValue=(255,255,255));cv2.imwrite(M+f'al/{n}.png',W);O[n]=dict(turn=-th if neck else 0,s=s,X=X.tolist(),flip=f,w=g.shape[1],n=c,err=r);print(n,'size %.3f turn %.1f n %d err %.1f'%(s,O[n]['turn'],c,r))
    json.dump(O,open(M+'al/poses.json','w'))
if __name__=='__main__':run(sys.argv[1:] or None)
