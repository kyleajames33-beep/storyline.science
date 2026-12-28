# Des and Jayden: a loose, half-closed far hand for when the arm just hangs (their drawn far hand is an open palm, which read as a gesture all the time). The hand is Semmelweis's drawn resting hand in their own colours
from armhands import *
HC=['#fbc6a6','#e08f73']
def relax(name,E,W,keep,k,cols,shift=(0,0)):
    A=json.load(open(f'art/{name}.json'));P=A['parts'];g,o=raster(P['armF'],box=(500,400,1300,1200),clip=keep)
    s=json.load(open('art/white.json'))['parts']['armF0'];E0,W0=np.array([896,850.]),np.array([908,1056.]);a=np.arctan2(*(np.array(W,float)-E)[::-1])-np.arctan2(*(W0-E0)[::-1]);R=np.array([[np.cos(a),-np.sin(a)],[np.sin(a),np.cos(a)]]);f=lambda p:list((R@((np.array(p,float)-W0)*k))+np.array(W)+shift)
    M=dict(zip(HC,cols));cl_=[f(p) for p in[(800,1064),(1040,1058),(1040,1300),(800,1300)]];hc=[[M.get(c,c),[[f(p) for p in q] for q in Q]] for c,Q in s['cols'] if c in M];h,_=raster(dict(sil=[[f(p) for p in q] for q in s['sil']],cols=hc),box=(500,400,1300,1200),clip=cl_)
    skin=lambda m:cv2.erode(m.astype(np.uint8),np.ones((5,5),np.uint8))>0
    aG=g.min(2)<250;aH=h.min(2)<250;sG=aG&(g.max(2)>60);sH=aH&(h.max(2)>60);out=np.full_like(g,255);out[aG]=g[aG];z=aH&~(skin(sG)&~sH);out[z]=h[z];z=skin(sG)&~sH&aH;out[z]=g[z];out[sH]=h[sH]
    P['armFr']=tr(out,o,pal=cols,names={},w=2);json.dump(A,open(f'art/{name}.json','w'));print(name,len(P['armFr']['cols']))
relax('jayden',(768,922),(892,790),[(650,640),(745,650),(790,775),(858,732),(884,748),(922,802),(900,960),(700,960)],1.14,['#cd8454','#a9623f','#7d4328'],(2,6))
relax('des',(722,918),(868,812),[(600,640),(700,650),(745,820),(840,775),(858,780),(872,836),(860,850),(880,960),(660,980)],1.14,['#f3a56f','#d9805a','#a8552f'],(-2,10))
D=json.load(open('art/desl.json'));D['parts']['armFr']=json.load(open('art/des.json'))['parts']['armFr'];json.dump(D,open('art/desl.json','w'))
