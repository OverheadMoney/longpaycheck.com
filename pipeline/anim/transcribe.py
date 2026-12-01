"""Word timings with faster-whisper. Usage: python3 transcribe.py AUDIO.wav OUT.json [model]
Writes [{"w": word, "s": start, "e": end}, ...] (whisper's own spelling; align.py puts the script's words on this clock)."""
import sys, json, subprocess, numpy as np
from faster_whisper import WhisperModel
audio, out = sys.argv[1], sys.argv[2]; size = sys.argv[3] if len(sys.argv) > 3 else 'small.en'
m = WhisperModel(size, device='cpu', compute_type='int8')
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', audio, '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'], capture_output=True, check=True).stdout
pcm = np.frombuffer(raw, dtype=np.float32)
segs, info = m.transcribe(pcm, word_timestamps=True, beam_size=5, vad_filter=False, condition_on_previous_text=False)
words = []
for s in segs:
    for w in (s.words or []):
        words.append({'w': w.word.strip(), 's': round(w.start, 3), 'e': round(w.end, 3)})
json.dump(words, open(out, 'w'))
print(len(words), 'words', 'last end', words[-1]['e'] if words else None)
