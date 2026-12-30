# fetch.py DIR  gen_id=name ...   downloads takes and their word times from the saved status answers
import json,glob,subprocess,os,sys
out=sys.argv[1];N=dict(a.split('=') for a in sys.argv[2:]);D={}
for f in glob.glob('/tmp/claude-tool-results/*/toolu_*.txt'):
    try:d=json.load(open(f))
    except Exception:continue
    if not isinstance(d,dict) or 'media' not in d:continue
    L={l['generation_id']:(l['download_url'],l.get('fallback_download_url')) for l in d.get('generation_links',[])}
    for m in d['media']:
        g=m['generation_id']
        if g in N and g in L:D[N[g]]=(L[g],m.get('words') or [])
for n,(u,w) in sorted(D.items()):
    p=f'{out}/{n}.mp3'
    if not os.path.exists(p):
        for q in u:
            if q and subprocess.run(['curl','-sSfL','-o',p,q],capture_output=True).returncode==0:break
        else:print('could not get',n)
    json.dump(w,open(f'{out}/{n}.json','w'))
print(len(D),'missing',sorted(set(N.values())-set(D)))
