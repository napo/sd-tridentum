"""Minos: his new head, by the author with an image generator, put on the statue in every picture of the monument.
python3 prototypes/minos-face.py <folder with the two generated pictures> <folder with the plates as they were>
The drawing is the author's; the colours are those of the bronze of `plates/minos`, so that head and statue are one thing."""
import sys
import numpy as np
import scipy.ndimage as nd
from PIL import Image, ImageDraw, ImageFilter

NEW, OLD = sys.argv[1], sys.argv[2]; A = "docs/assets/"; C = A + "sprites/chapter-1/"
P = Image.open(OLD + "/minos.webp").convert("RGB"); pa = np.asarray(P).astype(float)
ref = pa[130:480, 640:980].reshape(-1, 3); ref = ref[ref[:, 0] < ref[:, 1] - 8]; o = np.argsort(ref.mean(1))
RAMP = np.vstack([[9, 16, 30], [ref[o[max(0, int(len(o) * q) - 150):int(len(o) * q) + 150]].mean(0) for q in np.linspace(.002, .998, 24)], [150, 205, 208]])
def bronze(a, lo, hi, g=1., ramp=RAMP):
    L = np.clip((a.mean(2) - lo) / (hi - lo), 0, 1) ** g * (len(ramp) - 1); i = np.floor(L).astype(int); j = np.minimum(i + 1, len(ramp) - 1); f = (L - i)[..., None]; return ramp[i] * (1 - f) + ramp[j] * f
def eyes(a): return nd.binary_dilation((a[..., 0] > a[..., 2] + 38) & (a[..., 0] > 100) & (a[..., 0] > a[..., 1] + 12), iterations=1)
im = lambda a: Image.fromarray(np.clip(a, 0, 255).astype("uint8"))


def heads():
    t = np.asarray(Image.open(NEW + "/minos-talk-testa-statua.png")).astype(float); al = nd.binary_erosion(t[..., 3] > 128, iterations=3); rgb = bronze(t[..., :3], 14, 215, .8); e = eyes(t[..., :3])
    keep = e | nd.binary_dilation(e, iterations=14) & (t[..., :3].min(2) > 150) & (np.ptp(t[..., :3], 2) < 45); rgb[keep] = t[..., :3][keep]
    talk = Image.fromarray(np.dstack([np.clip(rgb, 0, 255), al * 255]).astype("uint8"), "RGBA"); f = talk.crop((20, 100, 560, 640)).resize((270, 270), 1); b = Image.new("RGBA", (270, 270), (27, 34, 62, 255)); b.alpha_composite(f); b.save(C + "face-minosse.webp", lossless=True)
    return talk


def close():
    c = np.asarray(Image.open(NEW + "/minos-close-testa-statua.png").convert("RGB")).astype(float); r, g, b = [c[..., k] for k in range(3)]; Y, X = np.mgrid[0:900, 0:1600]; e = eyes(c) & (Y < 300) & (abs(X - 780) < 90); L = c.mean(2)[..., None]
    w = np.clip((np.minimum(g, b) - r) / 16, 0, 1) * np.clip((46 - (b - g)) / 18, 0, 1) * np.clip((640 - Y) / 160, 0, 1); w = nd.gaussian_filter(w, 1.5)[..., None] * .85
    q = np.clip((r - g - 5) / 12, 0, 1) * np.clip((r - b + 4) / 10, 0, 1) * np.clip((620 - Y) / 160, 0, 1); q = nd.gaussian_filter(q, 1.5)[..., None] * .8
    out = c * (1 - q) + np.clip(L * np.array([1.55, .98, 1.32]), 0, 200) * q; out = out * (1 - w) + bronze(c, 2, 165, .8) * w; out[e] = c[e]; im(out).save(A + "plates/minos-close.webp", quality=93, method=6)
    dark = np.clip(out, 0, 255).copy(); dark[nd.binary_dilation(e, iterations=2)] = (14, 26, 40); return im(dark).convert("RGBA")


def statue(face):
    m = Image.new("L", face.size); ImageDraw.Draw(m).polygon([(678, 210), (671, 150), (674, 92), (699, 49), (745, 27), (806, 27), (855, 51), (888, 99), (893, 160), (886, 250), (874, 300), (800, 282), (762, 312), (704, 316), (690, 262)], fill=255); face.putalpha(m)
    h = face.crop((655, 10, 910, 325)); h.save("/tmp/mz/face.png"); h = h.resize((int(h.width * .45), int(h.height * .45)), 1); n = P.convert("RGBA"); n.alpha_composite(h, (720, 141)); n = n.convert("RGB"); n.save(A + "plates/minos.webp", quality=93, method=6); return n


def group(n):
    """Minos on his dragon, without the monument behind."""
    a = np.asarray(n).astype(int); m = (a[..., 1] > a[..., 0] + 4) & (a[..., 2] - a[..., 1] < 34); k = Image.new("L", n.size); ImageDraw.Draw(k).polygon([(300, 845), (290, 780), (440, 640), (360, 560), (420, 470), (600, 430), (640, 300), (700, 240), (725, 215), (722, 170), (740, 148), (800, 146), (832, 185), (832, 262), (930, 262), (1150, 350), (1150, 395), (1000, 390), (1080, 480), (1310, 560), (1310, 700), (1230, 830), (1200, 845)], fill=255)
    m &= np.asarray(k) > 0; m = nd.binary_closing(m, iterations=3) & (np.asarray(k) > 0); lab, c = nd.label(m); m = lab == np.argmax(np.bincount(lab.ravel())[1:]) + 1; m = nd.binary_fill_holes(m); o = Image.fromarray(np.dstack([a, m * 255]).astype("uint8"), "RGBA"); return o.crop(o.getbbox())


def square(name, g, dx, dy, k, lo, hi, ramp, polys, box, out):
    """The same statue, small, in the pictures of the square: the groups of bronze lose their brown."""
    p = Image.open(f"{OLD}/{name}.webp").convert("RGB"); a = np.asarray(p).astype(float); m = Image.new("L", p.size)
    for q in polys: ImageDraw.Draw(m).polygon([(dx + x * k, dy + y * k) for x, y in q], fill=255)
    # the brown group goes: trees on one side, the corner of the plinth on the other
    def put(x, y, x1, y1, sx):
        q = [round(v) for v in (dx + x * k, dy + y * k, dx + x1 * k, dy + y1 * k)]; z = round(sx * k); b = a[q[1]:q[3], q[0] + z:q[2] + z].copy(); f = np.linspace(0, 1, 6); f = np.clip(np.minimum(np.arange(b.shape[1]), np.arange(b.shape[1])[::-1]) / 4 + .25, 0, 1)[None, :, None]; a[q[1]:q[3], q[0]:q[2]] = b * f + a[q[1]:q[3], q[0]:q[2]] * (1 - f)
    put(1050, 490, 1088, 587, -40); put(1086, 498, 1176, 587, 92)
    w = np.asarray(m.filter(ImageFilter.GaussianBlur(.8))).astype(float)[..., None] / 255; r = a * (1 - w) + bronze(a, lo, hi, .9, ramp) * w; p = im(r).convert("RGBA")
    x0, y1, h = box; x0, y1, h = dx + x0 * k, dy + y1 * k, h * k; s = g.resize((round(g.width * h / g.height), round(h)), Image.LANCZOS); b = np.asarray(s).astype(float); rgb = bronze(b[..., :3], 22, 150, .95, ramp); s = Image.fromarray(np.dstack([np.clip(rgb, 0, 255), (b[..., 3] > 120) * 255]).astype("uint8"), "RGBA")
    p.alpha_composite(s, (round(x0), round(y1 - h))); p.convert("RGB").save(out, quality=93, method=6); print(name, "head at", round(x0 + s.width * .485), round(y1 - h + s.height * .12), s.size)


if __name__ == "__main__":
    heads().save("/tmp/mz/talk.png"); n = statue(close()); g = group(n); g.save("/tmp/mz/group.png")
    # measures taken on `dante-night`, 1600 wide; the others are the same picture moved or reduced
    U = [(1080, 490), (1082, 444), (1092, 426), (1122, 416), (1128, 397), (1190, 402), (1230, 416), (1246, 430), (1252, 444), (1264, 462), (1266, 473), (1190, 472), (1126, 488)]
    night = np.clip(RAMP * np.array([.78, .84, 1.02]), 0, 255); day = np.clip(RAMP * np.array([1.05, 1.1, .98]) * .95 + np.linspace(0, 40, len(RAMP))[:, None] * np.array([1.2, 1.1, .7]), 0, 255)
    for name, dx, dy, k, hi, ramp, to in (("dante-night", 0, 0, 1, 150, night, "dante-night"), ("dante-door", 0, -8, 1, 150, night, "dante-door"), ("dante", -1.5, -1.4, .9335, 215, day, "road/dante")):
        square(name, g, dx, dy, k, 10, hi, ramp, [U], (1040, 588, 98), A + f"plates/{to}.webp")
