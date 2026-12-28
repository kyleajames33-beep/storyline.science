from trace import *
g=rd('depth/priestwalk.png');A=lambda P:[(2*(x*1.0621-816),2*y*1.0621) for x,y in P];P={}
SK,SKS='#f3c39e','#cf8d6b';BK,BKS,BKL='#33333a','#25252b','#474750';C=[BK,BKS,BKL];g=cv2.resize(g,None,fx=2,fy=2,interpolation=cv2.INTER_CUBIC);m_=g.max(2).astype(np.float32);g=(g*(.5+.5*np.clip((m_-34)/20,0,1))[...,None]).astype(np.uint8)
g[pm(g.shape,A([(1285,295),(1330,295),(1326,346),(1312,354),(1290,350)]))]=255;g[pm(g.shape,A([(1290,412),(1322,404),(1345,398),(1400,460),(1395,505),(1290,505)]))]=255
N=lambda:Pic(g,34,236)
HD=A([(965,190),(975,150),(1040,110),(1045,50),(1180,50),(1185,80),(1275,75),(1275,120),(1205,150),(1205,280),(1170,290),(1140,284),(1100,262),(1082,248),(1064,236),(1050,200)])
p=N().solid(HD,222,True);p.paint(A([(1108,176),(1130,166),(1150,170),(1152,186),(1132,192)]),SK).paint(A([(1168,172),(1190,164),(1196,178),(1184,188)]),SK) if 0 else None;P['head']=p.trace([SK,SKS,BK,BKS,'#8d8a88','#6b6866','#fdfaf4'],th=40)
FI=A([(1170,470),(1165,380),(1178,330),(1215,400),(1275,400),(1278,362),(1330,335),(1350,400),(1336,414),(1300,425),(1300,450),(1205,490)])
p=N().solid(FI,222);P['fist']=p.trace([SK,SKS]+C,th=40)
BO=A([(1064,236),(1085,250),(1140,284),(1178,300),(1180,340),(1166,380),(1168,480),(1160,520),(1290,845),(1140,900),(1110,888),(1040,900),(890,815),(960,650),(940,655),(880,610),(890,560),(960,330)])
p=N().solid(BO,222);p.paint(A([(1150,360),(1172,360),(1172,480),(1156,480)]),BK).ink(A([(1172,330),(1168,420),(1160,500)]),10);P['robe']=p.trace(C+[SK,SKS,'#f3efe6'],th=38)
p=N().solid(A([(885,830),(960,868),(952,900),(985,945),(985,980),(900,980),(860,900)]),222);P['bootB']=p.trace(C,th=30)
p=N().solid(A([(1186,876),(1250,850),(1275,880),(1360,880),(1362,905),(1240,980),(1215,960)]),222);P['bootF']=p.trace(C,th=30)
save('priest',P)
s=open('build_jayden.py').read()
if 'white sliver' not in s:
    i=s.index("save('jayden'");s=s[:i]+"""# the white sliver between arm and body belongs to nobody
import cv2 as _c
P['shirt']['cols']=[[c,[q for q in Q if not(int(c[1:3],16)>200 and np.mean(q,0)[1]>800 and np.mean(q,0)[0]<420)]] for c,Q in P['shirt']['cols']]
_sl=np.array([[352,918],[386,918],[389,1060],[390,1150],[340,1160],[340,960]],float)
def _in(q):return _c.pointPolygonTest(_sl.astype(np.float32),(float(q[0]),float(q[1])),False)>=0
P['shirt']['sil']=[[(p if not _in(p) else [round(392+.02*(p[1]-900),1),p[1]]) for p in q] for q in P['shirt']['sil']]
"""+s[i:];open('build_jayden.py','w').write(s)
