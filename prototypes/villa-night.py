# Villa Gherta at night, for the walk to Povo. In: the picture by day made by the author (not in the repository). Out: docs/assets/plates/villa-gherta.webp
# Run from the root of the repository: python3 prototypes/villa-night.py picture.png
import sys
import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage as nd
a = np.asarray(Image.open(sys.argv[1]).convert("RGB")).astype(float) / 255; H, W, _ = a.shape; r, g, b = a[..., 0], a[..., 1], a[..., 2]; v, u = np.mgrid[0:H, 0:W]; lum = a @ [.3, .59, .11]; rng = np.random.default_rng(1902)
sky = (b > r + .22) & (b > g + .1) & (lum > .28) & (v < 520) & ((u < 1180) | (v < 260)); lab, n = nd.label(sky); size = nd.sum(sky, lab, range(n + 1)); big = np.isin(lab, np.where(size > 6)[0]) & sky; big &= ~((u > 372 - (v - 295) * .22) & (u < 1240) & (v > 295))
out = np.clip(a * [.34, .37, .68] + np.clip(lum - .5, 0, 1)[..., None] * [.02, .03, .12], 0, 1) # moonlight
green = (g > r + .05) & (g > b + .05); out[green] *= [.75, .82, .95]
def lamp(cu, cv, ru, rv, p):
    global out; out = np.clip(out + (np.exp(-(((u - cu) / ru) ** 2 + ((v - cv) / rv) ** 2)) * p * ~big)[..., None] * a * [1, .66, .3], 0, 1)
lamp(566, 690, 130, 150, 1.0); lamp(560, 850, 330, 80, .55); lamp(600, 545, 130, 90, .6)
pane = (((u > 543) & (u < 612) & (v > 498) & (v < 582)) | ((u > 636) & (u < 664) & (v > 498) & (v < 582))) & ~((r > b + .25) & (g < .45)) # the veranda over the door, with the light on
out[pane] = np.clip((.34 + lum[pane][:, None] * .75) * [1, .74, .38], 0, 1)
t = np.clip(v / 480, 0, 1)[..., None]; dark = np.array([.05, .05, .17]) * (1 - t) + np.array([.17, .14, .38]) * t; ys, xs = np.where(big)
for i in rng.integers(0, len(ys), 70): dark[ys[i]:ys[i] + 2, xs[i]:xs[i] + 2] += rng.uniform(.3, .8)
soft = Image.fromarray((nd.binary_dilation(big, iterations=1) * 255).astype("uint8")).filter(ImageFilter.GaussianBlur(.6)); m = (np.asarray(soft) / 255)[..., None]; out = out * (1 - m) + np.clip(dark, 0, 1) * m
im = Image.fromarray((out * 255).astype("uint8"))
im.save("docs/assets/plates/villa-gherta.webp", quality=88, method=6)
