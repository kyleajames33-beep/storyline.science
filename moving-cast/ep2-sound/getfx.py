import json,glob,os,subprocess,numpy as np
K=[('cart with','cart'),('cheering','cheer'),('unhappy','murmur'),('cough','cough'),('Tea being','tea'),('gas ring','gas'),('paving slab','slab')];L={};P={}
for f in glob.glob('/tmp/claude-tool-results/*/toolu_*.txt'):
    s=open(f,errors='ignore').read()
    if 'AaJHK1t8bcwip4dJDkui' not in s or 'text_to_sound' not in s:continue
    try:d=json.loads(s)
    except Exception:continue
    for l in d.get('generation_links',[]):L[l['generation_id']]=l['download_url']
    for g in d.get('generations',[]):P[g['id']]=g['prompt']
n={}
for g in sorted(L):
    k=[b for a,b in K if a in P.get(g,'')]
    if not k:continue
    k=k[0];n[k]=n.get(k,0)+1;o=f'sfx/{k}{n[k]}.mp3'
    if not os.path.exists(o):subprocess.run(['curl','-sSfL','-o',o,L[g]])
    y=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',o,'-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout,np.float32);e=[20*np.log10(np.sqrt(np.mean(y[i:i+3200]**2))+1e-6) for i in range(0,len(y)-3200,3200)];S=np.abs(np.fft.rfft(y));fr=np.fft.rfftfreq(len(y),1/16000);print(o,round(len(y)/16000,1),'s cen',int((S*fr).sum()/S.sum()),' '.join('%d'%x for x in e))
