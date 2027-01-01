# makes garden0..8.wav from sfx/garden.mp3: the chirp at 19.7 s cut out, each version starting somewhere else, so the birds never restart the same way
import numpy as np,subprocess,soundfile as sf
SR=48000;y=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i','sfx/garden.mp3','-ac','2','-ar','48000','-f','f32le','-'],capture_output=True).stdout,np.float32).reshape(-1,2).astype(float)
def join(a,b,s=1.0):
    n=int(s*SR);w=np.linspace(0,np.pi/2,n)[:,None];return np.concatenate([a[:-n],a[-n:]*np.cos(w)+b[:n]*np.sin(w),b[n:]])
z=join(y[int(.3*SR):int(19.3*SR)],y[int(20.4*SR):int(29.7*SR)])
for k in range(9):
    r=int((1.5+3.0*k)*SR)%len(z);sf.write(f'sfx/garden{k}.wav',(join(z[r:],z[:r]) if r>SR*1.2 and len(z)-r>SR*1.2 else z).astype(np.float32),SR)
