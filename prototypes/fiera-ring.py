# Piazza Fiera and the ring of the Disfida, in two pieces: the empty square, and the ring on a transparent background.
# and the pot of the polenta, four moments of it. The ring is the first version of the picture, where the pot was small and the benches behind it can be seen.
# Usage: fiera-ring.py <folder with piazza-fiera-pulita.png and cerchio-disfida-sprite.png, 1600 x 900> <folder with pentolone-animato-sheet.png> [preview]
import sys, json
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as N
D = sys.argv[1] + '/'; S = 'docs/assets/sprites/chapter-1/'
square = Image.open(D + 'piazza-fiera-pulita.png').convert('RGB'); square.save('docs/assets/plates/piazza-fiera-clean.webp', quality=88)
a = np.array(Image.open(D + 'cerchio-disfida-sprite.png').convert('RGB')).astype(float); r, g, b = a[..., 0], a[..., 1], a[..., 2]; H, W = r.shape
gone = (r > 185) & (b > 185) & (g < 95); keep = ~gone; yy, xx = np.mgrid[:H, :W]
# paving or wood: the paving is violet, the wood has little blue
stone = keep & (b > r * .52) & (r > 60) & (yy > 505) & (((xx - 802) / 300.) ** 2 + ((yy - 585) / 72.) ** 2 < 1.0)
edge = keep & ~stone & (np.minimum(r, b) - g > 18); b[edge] = np.minimum(b, g * .95 + 6)[edge]; r[edge] = np.minimum(r, g * 1.7 + 18)[edge]  # the magenta that leaked into the edges
q = np.array(square).astype(float); near = q[540:650, 460:1140].reshape(-1, 3); mine = a[stone]
for c in range(3): a[..., c][stone] = (a[..., c][stone] - mine[:, c].mean()) / mine[:, c].std() * near[:, c].std() * .95 + near[:, c].mean()
still = keep & ~stone & (np.minimum(r, b) - g > 18) | (stone & (b > g * 1.32)); b[still] = np.minimum(b, g * 1.3)[still]; r[still] = np.minimum(r, g * 1.55)[still]
wood = keep & ~stone; a[wood] *= (.9, .92, .98)  # the light of the evening
# the pot is another sprite of the game: under it, the paving from the same ring, on the other side of the centre
x0, x1, y0, y1 = 750, 846, 500, 572; a[545:y1, x0:x1] = a[545:y1, x0 - 110:x1 - 110]; keep[545:y1, x0:x1] = True; wood[y0:y1, x0:x1] = False
rail = slice(y0, 545); a[rail, x0:x1] = a[rail, x0 + 100:x1 + 100]; keep[rail, x0:x1] = keep[rail, x0 + 100:x1 + 100]
soft = np.where(keep, 255, 0).astype(float); rim = N.binary_dilation(~keep, iterations=1) & stone; soft[rim] = 150
full = Image.fromarray(np.dstack([a.clip(0, 255), soft]).astype('uint8'), 'RGBA')
def piece(poly):  # the benches in front: only wood
    m = Image.new('L', (W, H), 0); ImageDraw.Draw(m).polygon(poly, fill=255); return (np.array(m) > 0) & keep & (wood | ~stone)
left = piece([(430, 588), (560, 560), (596, 562), (732, 600), (732, 660), (430, 660)]); right = piece([(862, 600), (990, 562), (1040, 548), (1175, 560), (1175, 660), (862, 660)]); out = {}
for n, m in (('left', left), ('right', right), ('back', ~(left | right))):
    p = np.array(full); p[..., 3] = np.where(m, p[..., 3], 0); i = Image.fromarray(p, 'RGBA'); box = i.getbbox(); i.crop(box).save(S + 'fiera-ring-' + n + '.webp', quality=90, alpha_quality=100); out[n] = [round(v * .6, 1) for v in (box[0], box[1], box[2] - box[0], box[3] - box[1])]
print(json.dumps(out))
# the pot: four frames in a row, the feet on the lower edge, the middle leg in the middle; the steam is half transparent
sheet = np.array(Image.open(sys.argv[2] + '/pentolone-animato-sheet.png').convert('RGB')).astype(float); w = sheet.shape[1] // 4; frames = []
for n in range(4):
    # the frames are not in the middle of their cell: they are found by the empty columns between them
    r, g, b = sheet[..., 0], sheet[..., 1], sheet[..., 2]; there = ~((r > 185) & (b > 185) & (g < 95)); lab, k = N.label(N.binary_dilation(there.any(0), iterations=6)); s = N.find_objects(lab)[n][0]; c = sheet[:, s].copy(); on = there[:, s]
    r, g, b = c[..., 0], c[..., 1], c[..., 2]; steam = on & (b > g) & (np.minimum(r, b) > 150) & (g > 90); al = np.where(on, 255., 0); al[steam] = 120; c[steam] = (255, 240, 236); leak = on & ~steam & (np.minimum(r, b) - g > 14); c[..., 2][leak] = np.minimum(b, g * .95)[leak]; ys = np.where(on.any(1))[0]; foot = ys.max(); low = on[foot - 10:foot + 1].any(0).nonzero()[0]; frames.append((np.dstack([c, al]).clip(0, 255).astype('uint8'), foot, (low.min() + low.max()) // 2))
cell = 260, 300; O = Image.new('RGBA', (cell[0] * 4, cell[1]))
for n, (p, foot, mid) in enumerate(frames): O.alpha_composite(Image.fromarray(p[max(0, foot - 298):foot + 1], 'RGBA'), (n * cell[0] + 118 - mid, 299 - min(foot, 298))) if 118 - mid >= 0 else O.alpha_composite(Image.fromarray(p[max(0, foot - 298):foot + 1, mid - 118:], 'RGBA'), (n * cell[0], 299 - min(foot, 298)))
O.save(S + 'pot-boiling.webp', quality=92, alpha_quality=100); print([(f[0].shape, f[1], f[2]) for f in frames])
square = square.convert('RGBA'); square.alpha_composite(full); square.convert('RGB').crop((380, 380, 1220, 700)).resize((1470, 560)).save(sys.argv[3] if len(sys.argv) > 3 else '/tmp/ring.png')
