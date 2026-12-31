"""Chapter 4: March and the attendant, from the author's sheets on magenta.
Usage: python3 prototypes/march-attendant.py FOLDER"""
import sys, os
import numpy as np
from PIL import Image
from scipy import ndimage as N
src, S = sys.argv[1], os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'docs', 'assets', 'sprites')
RAMP = [(0, (52, 26, 22)), (70, (112, 62, 44)), (125, (188, 124, 88)), (165, (226, 168, 128)), (215, (246, 208, 172)), (255, (255, 236, 212))]
def cut(f):
    a = np.array(Image.open(f'{src}/{f}.png').convert('RGB')).astype(float); r, g, b = a[..., 0], a[..., 1], a[..., 2]
    back = (np.minimum(r, b) - g > 105) & (np.abs(r - b) < 90); solid = ~back; edge = solid & N.binary_dilation(back, iterations=3)
    sp = np.where(edge, np.clip(np.minimum(r, b) - g - 6, 0, None), 0); a[..., 0] -= sp; a[..., 2] -= sp
    lab, n = N.label(solid); size = np.bincount(lab.ravel()); solid &= size[lab] > 60
    return np.dstack([a, solid * 255.])
def small(p, size):
    p = p.copy(); p[..., :3] *= p[..., 3:] / 255; c = [np.asarray(Image.fromarray(p[..., i].astype('float32')).resize(size, Image.BOX)) for i in range(4)]; al = c[3]
    return Image.fromarray(np.clip(np.dstack([*[np.where(al > 8, v * 255 / np.maximum(al, 1), 0) for v in c[:3]], np.where(al > 120, 255, 0)]), 0, 255).astype('uint8'), 'RGBA')
def tan(a):
    """The mustard skin of the walking sheet becomes the warm skin of the portraits. The cream shirt is lighter, the notebook is redder."""
    r, g, b = a[..., 0], a[..., 1], a[..., 2]; mx, mn = a[..., :3].max(-1), a[..., :3].min(-1); sat = (mx - mn) / np.maximum(mx, 1); hue = (g - b) / np.maximum(r - b, 1)
    m = (a[..., 3] > 0) & (r >= g) & (g > b) & (sat > .36) & (hue > .5) & (mx > 60); l = r * .3 + g * .59 + b * .11; o = a.copy(); y = np.zeros(m.shape, bool)
    for q in range(4): t = q * 600; y[t:t + 205] = y[t + 370:t + 440] = y[t + 540:t + 600] = True   # head, hands, ankles: not the shirt, not the keys
    m &= y
    for c in range(3): o[..., c] = np.where(m, np.interp(l, [p for p, _ in RAMP], [v[c] for _, v in RAMP]), o[..., c])
    return o
def walk(f, name, fix=lambda a: a):
    a = fix(cut(f)); W = Image.new('RGBA', (384, 800))
    for q in range(12):
        x, y = q % 3 * 480, q // 3 * 600; c = a[y:y + 600, x:x + 480]; al = c[..., 3] > 0; rows = al.any(1).nonzero()[0]; cols = al[:150 + rows[0]].any(0).nonzero()[0]; mid = (cols[0] + cols[-1]) / 2
        j = small(c, (160, 200)); foot = round((rows[-1] + 1) / 3); cell = Image.new('RGBA', (128, 200)); cell.paste(j, (round(64 - mid / 3), 199 - foot)); W.paste(cell, (q % 3 * 128, q // 3 * 200)); print(name, q, rows[0], rows[-1])
    W.save(f'{S}/people/{name}.webp', lossless=True)
def talk(f, name, gain=(1, 1, 1), box=(0, 70, 580, 650)):
    a = cut(f); a[..., :3] *= gain; small(a, (1160, 1050)).save(f'{S}/chapter-1/{name}-talk.webp', quality=90, method=6)
    x0, y0, x1, y1 = box; small(a[y0:y1, x0:x1], (120, 120)).save(f'{S}/chapter-1/face-{name}.webp', lossless=True)
walk('01-MARCH-WALK', 'march'); walk('04-ATTENDANT-WALK', 'custode', tan); talk('03-MARCH-FACES', 'march'); talk('05-ATTENDANT-FACES', 'custode', (.95, .86, .8))
a = cut('02-MARCH-RUN'); small(a, (960, 200)).save(f'{S}/chapter-1/march-run.webp', lossless=True)
