"""30 Dec: the old nurse on her feet, hands folded (vienna/nurse-folded.png) -> art/nursefold.json. Her head is nhead() of six.js, 1.366 times, as on her other bodies"""
from build_30d import *
if __name__=='__main__' and W_('nurse'):
    GR,GRS='#857b76','#5f5653';CR,CRS,SK,SKS,LN='#fcecd1','#e0cba9','#fcc29f','#d9906f','#a8603f';SH,SHD='#4a4039','#2f2925'
    a=N('nurse-folded');a.wipe([(300,60),(420,470),(440,486),(470,500),(0,480),(0,0)]) if 0 else None
    P=a.part([(436,492),(470,486),(520,540),(556,576),(584,560),(600,540),(620,560),(622,592),(660,590),(690,620),(720,740),(748,820),(756,856),(780,900),(772,960),(740,1010),(720,1060),(800,1500),(832,1570),(832,1650),(840,1780),(780,1830),(720,1850),(770,1900),(740,1930),(620,1925),(500,1880),(510,1950),(440,1970),(360,1940),(300,1890),(290,1850),(160,1810),(70,1760),(80,1690),(190,1280),(120,1250),(150,1150),(230,1050),(180,1040),(170,900),(230,870),(240,740),(280,600),(330,570),(400,540)],[GR,GRS,CR,CRS,SK,SKS,LN,SH,SHD],allin=True,th=52,ridge=24,drop=[[(500,440),(700,440),(640,560),(600,545),(560,572),(500,520)]])
    json.dump(dict(parts={'nfBody':P},eyes={}),open('art/nursefold.json','w'));print(sum(len(q) for q in P['sil'])+sum(len(q) for c in P['cols'] for q in c[1]))
