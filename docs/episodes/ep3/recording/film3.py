# python3 film3.py OUT.mp4 : the listen-through. One rough picture per moment, who is talking and what they say, voices + light sound
import sys,os,subprocess,json,textwrap,hashlib
from PIL import Image,ImageDraw,ImageFont,ImageEnhance,ImageFilter
import plan3
W,H=1280,720;K='/home/claude/w/kit/art/';F=lambda s,b=1:ImageFont.truetype(K+f'kalam-latin-{700 if b else 400}-normal.ttf',s);T=lambda s:ImageFont.truetype(K+'im-fell-french-canon-sc.ttf',s)
NAME=dict(mate='MATE',jay='JAYDEN',des='DES',craig='CRAIG',mary='MARY',moala='DOCTOR MOALA',bev='BEV',kev='KEVIN',boy='BOY',maid='MAID',soper='GEORGE SOPER',boss='BOSS',cleaner='CLEANER',porter='PORTER')
COL=dict(mate='#ffd27a',jay='#9cc7ff',des='#ffb37a',craig='#ff9a4d',mary='#ffffff',moala='#8fe0a8',bev='#ffb3d1',kev='#e8e2b0')
SCN=['Peaches','Saturday','Two weeks later','Handles','Four bowls','Dessert','The lodger','Telling her','The back step','Two a day','The door','The island','The box','Home']
ALIAS={'faces':'verandah','door-des':'girl-stairs','board-roast':'hall-table','jay-bowl':'club-hall'}
BC={}
def crop(im,x,y,w):  # part of a picture, 16:9
    s=im.width;return im.crop((int(x*s),int(y*im.height),int((x+w)*s),int((y+w)*im.height))).resize((W,H),Image.LANCZOS)
def board(ice):
    im=Image.new('RGB',(W,H),'#c9a36a');d=ImageDraw.Draw(im);d.rectangle((90,40,1190,600),fill='#6b4423');d.rectangle((110,60,1170,580),fill='#23503c');f=F(54);c='#f3f1e4'
    d.text((640,110),'THE LUNCH',font=F(40),fill='#cfe3d3',anchor='mm')
    d.text((560,185),'SICK',font=f,fill=c,anchor='mm');d.text((900,185),'NOT SICK',font=f,fill=c,anchor='mm');d.line((150,230,1130,230),fill=c,width=4)
    if not ice:
        d.text((150,300),'HAD THE ROAST',font=F(44),fill=c,anchor='lm');d.text((560,300),'?',font=f,fill=c,anchor='mm');d.text((900,300),'?',font=f,fill=c,anchor='mm')
    else:
        d.text((140,320),'ICE CREAM',font=F(46),fill=c,anchor='lm');d.text((560,320),'12',font=F(84),fill='#ffd27a',anchor='mm');d.text((900,320),'the rest',font=F(38,0),fill=c,anchor='mm')
        d.text((140,470),'NO ICE CREAM',font=F(46),fill=c,anchor='lm');d.text((560,470),'0',font=F(100),fill='#ffd27a',anchor='mm');d.text((900,445),'BEV, a scone',font=F(38,0),fill=c,anchor='mm');d.text((900,500),'DES, a tooth',font=F(38,0),fill=c,anchor='mm')
    return im
def base(p,sub):
    if (p,sub) in BC:return BC[p,sub]
    q=ALIAS.get(p,p)
    if p=='black':im=Image.new('RGB',(W,H),'black')
    elif p=='title':
        im=base('verandah',0).copy().filter(ImageFilter.GaussianBlur(9));im=ImageEnhance.Brightness(im).enhance(.45);d=ImageDraw.Draw(im);d.text((640,300),'The Cook Who',font=T(92),fill='#fff3dc',anchor='mm');d.text((640,400),'Never Got Sick',font=T(92),fill='#fff3dc',anchor='mm')
    elif p=='card':
        im=Image.new('RGB',(W,H),'black');d=ImageDraw.Draw(im);
        for i,s in enumerate(['The tablets were our idea.','The first drug that cured typhoid came in 1948.','Mary Mallon died in 1938.']):d.text((640,280+70*i),s,font=F(40),fill='#fff3dc',anchor='mm')
    elif p=='board-ice':im=board(1)
    elif p=='board-roast':im=board(0)
    else:
        f=f'art/{q}.png'
        if os.path.exists(f):
            im=Image.open(f).convert('RGB').resize((W,H),Image.LANCZOS)
        else:
            im=Image.new('RGB',(W,H),'#e8dcc4');d=ImageDraw.Draw(im);d.text((640,300),q.replace('-',' '),font=F(40),fill='#9b8a68',anchor='mm')
    BC[p,sub]=im;return im
def wrap(d,s,f,w):
    o=[];l=''
    for q in s.split():
        if d.textlength((l+' '+q).strip(),font=f)>w:o.append(l);l=q
        else:l=(l+' '+q).strip()
    return o+[l]
STAMP={'verandah':'Long Island, 1906','girl-stairs':'New York, February 1907','club-kitchen':'Gumbowie, 2026','ambulance':'New York, 1907','sloane':'Hospital kitchen, New York, 1915','cottage-late':'The island, 1930s','locker':'1938','box':'1938','yard-end':'Gumbowie, 2026'}
def card(p,sub,who,tx,n):
    k=hashlib.md5(json.dumps([p,sub,who,tx,n]).encode()).hexdigest()[:12];f=f'cards/{k}.png'
    if p in('title','card') :who=tx=None
    im=base(p,sub).copy();d=ImageDraw.Draw(im,'RGBA')
    if n and p not in('black','title','card'):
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
    for ni,n in enumerate(plan3.SC,1):
        L,B,P,e=plan3.plan(n);cut=sorted({0,e}|{p[0] for p in P}|{max(0,l[4]) for l in L}|{b[0] for b in B});ev=[]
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
