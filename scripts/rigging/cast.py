"""Hierarchical bind rigs for Episode 1. Local rotations in degrees; screen Y is down."""
import json
import math
from pathlib import Path
from PIL import Image, ImageDraw
from puppet import segment

ROOT=Path(__file__).resolve().parents[2]


def load_cast():
    return json.loads((ROOT/'docs/rigging/cast.json').read_text())


def evaluate(bones, origin, rotations):
    points={'root':origin}
    angles={'root':0}
    for name,(parent,dx,dy) in bones.items():
        angle=angles[parent]+math.radians(rotations.get(name,0))
        c,s=math.cos(angle),math.sin(angle)
        x,y=points[parent]
        points[name]=(x+dx*c-dy*s,y+dx*s+dy*c)
        angles[name]=angle
    return points


def draw(image, bones, points, skins=None):
    skins=skins or {}
    for name,(parent,_,_) in bones.items():
        if name in skins:
            segment(image,points[parent],points[name],4,'white',skins[name])
        else:
            segment(image,points[parent],points[name],3,'#a0b4ad')
            x,y=points[name]
            ImageDraw.Draw(image).ellipse((x-2,y-2,x+2,y+2),fill='#ffbb72')


if __name__=='__main__':
    cast=load_cast()
    image=Image.new('RGBA',(900,600),'#222b2c')
    labels=ImageDraw.Draw(image)
    for i,(name,definition) in enumerate(cast['actors'].items()):
        bones=cast['skeletons'][definition['skeleton']]
        scaled={k:[v[0],v[1]*definition['scale'],v[2]*definition['scale']] for k,v in bones.items()}
        origin=(90+180*(i%5),170+260*(i//5))
        pose=definition['reviewPose']
        draw(image,scaled,evaluate(scaled,origin,pose))
        labels.text((origin[0],origin[1]+69),name,fill='#ffffff',anchor='mt')
    target=ROOT/'out/motion-tests/cast-bind.png'
    target.parent.mkdir(parents=True,exist_ok=True)
    image.convert('RGB').save(target)
