# The old bed of the Adige, from Torre Verde to Torre Vanga: from the drawings to the plates of the game.
# The boat of the canal is cut out, so that it can sail; in the room of the tower the window shows the full moon of that night.
# Usage: python3 old-bed.py FOLDER OUT_PLATES OUT_SPRITES
import sys, os
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
S, P, Q = sys.argv[1:4]
op = lambda n: Image.open(os.path.join(S, n)).convert("RGB")
for n, o in [("02-OLD-BED-TORRE-VERDE", "old-bed-verde"), ("03-OLD-BED-TORRE-VANGA", "old-bed-vanga"), ("05-OUTSIDE-TORRE-VANGA", "vanga-outside"), ("06-RIVER-BANK", "river-bank")]: op(n + ".png").save(f"{P}/{o}.webp", quality=84, method=6)
# the boat
c = op("01-CANAL.png"); a = np.asarray(c).astype(float); H, W = a.shape[:2]; m = Image.new("L", (W, H)); d = ImageDraw.Draw(m)
HULL = [(588, 449), (600, 452), (612, 466), (640, 470), (700, 474), (790, 480), (880, 474), (940, 462), (960, 450), (974, 450), (972, 470), (958, 496), (934, 522), (900, 536), (860, 543), (720, 543), (670, 534), (630, 518), (604, 492)]
d.polygon(HULL, fill=255)
d.polygon([(614, 468), (622, 456), (650, 456), (664, 448), (664, 462), (648, 478)], fill=255); boat = c.copy(); boat.putalpha(m); boat.crop((580, 395, 984, 550)).save(f"{Q}/canal-boat.webp", quality=90, method=6)
# the ropes are drawn by the game: here they are only taken away from the wall
for r in ([(792, 402), (772, 432), (744, 462), (700, 468)], [(804, 402), (822, 440), (848, 474), (878, 496)]): d.line(r, fill=255, width=9)
wide = np.asarray(m.filter(ImageFilter.MaxFilter(15)).filter(ImageFilter.GaussianBlur(4))).astype(float)[..., None] / 255; L, R = np.zeros_like(a), np.zeros_like(a)
for x in range(W): L[:, x] = a[:, min(W - 1, max(0, 2 * 586 - x if x > 586 else x))] if x < 725 else a[:, max(0, 446 + (x - 725) % 130)]; R[:, x] = a[:, min(W - 1, 2 * 984 - x)] if x < 984 else a[:, x]
k = np.clip((np.arange(W) - 740) / 70, 0, 1)[None, :, None]; back = L * (1 - k) + R * k; yy = np.arange(H)[:, None, None]
water = np.zeros_like(a); 
for x in range(W): water[:, x] = a[:, 400 + (x * 7 // 7) % 180] if x < 790 else a[:, 990 + (x % 200)]
back = np.where(yy > 512, water, back * .82); Image.fromarray(np.clip(a * (1 - wide) + back * wide, 0, 255).astype("uint8")).save(f"{P}/canal.webp", quality=84, method=6)
# the room: a full moon, as in the sky outside
r = op("04-INSIDE-TORRE-VANGA.png"); o = op("05-OUTSIDE-TORRE-VANGA.png"); sky = r.getpixel((210, 330)); d = ImageDraw.Draw(r); d.rectangle((138, 268, 190, 330), fill=sky); moon = o.crop((64, 166, 262, 356)).resize((50, 48), Image.BOX).resize((50, 48)); mm = Image.new("L", (50, 48)); ImageDraw.Draw(mm).ellipse((1, 1, 48, 46), fill=255); r.paste(moon, (142, 274), mm); r.save(f"{P}/vanga-room.webp", quality=84, method=6)
