# the two students in the queue: vienna/student2.png and student3.png. Each is one drawing that sways, turns its head and blinks
from trace import *
def go(n,pal,boxes,mouth,fix=lambda g:g,cut=()):
    g=fix(rd(f'vienna/student{n}.png'));H,W=g.shape[:2];p=Pic(g,40);p.solid([(2,2),(W-3,2),(W-3,H-3),(2,H-3)],236,True);o=cv2.floodFill(cv2.copyMakeBorder((g.min(2)>=232).astype(np.uint8),1,1,1,1,cv2.BORDER_CONSTANT,value=1),None,(0,0),2)[1][1:-1,1:-1]==2;p.U&=~((cv2.dilate(o.astype(np.uint8),np.ones((9,9),np.uint8))>0)&(g.max(2)>=70))
    for q in cut:p.cut(q)
    ey={k:white(g,b) for k,b in boxes.items()}
    for k,q in ey.items():
        c=np.mean(q,0);p.paint([(c[0]+(x-c[0])*1.16,c[1]+(y-c[1])*1.16) for x,y in q],'#fbc9a4')
    p.ink(mouth,6)
    P={'all':p.trace(pal,th=46)};save(f'student{n}',P,ey)
go(2,['#2f3d52','#212b3b','#fbc9a4','#e39a78','#f4b093','#3f3630','#6b5d50','#64605a','#4b4844','#c0923c','#94702c','#7f2430','#5c1922','#f3ead6','#cfc4ae','#5b4632','#33312f'],dict(N=(546,506,632,568),F=(650,504,702,564)),[(556,611),(590,632),(630,639),(674,634)])
go(3,['#4b2c21','#351f18','#fbc9a4','#e39a78','#c8713a','#8f4a24','#e9a05e','#64605a','#4b4844','#4c8480','#356260','#8a2f35','#46643f','#f3ead6','#cfc4ae','#33312f','#d9e2e4'],dict(N=(562,592,648,656),F=(668,592,716,654)),[(587,707),(622,724),(672,727)])
