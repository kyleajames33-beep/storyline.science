# the worst events as a slow reel with their times: python3 glitch_reel.py VIDEO SHEETDIR/events.json EVENTS.json OUT.mp4 N
import cv2,json,sys,re,subprocess,numpy as np
v,ev,raw,out,N=sys.argv[1:5]+[int(sys.argv[5])];M=json.load(open(ev));R=json.load(open(raw));c=cv2.VideoCapture(v)
bad=lambda m:'jayrun' in ' '.join(m['what']) or 'bisc' in ' '.join(m['what']) or m['T'] in(426.96,426.92) or ('pop' in m['what'][0] and 'jennerfall' not in ' '.join(m['what'])) or ('jaypot armF' in ' '.join(m['what']))
M=[m for m in M if not bad(m)];M.sort(key=lambda m:-(m['d'][1]-.55*max(m['d'][0],m['d'][2])));M=sorted(M[:N],key=lambda m:m['T'])
p=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s','1280x720','-r','24','-i','-','-c:v','libx264','-preset','medium','-crf','20','-pix_fmt','yuv420p','-movflags','+faststart',out],stdin=subprocess.PIPE)
for n,m in enumerate(M,1):
    E=[e for e in R if e['sc']==m['sc'] and abs(e['T']-m['T'])<.11];f=int(round(m['T']*24));b=[min(e['box'][0] for e in E),min(e['box'][1] for e in E),max(e['box'][2] for e in E),max(e['box'][3] for e in E)]
    w=float(np.clip(max((b[2]-b[0])*1.9,(b[3]-b[1])*1.9*16/9,760),0,1920));h=w*9/16;cx=(max(0,b[0])+min(1920,b[2]))/2;cy=(max(0,b[1])+min(1080,b[3]))/2;x0=int(np.clip(cx-w/2,0,1920-w));y0=int(np.clip(cy-h/2,0,1080-h))
    w_=' '.join(m['what']);kind='head flips' if re.search('[Hh]ead',w_) else 'person exchanged' if 'pop' in w_ else 'hand leaps' if 'jump' in w_ else 'foot slides' if 'slide' in w_ else 'arm exchanged'
    c.set(1,max(0,f-5))
    for j in range(-5,6):
        ok,im=c.read()
        if not ok:break
        q=cv2.resize(im[y0:int(y0+h),x0:int(x0+w)],(1280,720),interpolation=cv2.INTER_AREA);cv2.rectangle(q,(0,0),(620,58),(20,20,20),-1);cv2.putText(q,f"{n}/{len(M)}   {int(m['T']//60)}:{m['T']%60:04.1f}   {kind}",(18,40),cv2.FONT_HERSHEY_SIMPLEX,1.0,(255,255,255),2,cv2.LINE_AA)
        if j in(0,1):cv2.rectangle(q,(3,3),(1276,716),(40,40,255),7)
        for _ in range(7 if j in(-1,0) else 4):p.stdin.write(q.tobytes())
p.stdin.close();p.wait();print(len(M),[f"{int(m['T']//60)}:{m['T']%60:04.1f}" for m in M])
