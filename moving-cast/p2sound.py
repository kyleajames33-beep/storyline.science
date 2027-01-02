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
    J['P2']=dict(wav='/tmp/j5/sys/p2.wav',END=END,lines=[dict(who=w,t=t,d=round(b-a,3),text=s,lip=g['lip'](D+f'aud/{f}.mp3',a,b)) for w,f,a,b,t,s in L],beats=[],acts=[TM['spit1'],TM['spit2'],TM['clasp']]);json.dump(J,open('/home/claude/w/kit/lips/talk.json','w'))
plan=lambda n:(L,[],END)
RG=np.random.default_rng(5)
def noise(n,a,b,at,dc):t=np.arange(n)/SR;return sosfilt(butter(2,[a,b],'bp',fs=SR,output='sos'),RG.standard_normal(n))*np.minimum(1,t/at)*np.exp(-np.maximum(0,t-at)/dc)
def breath(n,lo,hi,up,dc,flut=0):      # air pushed out between the lips: swells, breaks off
    t=np.arange(n)/SR;e=np.minimum(1,t/up)**1.6*np.exp(-np.maximum(0,t-up)/dc);y=sosfilt(butter(2,[lo,hi],'bp',fs=SR,output='sos'),RG.standard_normal(n))
    return y*e*(1 if not flut else .55+.45*np.sign(np.sin(2*np.pi*flut*t+1.1*np.sin(2*np.pi*9*t))))
def spit(m,t,k=0,g=-27):
    # the first is short and sure of itself. the second comes in two goes, longer, with the lips fluttering (ChatGPT, 2 Jan: the same spit twice, a pop and a drop)
    if k==0:y=breath(int(.15*SR),900,6500,.055,.03);put(m,y,t-.05,g);put(m,noise(int(.09*SR),500,2400,.003,.02),t+.012,g-5)
    else:y=breath(int(.10*SR),800,4200,.05,.02,38);put(m,y,t-.17,g-7);y=breath(int(.24*SR),700,5600,.07,.06,46);put(m,y,t-.06,g+1);put(m,noise(int(.12*SR),350,1800,.004,.03),t+.03,g-4)
    put(m,noise(int(.10*SR),220,1500 if k else 1900,.002,.022),t+.2,g-8)
def clasp(m,t,g=-25):
    n=int(.14*SR);put(m,noise(n,260,2600,.001,.022),t,g);m.add(F1+'dip.mp3',.09,.30,t+.004,g-9,.004,.12,lp=2600)
def squelch(m,t,k=0,g=-36):      # two damp palms that give a little: soft, low, no squeak
    n=int((.26,.22,.30)[k%3]*SR);tt=np.arange(n)/SR;y=sosfilt(butter(2,[180,(900,760,1050)[k%3]],'bp',fs=SR,output='sos'),RG.standard_normal(n))*np.sin(np.pi*tt/tt[-1])**1.3*(.6+.4*np.sin(2*np.pi*(21+4*k%3)*tt));put(m,y,t-.08,g)
if len(sys.argv)>1:
    m=Mix('P2');m.bed(Q+'garden2.wav',-49);m.add(F1+'tap.mp3',1.5,1.72,TM['stand']-.03,-36,.004,.1,lp=2600)
    spit(m,TM['spit1'],0);spit(m,TM['spit2'],1);clasp(m,TM['clasp'])
    for i,p in enumerate(TM['pumps']):p<TM['cuts'][-1] and squelch(m,p,i,-35)
    pencil(m,TM['write'],-33,.95);m.save();raw='/home/claude/w/ep4d/preP2.wav'
    e=subprocess.run(['ffmpeg','-hide_banner','-i',raw,'-af','loudnorm=I=-16.5:TP=-1.5:print_format=json','-f','null','-'],capture_output=True,text=True).stderr;q=json.loads(e[e.rindex('{'):]);print('loudness',q['input_i'])
    subprocess.run(['ffmpeg','-v','error','-y','-i',raw,'-af',f"volume={min(8,-18-float(q['input_i']))}dB,alimiter=limit=.72:level=false",sys.argv[1]],check=True);mouths()
