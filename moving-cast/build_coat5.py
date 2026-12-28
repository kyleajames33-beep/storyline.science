# Jakob's coat on its hanger, with his glasses in the top pocket
from trace import *
g=rd('depth/coat.png')
# one flat brown and one flat shadow: the painted blotches go, the lines stay
k_=g.max(2)<74;b_=g.copy();b_[cv2.dilate(k_.astype(np.uint8),np.ones((5,5),np.uint8))>0]=(58,79,107);b_=cv2.medianBlur(b_,31);b_=cv2.medianBlur(b_,25);keep_=(g.min(2)>120)|k_;keep_[:300,900:1040]=True;g=np.where(keep_[...,None],g,b_)
P={}
p0=Pic(rd('depth/coat.png'),55);lab0=lambda x,y:int(p0.l[int(60+y*1.0385),int(740+x*1.0385)])
for x_,y_ in((232,676),(228,236),(225,300)):g[(p0.l==lab0(x_,y_))]=hx('#4a3529')
for x_,y_ in((145,775),(328,784),(405,662),(53,660)):
    m_=(p0.l==lab0(x_,y_)).astype(np.uint8);m_=cv2.morphologyEx(m_,cv2.MORPH_CLOSE,np.ones((15,15),np.uint8));s_=np.zeros_like(m_);s_[:,:-26]=m_[:,26:];s2_=np.zeros_like(m_);s2_[:-10]=m_[10:];b2_=(m_>0)&~((s_>0)&(s2_>0))&(g.max(2)>=74);b2_=cv2.morphologyEx(b2_.astype(np.uint8),cv2.MORPH_OPEN,cv2.getStructuringElement(2,(13,13)))>0;g[b2_]=hx('#523a2b')
Z=lambda Q:[(740+x*1.0385,60+y*1.0385) for x,y in Q]
BR,BS,BL,IN_=['#6b4f3a','#523a2b','#86674c','#4a3529']
cv2.fillPoly(g,[np.array([(730,430),(812,430),(803,500),(796,560),(792,606),(730,640)],np.int32)],(255,255,255));cv2.fillPoly(g,[np.array([(812,430),(850,430),(850,606),(792,606),(796,560),(803,500)],np.int32)],hx('#6b4f3a'))
def base():
    p=Pic(g,55,236);p.at(*Z([(145,775),(328,784),(228,236),(232,676),(405,662),(53,660),(234,199),(190,490),(188,571),(184,655)]))
    p.keep(p.ids(Z([(195,95),(262,95),(280,220),(270,300),(190,300),(190,210)]),.6,30));p.cut([(700,440),(830,440),(826,590),(700,600)])
    p.U=cv2.morphologyEx(p.U.astype(np.uint8),cv2.MORPH_OPEN,np.ones((5,5),np.uint8))>0;return p
p=base();p.paint([(818,436),(832,430),(840,600),(800,604),(803,560),(810,500)],BR).ink([(819,430),(810,500),(803,560),(799,606)],5)
p.paint(Z([(303,352),(358,350),(360,414),(303,416)]),BR)
P['coat']=p.trace([BR,BS,IN_,'#8a8784','#5d5a58'],th=52)
save('coat5',P)
