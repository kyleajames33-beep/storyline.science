# Jakob's coat on its hanger, his glasses in the pocket; and the same coat, green, with nothing in it
from dark import *
G=rd('depth/coat.png');B=lambda Q:[(x/1.1+800,y/1.1+120) for x,y in Q];N=lambda g=G:Pic(g,50,236)
CO,COS,COL,IN,INS='#6b5442','#4f3d30','#7d6551','#43342b','#33271f';P={}
BP=[(758,776),(764,706),(780,700),(788,600),(796,530),(802,470),(812,400),(818,340),(826,300)]+B([(100,190),(150,150),(240,145),(300,180),(370,240),(420,480),(440,650),(440,725),(376,770),(384,880),(245,920),(160,915),(25,880),(30,745)])+[(806,794),(774,786)]
g=G.copy();h=pm(g.shape,[(700,430),(806,430),(842,470),(842,520),(800,560),(780,600),(700,700)])&(G[...,2].astype(int)-G[...,0]>70);h=cv2.dilate(h.astype(np.uint8),np.ones((13,13),np.uint8))>0;g[h]=hx(CO)
HP=[(808,440),(838,440),(842,610),(790,616),(796,560),(803,500)];HI=[(813,435),(807,480),(801,530),(794,595),(788,640)]
p=N(g);p.solid(BP,170);p.paint(HP,CO).ink(HI,7);p.paint(B([(284,338),(344,338),(344,404),(284,404)]),CO).ink(B([(268,406),(336,410)]),4);J=rim(p,70).trace([CO,COS,COL,IN,INS,'#cfd6d6','#8d9698'],th=40);P['coat']=J
p=N();p.solid(B([(160,50),(240,50),(240,170),(300,200),(110,200),(180,165),(160,110)]),220);p.cut(BP);P['hang']=p.trace(['#8b8a86','#5c5b58','#b7b6b0'],th=50)
# without the glasses
g2=g.copy();m=pm(g.shape,B([(284,338),(344,338),(344,412),(284,412)]));g2[m]=hx('#735b48');p=N(g2);p.solid(BP,170);p.paint(HP,CO).ink(HI,7).paint(B([(284,338),(344,338),(344,404),(284,404)]),CO).ink(B([(268,406),(336,410)]),4);q=rim(p,70).trace([CO,COS,COL,IN,INS],th=40);GM={CO:'#46573f',COS:'#2f3b2c',COL:'#586a4c',IN:'#5a5449',INS:'#443f37'};P['coat2']=recol(q,GM)
save('coats',P)
