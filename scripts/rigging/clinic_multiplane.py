"""Silent three-shot lighting and staging study using the existing drawn performances."""
import math
import subprocess
from functools import lru_cache
from PIL import Image, ImageDraw, ImageFilter, ImageOps
from clinic_opening import doors
from clinic import ROOT,SIZE
from puppet import ease

@lru_cache
def drawing(action,index,height,flip=False):
    art=Image.open(ROOT/'public/motion'/action/f'f{index:02}.png').convert('RGBA')
    if flip:
        art=ImageOps.mirror(art)
    return art.resize((round(height*art.width/art.height),height),Image.Resampling.LANCZOS)

@lru_cache
def gaslight():
    glow=Image.new('L',SIZE)
    d=ImageDraw.Draw(glow)
    for x,y,r in [(437,48,94),(727,145,63),(825,201,36)]:
        d.ellipse((x-r,y-r,x+r,y+r),fill=100)
    return glow.filter(ImageFilter.GaussianBlur(30))

@lru_cache
def near_post():
    art=doors(0).crop((90,0,119,459)).resize((117,590),Image.Resampling.BICUBIC)
    return art.filter(ImageFilter.GaussianBlur(2))

def frame(t):
    door_open=1-ease(t,6.55,8.05)
    corridor=doors(door_open)
    light=Image.new('RGBA',SIZE,(255,189,92,0))
    strength=.17+.055*math.sin(t*3.6)+.033*math.sin(t*8.1)
    light.putalpha(gaslight().point(lambda p:round(p*strength)))
    corridor.alpha_composite(light)
    if t<4.0:
        travel=ease(t,-1,5)
        # Camera tracks the trolley. The jamb overtakes the camera at close range.
        left=25+42*travel
        scene=corridor.resize(SIZE,Image.Resampling.BICUBIC,box=(left,30,left+840,502.5))
        nx=390-55*travel
        idx=min(12,1+int(max(0,t-.5)*3.0))
        nurse=drawing('nurse/escort',idx,830,True)
        scene.alpha_composite(nurse,(round(nx),70))
        anna=drawing('anna/bed-grip',min(12,1+int(t*2.7)),395)
        scene.alpha_composite(anna,(round(135-63*travel),198))
        scene.alpha_composite(near_post(),(round(33-220*travel),-14))
    elif t<6.6:
        u=t-4
        # Cut along Anna's eyeline and play one plea, with a hold at its peak.
        scene=corridor.crop((175,80,730,392)).resize(SIZE).filter(ImageFilter.GaussianBlur(3))
        keys=[1,2,3,4,5,6,7,7,7,8,9,10,11,12]
        idx=keys[min(len(keys)-1,int(u*5.7))]
        face=drawing('anna/beg-cu',idx,755)
        scene.alpha_composite(face,(100-round(9*ease(u,0,2.6)),-65))
        # Match the nurse's reverse silhouette in the right foreground.
        nurse=drawing('nurse/escort',1,1550,True).filter(ImageFilter.GaussianBlur(2))
        scene.alpha_composite(nurse,(555,-234))
    else:
        push=ease(t,6.6,9)
        left=96+15*push;top=31+5*push;w=319-30*push
        scene=corridor.resize(SIZE,Image.Resampling.BICUBIC,box=(left,top,left+w,top+w*9/16))
    return scene.convert('RGB')

if __name__=='__main__':
    path=ROOT/'out/motion-tests/clinic-multiplane.mp4'
    path.parent.mkdir(parents=True,exist_ok=True)
    args=['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s','960x540','-r','24','-i','-','-c:v','libx264','-crf','17','-pix_fmt','yuv420p','-movflags','+faststart',str(path)]
    with subprocess.Popen(args,stdin=subprocess.PIPE) as p:
        for i in range(216):
            p.stdin.write(frame(i/24).tobytes())
        p.stdin.close()
        if p.wait():
            raise RuntimeError('Render failed')
