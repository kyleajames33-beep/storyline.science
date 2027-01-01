"""Take a little strength out of the colours of a background so that it passes check.py picture. The light and the lines stay as drawn.  python3 tone.py IN.png OUT.png [factor .80]"""
import sys,cv2,numpy as np
k=float(sys.argv[3]) if len(sys.argv)>3 else .8
l=cv2.cvtColor(cv2.imread(sys.argv[1]),cv2.COLOR_BGR2LAB).astype(np.float32);l[...,1:]=128+(l[...,1:]-128)*k;cv2.imwrite(sys.argv[2],cv2.cvtColor(l.clip(0,255).astype(np.uint8),cv2.COLOR_LAB2BGR))
