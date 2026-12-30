# It is June in every picture: no snow, no bare trees, no dry leaves. Run once, from the root of the repository, on the plates as they were.
import numpy as np, cv2
from PIL import Image, ImageDraw
import scipy.ndimage as nd
P = 'docs/assets/plates/'
def load(n): return np.array(Image.open(P + n + '.webp').convert('RGB')).astype(float)
def save(n, a): Image.fromarray(a.clip(0, 255).astype('uint8')).save(P + n + '.webp', quality=88, method=6)
def area(a, *polys):
    m = Image.new('L', (a.shape[1], a.shape[0]), 0); d = ImageDraw.Draw(m)
    for p in polys: d.polygon(p, fill=255)
    return np.array(m) > 0
def rock(a, m, start, tone, keep=.35):  # what is brighter than the rock becomes rock, and keeps its shading
    v = a.max(-1); s = m & (v > start); k = start * (1 + keep * (v - start) / (255 - start)); a[s] = (np.array(tone) / max(tone) * k[..., None])[s]
def leaves(a, m, colors, much, block=4, clump=9, seed=1, clear=()):
    y, x = np.mgrid[0:a.shape[0], 0:a.shape[1]]; m = m.copy()
    for cx, cy, rad in clear: m &= np.hypot(x - cx, y - cy) > rad
     # clumps of leaves, darker below, lighter above
    r = np.random.default_rng(seed); h, w = a.shape[:2]; H, W = h // block + 1, w // block + 1; n = nd.gaussian_filter(r.random((H, W)), clump / block); n = (n - n.mean()) / n.std(); f = r.random((H, W)); on = (n + (f - .5) * 1.1) > much
    tone = (n - nd.shift(n, (1.5, 0), mode='nearest')) * 1.1 + (f - .5) * 1.5; idx = np.clip(np.round((tone + 1) / 2 * (len(colors) - 1)), 0, len(colors) - 1).astype(int); big = lambda q: np.kron(q, np.ones((block, block), q.dtype))[:h, :w]; s = big(on.astype('uint8')).astype(bool) & m; a[s] = np.array(colors, float)[big(idx)][s]
# the map of the train
a = load('opening-train-map'); m = area(a, [(0, 0), (300, 0), (520, 250), (620, 460), (500, 460), (300, 250), (0, 160)], [(1000, 400), (1180, 160), (1300, 0), (1600, 0), (1600, 190), (1380, 180), (1160, 400)]); cold = (a[..., 2] >= a[..., 0] - 14) & (a.max(-1) - a.min(-1) < 75) & (a[..., 1] < a[..., 2] + 12); rock(a, m & cold, 96, (150, 142, 128), .5); save('opening-train-map', a)
# Orsola at Torre Verde, the eagle and the family, the road below the Valoni
a = load('opening-orsola'); rock(a, area(a, [(1085, 402), (1160, 370), (1232, 354), (1318, 332), (1384, 358), (1446, 370), (1518, 388), (1500, 402), (1300, 440), (1100, 440)]), 118, (150, 86, 110), .25); save('opening-orsola', a)
a = load('eagle-tale-a1'); rock(a, area(a, [(645, 285), (700, 256), (732, 263), (812, 254), (893, 234), (973, 207), (1030, 230), (1075, 250), (1145, 265), (1230, 295), (1230, 330), (640, 330)]), 132, (150, 126, 140), .3); save('eagle-tale-a1', a)
a = load('valoni-road'); m = area(a, [(322, 166), (345, 150), (430, 153), (540, 146), (620, 144), (715, 174), (830, 238), (830, 262), (420, 262)]); a[m] = a[m] * .45 + np.array((30, 24, 96)) * .4  # the snow goes, the ridges stay
N = [(8, 12, 44), (12, 22, 56), (16, 36, 66), (22, 52, 74), (30, 70, 84)]
leaves(a, area(a, [(60, 205), (200, 170), (330, 178), (520, 215), (700, 215), (880, 262), (1040, 330), (1060, 400), (900, 420), (620, 370), (300, 300), (100, 330)]), N[:4], -.15, 4, 12, 3); leaves(a, area(a, [(0, 458), (1600, 446), (1600, 520), (1000, 545), (0, 545)]), N[1:], -.3, 4, 8, 5); save('valoni-road', a)
# the wood at Ponte Cornicchio
LAMPS = ((566, 405, 62), (943, 402, 48)); a = load('cornicchio-bridge'); leaves(a, area(a, [(1250, 190), (1340, 170), (1600, 60), (1600, 470), (1250, 415), (1080, 400), (960, 415), (820, 420), (800, 330), (900, 290), (1090, 300), (1200, 300)]), [(12, 12, 50), (16, 24, 62), (20, 40, 74), (26, 58, 84)], .15, 4, 13, 7, LAMPS); leaves(a, area(a, [(0, 330), (330, 330), (560, 370), (600, 430), (330, 520), (0, 600)]), [(12, 12, 54), (16, 24, 66), (20, 38, 76)], .55, 4, 12, 9, LAMPS); save('cornicchio-bridge', a)
# the trees behind the windows of the classroom
a = load('mesiano-lab'); G = [(58, 66, 84), (70, 84, 92), (86, 104, 98), (104, 124, 106)]; box = lambda x, y, X, Y: [(x, y), (X, y), (X, Y), (x, Y)]; q = lambda ox, oy, k, *r: box(ox + r[0] * k, oy + r[1] * k, ox + r[2] * k, oy + r[3] * k)
m = area(a, *[q(341, 148, .237, *r) for r in ((72, 98, 212, 268), (280, 94, 466, 266), (72, 326, 206, 560), (282, 326, 466, 560))], *[q(1022, 133, .2775, *r) for r in ((62, 120, 226, 254), (306, 120, 534, 252), (72, 318, 238, 600), (316, 318, 546, 600))]); leaves(a, m, G, -.35, 2, 7, 11); save('mesiano-lab', a)
# dry leaves on the ground of the bookshop
for n, top in (('bookshop-room', .76), ('bookshop-door', .8)):
    a = load(n); h, w = a.shape[:2]; r, g, b = a[..., 0], a[..., 1], a[..., 2]; ground = area(a, [(x * w, y * h) for x, y in ([(.24, .76), (.28, .76), (.6, .875), (1, .98), (1, 1), (0, 1), (0, .95), (.1, .88)] if n == 'bookshop-room' else [(0, top), (.44, .86), (1, .87), (1, 1), (0, 1)])]); s = (r > 104) & (r > b * 1.25) & (r > g * 1.3) & ground; l, k = nd.label(nd.binary_dilation(s, iterations=3)); sz = nd.sum(s, l, range(1, k + 1)); s = np.isin(l, [i + 1 for i, v in enumerate(sz) if 60 < v < 1500]); print(n, int(s.sum()))
    a = cv2.inpaint(a.astype('uint8'), nd.binary_dilation(s, iterations=3).astype('uint8'), 5, cv2.INPAINT_TELEA).astype(float); save(n, a)
