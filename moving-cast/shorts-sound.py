# sound for the Shorts: the finished scene sound, cut at the same places as the picture, a short guitar sting under the end card, made as loud as phone videos usually are (-14 LUFS)
import json,subprocess,sys,numpy as np,soundfile as sf
SR=48000;K=sys.argv[1];out=sys.argv[2]
S=json.loads(subprocess.run(['node','-e',f"const s=require('/home/claude/w/kit/shorts.js');console.log(JSON.stringify({{segs:s.SHORTS['{K}'].segs,card:s.CARD,cs:s.SHORTS['{K}'].cs||null}}))"],capture_output=True,text=True).stdout)
def rd(p):
    x,sr=sf.read(p);assert sr==SR;return x if x.ndim==2 else np.stack([x,x],1)
tot=sum(b-a for _,a,b,_ in S['segs'])+S['card'];X=np.zeros((int(round(tot*SR))+1,2));t=0;f=int(.045*SR)
for i,(k,a,b,p) in enumerate(S['segs']):
    x=rd(p);i0=int(round(a*SR));n=int(round((b-a)*SR));pre=f if i and i0>f else 0      # each cut overlaps the one before by a moment, so the room never drops out
    y=x[i0-pre:i0+n].copy();y=np.vstack([y,np.zeros((max(0,n+pre-len(y)),2))]);w=pre or int(.01*SR);y[:w]*=np.sin(np.linspace(0,np.pi/2,w))[:,None];y[-f:]*=np.cos(np.linspace(0,np.pi/2,f))[:,None];s=int(round(t*SR))-pre;X[s:s+len(y)]+=y;t+=b-a
CS=S['cs'] or ['/home/claude/w/ep1d/mix.wav',35.74,38.24,1.5];g=rd(CS[0])[int(CS[1]*SR):int(CS[2]*SR)].copy()
o=int(.35*SR);g[-o:]*=np.linspace(1,0,o)[:,None];g[:480]*=np.linspace(0,1,480)[:,None];s=int(round(t*SR));e=min(len(X),s+len(g));X[s:e]+=g[:e-s]*CS[3]
sf.write('/tmp/main/sh.wav',X,SR)
m=subprocess.run(['ffmpeg','-hide_banner','-i','/tmp/main/sh.wav','-af','loudnorm=I=-14:TP=-1.2:LRA=11:print_format=json','-f','null','-'],capture_output=True,text=True).stderr;j=json.loads(m[m.rindex('{'):])
subprocess.run(['ffmpeg','-y','-v','error','-i','/tmp/main/sh.wav','-af',f"loudnorm=I=-14:TP=-1.2:LRA=11:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true",'-ar','48000',out],check=True);print(K,round(tot,2),'s in',j['input_i'],'peak',j['input_tp'])
