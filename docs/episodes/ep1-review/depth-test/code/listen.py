"""episode 1 listen-through: the animated opening, then scenes 3 to 12 as voices with captions of what we will see"""
import re,json,subprocess,numpy as np,soundfile as sf,cv2,textwrap
from PIL import Image,ImageDraw,ImageFont
SR=48000;nz=lambda v:re.sub(r'[^a-z0-9]','',v.lower());O=json.load(open('aud2/lines.json'))
PK=dict(des1='b',jay1='b',semm1='b',semm2='b',semm3='b',klein='b',mate1='b',anna1='a',nurse1='a',jay2='a',semm4='a',des2='a',herv='a',past='a',priest='a',student='a',semm5='a',des3='a')
ALT={('jay1',5):'b',('semm5',4):'b',('jay2',1):'b',('jay2',10):'b'}
CH={}
for n,v in O.items():
    b=n[:-1]
    for i,l in enumerate(v):
        if ALT.get((b,i),PK[b])==n[-1]:CH.setdefault(nz(l['t']),[]).append((b,i,f'aud2/{n}.mp3',l['a'],l['b']))
WHO=dict(DES='des',JAYDEN='jay',SEMMELWEIS='semm',MATE='mate',ANNA='anna',NURSE='nurse',PRIEST='priest',STUDENT='student',KLEIN='klein',HERVIEUX='herv',PASTEUR='past')
RT={'noididnt':('semm5',0),'nobody':('semm5',1),'inevermissedamorning':('semm5',2),'thatitwasus':('semm5',4),'mm':('des3',0)};cnt={}
def get(w,t):
    k=nz(t);c=[q for q in CH.get(k,[]) if q[0].startswith(WHO[w])]
    if k in RT:c=[q for v in CH.values() for q in v if q[:2]==RT[k]]
    elif len(c)>1:
        c=sorted([q for q in c if q[0]!='semm5'] or c);j=cnt.get((w,k),0);cnt[(w,k)]=j+1;c=[c[min(j,len(c)-1)]]
    return c[0][2:] if c else None
def script():
    s=open('/home/claude/w/des-and-mate/docs/ep1/v18/script-v18.md').read();s=s[s.index('## 3.'):];E=[]
    for l in s.splitlines():
        l=l.strip()
        if l.startswith('## '):E.append(('scene',l[3:],''))
        elif l.startswith('*'):E.append(('act',l.strip('*'),''))
        elif (m:=re.match(r'^([A-Z]+)( \([^)]*\))?: (.*)$',l)):E.append(('line',m[1]+(m[2] or ''),m[3]))
    return E
if __name__=='__main__':
    T0=80.6;t=T0;ev=[];miss=[]
    for k,x,y in script():
        if k=='scene':t+=.5;ev.append((t,2.2,k,x,'',None));t+=2.2
        elif k=='act':d=float(np.clip(len(x.split())*.19,1.3,6.5));ev.append((t,d,k,x,'',None));t+=d
        else:
            g=get(x.split()[0],y);t+=.35
            if not g:miss.append((x,y));continue
            ev.append((t,g[2]-g[1],k,x,y,g));t+=g[2]-g[1]
    END=t+2.5;print('length',round(END,1),'missing',miss);N=int(END*SR);X=np.zeros((N,2));C={}
    ld=lambda p:np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','2','-ar','48000','-f','f32le','-'],capture_output=True).stdout,np.float32).reshape(-1,2).astype(float)
    a=ld('ep1-first-minute.mp4')[:int(T0*SR)];X[:len(a)]=a
    for t,d,k,x,y,g in ev:
        if not g:continue
        p,a,b=g
        if p not in C:C[p]=ld(p)
        z=C[p][int(a*SR):int(b*SR)].copy();n=int(.012*SR);z[:n]*=np.linspace(0,1,n)[:,None];n=int(.05*SR);z[-n:]*=np.linspace(1,0,n)[:,None];m=z.mean(1);e=np.array([np.mean(m[j:j+2400]**2) for j in range(0,max(1,len(m)-2400),1200)])+1e-9;z*=10**((-20-10*np.log10(np.mean(e[e>e.max()*.03])))/20);s=int(t*SR);z=z[:N-s];X[s:s+len(z)]+=z
    h=ld('sfx/hall.mp3')[int(1.5*SR):];h=np.tile(h,(int(N/len(h))+2,1))[:N];tt=np.arange(N)/SR;X+=h*10**(-24/20)*np.interp(tt,[T0-.5,T0+.5,END-1,END],[0,1,1,0])[:,None]
    sf.write('/tmp/l.wav',X,SR);subprocess.run(['ffmpeg','-y','-v','error','-i','/tmp/l.wav','-af','loudnorm=I=-16:TP=-1.5:LRA=14:linear=true','-ar','48000','listen.wav'],check=True)
    F='/usr/share/fonts/truetype/google-fonts/';f=lambda s,it=False:ImageFont.truetype(F+('Lora-Italic-Variable.ttf' if it else 'Lora-Variable.ttf'),s)
    COL=dict(DES=(240,190,110),JAYDEN=(140,185,235),SEMMELWEIS=(205,150,220),MATE=(150,205,120),ANNA=(235,130,110),NURSE=(215,205,190))
    def card(sc,k,x,y):
        im=Image.new('RGB',(1280,720),(20,22,26));d=ImageDraw.Draw(im);d.text((60,44),sc,font=f(26),fill=(120,126,134))
        if k=='scene':d.text((640,360),x,font=f(64),fill=(236,226,206),anchor='mm')
        elif k=='act':
            L=textwrap.wrap(x,62);h=46*len(L)
            for i,l in enumerate(L):d.text((640,360-h/2+46*i+23),l,font=f(32,True),fill=(176,180,184),anchor='mm')
        else:
            L=textwrap.wrap(y,44);h=62*len(L);d.text((640,300-h/2),x,font=f(30),fill=COL.get(x.split()[0],(200,200,200)),anchor='mm')
            for i,l in enumerate(L):d.text((640,360-h/2+62*i+31),l,font=f(46),fill=(240,234,222),anchor='mm')
        return im
    ff=subprocess.Popen(['ffmpeg','-y','-v','error','-ss','0','-t',str(T0),'-i','ep1-first-minute.mp4','-f','rawvideo','-pix_fmt','rgb24','-s','1280x720','-r','24','-i','-','-i','listen.wav','-filter_complex','[0:v]scale=1280:720,fps=24,format=yuv420p,setsar=1[a];[1:v]format=yuv420p,setsar=1[b];[a][b]concat=n=2:v=1[v]','-map','[v]','-map','2:a','-c:v','libx264','-crf','20','-preset','veryfast','-c:a','aac','-b:a','160k','-movflags','+faststart','ep1-listen-through.mp4'],stdin=subprocess.PIPE)
    fr=int(round(T0*24));sc='';J=[(max(0,e[0]-.15 if e[2]=='line' else e[0]),e) for e in ev];last=card('','scene','','').tobytes()
    for i,(t,e) in enumerate(J):
        n0=int(round(t*24))
        while fr<n0:ff.stdin.write(last);fr+=1
        if e[2]=='scene':sc=e[3]
        last=card(sc if e[2]!='scene' else '',e[2],e[3],e[4]).tobytes()
    while fr<int(END*24):ff.stdin.write(last);fr+=1
    ff.stdin.close();ff.wait();json.dump([[round(e[0],2),round(e[1],2),*e[2:]] for e in ev],open('timeline.json','w'),indent=0);print('done')
