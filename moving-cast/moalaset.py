# Doctor Moala's one set of colours (build_moala.py) for her drawings of Episode 3: (as drawn, as painted). used by build_moalacouch / crouch / lean / turn / hop
SK=[('#d38e5c','#cb865a'),('#b87147','#aa6542')];GR=[('#5c8064','#5f7e63'),('#476751','#48614d')];HA=[('#2a1b15','#32221b'),('#3b291f','#3a281f'),('#533a2d','#4f362c')];PA=[('#d8c09a','#d5be99'),('#bba27e','#b29879')]
TU=[('#48403c','#48453e'),('#2b2422','#25221f')];ME=[('#dcd6cf','#d6d3cd'),('#a8a19a','#9d9790')];SH=[('#93623e','#7f5235'),('#6f482f','#583724'),('#a6714c','#7f5235')]
g,gs,sk,sks,pa,pas,hd_='#5c8064','#476751','#d38e5c','#b87147','#d8c09a','#bba27e','#33241b'
LIP=dict(up='#9c573b',low='#bb6e50')
def shift(p,dx,dy=0):
    f=lambda Q:[[[round(x+dx,1),round(y+dy,1)] for x,y in q] for q in Q];return dict(sil=f(p['sil']),cols=[[c,f(q)] for c,q in p['cols']])
