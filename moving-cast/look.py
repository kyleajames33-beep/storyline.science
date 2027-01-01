"""Does a film look like Episodes 1 and 2?  python3 look.py FILM...   one picture every 2 s, measured."""
import subprocess,sys,numpy as np,cv2
W,H=640,360
def frames(f,fps=.5):
    p=subprocess.Popen(['ffmpeg','-v','error','-i',f,'-vf',f'fps={fps},scale={W}:{H}:flags=area','-f','rawvideo','-pix_fmt','bgr24','-'],stdout=subprocess.PIPE)
    while True:
        b=p.stdout.read(W*H*3)
        if len(b)<W*H*3:break
        yield np.frombuffer(b,np.uint8).reshape(H,W,3)
def one(a):
    h=cv2.cvtColor(a,cv2.COLOR_BGR2HSV).astype(np.float32);s=h[...,1]/255;v=h[...,2]/255
    g=cv2.cvtColor(a,cv2.COLOR_BGR2GRAY).astype(np.float32)
    candy=((s>.55)&(v>.62)).mean()                                   # loud colour
    m=cv2.blur(g,(16,16));sd=np.sqrt(np.maximum(cv2.blur(g*g,(16,16))-m*m,0));empty=(sd<2.2).mean()    # bare, unbroken areas
    e=cv2.Canny(a,60,140).mean()/255                                 # how much is drawn
    dark=(v<.45).mean();L=cv2.cvtColor(a,cv2.COLOR_BGR2LAB).astype(np.float32);chroma=np.hypot(L[...,1]-128,L[...,2]-128).mean()
    big=cv2.resize(g,(16,9),interpolation=cv2.INTER_AREA);light=big.std()      # light and shade across the picture
    return candy,empty,e,dark,chroma,light
def film(f):return np.array([one(a) for a in frames(f)])
if __name__=='__main__':
    print('%-34s'%'',' loud  empty  drawn  dark  chroma  light')
    for f in sys.argv[1:]:
        x=film(f);m=x.mean(0);print('%-34s'%f.split('/')[-1][:34],' %4.1f%%  %4.1f%%  %4.1f%%  %4.1f%%  %4.1f   %4.1f'%(m[0]*100,m[1]*100,m[2]*100,m[3]*100,m[4],m[5]),'| seconds louder than 25%%: %d%%, emptier than 45%%: %d%%'%(100*(x[:,0]>.25).mean(),100*(x[:,1]>.45).mean()))
