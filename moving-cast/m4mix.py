# shared by m4sound.py, m7sound.py, m8sound.py: the mixer of the listen-through, and the finish (same loudness as scene 10). writes only its own files
import sys,subprocess,json,os
sys.path.insert(0,'/home/claude/w/ep3d');_s=open('/home/claude/w/ep3d/mix3.py').read();exec(_s[:_s.index('def S1(m)')])
def finish(m,out):
    from scipy.ndimage import minimum_filter1d,uniform_filter1d
    os.makedirs('/tmp/m48',exist_ok=True);raw=f'/tmp/m48/raw{m.n}.wav';Y=m.X+m.V;p=np.abs(Y).max(1);g=np.minimum(1,.80/np.maximum(p,1e-9));g=uniform_filter1d(minimum_filter1d(g,481),481);sf.write(raw,Y*g[:,None],SR)
    e=subprocess.run(['ffmpeg','-hide_banner','-i',raw,'-af','loudnorm=I=-16.5:TP=-1.5:print_format=json','-f','null','-'],capture_output=True,text=True).stderr;q=json.loads(e[e.rindex('{'):]);print('loudness was',q['input_i'])
    subprocess.run(['ffmpeg','-v','error','-y','-i',raw,'-af',f"volume={min(8,-18-float(q['input_i']))}dB,alimiter=limit=.72:level=false",out],check=True)
