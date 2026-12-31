# the shared part of the scene sounds of Episode 3: exec it, define a function S<n>(m), call finish(S<n>,'S<n>',OUT.wav)
import sys,shutil,subprocess,json,os
sys.path.insert(0,'/home/claude/w/ep3d');_s=open('/home/claude/w/ep3d/mix3.py').read();exec(_s[:_s.index("if __name__")])
def finish(f,n,out):
    d='/tmp/main/snd'+n+'/';os.makedirs(d,exist_ok=True);keep=f'/home/claude/w/ep3d/pre{n}.wav';shutil.copy(keep,d+'old.wav');m=Mix(n);f(m)
    try:m.save();shutil.copy(keep,d+'raw.wav')
    finally:shutil.copy(d+'old.wav',keep)
    e=subprocess.run(['ffmpeg','-hide_banner','-i',d+'raw.wav','-af','loudnorm=I=-16.5:TP=-1.5:print_format=json','-f','null','-'],capture_output=True,text=True).stderr;q=json.loads(e[e.rindex('{'):]);print('loudness was',q['input_i'])
    subprocess.run(['ffmpeg','-v','error','-y','-i',d+'raw.wav','-af',f"volume={min(8,-18-float(q['input_i']))}dB,alimiter=limit=.72:level=false",out],check=True)
