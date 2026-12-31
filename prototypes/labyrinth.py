"""The labyrinth below Piazza Dante: rooms, Minotaur, faces and reflections, cut from the images of the author. Usage: python3 prototypes/labyrinth.py FOLDER"""
import sys, json
import numpy as np
from PIL import Image
from scipy import ndimage as N
D = sys.argv[1] + '/'; S = 'docs/assets/sprites/chapter-2/'
for a, b in (('01-ROOM-THREE-WAYS', 'maze-ways'), ('02-ROOM-DEAD-END', 'maze-end'), ('03-ROOM-MINOTAUR', 'maze-hall')): Image.open(D + a + '.png').convert('RGB').save('docs/assets/plates/' + b + '.webp', quality=86, method=6)
def key(name):
    a = np.array(Image.open(D + name + '.png').convert('RGB')).astype(int); g = a[..., 1] - np.maximum(a[..., 0], a[..., 2]); al = (g < 60) * 255; edge = N.binary_dilation(al == 0, iterations=2) & (al > 0); a[..., 1] = np.where(edge & (g > 0), np.maximum(a[..., 0], a[..., 2]), a[..., 1]); return np.dstack([a, al]).astype('uint8')
def runs(v, gap=6): i = np.where(v)[0]; return [(r[0], r[-1] + 1) for r in np.split(i, np.where(np.diff(i) > gap)[0] + 1) if len(r) > 60]
out = {}
a = key('04-MINOTAUR-POSES'); lab, n = N.label(a[..., 3] > 0, np.ones((3, 3))); size = np.bincount(lab.ravel()); big = sorted([k for k in range(1, n + 1) if size[k] > 20000], key=lambda k: N.find_objects(lab)[k - 1][1].start); print(len(big))
for k, m in enumerate(big):   # the tails cross the next figure: each one is cut by its own shape
    y, x = N.find_objects(lab)[m - 1]; p = a[y, x].copy(); p[lab[y, x] != m, 3] = 0; Image.fromarray(p, 'RGBA').save(S + f'minotaur-{k + 1}.webp', quality=92, method=6); out[k + 1] = [int(x.start), int(y.start), p.shape[1], p.shape[0]]
a = key('05-MINOTAUR-FACES'); cols = runs((a[..., 3] > 0).sum(0) > 1, 12); print(cols)
x0, x1 = cols[0]; r = np.where((a[:, x0:x1, 3] > 0).any(1))[0]; Image.fromarray(a[r[0]:r[0] + (x1 - x0), x0:x1], 'RGBA').resize((120, 120), Image.BOX).save('docs/assets/sprites/chapter-1/face-minotauro.webp', lossless=True)
x0, x1 = cols[-1]; Image.fromarray(a[r[0]:r[0] + (x1 - x0), x0:x1], 'RGBA').resize((120, 120), Image.BOX).save('docs/assets/sprites/chapter-1/face-minotauro2.webp', lossless=True)
a = key('06-REFLECTIONS'); W, H = 540, 320; sheet = Image.new('RGBA', (W * 3, H * 3), (60, 60, 90, 255))
ry = [0, 287, 572, 900]; cx = [0, 505, 1040, 1600]
for r, n in enumerate(('bat', 'frog', 'shadow')):
    for c, f in enumerate(('calm', 'attack', 'break')):
        p = a[ry[r]:ry[r + 1], cx[c]:cx[c + 1]]; ys, xs = np.nonzero(p[..., 3]); p = Image.fromarray(p[ys.min():ys.max() + 1, xs.min():xs.max() + 1], 'RGBA'); o = Image.new('RGBA', (W, H)); o.paste(p, ((W - p.width) // 2, H - 8 - p.height)); o.save(S + f'reflection-{n}-{f}.webp', quality=92, method=6); sheet.paste(o, (c * W, r * H), o)
from PIL import ImageDraw
d = ImageDraw.Draw(sheet)
for x in range(0, W * 3, 54): d.line([(x, 0), (x, H * 3)], fill=(255, 0, 0, 90 if x % 540 else 255))
for y in range(0, H * 3, 32): d.line([(0, y), (W * 3, y)], fill=(255, 0, 0, 255))
sheet.save('/tmp/ref.png'); print(json.dumps(out))

# the other Bregostana, the one of the gorge: the same figure of Piazza Fiera, with dark grey fur
import glob
C = 'docs/assets/sprites/chapter-1/'
def grey(f, out, face=None):
    a = np.array(Image.open(f).convert('RGBA')); c = a[..., :3].astype(float); r, g, b = c[..., 0], c[..., 1], c[..., 2]; fur = (r > b + 18) & (r > g + 6); yy, xx = np.mgrid[0:a.shape[0], 0:a.shape[1]]
    if face: fur &= np.hypot((xx - face[0]) / face[2], (yy - face[1]) / face[3]) > 1 - .0; fur |= (r > b + 18) & (r > g + 6) & ((c @ [.35, .5, .15]) < 96)
    l = (c @ [.35, .5, .15])[..., None]; dark = (l * .62 + 8) * [.92, .96, 1.16]; a[..., :3] = np.where(fur[..., None], dark, c).clip(0, 255); Image.fromarray(a, 'RGBA').save(out, quality=92, method=6)
grey(C + 'bregostana-ears.webp', S + 'grey-ears.webp'); grey(C + 'bregostana-revealed.webp', S + 'grey-revealed.webp', (120, 194, 54, 42)); Image.open(S + 'grey-revealed.webp').crop((22, 40, 242, 260)).resize((120, 120), Image.BOX).save(C + 'face-grigia.webp', lossless=True)
