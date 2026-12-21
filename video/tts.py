"""Genera la locución plano a plano con piper y calcula tiempos por palabra.
Salida: build/narration_raw.wav y build/timeline.js (window.TL = {...})."""
import json, re, wave, sys, os
import numpy as np
from piper_tts import PiperVoice, SynthesisConfig
sys.path.insert(0, os.path.dirname(__file__))
from shots import SHOTS

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "build"); os.makedirs(OUT, exist_ok=True)
voice = PiperVoice.load(os.path.join(HERE, "tts", "es_ES-davefx-medium.onnx"))
cfg = SynthesisConfig(length_scale=1.12, noise_scale=0.6, noise_w_scale=0.7)
SR = voice.config.sample_rate
LEAD = 0.6  # silencio inicial

def tts_text(t):
    return t.replace("«", "").replace("»", "").replace("…", "...")

def synth(text):
    chunks = list(voice.synthesize(tts_text(text), syn_config=cfg))
    a = np.concatenate([c.audio_float_array for c in chunks])
    ph = []
    for c in chunks:
        ph.append("".join(c.phonemes))
    return a, " ".join(ph)

def voiced_segments(a, thr=0.012, min_gap=0.11):
    win = int(SR * 0.01)
    n = len(a) // win
    env = np.sqrt((a[:n * win].reshape(n, win) ** 2).mean(1))
    on = env > thr
    segs = []; start = None; gap = 0
    for i, v in enumerate(on):
        if v:
            if start is None: start = i
            gap = 0; last = i
        elif start is not None:
            gap += 1
            if gap * 0.01 >= min_gap:
                segs.append((start * 0.01, (last + 1) * 0.01)); start = None
    if start is not None: segs.append((start * 0.01, (last + 1) * 0.01))
    return segs

def word_weights(words):
    w = []
    for x in words:
        core = re.sub(r"[^\wáéíóúñü]", "", x.lower())
        w.append(max(1.5, len(core) * 1.0))
    return w

def phrases(words):
    """Agrupa índices de palabras en frases separadas por puntuación de pausa."""
    out, cur = [], []
    for i, x in enumerate(words):
        cur.append(i)
        if re.search(r"[,.:;…?!»]$", x.replace("»", "") if x.endswith("»") and len(x) > 1 else x) or re.search(r"[,.:;…?!]»?$", x):
            out.append(cur); cur = []
    if cur: out.append(cur)
    return out

WEAK = {"de","en","un","una","la","el","los","las","y","a","que","con","del","para","al","se","le","no","tu","es","o","si","ese","hay"}

def chunks_for(words):
    """Bloques de subtítulo: frases cortadas en trozos equilibrados de <=4 palabras,
    sin terminar un bloque en palabra débil (de, la, en...)."""
    groups, cur = [], []
    for i, x in enumerate(words):
        cur.append(i)
        if re.search(r"[,.:;…?!]»?$", x): groups.append(cur); cur = []
    if cur: groups.append(cur)
    # une frases muy cortas a la siguiente (p. ej. «La A:»)
    merged = []
    for g in groups:
        if merged and len(merged[-1]) + len(g) <= 4 and len(merged[-1]) <= 2: merged[-1] = merged[-1] + g
        else: merged.append(g)
    out = []
    for g in merged:
        n = len(g); k = -(-n // 4)
        if k == 1: out.append(g); continue
        size = -(-n // k); parts = [g[j:j + size] for j in range(0, n, size)]
        for j in range(len(parts) - 1):
            while len(parts[j]) > 1 and words[parts[j][-1]].lower().strip("«¿") in WEAK:
                parts[j + 1] = [parts[j].pop()] + parts[j + 1]
        parts = [p for p in parts if p]
        j = 0
        while j < len(parts) - 1:
            if len(parts[j]) == 1 and len(words[parts[j][0]]) <= 5:
                parts[j + 1] = parts[j] + parts[j + 1]; parts.pop(j)
            else: j += 1
        out += parts
    return out

timeline = {"shots": [], "sr": SR}
pieces = []
t = LEAD
for sid, scene, text, pause, sfx in SHOTS:
    a, ph = synth(text)
    segs = voiced_segments(a)
    s0, s1 = segs[0][0], segs[-1][1]
    a = a[int(max(0, s0 - 0.03) * SR): int(min(len(a) / SR, s1 + 0.08) * SR)]
    segs = [(x - s0 + 0.03, y - s0 + 0.03) for x, y in segs]
    dur = len(a) / SR
    words = text.split()
    ww = word_weights(words)
    ph_groups = phrases(words)
    times = [None] * len(words)
    if len(segs) == len(ph_groups):
        groups = list(zip(ph_groups, segs))
    else:
        groups = [(list(range(len(words))), (segs[0][0], segs[-1][1]))]
    for idxs, (g0, g1) in groups:
        tot = sum(ww[i] for i in idxs); acc = g0
        for i in idxs:
            d = (g1 - g0) * ww[i] / tot
            times[i] = (round(t + acc, 3), round(t + acc + d, 3)); acc += d
    pieces.append((t, a))
    timeline["shots"].append({
        "id": sid, "scene": scene, "text": text, "start": round(t, 3),
        "voiceEnd": round(t + dur, 3),
        "words": [{"w": w, "s": s, "e": e} for w, (s, e) in zip(words, times)],
        "chunks": chunks_for(words),
        "sfx": [[n, round(t + o, 3)] for n, o in sfx],
        "segsMatched": len(segs) == len(ph_groups),
    })
    t += dur + pause
total = t + 0.4
for i, s in enumerate(timeline["shots"]):
    s["end"] = timeline["shots"][i + 1]["start"] if i + 1 < len(timeline["shots"]) else round(total, 3)
timeline["duration"] = round(total, 3)

buf = np.zeros(int(total * SR) + SR)
for st, a in pieces:
    i = int(st * SR); buf[i:i + len(a)] += a
buf = np.clip(buf, -1, 1)
with wave.open(os.path.join(OUT, "narration_raw.wav"), "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((buf * 32767).astype(np.int16).tobytes())
with open(os.path.join(OUT, "timeline.js"), "w") as f:
    f.write("window.TL=" + json.dumps(timeline, ensure_ascii=False) + ";")
with open(os.path.join(OUT, "timeline.json"), "w") as f:
    json.dump(timeline, f, ensure_ascii=False, indent=1)
print("duración total", round(total, 2), "s;", sum(not s["segsMatched"] for s in timeline["shots"]), "planos con reparto aproximado")
