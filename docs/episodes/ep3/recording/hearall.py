# listen to the finished voice track scene by scene and compare every line with the script
import difflib,re
from cut import m,pcm,nz
import plan3
bad=0
for n in plan3.SC:
    L=plan3.plan(n)[0]
    if not L:continue
    x=pcm(f'preS{n[1:]}.wav');h=nz(' '.join(s.text for s in m.transcribe(x,condition_on_previous_text=False,vad_filter=True)[0])).split();w=nz(' '.join(l[5] for l in L)).split();s=difflib.SequenceMatcher(None,w,h,autojunk=False)
    D=[(' '.join(w[a:b]),' '.join(h[c:d])) for t,a,b,c,d in s.get_opcodes() if t!='equal'];print(n,round(s.ratio(),3),D)
