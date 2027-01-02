# The Bregostana goes barefoot: big hairy feet with claws in place of the boots, in every picture of her (also when she is dressed as an Anguana).
# The feet are drawn here, with the fur taken from her own picture. Run from the repository root.
import numpy as np, sys
from PIL import Image, ImageDraw
from scipy import ndimage as N
S = 'docs/assets/sprites/'
def load(f): return Image.open(S + f).convert('RGBA')
def fur(src, box):  # a tile of fur, 160 x 130, without holes
    t = load(src).crop(box).convert('RGB').resize((160, 130), 0); return np.asarray(t).astype(float)
def foot(tile, kind):  # kind: 'side' (pointing left) or 'front'. 150 x 104, sole at the bottom
    K = 4; W, H = 150, 104; m = Image.new('L', (W * K, H * K)); d = ImageDraw.Draw(m); P = lambda *v: [q * K for q in v]; toes, claws = [], []
    if kind == 'side':
        d.polygon(P(74, 0, 142, 0, 146, 40, 142, 84, 130, 98, 30, 98, 14, 90, 12, 76, 26, 62, 58, 46), fill=255); toes = [(20, 84, 14), (40, 88, 14), (60, 91, 12)]; claws = [((6, 82), (-8, 95), (12, 94)), ((27, 88), (14, 102), (35, 99)), ((49, 92), (39, 104), (58, 101))]
    else:
        d.polygon(P(40, 0, 112, 0, 118, 40, 136, 74, 132, 96, 20, 96, 14, 74, 34, 40), fill=255); toes = [(28, 84, 16), (59, 88, 17), (91, 88, 17), (122, 84, 16)]; claws = [((18, 90), (16, 104), (32, 95)), ((50, 95), (54, 104), (67, 96)), ((83, 96), (96, 104), (100, 95)), ((118, 95), (134, 104), (132, 90))]
    for a, b, r in toes: d.ellipse(P(a - r, b - r * .8, a + r, b + r * .8), fill=255)
    rng = np.random.default_rng(4)
    for n in range(46):  # a ragged edge at the ankle and on the heel
        a = rng.uniform(36, 116) if kind == 'front' else rng.uniform(70, 146); d.polygon(P(a - 5, 30, a + 5, 30, a + rng.uniform(-8, 8), rng.uniform(-2, 6)), fill=255)
    m = np.asarray(m.resize((W, H), 1)) > 110; y, x = np.mgrid[0:H, 0:W]; t = tile[y % 130, x % 160]
    light = 1.34 - .5 * (y / H) + .14 * np.cos((x - 50) / 30); out = t * light[..., None]
    lines = Image.new('L', (W, H)); e = ImageDraw.Draw(lines)
    for (a, b, r), (a2, b2, r2) in zip(toes, toes[1:]): e.line(((a + a2) / 2, b - r * .9, (a + a2) / 2 + 1, b + r * .7), fill=255, width=3)
    for a, b, r in toes: e.arc((a - r, b - r * .9, a + r, b + r), 200, 320, fill=120, width=2)
    k = np.asarray(lines)[..., None] / 255; out = out * (1 - .72 * k)
    edge = m & ~N.binary_erosion(m, iterations=3); edge[:10] = False; out[edge] *= .28
    im = np.zeros((H, W, 4), np.uint8); im[..., :3] = np.clip(out, 0, 255); im[..., 3] = m * 255; im = Image.fromarray(im); e = ImageDraw.Draw(im)
    for c in claws:
        c = [(a, min(H - 1, b)) for a, b in c]; e.polygon(c, fill=(246, 226, 186, 255), outline=(58, 26, 20, 255))
    return im
def boots(a, y0):
    R, G, B, A = [a[..., i].astype(int) for i in range(4)]; m = (A > 0) & (B < R + 22) & (R + G + B < 520); m[:y0] = False; return m
def put(im, f, box, angle=0, flip=False):  # box: where the boot was
    x0, y0, x1, y1 = box
    if flip: f = f.transpose(0)
    w = x1 - x0; h = y1 - y0; g = f.resize((max(1, round(w)), max(1, round(h))), 1)
    if angle: g = f.resize((round(f.width * .5), round(f.height * .5)), 1).rotate(angle, expand=True, resample=3); q = g.getbbox(); g = g.crop(q).resize((w, h), 1)
    a = np.asarray(g).copy(); a[..., 3] = np.where(a[..., 3] > 110, 255, 0); im.alpha_composite(Image.fromarray(a), (x0, y0))
def wipe(im, cell, y0, boxes):
    a = np.asarray(im).copy(); x, y, w, h = cell; c = a[y:y + h, x:x + w]; m = boots(c, y0); keep = np.zeros_like(m)
    for (l, t, r, b) in boxes: keep[max(0, t - 2):b + 3, max(0, l - 3):r + 3] = True
    c[N.binary_dilation(m & keep, iterations=1) & keep & (c[..., 2].astype(int) < c[..., 0].astype(int) + 40)] = 0; return Image.fromarray(a)
def main():
    red, grey = fur('chapter-1/bregostana-revealed.webp', (142, 352, 204, 392)), fur('chapter-2/grey-revealed.webp', (142, 352, 204, 392)); sr, fr, sg, fg = foot(red, 'side'), foot(red, 'front'), foot(grey, 'side'), foot(grey, 'front')
    def save(im, f): im.save(S + f, lossless=True) if False else im.save(S + f, quality=92, method=6, exact=True)
    for f, a, b in (('chapter-1/bregostana-veil.webp', sr, fr), ('chapter-1/bregostana-ears.webp', sr, fr), ('chapter-2/grey-ears.webp', sg, fg)):
        im = load(f); B = [(76, 388, 153, 449), (154, 391, 216, 452)]; im = wipe(im, (0, 0, 336, 452), 386, B); put(im, a, B[0]); put(im, b, B[1]); save(im, f)
    for f, a, b in (('chapter-1/bregostana-revealed.webp', sr, fr), ('chapter-2/grey-revealed.webp', sg, fg)):  # boxes of the old shoes
        im = load(f); q = np.asarray(im).copy(); q[399:, :] = 0
        top = Image.fromarray(q); im = Image.new('RGBA', top.size); put(im, a, (98, 384, 172, 440)); put(im, b, (184, 386, 250, 451)); im.alpha_composite(top); save(im, f)
    im = load('people/brego.webp')
    for r in range(4):
        for c in range(3):
            x, y = c * 142, r * 200; q = np.asarray(im).copy(); q[y + 176:y + 200, x:x + 142] = 0; top = Image.fromarray(q); im = Image.new('RGBA', top.size); put(im, sr, (x + 44, y + 169, x + 78, y + 195)); put(im, fr, (x + 84, y + 170, x + 115, y + 200)); im.alpha_composite(top)
    save(im, 'people/brego.webp')
    im = load('people/veiled.webp')
    for c in range(3):
        for r in range(4):
            x, y = c * 282, r * 200
            if r == 0: B = [(84, 163, 124, 198), (126, 168, 157, 200)]; F = [(sr, 0, False), (fr, 0, False)]
            elif r == 1: d = 4 if c == 2 else 0; B = [(118 + d, 166, 152 + d, 200), (154 + d, 168, 188 + d, 200)]; F = [(fr, 0, False), (fr, 0, False)]
            elif r == 2: d = 6 if c == 2 else 0; B = [(58, 161, 108, 198), (142 + d, 165, 182 + d, 200)]; F = [(sr, -24, False), (sr, 32, False)]
            else: d = -3 if c == 2 else 0; B = [(154, 163, 204, 200), (80 + d, 165, 120 + d, 200)]; F = [(sr, 24, True), (sr, -32, True)]
            im = wipe(im, (x, y, 282, 200), 156, B)
            for (l, t, rr, b), (g, an, fl) in zip(B, F):
                put(im, g, (x + l, y + t, x + rr, y + b), an, fl)
    save(im, 'people/veiled.webp')
main()
