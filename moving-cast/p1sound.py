"""Sound and timing of the first small batch (Episode 4, 2 Jan 2027). Recorded lines of 1 January at new times. python3 p1sound.py OUT.wav ; also writes lips/talk.json['P1']"""
import sys,os,json,shutil,subprocess
sys.path.insert(0,'/home/claude/w/ep4d');src=open('/home/claude/w/ep4d/mix4.py').read();exec(src[:src.index("if __name__")])
T=dict(zip(["That's yours, isn't it?","Mine's a needle.","Is it big?","It is smaller than that.","Are you scared?","Nah.","A bit."],[1.25,3.05,4.75,7.75,10.75,12.95,17.0]));END=19.6
L0=plan4.plan('S7')[0];L=[(*q[:4],T[q[5]],q[5]) for q in L0 if q[5] in T]
J=json.load(open('/home/claude/w/kit/lips/talk.json'));o=[{**l,'t':T[l['text']]} for l in J['J7']['lines'] if l['text'] in T];J['P1']=dict(wav='/tmp/j5/sys/p1.wav',END=END,lines=o,beats=[]);json.dump(J,open('/home/claude/w/kit/lips/talk.json','w'))
plan=lambda n:(L,[],END)
if len(sys.argv)>1:
    m=Mix('P1');m.bed(Q+'garden2.wav',-49);paper(m,1.0,-41,.45);m.add(Q+'crunch.mp3',0,.5,14.75,-36,.01,.1) if os.path.exists(Q+'crunch.mp3') else None
    m.save();raw='/home/claude/w/ep4d/preP1.wav'
    e=subprocess.run(['ffmpeg','-hide_banner','-i',raw,'-af','loudnorm=I=-16.5:TP=-1.5:print_format=json','-f','null','-'],capture_output=True,text=True).stderr;q=json.loads(e[e.rindex('{'):]);print('loudness',q['input_i'])
    subprocess.run(['ffmpeg','-v','error','-y','-i',raw,'-af',f"volume={min(8,-18-float(q['input_i']))}dB,alimiter=limit=.72:level=false",sys.argv[1]],check=True)
