# The hand library: single hands from the Gemini hand sheets (depth/gripsheet.png, gripsheet2.png, washsheet.png), traced at three times their size, then put on the end of any traced arm.
#   art/handlib.json: name -> {part, A: middle of the cuff end, W: wrist} in the sheet's own pixels (1920 wide)
# FAR hands (his left when he faces right): pencil, pinch, grip, point, flat, relax.  The near ones have names starting with n.
from hitrace import *
G='/home/claude/w/masters/ep1/depth/';R=1920/1320
SK,SKS,LN,NL='#fabf93','#d98f6c','#a8603f','#fcd9bf'
SRC=['#f7c6a2','#d28f74','#a5654c','#f9d6bb']      # the sheet's own colours, in the same order
def one(f,box,cut,A,W,pal=SRC,extra=(),pre=()):     # box x0,y0,x1,y1; cut: two points along the cuff's edge (top, bottom); all measured on the 1320-wide picture
    x0,y0,x1,y1=box;(ax,ay),(bx,by)=cut;Q=[(ax,ay),(ax+6,y0),(x1,y0),(x1,y1),(bx+6,y1),(bx,by)]
    P=hi(G+f,[(x*R,y*R) for x,y in Q],pal+list(extra),ink=74,holes_=60,pre=[([(x*R,y*R) for x,y in q],c,lo) for q,c,lo in pre])
    m=dict(zip(pal,[SK,SKS,LN,NL]));P['cols']=[[m.get(c,c),q] for c,q in P['cols']];return dict(part=P,A=[A[0]*R,A[1]*R],W=[W[0]*R,W[1]*R])
if __name__=='__main__':
    L={}
    L['pencil']=one('gripsheet.png',(140,96,440,320),((147,216),(168,312)),(157,266),(243,232),extra=['#f0c14b','#c9962f','#4a4646'])
    L['pinch']=one('gripsheet.png',(558,100,840,320),((565,216),(586,310)),(575,265),(661,230))
    L['grip']=one('gripsheet.png',(975,130,1275,320),((1000,140),(980,228)),(990,186),(1066,196))
    L['point']=one('gripsheet.png',(140,452,450,640),((147,528),(168,624)),(157,578),(243,545))
    L['flat']=one('gripsheet.png',(560,500,880,640),((582,504),(562,590)),(572,548),(660,562))
    L['relax']=one('gripsheet.png',(990,445,1250,690),((1016,452),(998,540)),(1006,497),(1080,500))
    L['palmup']=one('gripsheet2.png',(140,100,460,320),((147,216),(168,312)),(157,266),(243,234))
    L['up']=one('gripsheet2.png',(975,44,1200,340),((990,248),(1012,344)),(1000,298),(1090,240))
    L['wave']=one('gripsheet2.png',(575,380,835,665),((588,572),(614,662)),(600,618),(690,558))
    L['hold']=one('gripsheet2.png',(585,130,815,315),((591,218),(612,312)),(601,266),(687,232))
    L['nback']=one('gripsheet2.png',(140,420,440,650),((147,550),(168,644)),(157,598),(238,560))
    L['fist']=one('gripsheet3.png',(985,130,1200,340),((990,248),(1012,344)),(1000,298),(1078,250))
    L['npencil']=one('gripsheet3.png',(140,96,440,320),((147,216),(168,312)),(157,266),(238,238),extra=['#f0c14b','#c9962f','#4a4646'])
    L['npoint']=one('gripsheet3.png',(140,440,430,660),((147,550),(168,644)),(157,598),(236,566))
    # the washing pair: near arm and hand, far arm and hand (the far one is filled in where the near one hides it)
    json.dump(L,open('art/handlib.json','w'));print({k:len(v['part']['cols']) for k,v in L.items()})
