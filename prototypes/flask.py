"""Jamie's bottle at the Casa dell'acqua: the author's picture of the empty bottle (1 January 2027), and the same picture with water in it.
The water is painted here on the empty bottle, so that nothing else moves and it follows the glass. Usage: python3 prototypes/flask.py FOLDER"""
import sys, numpy as np
from PIL import Image
a = np.array(Image.open(sys.argv[1] + '/01-EMPTY.png').convert('RGB').resize((800, 600), Image.BOX)).astype(float); OUT = 'docs/assets/sprites/chapter-3/' if len(sys.argv) < 3 else sys.argv[2]
Y, X = np.mgrid[0:600, 0:800]; y, x = Y // 2 * 2 + 1, X // 2 * 2 + 1   # visible pixels of 2
edge = np.interp(y, [262, 272, 283, 294, 470, 478, 490, 498, 503], [354, 338, 327, 318, 318, 322, 334, 352, 372]); inside = (x > edge) & (x < 803 - edge) & (y > 262) & (y < 503)
r, g, b = a[..., 0], a[..., 1], a[..., 2]; tag = (X > 350) & (X < 455) & (Y > 338) & (Y < 404) & (r > b * 1.02); cord = (Y > 322) & (Y < 360) & (r > b * 1.05) & (r > 45); m = inside & ~tag & ~cord
k = (y - 262) / 240; side = np.abs(x - 401.5) / 84; top, low = np.array([84, 196, 240.]), np.array([22, 92, 196.]); w = top * (1 - k[..., None]) + low * k[..., None]; w *= (1 - .38 * side ** 3)[..., None]
wave = np.sin(x * .09 + np.sin(y * .06) * 2.2) * np.sin(y * .11 + x * .03); w += (np.clip(wave - .62, 0, 1) * 150)[..., None] * np.array([.7, 1, 1])
light = np.clip(a - np.array([30, 28, 110.]), 0, None) * .85; full = np.clip(w * .92 + light, 0, 255); o = a.copy(); o[m] = full[m]
rng = np.random.default_rng(7)
for n in range(34):  # bubbles, then drops outside the glass
    p, q = rng.integers(326, 474), rng.integers(276, 488)
    if m[q:q + 6, p:p + 6].all(): o[q:q + 4, p:p + 4] = o[q:q + 4, p:p + 4] * .35 + np.array([214, 244, 255]) * .65; o[q + 2:q + 4, p + 2:p + 4] = o[q + 6, p + 6]
Image.fromarray(a.astype('uint8')).save(OUT + 'flask-empty.webp', quality=92, method=6); Image.fromarray(o.clip(0, 255).astype('uint8')).save(OUT + 'flask-full.webp', quality=92, method=6)
