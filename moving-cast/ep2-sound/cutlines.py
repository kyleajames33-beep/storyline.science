import json,glob,re,subprocess,numpy as np
from faster_whisper import WhisperModel
m=WhisperModel('small.en',device='cpu',compute_type='int8',local_files_only=True);O=json.load(open('aud/lines.json')) if glob.glob('aud/lines.json') else {}
def pcm(p):return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout,np.float32)
def split(w):
    """words -> lines, cut at [long pause]; other tags dropped"""
    L=[];c=[];tag='';on=False
    for q in w:
        t=q['text'].strip()
        if not t:continue
        if t.startswith('['):on=True;tag=''
        if on:
            tag+=' '+t
            if t.endswith(']'):
                on=False
                if 'long pause' in tag and c:L.append(c);c=[]
            continue
        c.append((t,q['start'],q['end']))
    if c:L.append(c)
    return L
for f in sorted(glob.glob('aud/*.json')):
    n=f[4:-5]
    if n in O or n=='lines':continue
    x=pcm(f'aud/{n}.mp3');E=20*np.log10(np.sqrt(np.array([np.mean(x[i:i+160]**2) for i in range(0,len(x)-160,160)]))+1e-6);th=E.max()-40;LL=split(json.load(open(f)));O[n]=[]
    for i,l in enumerate(LL):
        a,b=l[0][1],l[-1][2];lo=LL[i-1][-1][2]+.05 if i else 0;hi=LL[i+1][0][1]-.05 if i+1<len(LL) else len(x)/16000
        j=int(a*100)
        while j>max(lo*100,a*100-35) and E[min(j-1,len(E)-1)]>th:j-=1
        k=int(b*100)
        while k<min(hi*100,b*100+35,len(E)-1) and E[k]>th:k+=1
        a2,b2=round(max(0,j/100-.02),2),round(min(len(x)/16000,k/100+.04),2);y=x[int(a2*16000):int(b2*16000)];s=E[int(a2*100):int(b2*100)]
        h=' '.join(t.text for t in m.transcribe(np.concatenate([np.zeros(4000,np.float32),y,np.zeros(4000,np.float32)]),condition_on_previous_text=False)[0]).strip();txt=' '.join(t[0] for t in l);nz=lambda v:re.sub(r'[^a-z0-9 ]','',v.lower().replace('-',' '));O[n].append(dict(t=txt,a=a2,b=b2,lvl=round(float(np.percentile(s,90)),1) if len(s) else -99,heard=h));print(n,i,a2,b2,round(b2-a2,2),'|',txt,'' if nz(h)==nz(txt) else '  <<'+h+'>>')
json.dump(O,open('aud/lines.json','w'),indent=0)
