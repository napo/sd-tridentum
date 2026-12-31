"""The chain of the Gobj with drawn arms, and the little red dog in four directions, from the author's sheets of 1 January 2027 on green.
Bodies and arms are cut apart, because in the game every arm turns at the shoulder and reaches for the hand of the neighbour. Usage: python3 prototypes/chain-dog.py FOLDER"""
import sys, numpy as np
from PIL import Image
from scipy import ndimage as N
src = sys.argv[1]; S = 'docs/assets/sprites/chapter-1/'
def cut(f, big):
    a = np.array(Image.open(f'{src}/{f}.png').convert('RGB')).astype(float); r, g, b = a[..., 0], a[..., 1], a[..., 2]; back = (g > 165) & (g - np.maximum(r, b) > 95); lab, n = N.label(back); size = np.bincount(lab.ravel()); holes = back & (size[lab] < big); back &= ~holes
    near = N.distance_transform_edt(holes | back, return_indices=True)[1]; a[holes] = a[near[0], near[1]][holes]; solid = ~back; edge = solid & N.binary_dilation(back, iterations=4); hot = edge & (g > np.maximum(r, b) * 1.45) & (g > 110) if big < 200 else edge & (g > np.maximum(r, b)); a[..., 1] = np.where(hot, np.maximum(r, b) * (1.1 if big < 200 else 1), a[..., 1])
    lab, n = N.label(solid); size = np.bincount(lab.ravel()); solid &= size[lab] > 300; return np.dstack([a, solid * 255.])
def small(p, size):
    p = p.copy(); p[..., :3] *= p[..., 3:] / 255; c = [np.asarray(Image.fromarray(p[..., i].astype('float32')).resize(size, Image.BOX)) for i in range(4)]; al = c[3]
    return Image.fromarray(np.clip(np.dstack([*[np.where(al > 8, v * 255 / np.maximum(al, 1), 0) for v in c[:3]], np.where(al > 120, 255, 0)]), 0, 255).astype('uint8'), 'RGBA')
CW, CH = 200, 256; sheet = Image.new('RGBA', (CW * 6, CH * 4)); INFO = {}
def put(p, col, row, cx, foot, k):  # p: the whole sheet with a mask; cx, foot: the point between the shoes; k: scale
    w, h = CW / k, 246 / k; pad = np.pad(p, ((400, 400), (400, 400), (0, 0))); x0, y0 = round(cx - w / 2) + 400, round(foot - h) + 400; sheet.paste(small(pad[y0:y0 + round(CH / k), x0:x0 + round(w)], (CW, CH)), (col * CW, row * CH))
def only(a, m):  # what is kept, without the crumbs of the cut
    o = a.copy(); o[..., 3] *= m; lab, _ = N.label(o[..., 3] > 0); size = np.bincount(lab.ravel()); size[0] = 0; o[..., 3] *= size[lab] > 2500; return o
F, B, J = cut('01-CHAIN-FRONT', 60), cut('02-CHAIN-BACK', 60), cut('03-JAMIE-CHAIN', 400); Y, X = np.mgrid[0:1280, 0:1920]
def gobi(a, row, cl, cr, skirt, piv, hand):
    for q in range(6):
        ox, oy = q % 3 * 640, q // 3 * 640; x, y = X - ox, Y - oy; cell = (x >= 0) & (x < 640) & (y >= 0) & (y < 640); fig = a[..., 3] * cell > 0; rows = fig.any(1).nonzero()[0]; foot = rows[-1] + 1; legs = fig[foot - 30:foot].any(0).nonzero()[0]; mid = (legs[0] + legs[-1]) / 2; k = 240 / 604; dy = foot - (oy + 620); dx = mid - (ox + 320); u, v = x - dx, y - dy
        out = ((v > 222) & (v < 345) & ((u < cl) | (u > cr))) | ((v >= 345) & (v < 432) & (np.abs(u - 320) > np.where(v < 372, skirt - 20, skirt))); hair = (v < 300) & ((a[..., :3].max(-1) < 60) | ((a[..., 0] - a[..., 2]) > 110)) & (np.abs(u - 320) < 125); put(only(a, cell & ~(out & ~hair)), q, row, mid, foot, k)
        if q == 2:  # the bald one: nothing hangs over the shoulders
            for n in (0, 1): side = (u < cl + 9) if not n else (u > cr - 9); arm = cell & side & (v > 214) & ((v < 345) | ((v < 432) & (np.abs(u - 320) > skirt))); put(only(a, arm), n + (2 if row else 0), 2, mid, foot, k)
            INFO['back' if row else 'front'] = [[round((p[0] - 320) * k / 240, 4), round((p[1] - 620) * k / 240, 4)] for p in (*piv, *hand)]
gobi(F, 0, 242, 396, 110, [(248, 246), (390, 246)], [(135, 392), (503, 392)]); gobi(B, 1, 248, 390, 100, [(250, 246), (388, 246)], [(172, 384), (468, 384)])
print(INFO)
k = 240 / 730; feet = []
for n, (cx, area) in enumerate([(228, (0, 462)), (None, (462, 984)), (None, (918, 1526)), (1671, (1420, 1920))]):
    lab, _ = N.label(J[..., 3] > 0, np.ones((3, 3))); mine = np.zeros(lab.shape, bool)
    for i, s in enumerate(N.find_objects(lab)):
        c = (s[1].start + s[1].stop) / 2
        if [0, 480, 960, 1440][n] - 10 < c < [470, 960, 1430, 1920][n]: mine |= lab == i + 1
    rows = mine.any(1).nonzero()[0]; foot = rows[-1] + 1; cols = mine[foot - 60:foot].any(0).nonzero()[0]; mid = cx or (cols[0] + cols[-1]) / 2; print(n, mid, foot, rows[0])
    if n == 2: put(only(J, mine), 5, 2, (mine.any(0).nonzero()[0][0] + mine.any(0).nonzero()[0][-1]) / 2, foot, k); continue
    if n == 1:
        L = mine & (X < 612) & (Y < 716) & (Y > 634 - (X - 515) * .53); R = mine & (((X > 785) & (Y > 562) & (Y < 643)) | ((X > 832) & (Y < 712))); P = [(610, 628), (787, 600), (497, 677), (940, 665)]; La = mine & (X < 618) & (Y < 716) & (Y > 634 - (X - 515) * .53); Ra = mine & (((X > 776) & (Y > 562) & (Y < 643)) | ((X > 832) & (Y < 712)))
    else:
        o = cx - 228; x = X - o; L = mine & (Y > 538) & (((x < 143) & (Y < 650)) | ((x < 129) & (Y < 690)) | ((x < 110) & (Y < 780))); R = mine & (Y > 538) & (((x > 318) & (Y < 650)) | ((x > 333) & (Y < 690)) | ((x > 350) & (Y < 780))); P = [(150 + o, 566), (312 + o, 566), (40 + o, 712), (422 + o, 712)]; La = mine & (Y > 538) & (((x < 147) & (Y < 650)) | ((x < 110) & (Y < 780))); Ra = mine & (Y > 538) & (((x > 314) & (Y < 650)) | ((x > 350) & (Y < 780)))
    c = {0: 0, 1: 1, 3: 2}[n]; put(only(J, mine & ~L & ~R), c, 3, mid, foot, k); T = Image.new('RGBA', (1, 1)); INFO['jamie%d' % c] = [[round((p[0] - mid) / 730, 4), round((p[1] - foot) / 730, 4)] for p in P]
    J2 = only(J, La | Ra); put(J2, 3 + c, 3, mid, foot, k)
print(INFO); sheet.save(S + 'chain-people.webp', quality=92, method=6)
D = cut('04-RED-DOG', 100); box = {}
lab, _ = N.label(N.binary_dilation(D[..., 3] > 0, iterations=3)); obs = [s for s in N.find_objects(lab) if s[0].stop - s[0].start > 150]; assert len(obs) == 16, len(obs); obs.sort(key=lambda s: ((s[0].stop - 40) // 320, s[1].start))
kk = 187 / max(s[0].stop - s[0].start for s in obs); print('dog', kk)
for q, s in enumerate(obs):
    c = D[s]; j = small(c, (round(c.shape[1] * kk), round(c.shape[0] * kk))); C = Image.new('RGBA', (287, 191)); bb = j.getbbox(); body = np.asarray(j)[round(j.height * .55):, :, 3].any(0).nonzero()[0]; C.alpha_composite(j, (round(143 - (body[0] + body[-1]) / 2), 190 - bb[3])); C.save(f"{S}dog-{['front', 'back', 'left', 'right'][q // 4]}-{q % 4 + 1}.webp", lossless=True)
