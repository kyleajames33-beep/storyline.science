# python3 film4.py OUT.mp4 : the listen-through. One rough picture per moment, who is talking and what they say, voices + light sound
import sys,os,subprocess,json,textwrap,hashlib
from PIL import Image,ImageDraw,ImageFont,ImageEnhance,ImageFilter
import plan4
W,H=1280,720;K='/home/claude/w/kit/art/';F=lambda s,b=1:ImageFont.truetype(K+f'kalam-latin-{700 if b else 400}-normal.ttf',s);T=lambda s:ImageFont.truetype(K+'im-fell-french-canon-sc.ttf',s)
NAME=dict(mate='MATE',jay='JAYDEN',des='DES',moala='DOCTOR MOALA',jenner='DOCTOR JENNER',james='JAMES',james30='JAMES, thirty',sarah='SARAH',tilly='TILLY',woman='LONDON WOMAN')
COL=dict(mate='#ffd27a',jay='#9cc7ff',des='#ffb37a',moala='#8fe0a8',jenner='#b9c8ff',james='#ffe08a',james30='#ffe08a',sarah='#ffb3d1',tilly='#a8e4ff',woman='#c8e6b0')
SCN=['A healthy boy','The needle line','Righto','Any allergies','Blossom','The stable','The dare','The other team','May I','Counting','Wrong door','Two at a time','Roses','The last one','Home','After the cards']
ALIAS={}
BC={}
def crop(im,x,y,w):  # part of a picture, 16:9
    s=im.width;return im.crop((int(x*s),int(y*im.height),int((x+w)*s),int((y+w)*im.height))).resize((W,H),Image.LANCZOS)
CARD=dict(card1=['Vaccination wiped out smallpox.','It was declared gone in 1980.','','A farmer called Benjamin Jesty tried cowpox','22 years before Jenner, on his wife and two','of his sons, with a stocking needle.'],card2=['Jenner wrote, "I selected a healthy boy,','about eight years old."','He never said whether he asked him.','','All the asking is ours,','and so is James saying no.'])
FEET=(.565,.69,.24)
def cow(d,x,y,s,c='#3a3a3a',w=5):
    # James's cow: five legs, one of them's the tail
    P=lambda q:[(x+s*a,y+s*b) for a,b in q]
    d.line(P([(0,0),(.1,-.32),(.5,-.38),(1.0,-.34),(1.12,0),(.98,.2),(.5,.24),(.1,.18),(0,0)]),fill=c,width=w,joint='curve')
    for a in(.16,.34,.72,.92):d.line(P([(a,.2),(a+.02,.42),(a-.01,.62)]),fill=c,width=w,joint='curve')
    d.line(P([(1.1,-.08),(1.26,.2),(1.24,.62)]),fill=c,width=w,joint='curve')
    d.ellipse([x-s*.36,y-s*.42,x+s*.02,y-s*.06],outline=c,width=w);d.line(P([(-.3,-.4),(-.36,-.56)]),fill=c,width=w);d.line(P([(-.06,-.4),(0,-.56)]),fill=c,width=w)
    for a in(-.24,-.12):d.ellipse([x+s*a-4,y-s*.28-4,x+s*a+4,y-s*.28+4],fill=c)
    d.line(P([(-.26,-.14),(-.16,-.11),(-.07,-.15)]),fill=c,width=w-1)
def paper(k):
    im=Image.new('RGB',(W,H),'#a9793f');d=ImageDraw.Draw(im);d.polygon([(190,40),(1100,30),(1110,690),(180,700)],fill='#fbf7ea',outline='#1b1510');G='#e6dfcb'
    for q in range(5):d.line((190+182*(q+.5),36,185+182*(q+.5),696),fill=G,width=3)
    for q in range(3):d.line((190,150+180*q,1105,148+180*q),fill=G,width=3)
    if k=='front':
        d.text((250,120),'PARENT OR GUARDIAN SIGN HERE',font=F(36),fill='#333',anchor='lm');d.line((250,250,900,250),fill='#333',width=4);d.text((290,215),'S. Moala',font=F(64),fill='#23408e',anchor='lm')
    else:
        d.line((260,430,980,422),fill='#4a4a4a',width=6);cow(d,520,300,210)
        if k=='two':d.line((270,620,970,628),fill='#4a4a4a',width=6)
    return im
PAPER={'hall-late':[(642,428),(872,430),(908,528),(578,528)],'hand-tilly':[(490,612),(778,614),(834,720),(408,720)]}
def laypaper(im,q):
    import numpy as np
    q=[(a*W/1296,b*H/729) for a,b in q];src=[(190,40),(1100,30),(1110,690),(180,700)];A=[];b=[]
    for (x,y),(u,v) in zip(q,src):A+=[[x,y,1,0,0,0,-u*x,-u*y],[0,0,0,x,y,1,-v*x,-v*y]];b+=[u,v]
    c=np.linalg.solve(np.array(A,float),np.array(b,float));p=paper('two').resize((W,H));w=p.transform((W,H),Image.PERSPECTIVE,list(c),Image.BICUBIC);m=Image.new('L',(W*2,H*2),0);ImageDraw.Draw(m).polygon([(a*2,b*2) for a,b in q],fill=255);m=m.resize((W,H));im=im.copy();im.paste(w,(0,0),m);ImageDraw.Draw(im).line(q+[q[0]],fill='#3a2a1a',width=3);return im
def note():
    im=Image.new('RGB',(W,H),'#6b4a2a');d=ImageDraw.Draw(im);d.rounded_rectangle((170,30,1110,700),16,fill='#f7efd8',outline='#1b1510',width=6)
    for q in range(9):d.line((210,110+62*q,1070,110+62*q),fill='#d9cfb4',width=2)
    d.text((230,140),'WHAT IF YOU ARE NOT PEOPLE?',font=F(44),fill='#2e2a24',anchor='lm');d.text((230,215),"THEN YOU'RE FINE ?",font=F(44),fill='#2e2a24',anchor='lm');d.rectangle((230,430,1050,650),outline='#2e2a24',width=5);d.text((250,400),'RECOMMENDATION',font=F(34),fill='#2e2a24',anchor='lm');return im
def base(p,sub):
    if (p,sub) in BC:return BC[p,sub]
    q=ALIAS.get(p,p)
    if p=='black':im=Image.new('RGB',(W,H),'black')
    elif p=='title':
        im=base('hut-cold',0).copy().filter(ImageFilter.GaussianBlur(9));im=ImageEnhance.Brightness(im).enhance(.45);d=ImageDraw.Draw(im);d.text((640,300),'The Boy',font=T(96),fill='#fff3dc',anchor='mm');d.text((640,405),'Nobody Asked',font=T(96),fill='#fff3dc',anchor='mm')
    elif p in('card1','card2'):
        im=Image.new('RGB',(W,H),'black');d=ImageDraw.Draw(im);Q=CARD[p]
        for i,s in enumerate(Q):d.text((640,360-34*len(Q)+68*i+34),s,font=F(38),fill='#fff3dc',anchor='mm')
    elif p=='form-line':im=paper('front')
    elif p=='cow-line':im=paper('one')
    elif p=='cow-line2':im=paper('two')
    elif p=='notebook':im=note()
    elif p=='lane':im=crop(Image.open('art/lane.png').convert('RGB'),.27,.1,.55)
    elif p=='cut2':im=crop(base('cut',0),.33,.0,.62)
    elif p=='feet':im=crop(base('lick',0),*FEET)
    else:
        f=f'art/{q}.png'
        if os.path.exists(f):
            im=Image.open(f).convert('RGB').resize((W,H),Image.LANCZOS)
        else:
            im=Image.new('RGB',(W,H),'#e8dcc4');d=ImageDraw.Draw(im);d.text((640,300),q.replace('-',' '),font=F(40),fill='#9b8a68',anchor='mm')
    if p in PAPER:im=laypaper(im,PAPER[p])
    BC[p,sub]=im;return im
def wrap(d,s,f,w):
    o=[];l=''
    for q in s.split():
        if d.textlength((l+' '+q).strip(),font=f)>w:o.append(l);l=q
        else:l=(l+' '+q).strip()
    return o+[l]
STAMP={'hut-cold':'Berkeley, England, 1796','line':'Gumbowie, Australia, 2026','bed':'Day nine','tree':'Day forty-eight','letter':'One year later','london':'London, 1802','ship':'The Atlantic, 1803','roses':'Berkeley, years later'}
def card(p,sub,who,tx,n):
    k=hashlib.md5(json.dumps([p,sub,who,tx,n]).encode()).hexdigest()[:12];f=f'cards/{k}.png'
    if p in('title','card1','card2') :who=tx=None
    im=base(p,sub).copy();d=ImageDraw.Draw(im,'RGBA')
    if n and p not in('black','title','card1','card2'):
        s=f'{n}. {SCN[n-1]}';w=d.textlength(s,font=F(24));d.rounded_rectangle((16,12,36+w,50),9,fill=(20,14,10,170));d.text((26,31),s,font=F(24),fill='#ffe9c4',anchor='lm')
    if p in STAMP:
        t=STAMP[p];w=d.textlength(t,font=F(40));d.rounded_rectangle((W-w-62,14,W-18,74),10,fill=(20,14,10,190));d.text((W-40,45),t,font=F(40),fill='#ffd27a',anchor='rm')
    if tx:
        ft=F(38) if who else F(29,0);L=wrap(d,tx,ft,1160);lh=48 if who else 37;h=lh*len(L)+(44 if who else 0)+26;y=H-h;d.rectangle((0,y,W,H),fill=(16,11,8,205));y+=12
        if who:d.text((60,y+18),NAME[who],font=F(27),fill=COL.get(who,'#d9cdbb'),anchor='lm');y+=42
        for l in L:d.text((60,y+lh/2-2),l,font=ft,fill='#ffffff' if who else '#e9dcc3',anchor='lm');y+=lh
    im.save(f,compress_level=1);return f
def main(out):
    J=[];wavs=[];off=0
    for ni,n in enumerate(plan4.SC,1):
        L,B,P,e=plan4.plan(n);cut=sorted({0,e}|{p[0] for p in P}|{max(0,l[4]) for l in L}|{b[0] for b in B});ev=[]
        for a,b in zip(cut,cut[1:]):
            if b-a<.02:continue
            m=a+.01;p=[q[1] for q in P if q[0]<=m][-1];who=tx=None
            for l in L:
                if l[4]<=m:lt=l
            cand=[(l[4],l[0],l[5]) for l in L if l[4]<=m]+[(q[0],None,q[2]) for q in B if q[0]<=m];t0,who,tx=max(cand,key=lambda c:c[0]) if cand else (0,None,None)
            pt=max(q[0] for q in P if q[0]<=m)
            if t0<pt-.01:who=tx=None
            ev.append([a,b,p,who,tx])
        for a,b,p,who,tx in ev:J.append((card(p,0,who,tx,ni),b-a))
        wavs.append(f'pre{n}.wav')
    open('cards/list.txt','w').write(''.join(f"file '{os.path.abspath(f)}'\nduration {d:.4f}\n" for f,d in J)+f"file '{os.path.abspath(J[-1][0])}'\n");open('cards/w.txt','w').write(''.join(f"file '{os.path.abspath(w)}'\n" for w in wavs))
    subprocess.run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i','cards/w.txt','-c','copy','cards/all.wav'],check=True)
    r=subprocess.run(['ffmpeg','-hide_banner','-i','cards/all.wav','-af','loudnorm=I=-16.5:TP=-1.5:print_format=json','-f','null','-'],capture_output=True,text=True).stderr;q=json.loads(r[r.rindex('{'):]);g=-16.5-float(q['input_i']);print('loudness',q['input_i'],'gain',round(g,1))
    subprocess.run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i','cards/list.txt','-i','cards/all.wav','-map','0:v','-map','1:a','-vf','fps=25,format=yuv420p','-af',f'volume={g}dB,alimiter=limit=.72:level=false','-c:v','libx264','-preset','veryfast','-crf','21','-tune','stillimage','-g','100','-c:a','aac','-b:a','160k','-movflags','+faststart','-shortest','cards/tmp.mp4'],check=True);os.replace('cards/tmp.mp4',out)
    print(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration,size','-of','csv=p=0',out],capture_output=True,text=True).stdout)
if __name__=='__main__':main(sys.argv[1])
