"""Mate's silent notebook hesitation in the pod. Run with REPO and OUTPUT arguments.

Needs Python 3, Pillow, NumPy, SciPy and FFmpeg. Uses project drawing 515 and
the painted pod interior. The notebook, eyes, pen grip and leaf tips are bound
to separate groups of control points in the original illustration.
"""
import argparse
import math
from pathlib import Path
import subprocess
import numpy as np
from PIL import Image, ImageFilter, ImageEnhance
from scipy import ndimage
from scipy.interpolate import RBFInterpolator

FPS = 24
COUNT = 100
WIDTH, HEIGHT = 960, 540


def ease(t, a, b):
    u = np.clip((t-a)/(b-a),0,1)
    return u*u*(3-2*u)


def clean_art(path):
    data = np.array(Image.open(path).convert('RGBA'), dtype=float)
    alpha = data[:,:,3] / 252
    solid = alpha > .48
    islands, _ = ndimage.label(solid)
    main = 1+np.argmax(np.bincount(islands.ravel())[1:])
    body = islands == main
    alpha = np.clip((alpha-.07)/.91,0,1)*ndimage.binary_dilation(body, iterations=1)
    # Borrow edge colour from within the ink line, only in translucent samples.
    nearest = ndimage.distance_transform_edt(~(body & (alpha>.96)), return_distances=False, return_indices=True)
    blend = ((1-alpha)**1.6)[...,None]
    rgb = data[:,:,:3]*(1-blend) + data[nearest[0],nearest[1],:3]*blend
    return np.dstack((rgb*alpha[...,None],alpha*255)).astype(np.float32)


def bindings(w,h):
    pins=[]; groups=[]
    def group(label, pairs):
        for x,y in pairs:
            pins.append((x,y)); groups.append(label)
    group('board',[(0,0),(w,0),(0,h),(w,h),(10,285),(46,335),(75,354),(116,354),(145,354),(176,352),(198,349),(220,342),(258,344),(299,337),(310,353)])
    group('spine',[(87,303),(105,298),(137,272),(149,282),(166,309)])
    group('elbow',[(179,334),(195,319)])
    group('pen',[(211,253),(218,262),(228,278),(241,303),(224,310),(248,317),(256,326)])
    group('head',[(130,163),(142,190),(151,211),(180,221),(211,224),(252,218),(264,197),(268,171),(243,144),(202,134),(170,137),(127,109),(202,86),(244,101),(145,45),(190,50)])
    group('leaf',[(25,150),(36,204),(95,244),(68,113),(85,35),(284,79),(317,137),(294,218),(263,34),(194,18)])
    group('eye',[(170,166),(180,162),(201,160),(216,169),(217,189),(210,203),(194,213),(179,207),(173,192),(231,180),(244,173),(258,173),(260,188),(248,208),(232,215),(224,203)])
    group('pupil',[(202,189),(201,198),(192,198),(245,193),(243,202),(234,201)])
    # Fixed linear basis so only pose weights need evaluation per frame.
    yy,xx=np.mgrid[0:h:2,0:w:2]; coarse=np.stack([xx.ravel(),yy.ravel()],axis=1)
    labels=list(dict.fromkeys(groups))
    coefficients=np.array([[name==g for g in labels] for name in groups],dtype=float)
    weights=RBFInterpolator(np.array(pins,dtype=float),coefficients,smoothing=.15)(coarse)
    return labels, weights.reshape(*xx.shape,len(labels))


def performance(t,labels,weights,source):
    glance=ease(t,1.12,1.76)
    look=ease(t,1.31,2.19)
    settle=ease(t,2.18,3.28)
    lag=ease(t,1.48,2.34)
    breath=math.sin(t*1.65-.65)
    head=(3.6*look-.65*settle,-8.4*look+1.35*settle-1.2*breath)
    pose={'board':(0,0),'spine':(.65*look,-1.4*look-.55*breath),
          'elbow':(-.9*look,-1.2*look),'pen':(-3*look,-6.7*look+.4*breath),
          'head':head,'eye':head,'pupil':(head[0]+3.7*glance,head[1]-5.3*glance),
          'leaf':(3.9*lag+1.2*math.sin(5*t)*math.exp(-2*max(0,t-1.6))*lag,-9.3*lag+2.1*settle-1.7*breath)}
    field=weights@np.array([pose[name] for name in labels])
    h,w=source.shape[:2]
    # Small inverse displacements give smooth, coherent motion through the held drawing.
    displacement=np.stack([np.array(Image.fromarray(field[:,:,i].astype('float32')).resize((w,h),Image.Resampling.BICUBIC)) for i in range(2)])
    yy,xx=np.mgrid[:h,:w]
    coords=[yy-displacement[1],xx-displacement[0]]
    warped=np.stack([ndimage.map_coordinates(source[:,:,c],coords,order=1,prefilter=False,mode='constant') for c in range(4)],axis=-1)
    alpha=warped[:,:,3:4]
    rgba=np.concatenate((np.clip(warped[:,:,:3]*255/np.maximum(alpha,1),0,255),alpha),axis=-1)
    return Image.fromarray(rgba.astype('uint8'),'RGBA')


def render(repo,output):
    source=clean_art(repo/'public/motion/mate/pen-hovers-cu/f01.png')
    labels,weights=bindings(source.shape[1],source.shape[0])
    room=Image.open(repo/'public/plates/pod-interior.jpg').convert('RGB')
    roomw,roomh=room.size
    # Aim across the cabin towards the closed door, retaining the warm practical lamps.
    room=ImageEnhance.Brightness(room.filter(ImageFilter.GaussianBlur(roomw*.0026))).enhance(.81)
    output.parent.mkdir(parents=True,exist_ok=True)
    args=['ffmpeg','-v','error','-y','-f','rawvideo','-pixel_format','rgb24','-video_size','960x540','-framerate','24','-i','-','-an','-c:v','libx264','-crf','16','-pix_fmt','yuv420p','-movflags','+faststart',str(output)]
    with subprocess.Popen(args,stdin=subprocess.PIPE) as encoder:
        for index in range(COUNT):
            t=index/FPS
            push=float(ease(t,.05,4.1))
            cropw=roomw*(.84-.023*push); croph=cropw*HEIGHT/WIDTH
            x=roomw*(.14+.009*push); y=roomh*(.07+.01*push)
            img=room.resize((WIDTH,HEIGHT),Image.Resampling.BICUBIC,box=(x,y,x+cropw,y+croph)).convert('RGBA')
            actor=performance(t,labels,weights,source)
            scale=1.55+.018*push
            actor=actor.resize((round(actor.width*scale),round(actor.height*scale)),Image.Resampling.LANCZOS)
            # Maintain subpixel blocking at the notebook. The cropped torso extends offscreen.
            img.alpha_composite(actor,(round(55-5*push),round(-10-2*push)))
            encoder.stdin.write(img.convert('RGB').tobytes())
        encoder.stdin.close()
        if encoder.wait():
            raise RuntimeError('FFmpeg failed to encode the Mate shot')


if __name__=='__main__':
    a=argparse.ArgumentParser()
    a.add_argument('repo',type=Path);a.add_argument('output',type=Path)
    args=a.parse_args()
    render(args.repo,args.output)
