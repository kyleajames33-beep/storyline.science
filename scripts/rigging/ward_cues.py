"""Morgue, fever and gate mechanism studies. Plays as three isolated cues."""
import math
import subprocess
from functools import lru_cache
from PIL import Image,ImageDraw,ImageOps
from crew_cues import pose,puppet,COLORS
from inserts import ROOT,SIZE,plate,prop
from puppet import ease,elbow,lerp,segment



def doctor(pic,name,t):
    letter=name=='Semmelweis'
    origin=(485,370)
    b,p=pose(name,origin,1.65,{'head':10*ease(t,.55,1.5),'farElbow':53})
    sh=p['nearShoulder']
    if letter:
        anchor=p['farGrip']; sheet=prop(234,81)
        at=(round(anchor[0]-7),round(anchor[1]-47))
        target=lerp((at[0]+64,at[1]+40),(sh[0]+28,sh[1]+59),ease(t,1.25,2.4))
    else:
        wipe=ease(t,.65,1.4)
        target=lerp((sh[0]+53,sh[1]-8),(origin[0]+4,origin[1]-27),wipe)
        target=(target[0]+19*ease(t,1.5,2.2),target[1]+17*ease(t,1.5,2.2))
    p['nearElbow']=elbow(sh,target,55,54,1)
    p['nearWrist']=target;p['nearGrip']=(target[0]+4,target[1])
    # A coat panel behind the hand makes the wipe readable in silhouette.
    d=ImageDraw.Draw(pic);x,y=origin
    d.polygon([(x-29,y-63),(x+22,y-64),(x+35,y+23),(x-30,y+23)],fill='#71796f')
    # Use the shared human draw order with the doctor's own proxy colour.
    puppet(pic,name,b,p,1.65)
    if letter:
        pic.alpha_composite(sheet,at)
        segment(pic,p['farWrist'],p['farGrip'],8,COLORS[name])
        segment(pic,p['nearWrist'],p['nearGrip'],7,COLORS[name])


@lru_cache
def gate_parts():
    base=plate('gates')
    # Hinges and threshold belong to the photographed piers. Recover two leaves
    # from the closed position, then use a separate exterior behind their opening.
    box=(227,75,752,430)
    back=base.copy()
    street=ImageOps.fit(plate('vienna-street-leaving'),(box[2]-box[0],box[3]-box[1]))
    shade=Image.new('RGBA',street.size,(20,29,41,145));street.alpha_composite(shade)
    arch=Image.new('L',street.size)
    ImageDraw.Draw(arch).polygon([(0,48),(100,15),(265,0),(410,16),(525,48),(525,355),(0,355)],fill=255)
    back.paste(street,box[:2],arch)
    leaves=[]
    for l,r in [(227,486),(486,752)]:
        chunk=base.crop((l,75,r,430));grey=ImageOps.grayscale(chunk)
        # Extract iron in the foreground while keeping space between the bars.
        alpha=grey.point(lambda value:max(0,min(255,(66-value)*9)))
        chunk.putalpha(alpha);leaves.append(chunk)
    return back,leaves


def gates(t):
    base,leaves=gate_parts();pic=base.copy()
    u=ease(t,.15,2.4)
    for im,x,right in [(leaves[0],227,False),(leaves[1],752,True)]:
        w=round(im.width*(.25+.75*u))
        pic.alpha_composite(im.resize((w,im.height),Image.Resampling.LANCZOS),(x-w if right else x,75))
    # Land exactly on the original approved closed gate for the final hold.
    return Image.blend(pic,plate('gates'),ease(t,2.15,2.4))


def frame(cue,t):
    if cue=='gates':
        return gates(t).convert('RGB')
    pic=plate('morgue' if cue=='Kolletschka' else 'stairwell-up').copy()
    doctor(pic,cue,t)
    return pic.convert('RGB')


if __name__=='__main__':
    path=ROOT/'out/motion-tests/ward-and-gates.mp4'
    path.parent.mkdir(parents=True,exist_ok=True)
    with subprocess.Popen(['ffmpeg','-loglevel','error','-y','-f','rawvideo','-pix_fmt','rgb24',
                           '-s','960x540','-r','24','-i','-','-c:v','libx264','-pix_fmt','yuv420p',
                           '-movflags','+faststart',str(path)],stdin=subprocess.PIPE) as proc:
        for cue in ('Kolletschka','Semmelweis','gates'):
            for i in range(72):
                proc.stdin.write(frame(cue,i/24).tobytes())
        proc.stdin.close()
        if proc.wait():
            raise RuntimeError('Ward render failed')
