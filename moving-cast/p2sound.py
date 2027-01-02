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
def wet(n,lo,hi,rate,dc):   # many tiny drops, each a soft tick of its own: wet, where plain noise is air and a square flutter is tearing paper (ChatGPT, 2 Jan, second time)
    y=np.zeros(n);k=int(rate*n/SR);at=np.sort(RG.integers(0,max(1,n-400),k));d=np.arange(360)/SR
    for a in at:f=RG.uniform(lo,hi);y[a:a+360]+=RG.uniform(.3,1)*np.sin(2*np.pi*f*d*(1+2.2*d/d[-1]*.25))*np.exp(-d/RG.uniform(.0009,.0026))
    t=np.arange(n)/SR;return y*np.exp(-t/dc)
def spit(m,t,k=0,g=-27):
    # lips open with a soft pop, air and drops together, then it lands. k=0 James: short, high, sure of himself. k=1 Jayden: has to push twice, lower, more of it, lands heavier
    pop=lambda f,d:np.sin(2*np.pi*f*np.arange(int(.03*SR))/SR*(1-.25*np.arange(int(.03*SR))/SR/.03))*np.exp(-np.arange(int(.03*SR))/SR/d)
    g-=4
    if k==0:put(m,pop(300,.009),t-.03,g-9);put(m,breath(int(.13*SR),1300,4400,.035,.03),t-.04,g-4);put(m,wet(int(.13*SR),1700,4300,420,.045),t-.02,g);m.add(F1+'dip.mp3',.11,.24,t+.16,g-11,.003,.07,hp=500,lp=4200)
    else:t+=.05;put(m,breath(int(.09*SR),600,2600,.045,.02),t-.2,g-12);put(m,pop(210,.009),t-.05,g-1);put(m,breath(int(.19*SR),800,3600,.05,.05),t-.05,g-4);put(m,wet(int(.19*SR),900,3000,460,.07),t-.04,g);m.add(F1+'dip.mp3',.5,.68,t+.19,g-4,.003,.1,lp=2300)
def clasp(m,t,g=-25):
    n=int(.14*SR);put(m,noise(n,260,2600,.001,.022),t,g);m.add(F1+'dip.mp3',.09,.30,t+.004,g-9,.004,.12,lp=2600)
def squelch(m,t,k=0,g=-38):      # wet palms give a little: only the soft dark end of a dip in water (ChatGPT, 2 Jan: this one works, the small claps sounded like footsteps)
    a,b=((.5,.66),(.52,.7),(.49,.63))[k%3];m.add(F1+'dip.mp3',a,b,t-.02,g,.03,.09,hp=150,lp=(1200,950,1400)[k%3])
def barefeet(m,t,g=-33):put(m,noise(int(.14*SR),70,420,.006,.035),t,g);put(m,noise(int(.05*SR),600,2200,.003,.012),t,g-14)
def strokes(m,t,g=-36):          # she writes: three short strokes with a gap between them
    for a,d,o in((1.22,.15,0),(1.5,.11,.27),(1.74,.2,.5)):m.add(Q+'pencil.mp3',a,a+d,t+o,g-2,.02,.05,hp=1500,lp=9000);put(m,wet(int(d*SR),2600,6000,260,9),t+o,g-7)
if len(sys.argv)>1:
    m=Mix('P2');m.bed(Q+'garden2.wav',-49);barefeet(m,TM['stand'])
    spit(m,TM['spit1'],0);spit(m,TM['spit2'],1);clasp(m,TM['clasp'])
    for i,p in enumerate(TM['pumps'][:5]):squelch(m,p,i,-37 if p<TM['cuts'][-1] else -40)
    strokes(m,TM['write']+.06);m.save();raw='/home/claude/w/ep4d/preP2.wav'
    e=subprocess.run(['ffmpeg','-hide_banner','-i',raw,'-af','loudnorm=I=-16.5:TP=-1.5:print_format=json','-f','null','-'],capture_output=True,text=True).stderr;q=json.loads(e[e.rindex('{'):]);print('loudness',q['input_i'])
    subprocess.run(['ffmpeg','-v','error','-y','-i',raw,'-af',f"volume={min(8,-18-float(q['input_i']))}dB,alimiter=limit=.72:level=false",sys.argv[1]],check=True);mouths()
