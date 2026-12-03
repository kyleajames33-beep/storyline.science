"""Six-second screwdriver ownership test. Run python scripts/rigging/shed.py."""
from functools import lru_cache
from pathlib import Path
import subprocess
from PIL import Image, ImageDraw, ImageOps
from puppet import ease, elbow, lerp, segment

ROOT = Path(__file__).resolve().parents[2]
SIZE = (960,540)
FPS = 24


def hands(t):
    home_j,home_d = (336,335),(614,331)
    meet = (477,294)
    # During both exchange pauses the wrists coincide at the common grip.
    j = ease(t,.3,1.4)-ease(t,1.75,2.35)+ease(t,3,3.7)-ease(t,4.2,5.35)
    d = ease(t,.75,1.4)-ease(t,1.75,2.7)+ease(t,3.1,3.7)-ease(t,4.2,5.2)
    jayden,des = lerp(home_j,meet,j),lerp(home_d,meet,d)
    owner = 'Jayden' if t<1.58 or t>=3.96 else 'Des'
    return jayden,des,owner


@lru_cache
def background():
    return ImageOps.fit(Image.open(ROOT/'public/plates/shed-inside.jpg').convert('RGBA'),SIZE)


def frame(t):
    pic = background().copy()
    d = ImageDraw.Draw(pic)
    j,h,owner = hands(t)
    def actor(x,y,hand,side,jersey,skin,hat):
        lead = (hand[0]-(336 if side==1 else 614))*.22
        shoulder = (x+lead,y)
        waist=(x-side*18,427)
        for off in (-16,16):
            segment(pic,(waist[0]+off,421),(waist[0]+off*1.5,498),24,'#554b45')
            segment(pic,(waist[0]+off*1.5,500),(waist[0]+off*1.5+side*14,500),12,'#473c31')
        d.polygon([(shoulder[0]-20,y-4),(shoulder[0]+20,y-4),(waist[0]+26,428),(waist[0]-26,428)],fill=jersey)
        cx=shoulder[0]; cy=y-34
        d.ellipse((cx-22,cy-29,cx+22,cy+24),fill=skin)
        if hat:
            d.ellipse((cx-34,cy-21,cx+35,cy-10),fill='#94734d')
            d.rounded_rectangle((cx-21,cy-39,cx+21,cy-16),6,fill='#95704d')
        else:
            d.pieslice((cx-22,cy-31,cx+22,cy+13),165,349,fill='#352c29')
        d.ellipse((cx+side*11-3,cy-6,cx+side*11+3,cy-2),fill='#e7dbcc')
        d.point((cx+side*12,cy-4),fill='#322b29')
        fore=elbow(shoulder,hand,77,74,side)
        segment(pic,shoulder,fore,18,jersey)
        segment(pic,fore,hand,13,skin)
    actor(357,291,j,1,'#7daec7','#b88062',False)
    actor(594,278,h,-1,'#8b7862','#d7ab87',True)
    def tool(grip,color,offset):
        x,y=grip
        segment(pic,(x-9,y+2+offset),(x+12,y-2+offset),9,color)
        segment(pic,(x+13,y-2+offset),(x+35,y-6+offset),4,'#bbc4bb')
    # Des already owns a screwdriver. Its second handle joins the returning grip.
    join=ease(t,2.7,3.85)*(1-ease(t,4.1,4.55))
    other=lerp((636,371),(h[0],h[1]+10),join)
    second=other if t<3.96 else (j[0],j[1]+10)
    segment(pic,(610,301),other,12,'#bc967d')
    tool(second,'#806440',0)
    grip = j if owner=='Jayden' else h
    tool(grip,'#ac5e37',0)
    for hand,skin in [(h,'#dfb394'),(j,'#bd8968')]:
        segment(pic,(hand[0]-3,hand[1]-1),(hand[0]+3,hand[1]+2),7,skin)
    return pic.convert('RGB')


if __name__=='__main__':
    path=ROOT/'out/motion-tests/shed-transfer.mp4'
    path.parent.mkdir(parents=True,exist_ok=True)
    with subprocess.Popen(['ffmpeg','-loglevel','error','-y','-f','rawvideo','-pix_fmt','rgb24',
                           '-s','960x540','-r','24','-i','-','-c:v','libx264','-pix_fmt','yuv420p',
                           '-movflags','+faststart',str(path)],stdin=subprocess.PIPE) as proc:
        for i in range(144):
            proc.stdin.write(frame(i/FPS).tobytes())
        proc.stdin.close()
        if proc.wait():
            raise RuntimeError('Shed render failed')
