# python3 shortcheck.py FILE...: length, cuts, any picture that lasts one or two frames (a wrong frame at a join), loudness
import subprocess,sys,numpy as np
for f in sys.argv[1:]:
    r=subprocess.run(['ffmpeg','-v','error','-i',f,'-vf','scale=72:128','-f','rawvideo','-pix_fmt','gray','-'],capture_output=True).stdout;a=np.frombuffer(r,np.uint8).reshape(-1,128,72).astype(int)
    d=np.abs(np.diff(a,axis=0)).mean((1,2));cut=[i+1 for i,x in enumerate(d) if x>5.5];sh=[(round(p/24,2),q-p) for p,q in zip(cut,cut[1:]) if q-p<=3]
    l=subprocess.run(f'ffmpeg -hide_banner -i "{f}" -vn -af ebur128=peak=true -f null - 2>&1 | grep -A20 Summary | grep "I:\\|Peak:"',shell=True,capture_output=True,text=True).stdout.split()
    print(f,round(len(a)/24,2),'s | cuts',[round(c/24,2) for c in cut],'| LOOK AT (time, frames):',sh or 'none','|',l[1],'LUFS peak',l[4])
