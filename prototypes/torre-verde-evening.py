# The evening plate of Torre Verde for chapter 3: the generated picture, with the tower as wide as the real one (height about 3.7 times the width).
# Usage: python3 torre-verde-evening.py <picture> <plate>
import sys
from PIL import Image, ImageDraw, ImageFilter
p = Image.open(sys.argv[1]).convert('RGB'); Z, C = 1.52, 452; X0, X1, Y0, Y1 = 372, 536, 44, 792
m = Image.new('L', p.size, 0); d = ImageDraw.Draw(m); d.polygon([(450, 50), (453, 50), (529, 368), (527, 372), (380, 372), (379, 368)], fill=255); d.polygon([(389, 364), (514, 364), (515, 780), (500, 784), (404, 784), (389, 780)], fill=255)
w = round((X1 - X0) * Z); t = p.crop((X0, Y0, X1, Y1)).resize((w, Y1 - Y0), Image.LANCZOS).filter(ImageFilter.UnsharpMask(1.5, 90, 2)); a = m.crop((X0, Y0, X1, Y1)).resize((w, Y1 - Y0), Image.LANCZOS)
p.paste(t, (round(C - (C - X0) * Z), Y0), a); p.save(sys.argv[2], quality=88, method=6)
