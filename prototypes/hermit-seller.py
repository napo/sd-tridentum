"""The hermit of Ponte Alto and the stall keeper, from the author's sheets of 1 January 2027 on magenta: walking sheets, talking portraits, small faces.
Usage: python3 prototypes/hermit-seller.py FOLDER"""
import sys, os, numpy as np
from PIL import Image
from scipy import ndimage as N
src = sys.argv[1]; S = 'docs/assets/sprites/'
def cut(f):
    a = np.array(Image.open(f'{src}/{f}.png').convert('RGB')).astype(float); r, g, b = a[..., 0], a[..., 1], a[..., 2]; back = (np.minimum(r, b) - g > 90) & (np.abs(r - b) < 90); solid = ~back; edge = solid & N.binary_dilation(back, iterations=4)
    sp = np.where(edge, np.clip(np.minimum(r, b) - g - 4, 0, None), 0); a[..., 0] -= sp; a[..., 2] -= sp; lab, n = N.label(solid); size = np.bincount(lab.ravel()); solid &= size[lab] > 200; return np.dstack([a, solid * 255.])
def small(p, size):
    p = p.copy(); p[..., :3] *= p[..., 3:] / 255; c = [np.asarray(Image.fromarray(p[..., i].astype('float32')).resize(size, Image.BOX)) for i in range(4)]; al = c[3]
    return Image.fromarray(np.clip(np.dstack([*[np.where(al > 8, v * 255 / np.maximum(al, 1), 0) for v in c[:3]], np.where(al > 120, 255, 0)]), 0, 255).astype('uint8'), 'RGBA')
def walk(f, name):
    a = cut(f); W = Image.new('RGBA', (384, 800)); lab, _ = N.label(a[..., 3] > 0, np.ones((3, 3))); box = sorted([b for b in N.find_objects(lab) if b[0].stop - b[0].start > 300], key=lambda b: ((b[0].start + b[0].stop) // 2 // 600, b[1].start)); assert len(box) == 12, len(box); tall = np.median([b[0].stop - b[0].start for b in box])
    for q, b in enumerate(box):
        c = a[b]; h = round((b[0].stop - b[0].start) / tall * 196); w = round(c.shape[1] * h / c.shape[0]); head = (c[:round(c.shape[0] * .28), :, 3] > 0).any(0).nonzero()[0]; mid = (head[0] + head[-1]) / 2 / c.shape[1] * w; j = small(c, (w, h)); W.alpha_composite(j, (min(max(0, round(q % 3 * 128 + 64 - (mid if q > 5 else w / 2))), q % 3 * 128 + 128 - w) if w <= 128 else q % 3 * 128, q // 3 * 200 + 199 - h)); print(name, q, w, h)
    W.save(f'{S}people/{name}.webp', lossless=True); return a, box
def talk(f, name, crop, face):  # crop: the part of each cell of 580 x 1050 that fills the portrait; face: the small square
    a = cut(f); W = Image.new('RGBA', (1160, 1050)); x0, y0, x1, y1 = crop
    for q in range(8): X, Y = q % 4 * 580, q // 4 * 1050; W.paste(small(a[Y + y0:Y + y1, X + x0:X + x1], (290, 525)), (q % 4 * 290, q // 4 * 525))
    W.paste((0, 0, 0, 0), (0, 520, 1160, 527))  # nothing of the upper row over the hats of the lower one
    W.save(f'{S}chapter-1/{name}-talk.webp', quality=92, method=6); x0, y0, x1, y1 = face; small(a[y0:y1, x0:x1], (120, 120)).save(f'{S}chapter-1/face-{name}.webp', lossless=True); return a
walk('01-HERMIT-WALK', 'eremita'); talk('02-HERMIT-FACES', 'eremita', (66, 150, 446, 838), (40, 170, 470, 600)); walk('03-SELLER-WALK', 'seller'); talk('04-SELLER-FACES', 'seller', (0, 0, 580, 1050), (30, 80, 550, 600))
