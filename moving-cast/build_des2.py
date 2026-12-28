# extra arms for Des: washing under the tap, and both clean hands held up
from trace import *
SK,SKS,LN='#f3a56f','#d9805a','#a8552f';W=rd('crew/des-day-wash.png');U=rd('crew/des-day-handup.png');D=json.load(open('art/des.json'));P=D['parts']
p=Pic(W).at((593,941),(770,960));p.paint([(413,840),(490,818),(474,700),(394,700)],SK).ink([(386,690),(398,770),(411,842)],10).ink([(478,690),(486,760),(493,822)],10);P['armNw']=p.trace([SK,SKS,LN])
p=Pic(W);p.at((728,889));p.keep(p.ids([(752,985),(880,975),(960,1040),(860,1080),(760,1060)],.6,40,thin=3));p.keep(p.ids([(840,860),(960,860),(960,960),(830,960)],.6,40,thin=3))
p.paint([(690,850),(742,838),(786,897),(850,915),(880,940),(878,1015),(775,1010),(735,950)],SK).paint([(668,850),(735,828),(710,770),(672,690),(636,690),(652,780)],SK).ink([(632,690),(648,780),(671,864)],10).ink([(676,690),(714,770),(745,852)],10).ink([(782,892),(820,914),(858,912)],10);P['armFw']=p.trace([SK,SKS,LN])
p=Pic(U).at((875,677));p.paint([(676,862),(738,846),(710,770),(672,690),(636,690),(652,780)],SK).ink([(632,690),(648,780),(671,864)],10).ink([(676,690),(714,770),(745,852)],10);u=P['armUp']=p.trace([SK,SKS,LN])
m=lambda Q:[[[round(1056-x,1),round(y-36,1)] for x,y in q] for q in Q];P['armNUp']=dict(sil=m(u['sil']),cols=[[c,m(q)] for c,q in u['cols']])
json.dump(D,open('art/des.json','w'))
