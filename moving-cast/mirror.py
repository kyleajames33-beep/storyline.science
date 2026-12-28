# bring a drawing of someone facing left onto the same size and place as their main drawing facing right
from trace import *
def fit(name,knot,to,s,flip=True,W=1500,H=2016):
    g=rd(name);a=-s if flip else s;M=np.float32([[a,0,to[0]-a*knot[0]],[0,s,to[1]-s*knot[1]]]);return cv2.warpAffine(g,M,(W,H),flags=cv2.INTER_CUBIC,borderValue=(255,255,255))
