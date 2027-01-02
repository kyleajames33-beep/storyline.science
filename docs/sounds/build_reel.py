import sys;sys.path.insert(0,'/home/claude/w/sfxlib')
from reel import *
from PIL import Image,ImageDraw,ImageFont
import json
SR=48000
def filt(x,hp=60,lp=14000):
    X=np.fft.rfft(x,len(x)+4800);f=np.fft.rfftfreq(len(x)+4800,1/SR);return np.fft.irfft(X*(1/(1+(hp/np.maximum(f,1))**4))*(1/(1+(f/lp)**4)))[:len(x)].astype(np.float32)
def cut(f,a=None,b=None,hp=60,mx=.75):
    x=filt(rd(f),hp)
    if a is None:i=onset(x);x=x[i:i+int(mx*SR)]
    else:x=x[int(a*SR):int(b*SR)]
    x=x.copy();n=240;x[:n]*=np.linspace(0,1,n);m=min(len(x),1440);x[-m:]*=np.linspace(1,0,m);return x
def lev(x,t=.13):
    n=1200;e=np.sqrt(np.convolve(x*x,np.ones(n)/n,'same')).max()+1e-9;y=x*(t/e);p=np.abs(y).max();return y*min(1,.9/p)
def grains(f,k,d=.38,hp=140):   # the k clearest wet moments of a long recording
    x=filt(rd(f),hp);n=480;e=np.array([np.sqrt(np.mean(x[i:i+n]**2)) for i in range(0,len(x)-n,n)]);s=np.convolve(e,np.ones(6)/6,'same');out=[]
    for i in np.argsort(-s):
        if all(abs(i-j)>int(d*SR/n*1.1) for j in out):out.append(int(i))
        if len(out)==k:break
    return [(max(0,i*n/SR-.12),max(0,i*n/SR-.12)+d) for i in sorted(out)]
cr=C+'80-CC0-creature-SFX/';c2=C+'80-CC0-creature-sfx-2/';sl=C+'40-cc0-water-splash-slime-sfx/';mu=C+'25-CC0-mud-sfx/';im=C+'kenney_impactsounds/Audio/';k='sfx-kit/sounds/'
I=[]
for f in [cr+'spit_01.ogg',cr+'spit_02.ogg',cr+'spit_03.ogg',c2+'slime_05.ogg',c2+'slime_06.ogg',sl+'slime_01.ogg',sl+'slime_07.ogg',sl+'slime_12.ogg',sl+'slime_14.ogg',mu+'mud_21.ogg',mu+'mud_09.ogg']:I.append(('A',f,None,None))
for f in [M+'Slap the Melon 1.wav',M+'Slap the Melon 2.wav',M+'Slap the Melon 3.wav',mu+'mud_06.ogg',mu+'mud_08.ogg',mu+'mud_25.ogg',k+'interface/click-clap-firm.wav',k+'interface/click-clap-medium.wav',im+'impactPunch_medium_000.ogg']:I.append(('B',f,None,None))
for f,n in [(M+'Uncomfortable Gooshy Sounds 1.wav',4),(M+'Uncomfortable Gooshy Sounds 2.wav',3),(M+'Unimaginably Uncomfortable Gooshy Sounds 3.wav',3),(M+'Unimaginably Uncomfortable Gooshy Sounds 4.wav',3)]:
    for a,b in grains(f,n):I.append(('C',f,a,b))
for f in [c2+'slime_02.ogg',c2+'slime_07.ogg',sl+'slime_15.ogg']:I.append(('C',f,None,None))
for a in grains(W+'Mech Pencil Writing 1.wav',2,.9,200):I.append(('D',W+'Mech Pencil Writing 1.wav',*a))
for a in grains(W+'Mech Pencil Lines 1.wav',1,.9,200):I.append(('D',W+'Mech Pencil Lines 1.wav',*a))
I+= [('D',k+'writing-and-drawing/writing-pencil-write.wav',None,None),('D',k+'writing-and-drawing/writing-pencil-draw.wav',None,None)]
for f in [im+'footstep_carpet_000.ogg',im+'footstep_carpet_003.ogg',im+'impactSoft_medium_001.ogg',C+'100-cc0-sfx-2/sfx100v2_footstep_wet_02.ogg',C+'100-cc0-sfx-2/sfx100v2_footstep_02.ogg',M+'Tap the Melon 1.wav']:I.append(('E',f,None,None))
H=dict(A='A  a boy spits in his hand',B='B  two wet hands clap together',C='C  wet hands squeeze and shake',D='D  a pencil writes on paper',E='E  bare feet land on a stone floor')
os.makedirs('/tmp/j5/reel',exist_ok=True);out=[];T=0;L=[];cnt={};F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',150);F2=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',44);cf=open('/tmp/j5/reel/c.txt','w');prev=None
for g,f,a,b in I:
    cnt[g]=cnt.get(g,0)+1;n=g+str(cnt[g]);x=lev(cut(f,a,b,60 if g!='B' else 90));d=max(1.5,len(x)/SR+.7)+(0.8 if g!=prev else 0);o=.5+(0.8 if g!=prev else 0);prev=g
    y=np.zeros(int(d*SR),np.float32);i=int(o*SR);y[i:i+len(x)]=x[:len(y)-i];out.append(y);im_=Image.new('RGB',(960,540),'#20242c');D=ImageDraw.Draw(im_);D.text((480,230),n,font=F,fill='white',anchor='mm');D.text((480,400),H[g],font=F2,fill='#ffcf7a',anchor='mm');im_.save('/tmp/j5/reel/%s.png'%n);cf.write("file '%s.png'\nduration %.4f\n"%(n,d));L.append(dict(n=n,t=round(T+o,2),f=f,a=a,b=b));T+=d
cf.write("file '%s.png'\n"%n);cf.close();y=np.concatenate(out);y.tofile('/tmp/j5/reel/a.f32');json.dump(L,open('reel.json','w'),indent=0)
subprocess.run('cd /tmp/j5/reel && ffmpeg -v error -y -f concat -safe 0 -i c.txt -f f32le -ar 48000 -ac 1 -i a.f32 -vf fps=12,format=yuv420p -c:v libx264 -crf 24 -c:a aac -b:a 192k -shortest reel.mp4',shell=True,check=True)
print(round(T,1),len(L),' '.join('%s@%s'%(l['n'],l['t']) for l in L))
