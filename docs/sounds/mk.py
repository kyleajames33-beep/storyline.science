from env import load
import numpy as np,parselmouth,subprocess,soundfile as sf
from parselmouth.praat import call
sr=44100;C='/home/claude/w/ep2d/aud/M1a.mp3'
def edge(x,a=.004,b=.006):
    x=x.copy();n,m=int(a*sr),int(b*sr);x[:n]*=np.linspace(0,1,n)**2*(3-2*np.linspace(0,1,n));x[-m:]*=np.linspace(1,0,m);return x
def shape(f,a,b,cont,dur=1,pad=.12):      # a stretch of a take with a new melody and length (Praat, overlap-add)
    y=load(f,a-pad,b+pad);s=parselmouth.Sound(y,sr);M=call(s,'To Manipulation',.005,110,500)
    T=call('Create PitchTier','t',0,s.duration)
    for t,h in cont:call(T,'Add point',pad+t*(b-a),h)
    call([M,T],'Replace pitch tier')
    D=call('Create DurationTier','d',0,s.duration);call(D,'Add point',.01,dur);call(D,'Add point',s.duration-.01,dur);call([M,D],'Replace duration tier')
    z=call(M,'Get resynthesis (overlap-add)').values[0];return z[int(pad*dur*sr):int((b+pad-a)*dur*sr)]
rms=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9)
def build(src,a,b,cont,dur,gap,lvl,out,isdur=1):
    Is=load(C,23.08,23.213);cl=load(C,23.362,23.80);th=shape(src,a,b,cont,dur);th=th*10**((lvl-rms(th))/20)
    # z runs into the soft th: a short overlap
    o=int(.012*sr);x=np.concatenate([Is,np.zeros(len(th)+int(gap*sr)+len(cl))]);Is2=edge(Is,.003,.012);x[:]=0;x[:len(Is2)]=Is2;p=len(Is2)-o;x[p:p+len(th)]+=edge(th,.012,.008);p+=len(th)+int(gap*sr);x[p:p+len(cl)]+=edge(cl,.002,.01);x=x[:p+len(cl)];sf.write(out,x,sr);print(out,round(len(x)/sr,3),'that',round(rms(th),1))
A='/home/claude/w/ep3d/aud/M1a.mp3';B='/home/claude/w/ep4d/aud/M1a.mp3'
build(A,10.262,10.505,[(0,200),(.2,205),(.4,226),(.7,262),(1,285)],.88,.055,-23,'c1.wav')
build(B,6.895,7.155,[(0,198),(.2,204),(.4,218),(.7,250),(1,290)],.86,.055,-23,'c2.wav')
build(B,6.895,7.155,[(0,205),(.2,220),(.4,255),(.7,262),(1,240)],.8,.05,-23,'c3.wav')
build(A,10.262,10.505,[(0,205),(.2,222),(.4,262),(.7,270),(1,245)],.82,.05,-23,'c4.wav')
