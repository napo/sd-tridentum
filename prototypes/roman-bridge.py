# The old bridge of Ponte Alto. 1: the tall view from the gorge, turned to night. 2: the same bridge, small, in the background of the gorge.
# In: the picture by day made by the author from a photo of the Ecomuseo, and the cut-out bridge from a photo by Christian on Mapillary (not in the repository).
# Run from the root of the repository: python3 prototypes/roman-bridge.py day.png bridge.png gorge.webp
import sys
import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage as nd
P = "docs/assets/plates/"
a = np.asarray(Image.open(sys.argv[1]).convert("RGB")).astype(float) / 255; H, W, _ = a.shape; r, g, b = a[..., 0], a[..., 1], a[..., 2]; v, u = np.mgrid[0:H, 0:W]; lum = a @ [.3, .59, .11]; rng = np.random.default_rng(14)
sky = ((b > r + .2) & (lum > .2) & (v < 60)) | ((lum > .8) & (v < 40) & (u < 480) & (u > 380)); a = a * .82 + lum[..., None] * .18
out = np.clip(a * [.35, .35, .62] + np.clip(lum - .5, 0, 1)[..., None] * [.02, .03, .10], 0, 1); leaf = (g > r + .06) & (g > b + .06); out[leaf] *= [.62, .72, .95]
def lamp(cu, cv, ru, rv, p):
    global out; out = np.clip(out + (np.exp(-(((u - cu) / ru) ** 2 + ((v - cv) / rv) ** 2)) * p * ~sky)[..., None] * a * [1, .62, .28], 0, 1)
lamp(560, 250, 170, 130, .9); lamp(330, 150, 120, 110, .7); lamp(520, 110, 190, 90, .30); lamp(800, 900, 190, 220, .18)
water = (b > r + .04) & (v > 1060) & (u < 640); out[water] = np.clip(out[water] * [1.2, 1.35, 1.35], 0, 1)
night = np.array([.08, .07, .24]) * np.ones_like(out); ys, xs = np.where(sky)
for i in rng.integers(0, len(ys), 12): night[ys[i]:ys[i] + 2, xs[i]:xs[i] + 2] += .6
m = (np.asarray(Image.fromarray((sky * 255).astype("uint8")).filter(ImageFilter.GaussianBlur(.6))) / 255)[..., None]; out = out * (1 - m) + np.clip(night, 0, 1) * m
Image.fromarray((np.clip(out, 0, 1) ** .92 * 255).astype("uint8")).save(P + "roman-bridge.webp", quality=88, method=6)
# ---- in the background of the gorge: behind the leaves on the left, the hanging vine and the waterfall
br = Image.open(sys.argv[2]).convert("RGB"); q = np.asarray(br).astype(float); key = (q[..., 0] > 150) & (q[..., 2] > 80) & (q[..., 1] < 70) & (q[..., 2] > q[..., 1] + 50); al = Image.fromarray((~key * 255).astype("uint8")); box = al.getbbox(); br, al = br.crop(box), al.crop(box); w = 268; h = round(w * br.height / br.width); br, al = br.resize((w, h), Image.LANCZOS), al.resize((w, h), Image.LANCZOS)
pl = Image.open(sys.argv[3]).convert("RGB"); p = np.asarray(pl).astype(float) / 255; x0, y0 = 494, 74; s = p[y0:y0 + h, x0:x0 + w]; c = np.asarray(br).astype(float) / 255; k = (np.asarray(al) / 255)[..., None]
yy, xx = np.mgrid[y0:y0 + h, x0:x0 + w]; front = (xx < np.interp(yy, [50, 100, 150, 200], [470, 503, 516, 526])) | (xx > np.interp(yy, [50, 75, 100, 125, 150, 175, 200], [752, 728, 706, 696, 682, 674, 668])) | ((xx > 532) & (xx < 551) & (yy < 104) & (s[..., 1] > s[..., 0] + .04))
c = (c * .45 + (c @ [.3, .59, .11])[..., None] * .55) * [.50, .46, .66] + [.03, .03, .10]; glow = np.exp(-(((xx - 610) / 70) ** 2 + ((yy - 90) / 26) ** 2))[..., None]; c = c + c * glow * [1.2, .7, .2]
k = k * ~front[..., None]; s = s * (1 - k) + np.clip(c, 0, 1) * k; p[y0:y0 + h, x0:x0 + w] = s; Image.fromarray((p * 255).round().astype("uint8")).save(P + "ponte-alto-gorge.webp", quality=92, method=6); print("bridge", w, h)
