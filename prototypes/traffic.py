# The vehicles of Torre Verde, cut from the sheets with 5 angles (side, then turning away, then the back). Writes one atlas and prints the table for js/chapter-3.js.
# Usage: traffic.py <folder with 01-CARS-A.png, 02-CARS-B.png, 03-BUS.png, 04-TESLA-BIANCA.png>
import sys, json
from PIL import ImageEnhance
import numpy as np
from PIL import Image
from scipy import ndimage as N
D = sys.argv[1] + '/'; U = 2  # pixels of the atlas for one unit of the world, at scale 1
def cut(i, flip=False, holes=False, hole=70):
    a = np.array(i.convert('RGB')).astype(int); r, g, b = a[..., 0], a[..., 1], a[..., 2]; m = np.minimum(r, b)
    pure = (abs(r - 255) + g + abs(b - 255)) < hole * 2; bg = (m - g > .42 * np.maximum(r, b)) & (abs(r - b) < 130) & (np.maximum(r, b) > 40)
    lab, n = N.label(bg | pure); edge = set(lab[0]) | set(lab[-1]) | set(lab[:, 0]) | set(lab[:, -1]); edge.discard(0); out = np.isin(lab, list(edge)) | (pure if holes else False)  # only two wheels have holes
    keep = ~out; lab, n = N.label(keep, np.ones((3, 3))); size = N.sum(keep, lab, range(1, n + 1)); keep = np.isin(lab, [k + 1 for k in range(n) if size[k] > size.max() * .04])
    spots = N.binary_dilation(pure & ~out, iterations=2)
    if spots.any(): near = N.distance_transform_edt(spots | out, return_indices=True)[1]; a = np.where(spots[..., None], a[near[0], near[1]], a); r, g, b = a[..., 0], a[..., 1], a[..., 2]; m = np.minimum(r, b)
    # the magenta that leaked into the glass and the edges
    spill = np.clip(m - g, 0, None); s = spill > 26; a[..., 0] = np.where(s, g + (r - g) * .42 + 8, r); a[..., 2] = np.where(s, g + (b - g) * .62 + 10, b)
    o = Image.fromarray(np.dstack([a.clip(0, 255), keep * 255]).astype('uint8'), 'RGBA'); o = o.crop(o.getbbox()); return o.transpose(Image.FLIP_LEFT_RIGHT) if flip else o
SHEETS = [('01-CARS-A.png', [0, 625, 1250, 1875, 2412, 3000], [0, 500, 850, 1220, 1600], [('red', 172), ('white', 206), ('estate', 206), ('suv', 200)], {}), ('02-CARS-B.png', [0, 600, 1200, 1800, 2400, 3000], [0, 450, 812, 1200, 1600], [('old', 168), ('van', 230), ('scooter', 82), ('bike', 78)], {('van', 1), ('scooter', 2), ('bike', 2)})]
rows = []
for f, X, Y, names, flips in SHEETS:
    im = Image.open(D + f).convert('RGB')
    if f[1] == '1':  # the lines of the grid run through the cars that are longer than their cell
        p = np.array(im)
        for g in (600, 1200, 1800, 2400): p[:, g - 3:g + 4] = np.where(np.arange(7)[None, :, None] < 4, p[:, g - 4:g - 3], p[:, g + 4:g + 5])
        im = Image.fromarray(p)
    for r, (n, long) in enumerate(names):
        v = [cut(im.crop((X[c] + 4, Y[r] + 4, X[c + 1] - 4, Y[r + 1] - 4)), (n, c) in flips, n in ('bike', 'scooter')) for c in range(5)]; k = long * U / v[0].width
        if n in ('old', 'van', 'scooter', 'bike'):  # same height for all the views
            v = [x.resize((round(x.width * k * v[0].height / x.height * (1 if c == 0 else 1.05)), round(v[0].height * k * (1 if c == 0 else 1.05))), Image.LANCZOS) for c, x in enumerate(v)]
        else: v = [x.resize((round(x.width * k), round(x.height * k)), Image.LANCZOS) for x in v]
        rows.append((n, long, v))
# The bus and the white electric car come from photos, squeezed: back to their real measures, then into pixels. [left, right, width, height, mirrored], in units of the world
def pixels(im, x0, x1, w, h, flip, dark):
    c = cut(im.crop((x0, 40 if dark else 0, x1, im.height)), flip); c.putalpha(c.getchannel('A').point(lambda v: 255 if v > 127 else 0)); q = c.resize((round(w * .6), round(h * .6)), Image.BOX); al = q.getchannel('A').point(lambda v: 255 if v > 120 else 0)
    g = ImageEnhance.Color(ImageEnhance.Contrast(q.convert('RGB')).enhance(1.12)).enhance(1.15).quantize(28, dither=0).convert('RGB'); a = np.array(g).astype(float); m = np.array(al) > 0; edge = m & ~N.binary_erosion(m); a[edge] *= .42; o = Image.fromarray(a.astype('uint8')).convert('RGBA'); o.putalpha(al); return o.resize((w * U, h * U), Image.NEAREST)
im = Image.open(D + '03-BUS.png').convert('RGB'); rows.append(('bus', 440, [pixels(im, *q, False) for q in [(925, 2075, 440, 130, 0), (925, 2075, 424, 134, 0), (2095, 2870, 320, 142, 0), (2900, 3490, 226, 144, 0), (3520, 4000, 112, 140, 0)]]))
for v, (a, b, c, d) in enumerate([(16, 172, 84, 198), (16, 176, 84, 204), (446, 178, 514, 198), (208, 178, 280, 200), (20, 172, 76, 192)]):  # no wordmark
    q = np.array(rows[-1][2][v]); up = q[b - 8:b - 7, a:c] if v > 1 else np.array([248, 246, 250, 255], 'uint8'); z = q[b:d, a:c]; green = (z[..., 1].astype(int) - z[..., 2] > 70); z[~green] = np.broadcast_to(up, z.shape)[~green]; rows[-1][2][v] = Image.fromarray(q)
im = Image.open(D + '04-TESLA-BIANCA.png').convert('RGB'); rows.append(('electric', 206, [pixels(im, *q, True) for q in [(4, 597, 206, 65, 0), (605, 1196, 190, 70, 0), (1205, 1797, 166, 72, 0), (1806, 2397, 106, 72, 1), (2405, 2997, 90, 72, 0)]]))
W = max(sum(x.width + 2 for x in v) for _, _, v in rows); H = sum(max(x.height for x in v) + 2 for _, _, v in rows); A = Image.new('RGBA', (W, H)); y = 0; T = {}
for n, long, v in rows:
    x = 0; T[n] = [long, []]
    for i in v: A.paste(i, (x, y)); T[n][1].append([x, y, i.width, i.height]); x += i.width + 2
    y += max(i.height for i in v) + 2
a = np.array(A).astype(float); a[..., 0] *= .9; a[..., 1] *= .84; a[..., 2] *= .96  # the light of the evening
A = Image.fromarray(a.clip(0, 255).astype('uint8'), 'RGBA'); A.save('docs/assets/sprites/chapter-1/traffic.webp', quality=92, alpha_quality=100); print(json.dumps(T, separators=(',', ':'))); print(A.size)
