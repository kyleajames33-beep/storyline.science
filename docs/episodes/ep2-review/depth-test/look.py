import sys;from shots import *
Q=[float(q) for q in sys.argv[1:]];o=[cv2.resize(frame(q),(960,540),interpolation=cv2.INTER_AREA) for q in Q];o+=[o[-1]*0]*(len(o)%2);cv2.imwrite('/tmp/s.jpg',np.vstack([np.hstack(o[i:i+2]) for i in range(0,len(o),2)]))
