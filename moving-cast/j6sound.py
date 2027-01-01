from jsnd import *
def S6b(m):
    A=m.add;m.bed(Q+'garden7.wav',-48,0,1.74);m.bed(Q+'garden7.wav',-52,1.74,5.74,fi=.1);m.bed(Q+'garden7.wav',-48,5.74,24.9,fi=.1)
    A(F1+'dooropen.mp3',0,1.4,1.60,-35,.02,.4)
    m.bed(F2+'wind.mp3',-49,24.9,34.16);m.music([('cb',38,25.0,9.1,.3),('vc',50,25.3,8.8,.28)],-31,(33.7,34.3))
    m.bed(Q+'garden7.wav',-48,34.16,None,fi=.15);x,_=m.line('If this works');m.music([('vc',57,x+.4,4,.26),('cb',41,x+.6,4,.26)],-34)
run('S6',S6b)
