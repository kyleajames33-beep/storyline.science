# Placeholder speech for testing lip-sync timing (NOT for publishing: robotic voice).
# Uses the pip-packaged espeak-ng library (pip install espeakng-loader) through ctypes.
# usage: python3 scripts/tts_espeak.py "<text>" out.wav [voice=en-gb] [speed wpm=150] [pitch 0-99=45]
import ctypes, os, sys, wave
import espeakng_loader as E

text, out = sys.argv[1], sys.argv[2]
voice = sys.argv[3] if len(sys.argv) > 3 else 'en-gb'
speed = int(sys.argv[4]) if len(sys.argv) > 4 else 150
pitch = int(sys.argv[5]) if len(sys.argv) > 5 else 45

lib = ctypes.CDLL(E.get_library_path())
AUDIO_OUTPUT_SYNCHRONOUS = 2
rate = lib.espeak_Initialize(AUDIO_OUTPUT_SYNCHRONOUS, 0, os.path.dirname(E.get_data_path()).encode(), 0)
if rate <= 0: sys.exit('espeak init failed')
samples = []
CB = ctypes.CFUNCTYPE(ctypes.c_int, ctypes.POINTER(ctypes.c_short), ctypes.c_int, ctypes.c_void_p)
def cb(wav, n, events):
    if n > 0: samples.extend(wav[:n])
    return 0
cbf = CB(cb)
lib.espeak_SetSynthCallback(cbf)
lib.espeak_SetVoiceByName(voice.encode())
lib.espeak_SetParameter(1, speed, 0)   # espeakRATE
lib.espeak_SetParameter(3, pitch, 0)   # espeakPITCH
t = text.encode() + b'\0'
lib.espeak_Synth(t, len(t), 0, 0, 0, 0, None, None)
lib.espeak_Synchronize()
with wave.open(out, 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(rate)
    w.writeframes(b''.join(int(s).to_bytes(2, 'little', signed=True) for s in samples))
print(out, f'{len(samples) / rate:.2f}s')
