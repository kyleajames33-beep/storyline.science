from jsnd import *
I=14/24                                                        # put in at 28.22: he lets the arm down and turns to the rose. times below are times of the new cut
def S13b(m):
    m.bed(Q+'garden0.wav',-46);cuckoo(m,.5,0,-41,-.5);m.music([('vc',55,36.4+I,4.4,.3),('cb',43,36.6+I,4.2,.28),('vc',59,38.2+I,2.6,.26)],-31)
    pencil(m,45.74+I,-37,.9,3);m.music(arp(45.3+I,(62,67,64,62),.7,.28),-34)
run('S13',S13b,ins=[(28.22,I)])
