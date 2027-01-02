import subprocess,numpy as np,sys,parselmouth
from scipy.signal import butter,sosfilt
def load(f,a,b,sr=44100):return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-ss',str(a),'-t',str(b-a),'-i',f,'-ar',str(sr),'-ac','1','-f','s16le','-'],capture_output=True).stdout,np.int16).astype(np.float64)/32768
if __name__=='__main__':
    f,a,b=sys.argv[1],float(sys.argv[2]),float(sys.argv[3]);x=load(f,a,b);sr=44100
    lo=sosfilt(butter(4,[80,1000],'bp',fs=sr,output='sos'),x);mi=sosfilt(butter(4,[1200,3000],'bp',fs=sr,output='sos'),x);hi=sosfilt(butter(4,[4500,12000],'bp',fs=sr,output='sos'),x)
    P=parselmouth.Sound(x,sr).to_pitch(time_step=.01,pitch_floor=120,pitch_ceiling=500);db=lambda y:20*np.log10(np.sqrt((y**2).mean())+1e-6)
    for i in range(0,len(x)-441,441):print(f"{a+i/sr:.2f} lo{db(lo[i:i+441]):6.1f} mi{db(mi[i:i+441]):6.1f} hi{db(hi[i:i+441]):6.1f} f0 {P.get_value_at_time(i/sr+.005) or 0:.0f}")
