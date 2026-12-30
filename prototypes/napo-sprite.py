# Napo, version 8 drawn by the author: from his sheet on magenta to people/napo.webp and to the small face of the dialogues.
# Usage: python3 prototypes/napo-sprite.py napo_sprite_v8.png   (from the root of the repository)
import sys
import numpy as np
from PIL import Image
from scipy import ndimage as nd
S = "docs/assets/sprites/"; a = np.asarray(Image.open(sys.argv[1]).convert("RGB")).astype(float); r, g, b = a[..., 0], a[..., 1], a[..., 2]
back = np.minimum(r, b) - g > 105; solid = nd.binary_opening(~back, iterations=1) & ~back
edge = solid & nd.binary_dilation(back, iterations=4); spill = np.where(edge, np.clip(np.minimum(r, b) - g - 6, 0, None), 0); a[..., 0] -= spill; a[..., 2] -= spill # no pink around the figure
H, W = solid.shape; ch, cw = H // 4, W // 3; figs = []
for i in range(12):
    y, x = i // 3 * ch, i % 3 * cw; m = solid[y:y + ch, x:x + cw]; lab, n = nd.label(m); m = lab == 1 + np.argmax(nd.sum(m, lab, range(1, n + 1))); ys, xs = np.where(m)
    figs.append((np.dstack([a[y:y + ch, x:x + cw], m * 255.])[ys.min():ys.max() + 1, xs.min():xs.max() + 1], xs))
def small(q, k):
    h, w = q.shape[:2]; p = q.copy(); p[..., :3] *= p[..., 3:] / 255; size = (max(1, round(w * k)), max(1, round(h * k))); ch = [np.asarray(Image.fromarray(p[..., c].astype("float32")).resize(size, Image.BOX)) for c in range(4)]; al = ch[3]; rgb = [np.where(al > 8, c * 255 / np.maximum(al, 1), 0) for c in ch[:3]]
    return Image.fromarray(np.clip(np.dstack([*rgb, np.where(al > 120, 255, 0)]), 0, 255).astype("uint8"), "RGBA")
k = 194 / max(f.shape[0] for f, _ in figs[:3]); out = Image.new("RGBA", (384, 800))
for i, (f, _) in enumerate(figs):
    j = small(f, k * 194 / (f.shape[0] * k) if i % 3 == 0 else k * 194 / (figs[i // 3 * 3][0].shape[0] * k)); out.alpha_composite(j, (i % 3 * 128 + 64 - j.width // 2, i // 3 * 200 + 198 - j.height))
out.save(S + "people/napo.webp", lossless=True)
f = figs[0][0]; w = f.shape[1]; c = f[:int(w * 1.22), :]; j = small(c, 112 / c.shape[0]); face = Image.new("RGBA", (120, 120)); face.alpha_composite(j, (60 - j.width // 2, 8)); face.save(S + "chapter-1/face-napo.webp", lossless=True)
