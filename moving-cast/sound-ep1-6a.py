# scene 6: the old nurse gets up and hurries off to the right (six soft shoes, 4.12 to 5.17). pre6-r5-before.wav -> pre6.wav
import subprocess,numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt,resample_poly
SR=48000;D='/home/claude/w/ep1d/';import steps6b as Q
x,_=sf.read(D+'pre6-r5-before.wav',dtype='float64');W=np.zeros_like(x)
j=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',Q.F+'jog.mp3','-ac','1','-ar','48000','-f','f32le','-'],capture_output=True).stdout,np.float32).astype(float)
def boot(t,gn,k,p,pan,lp=1300):
    s0=int(((.27,.59,.92,1.29,1.64)[k%5]-.035)*SR);y=j[s0:s0+int(.24*SR)].copy();y[:500]*=np.linspace(0,1,500);y[-4800:]*=np.linspace(1,0,4800)**1.5;y=resample_poly(y,100,int(100*p));y=sosfilt(butter(2,[55,lp],'bp',fs=SR,output='sos'),y);c=int(np.argmax(np.abs(y)>.35*np.abs(y).max()));y*=gn/np.abs(y).max();i=int(t*SR)-c;W[i:i+len(y)]+=y[:,None]*np.array([1-max(0,pan),1+min(0,pan)])
for k,(t,g,q) in enumerate(((4.12,.026,0),(4.33,.033,.08),(4.54,.037,.16),(4.75,.043,.26),(4.96,.046,.36),(5.17,.038,.46))):boot(t,g,k+2,1.02,q)
z=x+W;assert np.abs(z).max()<.99;sf.write(D+'pre6.wav',z,SR,subtype='PCM_16')
r=lambda y,a,b:round(20*np.log10(np.sqrt(np.mean(y[int(a*SR):int(b*SR)]**2))+1e-9),1);print('mix',r(x,4,5.4),'steps alone',r(W,4,5.4),'peak',round(np.abs(z).max(),2))
