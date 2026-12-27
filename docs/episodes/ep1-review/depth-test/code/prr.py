"""render one scene file: prr.py MODULE from to out   (seconds of that scene). module needs frame(t)"""
import sys,subprocess,os,importlib;sys.path.insert(0,'/home/claude/w/ep1d');import cv2
m=importlib.import_module(sys.argv[1]);f=getattr(m,'frame',None) or m.film;a,b=round(float(sys.argv[2])*24),round(float(sys.argv[3])*24);o=sys.argv[4];cv2.setNumThreads(1)
p=subprocess.Popen(['ffmpeg','-y','-v','error','-f','rawvideo','-pix_fmt','bgr24','-s','1920x1080','-r','24','-i','-','-c:v','libx264','-crf','17','-preset','veryfast','-threads','1','-pix_fmt','yuv420p',o+'.tmp.mp4'],stdin=subprocess.PIPE)
for i in range(a,b):p.stdin.write(f(i/24).tobytes())
p.stdin.close();assert p.wait()==0;os.rename(o+'.tmp.mp4',o);print('done',o,b-a)
