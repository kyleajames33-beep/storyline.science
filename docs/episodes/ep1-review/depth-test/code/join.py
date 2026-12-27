"""scenes 1 to 6 as one film. each scene's sound is held to the length of its picture, at one loudness"""
import subprocess,re,numpy as np,cv2,soundfile as sf
R=lambda *a,**k:subprocess.run(a,capture_output=True,text=True,**k)
def lufs(p):return [float(v) for v in re.findall(r'(?:I|Peak):\s+(-?[\d.]+)',R('ffmpeg','-hide_banner','-i',p,'-af','ebur128=peak=true','-f','null','-').stderr)[-2:]]
nf=lambda P:sum(int(cv2.VideoCapture(q).get(7)) for q in P)
def level(p,out,I=-16.4):
    R('ffmpeg','-y','-v','error','-i',p,'-af',f'volume={I-lufs(p)[0]}dB,alimiter=limit=0.82:attack=3:release=60:level=0','-ar','48000',out)
def fit(p,n):x,_=sf.read(p);b=np.zeros((n*2000,2));b[:min(len(b),len(x))]=x[:len(b)];return b
n6=['s6n_0.mp4','s6n_1.mp4'];nb=['s6b_0.mp4','s6b_1.mp4'];sf.write('pre6all.wav',np.vstack([fit('pre6.wav',nf(n6)),fit('pre6b.wav',nf(nb))]),48000)
op=['op6_0.mp4','op6_1.mp4'];of=['of4_0.mp4','of4_1.mp4'];sf.write('s13.wav',np.vstack([fit('mix.wav',nf(op)),fit('mix3.wav',nf(of))]),48000)
SC=[('s13.wav',op+of),('pre4.wav',['s4g_0.mp4','s4g_1.mp4']),('pre5.wav',['s5g_0.mp4','s5g_1.mp4']),('pre6all.wav',n6+nb)]
X=[];L=[]
for i,(w,P) in enumerate(SC):level(w,f'_l{i}.wav');n=nf(P);X.append(fit(f'_l{i}.wav',n));L+=[f'file {q}' for q in P];print(w,n,round(n/24,2),lufs(f'_l{i}.wav'))
open('jall.txt','w').write('\n'.join(L));sf.write('mixall.wav',np.vstack(X),48000)
subprocess.run('ffmpeg -y -v error -f concat -safe 0 -i jall.txt -i mixall.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k ep1-scenes-1-6.mp4 && ffmpeg -y -v error -i ep1-scenes-1-6.mp4 -vf scale=1280:-2 -c:v libx264 -crf 21 -preset veryfast -c:a copy -movflags +faststart ep1-scenes-1-6-720.mp4',shell=True,check=True);print(lufs('ep1-scenes-1-6.mp4'))
