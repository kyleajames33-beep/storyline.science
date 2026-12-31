# scene 3 with its sounds on the new cuts: python3 m3sound.py OUT.wav
import sys,shutil,subprocess,json,os
sys.path.insert(0,'/home/claude/w/ep3d');src=open('/home/claude/w/ep3d/mix3.py').read();exec(src[:src.index("if __name__")])
T_='/tmp/scene3/snd/';os.makedirs(T_,exist_ok=True)
def noise(m,t,d,g,lo,hi,env,pan=0,seed=1,grain=0):
    """filtered noise with a shape: a car on gravel, a paper seal. env: function of 0..1. g: loudest peak"""
    r=np.random.default_rng(seed);n=int(d*SR);u=np.arange(n)/n;y=sosfilt(butter(2,[lo,hi],'bp',fs=SR,output='sos'),r.normal(0,1,n))
    if grain:k=max(8,int(SR/grain));y*=np.interp(np.arange(n),np.arange(0,n+k,k),r.random(len(np.arange(0,n+k,k)))**2.2)
    y*=env(u);y*=g/np.abs(y).max();a=int(t*SR);z=m.X[a:a+n];z+=y[:len(z),None]*np.array([1-max(0,pan),1+min(0,pan)])
def S3(m):
    m.bed(F1+'yard.mp3',-49,0,8.3,fo=.4);m.bed(F1+'yard.mp3',-57,8.2,None,fi=.4);m.music(arp(.2,(50,57,62,60),.5,.3),-33,(2.3,3))
    # a car pulls up hard outside, its door, the kitchen door
    noise(m,8.30,.72,.050,260,2400,lambda u:np.minimum(1,u*3)*(1-np.clip((u-.86)/.14,0,1)),.3,3,170);noise(m,8.30,.60,.045,45,150,lambda u:np.minimum(1,u*5)*(1-u)**.6,.3,4)
    m.add(F1+'slam.mp3',0,.8,9.0,-34,.005,.4,lp=1900,pan=.3);m.add(F1+'dooropen.mp3',0,.62,9.28,-32,.01,.3,pan=.25)
    m.add(F1+'creak.mp3',.1,.6,14.62,-41,.02,.3)                                    # she sits down on the couch
    _,a=m.line("I've got eleven");m.music([('cb',38,a+.05,3.4,.34),('vc',50,a+.3,3.0,.3)],-32,(a+2.6,a+3.4))
    m.music([('vc',57,36.9,2.6,.22),('cb',41,37.1,2.6,.22)],-35,(39.6,40.2))
    m.add(F1+'paper.mp3',0,.5,40.12,-41,.03,.25)                                    # on the cut she has turned the box over
    noise(m,41.925,.21,.115,1500,7600,lambda u:np.minimum(1,u*9)*(.45+.55*u)*(1-np.clip((u-.88)/.12,0,1)),.1,11,420);m.add(F1+'paper.mp3',.05,.5,41.95,-36,.005,.3)      # one tear
    m.drip(44.62,.010,210)                                                          # he swallows
    m.music(arp(45.0,(50,57,62,66),.42,.28),-35,(46.1,46.7))
m=Mix('S3');S3(m);keep='/home/claude/w/ep3d/preS3.wav';shutil.copy(keep,T_+'old3.wav');m.save();shutil.move(keep,T_+'raw3.wav');shutil.copy(T_+'old3.wav',keep)
e=subprocess.run(['ffmpeg','-hide_banner','-i',T_+'raw3.wav','-af','loudnorm=I=-16.5:TP=-1.5:print_format=json','-f','null','-'],capture_output=True,text=True).stderr;q=json.loads(e[e.rindex('{'):]);print('loudness was',q['input_i'])
subprocess.run(['ffmpeg','-v','error','-y','-i',T_+'raw3.wav','-af',f"volume={min(8,-18-float(q['input_i']))}dB,alimiter=limit=.72:level=false",sys.argv[1]],check=True)
