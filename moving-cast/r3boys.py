# the boys of the ship (Episode 4, scene 12): one set of painted colours for boys4, boys4-hand, jay-boy, hammock, hammock2. left as drawn in that picture, right as painted
from r3set import *
B_=dict(sk='#eba26c',sks='#cf7f4b',sh='#f0d9b4',shs='#dabb91',br='#784a2b',brs='#5a3520',hr='#8c4e27',hrl='#bf783c',hrd='#6a3419',bx='#a95f30',bxt='#cd7d45',bxd='#8a4a22',me='#645b58',med='#514947')
def boys(**k):      # boys(sk='#fda96d',...) -> dict of pair lists
    g=lambda *n:[(k[i],B_[i]) for i in n if i in k]
    return dict(SK=g('sk','sks'),SH=g('sh','shs'),BR=g('br','brs'),HR=g('hr','hrl','hrd'),BX=g('bx','bxt','bxd'),ME=g('me','med'))
