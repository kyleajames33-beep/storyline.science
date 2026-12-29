# scene 14: the last card stays 3 seconds longer (END 32.5), and its music goes on with it. everything up to 24.5 s is untouched. preL14-r6-before.wav -> preL14.wav
import numpy as np,soundfile as sf,mixe2 as M
SR=48000;END=32.5;y,_=sf.read('/home/claude/w/ep2d/preL14-r6-before.wav',dtype='float64');k=int(24.5*SR)
def mus(ev,end):
    m=M.Mix('L14');m.X=np.zeros((int(END*SR),2));m.N=len(m.X);m.END=end;m.music(ev,-27);return m.X
m=M.Mix('L14');t=m.beat('croak')[0]+1.2;old=[('guitar',62,t,None,.55),('guitar',64,t+.45,None,.55),('guitar',67,t+.9,None,.6),('guitar',43,t+.9,None,.5),('cb',31,t+.9,3.2,.42),('vc',43,t+1.,3.2,.34),('vlapz',58,t+2.1,None,.4),('guitar',59,t+2.6,None,.4),('guitar',67,t+3.2,None,.42)]
new=old+[('guitar',64,t+4.0,None,.40),('guitar',62,t+4.55,None,.42),('cb',31,t+4.55,2.6,.36),('vc',43,t+4.6,2.6,.28),('guitar',59,t+5.2,None,.36),('guitar',55,t+5.9,None,.40)]
lv=lambda q,a,b:round(20*np.log10(np.sqrt(np.mean(q[int(a*SR):int(b*SR)]**2))+1e-7),1)
A,B=mus(old,29.5),mus(new,END);g=10**((lv(y,25,27)-lv(B,25,27))/20);print('old mix',lv(y,25,27),'old music again',lv(A,25,27),'new',lv(B*g,25,27),lv(B*g,29,31))
z=np.zeros((int(END*SR),2));z[:k]=y[:k];z[k:]+=B[k:]*g;assert abs(z).max()<.97;sf.write('/home/claude/w/ep2d/preL14.wav',z,SR,subtype='PCM_16');print(len(z)/SR,'peak',round(abs(z).max(),2),[lv(z,a,a+.5) for a in np.arange(27.5,32.5,.5)])
