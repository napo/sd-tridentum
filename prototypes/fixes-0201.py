# 2 January 2027. The lady without her basket (Jamie carries it), the basket as an object, Jamie's open hand that wipes. Run from the repository root.
import numpy as np
from PIL import Image, ImageDraw
S = 'docs/assets/sprites/'
def load(f): return Image.open(S + f).convert('RGBA')
c = load('people/c25.webp'); W, H = 132, 200; cell = lambda k, r: c.crop((k * W, r * H, (k + 1) * W, (r + 1) * H))
# the basket, from her front view: k = 1 has the whole bread
b = cell(1, 0).crop((95, 112, 132, 180)); a = np.asarray(b).copy()
a[:16, :12] = 0; a[:20, :9] = 0; skin = (a[..., 0] > 200) & (a[..., 1] > 130) & (a[..., 2] > 70) & (np.arange(a.shape[0])[:, None] < 24) & (np.arange(a.shape[1])[None] < 15); a[skin] = 0
a[:, :4][(a[:, :4, 2].astype(int) > a[:, :4, 1].astype(int) + 8)] = 0
Image.fromarray(a).save('/tmp/basket0.png')
o = Image.new('RGBA', c.size)
for r in range(4):
    for k in range(3):
        q = np.asarray(cell(k, r)).copy(); yy, xx = np.mgrid[0:H, 0:W]; R, G, B = [q[..., i].astype(int) for i in range(3)]
        purple = (B > G + 12) & (B > R * .55)
        if r == 0: q[(xx > 92) & (yy > 124) & ~purple & ~((xx < 107) & (yy < 134))] = 0; q[(xx > 98) & (yy > 134)] = 0
        if r == 1: q[(xx < 41) & (yy > 124) & ~purple & ~((xx > 27) & (yy < 135))] = 0; q[(xx < 35) & (yy > 135)] = 0
        if r == 3: q[(xx > 92) & (yy > 112) & (yy < 178) & ~purple] = 0
        if r == 2: continue
        o.paste(Image.fromarray(q), (k * W, r * H))
for k in range(3): o.paste(o.crop((k * W, 3 * H, (k + 1) * W, 4 * H)).transpose(0), (k * W, 2 * H))
o.save(S + 'people/c25b.webp', quality=92, method=6, exact=True)
from scipy import ndimage as N
def tidy(im, least):  # drops the crumbs left around
    a = np.asarray(im).copy(); l, n = N.label(a[..., 3] > 60, np.ones((3, 3))); s = N.sum(a[..., 3] > 60, l, range(1, n + 1))
    for i, v in enumerate(s):
        if v < least: a[l == i + 1] = 0
    return Image.fromarray(a)
a = np.asarray(o).copy()
for k in range(3):  # seen from behind: the last bits of the basket, next to the skirt
    q = a[200:400, k * W:(k + 1) * W]; yy, xx = np.mgrid[0:H, 0:W]; R, G, B = [q[..., i].astype(int) for i in range(3)]; q[(yy > 136) & (xx < 42) & ~((B > G + 12) & (B > R * .55))] = 0
tidy(Image.fromarray(a), 200).save(S + 'people/c25b.webp', quality=92, method=6, exact=True)
# the basket hangs from a handle drawn here: 74 x 112, the hand holds it at (37, 6)
a = np.asarray(tidy(Image.open('/tmp/basket0.png'), 200)).copy(); a[:17, :13] = 0; a[:34, :13][a[:34, :13].max(axis=2) > 235] = 0; a[17:37, 0:12] = np.where((a[17:37, 0:12, 1:2] > a[17:37, 0:12, 0:1]), a[17:37, 0:12], 0)
b = Image.fromarray(a).resize((74, 136), 1); im = Image.new('RGBA', (74, 112)); d = ImageDraw.Draw(im)
for w, col in ((8, (74, 38, 16, 255)), (4, (196, 134, 66, 255))): d.arc((11, 3, 57, 110), 180, 360, fill=col, width=w)
im.alpha_composite(b.crop((0, 24, 74, 136)).resize((70, 106), 1).crop((0, 0, 70, 106)), (2, 6)); im.save(S + 'chapter-1/basket.webp', quality=92, method=6, exact=True)
# Jamie's open hand, palm down on what he wipes: the sleeve is the one of the pointing hand
h = load('chapter-1/jamie-hand.webp'); K = 5; g = Image.new('RGBA', (470 // K, 560 // K)); d = ImageDraw.Draw(g); skin, shade, dark, light = (246, 192, 142, 255), (214, 142, 98, 255), (38, 22, 26, 255), (255, 216, 172, 255)
def limb(p, q, w, col): 
    (ax, ay), (bx, by) = p, q; n = 24
    for i in range(n + 1): x, y = ax + (bx - ax) * i / n, ay + (by - ay) * i / n; d.ellipse((x - w, y - w, x + w, y + w), fill=col)
F = [((13, 42), (1 + 3, 21), 3.6), ((18, 36), (11, 9), 3.8), ((24, 34), (21, 6), 3.8), ((30, 35), (31, 12), 3.5)]; T = ((14, 52), (4, 45), 3.6)
body = [(9, 44), (14, 35), (34, 32), (37, 44), (35, 60), (20, 60), (11, 54)]
for (p, q, w) in F + [T]: limb(p, q, w + 1.3, dark)
d.polygon(body, fill=dark); d.line(body + body[:1], fill=dark, width=3)
for (p, q, w) in F + [T]: limb(p, q, w, shade); limb((p[0] - .7, p[1]), (q[0] - .7, q[1]), w - 1.1, skin)
d.polygon([(11, 45), (15, 37), (33, 34), (35, 45), (33, 60), (22, 60), (13, 53)], fill=skin); d.polygon([(30, 36), (35, 45), (33, 60), (29, 60), (31, 47)], fill=shade)
for (p, q, w) in F: d.line((q[0] - 1, q[1] - 1.5, q[0] + 1, q[1] - 1.5), fill=light, width=2); d.point((p[0], p[1] + 1), fill=shade); d.point((p[0] + 1, p[1] + 1), fill=shade)
for (p, q, w), (p2, q2, w2) in zip(F, F[1:]): d.line(((p[0] + p2[0]) / 2, (p[1] + p2[1]) / 2, (q[0] + q2[0]) / 2, (q[1] + q2[1]) / 2 + 4), fill=(120, 66, 52, 255), width=1)
g = g.resize((470, 560), 0); a = np.asarray(h).copy(); yy, xx = np.mgrid[0:560, 0:470]; green = (a[..., 1] > a[..., 0] + 12); keep = N.binary_dilation(green & (yy > 215), iterations=4); a[~keep] = 0
g.alpha_composite(tidy(Image.fromarray(a), 900)); g.save(S + 'chapter-1/jamie-palm.webp', quality=92, method=6, exact=True)
