# an audition reel: every candidate with its number and name on screen, so ChatGPT can listen and choose
import subprocess,sys,glob,os,numpy as np
C='CC0-Public-Domain-Sounds/';M=C+'Micro Pack - CaptSubtle - Melon/';W=C+'bb - Books, Paper, Writing (Jan 2021)/'
def rd(f):return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-f','f32le','-ac','1','-ar','48000','-'],capture_output=True).stdout,np.float32)
def onset(x,th=.06):
    e=np.abs(x);p=e.max()+1e-9;i=np.argmax(e>th*p);return max(0,i-480)
def lst():
    for g in [C+'80-CC0-creature-SFX/spit_*.ogg',C+'80-CC0-creature-sfx-2/slime_*.ogg',C+'40-cc0-water-splash-slime-sfx/slime_*.ogg',C+'25-CC0-mud-sfx/*.ogg',M+'Slap*.wav',M+'*Gooshy*.wav',W+'Mech Pencil*.wav',C+'100-cc0-sfx-2/*footstep_*.ogg',C+'kenney_impactsounds/Audio/footstep_carpet*.ogg',C+'kenney_impactsounds/Audio/impactSoft*.ogg',C+'kenney_impactsounds/Audio/impactPunch_medium*.ogg','sfx-kit/sounds/writing-and-drawing/writing-pencil*.wav','sfx-kit/sounds/interface/*.wav']:
        for f in sorted(glob.glob(g)):yield f
if __name__=='__main__':
    for f in lst():
        x=rd(f);n=len(x)/48000;w=np.abs(np.fft.rfft(x*np.hanning(len(x))))**2;c=(w*np.fft.rfftfreq(len(x),1/48000)).sum()/(w.sum()+1e-12);print('%5.2fs pk%.2f c%5d  %s'%(n,np.abs(x).max(),c,f.split('/')[-2][:20]+'/'+os.path.basename(f)))
