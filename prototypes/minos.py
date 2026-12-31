"""Minos, the statue below Dante, for the game of the tail: from the images of the author, made with an image generator from the photograph
by Niccolo Caranti (CC BY-SA 3.0). Usage: python3 prototypes/minos.py FOLDER"""
import sys
import numpy as np
from PIL import Image
D = sys.argv[1] + '/'
def tone(a):   # brighter and more violet, like the square at night
    a = a.astype(float) / 255; a = a ** .62 * 1.02; g = a.mean(-1, keepdims=True); a = g + (a - g) * 1.35; return (a * [.92, .92, 1.16] * 255 + [2, 0, 10]).clip(0, 255).astype('uint8')
def lamp(p):   # the lamp of the square, low on the left, as in dante-night
    h, w = p.shape[:2]; y, x = np.mgrid[0:h, 0:w]; k = np.clip(1 - np.hypot((x / w - .30) / .52, (y / h - 1.02) / .95), 0, 1)[..., None] ** 1.1 * .85; return (p * (1 - k) + p * [1.75, 1.12, .52] * k).clip(0, 255).astype('uint8')
for n, name in enumerate(['01-MINOS-STATUE', '02-MINOS-AWAKE', '03-MINOS-SPEAKS', '04-MINOS-GROWLS']):
    i = Image.open(D + name + '.png').convert('RGB')
    small = Image.fromarray(lamp(tone(np.array(i.resize((800, 450), Image.LANCZOS)))))
    p = np.array(small.quantize(200, dither=Image.Dither.NONE).convert('RGB'))
    if n == 0: base = p; Image.fromarray(p).resize((1600, 900), 0).save('docs/assets/plates/minos.webp', quality=88, method=6); continue
    boxes = [(560, 40, 900, 330)] + ([(1040, 540, 1360, 840)] if n > 1 else [])   # only the head, the hand and the dragon change
    for k, b in enumerate(boxes):
        c = Image.fromarray(p[b[1] // 2:b[3] // 2, b[0] // 2:b[2] // 2]); w, h = c.size; m = np.minimum.outer(np.minimum(np.arange(h), np.arange(h)[::-1]), np.minimum(np.arange(w), np.arange(w)[::-1])).clip(0, 10) / 10
        o = np.dstack([np.array(c), (m * 255).astype('uint8')]); Image.fromarray(o, 'RGBA').resize((w * 2, h * 2), 0).save(f'docs/assets/sprites/chapter-2/minos-{["", "awake", "speaks", "growls"][n]}{"-dragon" if k else ""}.webp', quality=88, method=6)
i = Image.open(D + '05-MINOS-FACES.png').convert('RGB'); a = np.array(i).astype(int); al = ~((a[..., 1] > a[..., 0] + 40) & (a[..., 1] > a[..., 2] + 40)); cols = np.where(al.sum(0) > 4)[0]; runs = np.split(cols, np.where(np.diff(cols) > 8)[0] + 1); runs = [r for r in runs if len(r) > 100]; print([(r[0], r[-1]) for r in runs])
sheet = Image.new('RGBA', (360, 120))
for k, r in enumerate(runs[:3]):
    rows = np.where(al[:, r[0]:r[-1]].sum(1) > 4)[0]; y0, y1 = rows[0], rows[-1]; x0, x1 = r[0], r[-1]; s = max(x1 - x0, y1 - y0); q = np.dstack([tone(a.clip(0, 255).astype('uint8')) if 0 else a.astype('uint8'), al * 255]).astype('uint8')[y0:y0 + s, x0:x0 + s]
    f = np.array(Image.fromarray(q, 'RGBA').resize((60, 60), Image.BOX)); f[..., 3] = (f[..., 3] > 128) * 255; c = f[..., :3].astype(float); g = c.mean(-1, keepdims=True); f[..., :3] = ((c * .5 + g * .5) * [.78, 1.12, 1.10] * 1.1).clip(0, 255); eye = (c[..., 0] > c[..., 2] + 70); f[eye, :3] = (255, 206, 84); sheet.paste(Image.fromarray(f, 'RGBA').resize((120, 120), 0), (k * 120, 0))
sheet.crop((0, 0, 120, 120)).save('docs/assets/sprites/chapter-1/face-minosse.webp', lossless=True); sheet.save('/tmp/faces.png')
