# Whitehead counting with one finger: his raised sleeve (armFk) and the pointing hand of the hand sheets, in his own skin
from armhands import *
D=json.load(open('art/white.json'));P=D['parts'];SKN=['#fbc6a6','#e08f73','#a8603f','#fde0c8'];CL=['#37373d','#28282d','#505058']
B=(700,380,1400,1000);g,o=raster(P['armFk'],box=B,clip=[(780,560),(960,690),(1008,600),(1030,650),(1085,672),(1130,690),(1120,860),(780,860)])
h,_=lay('gripsheet.png',(157,578),(243,545),.9,(1006,690),(1062,612),.62,w0=1,only=[(140,452),(450,452),(450,640),(140,640)],box=B)
C=np.array([hx(INK),(255,255,255)]+[hx(q) for q in SRC],np.uint8);LC=cv2.cvtColor(C[None],cv2.COLOR_BGR2LAB)[0].astype(np.float32);q=np.argmin(((cv2.cvtColor(h,cv2.COLOR_BGR2LAB).astype(np.float32)[:,:,None]-LC[None,None])**2).sum(3),2);h2=np.array([hx(INK),(255,255,255)]+[hx(c) for c in SKN],np.uint8)[q]
b=h2.copy();z=g.min(2)<250;b[z]=g[z]          # the cuff sits over the wrist
P['armFq']=tr(b,o,pal=CL+['#f7f4e7']+SKN,names={},w=3,ink=34,holes=1e9);json.dump(D,open('art/white.json','w'));print(len(P['armFq']['cols']))
