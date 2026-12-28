"""The parish room (Episode 2 scene 7) at night, as flat shapes. The hanging lamp swings by itself, the window glass is kept apart (night goes on behind it), the table with its cloth stands in front of the men who sit at it"""
from bg import *
src=open('build_rooms_c.py').read();exec(src[src.index('def room('):src.index("g=R('kleinroom')")].replace('ALL','np.ones(g.shape[:2],bool)'))
def room2(col,ln,k,mn,dark=22,lo=13):
    t=src[src.index('def room('):src.index("g=R('kleinroom')")].replace('ALL','np.ones(g.shape[:2],bool)').replace('def room(','def _r(').replace('gr=g.max(2)','gr=LN_.max(2)').replace('<44',f'<{dark}').replace('th*.55',str(lo));ns=dict(globals());ns['LN_']=ln;exec(t,ns);return ns['_r'](col,k,mn)
g=cv2.imread('/home/claude/w/masters/ep2/sets/council.png')[:,:,:3];H,W=g.shape[:2];Z=(H,W);yy,xx=np.mgrid[0:H,0:W].astype(np.float32)
# daylight on the floor goes: it is Thursday night
fl=cv2.cvtColor(g,cv2.COLOR_BGR2LAB).astype(np.float32);m=pm(Z,[(150,880),(560,806),(880,806),(900,1000),(700,1080),(60,1080)]).astype(np.float32);m=cv2.GaussianBlur(m,(0,0),18);bl=cv2.GaussianBlur(fl[...,0],(0,0),28);fl[...,0]-=m*np.clip(bl-92,0,80)*.92;o=cv2.cvtColor(fl.clip(0,255).astype(np.uint8),cv2.COLOR_LAB2BGR)
# window glass
wm=pm(Z,[(146,168),(170,152),(216,148),(262,160),(300,190),(326,238),(332,300),(332,664),(146,684)])&(g.min(2)>118)&(yy<690);wm=cv2.morphologyEx(cv2.morphologyEx(wm.astype(np.uint8),cv2.MORPH_CLOSE,np.ones((7,7),np.uint8)),cv2.MORPH_OPEN,np.ones((5,5),np.uint8));n,l,s,_=cv2.connectedComponentsWithStats(wm);wm=(s[:,4]>250)[l]&(wm>0);glass=[['#27354c',bpoly(wm.astype(np.uint8),2,.8)]];o[cv2.dilate(wm.astype(np.uint8),np.ones((3,3),np.uint8))>0]=(70,50,36)
# night: a warm pool round each lamp, blue dusk away from them
f=o.astype(np.float32);pool=lambda x,y,r:np.exp(-((xx-x)**2+((yy-y)*1.15)**2)/(2*r*r));w=np.clip(.95*pool(1129,250,430)+.85*pool(1813,600,360)+.35*pool(1100,760,520),0,1);cool=np.array([.86,.70,.62],np.float32)*.80;warm=np.array([.82,1.0,1.10],np.float32)*1.06
f*=cool+(warm-cool)*w[...,None];o=f.clip(0,255).astype(np.uint8);v=o.max(2).astype(np.float32);k_=(255*(v/255)**.86+3)/np.maximum(v,1);o=np.clip(o*k_[...,None],0,255).astype(np.uint8)
ln=g.copy();ln[wm]=(90,90,90)
# the hanging lamp, and the wall behind it
lamp=pm(Z,[(1120,0),(1138,0),(1138,96),(1148,112),(1156,150),(1190,170),(1210,192),(1208,206),(1180,216),(1172,226),(1176,240),(1168,262),(1168,284),(1156,290),(1154,304),(1104,304),(1102,290),(1090,284),(1090,262),(1080,240),(1086,226),(1078,216),(1048,206),(1048,192),(1070,170),(1102,152),(1106,112),(1120,96)])
b=o.copy();bl=ln.copy();lm=cv2.dilate(lamp.astype(np.uint8),np.ones((9,9),np.uint8))>0
for n_,im in enumerate((b,bl)):
    src_=im.copy();Mm=lm&(yy<166);im[Mm]=src_[yy[Mm].astype(int),np.clip(xx[Mm].astype(int)+168,0,W-1)];Mm=lm&(yy>=160);im[:]=cv2.inpaint(im,Mm.astype(np.uint8)*255,9,cv2.INPAINT_TELEA)
x0,x1,y1=1036,1224,316;L_=room2(o[0:y1,x0:x1],g[0:y1,x0:x1],16,10,dark=26,lo=11);L_=[[c,[[[x+x0,y] for x,y in q] for q in Q]] for c,Q in L_]
rm=room2(b,bl,34,46);bgsave('council',{'room':rm,'glass':glass,'lamp':L_})
