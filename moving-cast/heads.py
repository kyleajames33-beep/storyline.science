# puts back the first sound of lines that were cut a little late, straight into the finished scene sound, and into the lip timing
import sys,json;sys.path.insert(0,'/tmp/main/dM')
from onset import *
import soundfile as sf
src=open('/home/claude/w/kit/talk.py').read().split("def words(f,a)")[0];g={};exec(src,g);lip=g['lip']
D2='/home/claude/w/ep2d/aud/';D1='/home/claude/w/ep1d/aud2/';P='/home/claude/w/kit/lips/talk.json';T=json.load(open(P))
def stereo(f):return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','2','-ar','48000','-f','f32le','-'],capture_output=True).stdout,np.float32).reshape(-1,2).astype(float)
JOB={'L2':[('J1a',6.91,10.19,36.75,6.70),('D1a',7.06,7.79,48.45,6.86)],'L3':[('J1a',27.64,28.43,9.53,27.42)],'L4':[('D1a',13.98,15.13,22.75,13.92)],'L5':[('E1a',9.76,10.33,39.39,9.67)],'L10':[('S3a',9.81,10.41,10.1,9.71),('W3a',32.28,33.31,11.42,32.17),('W4a',3.96,6.43,24.24,3.63)],'L11':[('N1a',7.82,8.59,19.13,7.73),('W4a',20.84,22.49,21.82,20.59)],'L12':[('J2a',26.34,29.21,24.87,26.18),('W4a',31.85,33.81,35.08,31.69)],'4':[('semm1a',36.34,38.04,33.0,35.78),('des1a',22.19,24.32,37.1,21.76)],'6':[('nurse1b',3.1,4.14,2.2,3.01)]}
for k,L in JOB.items():
    e1=k in('4','6');wav=(f'/home/claude/w/ep1d/pre{k}.wav' if e1 else '/home/claude/w/ep2d/'+('preL10-noinsert.wav' if k=='L10' else f'pre{k}.wav'));keep=wav.replace('.wav','-heads0.wav')
    import os,shutil
    if not os.path.exists(keep):shutil.copy(wav,keep)
    Y,SR=sf.read(keep);assert SR==48000
    for f,a,b,t,a2 in L:
        p=(D1 if e1 else D2)+f+'.mp3';x=stereo(p);A=int(a*SR);n=min(int((b-a)*SR),len(x)-A)
        # find the line in the mix to the sample, then its loudness in each ear
        q=x[A:A+n].mean(1);best=None;m=Y[:, :].mean(1);i0=int(t*SR)
        from scipy.signal import fftconvolve
        w=m[max(0,i0-9600):i0+n+9600];c=fftconvolve(w,q[::-1],'valid');j=int(np.argmax(c));s=max(0,i0-9600)+j;cor=c[j]/np.sqrt((q**2).sum()*(m[s:s+n]**2).sum())
        G=[float((Y[s:s+n,h]*x[A:A+n,h]).sum()/(x[A:A+n,h]**2).sum()) for h in(0,1)]
        B=int(a2*SR);h=x[B:A+int(.012*SR)].copy()*G;fi=int(.006*SR);fo=int(.012*SR);h[:fi]*=np.linspace(0,1,fi)[:,None];h[-fo:]*=np.linspace(1,0,fo)[:,None];o=s-(A-B);Y[o:o+len(h)]+=h
        l=[q_ for q_ in T[k]['lines'] if abs(q_['t']-t)<.02 or abs(q_['t']-(t-(a-a2)))<.02];assert len(l)==1,(k,t,l);l=l[0];l['t']=round(t-(a-a2),3);l['d']=round(b-a2,3);l['lip']=lip(p,a2,b)
        print(k,f,l['text'],'match',round(cor,3),'found at',round(s/SR,3),'vs',t,'gain',[round(v,2) for v in G],'peak',round(float(np.abs(Y[o:o+n]).max()),2))
    sf.write(wav,Y,SR,subtype='PCM_16')
json.dump(T,open(P,'w'))
