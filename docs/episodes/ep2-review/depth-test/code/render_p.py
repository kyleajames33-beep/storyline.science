"""same as render3.py for the moving-parts version: python3 render_p.py i n  -> v4_i.mp4"""
import sys,subprocess,os;from shots_p import *
i,n=int(sys.argv[1]),int(sys.argv[2]);N=round(END3*24);a,b=N*i//n,N*(i+1)//n
p=subprocess.Popen(['ffmpeg','-y','-v','error','-f','rawvideo','-pix_fmt','bgr24','-s','1920x1080','-r','24','-i','-','-c:v','libx264','-crf','17','-preset','veryfast','-threads','1','-pix_fmt','yuv420p',f'v4_{i}.tmp.mp4'],stdin=subprocess.PIPE)
cv2.setNumThreads(1)
for f in range(a,b):p.stdin.write(frame3(f/24).tobytes())
p.stdin.close();assert p.wait()==0;os.rename(f'v4_{i}.tmp.mp4',f'v4_{i}.mp4');print('done',i,b-a)
