# finds when each speech sound is said (pocketsphinx forced alignment on the finished scene sound) and shapes the mouth to it:
# lips meet on m/b/p, bottom lip to teeth on f/v, small and round on oo/w, wide on ee. Loudness (talk.py) still decides how far it opens.
# python3 phones.py            -> writes lips/talk.json (keeps each line's untouched mouth in 'lip0', so it can be run again)
import json,re,sys,numpy as np,soundfile as sf
from scipy.signal import resample_poly
from pocketsphinx import Decoder,get_model_path
P='/home/claude/w/kit/lips/talk.json';T=json.load(open(P));MP=get_model_path('en-us')
D=Decoder(hmm=MP+'/en-us',lm=None,dict=MP+'/cmudict-en-us.dict',loglevel='FATAL',beam=1e-200,wbeam=1e-200,pbeam=1e-200,fwdflat=False,bestpath=False)
EX=dict(jenner='JH EH N ER',cowpox='K AW P AA K S',smallpox='S M AO L P AA K S',cuckoos='K UH K UW Z',jamesll='JH EY M Z AH L',blossom='B L AA S AH M',nah='N AA',kev='K EH V',gilseys='G IH L S IY Z',faeces='F IY S IY Z',semmelweis='Z EH M AH L V AY S',cesspit='S EH S P IH T',cesspits='S EH S P IH T S',cesspool='S EH S P UW L',nappies='N AE P IY Z',hampstead='HH AE M S T EH D',peckish='P EH K IH SH',eley='IY L IY',childbed='CH AY L D B EH D',kolletschka='K OW L EH CH K AH',klein='K L AY N',feral='F EH R AH L',fella='F EH L AH',alright='AO L R AY T',chlorine='K L AO R IY N',midwives='M IH D W AY V Z',jayden='JH EY D AH N',desmond='D EH Z M AH N D',vienna='V IY EH N AH',pasteur='P AE S T ER',lizzie='L IH Z IY',ba='B AE',year='Y IH R',gumbowie='G AH M B AW IY',morgue='M AO R G',whitehead='W AY T HH EH D')
for w,p in EX.items():
    if D.lookup_word(w) is None:D.add_word(w,p,False)
D.add_word("kev's",'K EH V Z',False) if D.lookup_word("kev's") is None else None;D.reinit_feat() if hasattr(D,'reinit_feat') else None
bad=set();miss=[]
def toks(s):
    s=s.lower().replace('2026','twenty twenty six').replace('’',"'").replace('-',' ').replace('…',' ');s=re.sub(r"[^a-z' ]",' ',s);o=[]
    for w in s.split():
        w=w.strip("'")
        if not w:continue
        if D.lookup_word(w) is None:
            v=w.replace("'","")
            if D.lookup_word(v) is not None:w=v
            elif w.endswith("'s") and D.lookup_word(w[:-2]):D.add_word(w,D.lookup_word(w[:-2])+' Z',True)
            else:bad.add(w);return None
        o.append(w)
    return o
def align(x,ws):
    y=(np.clip(x/max(.05,np.abs(x).max())*.7,-1,1)*32767).astype(np.int16).tobytes()
    try:
        D.set_align_text(' '.join(ws));D.start_utt();D.process_raw(y,full_utt=True);D.end_utt()
        if D.hyp() is None:return None
        D.set_alignment();D.start_utt();D.process_raw(y,full_utt=True);D.end_utt()
        a=D.get_alignment();return[(p.name,p.start/100,(p.start+p.duration)/100) for p in a.phones()] if hasattr(a,'phones') else [(p.name,p.start/100,(p.start+p.duration)/100) for w in a for p in w]
    except Exception as e:return None
PS=len(sys.argv)>2 and sys.argv[2].startswith('P')
SHUT={'M','B','P'};TEETH={'F','V'};ROUND={'UW':-1,'W':-1,'OW':-.8,'UH':-.6,'AO':-.55,'OY':-.6,'R':-.35,'ER':-.35,'SH':-.5,'CH':-.45,'JH':-.4,'ZH':-.5,'AW':-.3};WIDE={'IY':.9,'EY':.6,'IH':.4,'EH':.3,'AE':.45,'S':.4,'Z':.4,'Y':.5,'AY':.25,'T':.15,'D':.1,'N':.1,'L':.1}
def shape(l,ph):
    L=np.array(l['lip0'],float);n=len(L);t=(np.arange(n)+.5)/48;o=L[:,0].copy();w=L[:,1].copy();g=np.ones(n);cap=np.ones(n)*9;W=np.zeros(n);K=np.zeros(n)
    ph=[q for q in ph if q[0]!='SIL']
    for i,(p,a,b) in enumerate(ph):
        a-=.0;m=(t>=a)&(t<b);W[m]=ROUND.get(p,WIDE.get(p,0));K[m]=1
        if p in SHUT:
            # the lips are together for the whole of an m, and for b/p up to the pop; never shorter than two film frames
            e=b if p=='M' else a+(b-a)*.72;c=(a+e)/2;h=max(.045,(e-a)/2);g=np.minimum(g,np.clip((np.abs(t-c)-h+.012)/.045,0,1))
        elif p in TEETH:
            cap=np.minimum(cap,(.36 if PS else .16)+np.clip((np.abs(t-(a+b)/2)-max(.04,(b-a)/2))/.05,0,9))
            if PS:k=(t>=a)&(t<b);o[k]=np.maximum(o[k],.35)      # small batches: the teeth show on f and v (a shut mouth looked like no sound: ChatGPT, 2 Jan)
        elif p in('UW','W'):cap=np.minimum(cap,.42+np.clip((np.abs(t-(a+b)/2)-(b-a)/2)/.06,0,9))
        elif p in('S','Z','T','D','SH','CH','N'):cap=np.minimum(cap,.40+np.clip((np.abs(t-(a+b)/2)-(b-a)/2)/.05,0,9))
        elif p in('AA','AE','AH','AW','AY','EH','AO','OW','EY') and b-a>.05:
            k=(t>=a+.02)&(t<b-.02);o[k]=np.maximum(o[k],.34)
    ker=np.array([.25,.5,.25]);W=np.convolve(np.pad(W,3,'edge'),np.ones(7)/7,'valid');o=np.minimum(o,cap)*g;w=np.where(K>0,np.clip(.35*w+.75*W,-1,1),w);return[[round(float(max(0,a)),3),round(float(b),3)] for a,b in zip(o,w)],int(sum(p in SHUT for p,_,_ in ph))
if __name__=='__main__':
    C={};nl=ns=0;R={}
    only=sys.argv[2] if len(sys.argv)>2 else ''      # python3 phones.py lips/talk.json M  -> only the scenes whose name starts with M
    for k,v in T.items():
        if not k.startswith(only):continue
        for l in v['lines']:
            if not l.get('lip') or not l.get('d'):continue
            l.setdefault('lip0',l['lip'])
            wav=v.get('wav')
            if k=='L10':wav='/home/claude/w/ep2d/preL10-noinsert.wav'
            if k=='3':wav='/home/claude/w/ep1d/mix3.wav'
            if k=='11':wav='/home/claude/w/ep1d/pre11.wav'
            if not wav:miss.append((k,'no sound',l['text']));continue
            if wav not in C:C.clear();x,sr=sf.read(wav);C[wav]=(x.mean(1) if x.ndim>1 else x,sr)
            x,sr=C[wav];pad=.10;a=max(0,l['t']-pad);y=resample_poly(x[int(a*sr):int((l['t']+l['d']+pad)*sr)],1,3);q=np.random.default_rng(1).normal(0,.0008,4000);y=np.concatenate([q,y,q]);a-=.25;ws=toks(l['text']);ph=ws and align(y,ws)
            if not ph:miss.append((k,round(l['t'],2),l['text']));continue
            off=a-l['t'];ph=[(p,s+off,e+off) for p,s,e in ph];l['lip'],m=shape(l,ph);l['ph']=[[p,round(s,3),round(e,3)] for p,s,e in ph if p!='SIL'];nl+=1;ns+=m
    print(nl,'lines shaped,',ns,'lip closures; not aligned:',len(miss));[print('  ',m) for m in miss];print('unknown words',sorted(bad))
    json.dump(T,open(sys.argv[1] if len(sys.argv)>1 else P,'w'))
