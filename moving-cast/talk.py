# who talks when, and the shape of their mouth, for every scene of Episode 1. The recordings and times are the approved ones (sound files never change)
import re,json,subprocess,numpy as np,os
D='/home/claude/w/ep1d/';O=json.load(open(D+'aud2/lines.json'));C={}
def ln(f,i,t):q=O[f][i];return(f,q['a'],q['b'],t)
def aud(p):
    if p not in C:C[p]=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar','48000','-f','f32le','-'],capture_output=True).stdout,np.float32)
    return C[p]
def lip(p,a,b):
    y=aud(p)[int(a*48000):int(b*48000)];n=len(y)//1000;o=[]
    for k in range(n):
        s=y[max(0,k*1000-400):k*1000+1400];S=np.abs(np.fft.rfft(s*np.hanning(len(s))));fr=np.fft.rfftfreq(len(s),1/48000);m=(fr>200)&(fr<6000);o.append([np.sqrt(np.mean(s**2)),(S*fr)[m].sum()/max(1e-9,S[m].sum())])
    o=np.array(o);e=(o[:,0]/o[:,0].max())**.62*1.12-.1;e=np.convolve(np.pad(e,1,'edge'),[.25,.5,.25],'valid');w=np.clip((o[:,1]-1500)/1300,-1,1);w=np.convolve(np.pad(w,2,'edge'),np.ones(5)/5,'valid');return [[round(float(max(0,a)),3),round(float(b),3)] for a,b in zip(e,w)]
def words(f,a):
    for q in O.get(f,[]):
        if isinstance(q,dict) and abs(q['a']-a)<.02:return q['t']
    return ''
R=lambda f,r,fl=re.S|re.M:eval(re.search(r,open(D+f).read(),fl).group(1))
def pack(L,wav,cap=None):
    import soundfile as sf
    out=[]
    for w,f,a,b,t in sorted(L,key=lambda q:q[4]):
        p=f if f.startswith('/') else D+f'aud2/{f}.mp3';out.append(dict(who=w,t=round(t,3),d=round(b-a,3),text=words(f,a),lip=lip(p,a,b)))
    return dict(wav=D+wav,END=sf.info(D+wav).duration,lines=out)
T={}
src=open(D+'ep1.py').read();L=eval(re.search(r"^L=(\[.*?\n.*?\)\])\nSW",src,re.S|re.M).group(1));EDL=eval(re.search(r'^EDL=(.*)$',src,re.M).group(1))
def film(x):
    o=0
    for a,b in EDL:
        if a-1e-9<=x<=b+1e-9:return o+x-a
        if x<900 and a<900 and x<a:return o
        o+=b-a
    return o
T['1']=pack([(w,D+f'aud/{w}{k}.mp3',a,b,film(t)) for w,k,a,b,t in L],'mix.wav')
L3=[(w,f,a,b,t+(3.35 if t>=11.4 else 0)) for w,f,a,b,t in R('ep1s3.py',r"^LN=(\[.*?\n.*?\)\])\nEND")]+[('des',*ln('desXa',1,11.82)),('semm',*ln('semmXb',1,13.35))];T['3']=pack(L3,'mix3.wav');T['4']=pack(R('ep1s4.py',r"^LN4=(\[.*?\)\])\nEND"),'pre4.wav');T['5']=pack(R('ep1s5.py',r"^LN5=(\[.*?\n.*?\)\])\nEND"),'pre5.wav')
T['6']=pack(R('ep1s6.py',r"^LN6=(\[.*?\)\])\nEND"),'pre6.wav');T['6b']=pack(R('ep1s6b.py',r'^L6S=(.*)$',re.M),'pre6b.wav')
for n in(7,8,9,10):T[str(n)]=pack(R(f'p{n}.py',rf"^LN{n}=(\[.*?\)\])\nEND"),f'pre{n}.wav')
L11=[('herv',*ln('herva',0,2.2)),('past',*ln('pasta',0,16.3)),('jay',*ln('jay2a',9,28.2))];T['11']=dict(pack(L11,'pre10.wav'),wav='',END=32.4)
json.dump(T,open('/home/claude/w/kit/lips/talk.json','w'))
for k,v in T.items():
    print(f"\n== scene {k}  {v['END']:.1f}s  {os.path.basename(v['wav'])}")
    for q in v['lines']:print(f"  {q['t']:6.2f} +{q['d']:.2f} {q['who']}: {q['text']}")
