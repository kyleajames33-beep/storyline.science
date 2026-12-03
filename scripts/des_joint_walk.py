"""Render an articulated walk study from the approved three-quarter Des drawing."""
import argparse
import math
import subprocess
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parents[1]
FPS = 24
# Coordinates in the middle figure of the 1536 x 1024 style frame.
OUTLINES = {
    "head": [(621,0),(974,0),(974,246),(863,247),(834,251),(804,275),(745,246),(730,220),(626,215)],
    "shirt": [(744,211),(805,252),(833,221),(865,249),(876,283),(897,361),(875,406),(872,487),(731,489),(720,446),(719,399),(696,363),(682,289)],
    "shorts": [(755,477),(866,477),(874,505),(872,549),(875,607),(850,617),(805,620),(797,615),(773,621),(738,614),(738,602),(742,554),(737,538)],
    "nearSleeve": [(677,276),(710,269),(744,293),(748,346),(733,394),(716,419),(648,395),(648,372)],
    "farSleeve": [(842,272),(868,265),(883,287),(901,374),(900,407),(875,411),(860,380)],
    "nearUpper": [(676,384),(731,404),(720,438),(717,467),(710,487),(664,490),(653,452),(654,439)],
    "nearFore": [(656,451),(715,451),(716,501),(719,547),(721,562),(678,571),(672,547),(661,504)],
    "nearHand": [(675,544),(715,544),(731,562),(740,584),(741,606),(749,623),(741,638),(728,638),(735,655),(723,673),(701,674),(674,652),(666,629),(666,604)],
    "farUpper": [(875,402),(900,398),(903,438),(909,469),(907,498),(877,498),(873,466)],
    "farFore": [(877,464),(909,464),(912,511),(922,549),(925,570),(886,577),(887,547),(877,522)],
    "farHand": [(885,550),(915,550),(925,580),(931,608),(919,646),(899,661),(876,648),(880,616),(872,607)],
    "nearThigh": [(753,608),(804,611),(789,652),(780,685),(777,701),(766,718),(732,712),(737,673)],
    "nearShin": [(734,684),(781,686),(774,715),(762,731),(746,820),(756,821),(757,846),(750,875),(701,875),(697,848),(697,823),(713,817),(716,756)],
    "nearBoot": [(698,859),(751,860),(755,886),(754,904),(765,925),(778,936),(793,939),(806,951),(812,970),(811,988),(800,994),(744,995),(728,989),(705,988),(687,982),(685,961),(692,944),(698,914)],
    "farThigh": [(813,605),(861,608),(852,643),(846,681),(850,698),(840,719),(814,718),(807,701),(809,667)],
    "farShin": [(811,686),(851,686),(849,719),(836,740),(836,817),(849,822),(849,846),(846,868),(799,871),(794,849),(790,823),(806,815),(805,754)],
    "farBoot": [(798,859),(852,853),(859,866),(859,900),(868,915),(884,926),(897,930),(918,927),(936,938),(944,951),(951,962),(951,977),(937,983),(883,986),(861,981),(814,981),(809,955),(795,937),(789,930),(795,905)],
}
JOINTS = {
    "near": ((772,590),(754,700),(726,865),(707,315),(684,469),(697,554)),
    "far": ((834,590),(828,700),(820,865),(864,315),(900,481),(900,564)),
}


def cut(source, polygon):
    mask = Image.new("L", source.size)
    ImageDraw.Draw(mask).polygon(polygon, fill=255)
    mask = Image.fromarray(np.minimum(np.asarray(mask), np.asarray(source.getchannel("A"))))
    box = mask.getbbox()
    part = source.crop(box)
    part.putalpha(mask.crop(box))
    return part, np.array(box[:2])


def rot(angle):
    c, s = math.cos(angle), math.sin(angle)
    return np.array([[c,-s],[s,c]])


def angle(vector):
    return math.atan2(vector[1], vector[0])


def knee_position(hip, ankle, thigh, shin):
    delta = ankle - hip
    d = np.linalg.norm(delta)
    along = (thigh**2 - shin**2 + d**2) / (2*d)
    height = math.sqrt(max(0, thigh**2 - along**2))
    return hip + (along * delta + height * np.array([delta[1],-delta[0]])) / d


def clean_paper_edge(source):
    """Remove the cream matte from the middle Des drawing before cutting its joints."""
    pixels = np.asarray(source)
    red, green, blue, original_alpha = pixels.transpose(2, 0, 1)
    paper = (red > 218) & (green > 176) & (blue > 125)
    # The eye whites share the paper colour on this specific style sheet.
    paper[108:137, 816:845] = False
    paper[104:123, 850:865] = False
    alpha = Image.fromarray(np.where(paper, 0, original_alpha).astype(np.uint8))
    # Pull the exterior boundary one source pixel inside the cream-contaminated rim.
    # Do this before splitting the limbs so internal joint edges remain continuous.
    inset = alpha.filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(0.45))
    result = source.copy()
    result.putalpha(Image.fromarray(np.minimum(np.asarray(inset), np.asarray(alpha))))
    return result


def render(source_path, output):
    src = Image.open(source_path).convert("RGBA")
    src = clean_paper_edge(src)
    parts = {name: cut(src, outline) for name, outline in OUTLINES.items()}
    period, stride, ground = 32, 165, 595
    scale = .55
    width, height = 1280, 720
    plate = Image.open(ROOT/"public/plates/yard-night-crashed.jpg").convert("RGB")
    plate = plate.resize((1664,936), Image.Resampling.LANCZOS)
    output.parent.mkdir(parents=True, exist_ok=True)
    cmd = ["ffmpeg","-loglevel","error","-y","-f","rawvideo","-pix_fmt","rgb24","-s","1280x720",
           "-r",str(FPS),"-i","-","-c:v","libx264","-crf","16","-pix_fmt","yuv420p","-movflags","+faststart",str(output)]
    with subprocess.Popen(cmd, stdin=subprocess.PIPE) as encoder:
        for frame in range(96):
            p = frame / period
            wave = math.tau * p
            scroll = round(p * stride * scale)
            stage = plate.crop((scroll,160,scroll+width,160+height)).convert("RGBA")
            shadow = Image.new("RGBA", stage.size)
            ImageDraw.Draw(shadow).ellipse((550,ground-8,706,ground+12),fill=(30,16,8,100))
            stage.alpha_composite(shadow.filter(ImageFilter.GaussianBlur(9)))

            def place(name, pivot, target, rad=0):
                part, corner = parts[name]
                matrix = rot(rad)
                # Convert the source crop directly to its final posed screen rectangle.
                corners = np.array([[0,0],[part.width,0],[0,part.height],[part.width,part.height]])
                projected = (corners + corner - pivot) @ matrix.T * scale + target
                lo = np.floor(projected.min(axis=0)).astype(int)-1
                hi = np.ceil(projected.max(axis=0)).astype(int)+1
                inv = matrix.T / scale
                offset = inv @ (lo-target) + pivot-corner
                affine = [*inv[0],offset[0],*inv[1],offset[1]]
                img = part.transform(tuple(hi-lo),Image.Transform.AFFINE,affine,Image.Resampling.BICUBIC)
                stage.alpha_composite(img,tuple(lo))

            pelvis = np.array([632.,ground-(982-587)*scale + 1.8*math.sin(2*wave)])
            center = np.array([800,587])
            lean = -.025 + .018*math.cos(wave)
            def body(pt):
                return pelvis + scale * (rot(lean) @ (np.array(pt)-center))
            def leg(side, t):
                hip0,knee0,ankle0 = map(np.array, JOINTS[side][:3])
                hip = body(hip0)
                side_x = 10 if side=="far" else -10
                if t < .5:
                    foot_x, lift = stride*(.25-t), 0
                else:
                    u = 2*t-1
                    foot_x = stride*(-.25 + .5*(u-math.sin(math.tau*u)/math.tau))
                    lift = 30*math.sin(math.pi*u)**1.35
                ankle = np.array([632+side_x+scale*foot_x,ground-scale*((993 if side=="near" else 983)-ankle0[1]+lift)])
                knee = knee_position(hip,ankle,scale*np.linalg.norm(knee0-hip0),scale*np.linalg.norm(ankle0-knee0))
                kx, ky = knee
                ImageDraw.Draw(stage).ellipse((kx-7,ky-8,kx+7,ky+8), fill=(218,143,74,255))
                place(side+"Thigh",hip0,hip,angle(knee-hip)-angle(knee0-hip0))
                place(side+"Shin",knee0,knee,angle(ankle-knee)-angle(ankle0-knee0))
                place(side+"Boot",ankle0,ankle,.105*math.sin(math.tau*(t-.5)*2) if t>=.5 else 0)
            def arm(side, phase):
                shoulder,elbow,wrist = map(np.array, JOINTS[side][3:])
                a = .15*math.cos(phase)
                b = .14*math.cos(phase-.20) - .075
                sh = body(shoulder)
                el = sh + scale*(rot(a) @ (elbow-shoulder))
                wr = el + scale*(rot(b) @ (wrist-elbow))
                place(side+"Hand",wrist,wr,b+.025*math.sin(phase-.30))
                place(side+"Fore",elbow,el,b)
                place(side+"Upper",shoulder,sh,a)
                place(side+"Sleeve",shoulder,sh,a)
            arm("far",wave+math.pi)
            leg("far",(p+.5)%1)
            leg("near",p%1)
            place("shorts",center,pelvis,lean)
            place("shirt",center,pelvis,lean)
            neck = np.array([798,241])
            place("head",neck,body(neck),lean*.3+.012*math.sin(2*wave))
            arm("near",wave)
            encoder.stdin.write(stage.convert("RGB").tobytes())
        encoder.stdin.close()
        if encoder.wait():
            raise RuntimeError("FFmpeg did not finish encoding")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--source", type=Path, default=ROOT/"docs/concepts/des-2d.png")
    parser.add_argument("--output", type=Path, default=ROOT/"out/motion-tests/des-jointed-walk.mp4")
    args = parser.parse_args()
    render(args.source, args.output)
