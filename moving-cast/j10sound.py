from jsnd import *
def whistle(m,t,d=.95,g=-35,pan=.3):
    # the old one blows his shape like a whistle: thin, a pea in it, a little room behind it
    n=int(d*SR);x=np.arange(n)/SR;r=np.random.default_rng(8);tr=.5+.5*np.sin(2*np.pi*31*x+.6*np.sin(2*np.pi*3*x));f=2050+120*np.minimum(1,x/.08)+45*tr;y=np.sin(2*np.pi*np.cumsum(f)/SR)*(.45+.55*tr)+.16*sosfilt(butter(2,[1800,2700],'bp',fs=SR,output='sos'),r.normal(size=n))
    y*=np.minimum(1,x/.05)*np.minimum(1,(d-x)/.14);o=np.zeros(n+int(.5*SR));o[:n]+=y
    for q,k in((.061,.22),(.113,.15),(.187,.09),(.271,.05)):a=int(q*SR);o[a:a+n]+=k*y
    put(m,sosfilt(butter(2,3600,'lp',fs=SR,output='sos'),o),t,g,pan)
def S10b(m):
    a,s,q=14.68,19.48,38.01
    m.bed(Q+'night.mp3',-46,0,a);m.add(F1+'slam.mp3',0,.9,12.94,-37,.01,.4,lp=1500)
    m.bed(F1+'germs.mp3',-46,a,s,lp=1600);m.music([('cb',36,a+.1,5.8,.4),('cb',37,a+2.4,3.4,.34),('vc',48,a+1.2,4.6,.34),('vc',49,a+3.4,2.4,.3)],-29,(s-.6,s))
    for i in range(1,5):m.thud(a+i/1.7,.016+.012*i,46,.22)                      # something heavy, nearer and nearer
    whistle(m,18.26)
    m.bed(Q+'night.mp3',-45,s,q)
    for u,v,w,g,hp in((.12,.52,.1,-37,900),(.9,1.2,.62,-39,1300),(.55,1.0,1.02,-38,1000),(1.0,1.36,1.66,-40,1500)):m.add(F1+'chalk.mp3',u,v,s+w,g,.03,.12,hp=hp)
    m.bed(Q+'garden1.wav',-45,q,48.66);m.add(F1+'dooropen.mp3',.60,1.8,38.26,-35,.03,.4)
    for i,g in enumerate((.045,.06,.06,.045,.025)):m.thud(40.254+.392*i,g,88,.09)                 # his feet in the grass
    for t1,f in((31.74,190),(32.44,175),(32.98,160)):m.thud(t1+.40,.035,f,.09)                   # three eggs, out of the picture
    m.music([('cb',36,42.28,2.2,.4)],-32,(43.86,44.26))
    m.bed(F1+'germs.mp3',-44,48.66,49.62,lp=1600);m.thud(48.97,.085,52,.24)       # it has to sit down
    m.bed(Q+'garden1.wav',-45,49.62,None,fi=.1);x,_=m.line('No.');m.music(arp(x+.6,(55,59,62,67,71,74),.36,.38),-30);m.thud(51.06+20/24,.32,78,.24);m.thud(51.07+20/24,.14,150,.09);m.thud(51.29+20/24,.06,230,.05);m.thud(51.48+20/24,.045,240,.05)   # he sits down next to it; the stool rocks twice
run('S10',S10b,ins=[(50.74,20/24)])
