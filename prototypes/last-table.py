"""The ending: the table of Piazza Duomo, its chairs and lanterns, and the table from above. Usage: python3 prototypes/last-table.py FOLDER"""
import sys, numpy as np
from PIL import Image
from scipy import ndimage
D = sys.argv[1]; S = 'docs/assets/sprites/chapter-5/'
import os; os.makedirs(S, exist_ok=True)
def key(n):
    t = np.asarray(Image.open(f'{D}/{n}.png').convert('RGB')).astype(int); m = np.maximum(t[..., 0], t[..., 2]); g = t[..., 1] - m; a = np.where((g > 70) & (t[..., 1] > 150), 0, 255); t[..., 1] = np.where((g > 25) & ndimage.binary_dilation(a == 0, iterations=2), m, t[..., 1]); return Image.fromarray(np.dstack([t, a]).astype('uint8'))
def save(i, n, z): i = i.crop(i.getbbox()); i.resize((round(i.width * z), round(i.height * z)), Image.LANCZOS if z < 1 else 0).save(S + n + '.webp', quality=92, method=6); print(n, i.size)
t = key('01-TABLE'); save(t.crop((0, 0, 1600, 420)), 'table', .8); save(t.crop((0, 420, 1600, 900)), 'table-laid', .8)
c = key('02-CHAIRS'); lab, _ = ndimage.label(np.asarray(c)[:400, :, 3] > 0, np.ones((3, 3))); box = [b for b in ndimage.find_objects(lab) if b[1].stop - b[1].start > 60]
for n, (r, q) in zip(('chair', 'stool', 'folding', 'straw', 'small', 'armchair'), sorted(box, key=lambda b: b[1].start)): save(c.crop((q.start, r.start, q.stop, r.stop)), n, .6)
save(c.crop((0, 420, 1600, 655)), 'lanterns', .8)
Image.open(f'{D}/03-TABLE-FROM-ABOVE.png').convert('RGB').save('docs/assets/plates/table-above.webp', quality=88, method=6)
