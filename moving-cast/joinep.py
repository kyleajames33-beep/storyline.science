# joinep.py OUT KEY=file ... : join finished scenes. Speech is brought to the same level in every scene (measured on the spoken lines), then a soft ceiling
import sys,json,subprocess,os,tempfile,numpy as np,soundfile as sf
from scipy.ndimage import minimum_filter1d,uniform_filter1d
T=json.load(open('/home/claude/w/kit/lips/talk.json'));T.setdefault('12',{'lines':[{'t':19.03,'d':.7},{'t':19.77,'d':.6},{'t':20.41,'d':2.2}]});out=sys.argv[1];TG=-17.0;A=[];d=tempfile.mkdtemp();V=open(d+'/v.txt','w');tot=0
def lv(m):
    e=np.array([np.mean(m[j:j+2400]**2) for j in range(0,max(1,len(m)-2400),1200)])+1e-9;return 10*np.log10(np.mean(e[e>e.max()*.03]))
for i,a in enumerate(sys.argv[2:]):
    k,f=a.split('=',1);n=int(subprocess.run(['ffprobe','-v','error','-select_streams','v','-count_packets','-show_entries','stream=nb_read_packets','-of','csv=p=0',f],capture_output=True,text=True).stdout.strip().strip(','));N=round(n/24*48000)
    x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-vn','-ac','2','-ar','48000','-f','f32le','-'],capture_output=True).stdout,np.float32).reshape(-1,2).astype(float);x=x[:N];x=np.vstack([x,np.zeros((N-len(x),2))])
    sh=lambda t:t+sum(d for a_,d in T[k].get('ins',[]) if t>=a_);L=[lv(x[int(sh(q['t'])*48000):int((sh(q['t'])+q['d'])*48000)].mean(1)) for q in T[k]['lines'] if q['d']>.5];L=L or [TG-float(os.environ.get('G0','0'))];m=float(np.median(L));g=TG-m;print(f'{k:>3} starts {tot/24:7.2f}  speech {m:6.1f}  gain {g:+.1f}  quietest {min(L):.1f} loudest {max(L):.1f}');x*=10**(g/20);w=480;x[:w]*=np.linspace(0,1,w)[:,None];x[-w:]*=np.linspace(1,0,w)[:,None];A.append(x);tot+=n
    subprocess.run(['ffmpeg','-v','error','-y','-i',f,'-map','0:v','-c','copy',f'{d}/{i}.mp4'],check=True);V.write(f'file {d}/{i}.mp4\n')
V.close();y=np.vstack(A);p=np.abs(y).max(1);g=np.minimum(1,.84/np.maximum(p,1e-9));g=uniform_filter1d(minimum_filter1d(g,481),481);y*=g[:,None];sf.write(d+'/a.wav',y,48000)
subprocess.run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i',d+'/v.txt','-i',d+'/a.wav','-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','192k','-movflags','+faststart',out],check=True);print('total',round(tot/24,2),'s',round(os.path.getsize(out)/1e6,1),'MB')

import shutil;shutil.rmtree(d)   # its own pieces, 400 MB each time
