import sys,subprocess;from shots2 import *
i,n=int(sys.argv[1]),int(sys.argv[2]);N=round(END2*24);a,b=N*i//n,N*(i+1)//n
p=subprocess.Popen(['ffmpeg','-y','-v','error','-f','rawvideo','-pix_fmt','bgr24','-s','1920x1080','-r','24','-i','-','-c:v','libx264','-crf','17','-preset','veryfast','-threads','1','-pix_fmt','yuv420p',f'v2_{i}.tmp.mp4'],stdin=subprocess.PIPE)
cv2.setNumThreads(1)
for f in range(a,b):p.stdin.write(frame2(f/24).tobytes())
p.stdin.close();assert p.wait()==0;import os;os.rename(f'v2_{i}.tmp.mp4',f'v2_{i}.mp4');print('done',i)
