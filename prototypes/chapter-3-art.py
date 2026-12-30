# Cuts out the pictures of chapter 3. Usage: python3 chapter-3-art.py <folder of the pictures> <docs/assets> <water house, cut out> <evening plate>
import sys, numpy as np
from PIL import Image
import scipy.ndimage as nd
I, D, HOUSE, EVE = sys.argv[1:5]; S = D + '/sprites/chapter-1/'; Q = D + '/sprites/people/'
def cut(path):
    a = np.array(Image.open(path).convert('RGB')).astype(int); r, g, b = a[..., 0], a[..., 1], a[..., 2]; m = np.minimum(r, b) - g
    s = ~((m > 110) & (abs(r - b) < 90)); l, n = nd.label(s); z = nd.sum(s, l, range(1, n + 1)); s = np.isin(l, [i + 1 for i, v in enumerate(z) if v > 250]); s = nd.binary_erosion(s, iterations=1)
    e = s & ~nd.binary_erosion(s, iterations=4) & (m > 25); k = a.min(-1); a[e] = np.stack([k, k, np.minimum(255, k + 14)], -1)[e]
    return Image.fromarray(np.dstack([a, s * 255]).clip(0, 255).astype('uint8'), 'RGBA')
def small(i, w): i = i.crop(i.getbbox()); return i.resize((w, round(i.height * w / i.width)), Image.LANCZOS)
def hard(i): q = np.array(i); q[..., 3] = (q[..., 3] > 128) * 255; return Image.fromarray(q)
def split(s, axis, gap=20): v = np.where(s.any(axis))[0]; return [(p[0], p[-1] + 1) for p in np.split(v, np.where(np.diff(v) > gap)[0] + 1)]
# the manager: columns are directions, rows are steps; the head becomes as big as those of the others
i = cut(I + '/02-MANAGER.png'); al = np.array(i)[..., 3] > 0; R, C = split(al, 1), split(al, 0); assert (len(R), len(C)) == (3, 4), (len(R), len(C)); out = Image.new('RGBA', (384, 800)); Z = 1.3
for d, (x0, x1) in enumerate(C):
    for f, (y0, y1) in enumerate(R):
        c = i.crop((x0, y0, x1, y1)); c = c.crop(c.getbbox()); k = 192 / max(b - a for a, b in R); c = hard(c.resize((round(c.width * k), round(c.height * k)), Image.LANCZOS)); w = (np.array(c)[..., 3] > 0).sum(1); n = 38 + int(np.argmin(w[38:62]))
        head = c.crop((0, 0, c.width, n + 1)); hx = head.getbbox(); head = head.crop(hx); H = hard(head.resize((round(head.width * Z), round(head.height * Z)), Image.LANCZOS)); body = c.crop((0, n - 1, c.width, c.height)); bh = 193 - H.height; b = hard(body.resize((min(126, round(body.width * bh / body.height * 1.06)), bh), Image.LANCZOS))
        by = 197 - bh; bx = 64 - b.width // 2; px = round(bx + ((hx[0] + hx[2]) / 2) * b.width / c.width - H.width / 2); o = Image.new('RGBA', (128, 200)); o.paste(b, (bx, by), b); o.paste(H, (max(0, min(128 - H.width, px)), max(0, by - H.height + 3)), H); out.paste(o, (f * 128, d * 200))
out.save(Q + 'direttrice.webp', lossless=True)
# the talking faces: 4 x 2 cells of 290 x 525
for src, name in (('03-MANAGER-FACES', 'direttrice'), ('04-MAGNATE-FACES', 'magnate')):
    i = cut(I + '/' + src + '.png'); al = np.array(i)[..., 3] > 0; out = Image.new('RGBA', (1160, 1050)); R, C = split(al, 1), split(al, 0, 6); assert (len(R), len(C)) == (2, 4), (src, len(R), len(C))
    for r, (y0, y1) in enumerate(R):
        for c, (x0, x1) in enumerate(C):
            q = i.crop((x0, y0, x1, y1)); k = 288 / max(b - a for a, b in C); q = q.resize((round(q.width * k), round(q.height * k)), Image.LANCZOS); out.alpha_composite(q, (c * 290 + (290 - q.width) // 2, r * 525 + 525 - q.height))
            if r == c == 0: h = q.crop((0, 0, q.width, round(q.height * .66))); s = max(h.size); t = Image.new('RGBA', (s, s)); t.alpha_composite(h, ((s - h.width) // 2, s - h.height)); t.resize((120, 120), Image.LANCZOS).save(S + 'face-' + name + '.webp', quality=92)
    out.save(S + name + '-talk.webp', quality=90)
st = small(cut(I + '/05-STAND.png'), 1000); st.save(S + 'water-stand.webp', quality=90); st.crop((0, 400, 1000, st.height)).save(S + 'water-counter.webp', quality=90)  # the counter alone: she stands behind it
small(cut(I + '/06-BOTTLE.png'), 380).save(S + 'pact-bottle.webp', quality=92)
i = cut(I + '/07-BOXES.png'); C = split(np.array(i)[..., 3] > 0, 0)
for (x0, x1), n in zip(C, ('closed', 'open', 'empty')): small(i.crop((x0, 0, x1, i.height)), 480).save(S + 'box-' + n + '.webp', quality=92)
# Piazza Fiera: the plate, the post in front, and the free water dispenser of the town, turned as the place wants
POST = [(680, 0), (757, 0), (757, 86), (762, 190), (770, 350), (778, 500), (790, 728), (797, 735), (797, 803), (731, 808), (727, 730), (720, 600), (706, 300), (690, 86), (680, 80)]
from PIL import ImageDraw
house = Image.open(HOUSE).convert('RGBA').transpose(Image.FLIP_LEFT_RIGHT); house = house.crop(house.getbbox()).resize((560, round(560 * house.height / house.width)), Image.LANCZOS)
for src, n, t in ((I + '/01-FIERA-DAY.png', 'day', (1.22, 1.2, .97)), (EVE, 'evening', (.72, .66, .86))):
    p = Image.open(src).convert('RGB'); p.save(D + '/plates/fiera-' + n + '.webp', quality=86, method=6)
    m = Image.new('L', p.size, 0); ImageDraw.Draw(m).polygon(POST, fill=255); p.putalpha(m); p.crop((676, 0, 800, 810)).save(S + 'fiera-post-' + n + '.webp', quality=90)
    a = np.array(house).astype(float); a[..., :3] = (a[..., :3] / 255) ** (.8 if n == 'day' else 1) * 255 * np.array(t); Image.fromarray(a.clip(0, 255).astype('uint8'), 'RGBA').save(S + 'water-house-' + n + '.webp', quality=90)
