import subprocess,numpy as np,json
sr=48000;C={}
def ld(f):
    if f not in C:C[f]=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar','48000','-f','f32le','-'],capture_output=True).stdout,np.float32)
    return C[f]
db=lambda x:20*np.log10(np.sqrt(np.mean(x**2))+1e-9) if len(x) else -99
def onset(f,a,mx=.9,quiet=-58,run=.05):       # walk back from a until it has been quiet for `run`
    x=ld(f);t=a;q=0
    while a-t<mx and t>0:
        t-=.01
        if db(x[int(t*sr):int((t+.01)*sr)])<quiet:q+=.01
        else:q=0
        if q>=run-1e-9:return round(t+run-.02,3)
    return None
