"""Two-pin artwork binding and fixed-length planar limbs for movement studies."""
import math
from PIL import Image, ImageDraw


def lerp(a, b, t):
    return tuple(x+(y-x)*t for x,y in zip(a,b))


def ease(t, a, b):
    u = min(1, max(0, (t-a)/(b-a)))
    return u*u*(3-2*u)


def elbow(root, target, upper, lower, side):
    dx,dy = target[0]-root[0],target[1]-root[1]
    length = math.hypot(dx,dy)
    if not abs(upper-lower) < length <= upper+lower:
        raise ValueError(f'Unreachable target: distance {length:.2f}, links {upper}, {lower}')
    along = (upper**2-lower**2+length**2)/(2*length)
    off = side*math.sqrt(max(0, upper**2-along**2))
    return (root[0]+(dx*along-dy*off)/length,root[1]+(dy*along+dx*off)/length)


def segment(layer, start, end, width, color, skin=None):
    """Optional skin=(RGBA sprite, proximal pin, distal pin), pins in source pixels."""
    if skin:
        sprite,p,q = skin
        dx,dy = end[0]-start[0],end[1]-start[1]
        den = dx*dx+dy*dy
        if den == 0 or p == q:
            raise ValueError('Artwork and posed segment need two distinct pins')
        sx,sy = q[0]-p[0],q[1]-p[1]
        a,b = (sx*dx+sy*dy)/den,(sx*dy-sy*dx)/den
        c = p[0]-a*start[0]-b*start[1]
        f = p[1]+b*start[0]-a*start[1]
        layer.alpha_composite(sprite.transform(layer.size,Image.Transform.AFFINE,
                              (a,b,c,-b,a,f),Image.Resampling.BICUBIC))
        return
    draw = ImageDraw.Draw(layer)
    draw.line([start,end],fill=color,width=width)
    for x,y in [start,end]:
        r = width/2
        draw.ellipse((x-r,y-r,x+r,y+r),fill=color)


def leg_foot(time, phase, origin, speed, period, floor):
    """World-space stance; smooth swing to next fixed footprint."""
    cycle = time/period + phase
    step = math.floor(cycle)
    u = cycle-step
    x = origin + (step-phase+.28)*speed*period
    if u < .56:
        return x,floor
    swing = (u-.56)/.44
    return x+speed*period*ease(swing,0,1),floor-9*math.sin(math.pi*swing)**2
