"""Sound and timing of the second small batch (Episode 4, 2 Jan 2027). python3 p2sound.py OUT.wav ; also writes lips/talk.json['P2'] (then phones.py lips/talk.json P2)"""
import sys,os,json,shutil,subprocess
sys.path.insert(0,'/home/claude/w/ep4d');src=open('/home/claude/w/ep4d/mix4.py').read();exec(src[:src.index("if __name__")])
for a,b in (('J2a','Eferal'),('M1a','Eclean')):
    if not os.path.exists(D+f'aud/{b}.mp3'):shutil.copy(f'/home/claude/w/ep2d/aud/{a}.mp3',D+f'aud/{b}.mp3')
TM=json.load(open('/home/claude/w/kit/p2time.json'));T=TM['lines'];END=TM['END']
SRC={"I'll have the cowpox, if you have your needle.":('james','B9a',.29,3.0),"Oh, that is feral.":('jay','Eferal',.03,2.27),"Is it clean?":('mate','Eclean',23.02,23.92),"No.":('des','D1a',2.53,3.41)}
L=[(*SRC[k],T[k],k) for k in T]
def mouths():
    g={};s=open('/home/claude/w/kit/talk.py').read();exec(s[:s.index("def words(")],g);J=json.load(open('/home/claude/w/kit/lips/talk.json'))
    J['P2']=dict(wav='/tmp/j5/sys/p2.wav',END=END,lines=[dict(who=w,t=t,d=round(b-a,3),text=s,lip=g['lip'](D+f'aud/{f}.mp3',a,b)) for w,f,a,b,t,s in L],beats=[]);json.dump(J,open('/home/claude/w/kit/lips/talk.json','w'))
plan=lambda n:(L,[],END)
RG=np.random.default_rng(5)
def noise(n,a,b,at,dc):t=np.arange(n)/SR;return sosfilt(butter(2,[a,b],'bp',fs=SR,output='sos'),RG.standard_normal(n))*np.minimum(1,t/at)*np.exp(-np.maximum(0,t-at)/dc)
def spit(m,t,g=-27):
    n=int(.16*SR);tt=np.arange(n)/SR;y=noise(n,1400,7500,.002,.028)+.5*np.roll(noise(n,2500,9000,.002,.02),int(.030*SR))+.9*np.sin(2*np.pi*(150*tt-260*tt**2))*np.exp(-tt/.014)*.5;put(m,y,t,g);m.add(F2+'plop.mp3',0,.13,t+.20,g-9,.002,.06,hp=300)
def clasp(m,t,g=-25):
    n=int(.14*SR);put(m,noise(n,260,2600,.001,.022),t,g);m.add(F1+'dip.mp3',.09,.34,t+.01,g-5,.004,.12,lp=3800);m.add(F1+'wash.mp3',2.44,2.74,t+.02,g-4,.01,.1)
def squelch(m,t,k=0,g=-34):a=(2.46,3.26,4.08)[k%3];m.add(F1+'wash.mp3',a,a+.24,t,g,.02,.1,hp=250)
if len(sys.argv)>1:
    m=Mix('P2');m.bed(Q+'garden2.wav',-49);m.add(F1+'tap.mp3',1.5,1.72,TM['stand']-.03,-36,.004,.1,lp=2600)
    spit(m,TM['spit1']);spit(m,TM['spit2']);clasp(m,TM['clasp'])
    for i,p in enumerate(TM['pumps']):squelch(m,p,i,-33 if p<TM['cuts'][-1] else -40)
    pencil(m,TM['write'],-38,.95);m.save();raw='/home/claude/w/ep4d/preP2.wav'
    e=subprocess.run(['ffmpeg','-hide_banner','-i',raw,'-af','loudnorm=I=-16.5:TP=-1.5:print_format=json','-f','null','-'],capture_output=True,text=True).stderr;q=json.loads(e[e.rindex('{'):]);print('loudness',q['input_i'])
    subprocess.run(['ffmpeg','-v','error','-y','-i',raw,'-af',f"volume={min(8,-18-float(q['input_i']))}dB,alimiter=limit=.72:level=false",sys.argv[1]],check=True);mouths()
