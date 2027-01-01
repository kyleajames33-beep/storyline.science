# sound of an Episode 4 scene on its final cuts. a scene has its own small file j<N>sound.py:
#   from jsnd import *
#   def S5(m): A=m.add; m.bed(Q+'garden1.wav',-50); ...
#   run('S5',S5)
# and is called: python3 j5sound.py OUT.wav   (the rough first version of every scene is in /home/claude/w/ep4d/mix4.py: start from it). never changes the locked voices
import sys,os,shutil,subprocess,json
sys.path.insert(0,'/home/claude/w/ep4d');src=open('/home/claude/w/ep4d/mix4.py').read();exec(src[:src.index("if __name__")])
def run(n,f):
    m=Mix(n);f(m);keep=f'/home/claude/w/ep4d/pre{n}.wav';d=f'/tmp/jsnd-{n}';os.makedirs(d,exist_ok=True);shutil.copy(keep,d+'/old.wav')
    try:m.save();shutil.move(keep,d+'/raw.wav')
    finally:shutil.copy(d+'/old.wav',keep)
    e=subprocess.run(['ffmpeg','-hide_banner','-i',d+'/raw.wav','-af','loudnorm=I=-16.5:TP=-1.5:print_format=json','-f','null','-'],capture_output=True,text=True).stderr;q=json.loads(e[e.rindex('{'):]);print('loudness was',q['input_i'])
    subprocess.run(['ffmpeg','-v','error','-y','-i',d+'/raw.wav','-af',f"volume={min(8,-18-float(q['input_i']))}dB,alimiter=limit=.72:level=false",sys.argv[1]],check=True)
