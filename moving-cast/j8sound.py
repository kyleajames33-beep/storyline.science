from jsnd import *
def S8b(m):
    a,b,c=10.58,27.46,31.79
    m.bed(Q+'night.mp3',-47,0,a);m.bed(F1+'germs.mp3',-48,a,c,lp=2600);m.bed(Q+'night.mp3',-47,c,None)
    for t,g in((11.95,.014),(13.15,.018),(14.25,.018)):m.thud(t,g,92,.10)          # two sleepy ones bump into each other
    for t,f in((15.94,118),(16.56,104),(17.18,111)):m.thud(t,.045,f,.09)            # wrong, wrong, wrong
    m.thud(17.89,.06,196,.12);m.music([('guitar',72,17.91,None,.4)],-34)            # click
    m.music([('cb',36,a+.2,5,.28),('vc',48,a+.6,4.6,.26)]+arp(21.72,(48,55,60,64,67),.4,.32),-31)
    m.thud(24.98,.05,78,.16);m.thud(25.18,.022,88,.14);m.thud(25.36,.020,84,.14)    # he sits down, and the other two
    m.music(arp(27.7,(67,64,62,60),.7,.28),-34)
run('S8',S8b)
