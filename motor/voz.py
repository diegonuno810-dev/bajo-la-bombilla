"""Locución del episodio en UNA sola toma continua con ElevenLabs (sin cortes entre frases).
Los planos se colocan según los tiempos exactos de cada palabra; el audio no se recorta.
Uso: python3 motor/voz.py episodios/<carpeta>
Lee guion.json y episodio.json (voz, velocidad) y escribe en <carpeta>/build/."""
import json, os, sys, base64, subprocess, wave, urllib.request
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
from captions import chunks_for
EPD = os.path.abspath(sys.argv[1])
EPI = json.load(open(os.path.join(EPD, "episodio.json")))
SHOTS = [(g["id"], g["escena"], g["texto"], 0, g.get("efectos", [])) for g in json.load(open(os.path.join(EPD, "guion.json")))]
VOICE = EPI["voz"]; SPEED = float(EPI.get("velocidad", 1.0))
OUT = os.path.join(EPD, "build"); CACHE = os.path.join(OUT, "el", VOICE); os.makedirs(CACHE, exist_ok=True)
SR = 44100; LEAD = 0.6; TAIL = 2.2
TEXT = " ".join(s[2] for s in SHOTS)
import hashlib
js = os.path.join(CACHE, f"toma_v{SPEED}_{hashlib.sha1(TEXT.encode()).hexdigest()[:10]}.json")  # cambia si cambia el guion
if not os.path.exists(js):
    body = {"text": TEXT, "model_id": "eleven_multilingual_v2", "language_code": "es", "seed": 1234,
            "voice_settings": {"stability": 0.5, "similarity_boost": 0.8, "style": 0.25, "use_speaker_boost": True, "speed": SPEED}}
    req = urllib.request.Request(f"https://api.elevenlabs.io/v1/text-to-speech/{VOICE}/with-timestamps?output_format=mp3_44100_128",
                                 data=json.dumps(body).encode(), headers={"Content-Type": "application/json", **({"xi-api-key": os.environ["ELEVENLABS_API_KEY"]} if os.environ.get("ELEVENLABS_API_KEY") else {})})
    try: r = json.load(urllib.request.urlopen(req, timeout=300))
    except urllib.error.HTTPError as e: sys.exit(f"ElevenLabs respondió {e.code}: {e.read()[:300]!r}")
    json.dump(r, open(js, "w"))
r = json.load(open(js))
mp3 = js.replace(".json", ".mp3"); open(mp3, "wb").write(base64.b64decode(r["audio_base64"]))
raw = subprocess.run(["ffmpeg", "-v", "error", "-i", mp3, "-f", "s16le", "-ac", "1", "-ar", str(SR), "-"], capture_output=True, check=True).stdout
a = np.frombuffer(raw, np.int16).astype(np.float32) / 32768

al = r["alignment"]; words, cur = [], None
for c, s, e in zip(al["characters"], al["character_start_times_seconds"], al["character_end_times_seconds"]):
    if c.isspace():
        if cur: words.append(cur); cur = None
    else: cur = [s, e] if cur is None else [cur[0], e]
if cur: words.append(cur)
assert len(words) == len(TEXT.split()), (len(words), len(TEXT.split()))

timeline = {"shots": [], "sr": SR, "etiqueta": EPI.get("etiqueta", ""), "cuenta": EPI.get("cuenta", "")}; k = 0
for sid, scene, text, pause, sfx in SHOTS:
    tw = text.split(); wt = words[k:k + len(tw)]; k += len(tw)
    st = LEAD + wt[0][0]
    timeline["shots"].append({"id": sid, "scene": scene, "text": text, "start": round(st, 3), "voiceEnd": round(LEAD + wt[-1][1], 3),
        "words": [{"w": w, "s": round(LEAD + s, 3), "e": round(LEAD + e, 3)} for w, (s, e) in zip(tw, wt)],
        "chunks": chunks_for(tw), "sfx": [[n, round(st + o, 3)] for n, o in sfx]})
# el corte de plano cae justo antes de la primera palabra del siguiente (en mitad de la pausa natural)
for i, s in enumerate(timeline["shots"]):
    if i: 
        prev = timeline["shots"][i - 1]
        s["start"] = round(max(prev["voiceEnd"] + 0.05, s["start"] - min(0.25, (s["start"] - prev["voiceEnd"]) / 2)), 3)
    if i == 0: s["start"] = 0.0
for i, s in enumerate(timeline["shots"]):
    s["end"] = timeline["shots"][i + 1]["start"] if i + 1 < len(timeline["shots"]) else None
total = LEAD + len(a) / SR + TAIL
timeline["shots"][-1]["end"] = round(total, 3); timeline["duration"] = round(total, 3)
buf = np.zeros(int(total * SR) + SR); i0 = int(LEAD * SR); buf[i0:i0 + len(a)] = a
with wave.open(os.path.join(OUT, "narration_raw.wav"), "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(buf, -1, 1) * 32767).astype(np.int16).tobytes())
open(os.path.join(OUT, "timeline.js"), "w").write("window.TL=" + json.dumps(timeline, ensure_ascii=False) + ";")
json.dump(timeline, open(os.path.join(OUT, "timeline.json"), "w"), ensure_ascii=False, indent=1)
print("toma única:", round(len(a) / SR, 1), "s de voz; vídeo", round(total, 1), "s")
