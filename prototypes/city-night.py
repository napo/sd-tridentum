"""The night map from Ponte Alto to Piazza Dante. The base comes from an image generator (over a sketch traced on OpenStreetMap); its monuments are replaced
with the ones of the game: the Castle from the visitor map, Torre Verde, Torre Vanga, Piazza Duomo and the monument to Dante, all turned to night.
(the folder also holds sketch-way.json, the road of the sketch)
Usage: python3 prototypes/city-night.py FOLDER_WITH_THE_IMAGES WAY.json OUT.webp"""
import sys, json
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage as N
D, WAY, OUT = sys.argv[1] + '/', sys.argv[2], sys.argv[3]
W, H = 1600, 900
rng = np.random.default_rng(7)
base = np.array(Image.open(D + '01-CITY-NIGHT-MAP.png').convert('RGB')).astype(float); src = base.copy()
yy, xx = np.mgrid[0:H, 0:W]

def poly(*shapes):
    z = Image.new('L', (W, H)); d = ImageDraw.Draw(z)
    for p in shapes: d.polygon(p, fill=255)
    return np.array(z) > 0
def band(p, w):
    z = Image.new('L', (W, H)); ImageDraw.Draw(z).line(p, fill=255, width=w, joint='curve'); return np.array(z) > 0
def smooth(p, n=10):
    p = np.array([p[0], *p, p[-1]], float); o = []
    for i in range(1, len(p) - 2):
        for t in np.arange(n) / n: o.append(tuple(.5 * (2 * p[i] + (p[i + 1] - p[i - 1]) * t + (2 * p[i - 1] - 5 * p[i] + 4 * p[i + 1] - p[i + 2]) * t ** 2 + (3 * p[i] - p[i - 1] - 3 * p[i + 1] + p[i + 2]) * t ** 3)))
    return o + [tuple(p[-2])]
# fills a shape with pieces of other parts of the same map
def fill(mask, boxes, size, edge=9):
    lay, wgt = np.zeros_like(base), np.zeros((H, W)); w, h = size; ys, xs = np.nonzero(mask)
    f = np.minimum.outer(np.minimum(np.arange(h), np.arange(h)[::-1]) + 1, np.full(w, 1e3)); g = np.minimum(np.arange(w), np.arange(w)[::-1]) + 1; f = np.clip(np.minimum(f, g) / edge, 0, 1)
    for y in range(ys.min() - h // 2, ys.max() + h, int(h * .62)):
        for x in range(xs.min() - w // 2, xs.max() + w, int(w * .62)):
            a, b = x + rng.integers(-8, 8), y + rng.integers(-6, 6); bx = boxes[rng.integers(len(boxes))]; u, v = rng.integers(bx[0], max(bx[0] + 1, bx[2] - w)), rng.integers(bx[1], max(bx[1] + 1, bx[3] - h))
            x0, y0, x1, y1 = max(a, 0), max(b, 0), min(a + w, W), min(b + h, H)
            if x1 <= x0 or y1 <= y0: continue
            k = f[y0 - b:y1 - b, x0 - a:x1 - a, None]; p = src[v + y0 - b:v + y1 - b, u + x0 - a:u + x1 - a]; lay[y0:y1, x0:x1] = lay[y0:y1, x0:x1] * (1 - k) + p * k; wgt[y0:y1, x0:x1] = np.maximum(wgt[y0:y1, x0:x1], k[..., 0])
    m = N.gaussian_filter(mask.astype(float), 2.5)[..., None] * wgt[..., None].clip(0, 1); base[:] = base * (1 - m) + lay * m

MEADOW = [(1190, 60, 1500, 125), (870, 90, 1030, 180), (1240, 170, 1320, 220), (640, 215, 745, 300)]
TOWN = [(175, 590, 340, 770), (0, 640, 95, 740), (190, 700, 345, 900)]
old = [(x, y) for x, y in json.load(open(D + 'sketch-way.json'))]
# what goes away: the old castle and tower, the end of the old road, the old square
fill(poly([(255, 392), (365, 440), (450, 590), (448, 640), (400, 668), (300, 540), (252, 500)]) | (band(old, 40) & (xx > 395) & (xx < 640) & (yy > 484)), MEADOW, (70, 46))
fill((band(old, 38) & (xx < 400) & (yy > 480)) | poly([(60, 690), (250, 680), (270, 880), (40, 890)], [(300, 545), (345, 560), (400, 660), (380, 700), (300, 660)]), TOWN, (92, 66))

# the road of the walk
A = [p for p in old if p[0] > 655]
way = smooth(A[::3] + [(650, 482), (641, 516), (612, 543), (556, 560), (440, 601), (330, 637), (264, 655), (206, 649), (166, 616), (150, 560), (160, 505), (152, 466), (128, 446)], 6)
def road(p, w, warm):
    m = N.gaussian_filter(band(p, w + 9).astype(float), 1.6)[..., None]; base[:] = base * (1 - .75 * m) + np.array([44, 26, 34]) * .75 * m
    e = N.distance_transform_edt(~band(p, w - 4)) + N.gaussian_filter(rng.normal(0, 1, (H, W)), 1.6) * 5; m = np.clip(3 - e, 0, 1)[..., None]; g = rng.normal(0, 1, (H // 2 + 1, W // 2 + 1)).repeat(2, 0).repeat(2, 1)[:H, :W]; b = N.gaussian_filter(rng.normal(0, 1, (H, W)), 7); b /= b.std(); d = N.distance_transform_edt(band(p, w)); s = np.clip(d / (w * .3), .62, 1)
    base[:] = base * (1 - m) + (np.array(warm) * ((1 + g * .11 + b * .07) * s)[..., None]).clip(0, 255) * m
fill(poly([(182, 462), (262, 484), (262, 505), (182, 482)], [(236, 380), (275, 380), (275, 500), (236, 500)]), [(190, 330, 240, 420), *MEADOW], (44, 40))
road(smooth([(421, 690), (424, 640), (432, 600)]), 8, (150, 112, 86)); road(way, 15, (205, 158, 112))

# ---- the monuments
def cut(f, shape, box=None):
    i = Image.open(f).convert('RGBA'); a = np.array(i); z = Image.new('L', i.size); ImageDraw.Draw(z).polygon(shape, fill=255); a[..., 3] = np.minimum(a[..., 3], np.array(z)); c = a[..., :3].astype(int)
    r, b = c[..., 0], c[..., 2]; sky = ((b > r + 28) & (b > 165)) | ((c.min(-1) > 176) & (b >= r + 2)); return a, sky
def drop_sky(a, sky, under):   # only the sky that touches the outside, above a line
    s = sky | (a[..., 3] == 0); s[under:] &= a[under:, :, 3] == 0; lab, _ = N.label(s); e = np.unique(np.r_[lab[0], lab[:, 0], lab[:, -1]]); a[np.isin(lab, e[e > 0]), 3] = 0; return a
def night(a, warm=1.0, low=.72):
    c = a[..., :3].astype(float); h = a.shape[0]; v = np.linspace(0, 1, h)[:, None, None]; g = c.mean(-1, keepdims=True); c = ((c * .85 + g * .15) - 118) * 1.22 + 122
    cold = c * [.46, .50, .86]; hot = c * [1.24, .86, .46]; k = (.06 + low * v ** 1.7) * warm; return np.dstack([(cold * (1 - k) + hot * k).clip(0, 255), a[..., 3]]).astype('uint8')
def put(a, height, x, foot, glow=90, lamps=(), sharp=True):   # x = middle, foot = lowest line
    i = Image.fromarray(a, 'RGBA'); i = i.crop(i.getbbox()); p = np.array(i).astype(float); p[..., :3] *= p[..., 3:] / 255; k = height / i.height; s = (max(1, round(i.width * k)), height)
    p = np.dstack([np.array(Image.fromarray(p[..., n]).resize(s, Image.BOX if k < .5 else Image.LANCZOS)) for n in range(4)]); al = (p[..., 3:] / 255).clip(0, 1); rgb = p[..., :3] / np.maximum(al, .02)
    q = Image.fromarray(rgb.clip(0, 255).astype('uint8')).filter(ImageFilter.UnsharpMask(1, 90, 0)); rgb = np.array(q).astype(float); al = np.clip((al - .3) / .4, 0, 1)
    x0, y0 = round(x - s[0] / 2), foot - s[1]
    if glow: r = np.hypot((xx - x) / (s[0] * .75), (yy - foot) / (glow * .5)); m = np.clip(1 - r, 0, 1)[..., None] ** 1.3 * .55; base[:] = base + (np.array([255, 160, 70]) * (.25 + base / 255 * .9) - base * .3).clip(0) * m
    X0, Y0, X1, Y1 = max(x0, 0), max(y0, 0), min(x0 + s[0], W), min(y0 + s[1], H); cutt = (slice(Y0 - y0, Y1 - y0), slice(X0 - x0, X1 - x0)); al, rgb = al[cutt], rgb[cutt]; R = base[Y0:Y1, X0:X1]
    solid = np.pad(al[..., 0] > .5, 3); rim = (N.binary_dilation(solid, iterations=1) & ~solid)[3:-3, 3:-3]; R[rim] *= .35; R[:] = R * (1 - al) + rgb * al
    for u, v, w, h in lamps: base[int(y0 + v * s[1]):int(y0 + v * s[1]) + h, int(x0 + u * s[0]):int(x0 + u * s[0]) + w] = (255, 206, 112)
    return x0, y0, s

# the Castle: all its parts from the view of the game, on the page of 1600 x 900
S = 'docs/assets/sprites/chapter-4/'; at = {}
import re
L = Image.new('RGBA', (1600, 900)); boxes = {k: json.loads(b) for k, b in re.findall(r'(\w+): (\[\d+, \d+, \d+, \d+\])', open('docs/js/castle.js').read())}
for n in ['ground', 'wall', 'aquila', 'giunta', 'magno', 'castle']:
    p = Image.open(S + 'view-' + n + '.webp').convert('RGBA'); L.alpha_composite(p, tuple(boxes[n][:2]))
a = np.array(L); v = np.clip((xx * -.3 + yy - 0) / 900, 0, 1); a = night(a, .9, 0); c0 = np.array(L)[..., :3].astype(float)
tilt = np.clip((yy - (240 + (1485 - xx) * .12)) / 330, 0, 1)[..., None] ** 1.2 * .62 + .16; tilt[(c0[..., 1] > c0[..., 0] + 12)] *= .3; a[..., :3] = (((c0 - 118) * 1.2 + 120) * [.50, .53, .88] * (1 - tilt) + ((c0 - 118) * 1.2 + 124) * [1.26, .88, .48] * tilt).clip(0, 255)
dark = (c0.max(-1) < 92) & (a[..., 3] > 0); lab, n = N.label(dark); size = np.bincount(lab.ravel()); obj = N.find_objects(lab)
for k, o in enumerate(obj, 1):   # some windows are lit
    h, w = o[0].stop - o[0].start, o[1].stop - o[1].start
    if 25 < size[k] < 220 and 7 <= h <= 24 and 5 <= w <= 16 and rng.random() < .55: a[o][lab[o] == k, :3] = (255, 204, 104)
print('castle', put(a, 158, 408, 632, 90))

a, sky = cut(D + 'torre-verde-separata.png', [(570, 10), (586, 10), (735, 385), (762, 470), (782, 760), (800, 860), (836, 1440), (760, 1512), (420, 1512), (325, 1440), (345, 880), (372, 560), (385, 470), (425, 395), (455, 330)])
print('verde', put(night(drop_sky(a, sky, 700)), 152, 190, 622, 70, [(.62, .20, 2, 2), (.57, .32, 2, 2)]))
a, sky = cut(D + 'torre-vanga-separata-v2.png', [(285, 285), (590, 300), (606, 880), (1010, 885), (1090, 1450), (980, 1500), (170, 1490), (165, 1440), (205, 880), (245, 880)]); g = a[..., :3].astype(int); leaf = (g[..., 1] > g[..., 0] + 14) & (np.arange(1600)[:, None] < 990); a[leaf, 3] = 0
print('vanga', put(night(drop_sky(a, sky, 1000)), 132, 56, 566, 60, [(.30, .27, 2, 4), (.16, .76, 7, 5), (.60, .77, 4, 4), (.8, .77, 3, 4)]))
def bronze(q): z = q[..., :3].astype(float); m = (z[..., 2] > z[..., 0] + 4) & (np.arange(q.shape[0])[:, None] < 1140); z[m] = z[m] * [1.5, 1.72, 1.32] + [12, 26, 18]; q[..., :3] = z.clip(0, 255); return q
r = np.hypot((xx - 116) / 74, (yy - 320) / 74); base += np.clip(1 - r, 0, 1)[..., None] ** 1.2 * np.array([70, 76, 120])
a, sky = cut(D + 'monumento-dante-separato.png', [(440, 30), (700, 60), (830, 700), (940, 950), (1080, 1160), (1199, 1290), (1199, 1500), (1050, 1550), (120, 1550), (0, 1500), (0, 1290), (150, 1160), (270, 950), (380, 700), (440, 330)]); g = a[..., :3].astype(int); a[(g[..., 1] > g[..., 0] + 10) & (np.arange(1600)[:, None] > 700) & ((np.arange(1200)[None] < 300) | (np.arange(1200)[None] > 860)), 3] = 0
print('dante', put(bronze(night(drop_sky(a, sky, 1100), 1.05)), 158, 116, 428, 90))
a, sky = cut(D + 'piazza-duomo-separata-v2.png', [(385, 150), (560, 150), (560, 500), (760, 540), (860, 480), (1000, 440), (1100, 395), (1200, 470), (1500, 480), (1500, 260), (1615, 260), (1615, 770), (1640, 840), (1500, 899), (460, 899), (330, 840), (385, 760)]); g = a[..., :3].astype(int); a[:470, 562:1040, 3] = 0; q = np.arange(900)[:, None]; w = np.abs(np.arange(2000)[None] - 985) + (q - 790).clip(0) * 3.4; a[(q > 792) & (w > 640), 3] = 0; a[850:, :, 3] = 0; a[785:, :, :3] = (a[785:, :, :3] * np.array([.66, .72, .86])).astype('uint8')
print('duomo', put(night(drop_sky(a, sky, 760), 1.15), 200, 188, 888, 90, [(.105, .20, 0, 0)]))
Image.fromarray(base.clip(0, 255).astype('uint8')).save(OUT, quality=90, method=6)
json.dump([[round(x), round(y)] for x, y in way], open(WAY, 'w'))
