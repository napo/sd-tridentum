"""The hand of the attendant that points at Torre Aquila on the leaflet, cut out of her third portrait.
Usage: python3 prototypes/attendant-hand.py 05-ATTENDANT-FACES.png"""
import sys
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as N
a = Image.open(sys.argv[1]).convert('RGB').crop((1160, 480, 1740, 1050)).resize((1160, 1140), Image.NEAREST)
HAND = [(272, 300), (300, 302), (326, 336), (366, 376), (404, 430), (440, 480), (478, 530), (500, 566), (516, 620), (532, 676), (552, 730), (560, 790), (560, 850), (540, 886), (510, 910), (480, 926), (440, 914), (420, 880), (384, 856), (366, 822), (326, 798), (290, 768), (274, 740), (276, 698), (244, 674), (226, 628), (210, 606), (208, 544), (236, 538), (284, 574), (322, 540), (350, 530), (384, 556), (362, 506), (336, 470), (314, 420), (288, 380), (268, 344)]
ARM = [(560, 764), (600, 770), (640, 830), (664, 870), (700, 876), (750, 930), (776, 976), (830, 1030), (900, 1090), (950, 1140), (500, 1140), (478, 1100), (446, 1080), (440, 1030), (404, 970), (392, 930), (404, 892), (440, 914), (480, 926), (540, 886), (560, 850)]
def mask(p, size): m = Image.new('L', size); ImageDraw.Draw(m).polygon(p, fill=255); return np.array(m) > 0
S = (1500, 1760); px = np.zeros((S[1], S[0], 3), float); al = np.zeros((S[1], S[0]), bool); src = np.array(a).astype(float)
def put(poly, dx, dy, clean=False):
    m = mask(poly, a.size); y, x = m.nonzero(); y2, x2 = y + dy, x + dx; ok = (y2 < S[1]) & (x2 < S[0]); c = src[y[ok], x[ok]]
    pink = np.minimum(c[:, 0], c[:, 2]) - c[:, 1] > 55; y2, x2, c = y2[~pink], x2[~pink], c[~pink]; ok = slice(None)   # what is left of the magenta
    if clean: bad = c[:, 1] < c[:, 0] + 8; c[bad] = (34, 120, 84)   # a bit of shirt behind the sleeve
    px[y2[ok], x2[ok]] = c; al[y2[ok], x2[ok]] = True
# The sleeve goes on, out of the screen: plain wool in big pixels, darker on the lower side, with two folds along the arm.
rng = np.random.default_rng(4); B = 10; gy, gx = np.mgrid[0:S[1] // B, 0:S[0] // B] * B; across = (gx - 446) * .72 - (gy - 1080) * .62   # from the lower edge of the arm to the upper one
v = np.clip(across / 260, 0, 1) * .42 + .72 + rng.normal(0, .035, gx.shape); fold = (np.abs(across - 95 - np.sin(gx / 90) * 14) < 8) | (np.abs(across - 190 - np.sin(gx / 120 + 2) * 18) < 7); v = np.where(fold, v * .66, v)
wool = (np.array([36, 132, 92.]) * v[..., None]).repeat(B, 0).repeat(B, 1); wool = np.pad(wool, ((0, S[1] - wool.shape[0]), (0, S[0] - wool.shape[1]), (0, 0)), 'edge')
m = mask([(446, 1080), (478, 1100), (700, 950), (900, 1090), (1500, 1600), (1500, 1760), (1010, 1760), (500, 1150)], S); px[m] = wool[m]; al |= m
put(ARM, 0, 0, True); put(HAND, 0, 0)
px *= (.95, .86, .8); edge = N.binary_dilation(al, iterations=5) & ~al; px[edge] = (52, 24, 30); al |= edge
im = Image.fromarray(np.dstack([px, al * 255.]).clip(0, 255).astype('uint8'), 'RGBA'); b = im.getbbox(); im = im.crop(b); im = im.resize((im.width // 2, im.height // 2), Image.BOX)
im.save('docs/assets/sprites/chapter-4/hand.webp', quality=92, method=6); print(im.size, 'tip', ((284 - b[0]) / 2, (300 - b[1]) / 2))
# Jamie's hand: the same drawing, with his skin and the sleeve of his green jacket. It rubs the mud off the sensor (js/call.js).
q = np.array(im).astype(float); r, g, b2 = q[..., 0], q[..., 1], q[..., 2]; l = r * .3 + g * .59 + b2 * .11; on = q[..., 3] > 0; wool = on & (g > r + 14); skin = on & (r > g + 18) & (r > 110)
for n, (lo, hi) in enumerate(zip((8, 92, 80), (64, 208, 176))): q[..., n] = np.where(wool, lo + (hi - lo) * np.clip((l - 40) / 90, 0, 1), q[..., n])
ramp = [(60, (92, 44, 30)), (120, (176, 104, 66)), (165, (236, 168, 112)), (215, (255, 208, 150))]
for n in range(3): q[..., n] = np.where(skin, np.interp(l, [k for k, _ in ramp], [c[n] for _, c in ramp]), q[..., n])
j = Image.fromarray(q.clip(0, 255).astype('uint8'), 'RGBA').crop((0, 0, 470, 560)); j.save('docs/assets/sprites/chapter-1/jamie-hand.webp', quality=92, method=6)
