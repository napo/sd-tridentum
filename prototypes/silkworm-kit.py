# The pictures of MAIA's game (js/bugs.js): things, monitors and the two kitchens from the kit of the author; the worm is drawn here, pixel by pixel.
# Usage: silkworm-kit.py <folder with 02-THINGS.png, 03-MONITOR-WIDE.png, 04-MONITOR-TALL.png, 05-GOOD-SEASON.png, 06-SEASON-OVER.png>
import sys, json
import numpy as np
from PIL import Image
from scipy import ndimage as N
D = sys.argv[1] + '/'; S = 'docs/assets/sprites/chapter-1/'
def key(im, green=False):
    a = np.array(im.convert('RGB')).astype(int); r, g, b = a[..., 0], a[..., 1], a[..., 2]; out = (r > 170) & (b > 170) & (g < 120); hole = (g > 170) & (r < 110) & (b < 110) if green else np.zeros(r.shape, bool)
    gone = out | hole; near = N.binary_dilation(gone, iterations=3) & ~gone; m = np.minimum(r, b) - g; leak = (m > 14) & (near | (m > 60)) if not green else near & (m > 14)
    a[..., 0][leak] = np.minimum(255, g[leak] + (38 if not green else 10)); a[..., 2][leak] = np.maximum(0, g[leak] - (6 if not green else 0))
    if green: leak = N.binary_dilation(hole, iterations=9) & ~gone & (g - np.maximum(r, b) > 5); a[..., 1][leak] = np.maximum(r, b)[leak]
    return Image.fromarray(np.dstack([a, ~gone * 255]).clip(0, 255).astype('uint8'), 'RGBA'), hole
i, _ = key(Image.open(D + '02-THINGS.png')); i.resize((640, 480), Image.LANCZOS).save(S + 'baco-things.webp', quality=92, alpha_quality=100)
out = {}
for f, n, w in (('03-MONITOR-WIDE', 'wide', 1100), ('04-MONITOR-TALL', 'tall', 760)):
    i, hole = key(Image.open(D + f + '.png'), True); lab, k = N.label(hole); big = lab == 1 + int(np.argmax(N.sum(hole, lab, range(1, k + 1)))); i = np.array(i); i[..., 3][hole & ~big] = 255; i = Image.fromarray(i); b = i.getbbox(); ys, xs = np.where(big); q = w / (b[2] - b[0])
    out[n] = [round(v * q) for v in (b[2] - b[0], b[3] - b[1], xs.min() - b[0], ys.min() - b[1], xs.max() - xs.min(), ys.max() - ys.min())]; i.crop(b).resize(out[n][:2], Image.LANCZOS).save(S + 'baco-monitor-' + n + '.webp', quality=88, alpha_quality=100)
for f, n in (('05-GOOD-SEASON', 'good'), ('06-SEASON-OVER', 'over')): Image.open(D + f + '.png').convert('RGB').resize((960, 600), Image.LANCZOS).save(S + 'baco-' + n + '.webp', quality=82)
print(json.dumps(out))
# the worm, seen from above, looking to the right: five ages x (head, eating, asleep, ring, ring with the marks, tail), cells of 30 x 30 big pixels
C = lambda h: tuple(int(h[j:j + 2], 16) for j in (1, 3, 5)) + (255,); Z = 30; LINE = C('#0d3a20')
AGE = [('#38a863', '#6dff9d', '#1f8a48', 9), ('#52cf80', '#a4ffc4', '#2a9a55', 10), ('#6dff9d', '#b4ffce', '#3cc56c', 11), ('#c4f7d2', '#f2fff5', '#86d8a0', 12), ('#fff6d8', '#ffffff', '#e0cd98', 13)]
O = np.zeros((Z * 5, Z * 6, 4), 'uint8'); Y, X = np.mgrid[:Z, :Z] + .5
def blob(cell, cx, cy, rx, ry, base, light, dark):
    e = ((X - cx) / rx) ** 2 + ((Y - cy) / ry) ** 2 <= 1; line = N.binary_dilation(e) & ~e; cell[line] = LINE; cell[e] = C(base); cell[e & (((X - cx) / rx) ** 2 + ((Y - cy + ry * .28) / (ry * .8)) ** 2 > 1) & (Y > cy)] = C(dark); cell[(((X - cx + rx * .15) / (rx * .55)) ** 2 + ((Y - cy + ry * .52) / (ry * .22)) ** 2 <= 1)] = C(light)
for r, (base, light, dark, R) in enumerate(AGE):
    m = Z / 2
    for c in range(6):
        cell = np.zeros((Z, Z, 4), 'uint8')
        if c < 3:
            blob(cell, m, m, R * .98, R * .94, base, light, dark); eye = max(2, round(R * .3)); ex = int(m + R * .34)
            for s in (-1, 1):
                ey = int(round(m + s * R * .46 - eye / 2)) 
                if c == 2: cell[ey + eye // 2, ex - 1:ex + eye] = LINE; cell[ey + eye // 2 + (1 if s < 0 else -1), [ex - 1, ex + eye - 1]] = LINE
                else: cell[ey - 1:ey + eye + 1, ex - 1:ex + eye + 1] = C('#ffffff'); cell[ey:ey + eye, ex:ex + eye] = C('#04140c'); cell[ey, ex] = C('#ffffff')
            tip = int(m + R * .98)
            if c == 1: cell[int(m) - 2:int(m) + 2, tip - 3:tip + 1] = LINE; cell[int(m) - 4:int(m) - 2, tip - 1:tip + 2] = C(dark); cell[int(m) + 2:int(m) + 4, tip - 1:tip + 2] = C(dark)
            else: cell[int(m) - 1:int(m) + 1, tip - 1:tip] = C(dark)
        elif c < 5:
            blob(cell, m, m, max(10.2, R * .8), R, base, light, dark)
            for s in (-1, 1): cell[int(m + s * R * .82) - (s > 0), int(m) - 1:int(m) + 1] = LINE  # a breathing hole
            if c == 4:
                for s in (-1, 1):
                    q = ((X - m) / (R * .3)) ** 2 + ((Y - m - s * R * .4) / (R * .26)) ** 2; cell[(q <= 1) & (q > .3) & (X < m + R * .08)] = C(dark)
        else:
            blob(cell, m + R * .1, m, R * .85, R * .72, base, light, dark); x0 = int(m - R * .72); cell[int(m) - 2:int(m) + 2, x0 - 2:x0 + 1] = LINE; cell[int(m) - 1:int(m) + 1, x0 - 4:x0 + 1] = LINE; cell[int(m) - 1:int(m) + 1, x0 - 2:x0 + 2] = C(dark)
        O[r * Z:r * Z + Z, c * Z:c * Z + Z] = cell
Image.fromarray(O, 'RGBA').resize((Z * 6 * 3, Z * 5 * 3), 0).save(S + 'baco-worm.webp', lossless=True)
