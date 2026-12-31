"""The night map from Ponte Alto to Piazza Dante. The way and the places were set by Maurizio Napolitano on OpenStreetMap (31 December 2026): down along the Fersina,
San Dona, via Venezia, Port'Aquila, the Castle, Torre Verde. The ground, the woods and the houses are pieces of a picture by the author, made with an image generator;
the monuments are the ones of the game, turned to night. Usage: python3 prototypes/city-night.py FOLDER_WITH_THE_IMAGES WAY.json OUT.webp"""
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

K = 1.2057
P = lambda L: [(x * K, y * K + 24) for x, y in L]                                   # from the map with the pins (1327 x 707) to the plate
O = lambda L: P([((x - 320) / 1.138 + 137, (y - 486) / 1.138 + 312) for x, y in L])   # from the first tracing on OpenStreetMap
MEADOW = [(1190, 60, 1500, 125), (870, 90, 1030, 180), (1240, 170, 1320, 220), (640, 215, 745, 300)]
TOWN = [(175, 590, 340, 770), (0, 640, 95, 740), (190, 700, 345, 900)]
WOOD = [(905, 745, 1190, 890), (1425, 745, 1600, 900)]
way = smooth(P([(1133, 200), (1131, 222), (1118, 252), (1102, 270), (1085, 283), (1060, 305), (1043, 315), (1000, 317), (970, 322), (950, 340), (932, 352), (914, 347), (895, 339), (878, 342), (855, 354), (838, 368), (800, 373), (778, 382), (764, 393), (750, 410), (735, 419), (718, 420), (706, 412), (698, 393), (688, 381), (677, 384), (671, 400), (667, 432), (663, 470), (662, 510), (663, 543), (652, 558), (630, 572), (600, 581), (584, 577), (574, 563), (560, 553), (530, 552), (500, 536), (470, 517), (442, 482), (425, 445), (411, 407), (400, 393), (386, 388), (374, 383), (362, 365), (345, 330), (328, 292), (311, 283), (294, 285), (283, 292), (272, 310), (259, 322), (232, 308), (195, 292), (172, 284), (152, 292), (137, 291)]), 6)
FERSINA = O([(1478, 270), (1475, 290), (1470, 330), (1464, 356), (1452, 410), (1435, 445), (1380, 480), (1290, 530), (1180, 558), (1085, 573), (1035, 600), (975, 640), (945, 690), (932, 750)]) + P([(694, 562), (701, 578), (680, 600), (620, 655), (560, 715)])
RAIL1 = P([(212, -30), (195, 40), (165, 110), (120, 200), (80, 300), (35, 400), (-10, 510)])
RAIL2 = O([(1720, 380), (1640, 460), (1580, 515), (1520, 540), (1400, 580), (1330, 620), (1260, 680), (1200, 760), (1170, 850), (1160, 960)])
base[:] = 0; fill(np.ones((H, W), bool), MEADOW, (70, 46))
near = lambda L, w: band(L, w)
fill(poly(P([(640, -30), (700, 60), (690, 160), (672, 130), (640, 60)]), [(0, -10), (330, -10), (250, 18), (0, 26)], [(860, -10), (1600, -10), (1600, 60), (1240, 30), (900, 22)]), WOOD, (96, 70))
fill(near(FERSINA[:14], 118) | poly(P([(700, 440), (840, 430), (1000, 400), (1090, 345), (1130, 330), (1080, 430), (960, 470), (850, 520), (800, 600), (770, 720), (700, 720), (712, 580), (690, 540)]), P([(1240, 330), (1330, 290), (1330, 470), (1250, 430)]), P([(520, 420), (560, 470), (640, 450), (650, 540), (600, 560), (545, 520)]), P([(860, 215), (900, 250), (880, 300), (845, 270)])), WOOD, (96, 70))
fill(poly([(-10, 430), (120, 400), (250, 420), (330, 405), (400, 400), (470, 505), (505, 590), (570, 660), (660, 700), (720, 735), (650, 830), (610, 910), (-10, 910)]), TOWN, (92, 66))
fill(poly(P([(98, 215), (185, 215), (195, 285), (170, 330), (125, 345), (105, 300)]), P([(362, 400), (398, 400), (418, 455), (405, 500), (372, 520), (352, 490)])), [(150, 290, 240, 345), (175, 345, 242, 430)], (60, 46))
def road(p, w, warm):
    m = N.gaussian_filter(band(p, w + 9).astype(float), 1.6)[..., None]; base[:] = base * (1 - .75 * m) + np.array([44, 26, 34]) * .75 * m
    e = N.distance_transform_edt(~band(p, w - 4)) + N.gaussian_filter(rng.normal(0, 1, (H, W)), 1.6) * 5; m = np.clip(3 - e, 0, 1)[..., None]; g = rng.normal(0, 1, (H // 2 + 1, W // 2 + 1)).repeat(2, 0).repeat(2, 1)[:H, :W]; b = N.gaussian_filter(rng.normal(0, 1, (H, W)), 7); b /= b.std(); d = N.distance_transform_edt(band(p, w)); s = np.clip(d / (w * .3), .62, 1)
    base[:] = base * (1 - m) + (np.array(warm) * ((1 + g * .11 + b * .07) * s)[..., None]).clip(0, 255) * m
def stream(p, w):
    m = N.gaussian_filter(band(p, w + 16).astype(float), 3)[..., None] * .8; base[:] = base * (1 - m) + np.array([24, 18, 44]) * m
    e = N.distance_transform_edt(~band(p, w - 4)) + N.gaussian_filter(rng.normal(0, 1, (H, W)), 1.8) * 6; m = np.clip(3 - e, 0, 1)[..., None]; g = N.gaussian_filter(rng.normal(0, 1, (H, W)), (3, 7)); g /= g.std(); base[:] = base * (1 - m) + (np.array([44, 128, 220]) * (1 + g[..., None] * .22) + (N.gaussian_filter(rng.normal(0, 1, (H, W)), (.7, 5))[..., None] > .33) * [96, 92, 34]).clip(0, 255) * m
def rail(p):
    m = N.gaussian_filter(band(p, 15).astype(float), 1.5)[..., None] * .75; base[:] = base * (1 - m) + np.array([26, 20, 38]) * m; q = np.array(smooth(p, 40)); i = Image.fromarray(base.clip(0, 255).astype('uint8')); d = ImageDraw.Draw(i); s = 0
    for u, v in zip(q, q[1:]):
        s += np.hypot(*(v - u))
        if s > 7: s = 0; t = (v - u) / (np.hypot(*(v - u)) + 1e-6); n = np.array([-t[1], t[0]]) * 7; d.line([tuple(u - n), tuple(u + n)], fill=(92, 66, 66), width=2)
    for k in (-3.5, 3.5): t = np.gradient(q, axis=0); n = np.stack([-t[:, 1], t[:, 0]], 1) / (np.hypot(*t.T)[:, None] + 1e-6); d.line([tuple(x) for x in q + n * k], fill=(120, 116, 150), width=2)
    base[:] = np.array(i)
stream(smooth(FERSINA), 17); stream(P([(-12, 40), (12, 90), (24, 180), (14, 270), (-14, 360)]), 34); rail(RAIL2); rail(RAIL1)
SIDE = [P([(1140, 110), (1090, 170), (1010, 260), (940, 320), (880, 322), (820, 300), (760, 215), (690, 145), (560, 60), (470, -20)]), P([(1330, 60), (1180, 45), (1000, 90), (900, 85), (780, 80), (700, 110), (670, 140)]), P([(776, 392), (800, 420), (795, 470), (770, 510), (800, 590), (850, 625), (940, 640), (1010, 570), (1060, 590), (1090, 660)]), P([(1131, 210), (1180, 230), (1160, 300), (1135, 420), (1130, 560)]), P([(400, 393), (395, 320), (375, 230), (360, 120), (300, 20)]), P([(362, 505), (420, 520), (520, 580), (620, 640)]), P([(0, 380), (60, 372), (130, 350), (250, 322)])]
for q in SIDE: road(smooth(q), 8, (138, 104, 84))
# the houses of the hill, one by one, where there is room
HOUSES = [(437, 97), (489, 125), (415, 62), (374, 148), (445, 173), (427, 213), (502, 263), (251, 306), (330, 312), (416, 310), (372, 378), (457, 430), (762, 320), (927, 206), (1166, 152), (906, 432), (1016, 474), (1074, 508), (1043, 570), (503, 658), (570, 712)]
free = ~(band(way, 60) | band(smooth(FERSINA), 100) | band(RAIL1, 50) | band(RAIL2, 50) | poly([(400, 330), (800, 330), (800, 490), (440, 490)], [(60, 190), (250, 190), (250, 420), (60, 420)], [(-10, 390), (470, 400), (720, 735), (610, 910), (-10, 910)], [(960, 60), (1060, 60), (1060, 160), (960, 160)], [(700, 215), (880, 215), (880, 345), (700, 345)], [(985, 370), (1080, 370), (1080, 440), (985, 440)], [(310, 210), (420, 210), (420, 370), (310, 370)]))
for q in SIDE: free &= ~band(smooth(q), 44)
def stamp(box, x, y, edge=8):
    u, v, w, h = box; p = src[v:v + h, u:u + w]; yy_, xx_ = np.mgrid[0:h, 0:w]; f = ((1 - np.hypot((xx_ - w / 2 + .5) / (w / 2), (yy_ - h / 2 + .5) / (h / 2))) * min(w, h) / 2 / edge).clip(0, 1); x0, y0 = int(x - w / 2), int(y - h / 2); a, b, c, d = max(0, x0), max(0, y0), min(W, x0 + w), min(H, y0 + h); f = f[b - y0:d - y0, a - x0:c - x0, None]; base[b:d, a:c] = base[b:d, a:c] * (1 - f) + p[b - y0:d - y0, a - x0:c - x0] * f
done = []
for (cx, cy), r, n in [(P([(840, 75)])[0], 190, 24), (P([(780, 285)])[0], 130, 17), (P([(596, 215)])[0], 170, 18), (P([(290, 150)])[0], 150, 17), (P([(500, 400)])[0], 140, 10), (P([(1000, 200)])[0], 150, 12), (P([(1240, 600)])[0], 170, 16), (P([(1100, 560)])[0], 130, 9), (P([(860, 560)])[0], 110, 7), (P([(1250, 190)])[0], 120, 8), (P([(560, 640)])[0], 120, 8), (P([(500, 120)])[0], 160, 9)]:
    for _ in range(n * 14):
        if n < 1: break
        t, q = rng.uniform(0, 6.283), r * rng.random() ** .5; x, y = cx + np.cos(t) * q, cy + np.sin(t) * q * .7
        if not (30 < x < W - 30 and 30 < y < H - 24) or not free[int(y), int(x)] or any(np.hypot(x - a, (y - b) * 1.2) < 47 for a, b in done): continue
        done.append((x, y)); u, v = HOUSES[rng.integers(len(HOUSES))]; stamp((u - 27, v - 24, 54, 48), x, y); n -= 1
stamp((1018, 120, 118, 122), 1002, 118); stamp((744, 338, 160, 122), 790, 285, 12); stamp((2, 322, 84, 74), 62, 300)
i = Image.fromarray(base.clip(0, 255).astype('uint8')); d = ImageDraw.Draw(i); T = [(1010, 392), (1050, 384), (1062, 402), (1050, 420), (1014, 416)]; d.polygon([(x, y + 4) for x, y in T], fill=(40, 34, 52)); d.polygon(T, fill=(62, 140, 214), outline=(176, 164, 160)); d.line([(1018, 402), (1048, 396)], fill=(150, 205, 245), width=2); base[:] = np.array(i)   # the Vascone of San Dona
road(way, 15, (205, 158, 112)); stamp((1484, 254, 84, 104), 1332, 226, 10)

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
print('castle', put(a, 128, 612, 482, 80))

a, sky = cut(D + 'torre-verde-separata.png', [(570, 10), (586, 10), (735, 385), (762, 470), (782, 760), (800, 860), (836, 1440), (760, 1512), (420, 1512), (325, 1440), (345, 880), (372, 560), (385, 470), (425, 395), (455, 330)])
print('verde', put(night(drop_sky(a, sky, 700)), 128, 374, 350, 60, [(.62, .20, 2, 2), (.57, .32, 2, 2)]))
a, sky = cut(D + 'torre-vanga-separata-v2.png', [(285, 285), (590, 300), (606, 880), (1010, 885), (1090, 1450), (980, 1500), (170, 1490), (165, 1440), (205, 880), (245, 880)]); g = a[..., :3].astype(int); leaf = (g[..., 1] > g[..., 0] + 14) & (np.arange(1600)[:, None] < 990); a[leaf, 3] = 0
print('vanga', put(night(drop_sky(a, sky, 1000)), 122, 82, 528, 60, [(.30, .27, 2, 4), (.16, .76, 7, 5), (.60, .77, 4, 4), (.8, .77, 3, 4)]))
def bronze(q): z = q[..., :3].astype(float); m = (z[..., 2] > z[..., 0] + 4) & (np.arange(q.shape[0])[:, None] < 1140); z[m] = z[m] * [1.5, 1.72, 1.32] + [12, 26, 18]; q[..., :3] = z.clip(0, 255); return q
r = np.hypot((xx - 166) / 70, (yy - 268) / 70); base += np.clip(1 - r, 0, 1)[..., None] ** 1.2 * np.array([70, 76, 120])
a, sky = cut(D + 'monumento-dante-separato.png', [(440, 30), (700, 60), (830, 700), (940, 950), (1080, 1160), (1199, 1290), (1199, 1500), (1050, 1550), (120, 1550), (0, 1500), (0, 1290), (150, 1160), (270, 950), (380, 700), (440, 330)]); g = a[..., :3].astype(int); a[(g[..., 1] > g[..., 0] + 10) & (np.arange(1600)[:, None] > 700) & ((np.arange(1200)[None] < 300) | (np.arange(1200)[None] > 860)), 3] = 0
print('dante', put(bronze(night(drop_sky(a, sky, 1100), 1.05)), 142, 166, 364, 80))
a, sky = cut(D + 'piazza-duomo-separata-v2.png', [(385, 150), (560, 150), (560, 500), (760, 540), (860, 480), (1000, 440), (1100, 395), (1200, 470), (1500, 480), (1500, 260), (1615, 260), (1615, 770), (1640, 840), (1500, 899), (460, 899), (330, 840), (385, 760)]); g = a[..., :3].astype(int); a[:470, 562:1040, 3] = 0; q = np.arange(900)[:, None]; w = np.abs(np.arange(2000)[None] - 985) + (q - 790).clip(0) * 3.4; a[(q > 792) & (w > 640), 3] = 0; a[850:, :, 3] = 0; a[785:, :, :3] = (a[785:, :, :3] * np.array([.66, .72, .86])).astype('uint8')
print('duomo', put(night(drop_sky(a, sky, 760), 1.15), 190, 214, 862, 90, [(.105, .20, 0, 0)]))
Image.fromarray(base.clip(0, 255).astype('uint8')).save(OUT, quality=90, method=6)
json.dump([[round(x), round(y)] for x, y in way], open(WAY, 'w'))
