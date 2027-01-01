"""Places that stay pictures, cut into layers (2 Jan 2027; the flat tracing of bg3.py washed the dark drawings out). Same tools and same points as bg3.py / r6lib.py (points of the drawing, 1672x941); what comes out is a picture for every layer.
from lay12 import *;  a=Pic('hut');  m=a.cut(...);  a.lay('table',m);  a.lift(...) ;  a.save('v12hut',spots...)   -> art12/<name>/<layer>.webp + art12/<name>.json. Drawn by seta.js (ArtP), same calls as Art3."""
import os;os.environ['SD']='/home/claude/w/masters/ep4/v12/'
from r6lib import *
from up12 import big as enlarge
O12='/home/claude/w/kit/art12/'
def near3(q,sure):      # every pixel takes the colour of the nearest sure one
    w=np.where(sure,0,255).astype(np.uint8);_,lb=cv2.distanceTransformWithLabels(w,2,5,labelType=cv2.DIST_LABEL_PIXEL);T=np.zeros((lb.max()+1,3),q.dtype);T[lb[sure]]=q[sure];return T[lb]
LIFT=.0      # the drawings came out darker than Episodes 1 and 2 ever are (mean grey 62, theirs 90): the middle tones go up, black stays black
def lift(g,k):x=g.astype(np.float32)/255;v=x.max(2,keepdims=True);f=1+k*np.clip(v*9-.55,0,1)*(1-v);o=x*f;g1=o.mean(2,keepdims=True);o=g1+(o-g1)*.86;return np.clip(o*255,0,255).astype(np.uint8)
class Pic(Set):
    def __init__(s,f,tb=30,up=.0,**k):
        g=cv2.imread(f if '/' in f else os.environ['SD']+f+'.png')[:,:,:3];s.name=f;s.g=enlarge(lift(g,up) if up else g)[:2160];s.raw=s.g.copy();s.tb=tb;s.tt=13;s.L={};s.H,s.W=s.g.shape[:2];s.o=k
    def lay(s,name,mask,g=None,soft=1.0,**k):      # a layer: the picture inside the mask, its edge one pixel soft
        mask=s._m(mask);ys,xs=np.where(mask);assert len(ys),name;y0,y1,x0,x1=max(ys.min()-6,0),min(ys.max()+7,s.H),max(xs.min()-6,0),min(xs.max()+7,s.W);q=(s.g if g is None else g)[y0:y1,x0:x1].copy();m=mask[y0:y1,x0:x1]
        if not m.all():q=near3(q,m)      # colour goes on outside, so the soft edge has no foreign rim
        a=cv2.GaussianBlur(cv2.copyMakeBorder(m.astype(np.float32),4,4,4,4,cv2.BORDER_REPLICATE),(0,0),soft)[4:-4,4:-4];s.L[name]=(np.dstack([q,np.clip(a*255,0,255).astype(np.uint8)]),int(x0),int(y0));return s
    def save(s,name,**k):
        d=O12+name+'/';os.makedirs(d,exist_ok=True);J={}
        for n,(q,x,y) in s.L.items():
            full=(q[...,3]==255).all();cv2.imwrite(d+n+'.webp',q[...,:3] if full else q,[cv2.IMWRITE_WEBP_QUALITY,96]);J[n]=[x/2,y/2,q.shape[1]/2,q.shape[0]/2]
        json.dump(dict(layers=J,**k),open(O12+name+'.json','w'));print(name,{n:'%dx%d'%(v[2],v[3]) for n,v in J.items()})
    def fill(s,m,ok=None,r=9):      # the place of something taken away: nearest colour, then a little blur so no streaks
        m=s._m(m);src=~m if ok is None else (~m&ok);q=near3(s.g,src);b=cv2.GaussianBlur(q,(0,0),r);s.g=np.where(m[...,None],b,s.g).astype(np.uint8);return s
    def paste(s,m,o,feather=1.2):      # take the same place from another drawing of the same room
        a=cv2.GaussianBlur(s._m(m).astype(np.float32),(0,0),feather)[...,None];s.g=(s.g*(1-a)+(o.g if isinstance(o,Set) else o)*a).astype(np.uint8);return s
