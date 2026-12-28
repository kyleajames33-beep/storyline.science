# Mate's hand round a glass (Episode 2 scene 14), from mate-glass.png: the arm, and the thumb and fingers that go in front of the glass
from lon import *
D=json.load(open('art/mate.json'));SK,SKS,HI,LN='#dd7b3f','#bd6130','#f0954f','#8a4a2a'
fix=lambda p:dict(sil=[[[round((x-1.8)/.99,1),round((y-9.6)/.99,1)] for x,y in q] for q in p['sil']],cols=[[c,[[[round((x-1.8)/.99,1),round((y-9.6)/.99,1)] for x,y in q] for q in Q]] for c,Q in p['cols']])
Z=lambda P:[(560+x/2,640+y/2) for x,y in P]
N=lambda:LP('mate-glass',th=70,up=False)
p=N().take(Z([(20,230),(60,250),(310,620),(560,480),(530,380),(560,250),(630,250),(640,370),(740,340),(760,250),(860,290),(850,500),(640,570),(320,740),(260,740),(40,430)]));p.cut(Z([(-40,200),(36,240),(40,420),(-40,430)]))
p.paint(Z([(10,250),(46,262),(80,330),(60,420),(30,410)]),HI);P=dict(D['parts']);P['armGl']=fix(p.out([SK,SKS,HI,LN],th=66,noink=Z([(-60,100),(34,160),(38,440),(80,560),(140,800),(-60,800)])))
F=[(764,258),(758,300),(774,336),(792,344),(800,356),(786,372),(742,374),(730,392),(740,418),(776,434),(740,438),(722,456),(728,482),(756,498),(744,512),(790,524),(850,480),(850,280),(780,250)]
p=N().take(Z(F));P['fingGl']=fix(p.out([SK,SKS,HI,LN],th=66))
p=N().take(Z([(548,246),(630,246),(632,352),(618,384),(560,470),(536,420)]));P['thumbGl']=fix(p.out([SK,SKS,HI,LN],th=66))
save('mateglass',P,D['eyes'])
g=cv2.imread('/home/claude/w/masters/ep2/props/sheet1.png')[640:1080,1280:1920];g=cv2.resize(g,None,fx=2,fy=2,interpolation=cv2.INTER_CUBIC);cv2.imwrite('/tmp/main/dG/frog.png',g)
p=LP(g,th=70,up=False).take([(10,10),(1270,10),(1270,870),(10,870)]);p.fill();save('frog',dict(frog=p.out(['#8cc63f','#5f9a2c','#c6e08a','#dff0b0','#f6efe0','#2c1f18'],th=60)))
