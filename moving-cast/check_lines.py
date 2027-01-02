"""Kyle's five questions for every line (2 Jan 2027, 9:35 pm).  python3 check.py lines PIECE SCRIPT.md LINES.json
PIECE = a key of lips/talk.json (the lines that are really spoken in the film). LINES.json = {"PIECE":[{"who","text","now","means","also","answers","reacts"}, ...]}, filled in by hand while looking at the picture:
  now      1. why this person says it at this moment, in these words
  means    2. what "it", "that", "this" ... stands for; also = every other thing in the picture or in the lines before that it could be (has to be empty)
  answers  3. the line or the deed just before that it answers or pushes against
  reacts   4. who reacts, and how we see or hear it (somebody else than the speaker)
5. the program looks the line up in the approved script, word for word, said by the same person IN THAT SCENE ("scenes" in LINES.json: {"P2":8}). Without the scene, Des's "No." passed, because he says "No." somewhere else.
PIECE = script:8 checks a whole scene of the script before it is recorded.
What it can't do: it knows that the form is filled in, not that it is true. ChatGPT called "Is that clean?" good on the same evening Kyle threw it out."""
import json,re
WHO=dict(james='JAMES',jay='JAYDEN',mate='MATE',des='DES',mum='DOCTOR MOALA',tilly='TILLY',jenner='JENNER',sarah='SARAH')
POINT=re.compile(r"\b(it|its|it's|that|that's|this|these|those|they|them|one|there|he|she|him|her)\b",re.I)
n_=lambda s:re.sub(r'[^a-z0-9 ]','',s.lower().replace('’',"'")).strip();LN=re.compile(r"^(?:\+ )?([A-Z][A-Z '\.]*)(?: \([^)]*\))?: (.+)$")
def go(k,script,form,talk='/home/claude/w/kit/lips/talk.json'):
    J=json.load(open(form));sc=int(k.split(':')[1]) if k.startswith('script:') else J.get('scenes',{}).get(k);F=J.get(k,[]);bad=0
    if sc is None:print(f'FAIL no scene given for {k} in "scenes"');return False
    part=re.split(r'^## ',open(script,encoding='utf8').read(),flags=re.M)[sc];A=[(m.group(1).strip(),m.group(2)) for l in part.splitlines() for m in [LN.match(l.strip())] if m and m.group(1).strip() not in ('WHERE','WHEN','WANTS','TURN','NEXT','SAID')];S=[(a,n_(b)) for a,b in A];print('scene',part.splitlines()[0])
    if k.startswith('script:'):talk=[dict(who=next((q for q,v in WHO.items() if v==a),a.lower()),text=b,t=i) for i,(a,b) in enumerate(A)]
    T=sorted(json.load(open(talk))[k]['lines'],key=lambda l:l['t']) if isinstance(talk,str) else talk
    for l in T:
        w,t=WHO.get(l['who'],l['who'].upper()),n_(l['text']);r=next((f for f in F if f['who']==l['who'] and n_(f['text'])==t),{});e=[]
        if not r:e.append('nobody has answered the five questions for it')
        else:
            if not r.get('now'):e.append('1 no reason to say it now')
            p=sorted({m.lower() for m in POINT.findall(l['text'])})
            if p and not r.get('means'):e.append(f'2 what does "{p[0]}" mean?')
            if r.get('also'):e.append('2 could also mean '+' or '.join(r['also']))
            if not r.get('answers'):e.append('3 answers nothing')
            if not r.get('reacts'):e.append('4 nobody reacts')
        if (w,t) not in S:
            o=[a for a,b in S if b==t];e.append('5 not in the script'+(f' (there {o[0]} says it)' if o else ''))
        bad+=bool(e);print(f"  {'FAIL' if e else 'ok  '} {w}: {l['text']}"+''.join('\n         '+x for x in e))
    print('FAIL' if bad else 'PASS',f'{bad} of {len(T)} lines');return not bad
