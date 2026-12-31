# scene 6 with its sounds on the new cuts: python3 m6sound.py OUT.wav
import sys,shutil,subprocess,json,os
sys.path.insert(0,'/home/claude/w/ep3d');src=open('/home/claude/w/ep3d/mix3.py').read();exec(src[:src.index("if __name__")])
T_='/tmp/scene3/snd/';os.makedirs(T_,exist_ok=True)
def noise(m,t,d,g,lo,hi,env,pan=0,seed=1,grain=0):
    """filtered noise with a shape: a fork through a crust. env: function of 0..1. g: loudest peak"""
    r=np.random.default_rng(seed);n=int(d*SR);u=np.arange(n)/n;y=sosfilt(butter(2,[lo,hi],'bp',fs=SR,output='sos'),r.normal(0,1,n))
    if grain:k=max(8,int(SR/grain));y*=np.interp(np.arange(n),np.arange(0,n+k,k),r.random(len(np.arange(0,n+k,k)))**2.2)
    y*=env(u);y*=g/np.abs(y).max();a=int(t*SR);z=m.X[a:a+n];z+=y[:len(z),None]*np.array([1-max(0,pan),1+min(0,pan)])
def S6(m):
    m.bed(F1+'yard.mp3',-52)
    noise(m,.80,.12,.050,700,4200,lambda u:np.minimum(1,u*8)*(1-u)**1.6,.1,5,260);m.thud(.93,.018,170,.06)                 # tines through the crust, one finger stops them
    m.add(F1+'creak.mp3',.1,.6,4.78,-42,.02,.3)                                     # the doctor sits down
    m.add(F1+'wipe.mp3',.05,.5,5.05,-41,.05,.25);m.add(F1+'wipe.mp3',.1,.4,5.72,-41,.05,.25)                              # the wet cloth, turned over
    m.add(F1+'clank.mp3',0,.4,14.30,-36,.01,.2)                                     # the fork is down
    # "One." the same low notes as in the listen-through
    x,_=m.line('One.');m.music([('cb',38,x-1.0,4.2,.36),('vc',50,x-.2,3.6,.32),('vc',51,x+2.0,1.6,.3)],-31,(38.2,38.8))
    m.thud(39.655,.075,105,.14);m.add(F1+'clank.mp3',0,.5,39.66,-31,.004,.3);m.add(F1+'clank.mp3',0,.25,39.82,-39,.005,.15)      # the bowl lands, the plates and the spoon answer
    m.music([('cb',38,40.1,5,.32),('vc',49,40.3,4.6,.3)],-33)
    m.add(F1+'clank.mp3',0,.25,48.12,-39,.005,.15);m.add(F1+'wipe.mp3',.1,.3,48.86,-43,.03,.2)                             # the spoon comes out of the glass, and out of his hand
m=Mix('S6');S6(m);keep='/home/claude/w/ep3d/preS6.wav';shutil.copy(keep,T_+'old6.wav');m.save();shutil.move(keep,T_+'raw6.wav');shutil.copy(T_+'old6.wav',keep)
e=subprocess.run(['ffmpeg','-hide_banner','-i',T_+'raw6.wav','-af','loudnorm=I=-16.5:TP=-1.5:print_format=json','-f','null','-'],capture_output=True,text=True).stderr;q=json.loads(e[e.rindex('{'):]);print('loudness was',q['input_i'])
subprocess.run(['ffmpeg','-v','error','-y','-i',T_+'raw6.wav','-af',f"volume={min(8,-18-float(q['input_i']))}dB,alimiter=limit=.72:level=false",sys.argv[1]],check=True)
