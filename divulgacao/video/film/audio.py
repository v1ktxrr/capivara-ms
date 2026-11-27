"""Som do filme feito em código (sem ElevenLabs): efeitos nos eventos da imagem e um colchão de acordes por seção.
Gera audio/mix.wav (48 kHz, estéreo). Os quadros vêm da mesma lógica do index.html (30 fps)."""
import numpy as np, wave, os

SR, FPS, DUR = 48000, 30, 22.0
N = int(SR * DUR)
L = np.zeros(N); R = np.zeros(N)
rng = np.random.default_rng(7)
t_of = lambda f: f / FPS

def place(sig, t, gain=1.0, pan=0.0):
    i = int(t * SR)
    if i >= N: return
    sig = sig[: N - i] * gain
    L[i:i + len(sig)] += sig * (1 - max(pan, 0)); R[i:i + len(sig)] += sig * (1 + min(pan, 0))

def env(n, a=.002, d=.08):
    t = np.arange(n) / SR
    return np.minimum(t / a, 1) * np.exp(-t / d)

def lowpass(x, cut):
    a = np.exp(-2 * np.pi * cut / SR); y = np.zeros_like(x); acc = 0.0
    for k in range(len(x)): acc = (1 - a) * x[k] + a * acc; y[k] = acc
    return y

def tick(freq=3200, dur=.03, d=.006):                 # tecla / catraca: ruído curto filtrado + um corpo
    n = int(dur * SR); t = np.arange(n) / SR
    return (rng.standard_normal(n) * .5 + np.sin(2 * np.pi * freq * t)) * env(n, .0005, d)

def thock():                                           # Enter: corpo grave curto
    n = int(.18 * SR); t = np.arange(n) / SR
    body = np.sin(2 * np.pi * (180 * np.exp(-t * 18) + 70) * t) * env(n, .001, .05)
    return body + lowpass(rng.standard_normal(n), 1800) * env(n, .0005, .012) * .8

def pluck(freqs, d=.35):                               # sininho do 200 OK e do "de volta a hoje"
    n = int(1.2 * SR); t = np.arange(n) / SR
    return sum(np.sin(2 * np.pi * f * t) * env(n, .003, d) for f in freqs) / len(freqs)

def whoosh(dur=.45, up=True):
    n = int(dur * SR); x = rng.standard_normal(n); s = np.linspace(0, 1, n)
    shape = np.sin(np.pi * s) ** 2
    return lowpass(x, 2500) * shape * (s if up else 1 - s + .2)

def hit():                                             # chegada da marca: o único golpe do filme
    n = int(2.2 * SR); t = np.arange(n) / SR
    sub = np.sin(2 * np.pi * (55 + 40 * np.exp(-t * 9)) * t) * env(n, .002, .45)
    body = sum(np.sin(2 * np.pi * f * t) for f in (110, 165, 220)) / 3 * env(n, .004, .7)
    return sub * .9 + body * .35

# ---------- efeitos nos eventos ----------
inc, gap = [2, 1, 3, 2, 1, 2, 3, 1, 2, 2], [1, 1, 2, 1, 1, 1, 3, 1, 1, 2]
n = fr = k = 0
while n < 43:                                          # digitação (mesma cadência do TYPE_EV)
    n = min(43, n + inc[k % 10]); place(tick(2600 + 300 * (k % 3)), t_of(8 + fr), .10, -.1 + .02 * (k % 5)); fr += gap[k % 10]; k += 1
place(thock(), t_of(61), .55)
place(pluck([1046.5, 1568]), t_of(64), .10)
for j in range(9): place(tick(1800, .02, .004), t_of(92 + 2 * j), .05, .2)
place(whoosh(.5), t_of(136), .10)
place(tick(2200, .04, .01), t_of(242), .3)              # clique na data
f = 250
for g in [7, 6, 5, 4, 4, 3, 3, 2, 2, 2, 2, 1, 1, 1, 1, 1, 1, 2, 2, 2, 3, 3, 4, 4, 5, 6, 8]:
    place(tick(2900, .025, .005), t_of(f), .13 if g > 1 else .07, .15); f += g
place(thock(), t_of(f - 8 + 8), .25)                    # para em 31/10
place(tick(2200, .04, .01), t_of(374), .3)              # "Do dia"
for a in range(378, 404): place(tick(3100, .02, .004), t_of(a), .06, -.15)
place(pluck([784, 1174.7, 1568]), t_of(404), .12)
place(whoosh(.55), t_of(438), .16)
place(whoosh(.4, up=False), t_of(452), .10)
place(hit(), t_of(535), .7)

# ---------- colchão: acordes por seção, com respiro antes do golpe ----------
def pad(freqs, t0, t1, gain, bright=900):
    n = int((t1 - t0) * SR); t = np.arange(n) / SR
    x = sum(np.sin(2 * np.pi * f * t + i) + .3 * np.sin(2 * np.pi * 2 * f * t) for i, f in enumerate(freqs)) / len(freqs)
    a = np.minimum(t / .25, 1) * np.minimum((t1 - t0 - t) / .25, 1)
    place(lowpass(x, bright) * a, t0, gain)

Am9, Fmaj7, C, G6, Dm9 = [110, 164.8, 261.6, 246.9], [87.3, 130.8, 220, 329.6], [130.8, 196, 261.6, 329.6], [98, 146.8, 246.9, 329.6], [73.4, 110, 174.6, 261.6, 329.6]
pad(Am9, 0, t_of(100), .10, 700)
pad(Fmaj7, t_of(100), t_of(250), .12, 900)
pad(Dm9, t_of(250), t_of(328), .13, 1400)               # scrub: abre o filtro
pad(Dm9, t_of(328), t_of(374), .045, 700)               # respiro na leitura (≈ -9 dB)
pad(G6, t_of(374), t_of(452), .12, 1200)
pad(C, t_of(452), t_of(522), .11, 1500)                 # portal: claro
pad([55, 110, 164.8, 220, 329.6], t_of(535), DUR, .09, 800)   # depois do golpe, o acorde fica

room = lowpass(rng.standard_normal(N), 400) * .012          # ruído de sala: o silêncio antes do golpe é respiro, não buraco
L += room; R += room
mix = np.stack([L, R], 1)
mix /= max(1e-9, np.abs(mix).max()) / .7
os.makedirs('audio', exist_ok=True)
with wave.open('audio/mix-raw.wav', 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype('<i2').tobytes())
print('ok audio/mix-raw.wav', DUR, 's')
