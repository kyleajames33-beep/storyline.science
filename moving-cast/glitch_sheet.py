# pictures of the events: python3 glitch_sheet.py VIDEO EVENTS.json OUTDIR   one row per event: two frames before, one before, the event, one after, all cut out of the real film
import cv2,json,sys,os,numpy as np
v,ev,out=sys.argv[1:4];os.makedirs(out,exist_ok=True);E=json.load(open(ev));G=[]
for e in sorted(E,key=lambda e:(e['sc'],e['f'])):
    if G and G[-1][0]['sc']==e['sc'] and e['f']-G[-1][-1]['f']<=2:G[-1].append(e)
    else:G.append([e])
c=cv2.VideoCapture(v);R=[];M=[]
for k,g in enumerate(G):
    e=max(g,key=lambda e:e['size']);f=int(round(e['T']*24));b=[min(x['box'][0] for x in g),min(x['box'][1] for x in g),max(x['box'][2] for x in g),max(x['box'][3] for x in g)]
    cx,cy=np.clip((b[0]+b[2])/2,0,1920),np.clip((b[1]+b[3])/2,0,1080);w=np.clip(max((b[2]-b[0])*1.5,(b[3]-b[1])*1.5*16/10,520),0,1700);h=w*10/16
    if h>1080:h=1080;w=h*1.6
    x0=int(np.clip(cx-w/2,0,1920-w));y0=int(np.clip(cy-h/2,0,1080-h));c.set(1,f-2);I=[]
    for j in range(4):
        ok,im=c.read()
        if ok:I.append(im)
    if len(I)<4:continue
    d=[(np.abs(I[j+1].astype(int)-I[j]).max(2)>30)[y0:int(y0+h),x0:int(x0+w)].mean()*w*h for j in range(3)]
    row=np.hstack([cv2.resize(q[y0:int(y0+h),x0:int(x0+w)],(400,250),interpolation=cv2.INTER_AREA) for q in I]);bar=np.full((26,1600,3),30,np.uint8)
    cv2.putText(bar,f"#{k+1}  {e['sc']} {e['t']:.2f}s  film {int(e['T']//60)}:{e['T']%60:05.2f}  "+' | '.join(f"{x['kind']} {x['who']} {x['what']}"[:60] for x in g[:3])+f"  px {int(d[0])} {int(d[1])} {int(d[2])}",(6,18),cv2.FONT_HERSHEY_SIMPLEX,.44,(255,255,255),1,cv2.LINE_AA)
    M.append(dict(k=k+1,sc=e['sc'],t=e['t'],T=e['T'],d=[int(z) for z in d],what=[f"{x['kind']} {x['who']} {x['what']}" for x in g]));R.append(np.vstack([bar,row]))
json.dump(M,open(out+'/events.json','w'));print(len(G),'events')
# the ones a viewer can see first: the event changes clearly more than the frames next to it, or the change is large
S=sorted(range(len(R)),key=lambda i:-(M[i]['d'][1]-.8*max(M[i]['d'][0],M[i]['d'][2])))
for p in range(0,len(S),14):
    q=[R[i] for i in S[p:p+14]];cv2.imwrite(f'{out}/s{p//14+1:02d}.jpg',np.vstack([np.hstack([q[i],q[i+1]]) if i+1<len(q) else np.hstack([q[i],np.zeros_like(q[i])]) for i in range(0,len(q),2)]),[1,82])
print([ (M[i]['k'],M[i]['d'][1]) for i in S])
