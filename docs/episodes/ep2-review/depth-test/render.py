import sys,subprocess;from shots import *
i,n=int(sys.argv[1]),int(sys.argv[2]);N=int(END*FPS);a,b=N*i//n,N*(i+1)//n
p=subprocess.Popen(['ffmpeg','-y','-v','error','-f','rawvideo','-pix_fmt','bgr24','-s','1920x1080','-r','24','-i','-','-c:v','libx264','-crf','17','-preset','veryfast','-threads','1','-pix_fmt','yuv420p',f'out{i}.tmp.mp4'],stdin=subprocess.PIPE)
cv2.setNumThreads(1)
for f in range(a,b):p.stdin.write(frame(f/24).tobytes())
p.stdin.close();assert p.wait()==0;import os;os.rename(f'out{i}.tmp.mp4',f'out{i}.mp4');print('done',i)
