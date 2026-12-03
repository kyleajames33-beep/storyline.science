"""Silent blocking study for the Episode 1 trolley shot. Run from the repository root."""
import math
import subprocess
from pathlib import Path

from PIL import Image, ImageDraw

SIZE = (960, 540)
FPS = 24
FRAMES = 120


def ease(time, start, end):
    t = max(0, min(1, (time - start) / (end - start)))
    return t * t * (3 - 2 * t)


def mix(a, b, t):
    return tuple(x + (y - x) * t for x, y in zip(a, b))


def bent_joint(a, b, upper, lower, side):
    dx, dy = b[0] - a[0], b[1] - a[1]
    distance = math.hypot(dx, dy)
    along = (upper * upper - lower * lower + distance * distance) / (2 * distance)
    height = math.sqrt(max(0, upper * upper - along * along))
    return (a[0] + (along * dx - side * height * dy) / distance,
            a[1] + (along * dy + side * height * dx) / distance)


def frame(index):
    time = index / FPS
    travel = 35 + 510 * time / 5
    rise = ease(time, .45, 1.65) * (1 - ease(time, 3.55, 4.7))
    reach = ease(time, 1.35, 2.25) * (1 - ease(time, 3.45, 4.4))
    grip = ease(time, 2.15, 2.35) * (1 - ease(time, 3.35, 3.52))
    im = Image.new('RGB', SIZE, '#343e42')
    d = ImageDraw.Draw(im)

    def oval(x, y, rx, ry, color):
        d.ellipse((x-rx, y-ry, x+rx, y+ry), fill=color)

    def limb(points, width, color):
        d.line(points, fill=color, width=width, joint='curve')
        for x, y in points:
            oval(x, y, width/2, width/2, color)

    d.rectangle((0, 370, 960, 540), fill='#64574b')
    for x in range(-160, 1050, 190):
        d.rectangle((x, 45, x+142, 300), fill='#485356', outline='#566063', width=3)
    d.rectangle((701, 24, 900, 419), fill='#202e31')
    oval(travel+226, 425, 180, 10, '#494039')
    # All mattress, patient and wheel coordinates share the trolley origin.
    for x in [100, 323]:
        cx = travel+x
        limb([(cx,353),(cx,401)], 9, '#49372e')
        oval(cx,405,20,20,'#302e30')
        oval(cx,405,14,14,'#978673')
        angle = travel/20
        limb([(cx-12*math.cos(angle),405-12*math.sin(angle)),
              (cx+12*math.cos(angle),405+12*math.sin(angle))],3,'#514943')
    nurse_x = travel+365
    bob = 3*math.sin(time*7)
    sleeve = (nurse_x-39+4*math.sin(time*6), 247+bob)
    d.polygon([(nurse_x-24,197+bob),(nurse_x+20,193+bob),(nurse_x+36,357),(nurse_x-35,357)],fill='#557e83')
    oval(nurse_x,169+bob,21,28,'#d7aa88')
    shoulder = (travel+187+25*rise, 279-44*rise)
    head = (shoulder[0]-9,shoulder[1]-30)
    elbow = (travel+174,316)
    hip = (travel+261,308)
    d.rounded_rectangle((travel+47,316,travel+346,345),12,fill='#c0b6a1')
    d.rectangle((travel+48,345,travel+344,358),fill='#805740')
    d.polygon([(shoulder[0]-16,shoulder[1]-4),(shoulder[0]+12,shoulder[1]-6),
               hip,(travel+333,303),(travel+335,315),(travel+172,315)],fill='#a58d85')
    limb([shoulder,elbow,(travel+205,316)],13,'#bc9a89')
    oval(*head,23,29,'#d0a185')
    d.pieslice((head[0]-26,head[1]-32,head[0]+23,head[1]+29),95,290,fill='#58433c')
    oval(head[0]+13,head[1]-3,2,2,'#443735')
    hand = mix((shoulder[0]+37,shoulder[1]+20),sleeve,reach)
    bend = bent_joint(shoulder,hand,61,57,1)
    limb([shoulder,bend,hand],13,'#d2a58c')
    limb([(nurse_x,210+bob),sleeve,(sleeve[0]-6,sleeve[1]+34)],18,'#88a8a4')
    # Front fingers close across the sleeve while the palm remains behind it.
    limb([(hand[0]-6,hand[1]+2),(hand[0]+3,hand[1]-5),
          (hand[0]+8,hand[1]-8+9*grip)],6,'#e5bc9a')
    d.rectangle((850,23,879,425),fill='#4d3c34')
    d.rectangle((850,23,855,425),fill='#b38b68')
    return im


if __name__ == '__main__':
    path = Path('out/motion-tests/anna-trolley-blocking.mp4')
    path.parent.mkdir(parents=True, exist_ok=True)
    args = ['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s','960x540',
            '-r',str(FPS),'-i','-','-c:v','libx264','-crf','17','-pix_fmt','yuv420p',
            '-movflags','+faststart',str(path)]
    with subprocess.Popen(args, stdin=subprocess.PIPE) as encoder:
        for index in range(FRAMES):
            encoder.stdin.write(frame(index).tobytes())
        encoder.stdin.close()
        if encoder.wait():
            raise RuntimeError('Anna study failed to encode')
