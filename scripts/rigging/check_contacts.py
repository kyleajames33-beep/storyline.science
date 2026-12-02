"""Contact checks for the executable movement studies."""
import math
from PIL import Image
from cast import evaluate, load_cast
from clinic import pose
from puppet import leg_foot, segment
from shed import hands

for i in range(480):
    t=i/24
    s=pose(t)
    if 2.12<=t<=3.45:
        assert s['palm']==s['sleeve']
    assert abs(s['grip'][0]-s['x']-47)<1e-8
    assert abs(s['support'][0]-s['x']-106)<1e-8
    for phase in (0,.5):
        if (t/.98+phase)%1 < .53:
            foot=leg_foot(t,phase,134,62,.98,461)
            assert foot==leg_foot(t+.01,phase,134,62,.98,461)
for t in (1.58,3.96):
    j,d,_=hands(t)
    assert math.dist(j,d)<1e-7
    assert hands(t-1e-4)[2]!=hands(t)[2]
for skeleton in load_cast()['skeletons'].values():
    pts=evaluate(skeleton,(10,15),{k:13 for k in skeleton})
    for k,(parent,dx,dy) in skeleton.items():
        assert abs(math.dist(pts[parent],pts[k])-math.hypot(dx,dy))<1e-7
# Skin two different pinned points through a 90-degree rotation.
art=Image.new('RGBA',(15,5))
art.putpixel((2,2),(255,0,0,255))
art.putpixel((12,2),(0,255,0,255))
bound=Image.new('RGBA',(48,48))
segment(bound,(22,8),(22,28),3,'white',(art,(2,2),(12,2)))
for y,channel in [(8,0),(28,1)]:
    assert max(bound.getpixel((x,j))[channel] for x in range(20,25) for j in range(y-2,y+3))>200
print('Clinic contacts, stationary feet, both handovers, all bind chains and artwork pins passed.')
