"""Burned-in captions for the "Des finds Mate" Short: an OPTION for Kyle to compare, never a replacement for the clean cut.

  python3 pipeline/captions_meeting_B.py out/Meeting_B_full_v3.mp4   -> out/Meeting_B_full_v3_captions.mp4

One caption per spoken line, on screen only while the line is spoken (times from the recordings, as in meetingB_des.py).
Mate's lines are white, Des's a warm cream, so the eye can tell who is talking without names. They sit at about 70%
of the height: above the Shorts buttons and description, below the faces.
"""
import os, subprocess, sys
SRC = sys.argv[1]
DST = SRC.replace('.mp4', '_captions.mp4')
M, D = 'M', 'D'
LINES = [(6.20, 7.39, M, 'Greetings, human.'), (7.84, 9.03, M, 'I come in peace.'), (9.48, 10.15, M, 'Take me to\u2014'),
         (11.20, 12.58, M, 'GREETINGS, HUMAN!'), (13.83, 14.40, D, '...Hello.'), (14.88, 16.03, M, 'I come in peace.'), (16.53, 17.37, D, 'Oh, good.'),
         (17.95, 18.40, M, 'Take\u2014'), (18.45, 18.95, D, 'You right?'), (19.50, 20.67, D, 'Came down pretty hard.'), (21.28, 21.95, M, '...Yes.'),
         (22.90, 24.21, M, 'Take me to your leader.'), (24.56, 25.15, D, 'Leader.'), (25.92, 26.70, D, "...That'd be Margaret."),
         (27.11, 27.85, M, 'Margaret.'), (28.14, 29.11, D, 'Runs the bowls club.'), (29.53, 30.86, M, 'Take me to Margaret.'),
         (31.12, 31.95, D, "She'll be in bed."), (32.36, 33.77, M, 'Then I will wait.'), (34.12, 34.94, D, '...What, there?'), (35.26, 35.85, M, 'Yes.'),
         (35.99, 36.98, D, 'Yeah, no worries.'), (38.04, 38.75, D, 'Hear that rattle?'), (39.18, 41.58, D, "That's your\\Nmagnetoplasmadynamic\\Nthruster."),
         (41.96, 43.18, M, '...How do you know that?'), (43.40, 45.11, D, "Hendersons' ute made\\Nthe same noise."),
         (45.50, 47.82, M, 'You can repair\\Nan interstellar vessel?'), (48.02, 49.14, D, 'Got a shifter in the shed.'), (49.83, 50.50, D, "I'm Des."),
         (50.80, 52.26, M, 'Thwellarinnequoshtaveeleth.'), (53.29, 53.90, D, "...G'day, mate."), (54.14, 55.59, M, 'Is that... shorter?'),
         (55.95, 56.50, D, 'Heaps.'), (56.66, 57.40, M, 'Mate.'), (57.60, 58.20, D, 'Righto.'), (58.48, 59.25, D, 'Kettle first.'),
         (59.46, 60.35, D, 'Then your thruster.')]


def ts(t):
    return '%d:%02d:%05.2f' % (t // 3600, (t % 3600) // 60, t % 60)


ass = os.path.join(os.path.dirname(DST), 'meetingB_captions.ass')
with open(ass, 'w', encoding='utf-8') as f:
    f.write('[Script Info]\nScriptType: v4.00+\nPlayResX: 1080\nPlayResY: 1920\nWrapStyle: 2\n\n[V4+ Styles]\n'
            'Format: Name, Fontname, Fontsize, PrimaryColour, OutlineColour, BackColour, Bold, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV\n'
            'Style: M,Poppins,80,&H00FFFFFF,&H00101018,&H80000000,-1,1,7,2,2,50,50,540\n'
            'Style: D,Poppins,80,&H00B4E6FF,&H00101018,&H80000000,-1,1,7,2,2,50,50,540\n\n[Events]\n'
            'Format: Layer, Start, End, Style, Text\n')
    for a, b, who, text in LINES:
        f.write(f'Dialogue: 0,{ts(a - 0.04)},{ts(b + 0.08)},{who},{text}\n')
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', SRC, '-vf', f"subtitles='{ass}':fontsdir=/usr/share/fonts/truetype/google-fonts",
                '-c:v', 'libx264', '-crf', '23', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-c:a', 'copy', DST], check=True)
print(DST)
