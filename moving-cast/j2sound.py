from jsnd import *
def S2b(m):
    # the second child who gets the needle has a deeper voice than the first
    m.bed(Q+'queue.mp3',-43,0,None,cut=(0,14));yelp(m,m.beat('Up the front')[0]+.1);m.add(Q+'ow3.mp3',0,.7,m.beat('Another yelp')[0]+.1,-32,.005,.2,pan=.3)
    m.add(F1+'slam.mp3',0,1.0,pic(m,'gap')[0]+.3,-36,.01,.4,lp=2000)
run('S2',S2b)
