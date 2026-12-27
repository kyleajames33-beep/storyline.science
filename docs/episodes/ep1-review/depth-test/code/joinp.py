"""scenes 1 to 6 with moving parts, as one film. p1_x and p1_y replace two stretches of the opening. same sound as before"""
import subprocess,numpy as np,cv2,soundfile as sf,os
src=open('join.py').read().split("n6=[")[0];exec(src)
N=lambda f:int(cv2.VideoCapture(f).get(7))
def cut(f,a,b,o):
    """frames a..b-1 of f, encoded like the rest"""
    if os.path.exists(o) and os.path.getmtime(o)>os.path.getmtime(f) and N(o)==b-a:return o
    subprocess.run(f"ffmpeg -y -v error -i {f} -vf trim=start_frame={a}:end_frame={b},setpts=PTS-STARTPTS -an -c:v libx264 -crf 15 -preset veryfast -threads 2 -pix_fmt yuv420p -r 24 {o}",shell=True,check=True);assert N(o)==b-a,(o,N(o),b-a);return o
op=[cut('p1_a.mp4',0,687,'_o1.mp4'),'p1_x.mp4',cut('p1_a.mp4',848,1009,'_o2.mp4'),cut('p1_b.mp4',0,1100-1009,'_o3.mp4'),'p1_y.mp4',cut('p1_b.mp4',1268-1009,1009,'_o4.mp4')];assert nf(op)==2018,nf(op)
of=['p3_0.mp4','p3_1.mp4'];n6=[cut('p6_0.mp4',0,185,'_r1.mp4'),'p6_x.mp4',cut('p6_0.mp4',272,413,'_r2.mp4'),'p6_1.mp4'];nb=['p6b_0.mp4','p6b_1.mp4']
sf.write('pre6all.wav',np.vstack([fit('pre6.wav',nf(n6)),fit('pre6b.wav',nf(nb))]),48000);sf.write('s13.wav',np.vstack([fit('mix.wav',nf(op)),fit('mix3.wav',nf(of))]),48000)
SC=[('s13.wav',op+of),('pre4.wav',['p4_0.mp4',cut('p4_1.mp4',0,581-547,'_q1.mp4'),'p4_x.mp4',cut('p4_1.mp4',633-547,547,'_q2.mp4')]),('pre5.wav',['p5_0.mp4','p5_1.mp4']),('pre6all.wav',n6+nb)];X=[];L=[]
for i,(w,P) in enumerate(SC):level(w,f'_l{i}.wav');n=nf(P);X.append(fit(f'_l{i}.wav',n));L+=[f'file {q}' for q in P];print(w,n,round(n/24,2),lufs(f'_l{i}.wav'))
open('jallp.txt','w').write('\n'.join(L));sf.write('mixall.wav',np.vstack(X),48000)
subprocess.run('ffmpeg -y -v error -f concat -safe 0 -i jallp.txt -i mixall.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k ep1p.mp4 && ffmpeg -y -v error -i ep1p.mp4 -vf scale=1280:-2 -c:v libx264 -crf 21 -preset veryfast -c:a copy -movflags +faststart ep1p-720.mp4',shell=True,check=True);print(lufs('ep1p.mp4'),N('ep1p.mp4'))
