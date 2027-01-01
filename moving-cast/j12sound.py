# scene 12 of Episode 4 on its cuts: python3 j12sound.py OUT.wav
from jsnd import *
def S12b(m):
    S12(m)                                                       # the hold, two low notes, and the quiet tune under the two hands, as in the rough mix
    paper(m,14.50,-43,.5,1.0);paper(m,16.40,-41,.45,1.9);paper(m,16.92,-42,.45,1.3)   # the form, and how he folds it up again
run('S12',S12b,end=672/24)
# few words in this scene, so levelling the whole scene made the voices 2.6 dB louder than in the scenes around it: down again, all of it together
import os
t=sys.argv[1]+'.tmp.wav';os.replace(sys.argv[1],t);subprocess.run(['ffmpeg','-v','error','-y','-i',t,'-af','volume=-2.6dB',sys.argv[1]],check=True);os.remove(t)
