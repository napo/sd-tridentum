# The bookseller, version 4 drawn by the author: twelve poses at work on magenta. From them come the sheet of the bookshop, the walking sheet and the small face,
# so that he is the same man everywhere. Usage: python3 prototypes/bookseller-v4.py 01-BOOKSELLER-AT-WORK-v4.png   (from the root of the repository)
import sys
import numpy as np
from PIL import Image
from scipy import ndimage as nd
S = "docs/assets/sprites/"; a = np.asarray(Image.open(sys.argv[1]).convert("RGB")).astype(float); r, g, b = a[..., 0], a[..., 1], a[..., 2]
back = np.minimum(r, b) - g > 105; solid = ~back; edge = solid & nd.binary_dilation(back, iterations=4); sp = np.where(edge, np.clip(np.minimum(r, b) - g - 6, 0, None), 0); a[..., 0] -= sp; a[..., 2] -= sp
lab, n = nd.label(solid, np.ones((3, 3))); boxes = [(o[1].start, o[0].start, o[1].stop, o[0].stop) for i, o in enumerate(nd.find_objects(lab)) if (lab[o] == i + 1).sum() > 6000]; boxes.sort(key=lambda q: q[3]); boxes = [q for i in range(3) for q in sorted(boxes[i * 4:i * 4 + 4])]; assert len(boxes) == 12, len(boxes)
img = np.dstack([a, solid * 255.]); P = [img[y0:y1, x0:x1] for x0, y0, x1, y1 in boxes]; tall = P[4].shape[0]
def small(q, k):
    h, w = q.shape[:2]; p = q.copy(); p[..., :3] *= p[..., 3:] / 255; size = (max(1, round(w * k)), max(1, round(h * k))); c = [np.asarray(Image.fromarray(p[..., i].astype("float32")).resize(size, Image.BOX)) for i in range(4)]; al = c[3]
    return Image.fromarray(np.clip(np.dstack([*[np.where(al > 8, v * 255 / np.maximum(al, 1), 0) for v in c[:3]], np.where(al > 120, 255, 0)]), 0, 255).astype("uint8"), "RGBA")
def feet(q): f = (q[-90:, :, 3] > 0).any(0).nonzero()[0]; return (f[0] + f[-1]) / 2
def head(q): f = (q[:tall // 5, :, 3] > 0).any(0).nonzero()[0]; return (f[0] + f[-1]) / 2
# 1. the bookshop: 6 x 2 cells of 200 x 220, the feet at 100, 219
k = 192 / tall; O = Image.new("RGBA", (1200, 440))
for i, q in enumerate(P):
    f = head(q) if i == 8 else feet(q); j = small(q, k); O.alpha_composite(j, (max(0, round(i % 6 * 200 + 100 - f * k)), i // 6 * 220 + 219 - j.height))
O.save(S + "chapter-1/libraio-work.webp", lossless=True)
# 2. the walk, 3 x 4 cells of 128 x 200. Front: with his book. Back: the left half and its mirror, because the other arm points up. Side: standing legs under the walking body
def canvas(q, c, w=700):
    o = np.zeros((tall + 90, w, 4)); x = round(w / 2 - c); h = q.shape[0]; o[tall + 90 - h:, x:x + q.shape[1]] = q; return o
hip = lambda f: round(90 + tall * f)
front = canvas(P[4], head(P[4])); q = P[0]; c = feet(q); rear = canvas(q, c); rear[:, 350:] = rear[:, :350][:, ::-1]
def step(o, side, up=26):
    o = o.copy(); y = hip(.6); xs = slice(0, 350) if side < 0 else slice(350, 700); leg = o[y:, xs].copy(); m = leg.shape[0]; s = leg[np.linspace(0, m - 1, m - up).astype(int)]; s[..., :3] *= np.linspace(1, .74, m - up)[:, None, None]; o[y:, xs] = 0; o[y:y + m - up, xs] = s; return o
w1, w2 = canvas(P[9], head(P[9])), canvas(P[10], head(P[10])); legs = canvas(P[2], head(P[2])); y = hip(.60); still = w1.copy(); cx = lambda o: (lambda f: (f[0] + f[-1]) / 2)((o[y - 6:y + 6, :, 3] > 0).any(0).nonzero()[0]); still[y:] = np.roll(legs[y:], round(cx(w1) - cx(legs)), 1); m = (w1[y:y + 90, :, 0] > 165) & (w1[y:y + 90, :, 0] > w1[y:y + 90, :, 2] + 60) & (w1[y:y + 90, :, 3] > 0); m = nd.binary_dilation(m, iterations=3) & (w1[y:y + 90, :, 3] > 0); still[y:y + 90][m] = w1[y:y + 90][m] # the hands
rows = [[front, step(front, -1), step(front, 1)], [rear, step(rear, -1), step(rear, 1)], [o[:, ::-1] for o in (still, w1, w2)], [still, w1, w2]]; k = 192 / tall; W = Image.new("RGBA", (384, 800))
for y0, row in enumerate(rows):
    for x0, o in enumerate(row): m = round(64 / k); j = small(o[:, 350 - m:350 + m], k); cell = Image.new("RGBA", (128, 200)); cell.alpha_composite(j.crop((0, j.height - 199, j.width, j.height)).crop((0, 0, 128, 199)), (0, 0)); W.alpha_composite(cell, (x0 * 128, y0 * 200))
W.save(S + "people/libraio.webp", lossless=True)
# 3. the small face of the dialogues, from the pose with open arms
q = P[5]; c = round(head(q)); s = round(tall * .37); f = q[:s, max(0, c - s // 2):c + s // 2]; j = small(f, 112 / s); F = Image.new("RGBA", (120, 120)); F.alpha_composite(j, (60 - j.width // 2, 8)); F.save(S + "chapter-1/face-libraio.webp", lossless=True)
