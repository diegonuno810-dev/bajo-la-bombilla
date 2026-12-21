"""Locución con ElevenLabs (por defecto Carmelo) plano a plano, con tiempos exactos por letra.
Uso: python3 tts_eleven.py [voice_id] [solo_planos_separados_por_coma]
Guarda en caché cada plano (build/el/) para no gastar caracteres al repetir."""
import json, os, sys, base64, subprocess, wave, urllib.request
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
from shots import SHOTS
from captions import chunks_for
VOICE = sys.argv[1] if len(sys.argv) > 1 else "5egO01tkUjEzu7xSSE8M"  # Carmelo
ONLY = set(sys.argv[2].split(",")) if len(sys.argv) > 2 else None
OUT = os.path.join(HERE, "build"); CACHE = os.path.join(OUT, "el", VOICE); os.makedirs(CACHE, exist_ok=True)
SR = 44100; LEAD = 0.6
SETTINGS = {"stability": 0.45, "similarity_boost": 0.8, "style": 0.3, "use_speaker_boost": True, "speed": 0.92}

def synth(i, text):
    js = os.path.join(CACHE, SHOTS[i][0] + ".json")
    if not os.path.exists(js):
        body = {"text": text, "model_id": "eleven_multilingual_v2", "language_code": "es", "voice_settings": SETTINGS, "seed": 1234,
                "previous_text": SHOTS[i - 1][2] if i else None, "next_text": SHOTS[i + 1][2] if i + 1 < len(SHOTS) else None}
        req = urllib.request.Request(f"https://api.elevenlabs.io/v1/text-to-speech/{VOICE}/with-timestamps?output_format=mp3_44100_128",
                                     data=json.dumps(body).encode(), headers={"Content-Type": "application/json"})
        try:
            r = json.load(urllib.request.urlopen(req, timeout=120))
        except urllib.error.HTTPError as e:
            sys.exit(f"ElevenLabs respondió {e.code}: {e.read()[:300]!r}")
        json.dump(r, open(js, "w"))
    r = json.load(open(js))
    mp3 = os.path.join(CACHE, SHOTS[i][0] + ".mp3"); open(mp3, "wb").write(base64.b64decode(r["audio_base64"]))
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", mp3, "-f", "s16le", "-ac", "1", "-ar", str(SR), "-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.int16).astype(np.float32) / 32768, r["alignment"]

def word_times(text, al):
    chars, st, en = al["characters"], al["character_start_times_seconds"], al["character_end_times_seconds"]
    words, cur = [], None
    for c, s, e in zip(chars, st, en):
        if c.isspace():
            if cur: words.append(cur); cur = None
        else:
            cur = [s, e] if cur is None else [cur[0], e]
    if cur: words.append(cur)
    tw = text.split()
    assert len(words) == len(tw), (text, len(words), len(tw))
    return words

if ONLY:  # modo prueba: solo genera y enseña tiempos
    for i, sh in enumerate(SHOTS):
        if sh[0] in ONLY:
            a, al = synth(i, sh[2]); print(sh[0], round(len(a) / SR, 2), "s", [(w, round(s, 2)) for w, (s, e) in zip(sh[2].split(), word_times(sh[2], al))])
    sys.exit()

timeline = {"shots": [], "sr": SR}; pieces = []; t = LEAD
for i, (sid, scene, text, pause, sfx) in enumerate(SHOTS):
    a, al = synth(i, text); wt = word_times(text, al)
    s0 = max(0, wt[0][0] - 0.04); s1 = min(len(a) / SR, wt[-1][1] + 0.25)
    a = a[int(s0 * SR):int(s1 * SR)]; dur = len(a) / SR
    pieces.append((t, a))
    timeline["shots"].append({"id": sid, "scene": scene, "text": text, "start": round(t, 3), "voiceEnd": round(t + dur, 3),
        "words": [{"w": w, "s": round(t + s - s0, 3), "e": round(t + e - s0, 3)} for w, (s, e) in zip(text.split(), wt)],
        "chunks": chunks_for(text.split()), "sfx": [[n, round(t + o, 3)] for n, o in sfx]})
    t += dur + pause
total = t + 0.4
for i, s in enumerate(timeline["shots"]):
    s["end"] = timeline["shots"][i + 1]["start"] if i + 1 < len(SHOTS) else round(total, 3)
timeline["duration"] = round(total, 3)
buf = np.zeros(int(total * SR) + SR)
for st, a in pieces: buf[int(st * SR):int(st * SR) + len(a)] += a
with wave.open(os.path.join(OUT, "narration_raw.wav"), "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(buf, -1, 1) * 32767).astype(np.int16).tobytes())
open(os.path.join(OUT, "timeline.js"), "w").write("window.TL=" + json.dumps(timeline, ensure_ascii=False) + ";")
json.dump(timeline, open(os.path.join(OUT, "timeline.json"), "w"), ensure_ascii=False, indent=1)
print("duración total", round(total, 2), "s")
