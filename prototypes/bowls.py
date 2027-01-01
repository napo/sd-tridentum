"""The three bowls, what they rest on, Jamie's hands and Jamie carrying the bowl, from the author's sheets of 1 January 2027 on magenta.
Usage: python3 prototypes/bowls.py FOLDER"""
import sys, numpy as np
from PIL import Image
from scipy import ndimage as N
src = sys.argv[1]; S = 'docs/assets/sprites/'; OUT = S + 'bowls/'
import os; os.makedirs(OUT, exist_ok=True)
def cut(f):
    a = np.array(Image.open(f'{src}/{f}.png').convert('RGB')).astype(float); r, g, b = a[..., 0], a[..., 1], a[..., 2]; back = (np.minimum(r, b) - g > 90) & (np.abs(r - b) < 90); lab, _ = N.label(back); size = np.bincount(lab.ravel()); holes = back & (size[lab] < 3000); back &= ~holes
    if holes.any(): near = N.distance_transform_edt(back | N.binary_dilation(holes, iterations=2), return_indices=True)[1]; a[holes] = a[near[0], near[1]][holes]   # magenta specks inside the stones
    edge = ~back & N.binary_dilation(back, iterations=4); sp = np.where(edge, np.clip(np.minimum(r, b) - g - 4, 0, None), 0); a[..., 0] -= sp; a[..., 2] -= sp; lab, _ = N.label(~back); size = np.bincount(lab.ravel()); return np.dstack([a, (~back & (size[lab] > 60)) * 255.])
def small(p, size):
    p = p.copy(); p[..., :3] *= p[..., 3:] / 255; c = [np.asarray(Image.fromarray(p[..., i].astype('float32')).resize(size, Image.BOX)) for i in range(4)]; al = c[3]
    return Image.fromarray(np.clip(np.dstack([*[np.where(al > 8, v * 255 / np.maximum(al, 1), 0) for v in c[:3]], np.where(al > 120, 255, 0)]), 0, 255).astype('uint8'), 'RGBA')
def sheet(name, cells, w, h, k=.5):  # cells: [picture, x, y of the corner in it]; a sheet of one row
    W = Image.new('RGBA', (round(w * k) * len(cells), round(h * k)))
    for n, (a, x, y) in enumerate(cells): p = np.pad(a, ((300, 300), (300, 300), (0, 0))); W.paste(small(p[y + 300:y + 300 + h, x + 300:x + 300 + w], (round(w * k), round(h * k))), (n * round(w * k), 0))
    W.save(OUT + name + '.webp', quality=93, method=6); print(name, W.size)
def grid(a, c, r): h, w = a.shape[0] // r, a.shape[1] // c; return [a[j * h:j * h + h, i * w:i * w + w].copy() for j in range(r) for i in range(c)]
# Orsola's bowl from the side: empty, a third, two thirds, full, ripples, light
side = grid(cut('01-ORSOLA-SIDE'), 3, 2); sheet('orsola', [(q, 52, 10 if n < 3 else 20) for n, q in enumerate(side)], 700, 500)
# from above: empty, calm, ripples, to the left, to the right, mirror. The wood takes the brown of the side view.
top = grid(cut('02-ORSOLA-TOP'), 3, 2); wood = lambda q: (q[..., 3] > 0) & (q[..., 0] > q[..., 2] * 1.35); target = np.mean(side[3][wood(side[3])][:, :3], 0); have = np.mean(top[1][wood(top[1])][:, :3], 0); print(target, have); gain = (target / have) ** .8
for q in top: m = wood(q); q[..., :3] = np.where(m[..., None], q[..., :3] * gain, q[..., :3])
sheet('orsola-top', [(q, 50, 43 if n < 3 else 57) for n, q in enumerate(top)], 700, 700, 440 / 700)
# The milk: full, two thirds, one third, a drop, licked clean, full with the bread. In the sheet the low milk showed through the clay: it is drawn again inside the mouth of the bowl.
M = grid(cut('03-MILK-BOWL'), 3, 2); q = M[0]; Y, X = np.mgrid[0:600, 0:800]; m = (q[..., :3].min(-1) > 205) & (Y < 260) & (Y > 100); lab, _ = N.label(m); z = np.bincount(lab.ravel()); z[0] = 0; m = N.binary_fill_holes(lab == z.argmax()); ys, xs = m.nonzero(); cy, cx, ry, rx = (ys.min() + ys.max()) / 2, (xs.min() + xs.max()) / 2, np.ptp(ys) / 2, np.ptp(xs) / 2; print('mouth', cx, cy, rx, ry); empty = M[4]; off = 8   # the second row stands 8 higher
def milk(k, down):
    o = np.roll(empty, off, 0); in_ = ((X - cx) / (rx * k)) ** 2 + ((Y - cy - down) / (ry * k)) ** 2; s = m & (in_ < 1); o[s, :3] = np.where((in_ > .86)[s][:, None], [226, 205, 178], [255, 251, 240]); return o
sheet('milk', [(M[0], 50, 42), (milk(.86, ry * .3), 50, 42), (milk(.62, ry * .58), 50, 42), (milk(.3, ry * .72), 50, 42), (empty, 50, 34), (M[5], 50, 34)], 700, 500)
F = grid(cut('04-FLOWER-BOWL'), 2, 1); sheet('flower', [(F[0], 58, 124), (F[1], 43, 124)], 700, 740)
R = grid(cut('05-RESTS'), 3, 2); cells = []
for q in R: ys, xs = (q[..., 3] > 0).nonzero(); cells.append((q, round((xs.min() + xs.max()) / 2) - 350, ys.max() + 11 - 560))
sheet('rests', cells, 700, 560)
H = grid(cut('06-JAMIE-HANDS'), 2, 1)[0]; ys, xs = (H[..., 3] > 0).nonzero(); small(H[ys.min():ys.max() + 1, xs.min():xs.max() + 1], (436, 344)).save(OUT + 'hands.webp', quality=93, method=6)
W = Image.new('RGBA', (384, 800))
for n, q in enumerate(grid(cut('07-JAMIE-BOWL-WALK'), 3, 4)):
    ys, xs = (q[..., 3] > 0).nonzero(); c = q[ys.min():ys.max() + 1, xs.min():xs.max() + 1]; h = round(c.shape[0] * 196 / 570); w = round(c.shape[1] * h / c.shape[0]); head = (c[:120, :, 3] > 0).any(0).nonzero()[0]; mid = (head[0] + head[-1]) / 2 / c.shape[1] * w; x = min(max(0, round(64 - mid)), 128 - w); W.alpha_composite(small(c, (w, h)), (n % 3 * 128 + x, n // 3 * 200 + 199 - h)); print(n, w, h, x)
W.save(S + 'people/jamie-bowl.webp', lossless=True)
