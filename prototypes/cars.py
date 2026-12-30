# Six small cars and vans seen from the side, facing right, drawn by script. No real model, no badge. One sheet, 6 rows of 312 x 126.
from PIL import Image, ImageDraw
W, H, Z = 104, 42, 3; OUT = (20, 14, 38, 255)
def shade(c, k): return tuple(max(0, min(255, round(v * k))) for v in c) + (255,)
def car(c, body, cabin, glass, wheels, r=7):
    m = Image.new('L', (W, H), 0); d = ImageDraw.Draw(m); d.polygon(body, fill=255); d.polygon(cabin, fill=255)
    i = Image.new('RGBA', (W, H)); p = i.load(); q = m.load()
    for y in range(H):
        for x in range(W):
            if q[x, y]:
                e = any(not (0 <= x + a < W and 0 <= y + b < H and q[x + a, y + b]) for a, b in ((1, 0), (-1, 0), (0, 1), (0, -1)))
                up = y < 2 or not q[x, y - 2]; k = 1.35 if up else 1.12 if y < 20 else .98 if y < 27 else .74 if y < 32 else .5
                p[x, y] = OUT if e else shade(c, k)
    d = ImageDraw.Draw(i)
    for g in glass:
        d.polygon(g, fill=(46, 58, 104, 255), outline=OUT); a, b = g[0]; d.line([(a + 3, b - 2), (a + 8, g[1][1] + 2)], fill=(120, 140, 200, 255))
    for x in wheels:
        d.ellipse((x - r, 33 - r, x + r, 33 + r), fill=OUT); d.ellipse((x - r + 2, 35 - r, x + r - 2, 31 + r), fill=(52, 48, 66, 255)); d.ellipse((x - 3, 30, x + 3, 36), fill=(150, 148, 168, 255)); d.point((x, 33), fill=OUT)
    y = 23; right = max(x for x, _ in body); left = min(x for x, _ in body)
    d.rectangle((right - 6, y, right - 2, y + 3), fill=(255, 240, 180, 255)); d.rectangle((left + 1, y - 1, left + 4, y + 3), fill=(226, 52, 52, 255)); d.line([(left + 5, 28), (right - 5, 28)], fill=shade(c, .62))
    d.line([(sum(wheels) // 2 + 2, 19), (sum(wheels) // 2 + 2, 31)], fill=shade(c, .55)); d.line([(sum(wheels) // 2 - 6, 22), (sum(wheels) // 2 - 3, 22)], fill=OUT)
    return i
L = [car((196, 60, 58), [(8, 20), (26, 17), (80, 18), (95, 22), (97, 33), (7, 33)], [(16, 19), (26, 7), (58, 6), (76, 19)], [[(23, 18), (30, 10), (43, 9), (43, 18)], [(47, 18), (47, 9), (57, 9), (68, 18)]], (25, 78)),
     car((222, 224, 232), [(4, 20), (22, 18), (82, 18), (99, 22), (101, 33), (3, 33)], [(20, 19), (34, 8), (62, 8), (80, 19)], [[(29, 18), (37, 11), (47, 11), (47, 18)], [(51, 18), (51, 11), (61, 11), (72, 18)]], (22, 82)),
     car((64, 98, 150), [(5, 17), (84, 17), (97, 20), (99, 34), (5, 34)], [(8, 18), (14, 4), (62, 4), (78, 18)], [[(15, 16), (18, 7), (36, 7), (36, 16)], [(40, 16), (40, 7), (60, 7), (70, 16)]], (24, 80), 8),
     car((240, 196, 84), [(16, 19), (78, 18), (89, 22), (90, 33), (16, 33)], [(18, 20), (24, 5), (58, 5), (74, 19)], [[(25, 18), (29, 8), (42, 8), (42, 18)], [(46, 18), (46, 8), (57, 8), (67, 18)]], (30, 76)),
     car((226, 226, 218), [(3, 6), (76, 18), (97, 21), (100, 34), (3, 34)], [(3, 2), (66, 2), (82, 18), (3, 20)], [[(58, 16), (58, 6), (65, 6), (75, 16)]], (22, 82)),
     car((246, 247, 252), [(3, 21), (12, 18), (84, 18), (98, 23), (101, 33), (3, 33)], [(12, 19), (30, 8), (44, 5), (58, 7), (86, 19)], [[(22, 18), (34, 9), (48, 8), (48, 18)], [(51, 18), (51, 8), (59, 9), (77, 18)]], (22, 82))]  # white and electric: low, round, no grille
s = Image.new('RGBA', (W * Z, H * Z * 6))
for n, i in enumerate(L): s.paste(i.resize((W * Z, H * Z), Image.NEAREST), (0, n * H * Z))
def dusk(i):  # the light of the evening; the lamps stay bright
    p = i.load()
    for y in range(i.height):
        for x in range(i.width):
            r, g, b, a = p[x, y]
            if a and (r, g, b) not in ((255, 240, 180), (226, 52, 52)): p[x, y] = (round(r * .74), round(g * .64), round(b * .86), a)
    return i
S = 'docs/assets/sprites/chapter-1/'
t = Image.new('RGBA', (16, 66)); d = ImageDraw.Draw(t); d.rectangle((6, 26, 9, 62), fill=(70, 66, 92, 255), outline=OUT); d.rectangle((3, 61, 12, 65), fill=(92, 86, 112, 255), outline=OUT); d.rounded_rectangle((2, 0, 13, 29), 2, fill=(38, 34, 56, 255), outline=OUT)
for y in (2, 11, 20): d.ellipse((4, y, 11, y + 7), fill=(24, 20, 36, 255), outline=(66, 60, 88, 255))
t.resize((64, 264), Image.NEAREST).save(S + 'traffic-light.webp', lossless=True)
dusk(s).save(S + 'cars.webp', lossless=True); dusk(Image.open(S + 'bus-side.webp').convert('RGBA')).save(S + 'bus-side-evening.webp', quality=90)
