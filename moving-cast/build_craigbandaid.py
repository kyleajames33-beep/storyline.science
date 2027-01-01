# Craig asleep on the step, a round bandaid on his side (Episode 4, scene 15): craig-bandaid.png, and the eye of craig-bandaid-eye.png. one piece, it breathes as a whole; the near eye is drawn live. python3 build_craigbandaid.py
from crewset import *
P={};O=lambda **k:Reg('craig-bandaid',th=40,**k)
OR,ORS,ORH='#fb832c','#ce6222','#feab50'
B=[('#ec8033',OR),('#c46227',ORS),('#fcab5b',ORH),('#f4d1ad','#f9d7b7'),('#b59a87','#cfab8e'),('#884d35','#8a4730'),('#54301f','#5c2a1c'),('#b16c4e','#bb6745'),('#2c1710','#30150e'),('#f2b84a','#f9b42f'),('#c18b3a','#d9901c')]
r=O();r.paint([(1066,514),(1080,504),(1130,498),(1190,500),(1204,512),(1200,528),(1176,548),(1136,553),(1100,546),(1078,532)],B[0][0])
ids=[i for i in range(1,r.n0) if r.st0[i][4]>6 and i not in {r.at(790,497),r.at(1243,297)}];P['all']=r.piece(B,ids,small=14,spur=0,tiny=0)
bd=[('#f6b68c','#f3b98d'),('#fdeee3','#fdeee3')];P['band']=O().piece(bd,[(790,497),(760,520)],small=10)
if __name__=='__main__':save('craigbandaid',P,{})
