# cut.py [NAMES]  cuts takes into lines by silence + what is actually said (never by the reported word times, which drift when a line is repeated)
import json,glob,re,sys,subprocess,difflib,os,numpy as np
from faster_whisper import WhisperModel
m=WhisperModel('small.en',device='cpu',compute_type='int8',local_files_only=True)
P=json.load(open('prompts2.json'));O=json.load(open('aud/lines.json')) if os.path.exists('aud/lines.json') else {}
def pcm(p):return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout,np.float32)
W={'nineteen oh seven':'1907','two hundred':'200','fifty dollars':'50','twenty two':'22','twenty five':'25','twenty three':'23','four hundred':'400','forty':'40','faeces':'feces','eleven':'11','one in ten':'1 in 10',"mr ":'mr '}
def nz(v):
    v=re.sub(r'[^a-z0-9 ]','',v.lower().replace('-',' ').replace("'",''));v=v.replace('50 dollars','50')
    for a,b in W.items():v=v.replace(a,b)
    v=' '.join({'1':'one','2':'two','4':'four','hm':'mm','hmm':'mm','mmm':'mm','diz':'des','doctor':'dr'}.get(q,q) for q in v.split())
    return re.sub(r' +',' ',v.replace('50 dollars','50')).strip()
def f0(x):
    Q=[];g=.12*np.sqrt(np.percentile(np.convolve(x**2,np.ones(640)/640,'valid')[::160],95)) if len(x)>1000 else 1;n=0
    for k in range(0,len(x)-640,160):
        s=x[k:k+640]
        if np.sqrt(np.mean(s**2))<g:continue
        n+=1
        a=np.correlate(s,s,'full')[639:];l=np.argmax(a[36:200])+36
        if a[l]>.45*a[0]:Q.append(16000/l)
    return (float(np.median(Q)),float(12*np.log2(np.percentile(Q,90)/np.percentile(Q,10))),len(Q)/max(1,n)) if len(Q)>5 else (0,0,0)
def hear(x):return ' '.join(t.text for t in m.transcribe(np.concatenate([np.zeros(4800,np.float32),x,np.zeros(4800,np.float32)]),condition_on_previous_text=False,beam_size=5)[0]).strip()
def lines(k):
    t=P[k][1];return [re.sub(r'\[[^\]]*\]','',q).strip() for q in t.split('[long pause]')]
if __name__=='__main__':
    for f in sorted(glob.glob('aud/*.mp3')):
        n=os.path.basename(f)[:-4]
        if n in O or (sys.argv[1:] and n not in sys.argv[1:]):continue
        x=pcm(f);h=160;E=20*np.log10(np.sqrt(np.array([np.mean(x[i:i+h]**2) for i in range(0,len(x)-h,h)]))+1e-6);on=E>np.percentile(E,97)-34;S=[];s=None;q=0
        for i,v in enumerate(on):
            if v:
                if s is None:s=i
                q=0
            elif s is not None:
                q+=1
                if q>=28:
                    if i-q-s>=8:S.append((s,i-q))
                    s=None;q=0
        if s is not None:S.append((s,len(on)-q))
        seg=lambda a,b:x[max(0,a*h-1120):min(len(x),b*h+1920)]
        T=[hear(seg(a,b)) for a,b in S];L=lines(n[:2]);O[n]=[]
        for t in L:
            C=[];g=nz(t)
            for i in range(len(S)):
                for j in range(i,min(len(S),i+6)):
                    u=nz(' '.join(T[i:j+1]));r=difflib.SequenceMatcher(None,g.split(),u.split()).ratio()*.5+difflib.SequenceMatcher(None,g,u).ratio()*.5
                    if r>.55:C.append((r,i,j))
            C.sort(key=lambda c:-c[0]);K=[];used=set()
            for r,i,j in C:
                if used&set(range(i,j+1)):continue
                used|=set(range(i,j+1));a,b=S[i][0]*h/16000,S[j][1]*h/16000;y=x[int(a*16000):int(b*16000)];p=f0(y);e=E[S[i][0]:S[j][1]]
                K.append(dict(r=round(r,2),a=round(max(0,a-.06),2),b=round(min(len(x)/16000,b+.10),2),lvl=round(float(np.percentile(e,90)),1),pitch=round(p[0]),move=round(p[1],1),voiced=round(p[2],2),heard=' '.join(T[i:j+1])))
            O[n].append(dict(t=t,c=K[:4]))
        json.dump(O,open('aud/lines.json','w'),indent=0);print('##',n,len(S),'pieces')
        for l in O[n]:print('  ',l['t'],'||',' ; '.join(f"{c['r']} {c['a']}-{c['b']} {c['lvl']}dB v{c['voiced']} p{c['pitch']}/{c['move']}"+('' if nz(c['heard'])==nz(l['t']) else ' <<'+c['heard']+'>>') for c in l['c']) or 'NOT FOUND')
