"""Episode 1 clinic sleeve study. From the repo root: python scripts/rigging/clinic.py"""
import math
import subprocess
from functools import lru_cache
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter, ImageOps
from puppet import ease, elbow, leg_foot, lerp, segment

ROOT = Path(__file__).resolve().parents[2]
SIZE = (960,540)
FPS = 24
COUNT = 120
SPEED = 62
TROLLEY = ROOT/'docs/sets/ep1/246_prop_hospital-trolley.png'


@lru_cache
def assets():
    room = ImageOps.fit(Image.open(ROOT/'public/plates/corridor-open.jpg').convert('RGB'),SIZE)
    cart = Image.open(TROLLEY).convert('RGBA').resize((390,390),Image.Resampling.LANCZOS)
    return room,cart


def pose(t):
    x = 146+SPEED*t
    rise = ease(t,.25,1.5)*(1-ease(t,3.6,4.75))
    reach = ease(t,1.15,2.12)*(1-ease(t,3.45,4.35))
    bob = 2.6*math.cos(4*math.pi*t/.98)
    nurse = (x-12,329+bob)
    shoulder = (x-6,209+bob)
    sleeve = (x+27,229+bob)
    anna = (x+112-20*rise,244-32*rise)
    palm = lerp((anna[0]+29,anna[1]+13),sleeve,reach)
    return dict(x=x,nurse=nurse,shoulder=shoulder,sleeve=sleeve,anna=anna,palm=palm,
                grip=(x+47,224),support=(x+106,267),rise=rise,
                feet=[leg_foot(t,p,134,SPEED,.98,461) for p in (0,.5)])


def frame(t, subject_only=False):
    room,cart = assets()
    x,n = (s:=pose(t))['x'],s['nurse']
    subject = Image.new('RGBA',SIZE)
    shadow = Image.new('RGBA',SIZE)
    sd = ImageDraw.Draw(shadow)
    sd.ellipse((x+6,411,x+381,493),fill=(24,14,10,97))
    for fx,fy in s['feet']:
        sd.ellipse((fx-14,458,fx+18,465),fill=(25,17,15,100))
    subject.alpha_composite(shadow.filter(ImageFilter.GaussianBlur(5)))
    d = ImageDraw.Draw(subject)

    def limb(a,b,c,l1,l2,side,w,color):
        mid = elbow(a,c,l1,l2,side) if b is None else b
        segment(subject,a,mid,w,color)
        segment(subject,mid,c,w-1,color)

    for foot,color in zip(s['feet'],['#45403e','#605452']):
        limb(n,None,foot,72,70,-1,12,color)
        segment(subject,(foot[0]-4,foot[1]-4),(foot[0]+11,foot[1]-3),8,'#3c302b')
    sh = s['shoulder']
    d.polygon([(sh[0]-11,sh[1]-5),(sh[0]+12,sh[1]+2),
               (n[0]+23,389),(n[0]-26,390)],fill='#627f7e')
    def head(cx,cy,face,hair,look):
        d.ellipse((cx-18,cy-23,cx+18,cy+22),fill=face)
        d.pieslice((cx-19,cy-25,cx+18,cy+17),180 if look>0 else 245,335 if look>0 else 415,fill=hair)
        ex=cx+9*look
        d.ellipse((ex-3,cy-3,ex+3,cy+1),fill='#f0dfc8')
        d.ellipse((ex+look-1,cy-3,ex+look+1,cy),fill='#3a3029')
    head(sh[0]-2,sh[1]-23,'#cc9978','#dbd4bb',1)
    limb(sh,None,s['grip'],42,39,-1,10,'#78918b')
    # Each hub keeps its original oblique rim. Rotate the spoke texture within it.
    rolling = cart.copy()
    for cx,cy,rx,ry in [(35,176,14,18),(83,151,10,14),(176,204,20,25),(232,184,14,17)]:
        cx,cy,rx,ry=[round(v*1.5) for v in (cx,cy,rx,ry)]
        box=(cx-rx,cy-ry,cx+rx,cy+ry)
        disc=cart.crop(box).resize((64,64)).rotate(-math.degrees(SPEED*t/ry),Image.Resampling.BICUBIC)
        disc=disc.resize((rx*2,ry*2),Image.Resampling.LANCZOS)
        mask=Image.new('L',disc.size)
        ImageDraw.Draw(mask).ellipse((1,1,2*rx-2,2*ry-2),fill=255)
        rolling.paste(disc,box[:2],mask)
    subject.alpha_composite(rolling,(round(x),149))
    # Mattress support points measured in the prop's 390px local space.
    a=s['anna']; hip=(x+202,281)
    d.polygon([(a[0]-9,a[1]-5),(a[0]+12,a[1]-8),hip,(x+300,274),
               (x+330,290),(x+201,299),(x+102,271)],fill='#a58c7c')
    limb(a,None,s['support'],33,33,1,10,'#ba8a71')
    segment(subject,s['support'],(x+124,268),9,'#c79b80')
    head(a[0]-5,a[1]-22,'#deb08c','#574035',-1)
    limb(a,None,s['palm'],43,39,-1,12,'#ce9e80')
    limb(sh,s['sleeve'],(x+31,251),37,35,1,15,'#819d97')
    # Palm behind sleeve, fingers above sleeve during the held contact.
    px,py=s['palm']
    close=ease(t,2.05,2.24)*(1-ease(t,3.36,3.55))
    segment(subject,(px+3,py+2),(px-5,py-6+8*close),5,'#e4b18d')
    subject=ImageOps.mirror(subject)
    if subject_only:
        return subject
    image=room.copy()
    image.paste(subject,mask=subject.getchannel('A'))
    return image


def render():
    target=ROOT/'out/motion-tests/clinic-contact.mp4'
    target.parent.mkdir(parents=True,exist_ok=True)
    args=['ffmpeg','-loglevel','error','-y','-f','rawvideo','-pixel_format','rgb24',
          '-video_size','960x540','-framerate',str(FPS),'-i','-','-c:v','libx264',
          '-pix_fmt','yuv420p','-movflags','+faststart',str(target)]
    with subprocess.Popen(args,stdin=subprocess.PIPE) as encoder:
        for i in range(COUNT):
            encoder.stdin.write(frame(i/FPS).tobytes())
        encoder.stdin.close()
        if encoder.wait():
            raise RuntimeError('Clinic render failed')
    return target


if __name__=='__main__':
    print(render())
