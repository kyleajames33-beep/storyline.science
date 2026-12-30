import sys;exec(open('listen.py').read().split("if __name__")[0])
for f in sys.argv[1:]:
    x=pcm(f);print(f,round(len(x)/16000,1))
    for s in m.transcribe(x,condition_on_previous_text=False,word_timestamps=True)[0]:
        print(f'   {s.words[0].start:6.2f} {s.words[-1].end:6.2f} {s.text}')
