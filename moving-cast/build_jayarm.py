# Jayden's right arm in three drawings on the page of jay-hand.png: hanging (jay-hang), held out with the elbow at his side (jay-half), cupped under his mouth (jay-cup). Episode 4, the deal, after Kyle's "his arm is weird when he spits and shakes" (2 Jan 2027). python3 build_jayarm.py
import os;os.environ['MD']='/home/claude/w/masters/ep4/v12p/'
from regs import *
from jayset import *
SK=[('#ec9d67',SK[0][1]),('#c27448',SK[1][1])];SH=[('#8191a8',SH[0][1]),('#66748e',SH[1][1])];NV=[('#414e70',NV[0][1])];CR=[('#f9e9d6',CR[0][1]),('#d8c2ab',CR[1][1])];sk,sks=SK[0][0],SK[1][0];SL=SH+NV+CR;P={}   # as drawn on these pages, as painted everywhere
O=lambda f,**k:Reg(f,th=40,**k)
# hanging: the sleeve, and under it the arm
P['armGs']=O('jay-hang').piece(SL,[(405,525),(390,565),(380,600),(400,650),(370,684)],small=70)
r=O('jay-hang',gaps=[(412,870)]);r.paint([(366,670),(424,676),(424,716),(360,706)],sks)
P['armGf']=r.piece(SK,[(380,785)],small=70)
# held out
P['armMs']=O('jay-half').piece(SL,[(405,530),(405,568),(410,603),(435,650),(440,695)],small=70)
r=O('jay-half');r.paint([(452,690),(506,690),(514,718),(450,716)],sks)
P['armMf']=r.piece(SK,[(425,766)],small=70)
P['armMg']=O('jay-half').piece(SK,[(425,766)],small=70)      # the same without the piece that goes up under the cuff: lies over the sleeve when the forearm comes up
# cupped
P['armCf']=O('jay-cup').piece(SK,[(500,677),(308,449)],small=14,cut={})
if __name__=='__main__':save('jayarm',P,{})
