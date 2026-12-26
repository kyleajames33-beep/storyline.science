# white paper -> see-through. Keeps white inside the drawing (eyes), except at the listed holes.
import cv2,numpy as np
S='/home/claude/w/masters/ep2/depth/'
HO=dict(deslow=[(1080,433),(1209,452),(929,1027)],above=[(1440,751),(1509,830),(1438,843)],mandoor=[(368,955),(374,1098)],man=[(368,955)],offer=[(1272,895)],wipe=[(733,892)],desfill=[(1184,634),(1009,721)])
HO['wipe-noarm']=[(745,898)]
HO['deslow-shut']=HO['deslow'];HO['offer-ah']=HO['offer']
def cut(n,out=None,poly=None,keep=None):
    a=cv2.imread(S+n+'.png');h,w=a.shape[:2];wh=(a.min(2)>236).astype(np.uint8)
    f=np.pad(wh,1,constant_values=1);k,L=cv2.connectedComponents(f,connectivity=4);bg=(L==L[0,0])[1:-1,1:-1]
    for x,y in HO.get(n,[]):
        if wh[y-2:y+3,x-2:x+3].any():
            j,i=np.argwhere(wh[y-2:y+3,x-2:x+3])[0];bg|=L[1:-1,1:-1]==L[y+j-1,x+i-1]
        else:print('hole missed',n,x,y,a[y,x])
    g=1-bg.astype(np.uint8);k,L,st,_=cv2.connectedComponentsWithStats(g)
    for i in range(1,k):
        if st[i,4]<400:g[L==i]=0
    if poly is not None:
        z=np.zeros_like(g);cv2.fillPoly(z,[np.array(poly,np.int32)],1);g&=z
    al=cv2.GaussianBlur(cv2.erode(g,np.ones((3,3),np.uint8))*255,(0,0),1.0)
    # colour of the rim comes from inside the ink line, so no pale halo
    inn=cv2.erode(g,np.ones((5,5),np.uint8));d=a.copy();
    dist,lab=cv2.distanceTransformWithLabels((1-inn).astype(np.uint8),cv2.DIST_L2,5,labelType=cv2.DIST_LABEL_PIXEL);ys,xs=np.where(inn>0);mp=np.zeros((lab.max()+1,2),int);mp[lab[ys,xs]]=np.c_[ys,xs]
    m=(inn==0)&(dist<9);q=mp[lab[m]];d[m]=a[q[:,0],q[:,1]]
    o=np.dstack([d,al]);cv2.imwrite('cut/'+(out or n)+'.png',o);ys,xs=np.where(al>8);print(out or n,o.shape,xs.min(),ys.min(),xs.max(),ys.max());return o
if __name__=='__main__':
    cut('drink','d-pump',[(0,0),(930,0),(930,1080),(0,1080)]);cut('drink','d-man',[(960,0),(1920,0),(1920,1080),(960,1080)])
    cut('wipe','w-all')
    for n in('offer','offer-ah','desback','deslow','deslow-shut','whistle','man','mandoor','door','pod','front','front-noarm','desfill','wipe-noarm','catch'):cut(n)
    cut('above','a-man',[(0,0),(1000,0),(1000,1080),(0,1080)]);cut('above','a-des',[(1040,0),(1920,0),(1920,1080),(1040,1080)])
    F=['d-pump','d-man','w-all','offer','desback','deslow','whistle','mandoor','pod','door','a-man','a-des'];s=np.zeros((900,1600,3),np.uint8);s[:]=(150,60,120)
    for i,n in enumerate(F):
        o=cv2.imread('cut/'+n+'.png',-1);k=min(400/o.shape[1],300/o.shape[0]);o=cv2.resize(o,None,fx=k,fy=k,interpolation=cv2.INTER_AREA);y,x=(i//4)*300,(i%4)*400;r=s[y:y+o.shape[0],x:x+o.shape[1]];al=o[...,3:]/255;r[:]=r*(1-al)+o[...,:3]*al
    cv2.imwrite('/tmp/cut.jpg',s)

    a=cv2.imread('/home/claude/w/masters/ep2/sets/street.png');h,w=a.shape[:2];r=a[int(h*.31):int(h*.80),int(w*.735):int(w*.885)];m=np.full(r.shape[:2],cv2.GC_PR_BGD,np.uint8);cv2.imwrite('/tmp/pumpc.png',r);print(r.shape,w,h)
