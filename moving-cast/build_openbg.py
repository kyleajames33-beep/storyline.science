# Episode 2 opening: the night street, the roofs and his hall as flat shapes in layers (street3d.png, roof.png, hall.png)
import sys
from bg import *
E2='/home/claude/w/masters/ep2/depth/'
P=lambda sh,*Q:np.any([pm(sh,np.array(q,float)) for q in Q],0)
def lines(g,mask,dark,gap,mn=14,eps=.4,col=None):      # drawn lines: thinner and darker than what is round them
    v=cv2.cvtColor(g,cv2.COLOR_BGR2GRAY).astype(np.int16);bl=cv2.GaussianBlur(v.astype(np.float32),(0,0),6);im=((v<bl-gap)&(v<dark)&mask).astype(np.uint8);im=cv2.morphologyEx(im,cv2.MORPH_CLOSE,np.ones((2,2),np.uint8));n,l,s,_=cv2.connectedComponentsWithStats(im);return (np.isin(l,np.where(s[:,4]>mn)[0])&(l>0)).astype(np.uint8)
def lay(g,mask,k,dark,gap,ink='#12100f',mn=26,ln=16):
    im=lines(g,mask,dark,gap,ln);h=cv2.inpaint(g,cv2.dilate(im,np.ones((3,3),np.uint8))*255,3,cv2.INPAINT_TELEA) if im.any() else g;o=shapes(h,mask,k,mn);o.append([ink,bpoly(im,3,.4,5)]);return o
if 'street' in sys.argv:
    g=cv2.imread(E2+'street3d.png');sh=g.shape;full=np.ones(sh[:2],bool)
    post=P(sh,[(1150,395),(1166,382),(1172,362),(1186,362),(1192,382),(1212,396),(1202,440),(1196,462),(1214,470),(1214,486),(1192,488),(1194,640),(1202,664),(1200,722),(1208,746),(1162,746),(1166,722),(1164,664),(1174,640),(1172,488),(1150,484),(1152,470),(1168,462),(1160,440)])
    b=cv2.inpaint(g,cv2.dilate(post.astype(np.uint8),np.ones((9,9),np.uint8))*255,5,cv2.INPAINT_TELEA)
    bgsave('ostreet',dict(room=lay(b,full,22,75,7,ln=22),lamp=lay(g,post,9,60,8)))
if 'roof' in sys.argv:
    g=cv2.imread(E2+'roof.png');sh=g.shape
    right=P(sh,[(1920,0),(1920,1080),(1296,1080),(1300,1050),(1312,1000),(1660,900),(1690,730),(1460,690),(1455,560),(1450,505),(1670,400),(1682,290),(1530,265),(1552,120),(1662,60),(1664,0)])
    post=P(sh,[(964,492),(980,480),(985,470),(996,470),(1000,480),(1012,492),(1006,540),(1014,555),(1012,566),(998,566),(1004,740),(1000,752),(976,752),(976,740),(982,566),(966,562),(968,552),(976,540)])
    pump=P(sh,[(1048,640),(1056,634),(1068,650),(1074,680),(1090,700),(1084,706),(1072,690),(1072,738),(1050,742),(1046,700),(1038,690),(1046,680),(1042,650)])
    m2=cv2.dilate((post|pump).astype(np.uint8),np.ones((9,9),np.uint8));b=cv2.inpaint(g,m2*255,5,cv2.INPAINT_TELEA)
    bgsave('oroof',dict(back=lay(b,np.ones(sh[:2],bool),22,70,7,ln=22),lamp=lay(g,post,8,60,8),pump=lay(g,pump,6,60,8),near=lay(g,right,16,70,7,ln=22)))
if 'hall' in sys.argv:
    g=cv2.imread(E2+'hall.png');sh=g.shape;full=np.ones(sh[:2],bool);D=lambda m,n:cv2.dilate(m.astype(np.uint8),np.ones((n,n),np.uint8))
    out=P(sh,[(850,290),(1108,290),(1108,795),(850,795)])
    coat=P(sh,[(398,246),(418,250),(444,262),(472,330),(490,420),(494,540),(484,610),(490,690),(440,727),(360,726),(338,702),(343,600),(340,480),(346,380),(366,290)])
    shawl=P(sh,[(512,283),(536,283),(550,330),(562,450),(584,560),(574,622),(550,708),(528,704),(498,640),(490,560),(494,500),(492,420),(502,330)])
    kid=P(sh,[(600,343),(642,348),(668,366),(674,430),(676,507),(620,512),(583,500),(567,458),(570,400),(583,360)])
    table=P(sh,[(1546,772),(1920,764),(1920,1080),(1590,1080),(1590,960),(1580,900),(1572,860),(1546,800)])
    b=cv2.inpaint(g,D(coat|shawl|kid,7)*255,5,cv2.INPAINT_TELEA);kw=dict(ink='#0b0b0e')
    bgsave('ohall',dict(out=lay(g,D(out,9)>0,14,60,6,**kw),room=lay(b,~out,22,60,6,ln=20,**kw),coat=lay(g,coat,7,46,5,**kw),shawl=lay(g,shawl,7,55,5,**kw),kid=lay(g,kid,7,55,5,**kw),table=lay(g,table,9,50,5,**kw)))
