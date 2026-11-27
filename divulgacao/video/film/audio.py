"""Som do filme: a trilha "Flying" (Karmanjakah) e a catraca da rolagem de datas, o único efeito.
A volta forte da música (225,25 s) cai na transformação do JSON em placa (quadro 140).
Gera audio/mix.wav e data/eq.js (3 faixas de energia por quadro, para as barras do card da música)."""
import numpy as np, subprocess, wave, os, sys

SR, FPS, DUR = 48000, 30, 19.5
N = int(SR * DUR)
SRC = sys.argv[1] if len(sys.argv) > 1 else os.path.expanduser('~/Downloads/Karmanjakah - Flying.mp3')
START = 225.25 - 140 / FPS                               # 220,58 s: abre na parte calma
t_of = lambda f: f / FPS

pcm = subprocess.run(['ffmpeg', '-v', 'error', '-ss', f'{START:.3f}', '-t', f'{DUR}', '-i', SRC, '-ac', '2', '-ar', str(SR), '-f', 's16le', '-'],
                     capture_output=True, check=True).stdout
mus = np.frombuffer(pcm, '<i2').astype(float).reshape(-1, 2) / 32768
mus = np.pad(mus, ((0, max(0, N - len(mus))), (0, 0)))[:N]
t = np.arange(N) / SR
mus *= (np.minimum(t / .6, 1) * np.minimum((DUR - t) / 1.2, 1))[:, None]   # entra em 0,6 s, sai no último 1,2 s

# barras do card: energia por quadro em três faixas (grave, médio, agudo), normalizada
mono = mus.mean(1); spf = SR // FPS; eq = []
for fr in range(int(DUR * FPS)):
    seg = mono[fr * spf:(fr + 1) * spf]
    if len(seg) < 64: eq.append([0, 0, 0]); continue
    sp = np.abs(np.fft.rfft(seg * np.hanning(len(seg)))); fq = np.fft.rfftfreq(len(seg), 1 / SR)
    eq.append([np.sqrt(sp[(fq >= a) & (fq < b)].mean()) for a, b in ((30, 200), (200, 2000), (2000, 9000))])
eq = np.array(eq); eq = np.clip(eq / np.percentile(eq, 95, axis=0), 0, 1)
os.makedirs('data', exist_ok=True)
open('data/eq.js', 'w').write('window.EQ = ' + str([[round(float(v), 2) for v in r] for r in eq]) + ';\n')

# catraca da rolagem (a mesma do corte anterior, que o Victor aprovou)
rng = np.random.default_rng(7)
sfx = np.zeros((N, 2))
def tick(freq=2900, dur=.025, d=.005):
    n = int(dur * SR); tt = np.arange(n) / SR
    return (rng.standard_normal(n) * .5 + np.sin(2 * np.pi * freq * tt)) * np.minimum(tt / .0005, 1) * np.exp(-tt / d)
def place(sig, tsec, gain, pan):
    i = int(tsec * SR); sig = sig[: N - i] * gain
    sfx[i:i + len(sig), 0] += sig * (1 - max(pan, 0)); sfx[i:i + len(sig), 1] += sig * (1 + min(pan, 0))
f = 250
for g in [7, 6, 5, 4, 4, 3, 3, 2, 2, 2, 2, 1, 1, 1, 1, 1, 1, 2, 2, 2, 3, 3, 4, 4, 5, 6, 8]:
    place(tick(), t_of(f), .13 if g > 1 else .07, .15); f += g
for a in range(378, 404): place(tick(3100, .02, .004), t_of(a), .06, -.15)

mix = mus * .5 + sfx * 1.6
mix /= np.abs(mix).max() / .8
os.makedirs('audio', exist_ok=True)
with wave.open('audio/mix-raw.wav', 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype('<i2').tobytes())
print('ok', DUR, 's, trilha a partir de', round(START, 2), 's')
