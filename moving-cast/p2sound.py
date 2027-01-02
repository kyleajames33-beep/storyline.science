"""Sound and timing of the second small batch (Episode 4, 2 Jan 2027). python3 p2sound.py OUT.wav ; also writes lips/talk.json['P2'] (then phones.py lips/talk.json P2)"""
import sys,os,json,shutil,subprocess
sys.path.insert(0,'/home/claude/w/ep4d');src=open('/home/claude/w/ep4d/mix4.py').read();exec(src[:src.index("if __name__")])
for a,b in (('J2a','Eferal'),('M1a','Eclean')):
    if not os.path.exists(D+f'aud/{b}.mp3'):shutil.copy(f'/home/claude/w/ep2d/aud/{a}.mp3',D+f'aud/{b}.mp3')
TM=json.load(open('/home/claude/w/kit/p2time.json'));T=TM['lines'];END=TM['END']
SRC={"I'll have the cowpox, if you have your needle.":('james','B9a',.29,3.0),"Oh, that is feral.":('jay','Eferal',.03,2.27),"Is that clean?":('mate','Ethat',0,.82),"No.":('des','D1a',2.53,3.41)}
L=[(*SRC[k],T[k],k) for k in T]
def mouths():
    g={};s=open('/home/claude/w/kit/talk.py').read();exec(s[:s.index("def words(")],g);J=json.load(open('/home/claude/w/kit/lips/talk.json'))
    J['P2']=dict(wav='/tmp/j5/sys/p2.wav',END=END,lines=[dict(who=w,t=t,d=round(b-a,3),text=s,lip=g['lip'](D+f'aud/{f}.mp3',a,b)) for w,f,a,b,t,s in L],beats=[],acts=[TM['spit1'],TM['spit2'],TM['clasp']]);json.dump(J,open('/home/claude/w/kit/lips/talk.json','w'))
plan=lambda n:(L,[],END)
# every effect is a recording (CC0), chosen by ear from a numbered reel of 47 (ChatGPT, 2 Jan, 6:12 pm; sfxlib/take.py cuts them). what was built by the computer before sounded like air, paper and footsteps (Kyle, 5:36 pm: "the sound effects aren't great")
W_=lambda n:Q+n+'.wav'
def spit(m,t,k=0):      # 0 James: quick, done it a hundred times. 1 Jayden: pushes, then it lands wet
    if k==0:m.add(W_('spit-small'),0,.34,t-.05,-26.5,.003,.08,lp=7000)      # the quick one squeaked like a spray bottle
    else:m.add(W_('spit-long'),0,.31,t-.05,-26,.003,.11)      # the push and the first wet drop only: the rest was too much for what comes out of him
def clasp(m,t):m.add(W_('slap'),0,.26,t-.008,-21,.001,.05);m.add(W_('wet-burst'),0,.27,t-.012,-33,.002,.06)
def squelch(m,t,k,g):n,a=(('squelch1',.06),('squelch2',0),('squelch3',0))[k%3];m.add(W_(n),a,.38,t-.10,g,.01,.07,lp=7000)
def barefeet(m,t,k=2):      # skin on stone, one foot a little after the other, the weight under it
    if k==0:m.add(W_('slap'),0,.2,t,-29,.001,.05,lp=2200);m.add(W_('slap'),0,.2,t+.055,-33,.001,.05,lp=1700)
    elif k==1:m.add(W_('feet'),0,.75,t-.01,-28,.003,.1)
    else:m.add(W_('slap'),0,.2,t,-34,.001,.05,lp=1500);m.add(W_('slap2'),0,.12,t+.06,-38,.001,.05,lp=1300);m.add(W_('feet-soft'),0,.14,t+.004,-30,.001,.04,lp=800)
def strokes(m,t,g=-38.5):m.add(W_('pencil'),0,.9,t,g,.02,.08,hp=300)
def effects(m):
    barefeet(m,TM['stand']);spit(m,TM['spit1'],0);spit(m,TM['spit2'],1);clasp(m,TM['clasp'])
    # no squelches during the shake: every kind of them was heard as something else (boot in the mud, chewing, a plop). the wet is in the clap
    m.add(W_('wood'),0,.2,2.93,-43,.002,.06,lp=1500)      # the biscuit is put down on the stool
    strokes(m,TM['write']+.04)
if len(sys.argv)>1:
    m=Mix('P2');m.bed(Q+'garden2.wav',-49);effects(m);m.save();raw='/home/claude/w/ep4d/preP2.wav'
    e=subprocess.run(['ffmpeg','-hide_banner','-i',raw,'-af','loudnorm=I=-16.5:TP=-1.5:print_format=json','-f','null','-'],capture_output=True,text=True).stderr;q=json.loads(e[e.rindex('{'):]);print('loudness',q['input_i'])
    subprocess.run(['ffmpeg','-v','error','-y','-i',raw,'-af',f"volume={min(8,-18-float(q['input_i']))}dB,alimiter=limit=.72:level=false",sys.argv[1]],check=True);mouths()
