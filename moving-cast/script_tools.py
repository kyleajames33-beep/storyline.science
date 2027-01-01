"""script_tools.py mark SCRIPT.md RECORDED.txt      put + in front of every line that still has to be recorded (RECORDED = the numbered words of a film, docs/gpt/d1.txt)
   script_tools.py words SCRIPT.md OUT.txt          only what is heard and read on screen, numbered, for the readers
   script_tools.py ab ONE.txt TWO.txt OUT.txt       two of those side by side, as A and B"""
import re,sys
L=re.compile(r"^(?:\+ )?([A-Z][A-Z '\.]*(?: ?\([^)]*\))?): (.+)$");F=re.compile(r'^(QUESTION|ANSWER|WHERE|WHEN|WANTS|TURN|NEXT|SAID)\b');key=lambda s:re.sub(r'[^a-z0-9 ]','',s.lower()).strip()
def mark(p,rec):
    R={(m.group(1).replace(' (voice)',''),key(m.group(2))) for l in open(rec) for m in [L.match(re.sub(r'^\d+\. ','',l.strip()))] if m};o=[];n=w=r=0
    for l in open(p).read().replace('\n+ ','\n').splitlines(1):
        m=L.match(l)
        if m and not F.match(l):
            n+=1;w+=len(m.group(2).split());ok=(m.group(1).replace(' (voice)',''),key(m.group(2))) in R;r+=ok
            if not ok:l='+ '+l
        o.append(l)
    open(p,'w').writelines(o);print(n,'lines,',w,'words,',r,'already recorded')
def words(p,out):
    o=[];n=0
    for l in open(p):
        if l.startswith('## '):o.append('\n[new scene]');continue
        m=L.match(l)
        if m and not F.match(l):n+=1;o.append(f'{n}. {m.group(1)}: {m.group(2)}');continue
        for c in re.findall(r'ON SCREEN: ([^*]+?)(?=\.(?: [A-Z*]|\*)|\*|$)',l):o.append(f'[on screen: {c.strip()}]')
        m=re.match(r'^\*(?:Black\. )?Card: (.+)\*$',l.strip())
        if m:o.append(f'[card on screen: {m.group(1)}]')
    open(out,'w').write('\n'.join(o).strip()+'\n');print(n,'lines')
if __name__=='__main__':
    a=sys.argv[1:]
    if a[0]=='ab':open(a[3],'w').write('=== SCRIPT A ===\n'+open(a[1]).read().strip()+'\n\n=== SCRIPT B ===\n'+open(a[2]).read().strip()+'\n')
    else:dict(mark=mark,words=words)[a[0]](*a[1:])
