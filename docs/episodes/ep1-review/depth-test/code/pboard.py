"""the same board, hung where a man can reach it: 50 cm lower on the wall. writes its own picture"""
from board import *
from board import _moon
BYL=835
if __name__=='__main__':
    b=make();W=cv2.imread(CUT+'bg-office-noclock.png')[360:1650,1020:3010];W=cv2.resize(W,None,fx=2.25,fy=2.25,interpolation=cv2.INTER_CUBIC);W[1840:,2478:]=W[1840:,:2000][:,::-1];x,y=(W.shape[1]-BW)//2,BYL;W[300:1846,3740:]=_moon(W[300:1846,3740:])
    # the paper list is painted on this bit of wall: plain plaster over it
    y0,y1,x0,x1=285,1900,690,3790;R=W[y0:y1,x0:x1];l=np.median(W[420:860,630:700].reshape(-1,3),0);q=np.median(W[560:860,3800:3850].reshape(-1,3),0);u=np.linspace(0,1,x1-x0)[None,:,None];fill=(l*(1-u)+q*u)*np.ones((y1-y0,1,1));m=np.zeros((y1-y0,x1-x0),np.uint8);cv2.rectangle(m,(30,30),(x1-x0-30,y1-y0),255,-1);m=cv2.GaussianBlur(m,(0,0),22)[...,None]/255.;R[:]=(R*(1-m)+fill*m).astype(np.uint8)
    g=np.zeros(W.shape[:2],np.uint8)
    for P in([(1250,318),(1290,420),(1262,500),(1310,610)],[(2900,318),(2870,400),(2905,470)],[(2870,400),(2800,450)]):cv2.polylines(g,[np.int32(P)],False,255,6,cv2.LINE_AA)
    W=(W*(1-.72*g[...,None]/255.)).astype(np.uint8)
    sh=np.zeros(W.shape[:2],np.uint8);cv2.rectangle(sh,(x+20,y+30),(x+BW+40,y+BH+52),255,-1);W=(W*(1-.34*cv2.GaussianBlur(sh,(0,0),1.5)[...,None]/255.)).astype(np.uint8);W[y:y+BH,x:x+BW]=b
    title(W,x+BW//2,596);cv2.imwrite(CUT+'wallboard-low.png',W);print(W.shape,x,y,PX,PY,CW);cv2.imwrite('/tmp/C-w.jpg',cv2.resize(W,None,fx=.3,fy=.3,interpolation=cv2.INTER_AREA))
