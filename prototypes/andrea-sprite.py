# Andrea Borruso, cut from the sheet of the author (3 steps x front, back, left, right). The face is not touched: head and body
# are only scaled to the measures of the other people, and the legs are
# moved, so that he walks (legs together, one step, the other step). Usage: andrea-sprite.py <andrea-borruso-sprite.png>
import sys
import numpy as np
from PIL import Image
from scipy import ndimage as N
im = Image.open(sys.argv[1]).convert('RGB'); W, H = im.size; O = Image.new('RGBA', (384, 800)); K = None
a = np.array(im).astype(int); r, g, b = a[..., 0], a[..., 1], a[..., 2]; bg = (r > 175) & (b > 175) & (g < 110); lab, n = N.label(~bg, np.ones((3, 3))); boxes = [(o, k + 1) for k, o in enumerate(N.find_objects(lab)) if (lab[o] == k + 1).sum() > 9000]
boxes.sort(key=lambda q: q[0][0].start); boxes = [q for i in range(4) for q in sorted(boxes[i * 3:i * 3 + 3], key=lambda q: q[0][1].start)]; assert len(boxes) == 12, len(boxes)
def cell(o, k, row):
    global K
    on = lab[o] == k; c = a[o].copy(); m = np.minimum(c[..., 0], c[..., 2]) - c[..., 1]; rim = (m > 30) & N.binary_dilation(~on, iterations=3, border_value=1); c[..., 0][rim] = c[..., 1][rim] + 10; c[..., 2][rim] = c[..., 1][rim] + 14
    i = Image.fromarray(np.dstack([c, on * 255]).astype('uint8'), 'RGBA'); K = K or 192 / i.height; i = i.resize((round(i.width * K), 192), Image.LANCZOS); return measured(i, 105 if row > 1 else 98)
def measured(i, neck=98):  # the head was half of the body, in the game it is two fifths: head and body are scaled, each as a whole
    al = np.array(i)[..., 3] > 0; s, q = .82, 1.17; head = i.crop((0, 0, i.width, neck)); body = i.crop((0, neck - 2, i.width, 192)); mid = lambda y: (lambda v: (v[0] + v[-1]) / 2)(al[y].nonzero()[0]); m = mid(neck)
    h = head.resize((round(i.width * s), round(neck * s)), Image.LANCZOS); d = body.resize((round(i.width * 1.1), round((194 - neck) * q)), Image.LANCZOS); w = i.width + 24; o = Image.new('RGBA', (w, 192)); c = w / 2; top = 192 - d.height; o.alpha_composite(d, (max(0, round(c - m * 1.1)), top)); o.alpha_composite(h, (max(0, round(c - m * s)), max(0, top - h.height + 3))); return o.crop((o.getbbox()[0], 0, o.getbbox()[2], 192))
def legs(i, mode):  # below the belt
    y = 132; low = i.crop((0, y, i.width, i.height)); x0, _, x1, _ = low.getbbox(); part = low.crop((x0, 0, x1, low.height)); out = i.copy(); out.paste((0, 0, 0, 0), (0, y, i.width, i.height)); cx = (x0 + x1) / 2
    if mode == 'mirror': part = part.transpose(Image.FLIP_LEFT_RIGHT)
    if mode == 'together':  # the two legs slide towards each other, more at the feet
        q = np.array(part); z = np.zeros_like(q); w = part.width; mid = w / 2
        for v in range(part.height):
            s = 1 - .52 * min(1, v / part.height * 1.25)
            for u in range(w):
                t = (u - mid) / s + mid
                if 0 <= t < w - 1: z[v, u] = q[v, int(t)]
        part = Image.fromarray(z)
    out.alpha_composite(part, (round(cx - part.width / 2), y)); return out
for n, (o, k) in enumerate(boxes):
    row, col = divmod(n, 3); i = cell(*boxes[row * 3 + (1 if row > 1 else 0)], row) if col == 0 else cell(o, k, row)
    if row < 2 and col == 2: i = legs(i, 'mirror')
    if row > 1 and col == 0: i = legs(i, 'together')
    al = np.array(i)[..., 3]; head = al[20:90].any(0).nonzero()[0]; f = (head[0] + head[-1]) / 2; O.alpha_composite(i, (max(col * 128, min(col * 128 + 128 - i.width, round(col * 128 + 64 - f))), row * 200 + 7))
O.save('docs/assets/sprites/people/andrea.webp', quality=95, alpha_quality=100)
