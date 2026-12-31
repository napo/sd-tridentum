"""Minos, close to us, for the game of the tail: a part of the drawing of the monument to Dante (by the author, with an image generator), turned to night.
Usage: python3 prototypes/minos.py MONUMENT.png"""
import sys
import numpy as np
from PIL import Image
from scipy import ndimage as N
i = Image.open(sys.argv[1]).convert('RGB').crop((200, 715, 1000, 1165)); a = np.array(i).astype(float); h, w = a.shape[:2]; y, x = np.mgrid[0:h, 0:w]; r, g, b = a[..., 0], a[..., 1], a[..., 2]; rng = np.random.default_rng(3)
lab, n = N.label((b > 195) & (b >= r)); edge = np.unique(np.r_[lab[0], lab[:, 0], lab[:, -1]]); sky = np.isin(lab, edge[edge > 0]); sky = N.binary_closing(sky, iterations=2) | sky; sky = N.binary_dilation(sky, iterations=1)
green = (g > r + 6) & (g > b + 6) & ~sky; stone = (r > b + 12) & ~green & ~sky; trees = ((x < 112) | (x > 694)) & ~stone & ~sky; green |= trees; bronze = ~(sky | green | stone)
o = a * [.42, .44, .74]; o[stone] = (a * [.38, .40, .74])[stone]; gl = a[green] @ [.3, .5, .2]; o[green] = np.stack([gl * .16 + 4, gl * .36 + 8, gl * .36 + 26], 1)
c = a[bronze]; l = c @ [.3, .5, .2]; o[bronze] = np.stack([l * .52 + 6, l * .98 + 12, l * 1.04 + 24], 1)
night = np.stack([18 + y / h * 34, 16 + y / h * 26, 74 + y / h * 62], -1); block = rng.normal(0, 1, (h // 8 + 1, w // 24 + 1)).repeat(8, 0).repeat(24, 1)[:h, :w]; night += block[..., None] * [2, 2, 4]; star = rng.random((h // 2 + 1, w // 2 + 1)).repeat(2, 0).repeat(2, 1)[:h, :w] > .9975; night[star] = [190, 196, 255]; o[sky] = night[sky]
k = np.clip(1 - np.hypot((x / w - .20) / .62, (y / h - 1.05) / 1.0), 0, 1)[..., None] ** 1.3 * .72; k[sky] = 0; o = o * (1 - k) + (o * [2.05, 1.62, .78] + [10, 6, 0]) * k   # the lamp, low on the left
o = Image.fromarray(o.clip(0, 255).astype('uint8')).quantize(160, dither=Image.Dither.NONE).convert('RGB'); o.resize((1600, 900), 0).save('docs/assets/plates/minos.webp', quality=92, method=6)
f = o.crop((358, 68, 418, 128))
for u in (13, 33):   # his eyes are awake
    for v in range(5): f.putpixel((u + v, 38), (255, 206, 84)); f.putpixel((u + v, 39), (255, 170, 60))
f.resize((120, 120), 0).save('docs/assets/sprites/chapter-1/face-minosse.webp', lossless=True); o.crop((340, 60, 440, 140)).resize((1200, 960), 0).save('/tmp/head.png')
