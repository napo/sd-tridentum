# Walking sheets on magenta, 3 x 4 cells of 480 x 600, to people/<code>.webp, 3 x 4 cells of 128 x 200. Usage: python3 prototypes/walkers.py <folder with r11.png ...>   (from the root)
import glob, os, sys
import numpy as np
from PIL import Image
from scipy import ndimage as nd
for path in sorted(glob.glob(sys.argv[1] + "/r[0-9][0-9].png")):
    a = np.asarray(Image.open(path).convert("RGB")).astype(float); r, g, b = a[..., 0], a[..., 1], a[..., 2]; back = (np.minimum(r, b) - g > 135) & (abs(r - b) < 70); solid = ~back
    if "r19" in path: # her lilac hoodie has streaks of the colour of the background: what is closed inside it is cloth, and becomes lilac again
        lab, n = nd.label(back); big = np.argmax(nd.sum(back, lab, range(1, n + 1))) + 1; yy = np.arange(a.shape[0])[:, None] % (a.shape[0] // 4) / (a.shape[0] // 4); cloth = (lab != big) & (yy > .22) & (yy < .645) & (np.minimum(r, b) - g > 70); a[..., 0][cloth] = 176; a[..., 1][cloth] = 122; a[..., 2][cloth] = 214; solid |= cloth; back &= ~cloth
    edge = solid & nd.binary_dilation(back, iterations=3); sp = np.where(edge, np.clip(np.minimum(r, b) - g - 6, 0, None), 0); a[..., 0] -= sp; a[..., 2] -= sp
    H, W = solid.shape; ch, cw = H // 4, W // 3; out = Image.new("RGBA", (384, 800)); figs = []
    for i in range(12):
        y, x = i // 3 * ch, i % 3 * cw; m = solid[y:y + ch, x:x + cw]; lab, n = nd.label(m, np.ones((3, 3))); size = nd.sum(m, lab, range(1, n + 1)); m = np.isin(lab, [k + 1 for k, s in enumerate(size) if s > max(size) * .02]); ys, xs = np.where(m); figs.append((np.dstack([a[y:y + ch, x:x + cw], m * 255.])[ys.min():ys.max() + 1, xs.min():xs.max() + 1], m))
    for i, (f, m) in enumerate(figs):
        k = 194 / figs[i // 3 * 3][0].shape[0]; h, w = f.shape[:2]; p = f.copy(); p[..., :3] *= p[..., 3:] / 255; size = (round(w * k), min(199, round(h * k))); c = [np.asarray(Image.fromarray(p[..., q].astype("float32")).resize(size, Image.BOX)) for q in range(4)]; al = c[3]
        j = Image.fromarray(np.clip(np.dstack([*[np.where(al > 8, v * 255 / np.maximum(al, 1), 0) for v in c[:3]], np.where(al > 120, 255, 0)]), 0, 255).astype("uint8"), "RGBA"); head = (f[:h // 4, :, 3] > 0).any(0).nonzero()[0]; mid = (head[0] + head[-1]) / 2 * .5 + w / 2 * .5
        out.alpha_composite(j, (max(0, min(128 - j.width, round(i % 3 * 0 + 64 - mid * k))) + i % 3 * 128, i // 3 * 200 + 198 - j.height))
    out.save("docs/assets/sprites/people/" + os.path.basename(path)[:-4] + ".webp", lossless=True); print(os.path.basename(path), end=" ")
