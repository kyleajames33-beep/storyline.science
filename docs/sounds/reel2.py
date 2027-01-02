import sys;sys.path.insert(0,'/home/claude/w/kit');sys.argv=['p2sound.py'];exec(open('/home/claude/w/kit/p2sound.py').read())
import soundfile as sf,librosa
from PIL import Image,ImageDraw,ImageFont
def fx(fn,n=2.2):
    global L,END;k=Mix.__new__(Mix);k.n='x';k.L=[];k.B=[];k.END=n;k.N=int(n*SR);k.X=np.zeros((k.N,2));k.V=np.zeros((k.N,2));fn(k);return k.X[:,0]
def voice(f,a=None,b=None):
    y=ld(f)[:,0];y=y[int((a or 0)*SR):int(b*SR) if b else None];return y*10**((-19.5-20*np.log10(np.sqrt((y**2).mean())+1e-9))/20)
I=[('N0','Mate, as it was',voice('/home/claude/w/ep2d/aud/M1a.mp3',23.02,23.9))]+[('N%d'%i,'Mate, new line',voice(f'/tmp/j5/that/c{i}.wav')) for i in(1,2,3,4)]
g=10**(8/20)
I+=[('F%d'%(k+1),'bare feet land on stone',g*fx(lambda m,k=k:barefeet(m,.02,k),1)) for k in(0,1,2)]
I+=[('G1','he spits in his hand',g*fx(lambda m:spit(m,.06,0),1)),('G2','his friend does it too',g*fx(lambda m:spit(m,.06,1),1)),('G3','they clasp hands',g*fx(lambda m:clasp(m,.03),1))]
def shake(m):
    clasp(m,.1)
    for p,k,q in zip((.53,1.06,1.46,1.9,2.32),(0,1,2,1,2),(-31,-36,-38,-37,-39)):squelch(m,p,k,q)
I+=[('G4','they clasp and shake',g*fx(shake,2.8)),('G5','she writes a note',g*fx(lambda m:strokes(m,.02),1.2))]
F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',150);F2=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',44);O='/tmp/j5/reel2/';os.makedirs(O,exist_ok=True);cf=open(O+'c.txt','w');out=[];T=0
for n,h,y in I:
    rep=2 if n[0]=='N' else 1
    d=.5+(len(y)/SR+.55)*rep;z=np.zeros(int(d*SR))
    for r in range(rep):
        i=int((.5+r*(len(y)/SR+.55))*SR);q=y[:len(z)-i];z[i:i+len(q)]=q
    im=Image.new('RGB',(960,540),'#20242c');D_=ImageDraw.Draw(im);D_.text((480,230),n,font=F,fill='white',anchor='mm');D_.text((480,400),h,font=F2,fill='#ffcf7a',anchor='mm');im.save(O+n+'.png');cf.write(f"file '{n}.png'\nduration {d:.4f}\n");out.append(z);print(n,round(T,2));T+=d
cf.write(f"file '{n}.png'\n");cf.close();sf.write(O+'a.wav',np.clip(np.concatenate(out),-.98,.98),SR)
subprocess.run(f'cd {O} && ffmpeg -v error -y -f concat -safe 0 -i c.txt -i a.wav -vf fps=12,format=yuv420p -c:v libx264 -crf 24 -c:a aac -b:a 192k -shortest reel.mp4',shell=True,check=True);print(round(T,1))
