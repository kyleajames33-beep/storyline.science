from jsnd import *
def S5b(m):
    m.bed(Q+'garden8.wav',-51,0,22.42);m.bed(Q+'garden3.wav',-45,22.42,None,fi=.3)
    paper(m,8.34,-38,.5);pencil(m,9.02,-37,.72,4);m.add(F1+'dooropen.mp3',.10,1.6,9.34,-37,.10,.4)
    moo(m,22.95,-33);m.music([('vc',57,31.8,4,.28),('cb',41,32.0,4,.28)],-33)
    x,_=m.line('In seven weeks');m.music([('cb',38,x+1.4,4.2,.36),('vc',45,x+2.0,3.4,.28)],-32)
run('S5',S5b)
