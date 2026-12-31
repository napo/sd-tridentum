"""Chapter 4, scene 0: cuts the paper pieces out of the author's sheets and prepares the plates.
Usage: python3 prototypes/paper-castle.py FOLDER_WITH_THE_TEN_IMAGES"""
import sys, os
import numpy as np
from PIL import Image
from scipy import ndimage as N
src, root = sys.argv[1], os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'docs', 'assets')
out = os.path.join(root, 'sprites', 'chapter-4'); os.makedirs(out, exist_ok=True)
K = .5  # the pieces are drawn at about .29 of the sheet: half is enough for dense screens
NAMES = {'04-CASTELVECCHIO': ['old', 'castle'], '05-PALACES': ['magno', 'giunta'], '06-TOWER-AND-WALL': ['gate', 'aquila', 'wall'], '07-GARDEN-AND-SMALL': None}
SMALL = {(43, 115): 'garden', (1615, 25): 'crane', (2016, 69): 'house', (54, 492): 'outer', (48, 928): 'tree', (468, 1026): 'vines', (1101, 1011): 'cloud', (1543, 952): 'mountain'}
for f, names in NAMES.items():
    a = np.array(Image.open(f'{src}/{f}.png').convert('RGB')).astype(int)
    key = (a[..., 0] > 150) & (a[..., 2] > 150) & (a[..., 1] < 110) & (np.abs(a[..., 0] - a[..., 2]) < 90)
    lab, _ = N.label(~key); big = [(s, k + 1) for k, s in enumerate(N.find_objects(lab)) if (lab[s] == k + 1).sum() > 4000]
    big.sort(key=lambda b: b[0][1].start)
    for n, (s, k) in enumerate(big):
        m = N.binary_erosion(N.binary_fill_holes(lab[s] == k) & ~key[s], iterations=2)
        name = names[n] if names else SMALL[min(SMALL, key=lambda p: abs(p[0] - s[1].start) + abs(p[1] - s[0].start))]
        im = Image.fromarray(np.dstack([a[s], m * 255]).astype('uint8'), 'RGBA')
        p = np.array(im).astype(float); p[..., :3] *= p[..., 3:] / 255; h, w = m.shape; size = (round(w * K), round(h * K))
        ch = [np.array(Image.fromarray(p[..., c].astype('float32')).resize(size, Image.LANCZOS)) for c in range(4)]
        al = np.clip(ch[3], 0, 255); rgb = [np.clip(ch[c] / np.maximum(al / 255, .02), 0, 255) for c in range(3)]
        Image.fromarray(np.dstack(rgb + [al]).astype('uint8'), 'RGBA').save(f'{out}/{name}.webp', quality=88, method=6); print(name, size)
# The page, turned so that its lower edge is level.
i = Image.open(f'{src}/03-PAGE.png').convert('RGB').rotate(-4.6, Image.BICUBIC, fillcolor=(46, 25, 14))
i.save(f'{out}/page.webp', quality=86, method=6)
for f, n in (('01-ENTRANCE', 'castle-entrance'), ('02-TICKET', 'castle-ticket')):
    Image.open(f'{src}/{f}.png').convert('RGB').save(f'{root}/plates/{n}.webp', quality=88, method=6)
