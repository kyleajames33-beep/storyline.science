"""Render a five-second ward ledger performance using three original painted keys.

python ward_ledger.py /path/to/storyline.science /path/to/ward-ledger.mp4
Requires Pillow, NumPy, SciPy and ffmpeg. No source drawings are modified.
"""
import argparse
import math
import subprocess
from pathlib import Path
from functools import lru_cache

import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy.ndimage import distance_transform_edt, binary_fill_holes, map_coordinates, label
from scipy.spatial import Delaunay

SIZE = (960, 540)
RATE = 24
COUNT = 120
# Painted registration marks in 203 x 385 source pixels. Anatomical landmarks,
# page corners and both fingertips follow their actual locations in each key.
KEYS = [1,4,7]
STATIONS = [
 [(87,29),(94,37),(109,55),(110,64),(102,80),(75,75),(47,95),(38,122),(50,157),(88,135),(107,110),(126,108),(119,118),(132,148),(149,143),(171,95),(129,105),(102,161),(143,150),(79,159),(129,178),(86,210)],
 [(91,36),(99,45),(115,63),(112,74),(102,93),(76,82),(46,97),(36,129),(44,170),(91,158),(106,137),(127,137),(119,147),(134,160),(149,155),(171,103),(130,114),(102,171),(146,158),(79,173),(129,184),(86,210)],
 [(92,40),(100,50),(116,68),(110,83),(99,98),(75,84),(43,100),(32,135),(35,172),(87,187),(108,169),(127,172),(119,181),(139,177),(152,166),(174,114),(131,123),(103,188),(151,171),(78,188),(129,194),(86,210)]
]
SEAMS=[(0,0),(101,0),(202,0),(202,110),(202,240),(202,384),(100,384),(0,384),(0,200),(0,90),(31,267),(127,270),(54,326),(112,331),(66,366),(119,364)]
PTS=np.array([s+SEAMS for s in STATIONS],dtype=float)
TRIS=Delaunay(PTS.mean(axis=0)).simplices
H,W=385,203

def clean(path):
    a=np.asarray(Image.open(path).convert('RGBA')).astype('float32')/255
    alpha=a[...,3]; bands,n=label(alpha>.14)
    sizes=np.bincount(bands.ravel()); sizes[0]=0
    keep=binary_fill_holes(bands==sizes.argmax())
    # Reclaim antialias colours from the painted interior instead of the matte.
    interior=alpha>.97
    dist,neigh=distance_transform_edt(~interior,return_indices=True)
    outer=(~interior)&(dist<=4)
    a[outer,:3]=a[neigh[0][outer],neigh[1][outer],:3]
    a[...,3]*=(distance_transform_edt(~keep)<=1.15)
    a[...,3]=np.clip((a[...,3]-.035)/.965,0,1)
    a[...,:3]*=a[...,3:4]
    return a

def warp_maps(points,pair):
    # Same triangle topology warps both paintings onto the intermediate pose.
    coords=[np.zeros((2,H,W),dtype='float32') for _ in range(2)]
    for tri in TRIS:
        v=points[tri]
        left,top=np.floor(v.min(0)).astype(int)
        right,bottom=np.ceil(v.max(0)).astype(int)
        yy,xx=np.mgrid[top:bottom+1,left:right+1]
        det=np.linalg.det(np.column_stack((v[1]-v[0],v[2]-v[0])))
        if abs(det)<.01: continue
        weight=(np.stack((xx-v[0,0],yy-v[0,1]),-1)
            @ np.linalg.inv(np.column_stack((v[1]-v[0],v[2]-v[0]))).T)
        inside=(weight[...,0]>=-.0001)&(weight[...,1]>=-.0001)&(weight.sum(-1)<=1.0001)
        y=yy[inside];x=xx[inside];b=weight[inside]
        for target,src in zip(coords,pair):
            a,c,d=src[tri]
            mapped=a+b[:,0,None]*(c-a)+b[:,1,None]*(d-a)
            target[0,y,x]=mapped[:,1];target[1,y,x]=mapped[:,0]
    return coords

def ease(t):
    t=np.clip(t,0,1)
    return t*t*(3-2*t)

def alpha_key(frames,t):
    # A brief pause on a column, the finger traces down, then holds the figure.
    n=ease((t-.32)/1.45)+ease((t-1.62)/2.12)-.075*ease((t-3.95)/.83)
    k=min(int(n),1);u=n-k
    if u<.0001:
        out=frames[k].copy()
    else:
        pts=(1-u)*PTS[k]+u*PTS[k+1]
        maps=warp_maps(pts,[PTS[k],PTS[k+1]])
        out=np.zeros_like(frames[k])
        for art,coord,amt in zip(frames[k:k+2],maps,[1-u,u]):
            for c in range(4):
                out[...,c]+=amt*map_coordinates(art[...,c],coord,order=1,mode='nearest')
    out[...,:3]/=np.maximum(.0001,out[...,3:4])
    return Image.fromarray(np.uint8(np.clip(out*255,0,255)))

def render(repo,path):
    keys=[clean(repo/'public/motion/semmelweis/ledger-read'/f'f{k:02}.png') for k in KEYS]
    room=Image.open(repo/'public/plates/ward-window-desk-night.jpg').convert('RGB').resize((1440,810),Image.Resampling.LANCZOS)
    # Warm reflected desk light is already baked into the plate. Frame its lamp
    # over the reader's shoulder; keep his dark silhouette against the window.
    with subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pixel_format','rgb24',
        '-video_size','960x540','-framerate','24','-i','-','-c:v','libx264','-crf','17',
        '-pix_fmt','yuv420p','-movflags','+faststart',str(path)],stdin=subprocess.PIPE) as enc:
        for i in range(COUNT):
            t=i/RATE;push=ease(t/4.9);x=343+20*push;y=162+7*push;w=972-32*push
            bg=room.resize(SIZE,Image.Resampling.BICUBIC,box=(x,y,x+w,y+w*9/16))
            actor=alpha_key(keys,t)
            scale=1.96+.095*push
            # Continuous camera registration through a single subpixel affine.
            ox=220-8*push;oy=37-6*push
            actor=actor.transform(SIZE,Image.Transform.AFFINE,
                (1/scale,0,-ox/scale,0,1/scale,-oy/scale),Image.Resampling.BICUBIC)
            bg.paste(actor,(0,0),actor)
            enc.stdin.write(bg.tobytes())
        enc.stdin.close()
        if enc.wait():raise RuntimeError('FFmpeg failed')

if __name__=='__main__':
    parser=argparse.ArgumentParser(description='Render the painted ward ledger shot')
    parser.add_argument('repo',type=Path);parser.add_argument('output',type=Path)
    args=parser.parse_args();render(args.repo,args.output)
