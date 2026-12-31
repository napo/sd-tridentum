"""Chapter 4: the view of the whole Castle, one part at a time. From the illustrated visitor map of the Castello del Buonconsiglio, used with permission (see docs/image-sources.md).
Usage: python3 prototypes/castle-view.py VIEW.png"""
import sys
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as N
S = 'docs/assets/sprites/chapter-4/'
i = Image.open(sys.argv[1]).convert('RGBA').resize((1536, 1024), Image.LANCZOS); w = Image.new('RGBA', i.size, 'white'); w.alpha_composite(i); i = w.convert('RGB'); a = np.array(i).astype(int)
white = (a.min(-1) > 236); lab, n = N.label(white); edge = np.unique(np.r_[lab[0], lab[-1], lab[:, 0], lab[:, -1]]); out = np.isin(lab, edge[edge > 0])
solid = ~out; lab, n = N.label(solid); size = np.bincount(lab.ravel()); solid &= size[lab] > 4000
# the pixels of the game: two by two, few colours
px = i.resize((768, 512), Image.LANCZOS).quantize(96, dither=Image.Dither.NONE).convert('RGB').resize((1536, 1024), Image.NEAREST); m = np.array(Image.fromarray((solid * 255).astype('uint8')).resize((768, 512), Image.BOX).resize((1536, 1024), Image.NEAREST)) > 150
rim = m & ~N.binary_erosion(m, iterations=2); c = np.array(px); c[rim] = c[rim] * .35
PARTS = {
    'aquila': [(1463, 392), (1500, 374), (1536, 400), (1536, 552), (1492, 548), (1470, 492)],
    'wall': [(1072, 400), (1100, 374), (1134, 386), (1134, 406), (1470, 416), (1470, 492), (1440, 500), (1420, 540), (1370, 556), (1172, 534), (1106, 484), (1072, 470)],
    'giunta': [(603, 548), (628, 526), (738, 498), (746, 526), (712, 546), (712, 662), (607, 684)],
    'magno': [(606, 476), (700, 436), (838, 440), (846, 414), (985, 380), (1036, 404), (1036, 420), (1072, 420), (1104, 460), (1108, 520), (1034, 544), (976, 554), (956, 638), (870, 640), (748, 662), (712, 640), (712, 546), (746, 526), (738, 498), (620, 520)],
    'castle': [(314, 425), (345, 412), (412, 430), (412, 474), (585, 450), (640, 476), (620, 524), (603, 548), (607, 660), (540, 676), (500, 660), (366, 716), (366, 650), (300, 640), (284, 560), (316, 530)] }
own = np.zeros((1024, 1536), int)
for k, (name, pts) in enumerate(PARTS.items()):
    z = Image.new('L', (1536, 1024)); ImageDraw.Draw(z).polygon(pts, fill=255); own[(np.array(z) > 0) & (own == 0) & m] = k + 1
page = Image.open(S + 'page.webp').convert('RGB'); K, X0, Y0 = .9, 109, -100   # where the view lies on the page of 1600 x 900
def lay(arr, al, name=None):
    im = Image.fromarray(np.dstack([arr, al * 255]).astype('uint8'), 'RGBA').resize((round(1536 * K), round(1024 * K)), Image.LANCZOS); L = Image.new('RGBA', (1600, 900)); L.paste(im, (X0, Y0)); return L
g = c @ [.3, .59, .11]; faint = np.dstack([g * .42 + 128, g * .4 + 112, g * .36 + 84]).clip(0, 255)
base = page.convert('RGBA'); base.alpha_composite(lay(faint, m)); base.convert('RGB').save(S + 'view-faint.webp', quality=86, method=6)
full = page.convert('RGBA'); full.alpha_composite(lay(c, m)); full.convert('RGB').save(S + 'view-full.webp', quality=88, method=6)
for k, name in enumerate(['ground', *PARTS]):
    L = lay(c, own == k if k else m & (own == 0)); b = L.getbbox(); L.crop(b).save(S + f'view-{name}.webp', quality=88, method=6); print(f'"{name}": {list(b)},')
