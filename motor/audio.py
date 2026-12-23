"""Mezcla: voz procesada + música ambiente oscura + efectos sintetizados en sus marcas de tiempo."""
import json, subprocess, wave, os
import numpy as np
import sys
B = os.path.join(os.path.abspath(sys.argv[1]), "build")  # uso: python3 motor/audio.py episodios/<carpeta>
SR = 44100
tl = json.load(open(os.path.join(B, "timeline.json")))
DUR = tl["duration"] + 0.3
N = int(DUR * SR)
rng = np.random.default_rng(7)

# --- voz: un poco más grave, compresión y algo de sala ---
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", os.path.join(B, "narration_raw.wav"), "-af",
    ("asetrate=22050*0.94,aresample=44100,atempo=1/0.94," if os.environ.get("VOZ") == "piper" else "aresample=44100,") +
    "highpass=f=70,equalizer=f=160:t=q:w=1:g=2,"
    "acompressor=threshold=-20dB:ratio=3:attack=5:release=120,"
    "aecho=0.8:0.5:45|95:0.12|0.06,loudnorm=I=-16:TP=-1.5",
    "-ar", str(SR), "-ac", "1", os.path.join(B, "voice.wav")], check=True)
def read(p):
    with wave.open(p) as w:
        a = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
    return a
voice = np.zeros(N); v = read(os.path.join(B, "voice.wav"))[:N]; voice[:len(v)] = v

T = lambda d: np.arange(int(d * SR)) / SR
def env(n, a=0.005, r=0.3):
    t = np.arange(n) / SR; e = np.minimum(1, t / max(a, 1e-4)); return e * np.exp(-t / r)
def lp(x, k):  # paso bajo sencillo (media móvil exponencial)
    y = np.empty_like(x); acc = 0.0; a = k
    for i in range(len(x)): acc += a * (x[i] - acc); y[i] = acc
    return y
def lp_fast(x, cutoff):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); X *= 1 / (1 + (f / cutoff) ** 4); return np.fft.irfft(X, len(x))
def bp(x, lo, hi):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); X *= ((f > lo) & (f < hi)); return np.fft.irfft(X, len(x))
noise = lambda d: rng.standard_normal(int(d * SR))

def bell(f0=1850, d=2.5, amp=0.6):
    t = T(d); s = 0
    for ratio, a, dec in [(1, 1, 1.2), (2.76, .5, .6), (5.40, .25, .3), (8.93, .12, .15)]:
        s = s + a * np.sin(2 * np.pi * f0 * ratio * t) * np.exp(-t / dec)
    s[: int(.003 * SR)] *= np.linspace(0, 1, int(.003 * SR))
    return amp * s / 1.8
def hit(d=3.0):
    t = T(d); f = 55 * np.exp(-t * 1.5) + 30
    s = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 1.0) * .9
    s += lp_fast(noise(d), 300) * np.exp(-t / .15) * .6
    s += bp(noise(d), 2000, 9000) * np.exp(-t / .9) * .08  # cola metálica
    return s * .8
def wind(d=4.5):
    t = T(d); s = bp(noise(d), 200, 1400) * (0.5 + 0.5 * np.sin(2 * np.pi * .35 * t + 1)) * np.minimum(1, t / 1) * np.minimum(1, (d - t) / 1.2)
    return s * .35
def keys():
    out = np.zeros(int(.9 * SR))
    for k in range(7):
        st = int(rng.uniform(0, .5) * SR); f = rng.uniform(3000, 6500); t = T(.25)
        out[st:st + len(t)] += np.sin(2 * np.pi * f * t) * np.exp(-t / .05) * .12
    return out
def paper(): d = .7; t = T(d); return bp(noise(d), 1500, 7000) * (np.abs(np.sin(2 * np.pi * 6 * t)) ** 2) * np.exp(-t / .4) * .25
def click(): d = .12; t = T(d); return (bp(noise(d), 1000, 6000) * np.exp(-t / .01) + np.sin(2 * np.pi * 180 * t) * np.exp(-t / .02)) * .6
def tick():
    out = np.zeros(int(4 * SR))
    for k in range(4):
        d = .06; t = T(d); s = bp(noise(d), 2500, 8000) * np.exp(-t / .006) * .5; i = int(k * SR); out[i:i + len(s)] += s
    return out
def elevator(d=3.0):
    t = T(d); s = (np.sin(2 * np.pi * 58 * t) + .5 * np.sin(2 * np.pi * 116 * t + .3)) * .25 + lp_fast(noise(d), 400) * .3
    return s * np.minimum(1, t / .6) * np.minimum(1, (d - t) / .6) * .6
def chime():
    a = bell(880, 1.5, .4); b = bell(660, 2.0, .4); out = np.zeros(len(b) + int(.35 * SR)); out[:len(a)] += a; out[int(.35 * SR):] += b; return out * .7
def doors(d=1.6):
    t = T(d); return bp(noise(d), 120, 900) * np.sin(np.pi * t / d) * .35 + np.sin(2 * np.pi * 70 * t) * np.sin(np.pi * t / d) * .12
def steps():
    out = np.zeros(int(4 * SR))
    for k in range(6):
        d = .25; t = T(d); s = (lp_fast(noise(d), 250) * 1.5 + np.sin(2 * np.pi * 70 * t)) * np.exp(-t / .045) * (.35 + .1 * k)
        i = int(k * .55 * SR); out[i:i + len(s)] += s
    return out
def ding(): return bell(1850, 3.0, .7)
def drawer(d=.9): t = T(d); return bp(noise(d), 150, 1800) * np.sin(np.pi * t / d) * .35
def ring():
    d = 2.6; t = T(d); gate = ((t % 0.05) < .025).astype(float) * ((t < 1.0) | ((t > 1.4) & (t < 2.4)))
    s = (bell(1300, d, .5) * 0 + np.sin(2 * np.pi * 1300 * t) * .5 + np.sin(2 * np.pi * 1630 * t) * .35) * gate
    return lp_fast(s, 3500) * .35
def breath():
    d = 4.0; t = T(d); e = np.maximum(0, np.sin(2 * np.pi * t / 2.0)) ** 2
    return bp(noise(d), 400, 3000) * e * .22
def whoosh(): d = 1.0; t = T(d); return bp(noise(d), 200, 3000) * np.sin(np.pi * t / d) ** 2 * .3

SFX = dict(wind=wind, keys=keys, hit=hit, paper=paper, click=click, tick=tick, elevator=elevator, chime=chime, doors=doors,
           steps=steps, ding=ding, drawer=drawer, ring=ring, breath=breath, whoosh=whoosh)
fx = np.zeros(N)
for s in tl["shots"]:
    for name, at in s["sfx"]:
        a = SFX[name](); i = int(at * SR); a = a[: max(0, N - i)]; fx[i:i + len(a)] += a

# --- música: drone grave en re menor con capa aguda inquietante ---
t = np.arange(N) / SR
def saw(f): return 2 * ((t * f) % 1) - 1
drone = sum(saw(f * (1 + d)) for f in (73.42, 110.0) for d in (-.003, .003)) * .18
drone = lp_fast(drone, 380) * (0.75 + 0.25 * np.sin(2 * np.pi * t / 9))
high = np.sin(2 * np.pi * 1174.7 * t + 3 * np.sin(2 * np.pi * .2 * t)) * .02 * (0.5 + 0.5 * np.sin(2 * np.pi * t / 13))
pulse = np.zeros(N)  # latido sordo en la parte final (tensión)
_sh = tl["shots"]; _ic = next((i for i, s in enumerate(_sh) if s["scene"].startswith("choice")), len(_sh) - 1)
for k, st in enumerate(np.arange(_sh[max(0, _ic - 3)]["start"], _sh[_ic]["start"], 0.9)):  # tensión antes de la elección
    d = .3; tt = T(d); s = np.sin(2 * np.pi * 52 * tt) * np.exp(-tt / .08) * .5; i = int(st * SR); pulse[i:i + len(s)] += s
music = drone + high + pulse
music *= np.minimum(1, t / 2.5) * np.minimum(1, (DUR - t) / 2.5)
# ducking suave de la música cuando habla la voz
venv = np.convolve(np.abs(voice), np.ones(2205) / 2205, mode="same")
music *= 1 - 0.45 * np.clip(venv / (venv.max() * .3), 0, 1)

mix = voice * 1.0 + music * 0.55 + fx * 0.8
mix = np.tanh(mix * 1.1) / 1.1
mix /= max(1e-6, np.abs(mix).max()) / 0.95
st = np.stack([mix, mix], 1)
with wave.open(os.path.join(B, "mix.wav"), "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st * 32767).astype(np.int16).tobytes())
print("mezcla lista", round(DUR, 2), "s")
