# scene 11 with its sounds on the new cuts: python3 m11sound.py OUT.wav
import sys,shutil,subprocess,json
sys.path.insert(0,'/home/claude/w/ep3d');src=open('/home/claude/w/ep3d/mix3.py').read();exec(src[:src.index('def S1(m)')] if 'def S1(m)' in src else src[:src.index("if __name__")])
def S11(m):
    A=m.add;a,b=35.71,53.95
    m.bed(F1+'yard.mp3',-48,0,a);m.bed(F2+'wind.mp3',-49,0,b,fi=.8,fo=.05);m.bed(F2+'fire.mp3',-47,a,b,fi=.3,fo=.05);m.bed(F1+'yard.mp3',-47,b,None,fi=.4)
    m.music(arp(.4,(50,57,62,60),.62,.28),-35,(2.4,3.0))                                                  # first light
    m.music([('vc',50,20.6,3.4,.26),('cb',38,20.8,3.2,.26)],-35,(23.6,24.3))                              # she asks
    A(F1+'paper.mp3',.0,.5,31.74,-39,.02,.25);A(F1+'wipe.mp3',.05,.7,32.62,-39,.06,.3)                    # the box: his hand, her hand, the pocket
    A(F1+'wipe.mp3',.1,.5,33.96,-40,.06,.25);A(F1+'wipe.mp3',.2,.5,34.80,-41,.06,.25)                     # the blanket
    m.music([('vc',57,41.75,3.2,.32),('cb',41,41.95,2.9,.3)],-31,(44.3,44.8))
    m.thud(43.30,.022,105,.12);A(F1+'creak.mp3',.1,.35,43.34,-42,.02,.15)                                 # the bag on the boards
    for t in(36.20,36.62,37.38,37.80):m.thud(t,.020,125,.07)                                              # the maid, tread by tread
    A(F1+'paper.mp3',.05,.35,29.98,-42,.02,.15)                                                         # he holds the box out again
    m.knock(44.85,3,-30,.2);A(F1+'dooropen.mp3',0,1.4,45.85,-34,.02,.4)
    A(F1+'clank.mp3',0,.35,52.05,-35,.006,.2);A(F1+'wipe.mp3',.05,.4,52.40,-40,.04,.2);A(F1+'wipe.mp3',.05,.35,52.99,-37,.03,.2);A(F1+'paper.mp3',0,.3,53.02,-37,.01,.12);[m.thud(t,.034,100,.08) for t in(53.33,53.51,53.69,53.85)]                    # the fork
    m.music([('cb',38,51.55,2.6,.36),('vc',49,51.85,2.3,.34)],-31,(53.85,53.95))
    A(F1+'slam.mp3',0,1.2,54.02,-28,.005,.5)
m=Mix('S11');S11(m);keep='/home/claude/w/ep3d/preS11.wav';D_='/tmp/s1112/';shutil.copy(keep,D_+'old11.wav');m.save();shutil.move(keep,D_+'raw11.wav');shutil.copy(D_+'old11.wav',keep)
e=subprocess.run(['ffmpeg','-hide_banner','-i',D_+'raw11.wav','-af','loudnorm=I=-16.5:TP=-1.5:print_format=json','-f','null','-'],capture_output=True,text=True).stderr;q=json.loads(e[e.rindex('{'):]);print('loudness was',q['input_i'])
subprocess.run(['ffmpeg','-v','error','-y','-i',D_+'raw11.wav','-af',f"volume={min(8,-18-float(q['input_i']))}dB,alimiter=limit=.72:level=false",sys.argv[1]],check=True)
