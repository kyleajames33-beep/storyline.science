# the street lamp cut clean from the night street (nothing of the wall round it): replaces the layer 'lamp' in art/ostreet.json
from bg import *
g=cv2.imread('/home/claude/w/masters/ep2/depth/street3d.png');x0,y0,x1,y1=1140,350,1226,760;c=g[y0:y1,x0:x1];k=4;G=cv2.resize(c,None,fx=k,fy=k,interpolation=cv2.INTER_CUBIC);v=cv2.cvtColor(G,cv2.COLOR_BGR2GRAY)
P=lambda Q:pm(G.shape,(np.array(Q,float)-[x0,y0])*k)
zone=P([(1150,395),(1166,382),(1172,358),(1186,358),(1192,382),(1213,394),(1204,440),(1197,462),(1214,470),(1214,486),(1192,490),(1193,640),(1202,664),(1200,722),(1207,747),(1162,747),(1165,722),(1164,664),(1174,640),(1173,490),(1150,484),(1152,470),(1168,462),(1160,440)])
glass=P([(1160,399),(1206,399),(1196,447),(1169,447)]);m=((v<62)&zone)|glass
m=cv2.morphologyEx(m.astype(np.uint8),cv2.MORPH_CLOSE,np.ones((9,9),np.uint8));post=P([(1177,488),(1189,488),(1190,642),(1196,664),(1194,722),(1200,742),(1168,742),(1171,722),(1169,664),(1177,642)]);m=(m>0)|post
n,l,s,_=cv2.connectedComponentsWithStats(m.astype(np.uint8));m=l==(1+np.argmax(s[1:,4]));m=cv2.GaussianBlur(m.astype(np.float32),(0,0),2.2)>.5
im=np.zeros(m.shape,bool);h=cv2.inpaint(G,(~m).astype(np.uint8)*255,3,cv2.INPAINT_TELEA) if 0 else G.copy();q=cv2.erode(m.astype(np.uint8),np.ones((9,9),np.uint8))>0
L=shapes(h,m,9,40);ring=(m&~q)&(v<110);L.append(['#12100f',bpoly((ring).astype(np.uint8),1,.6,8)])
f=lambda Q:[[[round(x/k+x0,2),round(y/k+y0,2)] for x,y in p] for p in Q]
A=json.load(open('art/ostreet.json'));A['layers']['lamp']=[[c,f(Q)] for c,Q in L];json.dump(A,open('art/ostreet.json','w'));print(sum(len(p) for _,Q in L for p in Q))
