import math
import random
from pathlib import Path

random.seed(11)
W, H = 150, 30
c = W // 2
bw = 73
G = {k: [[' '] * W for _ in range(H)] for k in ('snow', 'rock', 'path', 'edge')}


def hw(r):
    t = r / (H - 1)
    return 0.92 * r + (bw - 0.92 * (H - 1)) * (t ** 2.3)


def snowline(x):
    f = (x - c) / bw
    return (
        11.5
        + 1.8 * math.sin(x * 0.55)
        + 5.5 * max(0, math.sin(x * 0.83 + 0.4)) ** 3
        + 3 * max(0, math.sin(x * 0.31 + 2)) ** 6
        - abs(f) * 2.5
    )


gullies = [-0.78, -0.6, -0.42, -0.27, -0.12, 0.05, 0.2, 0.36, 0.52, 0.7]
edgesL, edgesR = [], []
for r in range(H):
    w = hw(r)
    L, R = int(round(c - w)), int(round(c + w))
    edgesL.append(L)
    edgesR.append(R)
    for x in range(L, R + 1):
        s = r < snowline(x)
        lay = G['snow' if s else 'rock']
        if r == 0:
            continue
        if x == L:
            G['edge'][r][x] = '/'
            continue
        if x == R:
            G['edge'][r][x] = '\\'
            continue
        f = (x - c) / max(w, 1)
        gully = any(abs(f - g) * w < 0.55 for g in gullies) and r > 4
        if s:
            if gully and r > 9 and abs(f - 0) > 0.15:
                ch = ' '
            elif r <= 6:
                n = random.random()
                ch = '%' if n < 0.42 else ':' if n < 0.86 else '.'
            else:
                n = random.random()
                ch = ':' if n < 0.46 else '%' if n < 0.70 else '.' if n < 0.92 else ' '
                if snowline(x) - r < 1.3:
                    ch = "'" if n < 0.5 else '.'
        else:
            n = random.random()
            if gully and random.random() < 0.8:
                ch = '/' if f < 0 else '\\' if f > 0 else '|'
            elif n < 0.07 + 0.05 * (r / H):
                ch = '.'
            else:
                ch = ' '
        lay[r][x] = ch

# shoulders: underscores when edge jumps
for r in range(1, H):
    for x in range(edgesL[r] + 1, edgesL[r - 1]):
        for k in G:
            G[k][r - 1][x] = ' '
        G['edge'][r - 1][x] = '_'
    for x in range(edgesR[r - 1] + 1, edgesR[r]):
        for k in G:
            G[k][r - 1][x] = ' '
        G['edge'][r - 1][x] = '_'

# switchback trail
r, x, d = H - 1, c - int(hw(H - 1) * 0.55), 1
while r > 1:
    lim = hw(r) * 0.55
    for k in ('snow', 'rock', 'edge'):
        G[k][r][x] = ' '
    G['path'][r][x] = '.'
    nx = x + d * 2
    if abs(nx - c) > lim:
        d *= -1
        r -= 1
    else:
        x = nx
        if random.random() < 0.5:
            r -= 1

G['path'][0][c] = '*'
for k in ('snow', 'rock', 'edge'):
    G[k][0][c] = ' '
ground = ''.join(random.choice('_ _  .  __ -  ') for _ in range(W))


def out(g):
    return '\n'.join(''.join(row).rstrip() for row in g)


out_dir = Path(__file__).resolve().parent.parent / 'src' / 'assets' / 'ascii'
out_dir.mkdir(parents=True, exist_ok=True)
(out_dir / 'snow.txt').write_text(out(G['snow']), encoding='utf-8')
(out_dir / 'rock.txt').write_text(out(G['rock']) + '\n' + ground, encoding='utf-8')
(out_dir / 'path.txt').write_text(out(G['path']), encoding='utf-8')
(out_dir / 'edge.txt').write_text(out(G['edge']), encoding='utf-8')

for r in range(H):
    print(
        ''.join(
            next((G[k][r][x] for k in ('path', 'edge', 'snow', 'rock') if G[k][r][x] != ' '), ' ')
            for x in range(W)
        ).rstrip()
    )
print(ground)
