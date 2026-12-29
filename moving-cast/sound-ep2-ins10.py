# scene 10: 6.8 s of room sound put in after "And?" so Whitehead's result page can be read (the page itself is drawn in sL10.js, INS)
import soundfile as sf,numpy as np,subprocess
SR=48000;x,_=sf.read('preL10-noinsert.wav');AT,D=10.95,6.8
ld=lambda p:np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','2','-ar','48000','-f','f32le','-'],capture_output=True).stdout,np.float32).reshape(-1,2).astype(float)
rms=lambda a:np.sqrt(np.mean(a**2));xf=int(.08*SR);f=ld('/home/claude/w/ep2-audio/v1/sfx/fire.mp3');n=int(D*SR)+2*xf;b=f[int(20*SR)%max(1,len(f)-n):][:n].copy();print(len(f)/SR);b*=rms(x[int(10.62*SR):int(11.28*SR)])/rms(b)
pg=ld('/home/claude/w/ep1-audio/newfx/paper.mp3')[:int(.7*SR)].copy();pg*=10**(-37/20)/rms(pg);e=int(.3*SR);pg[-e:]*=np.linspace(1,0,e)[:,None];k=xf+int(.02*SR);b[k:k+len(pg)]+=pg
i=int(AT*SR);w=np.linspace(0,1,xf)[:,None];b[:xf]=x[i-xf:i]*(1-w)+b[:xf]*w;b[-xf:]=b[-xf:]*(1-w)+x[i:i+xf]*w
y=np.vstack([x[:i-xf],b,x[i+xf:]]);print(len(x)/SR,len(y)/SR);sf.write('preL10.wav',y,SR,subtype='PCM_16')
