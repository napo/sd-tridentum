"""Chapter 4: the walkway, the room of the Months, the door of Torre Verde, the room of March, the things in the wind.
Usage: python3 prototypes/torre-aquila.py FOLDER MONTHS.png   (the pictures of the kit sd-tridentum-torre-aquila; the sheet of the eleven frescoes, 4 x 3, public domain)
The frescoes are never redrawn: they are only cut and made smaller, and put in the three empty panels of the room."""
import sys, numpy as np
from PIL import Image
from scipy import ndimage
D, M = sys.argv[1:3]; P = 'docs/assets/plates/'; S = 'docs/assets/sprites/chapter-4/'
op = lambda n: Image.open(f'{D}/{n}.png').convert('RGB')
op('01-WALKWAY').save(P + 'castle-walkway.webp', quality=88, method=6)
op('04-THE-ROOM-OF-MARCH').save(P + 'march-room.webp', quality=88, method=6)
op('03-DOOR-OPEN').save(P + 'verde-door-open.webp', quality=88, method=6)
Image.open('docs/assets/torre-verde-door.webp').convert('RGB').resize((1600, 900), Image.LANCZOS).save(P + 'verde-door.webp', quality=88, method=6)
sheet = Image.open(M).convert('RGB'); u = sheet.width // 4
def month(n): x, y = n % 4 * u, n // 4 * u; e = round(u * .031); return sheet.crop((x + e, y + e, x + u - e, y + u - e))
room = op('02-ROOM-OF-THE-MONTHS')
for n, x in ((3, 410), (4, 800), (5, 1190)):  # April, May, June: the wall after the empty corner
    w, h = 371, 414; m = month(n); c = round(m.width * w / h); room.paste(m.crop(((m.width - c) // 2, 0, (m.width + c) // 2, m.height)).resize((w, h), Image.LANCZOS), (x, 130))
a = np.asarray(room).copy(); k = (a[..., 0] > 190) & (a[..., 1] < 90) & (a[..., 2] > 190); a[k] = (92, 60, 44); Image.fromarray(a).save(P + 'months-room.webp', quality=90, method=6)  # what is left of the magenta, along the edges
for n, name in ((0, 'gen'), (6, 'lug'), (9, 'ott'), (11, 'dic')): month(n).resize((600, 600), Image.LANCZOS).save(S + f'month-{name}.webp', quality=88, method=6)
room.crop((90, 150, 380, 420)).save(S + 'month-mar.webp', quality=88, method=6)  # only plaster
t = np.asarray(op('05-THINGS-IN-THE-WIND')).astype(int); g = t[..., 1] - np.maximum(t[..., 0], t[..., 2]); al = np.where(g > 60, 0, 255).astype('uint8'); t[..., 1] = np.where(g > 0, np.maximum(t[..., 0], t[..., 2]), t[..., 1])
t = Image.fromarray(np.dstack([t.astype('uint8'), al]))
lab, _ = ndimage.label(np.asarray(t)[..., 3] > 0, np.ones((3, 3))); box = ndimage.find_objects(lab)
for i, n in enumerate(('umbrella-shut', 'umbrella', 'umbrella-flip', 'kite', 'hat', 'scarf', 'paper', 'lantern')):  # each thing with the pieces that are near its middle
    q = np.asarray(t).copy(); own = [k + 1 for k, (r, c) in enumerate(box) if (r.start + r.stop) // 2 // 520 == i // 4 and min(3, ((c.start + c.stop) // 2) // 400) == i % 4]; q[~np.isin(lab, own)] = 0
    c = Image.fromarray(q); c = c.crop(c.getbbox()); c.thumbnail((260, 260), Image.NEAREST); c.save(S + n + '.webp', lossless=True)
w = Image.open(P + 'castle-entrance.webp').convert('RGB').crop((0, 284, 250, 900)); W = Image.new('RGB', (500, 616)); W.paste(w, (0, 0)); W.paste(w.transpose(Image.FLIP_LEFT_RIGHT), (250, 0)); W.save(S + 'long-wall.webp', quality=88, method=6)  # the wall of the Castle, that never ends
