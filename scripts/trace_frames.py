# Trace approved 2D style frames into transparent vector SVGs (Decided 2026-11-30: humans start from traced frames).
# Usage: crop each frame to /tmp/<name>-crop.png at 2x first (see git history), then: python3 scripts/trace_frames.py
import numpy as np, os, re, sys
from PIL import Image
from scipy import ndimage
import vtracer
for n in ['jayden','des']:
    im=np.array(Image.open(f'/tmp/{n}-crop.png').convert('RGB')).astype(int)
    border=np.concatenate([im[0],im[-1],im[:,0],im[:,-1]])
    bg=np.median(border,axis=0)
    lum=im.mean(axis=2); dist=np.abs(im-bg).sum(axis=2)
    cand=(dist<90)&(lum>170)
    lab,num=ndimage.label(cand)
    edge=set(np.unique(np.concatenate([lab[0],lab[-1],lab[:,0],lab[:,-1]])))-{0}
    bgmask=np.isin(lab,list(edge))
    sizes=ndimage.sum(np.ones_like(lab),lab,range(1,num+1))
    for i in range(1,num+1):
        if i in edge or sizes[i-1]<2500: continue
        m=lab==i
        if np.abs(im[m].mean(axis=0)-bg).sum()<30: bgmask|=m
    bgmask=ndimage.binary_opening(bgmask,iterations=1)
    rgba=np.dstack([im.astype(np.uint8),np.where(bgmask,0,255).astype(np.uint8)])
    Image.fromarray(rgba,'RGBA').save(f'/tmp/{n}-cut.png')
    c=vtracer.Config()
    for k,v in dict(hierarchical='stacked',mode='spline',filter_speckle=6,color_precision=6,layer_difference=14,corner_threshold=60,length_threshold=4.0,max_iterations=10,splice_threshold=45,path_precision=2).items(): setattr(c,k,v)
    c.convert_file(f'/tmp/{n}-cut.png',f'docs/art/traced/{n}-traced.svg')
    print(n,'ok')
