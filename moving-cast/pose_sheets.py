"""Numbered sheets of drawings for the `hands` check.  python3 pose_sheets.py OUTDIR FIRSTNUMBER PIC PIC ...  (12 to a sheet; writes names.json next to them)"""
import sys,cv2,numpy as np,json,os
out,n0,*P=sys.argv[1:];n0=int(n0);C,R,W,H=4,3,520,600;names={}
for s in range(0,len(P),C*R):
    o=np.full((R*H,C*W,3),255,np.uint8)
    for k,f in enumerate(P[s:s+C*R]):
        a=cv2.imread(f,-1);assert a is not None,f
        if a.ndim==3 and a.shape[2]==4:al=a[...,3:]/255.;a=(a[...,:3]*al+255*(1-al)).astype(np.uint8)
        g=a.min(2)<235;ys=np.flatnonzero(g.any(1));xs=np.flatnonzero(g.any(0));a=a[max(0,ys[0]-8):ys[-1]+9,max(0,xs[0]-8):xs[-1]+9]
        m=min((W-16)/a.shape[1],(H-20)/a.shape[0]);b=cv2.resize(a,None,fx=m,fy=m,interpolation=cv2.INTER_AREA)
        y,x=k//C*H,k%C*W;yy,xx=y+H-8-b.shape[0],x+(W-b.shape[1])//2;o[yy:yy+b.shape[0],xx:xx+b.shape[1]]=b
        n=str(n0+s+k);names[n]=f;cv2.rectangle(o,(x+4,y+4),(x+26+20*len(n),y+44),(0,0,0),-1);cv2.putText(o,n,(x+12,y+36),0,1.1,(0,255,255),3)
    for i in range(1,C):o[:,i*W-1:i*W+1]=170
    for i in range(1,R):o[i*H-1:i*H+1]=170
    cv2.imwrite('%s/sheet%02d.jpg'%(out,s//(C*R)+1),o,[1,90])
json.dump(names,open(out+'/names.json','w'),indent=0);print(len(P),'drawings')
