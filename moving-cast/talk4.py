# who talks when in Episode 4 (scenes J1 to J16 in lips/talk.json), from the locked recording: /home/claude/w/ep4d. then run phones.py lips/talk.json J
import sys,json,soundfile as sf;sys.path.insert(0,'/home/claude/w/ep4d')
src=open('/home/claude/w/kit/talk.py').read();exec(src[:src.index("def words(")])
from plan4 import plan
from scenes import SC
import glob,os
E='/home/claude/w/ep4d/';T=json.load(open('/home/claude/w/kit/lips/talk.json'))
def fl(n):return next(p for p in(E+f'aud/{n}.mp3',E+f'aud/{n}.wav') if os.path.exists(p))
for n in SC:
    Lx,B,Pc,e=plan(n);out=[]
    for w,k,a,b,t,s in Lx:out.append(dict(who=w,t=round(t,3),d=round(b-a,3),text=s,lip=lip(fl(k),a,b)))
    T['J'+n[1:]]=dict(wav=E+f'vox{n}.wav',END=round(e,3),lines=out,beats=B);print(n,len(out),round(e,2),round(sf.info(E+f'vox{n}.wav').duration,2))
json.dump(T,open('/home/claude/w/kit/lips/talk.json','w'))
