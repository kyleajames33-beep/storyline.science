from jsnd import *
def S7b(m):
    A=m.add;m.bed(Q+'garden2.wav',-48);paper(m,.30,-39,.45);paper(m,10.28,-41,.35)   # the form, out of his pocket and back
    A(Q+'spit.mp3',0,.4,27.56,-34,.005,.2) if os.path.exists(Q+'spit.mp3') else None
    A(F1+'dip.mp3',0,.5,29.50,-34,.01,.3);pencil(m,30.42,-36,1.4,2);m.music(arp(30.42,(55,59,62,67,64,62),.5,.3),-33,(32.3,32.8))
    A(F1+'wash.mp3',.2,1.7,32.45,-34,.1,.4);A(Q+'ah.mp3',0,.55,37.95,-25,.01,.1)
run('S7',S7b)
