"""join the last four saved pieces of a ChatGPT picture (1266 wide window at 1.5: pieces 950x783, offsets 723 and 159); finds by itself which piece goes where.  python3 grab.py OUT.png [dy]"""
import sys,glob,os,cv2,numpy as np,itertools
dy=int(sys.argv[2]) if len(sys.argv)>2 else 159
F=[f for f in sorted(glob.glob('/tmp/claude-tool-results/*/*.png'),key=lambda f:int(f.split('blob-')[1].split('-')[0]) if 'blob-' in f else 0) if 'chrome-blob' in f];P=[]
for f in reversed(F):
    a=cv2.imread(f)
    if a is not None and abs(a.shape[1]-950)<2 and a.shape[0]>700:
        h=a.shape[0];P.append(cv2.copyMakeBorder(a,0,783-h if h<783 else 0,0,max(0,950-a.shape[1]),cv2.BORDER_REPLICATE)[:783,:950])
    if len(P)==4:break
D=lambda x,y:np.abs(x.astype(int)-y).mean();best=None
for a,b,c,d in itertools.permutations(P):
    e=max(D(a[:,725:948],b[:,2:225]),D(a[dy:780],c[:780-dy]),D(b[dy:780],d[:780-dy]))
    if best is None or e<best[0]:best=(e,a,b,c,d)
e,a,b,c,d=best;H=dy+782;o=np.zeros((H,1672,3),np.uint8);o[dy:H,723:1671]=d[:782,:948];o[dy:H,:950]=c[:782];o[:782,723:1671]=b[:782,:948];o[:782,:950]=a[:782];o[:,1671]=o[:,1670]
os.makedirs(os.path.dirname(sys.argv[1]) or '.',exist_ok=True);cv2.imwrite(sys.argv[1],o);print(sys.argv[1],o.shape[:2],'overlap error %.2f'%e,'OK' if e<3 else 'BAD')
