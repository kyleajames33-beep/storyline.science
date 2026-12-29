"""A whole arm (or any body part), shoulder to fingertips with what it holds, traced from one drawing where the person really has it like that. Made for Semmelweis (build_semm7c.py), works for anybody.
  from wholearm import Arms
  T=Arms('art/lizzie.json', colours=[...his cloth, cloth shade, cuff, cuff shade, skin, skin shade, line], behind=[colours of what is BEHIND the arm and must be left out], also=[(another colour in the drawing, which of `colours` it becomes)])
  T.whole('kettleN','/full/path/lizzie-kettle.png',mirror(0/1),size,shoulder in the drawing,shoulder in the figure,[(x,y)...outline just OUTSIDE the black line],elbow,wrist,hand angle,keep=[outlines round white or grey things: paper, cup],pal=T.A+[extra colours],paint=[(outline,colour) painted before tracing])
  T.save()     -> writes the parts into the art file, and art/<name>-arms.json with elbow (E), wrist (W), hand for the arms:{} table of people/*.js (see AR in people/semm.js)
Read points off a grid: python3 /tmp/main/dZ/gr.py FILE mirror x y w h scale out.png (FILE is under masters/ep1; pass ../ep2/people/x.png for Episode 2). size: match shoulder width and head height with the figure, not a guess."""
from trace import *
def ink_up(g):m=g.max(2).astype(np.float32);k=np.clip((m-60)/30,0,1);return (g*(.4+.6*k)[...,None]).astype(np.uint8)
class Arms:
  def __init__(s,art,colours,behind=(),also=(),size=(1600,2000)):s.art=art;s.J=json.load(open(art));s.P=s.J['parts'];s.A=list(colours);s.BAD=list(behind);s.HI=list(also);s.size=size;s.OUT={}
  def warp(s,f,k,a,b,mir):
    g=cv2.imread(f);g=g[:,::-1] if mir else g;M=np.float32([[k,0,b[0]-a[0]*k],[0,k,b[1]-a[1]*k]]);return ink_up(cv2.warpAffine(g,M,s.size,flags=cv2.INTER_CUBIC,borderValue=(255,255,255)))
  def save(s):json.dump(s.J,open(s.art,'w'));json.dump(s.OUT,open(s.art.replace('.json','-arms.json'),'w'))
  def whole(s,name,f,mir,k,a,b,Q,e,w,hand,keep=(),paint=(),pal=None,th=62,noink=None):
      F=lambda q:[((x-a[0])*k+b[0],(y-a[1])*k+b[1]) for x,y in q];g=s.warp(f,k,a,b,mir)
      for q,c in paint:g[pm(g.shape,F(q))]=hx(c)
      p=Pic(g,th);m=pm(p.U.shape,F(Q));hi_,lo_=g.max(2).astype(int),g.min(2).astype(int);grey=(lo_>150)&(hi_-lo_<34)|(lo_>205);KP=np.zeros(m.shape,bool)
      for q in keep:KP|=pm(m.shape,F(q))
      m&=~(grey&~KP)
      # every pixel goes to the nearest of his own colours; waistcoat and trousers behind the arm are left out
      pa=cv2.dilate(cv2.morphologyEx((lo_>222).astype(np.uint8),cv2.MORPH_OPEN,np.ones((9,9),np.uint8)),np.ones((23,23),np.uint8))>0;g2=cv2.erode(g,np.ones((3,3),np.uint8));g[pa]=g2[pa];p.g=g.copy();hi_,lo_=g.max(2).astype(int),g.min(2).astype(int)
      A,BAD,HI,P,OUTJ=s.A,s.BAD,s.HI,s.P,s.OUT;CL=A+[c for c,_ in HI]+BAD;C=cv2.cvtColor(np.array([[hx(c) for c in CL]],np.uint8),cv2.COLOR_BGR2LAB)[0].astype(np.float32);smo=cv2.cvtColor(cv2.bilateralFilter(g,7,30,5),cv2.COLOR_BGR2LAB).astype(np.float32);dk=hi_<th+22
      ne=np.argmin(((smo[:,:,None]-C[None,None])**2*np.array([.7,1.3,1.3],np.float32)).sum(3),2)
      for i,(c,to) in enumerate(HI):ne[ne==len(A)+i]=A.index(to)
      bad=(ne>=len(A))&~dk&~KP;bad=cv2.morphologyEx(bad.astype(np.uint8),cv2.MORPH_OPEN,np.ones((5,5),np.uint8))>0
      m&=~bad;m|=KP&(lo_>90);mc=cv2.morphologyEx((m&~dk).astype(np.uint8),cv2.MORPH_OPEN,np.ones((6,6),np.uint8))>0;mc=(cv2.dilate(mc.astype(np.uint8),np.ones((3,3),np.uint8))>0)&m;m=mc|(m&dk);m=cv2.morphologyEx(m.astype(np.uint8),cv2.MORPH_CLOSE,np.ones((5,5),np.uint8));m=cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((5,5),np.uint8));nl,ll,ss,_=cv2.connectedComponentsWithStats(m);m=np.isin(ll,[i for i in range(1,nl) if ss[i][4]>400]);p.U|=m
      W_=np.array([hx(c) for c in A],np.uint8)[np.minimum(ne,len(A)-1)];z=(~dk)&~KP&(ne<len(A));p.g[z]=W_[z]
      far=~(cv2.dilate(m.astype(np.uint8),cv2.getStructuringElement(2,(19,19)))>0);skirt=~cv2.dilate(m.astype(np.uint8),np.ones((3,3),np.uint8)).astype(bool);p.g[far|(skirt&(hi_>=70))]=(255,255,255)
      P[name]=p.trace(pal or s.A,th=th,noink=F(noink) if noink else None);E,W=F([e,w]);OUTJ[name]=dict(E=[round(v) for v in E],W=[round(v) for v in W],hand=hand);print(name,OUTJ[name],sum(len(q) for q in P[name]['sil']))
