from jsnd import *
def S3b(m):
    m.bed(F1+'yard.mp3',-48);m.add(F1+'slam.mp3',0,1.0,4.14,-34,.01,.4,lp=2200)
    
    for t in(11.19,11.55,11.91):m.add(F2+'knock.mp3',.79,1.06,t,-27,.004,.12,pan=.1)          # three knocks, each on her fist
    for i,g in enumerate((.05,.075,.10)):m.thud(.388+.333*i,g,92,.09)                          # he comes running
    m.thud(1.26,.15,84,.13);m.thud(1.28,.08,120,.08)                                            # and hops in over the edge
    m.thud(18.50,.03,150,.07)                                                                 # the can on the bench
    m.add(F1+'dooropen.mp3',.58,1.8,14.80,-34,.03,.4)
run('S3',S3b)
