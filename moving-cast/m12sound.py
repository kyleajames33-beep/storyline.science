# scene 12 with its sounds on the new cuts: python3 m12sound.py OUT.wav
import sys,shutil,subprocess,json
sys.path.insert(0,'/home/claude/w/ep3d');src=open('/home/claude/w/ep3d/mix3.py').read();exec(src[:src.index('def S1(m)')] if 'def S1(m)' in src else src[:src.index("if __name__")])
def S12(m):
    A=m.add;c,l,s,q,z=6.66,16.53,25.76,41.87,46.62
    m.bed(F2+'street.mp3',-46,0,c);m.bed(F2+'river.mp3',-46,c,l);m.bed(F2+'brew.mp3',-44,l,s);m.bed(E1+'hall.mp3',-45,s,37.23);m.bed(E1+'hall.mp3',-51,37.23,q);m.bed(F2+'wind.mp3',-50,q,z);m.bed(F2+'river.mp3',-45,z,None)
    for t,d in((.35,-35),(1.5,-37),(2.75,-36),(3.55,-37)):A(F1+'creak.mp3',.05,.7,t,d,.03,.3,lp=2400)      # the ambulance rocks
    m.thud(1.02,.018,95,.12);m.thud(3.05,.018,100,.12)
    m.thud(4.14,.075,78,.22);A(F1+'creak.mp3',0,.9,4.18,-32,.01,.4,lp=2400)                                # she sits down
    m.music([('vc',50,c+.3,4.4,.28),('cb',38,c+.3,4.4,.28),('vc',53,c+4.9,4.4,.28),('cb',41,c+4.9,4.4,.28),('vc',52,c+9.0,2.4,.26)],-32,(l-.5,l+.3))
    for t in(17.61,18.41,21.21,22.88):A(F1+'clank.mp3',.0,.16,t,-37,.002,.1,hp=1800)                       # coins
    A(F1+'wash.mp3',.2,1.6,16.7,-39,.2,.6)
    m.music([('cb',38,34.95,2.9,.36),('vc',49,35.2,2.6,.32)],-32,(37.2,37.9))                              # the spoon stops
    m.music([('vc',57,q+.6,4,.28),('cb',41,q+.6,4,.28),('vc',55,z+.4,4.2,.28),('cb',43,z+.4,4.2,.28),('vc',53,z+4.8,4.2,.28),('cb',38,z+4.8,4.2,.28),('vc',52,z+9.2,5,.28),('cb',36,z+9.2,5,.28)],-31)
m=Mix('S12');S12(m);keep='/home/claude/w/ep3d/preS12.wav';D_='/tmp/s1112/';shutil.copy(keep,D_+'old12.wav');m.save();shutil.move(keep,D_+'raw12.wav');shutil.copy(D_+'old12.wav',keep)
e=subprocess.run(['ffmpeg','-hide_banner','-i',D_+'raw12.wav','-af','loudnorm=I=-16.5:TP=-1.5:print_format=json','-f','null','-'],capture_output=True,text=True).stderr;q=json.loads(e[e.rindex('{'):]);print('loudness was',q['input_i'])
subprocess.run(['ffmpeg','-v','error','-y','-i',D_+'raw12.wav','-af',f"volume={min(8,-18-float(q['input_i']))}dB,alimiter=limit=.72:level=false",sys.argv[1]],check=True)
