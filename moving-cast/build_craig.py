from trace import *
g=rd('crew/craig-asleep-oneeye.png');p=Pic(g,60,226);a=np.bincount(p.l.ravel(),minlength=p.n);p.ids([(0,0),(9,0),(9,9)]);bg=p.l[5,5]
p.keep([i for i in range(1,p.n) if i!=bg and a[i]>40 and p.fat[i]>=2.5]);p.paint(spline([(1236,592),(1262,574),(1310,572),(1372,578),(1376,600),(1350,630),(1300,634),(1258,622)]),'#ea7c2d')
P=dict(all=p.trace(['#ea7c2d','#c75c22','#f79a3f','#e8c9a4','#c9a07c','#6e3a2e','#8d5040','#d8cdbd','#a99a8b','#e0a63c','#9a5a2a','#fdfaf2'],th=74))
E=dict(N=[[round(x,1),round(y,1)] for x,y in spline([(1240,590),(1268,583),(1310,580),(1362,581),(1356,604),(1330,622),(1300,627),(1266,616)])])
save('craig',P,E)
