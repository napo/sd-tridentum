# Night map: at Ponte Alto the railway does not go under the old bridge. It runs beside it, east of the stream, and crosses via alla Cascata on a bridge of its own, above the road
# (OpenStreetMap, 31 December 2026). The waterfall now flows into the Fersina. Everything is made with pieces of the same picture. Run: python3 prototypes/hill-railway.py old.webp
import sys
import numpy as np
from PIL import Image
from scipy import ndimage as nd
o = np.asarray(Image.open(sys.argv[1]).convert("RGB")).astype(float); H, W, _ = o.shape; yy, xx = np.mgrid[0:H, 0:W].astype(float); p = o.copy()
def along(pts): # for every pixel: distance along the line, signed distance from it
    best = np.full((H, W), 1e9); S = np.zeros((H, W)); D = np.zeros((H, W)); s0 = 0
    for (a, b), (c, d) in zip(pts, pts[1:]):
        L = np.hypot(c - a, d - b); ux, uy = (c - a) / L, (d - b) / L; t = np.clip((xx - a) * ux + (yy - b) * uy, 0, L); q = np.hypot(xx - a - t * ux, yy - b - t * uy); m = q < best; best[m] = q[m]; S[m] = s0 + t[m]; D[m] = ((xx - a) * -uy + (yy - b) * ux)[m]; s0 += L
    return S, D, best
def smooth(pts, n=14): # Catmull-Rom
    P = np.array([pts[0], *pts, pts[-1]], float); out = []
    for i in range(1, len(P) - 2):
        for t in np.arange(n) / n: out.append(tuple(.5 * (2 * P[i] + (P[i + 1] - P[i - 1]) * t + (2 * P[i - 1] - 5 * P[i] + 4 * P[i + 1] - P[i + 2]) * t ** 2 + (3 * P[i] - P[i - 1] - 3 * P[i + 1] + P[i + 2]) * t ** 3)))
    return out + [tuple(P[-2])]
def clone(mask, dx, dy, soft=2.2):
    global p; m = nd.gaussian_filter(mask.astype(float), soft)[..., None]; p = p * (1 - m) + np.roll(o, (-dy, -dx), (0, 1)) * m
def tile(pts, half, a, d, length, fade=0): # a strip of the picture, laid along a line. a: its start, d: its direction
    global p; S, D, q = along(pts); s = S % (2 * length); s = np.where(s > length, 2 * length - s, s); u, v = d; X, Y = a[0] + u * s - v * D, a[1] + v * s + u * D; new = np.stack([nd.map_coordinates(o[..., c], [Y, X], order=1) for c in range(3)], -1); m = (np.clip((half - q) / 1.6 + .5, 0, 1) * (np.clip(S / fade, 0, 1) if fade else 1))[..., None]; p = p * (1 - m) + new * m
near = lambda pts, r: along(pts)[2] < r
# away with the old track under the arch and behind the road, with the foot of the waterfall and the end of the stream that came from nowhere
low = near([(1136, 392), (1200, 332), (1226, 298)], 19); clone(low & (yy > 322), 34, 34); clone(low & (yy <= 324), 14, 46); clone(near([(1226, 298), (1248, 262)], 13) & (yy > 257), 22, 12, 1.4)
clone(near([(1318, 238), (1345, 150), (1364, 108)], 15) & (yy < 244 - (1318 - xx) * .5), 36, 4); clone((xx > 1296) & (xx < 1326) & (yy > 204) & (yy < 232), 62, -6)
clone(near([(1124, 294), (1168, 264)], 15), -42, -26); clone(near([(1268, 336), (1270, 402)], 26) & (yy > 330) & (yy < 397), -52, 8, 2)
# the stream from the foot of the fall, the new track
tile(smooth([(1278, 316), (1250, 330), (1208, 330), (1166, 316), (1130, 306), (1100, 312), (1078, 327)]), 8.5, (966, 331), (1, 0), 96)
rng = np.random.default_rng(7); foam = nd.gaussian_filter(rng.random((H, W)), .9); foot = np.exp(-(((xx - 1274) / 13) ** 2 + ((yy - 318) / 8) ** 2)); m = (foam > .62 - foot * .17) & (foot > .25); p[m] = p[m] * .25 + np.array([200, 228, 248]) * .75
road = o.copy(); rail = smooth([(1118, 399), (1176, 400), (1236, 390), (1292, 364), (1330, 322), (1348, 278), (1354, 228), (1357, 176), (1364, 122), (1380, 76)]); tile(rail, 11, (1203, 320), (.636, -.771), 44, 34)
# its bridge over the road: low walls on both sides, their shadow on the paving
S, D, q = along(rail); at = np.hypot(xx - 1349, yy - 274) < 27
p[at & (q > 9.5) & (q < 14)] = [96, 66, 58]; p[at & (q > 9.5) & (q < 11)] = [168, 120, 82]; sh = at & (D < -14) & (q < 21); p[sh] *= .55; sh = at & (D > 14) & (q < 21); p[sh] *= .55
Image.fromarray(np.clip(p, 0, 255).astype("uint8")).save("docs/assets/plates/hill-night.webp", quality=93, method=6)
# The Vascone of San Dona is not a round pond: a tank with five straight sides and a small building, as on OpenStreetMap.
from PIL import ImageDraw
im = Image.open("docs/assets/plates/hill-night.webp").convert("RGB"); q = np.asarray(im).astype(float); old = np.exp(-np.maximum(0, np.hypot((xx - 488) / 44, (yy - 282) / 24) - 1) * 9)[..., None]; q = q * (1 - old) + np.roll(o, (62, 6), (0, 1)) * old
z = 6; big = Image.new("RGB", (120 * z, 76 * z)); big.paste(Image.fromarray(np.clip(q, 0, 255).astype("uint8")).crop((428, 244, 548, 320)).resize(big.size, Image.NEAREST)); d = ImageDraw.Draw(big); f = lambda L, k=1.0, dy=0: [((60 + (a - 498) * .66 * k) * z, (38 + (b - 478) * .46 * k + dy) * z) for a, b in L]
T = [(463, 435), (555, 463), (528, 525), (466, 505), (450, 470)]; d.polygon(f(T, 1.2, 1.5), fill="#20203c"); d.polygon(f(T, 1.16), fill="#a98a6c"); d.polygon(f(T, 1.0), fill="#1667a8"); rng = np.random.default_rng(3)
water = Image.new("L", big.size); ImageDraw.Draw(water).polygon(f(T, .97), fill=255); wm = np.asarray(water) > 0
for _ in range(70):
    a, b = rng.integers(0, big.size[0]), rng.integers(0, big.size[1])
    if wm[b, a]: d.line([(a, b), (a + rng.integers(6, 20), b)], fill=["#4fb4ea", "#8fd6ff", "#0f4f8c"][rng.integers(3)], width=3)
h = [(17, 36), (28, 31), (28, 41), (17, 47)]; s = lambda L: [(a * z, b * z) for a, b in L]; d.polygon(s([(14, 34), (18, 27), (30, 23), (28, 32)]), fill="#5a3c4c"); d.polygon(s(h), fill="#d9a868"); d.polygon(s([(14, 34), (17, 36), (17, 47), (14, 44)]), fill="#7a5540"); d.rectangle([21 * z, 37 * z, 24 * z, 43 * z], fill="#3a2430")
big = big.resize((120, 76), Image.LANCZOS); g = Image.fromarray(np.clip(q, 0, 255).astype("uint8")); g.paste(big, (428, 244)); g.save("docs/assets/plates/hill-night.webp", quality=93, method=6)
