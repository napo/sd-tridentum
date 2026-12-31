# The four views from above (by the author, from the terrain model of the Provincia autonoma di Trento, CC0, and the orthophoto of the Comune di Trento, CC BY), turned to the night of 26 June.
# Usage: python3 vigilio-night.py FOLDER_OF_THE_VIEWS OUT_FOLDER
import sys, glob, os, random
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage as nd
SRC, OUT = sys.argv[1:3]
RED = {1: [(40, 215, 75, 110), (385, 362, 62, 62)], 2: [(497, 397, 68, 88), (645, 590, 62, 50)], 3: [(500, 795, 16, 16)]}  # trees that had turned to autumn: it is June
LAMPS = {1: [(620, 340), (800, 385), (690, 520), (760, 560), (740, 660), (720, 760), (690, 860), (640, 960), (590, 1040), (500, 255), (400, 185), (880, 760), (940, 755), (1080, 420), (1290, 440), (560, 440)],
  2: [(250, 60), (255, 150), (180, 280), (370, 270), (270, 330), (480, 235), (650, 235), (740, 370), (820, 440), (835, 540), (900, 620), (760, 660), (770, 760), (700, 870), (640, 940), (590, 1000), (985, 830), (1080, 910), (1130, 715), (1260, 780), (1390, 830), (1230, 260), (930, 920)],
  3: [(615, 690), (640, 760), (605, 620), (560, 640), (660, 850), (720, 800), (850, 880), (880, 960), (950, 1010), (1050, 1060), (400, 665), (260, 685), (100, 700), (760, 655), (900, 635), (1050, 600), (1200, 570), (1350, 530), (410, 380), (420, 270), (480, 150), (520, 60), (1225, 420), (1215, 360), (1300, 280), (460, 460), (610, 560), (300, 830), (480, 825), (1200, 90), (1290, 200)],
  4: [(700, 930), (735, 1010), (770, 1075), (670, 830), (620, 885), (735, 885), (480, 910), (330, 945), (150, 975), (20, 1000), (860, 885), (1010, 855), (1150, 815), (1290, 775), (1390, 740), (670, 780), (640, 710), (460, 650), (380, 560), (375, 440), (400, 330), (450, 240), (560, 210), (430, 90), (1310, 600), (1290, 530), (1340, 370), (1280, 230), (1160, 100), (700, 150), (900, 80), (860, 1060), (560, 700)]}
DARK = {1: [(0, 250, 500, 470), (560, 90, 1467, 400), (830, 280, 990, 600), (800, 590, 1200, 660)], 2: [(0, 330, 340, 520), (0, 440, 1467, 650)], 3: [(400, 230, 1180, 520), (0, 340, 270, 500), (0, 870, 1408, 960), (860, 60, 1200, 300)], 4: [(480, 400, 1220, 680), (0, 560, 240, 720), (850, 200, 1250, 400)]}  # rails and rocks: no windows there
random.seed(26)
for n, f in enumerate(sorted(glob.glob(os.path.join(SRC, "0*.png"))), 1):
    im = Image.open(f).convert("RGB"); a = np.asarray(im).astype(float); H, W = a.shape[:2]; yy, xx = np.mgrid[:H, :W]
    for cx, cy, rx, ry in RED.get(n, []):
        m = (((xx - cx) / rx) ** 2 + ((yy - cy) / ry) ** 2 < 1) & (a[..., 0] > a[..., 1] * 1.25); v = a[..., 0][m]; a[m] = np.stack([v * .34, v * .66, v * .24], -1)
    r, g, b = a[..., 0], a[..., 1], a[..., 2]; lum = a @ [.3, .59, .11]
    water = (b > r * 1.7) & (g > r * 1.5) & (b > 95) if n > 1 else np.zeros((H, W), bool); water = nd.binary_opening(water, iterations=2); lab, k = nd.label(water)
    if k: size = nd.sum(water, lab, range(1, k + 1)); water = np.isin(lab, [i + 1 for i, s in enumerate(size) if s > 9000])
    # moonlight: less colour, blue and violet, dark shadows
    grey = lum[..., None]; c = grey * .42 + a * .58; o = (c / 255) ** 1.12 * np.array([86, 92, 176.]) + np.array([9, 8, 34.])
    o[water] = np.stack([18 + lum[water] * .10, 26 + lum[water] * .22, 84 + lum[water] * .42], -1)
    # windows: small dark spots on a light wall; some are lit
    wall = (lum > 120) & (r > g) & (g > b) & (r - b > 18) & (g > r * .74); near = nd.uniform_filter(wall.astype(float), 21); dark = (lum < 105) & (near > .42); lab, k = nd.label(dark); lit = np.zeros((H, W), bool)
    for i, s in enumerate(nd.find_objects(lab), 1):
        h, w = s[0].stop - s[0].start, s[1].stop - s[1].start
        if 3 <= h <= 24 and 3 <= w <= 20 and h * w * .5 <= (lab[s] == i).sum() and h < w * 3 and w < h * 2.2 and random.random() < .6 and not any(x0 <= s[1].start <= x1 and y0 <= s[0].start <= y1 for x0, y0, x1, y1 in DARK[n]): lit[s] |= lab[s] == i
    o[lit] = [255, 206, 112]; img = Image.fromarray(np.clip(o, 0, 255).astype("uint8")); glow = Image.new("RGB", (W, H)); d = ImageDraw.Draw(glow)
    for y, x in zip(*np.nonzero(lit)):
        if (x + y) % 3 == 0: d.point((x, y), (230, 140, 50))
    q = 1 if n < 3 else .62
    for x, y in LAMPS[n]: R = 34 * q; d.ellipse((x - R, y - R * .7, x + R, y + R * .7), (150, 88, 30))
    if n > 2: x, y = [(1015, 245), (1070, 385)][n - 3]; d.ellipse((x - 44, y - 34, x + 44, y + 34), (120, 88, 44))  # the mausoleum is lit at night
    soft = np.asarray(glow.filter(ImageFilter.GaussianBlur(16 * q))).astype(float) + np.asarray(glow.filter(ImageFilter.GaussianBlur(3))).astype(float) * .35
    base = np.asarray(img).astype(float); tex = .4 + lum[..., None] / 255 * .7; out = np.clip(base + soft * tex, 0, 255).astype("uint8"); img = Image.fromarray(out); d = ImageDraw.Draw(img)
    for x, y in LAMPS[n]: p = 3 if n < 3 else 2; d.rectangle((x - p, y - p, x + p, y + p), (255, 232, 170))
    img.save(os.path.join(OUT, f"vigilio-{n}.webp"), quality=84, method=6)
