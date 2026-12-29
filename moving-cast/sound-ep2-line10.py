# scene 10: "She's not on it." becomes "She's not on my list." (new take white-h, 8% quicker). the second half of the line is the old recording, .18 s later. works on preL10-noinsert-r3.wav -> preL10-noinsert.wav
import json,subprocess,numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt
SR=48000;P='/home/claude/w/kit/lips/talk.json';T=json.load(open(P));g={};exec(open('/home/claude/w/kit/talk.py').read().split("def words(f,a)")[0],g);lip=g['lip']
Y,_=sf.read('preL10-noinsert-r3.wav');V,_=sf.read('voxL10.wav')
def lv(x):
    m=x.mean(1) if x.ndim>1 else x;e=np.array([np.mean(m[j:j+2400]**2) for j in range(0,max(1,len(m)-2400),1200)])+1e-9;return 10*np.log10(np.mean(e[e>e.max()*.03]))
s,e=int(28.92*SR),int(30.90*SR);old=V[s:e].copy();Y[s:e]-=old
y=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-ss','0.10','-t','1.42','-i','new/white-h.mp3','-af','atempo=1.08','-ac','2','-ar','48000','-f','f32le','-'],capture_output=True).stdout,np.float32).reshape(-1,2).astype(float)
y=sosfilt(butter(2,75,'hp',fs=SR,output='sos'),y,axis=0);i,o=int(.02*SR),int(.05*SR);y[:i]*=np.linspace(0,1,i)[:,None];y[-o:]*=np.linspace(1,0,o)[:,None]
b=V[int(29.90*SR):int(30.90*SR)].copy();f=int(.02*SR);b[:f]*=np.linspace(0,1,f)[:,None];y*=10**((lv(b)-lv(y))/20)*np.array([1.,.94])
t0=28.70;L=np.zeros((int(2.40*SR),2));L[:len(y)]+=y;k=int((30.08-t0)*SR);L[k:k+len(b)]+=b[:len(L)-k];j=int(t0*SR);Y[j:j+len(L)]+=L;print('new part ends',round(t0+len(y)/SR,2),'peak',np.abs(Y).max())
sf.write('preL10-noinsert.wav',Y,SR,subtype='PCM_16');sf.write('new/white-L10.wav',L,SR,subtype='PCM_16');VV=V.copy();VV[s:e]=0;VV[j:j+len(L)]+=L;sf.write('voxL10-r4.wav',VV,SR,subtype='PCM_16')
l=[q for q in T['L10']['lines'] if 'She was only' in q['text']][0];l.pop('lip0',None);l.update(t=t0,d=2.30,text="She's not on my list. She was only a ba...",lip=lip('/home/claude/w/ep2d/new/white-L10.wav',0,2.30));json.dump(T,open(P,'w'));print(l['t'],l['d'],len(l['lip']))
