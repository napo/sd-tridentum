# The entrance hall of the palace on the evening of the reception: the twelve frames get their handshakes (hands only, no faces), and the Magnate his sheet.
# Usage: python3 palace-evening.py <picture> <docs/assets>
import sys, numpy as np
from PIL import Image, ImageDraw
import scipy.ndimage as nd
p = Image.open(sys.argv[1]).convert('RGB'); D = sys.argv[2]; BACK = [(52, 74, 110), (96, 62, 60), (60, 92, 76), (104, 84, 52)]; CLOTH = [(34, 32, 56), (120, 48, 56), (60, 76, 96), (92, 70, 48), (48, 88, 80), (136, 112, 76)]; SKIN = [(226, 160, 120), (150, 92, 62), (240, 184, 146), (112, 68, 46), (204, 140, 98)]
for r, y in enumerate((487, 540, 594, 648)):
    for c, x in enumerate((330, 377, 425)):
        n = r * 3 + c; i = Image.new('RGB', (11, 15), BACK[n % 4]); d = ImageDraw.Draw(i); d.rectangle((0, 0, 10, 3), fill=tuple(min(255, v + 22) for v in BACK[n % 4]))
        d.polygon([(0, 7), (4, 6), (4, 10), (0, 12)], fill=CLOTH[0]); d.polygon([(10, 7), (6, 6), (6, 10), (10, 12)], fill=CLOTH[1 + n % 5]); d.rectangle((4, 7, 5, 9), fill=SKIN[2]); d.rectangle((6, 7, 7, 9), fill=SKIN[n % 5]); d.point([(5, 6), (6, 10)], fill=SKIN[2]); p.paste(i.resize((22, 30), Image.NEAREST), (x, y))
p.save(D + '/plates/palace-evening.webp', quality=88, method=6)
e = Image.open(D + '/engelmar-sprites.webp').convert('RGBA'); a = np.array(e)[..., 3] > 40; R = [(28, 390), (424, 789), (819, 1179), (1218, 1573)]; C = [(150, 390), (685, 915), (1210, 1455)]; o = Image.new('RGBA', (384, 800)); k = 192 / 365
for d, (y0, y1) in enumerate(R):
    for f, (x0, x1) in enumerate(C):
        q = e.crop((x0, y0, x1, y1)); q = q.crop(q.getchannel('A').point(lambda v: 255 * (v > 40)).getbbox()); q = q.resize((round(q.width * k), round(q.height * k)), Image.LANCZOS); o.alpha_composite(q, (f * 128 + 64 - q.width // 2, d * 200 + 197 - q.height))
o.save(D + '/sprites/people/magnate.webp', lossless=True)
