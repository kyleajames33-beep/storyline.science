import sys;from shots2 import *
x,y,w,h=map(int,sys.argv[1].split(','));n=int(sys.argv[2]);o=[cv2.resize(frame2(float(q))[y:y+h,x:x+w],(1920//n,int(1920/n*h/w)),interpolation=cv2.INTER_AREA) for q in sys.argv[3:]];o+=[o[-1]*0]*(-len(o)%n);cv2.imwrite('/tmp/z.jpg',cv2.convertScaleAbs(np.vstack([np.hstack(o[i:i+n]) for i in range(0,len(o),n)]),alpha=1.35))
