"""gives memory back: the ungraded copies of every drawing are only needed while a file loads"""
import sys,gc,ctypes,numpy as np
def slim(keep=(),drop=()):
    for m in list(sys.modules.values()):
        f=getattr(m,'__file__','') or ''
        if '/w/' not in f and getattr(m,'__name__','')!='__main__':continue
        for k,v in list(vars(m).items()):
            c=type(v).__name__
            if k in drop:vars(m)[k]=None
            elif c=='Skin':v.im=None
            elif c=='Cast' and k not in keep:v.raw=None
    gc.collect();ctypes.CDLL('libc.so.6').malloc_trim(0)

def only():
    """scene 6 doesn't use the office people or the morgue pair: forget those pictures"""
    e1=vars(sys.modules['ep1']);e3=vars(sys.modules['ep1s3']);kill={k for k,v in e3.items() if k not in e1 and (type(v).__name__ in('Cast','Skin','Room') or getattr(v,'nbytes',0)>3e6)}|{'CR','CD','CJ','CM','PD','PE','WALL','SW_','SDe','SJa','MGc','MSc','OGc','OJc','CRc','CDe','CSe'}
    ids={id(q[k]) for q in(e1,e3,vars(sys.modules['ep1s5'])) for k in kill if q.get(k) is not None}
    for m in list(sys.modules.values()):
        if '/w/' in (getattr(m,'__file__','') or ''):
            for k,v in list(vars(m).items()):
                if id(v) in ids:vars(m)[k]=None
    slim()
