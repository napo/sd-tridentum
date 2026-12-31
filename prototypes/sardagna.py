"""Chapter 4, scene 5: the cable car station and the terrace of Sardagna, by day in the pictures of the author, brought to the evening.
Usage: python3 prototypes/sardagna.py FOLDER"""
import sys, numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage
D = sys.argv[1]; P = 'docs/assets/plates/'
def dusk(name, out, horizon, town, n, seed, ridge, haze=1):
    a = np.asarray(Image.open(f'{D}/{name}.webp').convert('RGB').resize((1600, 900))).astype(float) / 255; h, w, _ = a.shape; y = np.arange(h)[:, None, None] / horizon
    rows = np.arange(h)[:, None] < np.interp(np.arange(w), *zip(*[(p * 1.96, q * 1.96 + 20) for p, q in ridge]))[None, :]; sky = ((a[..., 2] > .78) & (a[..., 2] > a[..., 0] + .1) | (a.min(2) > .78)) & rows
    lab, _ = ndimage.label(sky, np.ones((3, 3))); sky = np.isin(lab, np.setdiff1d(np.unique(lab[0]), 0)); sky = ndimage.binary_closing(np.pad(sky, 4, mode='edge'), iterations=2)[4:-4, 4:-4]  # only what touches the top: not the glass, not the walls
    g = np.clip(y, 0, 1); top, low = np.array([.29, .20, .52]), np.array([1.0, .58, .36]); grad = top * (1 - g ** 1.5) + low * g ** 1.5; light = a.mean(2, keepdims=True)
    evening = grad * (.74 + .42 * light); ground = a * np.array([.62, .44, .66]) + np.array([.05, .02, .09]); lit = np.clip(1 - np.abs(y - 1) * 1.1, 0, 1) * .14; ground = ground + lit * np.array([1, .45, .15]) * light
    far = np.clip(1.05 - y, 0, .55) * (a[..., 2:] > a[..., :1]) * haze; ground = ground * (1 - far) + low * np.array([.62, .55, .95]) * far
    o = np.where(sky[..., None] > .5, evening, ground); im = Image.fromarray((np.clip(o, 0, 1) * 255).astype('uint8')); d = ImageDraw.Draw(im); r = np.random.default_rng(seed); glow = Image.new('RGB', im.size); e = ImageDraw.Draw(glow)
    src = a; k = 0
    for _ in range(200000):  # the windows of the town, on the warm colours of roofs and walls
        if k >= n: break
        x, q = int(r.uniform(town[0], town[2])), int(r.uniform(town[1], town[3])); c = src[q, x]
        if c[0] > c[2] + .12 and c[0] > .5 and c[0] > c[1] + .05: s = 3 if q > (town[1] + town[3]) / 2 else 2; d.rectangle((x, q, x + s, q + s), fill=(255, 214, 120)); e.ellipse((x - 5, q - 5, x + 7, q + 7), fill=(120, 70, 20)); k += 1
    b = np.asarray(im).astype(int) + np.asarray(glow.filter(ImageFilter.GaussianBlur(4))).astype(int); Image.fromarray(np.clip(b, 0, 255).astype('uint8')).save(P + out + '.webp', quality=88, method=6)
dusk('01-stazione-funivia-gioco', 'cable-station', 620, (0, 560, 540, 650), 26, 1, ((0, 262), (60, 230), (100, 211), (150, 214), (160, 235), (816, 235)), 0)
dusk('02-terrazza-panorama-gioco', 'terrace', 420, (0, 330, 1300, 780), 420, 2, ((0, 53), (80, 61), (150, 49), (230, 48), (280, 61), (330, 86), (390, 111), (435, 128), (480, 109), (540, 77), (600, 73), (660, 74), (720, 96), (816, 123)))
dusk('03-terrazza-vista-esterna-gioco', 'terrace-far', 380, (0, 360, 900, 880), 170, 3, ((0, 121), (40, 101), (100, 63), (150, 61), (250, 63), (310, 96), (360, 119), (420, 131), (470, 151), (520, 151), (540, 144), (600, 111), (700, 56), (816, 0)))
# The cabin: what one sees from the windows is taken away, and the game puts the real valley there, that moves.
c = Image.open(f'{D}/04-cabina.webp').convert('RGBA').resize((1600, 900)); m = Image.new('L', c.size); d = ImageDraw.Draw(m)
for p in ([(177, 126), (318, 184), (326, 200), (322, 300), (292, 600), (282, 612), (180, 634), (176, 626)], [(526, 197), (902, 197), (917, 212), (917, 532), (902, 547), (526, 547), (511, 532), (511, 212)], [(1000, 219), (1118, 219), (1131, 232), (1131, 548), (1118, 560), (1000, 560), (988, 548), (988, 232)],
          [(1390, 164), (1270, 204), (1264, 216), (1268, 260), (1296, 566), (1306, 580), (1384, 616), (1390, 610)], [(1600, 96), (1452, 144), (1438, 160), (1440, 280), (1450, 596), (1462, 616), (1600, 664)]): d.polygon(p, fill=255)
d.rectangle((788, 90, 820, 850), fill=0); d.rectangle((955, 494, 1160, 522), fill=0)
c.putalpha(m.point(lambda v: 255 - v)); c.save(P + 'cabin.webp', quality=90, method=6)
