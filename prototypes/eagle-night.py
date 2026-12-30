# The corner of the Eagle Fountain at night, for the finale of chapter 3: same picture as in chapter 1, other light.
# In: docs/assets/plates/road/aquila.webp. Out: docs/assets/plates/eagle-night.webp. Run from the root of the repository.
import numpy as np
from PIL import Image, ImageFilter
im = Image.open("docs/assets/plates/road/aquila.webp").convert("RGB"); W, H = im.size
a = np.asarray(im).astype(float) / 255; r, g, b = a[..., 0], a[..., 1], a[..., 2]
yy, xx = np.mgrid[0:H, 0:W]; u, v = xx / W, yy / H
lum = a @ [.3, .59, .11]
# sky: blue or cloud, only in the corner above the street, joined to the top
def flood(mask):
    seed = np.zeros_like(mask); seed[: H // 5, : W // 5] = mask[: H // 5, : W // 5]
    while True:
        n = seed.copy(); n[1:] |= seed[:-1]; n[:-1] |= seed[1:]; n[:, 1:] |= seed[:, :-1]; n[:, :-1] |= seed[:, 1:]; n &= mask
        if (n == seed).all(): return n
        seed = n
blue = (b > r + .06) & (b > g + .02) & (lum > .28); cloud = (lum > .66) & (abs(r - b) < .16)
sky = flood((blue | cloud) & (u < .335) & (v < .47))
flat = np.clip((lum - .05) * 1.05, 0, 1)[..., None]
night = np.clip(a * [.44, .42, .74] + flat * [.03, .03, .10], 0, 1)
top, low = np.array([.055, .05, .17]), np.array([.17, .13, .36]); k = np.clip(v / .45, 0, 1)[..., None]
dark = top * (1 - k) + low * k + ((lum - .5)[..., None] * .10 * (cloud[..., None]))
rng = np.random.default_rng(26); stars = np.zeros((H, W)); s = max(2, W // 640)
for _ in range(70):
    p, q = rng.integers(0, int(W * .3)), rng.integers(0, int(H * .36)); stars[q:q + s, p:p + s] = rng.uniform(.3, .9)
dark = np.clip(dark + stars[..., None], 0, 1)
m = np.asarray(Image.fromarray((sky * 255).astype("uint8")).filter(ImageFilter.GaussianBlur(.6))) / 255; out = night * (1 - m[..., None]) + dark * m[..., None]
# warm light: the shops under the arches, a lamp in the street, the pavement in front
def lamp(cu, cv, ru, rv, power, tint=(1.0, .66, .32)):
    global out
    d = np.exp(-(((u - cu) / ru) ** 2 + ((v - cv) / rv) ** 2) * 1.6)[..., None] * power * (1 - m[..., None]); out = np.clip(out + d * a * np.array(tint), 0, 1)
for l in [(.592, .47, .07, .13, 1.0), (.425, .50, .045, .13, .9), (.80, .47, .09, .12, .45), (.60, .68, .20, .08, .55), (.43, .66, .10, .06, .4), (.49, .45, .06, .22, .35), (.16, .50, .10, .09, .7), (.05, .50, .07, .08, .6)]: lamp(*l)
Image.fromarray((out * 255).astype("uint8")).save("docs/assets/plates/eagle-night.webp", quality=88, method=6)
