"""PILOT SHORT "Des finds Mate": sound check of the first 20 seconds (bible stage 7, before any more animation).

Picture: shot A (tall), then its last frame held. Sound: shot A's own track, then the conversation take from
"Greetings, human!" to "...Yes." So the picture stops at the freeze; after that it is sound only.

  python3 pipeline/cut_meeting_B_first20.py [take number, default 1]   -> out/Meeting_B_first20_soundcheck_takeN.mp4
"""
import os, subprocess, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from desmate.audio import mix                            # noqa: E402

TAKE = int(sys.argv[1]) if len(sys.argv) > 1 else 1
A = os.path.join(ROOT, 'assets', 'audio', 'pilot-meeting-B')
SFX = os.path.join(ROOT, 'assets', 'audio', 'sfx')
WORK = os.path.join(ROOT, 'out', 'meetingB-first20')
os.makedirs(WORK, exist_ok=True)
# Per take: where "Greetings, human!" starts, the silence between "Take-" and "You right?" (cut out, so Des comes in
# on top of her instead of after a polite gap), and where "...Yes." ends. Measured from each recording.
CUTS = {1: (0.37, (7.62, 7.87), 11.45), 2: (0.0, (6.43, 6.58), 10.0), 3: (0.0, (6.28, 6.40), 9.6), 4: (0.35, (7.67, 7.88), 11.45)}
t0, (g0, g1), t1 = CUTS[TAKE]
convo = os.path.join(WORK, f'convo-take{TAKE}.wav')
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', os.path.join(A, f'dialogue-take{TAKE}.mp3'), '-filter_complex',
                f'[0:a]atrim={t0}:{g0},asetpts=PTS-STARTPTS[a];[0:a]atrim={g1}:{t1},asetpts=PTS-STARTPTS[b];'
                f'[a][b]concat=n=2:v=0:a=1,afade=t=in:d=0.02[o]', '-map', '[o]', '-ar', '44100', '-ac', '1', convo], check=True)
T_CONVO = 11.15                                          # the torch lands at 10.15; she stays frozen for a second
DUR = round((T_CONVO + (g0 - t0) + (t1 - g1) + 0.9) * 24) / 24
soil, pen = os.path.join(SFX, 'soil-and-leaves.mp3'), os.path.join(WORK, 'pencil-tick.wav')
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-ss', '0.1', '-t', '0.42', '-i', os.path.join(SFX, 'pencil-scratch.mp3'),
                '-af', 'afade=t=in:d=0.02,afade=t=out:st=0.3:d=0.12', pen], check=True)
wav = mix(os.path.join(WORK, 'mix.wav'), DUR, [(os.path.join(A, 'rehearsal-cut.wav'), 6.20), (convo, T_CONVO)],
          [(soil, 0.35, 0.25), (soil, 0.80, 0.3), (soil, 1.20, 0.95), (soil, 1.75, 0.35), (soil, 3.40, 0.5), (soil, 3.98, 0.5),
           (pen, 4.72, 0.4), (pen, 7.45, 0.3), (pen, 9.09, 0.3)],
          os.path.join(SFX, 'night-yard-ambience.mp3'))
out = os.path.join(ROOT, 'out', f'Meeting_B_first20_soundcheck_take{TAKE}.mp4')
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', os.path.join(ROOT, 'out', 'Meeting_B_shotA_v1_tall.mp4'), '-i', wav, '-filter_complex',
                f'[0:v]tpad=stop_mode=clone:stop_duration={DUR:.3f},trim=0:{DUR:.3f},'
                "drawtext=text='sound only from here':fontcolor=white@0.75:fontsize=34:x=(w-text_w)/2:y=h-150:enable='gte(t,11.3)'[v]",
                '-map', '[v]', '-map', '1:a', '-c:v', 'libx264', '-crf', '20', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '160k', '-shortest', out], check=True)
print(out, DUR)
