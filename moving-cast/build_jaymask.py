# Jayden with his collar pulled up over his nose (depth/basin7.png, brought to the size of his main drawing): the cloth and the arm that holds it. All his other parts are the usual ones.
from trace import *
g=rd('fit/jay-mask.png');m=g.max(2).astype(np.float32);G=(g*(.35+.65*np.clip((m-44)/34,0,1))[...,None]).astype(np.uint8);O=lambda P:[(x+380,y+340) for x,y in P]
SK,SKS,LN='#cd8454','#a9623f','#7a4129';CR,CRS,CRD='#f1e4cd','#d6c7ae','#b5a489';D=json.load(open('art/jayden.json'));P=D['parts']
HAND=O([(243,150),(246,122),(262,112),(292,110),(316,122),(334,140),(352,170),(356,262),(384,310),(424,380),(452,430),(460,468),(452,510),(440,532),(420,540),(396,534),(368,516),(344,490),(340,470),(350,440),(346,400),(336,360),(318,300),(296,276),(274,236),(256,228),(246,212),(242,186)])
CL=O([(48,232),(62,186),(74,180),(92,184),(130,170),(190,134),(230,110),(262,97),(300,97),(322,112),(330,136),(326,160),(300,280),(262,282),(230,318),(226,380),(198,382),(198,336),(168,250),(164,232),(132,284)])
def cln(p,sh=0):
    pw=cv2.dilate((((G.min(2)>=236)&(cv2.cvtColor(G,cv2.COLOR_BGR2HSV)[...,1]<14))|(bl if sh else False)).astype(np.uint8),np.ones((13,13),np.uint8))>0;p.U&=~(pw&(G.max(2)>=100));return p
hs=cv2.cvtColor(G,cv2.COLOR_BGR2HSV);bl=(hs[...,0]>95)&(hs[...,0]<125)&(hs[...,1]>45)&(hs[...,2]>70);bl=cv2.morphologyEx(bl.astype(np.uint8),cv2.MORPH_OPEN,np.ones((7,7),np.uint8))>0
p=cln(Pic(G,46).solid(CL,252),1);p.cut(O([(330,120),(360,120),(360,380),(240,380),(268,300),(276,268),(300,268)]))
# the button strip, whole
p.paint(O([(200,338),(214,304),(228,316),(226,378),(200,380)]),CR).ink(O([(212,302),(200,340),(199,381)]),8).ink(O([(232,314),(227,344),(226,379)]),8).ink(O([(198,381),(227,379)]),8)
# under his fingers the cloth goes on
p.paint(O([(250,140),(300,112),(316,124),(312,220),(276,262),(262,240),(250,214)]),CR).paint(O([(284,150),(312,130),(308,226),(276,262),(270,236)]),CRS).ink(O([(318,112),(318,170),(304,236),(272,270)]),9)
P['maskC']=p.trace([CR,CRS,CRD],th=92)
p=cln(Pic(G,46).solid(HAND,236),1);p.U&=~((hs[...,1]<95)&(G.max(2)>120));P['maskA']=p.trace([SK,SKS,LN],th=92,noink=O([(0,0),(250,0),(250,760),(0,760)]))
p=Pic(np.full_like(G,255),46);p.paint([(662,640),(724,640),(812,770),(826,830),(790,860),(690,760)],SK).ink([(724,640),(780,720),(816,776)],10);P['maskU']=p.trace([SK,SKS],th=60)
save('jayden_mask',P,D['eyes'])
