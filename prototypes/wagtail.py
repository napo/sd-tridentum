"""The grey wagtail (ballerina gialla) of Ponte Alto, drawn by hand in small pixels: 4 x 2 cells of 64 x 48, looking left.
Row 1: standing, the tail goes up and down. Row 2: flying. Run from the root of the repository."""
import math
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as N
GREY, SLATE, YEL, LEMON, BLACK, WHITE, LEG = (122, 132, 150), (88, 97, 118), (242, 200, 40), (255, 228, 96), (30, 28, 40), (240, 240, 236), (196, 140, 110)
S = Image.new('RGBA', (256, 96))
def cell(fly, k):
    i = Image.new('RGBA', (64, 48)); d = ImageDraw.Draw(i)
    if not fly:
        a = [.02, .2, .38, .2][k]; cx, cy = 26, 27 + (k == 2)
        tail = lambda r, w, c: d.polygon([(cx + 8, cy - 1 - w), (cx + 8 + r * math.cos(a), cy + r * math.sin(a) - w), (cx + 8 + r * math.cos(a), cy + r * math.sin(a) + w), (cx + 8, cy + 1 + w)], fill=c)
        tail(27, 2, BLACK); d.line([(cx + 9, cy + 2), (cx + 8 + 26 * math.cos(a), cy + 2 + 26 * math.sin(a))], fill=WHITE)
        d.line([(25, cy + 6), (24, 42)], fill=LEG, width=1); d.line([(29, cy + 6), (30, 42)], fill=LEG, width=1); d.line([(21, 42), (26, 42)], fill=LEG); d.line([(28, 42), (33, 42)], fill=LEG)
        d.ellipse((cx - 11, cy - 7, cx + 12, cy + 7), fill=GREY); d.polygon([(cx - 11, cy - 1), (cx - 9, cy + 5), (cx - 2, cy + 8), (cx + 8, cy + 7), (cx + 14, cy + 2), (cx + 2, cy + 3)], fill=YEL); d.line([(cx - 8, cy + 3), (cx + 3, cy + 6)], fill=LEMON, width=2)
        d.polygon([(cx - 3, cy - 3), (cx + 6, cy - 3), (cx + 16, cy + 2), (cx + 4, cy + 3)], fill=BLACK); d.line([(cx - 1, cy - 1), (cx + 9, cy + 1)], fill=SLATE)
        hx, hy = cx - 11, cy - 8
    else:
        cx, cy = 28, 26; d.polygon([(cx + 8, cy - 2), (cx + 33, cy + 1), (cx + 33, cy + 4), (cx + 8, cy + 3)], fill=BLACK); d.line([(cx + 10, cy + 3), (cx + 32, cy + 4)], fill=WHITE)
        up = [-17, -6, 11, -2][k]; far = [(cx - 5, cy - 3), (cx + 3, cy - 3 + up * .9), (cx + 9, cy - 3 + up), (cx + 8, cy - 1)]; d.polygon(far, fill=SLATE)
        d.ellipse((cx - 13, cy - 6, cx + 12, cy + 6), fill=GREY); d.polygon([(cx - 13, cy), (cx - 9, cy + 5), (cx, cy + 7), (cx + 13, cy + 2), (cx, cy + 2)], fill=YEL); d.line([(cx - 8, cy + 4), (cx + 4, cy + 5)], fill=LEMON, width=2)
        d.polygon([(cx - 7, cy - 2), (cx + 6, cy - 2 + up), (cx + 14, cy - 1 + up * .9), (cx + 6, cy + 1)], fill=BLACK); d.line([(cx - 3, cy - 1), (cx + 8, cy - 1 + up * .75)], fill=WHITE)
        hx, hy = cx - 14, cy - 4
    d.ellipse((hx - 5, hy - 5, hx + 6, hy + 5), fill=GREY); d.ellipse((hx - 4, hy + 1, hx + 3, hy + 6), fill=BLACK); d.line([(hx - 4, hy - 3), (hx + 4, hy - 3)], fill=WHITE); d.rectangle((hx - 2, hy - 1, hx - 1, hy), fill=(12, 10, 20)); d.line([(hx - 4, hy + 1), (hx + 3, hy + 2)], fill=WHITE); d.polygon([(hx - 5, hy - 1), (hx - 11, hy + 1), (hx - 5, hy + 1)], fill=BLACK)
    a = np.array(i); m = a[..., 3] > 0; r = N.binary_dilation(m) & ~m; a[r] = (22, 18, 36, 255); return Image.fromarray(a)
for r in (0, 1):
    for k in range(4): S.paste(cell(r, k), (k * 64, r * 48))
S.save('docs/assets/sprites/chapter-1/bird-wagtail.webp', lossless=True)
