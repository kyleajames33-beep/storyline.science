# the same speech-sound mouths for scene 12 of Episode 1, whose lips are stored by recording
import json,subprocess,numpy as np,sys
sys.argv=['x'];import phones as F
O=json.load(open('/home/claude/w/ep1d/aud2/lines.json'));P='/home/claude/w/kit/lips/s12.json';L=json.load(open(P));B=json.load(open('/tmp/main/s12-lips-before.json'));out={}
for k,v in B.items():
    f,i=k[:-1],int(k[-1])
    if f not in O or i>=len(O[f]):
        import re;m=re.match(r'(.*?[ab])(\d+)$',k);f,i=m[1],int(m[2])
    q=O[f][i];x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f'/home/claude/w/ep1d/aud2/{f}.mp3','-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout,np.float32);y=x[int(q['a']*16000):int(q['b']*16000)];s=np.random.default_rng(1).normal(0,.0008,4000);ws=F.toks(q['t'])
    if not ws or set(ws)<={'mmm','mm','hm','hmm'}:out[k]=[[0,w] for _,w in v];print(k,q['t'],'kept shut');continue
    ph=F.align(np.concatenate([s,y,s]),ws);assert ph,(k,q['t'])
    print(k,round(q['b']-q['a'],2),round(len(v)/48,2),q['t'],[p for p,_,_ in ph if p in F.SHUT]);out[k],_=F.shape(dict(lip0=v),[(p,a-.25,b-.25) for p,a,b in ph])
json.dump(out,open(P,'w'))
