import sys,time;from shots3 import *
Q=[float(q) for q in sys.argv[2:]];n=int(sys.argv[1]);t0=time.time();o=[cv2.resize(frame3(q),(1920//n,1080//n),interpolation=cv2.INTER_AREA) for q in Q];print((time.time()-t0)/len(Q));o+=[o[-1]*0]*(-len(o)%n);cv2.imwrite('/tmp/s.jpg',np.vstack([np.hstack(o[i:i+n]) for i in range(0,len(o),n)]))
