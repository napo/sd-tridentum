# The streets at night, for the walk of chapter 3 from the Devil's Palace to the Eagle Fountain and for the run to Piazza Fiera: same pictures as in chapter 1, other light.
# In: docs/assets/plates/road/*.webp and palace-gate.webp. Out: docs/assets/plates/night/*.webp. Run from the root of the repository.
import os
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage as nd
P = "docs/assets/plates/"; os.makedirs(P + "night", exist_ok=True)
# sky: a rough outline, in hundredths of the picture; flag: a blue flag, which is not sky; glass: a door that mirrors the sky; lit: windows with the light on; lamps: x, y, width, height, strength
JOBS = {
    "svolta": dict(sky=[(19, 0), (46, 0), (46, 4), (28, 19), (28, 25), (19, 31)], flag=[(27, 31), (32.2, 32.5), (32, 50), (27, 50)], lit=[(62, 5, 67, 19), (80, 24, 89, 44), (48, 14, 54, 26), (38, 21, 41, 31)], lamps=[(25, 70, 8, 14, .9), (46, 70, 5, 14, .8), (67, 75, 9, 15, 1.2), (88, 76, 10, 15, 1.2), (50, 92, 40, 10, .45)]),
    "belenzani-1": dict(sky=[(48, 0), (81, 0), (78, 8), (73, 22), (72, 36), (66, 47), (61, 47), (59, 38), (54, 31), (54, 11)], flag=[(63, 31), (69.2, 29.5), (69.7, 40), (63.8, 42)], lit=[(25, 18, 30, 31), (37.4, 28, 40, 37), (48, 14, 50.4, 22)], lamps=[(45, 55, 5, 14, .9), (90, 62, 6, 18, .9), (66, 55, 9, 8, .9), (27, 60, 9, 18, .35), (62, 72, 22, 12, .45)]),
    "belenzani-2": dict(sky=[(4, 0), (46, 0), (43, 10), (40, 31), (33, 31), (31, 36), (24, 48), (20, 54), (14, 52), (11, 43), (5, 20)], flag=None, lit=[(65, 14, 70, 30), (78, 2, 86, 23)], lamps=[(8, 66, 10, 14, 1.1), (18, 64, 8, 8, .8), (35, 66, 7, 14, .9), (55, 70, 6, 18, .7), (49, 74, 5, 12, .8), (30, 82, 26, 12, .45)]),
    "belenzani-3": dict(sky=[(22, 0), (56, 0), (52, 16), (51, 30), (44, 26), (41, 22), (37, 30), (30, 31), (31, 24), (30, 12)], flag=[(50.6, 26.5), (54.8, 26.5), (54.8, 36.5), (52.6, 39), (50.6, 37)], glass=(73, 8, 91.5, 60), lit=[(6, 10, 9, 20), (14.5, 12, 18, 22)], lamps=[(64, 30, 5, 12, 1.0), (45, 52, 10, 10, 1.0), (12, 55, 16, 16, .7), (32, 58, 14, 14, .9), (80, 60, 9, 34, .7), (52, 75, 14, 24, .45)]),
    "belenzani-4": dict(sky=[(45, 0), (79, 0), (77, 15), (76, 34), (72, 31), (69, 30), (61, 38), (56, 39), (55, 29), (50, 20), (48, 8)], flag=None, lit=[(2, 14, 7.4, 27), (16, 20, 20.4, 27)], lamps=[(48, 50, 5, 14, .9), (18, 52, 6, 14, .7), (34, 50, 6, 12, 1.0), (58, 56, 14, 12, 1.0), (70, 47, 8, 10, .8), (97, 60, 6, 26, .8), (70, 78, 20, 16, .4)]),
    "palace-gate": dict(src=P + "palace-gate.webp", sky=None, flag=None, lit=[], lamps=[(40, 80, 7, 20, 1.5), (52, 95, 18, 10, .7), (72, 88, 8, 8, .6)]),
    # the way to Piazza Fiera: these pictures have a sunset, and the whole outlined sky becomes night
    "garibaldi": dict(src=P + "walk/duomo-fiera-02.webp", dusk=True, sky=[(39.5, 0), (62, 0), (61, 12), (53, 36), (50.6, 38), (50.4, 17), (49, 13), (48, 17), (47.8, 52), (45, 57), (41, 60), (38.5, 48), (38.5, 26), (40, 13)], flag=None, lit=[], lamps=[(17, 78, 9, 16, 1.4), (45, 70, 8, 10, .9), (31, 74, 6, 10, .8), (60, 88, 24, 12, .5)]),
    "vigilio": dict(src=P + "walk/duomo-fiera-04.webp", dusk=True, sky=[(36.5, 0), (47, 0), (46.8, 14), (46, 25), (40, 26), (38.3, 24), (37, 18)], flag=None, lit=[], lamps=[(18, 72, 10, 20, .9), (79, 60, 9, 22, 1.0), (56, 55, 7, 12, 1.0), (43, 55, 6, 10, .9), (45, 80, 26, 16, .5)]),
    "mazzini-1": dict(src=P + "walk/duomo-fiera-07.webp", dusk=True, sky=[(38.5, 0), (59, 0), (56, 9), (53.5, 28), (50, 36), (47, 35), (45, 33), (42, 21)], flag=None, lit=[], lamps=[(12, 66, 14, 16, 1.2), (70, 58, 12, 14, 1.0), (36, 58, 7, 10, .9), (55, 82, 24, 14, .5)]),
    "mazzini-4": dict(src=P + "walk/duomo-fiera-10.webp", dusk=True, sky=[(29.5, 0), (59, 0), (56, 7), (46, 11), (45, 34), (43, 37), (38, 37), (36, 34), (34, 34), (31, 39), (29.5, 34)], flag=None, lit=[], lamps=[(16, 57, 5, 14, 1.2), (70, 56, 10, 14, 1.0), (80, 60, 8, 20, .8), (36, 50, 7, 9, .8), (35, 80, 24, 16, .45)]),
}
for k, (name, o) in enumerate(JOBS.items()):
    im = Image.open(o.get("src", P + "road/" + name + ".webp")).convert("RGB"); W, H = im.size
    a = np.asarray(im).astype(float) / 255; r, g, b = a[..., 0], a[..., 1], a[..., 2]; yy, xx = np.mgrid[0:H, 0:W]; u, v = xx / W, yy / H; lum = a @ [.3, .59, .11]; rng = np.random.default_rng(26 + k)
    shape = lambda pts: np.asarray((lambda z: (ImageDraw.Draw(z).polygon([(p * W / 100, q * H / 100) for p, q in pts], fill=255), z)[1])(Image.new("L", (W, H)))) > 0
    rect = lambda c: (u * 100 > c[0]) & (v * 100 > c[1]) & (u * 100 < c[2]) & (v * 100 < c[3])
    blue = (b > r + .06) & (b > g + .02) & (lum > .2); sky = np.zeros((H, W), bool)
    if o["sky"]:
        flag = shape(o["flag"]) if o["flag"] else sky; m = shape(o["sky"]) & ~flag & (blue | ((lum > .5) & (b > r - .14))); lab, n = nd.label(m); size = nd.sum(m, lab, range(n + 1)); sky = np.isin(lab, np.where(size > 500)[0]) & m
        if o.get("dusk"): 
            z = shape(o["sky"]); sky = z & (lum > .2); rose = (g < .80 * np.minimum(r, b)) & (lum > .2) & (v < .42) & nd.binary_dilation(z, iterations=34); sky = nd.binary_propagation(sky, mask=sky | rose) # the edges, by colour
        else: sky = nd.binary_propagation(sky, mask=(sky | (blue & (v < .62))) & ~flag)
        holes = nd.binary_fill_holes(sky) & ~sky & ~flag; lab, n = nd.label(holes); size = nd.sum(holes, lab, range(n + 1)); sky |= np.isin(lab, np.where(size < 900)[0]) & holes
        if "glass" in o: sky |= rect(o["glass"]) & (blue | ((lum > .5) & (b > r - .14)))
    out = np.clip(a * ([.44, .42, .74] if o["sky"] and not o.get("dusk") else [.50, .48, .72]) + np.clip(lum - .05, 0, 1)[..., None] * [.03, .03, .10], 0, 1)
    for c in o["lit"]: s = rect(c) & ~sky & ((b > r - .01) | (lum < .3)); out[s] = np.clip((.30 + lum[s][:, None] * .8) * [1.0, .70, .34], 0, 1) # a window with the light on
    for cu, cv, ru, rv, power in o["lamps"]: out = np.clip(out + (np.exp(-(((u * 100 - cu) / ru) ** 2 + ((v * 100 - cv) / rv) ** 2) * 1.6) * power * ~sky)[..., None] * a * [1.0, .66, .32], 0, 1)
    if o["sky"]:
        t = np.clip(v / .5, 0, 1)[..., None]; calm = 0 if o.get("dusk") else 1; dark = np.array([.055, .05, .17]) * (1 - t) + np.array([.17, .13, .36]) * t + ((lum - .5) * .10 * (~blue) * calm)[..., None]
        ys, xs = np.where(sky)
        for i in rng.integers(0, len(ys), 60): dark[ys[i]:ys[i] + 2, xs[i]:xs[i] + 2] += rng.uniform(.3, .8)
        m = (np.asarray(Image.fromarray((sky * 255).astype("uint8")).filter(ImageFilter.GaussianBlur(.6))) / 255)[..., None]; out = out * (1 - m) + np.clip(dark, 0, 1) * m
    Image.fromarray((out * 255).astype("uint8")).save(P + "night/" + name + ".webp", quality=88, method=6)
