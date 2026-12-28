# the coat on its hanger, traced again at full care with hitrace: brown for Jakob (coat5 and coats), green for Semmelweis. Run after build_coat5.py, build_coats.py and dehalo
from dark import *
from hitrace import hi
G=rd('depth/coat.png');CO,COS,IN,INS='#705844','#54413a','#54413a','#46352e'
seg=lambda a,b,w=4:(lambda n:[(a[0]+n[0],a[1]+n[1]),(b[0]+n[0],b[1]+n[1]),(b[0]-n[0],b[1]-n[1]),(a[0]-n[0],a[1]-n[1])])((lambda d,l:(-d[1]/l*w/2,d[0]/l*w/2))((b[0]-a[0],b[1]-a[1]),np.hypot(b[0]-a[0],b[1]-a[1])))
# the brush streaks go, the lines stay
g=G.copy();k=cv2.dilate((G.max(2)<72).astype(np.uint8),np.ones((3,3),np.uint8))>0;b=G.copy();b[k]=(68,88,112);b=cv2.medianBlur(cv2.medianBlur(b,21),21);keep=k|(G.min(2)>120);g=np.where(keep[...,None],G,b).astype(np.uint8)
ED=[(812,440),(806,482),(801,530),(796,575),(793,625)]
pre=[([(700,400),(812,400)]+ED+[(790,700),(700,720)],'#ffffff',0),(ED[1:]+[(836,625),(838,480)],CO,0),([(816,484),(838,486),(838,600),(800,612),(806,540)],CO,0)]+[(seg(ED[i],ED[i+1],4.6),INK,0) for i in range(4)]+[([(1054,424),(1114,424),(1114,486),(1054,488)],CO,0)]
Q=[(930,250),(972,250),(990,250),(1030,250),(1070,290),(1150,330),(1190,500),(1215,700),(1215,790),(1160,800),(1160,940),(1090,960),(1010,966),(1005,908),(988,905),(983,835),(976,905),(950,908),(952,965),(900,955),(815,925),(815,790),(760,790),(755,700),(790,560),(800,380),(850,320)]
p=hi(g,Q,[CO,COS,INS,'#8f8682','#5f5654'],ink=52,pre=pre)
inside=lambda r:930<sum(x for x,y in r)/len(r)<1030 and min(x for x,y in r)>930 and max(x for x,y in r)<1035
def col(M,I):
    o=[]
    for c,R in p['cols']:
        a=[r for r in R if not inside(r)];b=[r for r in R if inside(r)]
        if a:o.append([M.get(c,c),a])
        if b:o.append([I.get(c,c),b])
    return dict(sil=p['sil'],cols=o)
D=json.load(open('art/coat5.json'));D['parts']['coat']=col({CO:'#6b4f3a',COS:'#523a2b',INS:'#412f26'},{CO:'#6b4f3a',COS:'#4a3529',INS:'#3d2b22'});json.dump(D,open('art/coat5.json','w'))
D=json.load(open('art/coats.json'));D['parts']['coat']=col({CO:'#6b5442',COS:'#4f3d30',INS:'#43342b'},{CO:'#6b5442',COS:'#43342b',INS:'#33271f'});D['parts']['coat2']=col({CO:'#46573f',COS:'#2f3b2c',INS:'#28321f'},{CO:'#46573f',COS:'#4f4a40',INS:'#403b34'});json.dump(D,open('art/coats.json','w'))
