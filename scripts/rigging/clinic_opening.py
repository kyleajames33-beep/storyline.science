"""Silent 20-second opening layout. Render from repository root."""
import subprocess
from functools import lru_cache
from PIL import Image, ImageDraw, ImageFont, ImageOps
from clinic import ROOT, SIZE, FPS, assets, frame as cast_layer
from puppet import ease

# Coordinates in the 960x540 corridor plate. Each polygon ends on its own hinge.
LEAVES=[[(124,69),(220,98),(220,449),(124,461)],
        [(221,99),(323,124),(323,432),(221,449)]]


@lru_cache
def set_parts():
    room=assets()[0].convert('RGBA')
    interior=ImageOps.fit(Image.open(ROOT/'public/plates/ward-bedside-night.jpg').convert('RGBA'),(203,398))
    under=room.copy()
    opening=Image.new('L',SIZE)
    ImageDraw.Draw(opening).polygon([LEAVES[0][0],LEAVES[1][1],LEAVES[1][2],LEAVES[0][3]],fill=255)
    behind=room.copy()
    behind.alpha_composite(interior,(122,66))
    under.paste(behind,(0,0),opening)
    panels=[]
    for quad in LEAVES:
        mask=Image.new('L',SIZE)
        ImageDraw.Draw(mask).polygon(quad,fill=255)
        part=room.copy()
        part.putalpha(mask)
        panels.append(part)
    return room,under,panels


def doors(amount):
    original,under,panels=set_parts()
    if amount<=0:
        return original.copy()
    scene=under.copy()
    for panel,hinge in zip(panels,[124,323]):
        # Compress towards the pinned hinge as the free stile recedes into the ward.
        scale=1-.85*amount
        shear=.13*amount*(1 if hinge==124 else -1)
        scene.alpha_composite(panel.transform(SIZE,Image.Transform.AFFINE,
            (1/scale,0,hinge*(1-1/scale),-shear/scale,1,shear*hinge/scale),
            Image.Resampling.BICUBIC))
    return scene


def frame(t):
    opened=ease(t,3.4,6.4)*(1-ease(t,11.4,13.2))
    scene=doors(opened)
    if t<11.4:
        people=cast_layer(t,subject_only=True)
        # A cut at five seconds puts the nearer jamb in front of the wheels.
        # Follow the feet upwards onto the clinic floor as they enter.
        rise=round(36*ease(t,5,8))
        if rise:
            shifted=Image.new('RGBA',SIZE)
            shifted.alpha_composite(people,(0,-rise))
            people=shifted
        if t>=5:
            alpha=people.getchannel('A')
            ImageDraw.Draw(alpha).polygon([(0,0),(122,0),(122,461),(116,540),(0,540)],fill=0)
            people.putalpha(alpha)
        scene.alpha_composite(people)
    if 5<=t<11.4:
        scene=scene.crop((75,167,651,491)).resize(SIZE,Image.Resampling.LANCZOS)
    if t>=11.4:
        scene=scene.crop((63,7,435,216)).resize(SIZE,Image.Resampling.LANCZOS)
    if t>=14:
        overlay=Image.new('RGBA',SIZE)
        alpha=round(255*ease(t,14,14.7))
        d=ImageDraw.Draw(overlay)
        for y,text,size in [(336,'GERM WARS',54),(392,'WASH YOUR HANDS',28)]:
            try:
                font=ImageFont.truetype('DejaVuSans-Bold.ttf',size)
            except OSError:
                font=ImageFont.load_default()
            d.text((480,y),text,font=font,anchor='mm',fill=(247,231,194,alpha),
                   stroke_width=2,stroke_fill=(40,29,24,alpha))
        scene.alpha_composite(overlay)
    return scene.convert('RGB')


if __name__=='__main__':
    path=ROOT/'out/motion-tests/clinic-opening-layout.mp4'
    path.parent.mkdir(parents=True,exist_ok=True)
    with subprocess.Popen(['ffmpeg','-loglevel','error','-y','-f','rawvideo','-pix_fmt','rgb24',
                           '-s','960x540','-r',str(FPS),'-i','-','-c:v','libx264',
                           '-pix_fmt','yuv420p','-movflags','+faststart',str(path)],stdin=subprocess.PIPE) as proc:
        for i in range(FPS*20):
            proc.stdin.write(frame(i/FPS).tobytes())
        proc.stdin.close()
        if proc.wait():
            raise RuntimeError('Opening layout render failed')
