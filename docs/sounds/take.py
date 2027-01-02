# the recordings chosen by ear (ChatGPT, 2 Jan 2027, 6:12 pm), cut as in the audition reel: python3 take.py -> /home/claude/w/ep4d/sfx/NAME.wav (48 kHz, same loudness). All CC0
import sys;sys.argv=['x'];src=open('/home/claude/w/sfxlib/build_reel.py').read();exec(src[:src.index("cr=C+")])
import soundfile as sf
d={q['n']:q for q in json.load(open('reel.json'))};os.makedirs('/home/claude/w/ep4d/sfx',exist_ok=True)
for n,name in dict(A11='spit-quick',A4='spit-long',A1='spit-spare',B1='slap',B4='wet-burst',C8='squelch1',C10='squelch2',C11='squelch3',D2='pencil',E6='feet',E2='feet-soft',B3='slap2',B7='wood',A5='spit-small').items():
    q=d[n];x=lev(cut(q['f'],q['a'],q['b'],90 if n[0]=='B' else 60));sf.write(f'/home/claude/w/ep4d/sfx/{name}.wav',x,48000)
    e=np.sqrt(np.convolve(x*x,np.ones(480)/480,'same'));w=np.where(e>.12*e.max())[0];print(n,name,round(len(x)/48000,2),'sounds',round(w[0]/48000,3),'-',round(w[-1]/48000,3),'peak at',round(e.argmax()/48000,3))
