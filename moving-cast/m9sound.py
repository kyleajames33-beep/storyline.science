# scene 9 with the small sounds of the peas, at the loudness of the finished episodes: python3 m9sound.py OUT.wav
import sys,subprocess,json,numpy as np,soundfile as sf
x,sr=sf.read('/home/claude/w/ep3d/preS9.wav');x=x if x.ndim>1 else np.stack([x,x],1);x=np.concatenate([x,np.zeros((int(.55*sr),2))]);N=len(x);r=np.random.default_rng(3)
# the last half second: the night goes on
t0=int(23.95*sr);bed=x[int(20.6*sr):int(21.3*sr)];n=N-t0;f=np.linspace(0,1,int(.12*sr))[:,None];tail=bed[:n+len(f)].copy();a=t0-len(f);m=min(len(tail),N-a);x[a:a+len(f)]*=1-f;x[a+len(f):]=0;tail[:len(f)]*=f;x[a:a+m]+=tail[:m]
def tick(t,f0,d,db,pan=0,noise=.25):
    n=int(d*6*sr);k=np.arange(n)/sr;y=(np.sin(2*np.pi*f0*k*(1-.12*np.minimum(1,k/d)))+.4*np.sin(2*np.pi*f0*2.37*k)*np.exp(-k/d*2))*np.exp(-k/d)+noise*r.normal(0,1,n)*np.exp(-k/.0022);y*=np.minimum(1,k/.0006);y*=10**(db/20)/np.abs(y).max();i=int(t*sr);y=y[:N-i];x[i:i+len(y),0]+=y*(1-max(0,pan));x[i:i+len(y),1]+=y*(1+min(0,pan))
POPS=[.55,1.35,2.72,6.15,7.25,9.05,9.5,11.35,13.55]
for p in POPS:far=p<2.3;tick(p+.17,1250+90*((p*7)%1),.012,-41 if far else -36,0,.35)
for p in(3.18,12.72):
    tick(p+.13,2650,.05,-32,0,.1)                       # off the rim of the bowl
    for j,(d,db) in enumerate(((.52,-27),(.70,-31),(.82,-34))):tick(p+d,820-40*j,.013,db,.15)      # along the step
    tick(p+1.08,420,.012,-38,.2,.1)                     # into his paw
for p in(5.72,6.2,6.66,15.2,15.66):tick(p,240,.02,-42,.2,1.2)      # he chews
for j,(p,db) in enumerate(((19.45,-29),(19.78,-28),(20.12,-28),(20.34,-34))):tick(p,900-70*j,.014,db,0)      # down the steps on its own
sf.write('/tmp/main/m9/raw.wav',x,sr)
e=subprocess.run(['ffmpeg','-hide_banner','-i','/tmp/main/m9/raw.wav','-af','loudnorm=I=-16.5:TP=-1.5:print_format=json','-f','null','-'],capture_output=True,text=True).stderr;q=json.loads(e[e.rindex('{'):]);print('loudness was',q['input_i'])
subprocess.run(['ffmpeg','-v','error','-y','-i','/tmp/main/m9/raw.wav','-af',f"volume={min(8,-18-float(q['input_i']))}dB,alimiter=limit=.72:level=false",sys.argv[1]],check=True)
