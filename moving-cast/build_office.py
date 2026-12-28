from bg import *
g=cv2.imread('/home/claude/w/masters/ep1/depth/office-flat.png');H,W=g.shape[:2];ALL=np.ones((H,W),bool)
S_=lambda P:[(x*1.0567,y*1.0567) for x,y in P]
desk=pm((H,W),S_([(1110,632),(1200,636),(1236,672),(1262,660),(1272,612),(1360,604),(1390,580),(1440,560),(1452,520),(1498,518),(1512,600),(1502,640),(1548,665),(1590,662),(1580,690),(1600,650),(1716,652),(1716,735),(1758,738),(1758,762),(1738,768),(1732,1016),(1686,1016),(1682,822),(1510,818),(1508,896),(1482,896),(1480,820),(1436,820),(1430,1021),(1392,1021),(1386,832),(1342,832),(1338,972),(1318,972),(1314,915),(1220,912),(1214,994),(1186,994),(1184,890),(1146,870),(1142,958),(1122,958),(1130,790)]))
L=dict(room=shapes(g,ALL,24,40,.5,3,ink=84),desk=shapes(g,desk,22,20,.45,3,ink=78))
bgsave('office',L)
# the wall opposite: the same plaster, no door and no desk
b=g.copy();cut=1010;b[:,cut:]=0;m=cv2.flip(g[:,:cut],1);w=min(W-cut,cut);b[:,cut:cut+w]=m[:,:w];p=b.copy();y0,y1=236,690;p[y0:y1,640:1380]=cv2.resize(b[y0:y1,540:680],(740,y1-y0))
p=cv2.inpaint(p,((pm((H,W),[(636,232),(1384,232),(1384,694),(636,694)])&~pm((H,W),[(646,244),(1374,244),(1374,684),(646,684)]))*255).astype(np.uint8),5,cv2.INPAINT_TELEA)
bgsave('boardwall',dict(room=shapes(p,ALL,18,50,.5,3,ink=84)));cv2.imwrite('/tmp/main/dM/b.png',p)
