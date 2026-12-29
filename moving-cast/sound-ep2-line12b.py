# scene 12: "They'll stop all this one day." becomes "One day, nobody will die of this." (new take snow-f, its pause tightened). his next two sentences are the old recording, .36 s later. works on preL12-r2-r5.wav -> preL12-r2.wav
import json,subprocess,numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt
SR=48000;P='/home/claude/w/kit/lips/talk.json';T=json.load(open(P));g={};exec(open('/home/claude/w/kit/talk.py').read().split("def words(f,a)")[0],g);lip=g['lip']
Y,_=sf.read('preL12-r2-r5.wav');V,_=sf.read('voxL12.wav')
def lv(x):
    m=x.mean(1) if x.ndim>1 else x;e=np.array([np.mean(m[j:j+2400]**2) for j in range(0,max(1,len(m)-2400),1200)])+1e-9;return 10*np.log10(np.mean(e[e>e.max()*.03]))
def cut(a,b,f='new/snow-f.mp3'):
    y=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-ss',str(a),'-t',str(b-a),'-i',f,'-af','atempo=1.05','-ac','2','-ar','48000','-f','f32le','-'],capture_output=True).stdout,np.float32).reshape(-1,2).astype(float);y=sosfilt(butter(2,75,'hp',fs=SR,output='sos'),y,axis=0);i,o=int(.015*SR),int(.05*SR);y[:i]*=np.linspace(0,1,i)[:,None];y[-o:]*=np.linspace(1,0,o)[:,None];return y
s,e=int(40.52*SR),int(46.62*SR);old=V[s:e].copy();Y[s:e]-=old
a,b=cut(.095,.885),cut(1.13,2.58);first=np.vstack([a,np.zeros((int(.11*SR),2)),b]);rest=V[int(42.34*SR):int(46.60*SR)].copy();f=int(.02*SR);rest[:f]*=np.linspace(0,1,f)[:,None]
q=10**((lv(V[int(40.6*SR):int(42.0*SR)])-lv(first))/20);r=V[int(42.4*SR):int(44*SR)];first*=q*(np.sqrt(np.mean(r**2,0))/np.sqrt(np.mean(r**2)))
t0=40.26;L=np.zeros((int(6.70*SR),2));L[:len(first)]+=first;k=int((42.70-t0)*SR);L[k:k+len(rest)]+=rest[:len(L)-k];j=int(t0*SR);Y[j:j+len(L)]+=L
print('first ends',round(t0+len(first)/SR,2),'next',42.66,'all ends',round(t0+(k+len(rest))/SR,2),'peak',round(np.abs(Y).max(),2),'levels',round(lv(first),1),round(lv(rest),1))
sf.write('preL12-r2.wav',Y,SR,subtype='PCM_16');sf.write('new/snow-L12.wav',L,SR,subtype='PCM_16')
l=[x for x in T['L12']['lines'] if 'My name may be forgotten' in x['text']][0];l.pop('lip0',None);l.update(t=t0,d=6.64,text='One day, nobody will die of this. You and I may not live to see it. My name may be forgotten when it comes.',lip=lip('/home/claude/w/ep2d/new/snow-L12.wav',0,6.64));json.dump(T,open(P,'w'));print(l['t'],round(l['t']+l['d'],2))
