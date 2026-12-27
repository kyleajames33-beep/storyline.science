import sys,subprocess,os;from ep1s4 import *
i,n=int(sys.argv[1]),int(sys.argv[2]);R=[float(v) for v in sys.argv[3:5]] or [0,END];a0,b0=round(R[0]*24),round(R[1]*24);N=b0-a0;a,b=a0+N*i//n,a0+N*(i+1)//n;o=sys.argv[5] if len(sys.argv)>5 else 'v1'
p=subprocess.Popen(['ffmpeg','-y','-v','error','-f','rawvideo','-pix_fmt','bgr24','-s','1920x1080','-r','24','-i','-','-c:v','libx264','-crf','17','-preset','veryfast','-threads','1','-pix_fmt','yuv420p',f'{o}_{i}.tmp.mp4'],stdin=subprocess.PIPE);cv2.setNumThreads(1)
for f in range(a,b):p.stdin.write(frame(f/24).tobytes())
p.stdin.close();assert p.wait()==0;os.rename(f'{o}_{i}.tmp.mp4',f'{o}_{i}.mp4');print('done',i)
