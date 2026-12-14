"""Dialogue timing, mouth shapes from audio, and the scene mix (ffmpeg)."""
import subprocess

import numpy as np


def duration(path):
    out = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', path],
                         capture_output=True, text=True).stdout.strip()
    return float(out)


def trim_silence(src, dst, thr_db=-40):
    """Cut leading/trailing silence so a line's timing starts on its first sound."""
    af = (f'silenceremove=start_periods=1:start_threshold={thr_db}dB:start_silence=0.03,areverse,'
          f'silenceremove=start_periods=1:start_threshold={thr_db}dB:start_silence=0.05,areverse')
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', src, '-af', af, '-ar', '44100', '-ac', '1', dst], check=True)
    return dst


def cut(src, dst, start, end):
    """Cut one line out of a whole-scene take (Text to Dialogue) by time."""
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-ss', str(start), '-to', str(end), '-i', src,
                    '-ar', '44100', '-ac', '1', dst], check=True)
    return dst


def visemes(wav, fps=24, lead=1, quiet=0.015, closed=0.04):
    """One mouth shape per frame: None (rest), 'M' (nearly closed), 'A', 'E', 'O'.
    Loudness picks open/closed; spectral brightness picks E (bright) vs O (dark).
    Held on twos; leads the sound by `lead` frames (mouths should arrive just before the sound)."""
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', wav, '-ac', '1', '-ar', '16000', '-f', 's16le', '-'],
                         capture_output=True, check=True).stdout
    x = np.frombuffer(raw, np.int16).astype(np.float32) / 32768
    hop = 16000 // fps
    out = []
    for i in range(int(np.ceil(len(x) / hop))):
        seg = x[i * hop:(i + 1) * hop]
        if len(seg) < 64:
            seg = np.pad(seg, (0, 64 - len(seg)))
        rms = float(np.sqrt((seg ** 2).mean() + 1e-12))
        sp = np.abs(np.fft.rfft(seg * np.hanning(len(seg))))
        f = np.fft.rfftfreq(len(seg), 1 / 16000)
        cen = float((sp * f).sum() / (sp.sum() + 1e-9))
        if rms < quiet:
            v = None
        elif rms < closed:
            v = 'M'
        elif cen > 2600:
            v = 'E'
        elif cen < 900 and rms < 0.12:
            v = 'O'
        else:
            v = 'A'
        out.append(v)
    for i in range(1, len(out) - 1, 2):
        out[i] = out[i - 1]
    return out[lead:] + [None] * lead


def mix(out_path, total_s, dialogue, sfx=(), ambience=None, amb_vol=0.32, room=True, lufs=-16):
    """dialogue: [(wav, start_s)]; sfx: [(file, start_s, volume)]. Every line gets the same EQ, gentle
    compression and a touch of the same small room so separately recorded lines sit in one space."""
    inputs, filt, k = [], [], 0
    for wav, t0 in dialogue:
        inputs += ['-i', wav]
        chain = 'highpass=f=90,lowpass=f=9000,acompressor=threshold=-20dB:ratio=3:attack=5:release=80'
        if room:
            chain += ',aecho=0.8:0.55:28|43:0.10|0.06'
        ms = int(t0 * 1000)
        filt.append(f'[{k}:a]{chain},adelay={ms}|{ms}[d{k}]')
        k += 1
    if ambience:
        inputs += ['-i', ambience]
        filt.append(f'[{k}:a]aloop=loop=-1:size=2e9,atrim=0:{total_s + 1},afade=t=in:d=0.6,volume={amb_vol}[d{k}]')
        k += 1
    for f, t0, vol in sfx:
        inputs += ['-i', f]
        ms = int(t0 * 1000)
        filt.append(f'[{k}:a]volume={vol},adelay={ms}|{ms}[d{k}]')
        k += 1
    tail = (f'amix=inputs={k}:normalize=0,atrim=0:{total_s},afade=t=out:st={max(0, total_s - 0.6)}:d=0.6,'
            f'loudnorm=I={lufs}:TP=-1.5:LRA=11')
    graph = ';'.join(filt) + ';' + ''.join(f'[d{j}]' for j in range(k)) + tail + '[out]'
    subprocess.run(['ffmpeg', '-y', '-v', 'error'] + inputs + ['-filter_complex', graph, '-map', '[out]',
                    '-ac', '2', '-ar', '44100', out_path], check=True)
    return out_path


def envelope(wav, fps=24, smooth=1.2):
    """Speech loudness per frame, 0..1 (for speech-driven body acting: bobs, leaf flutter)."""
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', wav, '-ac', '1', '-ar', '16000', '-f', 's16le', '-'],
                         capture_output=True, check=True).stdout
    x = np.frombuffer(raw, np.int16).astype(np.float32) / 32768
    hop = 16000 // fps
    n = int(np.ceil(len(x) / hop))
    e = np.array([np.sqrt((x[i * hop:(i + 1) * hop] ** 2).mean() + 1e-12) for i in range(n)], np.float32)
    e = np.clip(e / (np.percentile(e, 95) + 1e-6), 0, 1)
    k = np.exp(-0.5 * (np.arange(-3, 4) / smooth) ** 2)
    return np.convolve(e, k / k.sum(), mode='same')
