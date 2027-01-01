"""Second corrections of 1 January 2027: ruined way in of Torre Verde seen from below, polenta, hermit in the dark, two shadows.
Run from the root of the repository: python3 prototypes/fixes-0101b.py"""
import sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
import scipy.ndimage as nd

A = "docs/assets/"; C = A + "sprites/chapter-1/"
def save(im, path): im.save(path, lossless=path.endswith(".webp") and im.width < 700, quality=92, method=6)


def ruin():
    """The door under the ground is not the door of the surface: here the wall fell in, long ago."""
    src = sys.argv[1] if len(sys.argv) > 1 else A + "plates/old-bed-verde.webp"
    m = Image.open(src).convert("RGB"); out = m.copy(); rnd = np.random.default_rng(7)
    # 1. the wall goes on where the arch was: courses of the same tower, from higher up
    wall = m.crop((176, 142, 430, 362)); mask = Image.new("L", wall.size); ImageDraw.Draw(mask).polygon([(14, 190), (14, 96), (40, 40), (110, 8), (140, 8), (200, 40), (242, 96), (242, 190), (200, 219), (40, 219)], fill=255)
    a = np.asarray(wall).astype(float); ref = np.asarray(m.crop((440, 380, 560, 540))).astype(float).mean((0, 1)); a *= np.clip(ref / a.mean((0, 1)), .8, 1.25); wall = Image.fromarray(np.clip(a, 0, 255).astype("uint8"))
    out.paste(wall, (176, 350), mask.filter(ImageFilter.GaussianBlur(3)))
    # 2. the breach: jagged, low, leaning to one side
    hole = [(214, 560), (210, 520), (222, 516), (220, 492), (240, 489), (238, 462), (262, 460), (264, 441), (296, 438), (299, 452), (322, 450), (326, 474), (352, 477), (352, 503), (372, 506), (376, 540), (380, 575)]
    d = ImageDraw.Draw(out); d.line([(x - 2, y - 3) for x, y in hole], fill=(122, 118, 168), width=5); d.polygon(hole, fill=(10, 8, 30)); d.line(hole, fill=(24, 20, 58), width=5)
    for x, y, w, h in ((262, 500, 46, 30), (300, 482, 40, 26), (236, 520, 34, 26), (330, 515, 34, 30), (284, 540, 60, 30)):  # fallen courses, deep in the dark
        b = m.crop((445, 395, 445 + w, 395 + h)).point(lambda v: int(v * .42)); out.paste(b, (x, y)); ImageDraw.Draw(out).rectangle((x, y, x + w, y + h), outline=(8, 6, 26))
    # 3. the heap of earth of the picture, where it was, and some higher
    heap = [(150, 655), (160, 600), (205, 560), (222, 528), (258, 512), (300, 516), (330, 530), (352, 552), (378, 566), (400, 600), (470, 640), (470, 680), (150, 680)]
    mask = Image.new("L", m.size); ImageDraw.Draw(mask).polygon(heap, fill=255); out.paste(m, (0, 0), mask.filter(ImageFilter.GaussianBlur(1.2)))
    ImageDraw.Draw(out).ellipse((336, 540, 362, 580), fill=(20, 14, 34)); s2 = m.crop((250, 520, 300, 566)); out.paste(s2, (328, 548), Image.new('L', s2.size, 230).filter(ImageFilter.GaussianBlur(0)))
    # 4. cut stones of the old arch, rolled down the heap
    for x, y, w, h, r in ((196, 566, 42, 24, -24), (336, 560, 46, 26, 17), (392, 606, 40, 22, -9), (262, 590, 34, 22, 32)):
        b = m.crop((452, 400, 452 + w, 400 + h)).point(lambda v: int(v * .72)).convert("RGBA"); ImageDraw.Draw(b).rectangle((0, 0, w - 1, h - 1), outline=(18, 14, 46)); ImageDraw.Draw(b).line((1, 1, w - 2, 1), fill=(104, 100, 148)); b = b.rotate(r, expand=True, resample=0)
        sh = Image.new("RGBA", out.size); ImageDraw.Draw(sh).ellipse((x, y + b.height - 9, x + b.width, y + b.height + 4), fill=(8, 6, 24, 150)); out = Image.alpha_composite(out.convert("RGBA"), sh); out.alpha_composite(b, (x, y)); out = out.convert("RGB")
    # 5. the yellow ivy that was there, back over the new wall
    o = np.asarray(m).astype(int); ivy = (o[..., 1] > 78) & (o[..., 1] > o[..., 2] + 18); box = np.zeros(ivy.shape, bool); box[360:600, 140:470] = True; ivy = nd.binary_dilation(ivy & box, iterations=1)
    r = np.asarray(out).copy(); r[ivy] = np.asarray(m)[ivy]; out = Image.fromarray(r)
    # cracks in the courses above
    d = ImageDraw.Draw(out)
    for p in ([(296, 438), (288, 418), (300, 404), (292, 380), (304, 362)], [(352, 477), (372, 462), (376, 440)], [(238, 462), (222, 450), (214, 428)]): d.line(p, fill=(20, 16, 50), width=3); d.line([(x + 2, y) for x, y in p], fill=(92, 90, 140), width=1)
    save(out, A + "plates/old-bed-verde.webp")


def polenta():
    """The polenta on its board: cut from the laid table of the finale, drawn for the game."""
    t = Image.open(A + "plates/table-above.webp").convert("RGB"); a = np.asarray(t).astype(int)
    board = [(480, 805), (530, 818), (620, 818), (745, 846), (761, 920), (758, 1046), (640, 1144), (290, 1339), (240, 1330), (66, 1194), (70, 1056), (130, 984), (330, 874), (400, 824)]
    k = Image.new("L", t.size); ImageDraw.Draw(k).polygon([(225 + x / 3, 66 + (y - 730) / 3) for x, y in board], fill=255); m = np.asarray(k) > 0
    cloth = (a.min(2) > 120) & (a.max(2) - a.min(2) < 75); lab, n = nd.label(cloth & m); edge = ~nd.binary_erosion(m, iterations=2)
    for q in np.unique(lab[edge & m]): m &= (lab != q) | (q == 0)
    m = nd.binary_opening(m, iterations=1); o = Image.fromarray(np.dstack([a, m * 255]).astype("uint8"), "RGBA"); save(o.crop(o.getbbox()), C + "portion.webp")


def cell(name, i):
    s = Image.open(C + name + "-talk.webp").convert("RGBA"); w, h = s.width // 4, s.height // 2; return s.crop((i % 4 * w, i // 4 * h, (i % 4 + 1) * w, (i // 4 + 1) * h))


def hermit():
    """Two eyes in the dark, and the face one guesses behind them: the same hermit who comes out later."""
    m = cell("eremita", 0); a = np.asarray(m).astype(float); H, W = a.shape[:2]; y, x = np.mgrid[0:H, 0:W]; lum = a[..., :3].mean(2) / 255
    dark = np.array([13, 10, 30]); far = np.array([104, 84, 110]); near = np.clip(1 - np.hypot((x - 134) / 150, (y - 210) / 190), 0, 1) ** 1.2
    rgb = dark + (far - dark) * (lum ** 1.15 * near * 1.0)[..., None]; rgb = np.where(a[..., 3:] > 90, rgb, [8, 7, 22])
    return a, rgb, lum
def eyes():
    a, rgb, lum = hermit(); H, W = lum.shape
    y, x = np.mgrid[0:H, 0:W]; q = np.minimum(((x - 105) / 20) ** 2 + ((y - 212) / 13) ** 2, ((x - 189) / 21) ** 2 + ((y - 212) / 13) ** 2); skin = a[..., 0] - a[..., 2] > 70
    eye = (q < 1) & ~skin; g = nd.gaussian_filter(eye.astype(float), 16); rgb += (g / g.max())[..., None] * np.array([78, 42, 10])
    v = np.clip(lum / .8, 0, 1)[..., None]; rgb = np.where(eye[..., None], np.array([30, 10, 14]) * (1 - v) + np.array([255, 206, 104]) * v, rgb)
    o = Image.fromarray(np.clip(rgb, 0, 255).astype("uint8")); save(o.crop((52, 118, 242, 308)).convert("RGBA"), C + "face-romit.webp")


def shade(m, moon=-1):
    """A person against the moon: nearly black, the folds just readable, a line of light on the side of the moon."""
    a = np.asarray(m).astype(float); al = a[..., 3] > 110; lum = np.clip(a[..., :3].mean(2) / 255, 0, .62) / .62
    rgb = np.array([6, 5, 18]) + (np.array([19, 18, 48]) - np.array([6, 5, 18])) * (lum ** 1.5)[..., None]
    for k, c in ((7, (74, 78, 168)), (4, (176, 184, 250))):
        rim = al & ~np.roll(np.roll(al, -moon * k, 1), k // 2, 0); rgb[rim] = c
    return Image.fromarray(np.dstack([np.clip(rgb, 0, 255), al * 255]).astype("uint8"), "RGBA")
def shadows():
    w = Image.new("RGBA", (800, 700)); man = cell("magnate", 0); d = ImageDraw.Draw(man); b = np.asarray(man).copy(); z = b[330:430, 130:230]; z[:, 12:] = np.where((np.ptp(z[:, 12:, :3].astype(int), 2) < 60)[..., None] & (z[:, 12:, 2:3] > 62), np.array([38, 42, 66, 255]), z[:, 12:]); man = Image.fromarray(b)
    lady = cell("direttrice", 0).transpose(0)
    for p, x, h in ((man, 205, 640), (lady, 625, 690)):
        q = shade(p); q = q.crop(q.getbbox()); q = q.resize((round(q.width * h / q.height), h), 0); w.alpha_composite(q, (x - q.width // 2, 700 - h))
    save(w, C + "two-shadows.webp")
    for n, p in (("ombra1", man), ("ombra2", lady)):
        bg = Image.new("RGBA", (290, 290), (44, 44, 120, 255)); ImageDraw.Draw(bg).ellipse((-40, -30, 190, 200), fill=(112, 104, 204, 255)); q = shade(p); t = q.getbbox()[1]; bg.alpha_composite(q.crop((0, max(0, t - 14), 290, max(0, t - 14) + 290))); save(bg, C + f"face-{n}.webp")


if __name__ == "__main__": ruin(); polenta(); eyes(); shadows()
