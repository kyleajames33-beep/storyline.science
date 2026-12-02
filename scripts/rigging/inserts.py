"""Five isolated contact cues from later in Episode 1, three seconds each."""
from functools import lru_cache
from pathlib import Path
import math
import subprocess
from PIL import Image, ImageDraw, ImageOps
from puppet import ease, lerp, segment

ROOT=Path(__file__).resolve().parents[2]
SIZE=(960,540)
SHOTS={'ledger':'ward-window-desk-night','basin':'ward-door-basin-dawn',
       'chart':'grandroom-table-closeup','tin':'ward-morning','tap':'dunny-sink-closeup'}


@lru_cache
def plate(name):
    return ImageOps.fit(Image.open(ROOT/'public/plates'/f'{name}.jpg').convert('RGBA'),SIZE)


@lru_cache
def prop(number,width):
    source,=list((ROOT/'docs/sets/ep1').glob(f'{number}_prop_*.png'))
    im=Image.open(source).convert('RGBA')
    im=im.crop(im.getchannel('A').point(lambda x:255 if x>100 else 0).getbbox())
    return im.resize((width,round(im.height*width/im.width)),Image.Resampling.LANCZOS)


def forearm(pic,entry,palm,tone,coat):
    cuff=lerp(entry,palm,.73)
    segment(pic,entry,cuff,24,coat)
    segment(pic,cuff,palm,16,tone)


def frame(shot,t):
    base=plate(SHOTS[shot]);pic=base.copy()
    u=ease(t,.3,1.9)
    skin='#c89879'
    if shot in ('ledger','chart'):
        ledger=shot=='ledger'
        art=prop(232 if ledger else 235,130 if ledger else 280)
        # Top-view paper stays on the table; pivot and hand use the same transform.
        pivot=(698,279) if ledger else (455+105*u,358-42*u)
        flat=art.resize((art.width,max(18,round(art.height*.50))))
        angle=(24*u-12) if ledger else -7*u
        turn=flat.rotate(angle,Image.Resampling.BICUBIC,expand=True)
        cx,cy=pivot
        pic.alpha_composite(turn,(round(cx-turn.width/2),round(cy-turn.height/2)))
        rad=math.radians(angle)
        lx,ly=-flat.width*.39,flat.height*.22
        grip=(cx+lx*math.cos(rad)+ly*math.sin(rad),cy-lx*math.sin(rad)+ly*math.cos(rad))
        hand=lerp(grip,(grip[0]-39,grip[1]+32),ease(t,2.02,2.75))
        forearm(pic,(hand[0]-96,hand[1]+64),hand,skin,'#635b54')
    elif shot=='basin':
        # The photograph supplies the rim; restore its front strip AFTER drawing hands.
        for i in (0,1):
            enter=ease(t,.1,.7)*(1-ease(t,2.3,2.9))
            target=(248+i*19+7*math.sin(t*12+i)*enter,296+17*enter)
            forearm(pic,(143+i*23,198),target,skin,'#74847d')
        pic.paste(base.crop((205,314,320,325)),(205,314))
    elif shot=='tin':
        tin=prop(239,222);brush=prop(237,97)
        at=(360,254);pic.alpha_composite(tin,at)
        tx,ty=at
        x=tx+61+20*u;y=ty+round(tin.height*.70)-round(brush.height*.78)-round((1-u)*80)
        pic.alpha_composite(brush,(round(x),round(y)))
        # Only opaque pixels of the front lip cover the descending brush.
        cut=round(tin.height*.74)
        pic.alpha_composite(tin.crop((0,cut,tin.width,tin.height)),(tx,ty+cut))
        hand=lerp((x+10,y+8),(x-42,y-19),ease(t,2,2.8))
        forearm(pic,(hand[0]-70,hand[1]-31),hand,'#867a6a','#726a5f')
    else:
        # End the reach short of the painted spout, then drop the hand towards shorts.
        peak=(478,307)
        hand=lerp((655,411),peak,ease(t,.18,1.3))
        hand=lerp(hand,(615,493),ease(t,1.75,2.7))
        forearm(pic,(668,440),hand,skin,'#86745e')
    return pic.convert('RGB')


if __name__=='__main__':
    output=ROOT/'out/motion-tests/episode-prop-cues.mp4'
    output.parent.mkdir(parents=True,exist_ok=True)
    with subprocess.Popen(['ffmpeg','-loglevel','error','-y','-f','rawvideo','-pix_fmt','rgb24',
                           '-s','960x540','-r','24','-i','-','-c:v','libx264','-pix_fmt','yuv420p',
                           '-movflags','+faststart',str(output)],stdin=subprocess.PIPE) as proc:
        for shot in SHOTS:
            for i in range(72):
                proc.stdin.write(frame(shot,i/24).tobytes())
        proc.stdin.close()
        if proc.wait():
            raise RuntimeError('Prop cue render failed')
