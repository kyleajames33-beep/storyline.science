"""Render the Episode 1 Beryl reaction. python beryl_morgue.py REPO_ROOT OUTPUT.mp4"""
import argparse
import math
from pathlib import Path
import subprocess

import numpy as np
from PIL import Image, ImageChops, ImageDraw, ImageFilter
from scipy.ndimage import distance_transform_edt, gaussian_filter

SIZE = (1280, 720)
FPS = 24
DURATION = 4
# Timed on twos at the recoil; pause before the sound she did not mean to make.
BEATS = [(0,1),(.67,1),(.86,3),(1.02,5),(1.10,7),(1.22,9),
         (1.32,11),(1.45,13),(1.55,15),(1.68,17),(1.85,19),
         (2.03,21),(2.35,23),(4,23)]
PERCH = (878.,541.)


def smooth(t):
    t=np.clip(t,0,1)
    return float(t*t*(3-2*t))


def drawing_index(t):
    for (start,a),(end,b) in zip(BEATS,BEATS[1:]):
        if t <= end:
            return round(a+(b-a)*(t-start)/(end-start))
    return 23


def prepare(im):
    rgba=np.array(im.convert('RGBA'))
    alpha=rgba[:,:,3]
    # The ink edges are brown. Only repair pale, low-contrast boundary pixels.
    deep=distance_transform_edt(alpha>25)
    rgb=rgba[:,:,:3].astype(float)
    bad=(deep<2.4)&(alpha>0)&(rgb.min(2)>163)&((rgb.max(2)-rgb.min(2))<44)
    _,near=distance_transform_edt(deep<3.1,return_indices=True)
    rgb[bad]=rgb[near[0][bad],near[1][bad]]
    # Warm bounce from the timber; maintain the cream plumage and eye contrast.
    rgba[:,:,:3]=np.clip(rgb*[.95,.88,.80]+[2,2,3],0,255)
    # Local contact inferred from the front foot's lower contour in every drawing.
    central=(alpha[:,152:250]>180)
    ys=np.where(central.any(axis=1))[0]
    y=ys[-1]
    xs=np.where(central[y-5:y+1].any(axis=0))[0]+152
    return Image.fromarray(rgba), (float(xs.mean()),float(y))


def build(root):
    plate=Image.open(root/'public/plates/morgue-reverse.jpg').convert('RGBA')
    cels=[prepare(Image.open(root/'public/motion-ib/beryl/cackle'/f'f{i:02}.png')) for i in range(1,24)]
    return plate,cels


def draw_frame(i,plate,cels):
    t=i/FPS
    im,foot=cels[drawing_index(t)-1]
    # Lower body absorbs the recoil. Keep toe anchor constant while the shoulder rises.
    inhale=.014*math.sin(min(t,.65)/.65*math.pi)
    settle=.009*math.sin(9*(t-2.1))*math.exp(-2.1*(t-2.1)) if t>2.1 else 0
    scale=.78
    w,h=round(im.width*scale),round(im.height*scale*(1+inhale+settle))
    sprite=im.resize((w,h),Image.Resampling.LANCZOS)
    xx=round(PERCH[0]-foot[0]*w/im.width)
    yy=round(PERCH[1]-foot[1]*h/im.height)
    scene=plate.copy()
    # Cast shadow up the riser, towards screen left from the practical lamp.
    shade=Image.new('RGBA',scene.size)
    cast=sprite.getchannel('A').resize((round(w*.85),round(h*.75)))
    paint=Image.new('RGBA',cast.size,(28,16,12,0));paint.putalpha(cast.point(lambda value:round(value*.22)))
    shade.alpha_composite(paint,(xx-20,round(PERCH[1]-h*.75)-5))
    scene.alpha_composite(shade.filter(ImageFilter.GaussianBlur(8)))
    contact=Image.new('RGBA',scene.size)
    x,y=PERCH
    ImageDraw.Draw(contact).ellipse((x-48,y-5,x+29,y+2),fill=(33,19,12,110))
    scene.alpha_composite(contact.filter(ImageFilter.GaussianBlur(2)))
    scene.alpha_composite(sprite,(xx,yy))
    # Ease in after the recoil: one continuous take, no crop changes.
    u=smooth((t-.1)/3.5)
    width=1038-80*u
    cx=965-17*u;cy=410-7*u
    return scene.transform(SIZE,Image.Transform.AFFINE,
        (width/SIZE[0],0,cx-width/2,0,width/SIZE[0],cy-width*9/32),
        Image.Resampling.BICUBIC).convert('RGB')


def main():
    p=argparse.ArgumentParser();p.add_argument('repo',type=Path);p.add_argument('out',type=Path)
    args=p.parse_args();plate,frames=build(args.repo);args.out.parent.mkdir(parents=True,exist_ok=True)
    with subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24',
                    '-s','1280x720','-r','24','-i','-','-c:v','libx264','-crf','18',
                    '-pix_fmt','yuv420p','-movflags','+faststart',str(args.out)],stdin=subprocess.PIPE) as proc:
        for i in range(DURATION*FPS):
            proc.stdin.write(draw_frame(i,plate,frames).tobytes())
        proc.stdin.close()
        if proc.wait():
            raise RuntimeError('FFmpeg failed')


if __name__=='__main__':
    main()
