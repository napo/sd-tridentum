# The wooden signs of the old bed of the Adige: "Torre Vanga" to the right, "Torre Verde" to the left.
# Lettering: Uncial Antiqua, by Astigmatic (SIL Open Font License). Usage: python3 tower-signs.py FONT.ttf OUT_FOLDER
import sys, random
from PIL import Image, ImageDraw, ImageFont
font, out = sys.argv[1:3]
for name, word, right in (("sign-vanga", "Torre Vanga", True), ("sign-verde", "Torre Verde", False)):
    random.seed(7); W, H = 136, 92; i = Image.new("RGBA", (W, H)); d = ImageDraw.Draw(i)
    d.rectangle((62, 30, 71, 91), fill="#1b1024"); d.rectangle((64, 30, 69, 90), fill="#5a3a2c"); d.rectangle((64, 30, 65, 90), fill="#7d5539")
    for a, b in ((52, 88), (74, 86), (58, 90), (78, 90)): d.ellipse((a, b - 4, a + 9, b + 3), fill="#2c2a5c")
    P = [(3, 6), (116, 4), (133, 21), (116, 39), (4, 37), (8, 21)]
    d.polygon(P, fill="#1b1024"); In = [(6, 9), (115, 7), (129, 21), (115, 36), (7, 34), (11, 21)]; d.polygon(In, fill="#8a5c3a")
    mask = Image.new("L", (W, H)); ImageDraw.Draw(mask).polygon(In, fill=255); grain = i.copy(); g = ImageDraw.Draw(grain)
    for y in range(8, 36, 3):
        x = 5
        while x < 130: w = random.randint(6, 26); g.line((x, y, x + w, y), fill=random.choice(["#74492f", "#9c6c45", "#7f5335"])); x += w + random.randint(3, 12)
    g.line((8, 9, 114, 8), fill="#b98a5a"); i.paste(grain, (0, 0), mask); 
    if not right: i = i.transpose(Image.FLIP_LEFT_RIGHT)
    f = ImageFont.truetype(font, 17); t = Image.new("L", (W * 3, H * 3)); big = ImageFont.truetype(font, 54); b = ImageDraw.Draw(t).textbbox((0, 0), word, font=big); cx = (62 if right else 74) * 3
    k = min(1, 98 * 3 / (b[2] - b[0])); big = ImageFont.truetype(font, int(54 * k)); ImageDraw.Draw(t).text((cx, 22 * 3), word, font=big, fill=255, anchor="mm"); t = t.resize((W, H), Image.BOX).point(lambda v: 255 if v > 95 else 0)
    i.paste(Image.new("RGBA", (W, H), "#c99b66"), (0, 1), Image.composite(t, Image.new("L", (W, H)), t)); i.paste(Image.new("RGBA", (W, H), "#1d0f1c"), (0, 0), t)
    for q in ((14, 13), (14, 30), (108, 12), (108, 31)): x = q[0] if right else W - 1 - q[0]; ImageDraw.Draw(i).rectangle((x, q[1], x + 1, q[1] + 1), fill="#d8c8a0")
    night = Image.new("RGBA", (W, H), (40, 30, 110, 70)); i = Image.composite(Image.alpha_composite(i, night), i, i.getchannel("A").point(lambda v: 255 if v else 0)); i.resize((W * 2, H * 2), 0).save(f"{out}/{name}.webp", lossless=True)
