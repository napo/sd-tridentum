# Cuts the pictures of the bookshop kit: the poses of the bookseller at work, the shelf, the spines, the covers, the open book. Usage: bookshop-kit.py <folder>
import sys, json
import numpy as np
from PIL import Image
from scipy import ndimage as N
D = sys.argv[1] + '/'; P = 'docs/assets/plates/'; S = 'docs/assets/sprites/chapter-1/'
def key(im):
    a = np.array(im.convert('RGB')).astype(int); r, g, b = a[..., 0], a[..., 1], a[..., 2]; m = np.minimum(r, b); near = (255 - r) + g + (255 - b) < 200; lab, n = N.label(near); e = set(lab[0]) | set(lab[-1]) | set(lab[:, 0]) | set(lab[:, -1]); e.discard(0)
    big = [k + 1 for k, s in enumerate(N.sum(near, lab, range(1, n + 1))) if s > 60]; out = np.isin(lab, list(e | set(big))); sp = (m - g > 40) & N.binary_dilation(out, iterations=3); a[..., 0] = np.where(sp, g + 8, r); a[..., 2] = np.where(sp, g + 12, b); return Image.fromarray(np.dstack([a, ~out * 255]).astype('uint8'), 'RGBA')
def parts(im, small=4000):
    al = np.array(im)[..., 3] > 0; lab, n = N.label(al, np.ones((3, 3))); return [(o[1].start, o[0].start, o[1].stop, o[0].stop) for k, o in enumerate(N.find_objects(lab)) if (lab[o] == k + 1).sum() > small]
def rows(b, n):  # sort into rows from the top, then from the left
    b = sorted(b, key=lambda q: q[3]); k = len(b) // n; return [q for i in range(n) for q in sorted(b[i * k:i * k + k])]
# 12 poses, 6 x 2 cells of 200 x 220, the feet at 100, 219; a standing man is 192 high as in the sheet of the people
i = key(Image.open(D + '01-BOOKSELLER-AT-WORK.png')); b = rows(parts(i), 3); print(len(b), 'poses'); k = 192 / (b[2][3] - b[2][1]); O = Image.new('RGBA', (1200, 440))
for n, q in enumerate(b):
    c = i.crop(q); foot = np.array(c)[-60:, :, 3].any(0).nonzero()[0]; f = (foot[0] + foot[-1]) / 2 if n != 8 else (q[2] - q[0]) * .32; w = c.resize((round(c.width * k), round(c.height * k)), Image.LANCZOS); O.alpha_composite(w, (max(0, round(n % 6 * 200 + 100 - f * k)), n // 6 * 220 + 219 - w.height))
O.save(S + 'libraio-work.webp', quality=92, alpha_quality=100)
# the shelf: the word written in the empty compartment goes
i = Image.open(D + '02-SHELF-WIDE.png').convert('RGB'); a = np.array(i).astype(float); y0, y1, x0, x1 = 410, 520, 640, 960
for y in range(y0, y1): t = (y - y0) / (y1 - y0); a[y, x0:x1] = a[y0 - 1 - (y % 9), x0:x1] * (1 - t) + a[y1 + (y % 9), x0:x1] * t
Image.fromarray(a.astype('uint8')).save(P + 'shelf-wide.webp', quality=88); i = Image.open(D + '03-SHELF-TALL.png').convert('RGB'); i.save(P + 'shelf-tall.webp', quality=84)
i = key(Image.open(D + '04-SPINES.png')); b = rows(parts(i), 1); print(len(b), 'spines'); w = [i.crop(q) for q in b]; w = [c.resize((round(c.width * .6), round(c.height * .6)), Image.LANCZOS) for c in w]; O = Image.new('RGBA', (sum(c.width + 2 for c in w), max(c.height for c in w))); x = 0; T = []
for c in w: O.paste(c, (x, O.height - c.height)); T.append([x, O.height - c.height, c.width, c.height]); x += c.width + 2
O.save(S + 'spines.webp', quality=92, alpha_quality=100); print(json.dumps(T, separators=(',', ':')))
def cover(im, q): return im.convert('RGB').crop((q[0] + 3, q[1] + 3, q[2] - 3, q[3] - 3)).resize((276, 408), Image.LANCZOS)
A = Image.open(D + '05-COVERS-A.png'); a = [cover(A, q) for q in rows(parts(key(A), 50000), 2)]; B = Image.open(D + '06-COVERS-B.png'); b = [cover(B, q) for q in rows(parts(key(B), 50000), 3)]; print(len(a), len(b), 'covers')
p = np.array(a[4]).astype(int); hot = (p[..., 0] > 190) & (p[..., 1] < 90) & (p[..., 2] > 190); p[hot] = [214, 110, 150]; a[4] = Image.fromarray(p.astype('uint8'))  # a hole in the sky
d = Image.open(P + 'piazza-duomo.webp').convert('RGB'); band = next(y for y in range(60, 200) if np.array(a[5])[y].mean() < 215); h = 408 - band; s = h / 640; d = d.crop((330, 40, 330 + round(276 / s), 680)).resize((276, h), Image.LANCZOS); a[5].paste(d, (0, band))  # the real Trento
C = {1: '#5f8f98', 2: '#5d7a35', 4: '#8a5a34', 5: '#5d6480', 6: '#4f6a5c', 7: '#3b3fa0', 8: '#7a3f9c'}
for n, c in C.items():
    p = np.array(b[n]).astype(int); white = (p.min(2) > 236).mean(1) > .9; e = max(y for y in range(200) if white[y]) + 1; p[:e + 1] = [int(c[j:j + 2], 16) for j in (1, 3, 5)]
    if n == 2: q = p[e:e + 110, 70:205]; snow = (q.min(2) > 176) & (q.max(2) - q.min(2) < 34) & (np.arange(110)[:, None] > 14); q[snow] = (q[snow] * .62).astype(int)  # June: no snow
    b[n] = Image.fromarray(p.astype('uint8'))
O = Image.new('RGB', (276 * 6, 408 * 3), '#222'); [O.paste(c, (n % 6 * 276, n // 6 * 408)) for n, c in enumerate(a + b)]; O.save(S + 'covers.webp', quality=86)
i = key(Image.open(D + '07-OPEN-BOOK.png')); i = i.crop(parts(i)[0]); i.resize((1100, round(i.height * 1100 / i.width)), Image.LANCZOS).save(S + 'open-book.webp', quality=88, alpha_quality=100); print(i.size)
