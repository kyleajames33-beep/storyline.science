"""scenes 1 to 6 as one film, each scene's sound held to the length of its picture"""
import subprocess,numpy as np,cv2,soundfile as sf
SC=[('ep1-scenes-1-3.mp4',['op4_0.mp4','op5_1.mp4','of3_0.mp4','of3_1.mp4']),('ep1-scene4.mp4',['s4f_0.mp4','s4f_1.mp4']),('ep1-scene5.mp4',None),('ep1-scene6.mp4',['s6n_0.mp4','s6n_1.mp4','s6b_0.mp4','s6b_1.mp4'])]
X=[];L=[]
for f,p in SC:
    p=p or [f];n=sum(int(cv2.VideoCapture(q).get(7)) for q in p);a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-vn','-ac','2','-ar','48000','-f','f32le','-'],capture_output=True).stdout,np.float32).reshape(-1,2);m=n*2000;b=np.zeros((m,2),np.float32);b[:min(m,len(a))]=a[:m];X.append(b);print(f,n,n/24,len(a)/48000)
    for q in p:
        if q==f:subprocess.run(['ffmpeg','-y','-v','error','-i',f,'-an','-c:v','copy','_v5.mp4'],check=True);q='_v5.mp4'
        L.append(f'file {q}')
open('jall.txt','w').write('\n'.join(L));sf.write('mixall.wav',np.vstack(X),48000)
subprocess.run('ffmpeg -y -v error -f concat -safe 0 -i jall.txt -i mixall.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k ep1-scenes-1-6.mp4',shell=True,check=True)
