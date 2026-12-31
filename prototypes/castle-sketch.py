"""End of chapter 3: Alice's quick sketch of the whole Castle, made from our own paper pieces of chapter 4 turned into ink on paper.
The red X on Torre Aquila is drawn by the game. Run from the root of the repository."""
import numpy as np
from PIL import Image
from scipy import ndimage as N
S = 'docs/assets/sprites/chapter-4/'
AT = [('mountain', 700, 520, 1.7), ('wall', 1180, 590, .82), ('aquila', 1385, 630, .8), ('castle', 344, 642, .82), ('magno', 930, 646, .74), ('giunta', 636, 650, .78), ('garden', 1210, 690, .5), ('tree', 1470, 735, .6), ('outer', 780, 778, 1.1)]
C = Image.new('RGBA', (1600, 900), (0, 0, 0, 0))
for n, a, b, z in AT:
    i = Image.open(S + n + '.webp').convert('RGBA'); i = i.resize((round(i.width * z), round(i.height * z)), Image.LANCZOS)
    p = np.array(i); al = p[..., 3] > 120; al = N.binary_erosion(al, iterations=max(2, round(7 * z)))   # without the cream edge of the card
    p[..., 3] = al * 255; C.alpha_composite(Image.fromarray(p), (round(a - i.width / 2), round(b - i.height)))
p = np.array(C).astype(float); al = p[..., 3] > 0; l = np.where(al, p[..., :3] @ [.3, .59, .11], 235); s = N.gaussian_filter(l, 1.3)
edge = np.hypot(N.sobel(s, 0), N.sobel(s, 1)); line = np.clip((edge - 55) / 150, 0, 1); rim = N.binary_dilation(al, iterations=2) & ~al; line[rim] = 1
yy, xx = np.mgrid[0:900, 0:1600]; hatch = ((xx + yy) % 9 < 2) & al & (s < 118); soft = ((xx - yy) % 14 < 2) & al & (s < 160)   # shadows with the pen
ink = np.clip(line * .95 + hatch * .42 + soft * .2, 0, 1); wash = np.where(al, .16 + (1 - s / 255) * .22, 0)
paper = np.array(Image.open(S + 'page.webp').convert('RGB')).astype(float); sepia = np.array([74, 40, 22.]); water = np.array([176, 122, 74.])
o = paper * (1 - wash[..., None]) + water * wash[..., None]; o = o * (1 - ink[..., None]) + sepia * ink[..., None]
Image.fromarray(o.clip(0, 255).astype('uint8')).save(S + 'sketch.webp', quality=86, method=6)
