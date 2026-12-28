# lip timing for Episode 2 -> kit/lips/talk.json (keys L2..L14)
import json,sys,os;sys.path.insert(0,'/home/claude/w/ep2d')
src=open('/home/claude/w/kit/talk.py').read().split("def words(f,a)")[0];exec(src)
from scenes import SC,plan
P='/home/claude/w/kit/lips/talk.json';T=json.load(open(P))
for n in SC:
    L,B,e=plan(n);T[n]=dict(wav=f'/home/claude/w/ep2d/pre{n}.wav',END=e,lines=[dict(who=w,t=t,d=round(b-a,3),text=tx,lip=lip(f'/home/claude/w/ep2d/aud/{f}.mp3',a,b)) for w,f,a,b,t,tx in L],beats=[[a,b,c] for a,b,c in B])
json.dump(T,open(P,'w'))
