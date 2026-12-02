"""A continuous clinic acting shot. Run from repo root with Pillow, NumPy and SciPy."""
import math
import subprocess
from functools import lru_cache
import numpy as np
from scipy.ndimage import distance_transform_edt, minimum_filter
from PIL import Image, ImageOps
from clinic import ROOT, SIZE
from clinic_multiplane import doors, gaslight, near_post
from puppet import ease

FPS = 24
DURATION = 8
DRAWINGS = ROOT / 'public/motion-ib'


@lru_cache(maxsize=48)
def sprite(action, index):
    im = Image.open(DRAWINGS / action / f'f{index:02}.png').convert('RGBA')
    rgba = np.asarray(im).astype(float)
    alpha = rgba[:,:,3] / 255
    # Pull only the outermost colour from the same drawing. Keep internal light fabric and eyes.
    distance = distance_transform_edt(alpha > .5)
    solid = (distance >= 2.8) & (alpha > .98)
    _, nearest = distance_transform_edt(~solid, return_indices=True)
    interior = rgba[nearest[0],nearest[1],:3]
    rgb = rgba[:,:,:3]
    excess = np.maximum(0, (rgb-interior).mean(2))
    weight = np.clip((3-distance)/2.4,0,1) * np.clip((excess-4)/25,0,.95)
    rgb += (interior-rgb)*weight[:,:,None]
    # Feather inward by less than one source pixel.
    alpha = alpha*.47 + minimum_filter(alpha,3)*.53
    rgba[:,:,3] = alpha*255
    out = Image.fromarray(rgba.clip(0,255).astype('uint8')).convert('RGBa')
    return ImageOps.mirror(out) if action.startswith('nurse') else out


def add_performance(layer, action, phase, height, x, y):
    a = min(23,max(1,phase))
    i = math.floor(a)
    im = Image.blend(sprite(action,i),sprite(action,min(23,i+1)),a-i)
    # Filtering premultiplied colour prevents transparent RGB bleeding into the contour.
    im = im.resize((round(im.width*height/im.height),height),Image.Resampling.BICUBIC)
    layer.alpha_composite(im.convert('RGBA'), (round(x),round(y)))


@lru_cache(maxsize=1)
def room():
    return doors(.72)


def frame(t):
    follow = ease(t,-1,8.7)
    room_layer = room().copy()
    glow = Image.new('RGBA',SIZE,(255,175,87,0))
    glow.putalpha(gaslight().point(lambda p:round(p*(.13+.035*math.sin(3.3*t)))))
    room_layer.alpha_composite(glow)
    scene = room_layer.resize(SIZE, Image.Resampling.BICUBIC,
                 box=(48+26*follow,45,876+26*follow,510.75))
    shift = 38*follow
    # Hold on two faces through a single offer and retraction.
    phase = 1+11*ease(t,.8,3.15)+11*ease(t,4.65,7.35)
    add_performance(scene,'nurse/escort',phase,650,437-shift,44+1.2*math.sin(t*1.7))
    add_performance(scene,'anna/bed-grip',1+22*ease(t,.36,7.8),422,107-shift,163)
    scene.alpha_composite(near_post(),(round(-8-131*follow),-22))
    # The camera draws closer continuously, preserving gaze and screen direction.
    w=960-91*follow
    left=(960-w)*.49
    return scene.resize(SIZE,Image.Resampling.BICUBIC,
            box=(left,18*follow,left+w,18*follow+w*9/16)).convert('RGB')


if __name__=='__main__':
    output=ROOT/'out/motion-tests/clinic-continuity.mp4'
    output.parent.mkdir(parents=True,exist_ok=True)
    with subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24',
            '-s','960x540','-r',str(FPS),'-i','-','-c:v','libx264','-crf','16',
            '-pix_fmt','yuv420p','-movflags','+faststart',str(output)],stdin=subprocess.PIPE) as encoder:
        for i in range(DURATION*FPS):
            encoder.stdin.write(frame(i/FPS).tobytes())
        encoder.stdin.close()
        if encoder.wait():
            raise RuntimeError('Encoding failed')
