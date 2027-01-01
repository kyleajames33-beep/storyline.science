"""The long bench (scenes 8, 10) and the empty camp bed (scene 10) as flat shapes. python3 build_n8props.py"""
from propcut import *
for n in ('bench','bed','stool'):
    p=Prop(n);p.fig&=~((p.g.min(2)>236)&(p.g.max(2).astype(int)-p.g.min(2)<12));p.piece(n,None);save('n8'+n,p.L,w=p.w,h=p.h)
