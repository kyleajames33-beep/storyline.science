"""The plan of a script, checked by a program.  python3 check.py script SCRIPT.md
At the top:   QUESTION: ...            the one question that carries the film
              ANSWER: "a spoken line"  where it is answered
Under every '## n. Title':
              WHERE: one place | WHEN: day or year
              WANTS: who wants what
              TURN: what changes | SAID: "a spoken line of this scene"      (every turn is said aloud)
              NEXT: why the next scene has to come | SAID: "a spoken line of this scene, or the caption the next one opens with"
It can't tell whether the script is good. It makes sure nobody forgot to answer these."""
import re,sys
L=re.compile(r"^(?:\+ )?([A-Z][A-Z '\.]*(?: \([^)]*\))?): (.+)$");F=re.compile(r'^(QUESTION|ANSWER|WHERE|WHEN|WANTS|TURN|NEXT|SAID)\b')
MAXPLACES,MAXAFTER,WORDS=10,4,(70,999)
n_=lambda s:re.sub(r'[^a-z0-9 ]','',s.lower()).strip()
def go(p):
    s=open(p,encoding='utf8').read();head,*S=re.split(r'^## ',s,flags=re.M);bad=[];say=lambda m:bad.append(m);P=[];W=0;seen_ans=None
    def field(t,k):m=re.search(rf'\b{k}: *(.+?)(?= \| |$)',t,re.M);return m.group(1).strip() if m else ''
    Q,A=field(head,'QUESTION'),field(head,'ANSWER').strip('"')
    if not Q:say('no QUESTION at the top')
    if not A:say('no ANSWER at the top')
    def spoken(t):return [m.group(2) for l in t.splitlines() if not F.match(l.strip()) for m in [L.match(l.strip())] if m]
    for i,t in enumerate(S):
        name=t.splitlines()[0];T=spoken(t);W+=sum(len(x.split()) for x in T);cap=re.findall(r'ON SCREEN: ([^*\n]+)',S[i+1]) if i+1<len(S) else []
        for k in('WHERE','WHEN','WANTS','TURN')+(('NEXT',) if i+1<len(S) else ()):
            if not field(t,k):say(f'{name}: no {k}')
        P.append(field(t,'WHERE').lower())
        for l in t.splitlines():
            if re.match(r'^(TURN|NEXT):',l):
                q=re.search(r'SAID: *"([^"]+)"',l)
                if not q:say(f'{name}: {l.split(":")[0]} is not said by anybody');continue
                if not any(n_(q.group(1)) in n_(x) for x in T+(cap if l.startswith('NEXT') else [])):say(f'{name}: nobody says "{q.group(1)}"')
        if A and seen_ans is None and any(n_(A) in n_(x) for x in T):seen_ans=i
    if A and seen_ans is None:say(f'the answer "{A}" is never said')
    places=[x for x in dict.fromkeys(P) if x]
    if len(places)>MAXPLACES:say(f'{len(places)} places, at most {MAXPLACES} (Episode 1 has 8, Episode 2 has 10, the failed Episode 4 had 14)')
    if seen_ans is not None:
        new=[x for x in dict.fromkeys(P[seen_ans+1:]) if x and x not in P[:seen_ans+1]]
        if len(new)>MAXAFTER:say(f'{len(new)} new places after the answer, at most {MAXAFTER}: {", ".join(new)}')
    if places and W/len(places)<WORDS[0]:say(f'{W/len(places):.0f} words for each place, at least {WORDS[0]}')
    print(f'{len(S)} scenes, {len(places)} places, {W} words');[print('  FAIL',b) for b in bad];print('PASS' if not bad else f'FAIL ({len(bad)})');return not bad
if __name__=='__main__':sys.exit(0 if go(sys.argv[1]) else 1)
