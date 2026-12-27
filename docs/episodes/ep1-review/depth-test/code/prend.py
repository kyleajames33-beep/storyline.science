import sys,subprocess,os;from ptest import *
i,n=int(sys.argv[1]),int(sys.argv[2]);N=round((T1-T0)*24);a,b=N*i//n,N*(i+1)//n;cv2.setNumThreads(1)
p=subprocess.Popen(['ffmpeg','-y','-v','error','-f','rawvideo','-pix_fmt','bgr24','-s','1920x1080','-r','24','-i','-','-c:v','libx264','-crf','17','-preset','veryfast','-threads','1','-pix_fmt','yuv420p',f'pt_{i}.tmp.mp4'],stdin=subprocess.PIPE)
for f in range(a,b):p.stdin.write(shot(f/24).tobytes())
p.stdin.close();assert p.wait()==0;os.rename(f'pt_{i}.tmp.mp4',f'pt_{i}.mp4')
