# Jayden's far arm with new hands from the sheets: fPinch fUp fGrip
from armhands import *
A=json.load(open('art/jayden.json'));P=A['parts'];COLS=['#cd8454','#a9623f','#7d4328','#dc9c6e'];KEEP=[(650,640),(745,650),(790,775),(858,732),(880,752),(918,806),(900,960),(700,960)]
for n,(f,a,b,box,ang) in dict(fPinch=('gripsheet.png',(575,265),(661,231),(558,100,840,320),10),fUp=('gripsheet2.png',(1000,298),(1088,242),(975,44,1200,340),10),fGrip=('gripsheet.png',(990,186),(1066,197),(975,130,1275,320),10)).items():
    P[n]=bare(P['armF'],KEEP,f,a,b,box,(878,808),(899,783),.68,COLS,ang=ang,w0=1);print(n,len(P[n]['cols']))
json.dump(A,open('art/jayden.json','w'))
