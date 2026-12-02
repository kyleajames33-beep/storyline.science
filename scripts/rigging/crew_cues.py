"""Four character-specific acting rigs with their photographed/painted scene targets."""
from functools import lru_cache
import math
import subprocess
from PIL import Image, ImageDraw
from cast import evaluate,load_cast
from inserts import ROOT,SIZE,plate,prop
from puppet import ease,elbow,lerp,segment

CAST=load_cast()
CUES={'torch':'yard-night-crashed','perch':'stairwell-up','notebook':'pod-interior','bench':'ward-bedside-morning'}
COLORS={'Des':'#bb9878','Mate':'#91a56c','Beryl':'#c2aca0','Craig':'#aa9d8d','Jayden':'#82b4cf','Semmelweis':'#a89480','Kolletschka':'#a3a69a'}


@lru_cache
def bones_for(name,scale):
    actor=CAST['actors'][name]
    return {k:(p,x*scale,y*scale) for k,(p,x,y) in CAST['skeletons'][actor['skeleton']].items()}


def pose(name,origin,scale,turns):
    bones=bones_for(name,scale)
    return bones,evaluate(bones,origin,turns)


def puppet(pic,name,bones,points,scale):
    d=ImageDraw.Draw(pic)
    for child,(parent,_,_) in bones.items():
        thick=11 if child in ('chest','back','breast','pelvis','neck') else 5
        segment(pic,points[parent],points[child],max(2,round(thick*scale)),COLORS[name])
    if 'head' in points:
        x,y=points['head']; r=(11 if name=='Beryl' else 13)*scale
        d.ellipse((x-r,y-r,x+r,y+r),fill=COLORS[name])
        eye=points.get('eye',(x+5*scale,y-3*scale))
        ex,ey=eye
        d.ellipse((ex-3*scale,ey-2*scale,ex+3*scale,ey+2*scale),fill='#f2e7ca')
        d.ellipse((ex,ey-scale,ex+2*scale,ey+scale),fill='#39332d')


def torch(pic,t):
    bones,points=pose('Des',(242,370),1.6,{'nearElbow':-58,'nearShoulder':-27+9*math.cos(t*1.6)})
    wrist=points['nearWrist']; grip=points['nearGrip']
    target=lerp((525,257),(734,345),ease(t,.3,1.95))
    dx,dy=target[0]-grip[0],target[1]-grip[1];length=math.hypot(dx,dy)
    nx,ny=-dy/length,dx/length
    a=Image.new('RGBA',SIZE);d=ImageDraw.Draw(a)
    d.polygon([grip,(target[0]+nx*49,target[1]+ny*49),(target[0]-nx*49,target[1]-ny*49)],fill=(249,217,135,39))
    pic.alpha_composite(a)
    puppet(pic,'Des',bones,points,1.6)
    tip=(grip[0]+dx/length*17,grip[1]+dy/length*17)
    segment(pic,wrist,grip,11,'#524c40');segment(pic,grip,tip,11,'#ac9361')
    mate,pts=pose('Mate',(732,385),.72,{'head':-12*ease(t,2,2.4)})
    puppet(pic,'Mate',mate,pts,.72)


def perch(pic,t):
    launch=ease(t,1.4,2.85);prep=ease(t,.6,1.26)*(1-ease(t,1.3,1.65))
    bones,points=pose('Beryl',(0,0),1.4,{'breast':10*prep,'nearLeg':-24*prep,'farWing':-25*prep,
                        'nearWing':-42*launch*math.sin(t*12),'nearWingtip':-34*launch,'head':-17*prep})
    rail=(300,247)
    toe=points['nearToe']
    points={k:(x-toe[0]+rail[0]+311*launch,y-toe[1]+rail[1]-162*launch) for k,(x,y) in points.items()}
    puppet(pic,'Beryl',bones,points,1.4)
    # Near toes wrap back above this sloping face of the existing stair rail.
    base=plate(CUES['perch'])
    d=Image.new('L',SIZE);ImageDraw.Draw(d).polygon([(275,273),(320,224),(322,228),(278,277)],fill=255)
    pic.paste(base,(0,0),d)
    segment(pic,points['nearClaw'],points['nearToe'],4,'#775d4a')


def notebook(pic,t):
    bones,points=pose('Mate',(450,374),1.55,{'nearElbow':-67,'farElbow':60,'stem':5*math.sin(t*2)})
    hold=points['farGrip']; art=prop(244,97)
    corner=(round(hold[0]-17),round(hold[1]-31))
    tip=(corner[0]+57+12*ease(t,.7,1.6),corner[1]+27-5*ease(t,.7,1.6))
    wrist=(tip[0]+18,tip[1]-19)
    shoulder=points['nearShoulder']
    points['nearElbow']=elbow(shoulder,wrist,42,41,-1)
    points['nearWrist']=wrist;points['nearGrip']=(wrist[0]-3,wrist[1]+5)
    puppet(pic,'Mate',bones,points,1.55)
    pic.alpha_composite(art,corner)
    segment(pic,points['nearGrip'],tip,3,'#463b2c')
    segment(pic,points['nearWrist'],points['nearGrip'],6,COLORS['Mate'])


def bench(pic,t):
    d=ImageDraw.Draw(pic)
    d.polygon([(284,373),(674,373),(693,388),(275,388)],fill='#765239')
    for x in (310,657):d.rectangle((x,387,x+12,451),fill='#563d2b')
    settle=ease(t,1.7,2.75)
    c,cp=pose('Craig',(588+25*ease(t,1.4,2.13),370),1.45,{'neck':-3})
    puppet(pic,'Craig',c,cp,1.45)
    j,jp=pose('Jayden',(452+15*settle,351+20*settle),1.34,{'nearShoulder':-16,'nearElbow':-58})
    # Offer into the visible gap. Craig never moves a paw towards the hand.
    aim=lerp(jp['nearGrip'],(535,337),ease(t,.25,.9)*(1-ease(t,1.43,2.15)))
    sh=jp['nearShoulder'];jp['nearElbow']=elbow(sh,aim,47,48,1)
    jp['nearWrist']=aim;jp['nearGrip']=(aim[0]+3,aim[1])
    for side,fx in [('far',428),('near',484)]:
        hip=jp[side+'Hip'];foot=(fx,427)
        jp[side+'Knee']=elbow(hip,foot,48,46,-1)
        jp[side+'Ankle']=foot;jp[side+'Toe']=(fx+12,429)
    puppet(pic,'Jayden',j,jp,1.34)


def frame(name,t):
    pic=plate(CUES[name]).copy()
    {'torch':torch,'perch':perch,'notebook':notebook,'bench':bench}[name](pic,t)
    return pic.convert('RGB')


if __name__=='__main__':
    output=ROOT/'out/motion-tests/crew-contact-cues.mp4'
    output.parent.mkdir(parents=True,exist_ok=True)
    with subprocess.Popen(['ffmpeg','-loglevel','error','-y','-f','rawvideo','-pix_fmt','rgb24',
                           '-s','960x540','-r','24','-i','-','-c:v','libx264','-pix_fmt','yuv420p',
                           '-movflags','+faststart',str(output)],stdin=subprocess.PIPE) as proc:
        for name in CUES:
            for i in range(72):
                proc.stdin.write(frame(name,i/24).tobytes())
        proc.stdin.close()
        if proc.wait():
            raise RuntimeError('Crew render failed')
