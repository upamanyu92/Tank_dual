"""Draws the launcher icons. Run from the repository root: python3 tools/make_icons.py"""
from PIL import Image, ImageDraw

RES = 'app/src/main/res'
SS = 4            # supersampling factor
N = 432           # adaptive icon layer size in px (108dp at xxxhdpi)


def background():
    s = N * SS
    img = Image.new('RGBA', (s, s))
    d = ImageDraw.Draw(img)
    stops = [(0.0, (11, 18, 48)), (0.4, (58, 48, 108)), (0.66, (214, 118, 86)), (1.0, (250, 204, 140))]
    for y in range(s):
        t = y / (s - 1)
        col = stops[-1][1]
        for a, b in zip(stops, stops[1:]):
            if a[0] <= t <= b[0]:
                k = (t - a[0]) / (b[0] - a[0])
                col = tuple(int(a[1][i] + (b[1][i] - a[1][i]) * k) for i in range(3))
                break
        d.line([(0, y), (s, y)], fill=col + (255,))
    u = s / 108
    d.ellipse([66 * u, 30 * u, 82 * u, 46 * u], fill=(255, 243, 207, 255))
    # far hills, then the grassy ground
    d.polygon([(0, 70 * u), (18 * u, 52 * u), (34 * u, 64 * u), (52 * u, 48 * u), (74 * u, 66 * u), (92 * u, 54 * u), (108 * u, 66 * u),
               (108 * u, 108 * u), (0, 108 * u)], fill=(62, 48, 92, 255))
    d.pieslice([-40 * u, 66 * u, 148 * u, 170 * u], 180, 360, fill=(52, 104, 62, 255))
    d.pieslice([-40 * u, 69 * u, 148 * u, 173 * u], 180, 360, fill=(74, 52, 34, 255))
    return img


def foreground():
    s = N * SS
    img = Image.new('RGBA', (s, s), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    u = s / 108
    ox, oy = 54 * u, 70 * u          # tank sits on the ground line, inside the safe zone
    k = 0.92 * u

    def P(pts):
        return [(ox + x * k, oy + y * k) for x, y in pts]

    amber, light, dark = (255, 179, 71, 255), (255, 214, 140, 255), (168, 108, 30, 255)
    steel, steel_d = (214, 219, 228, 255), (86, 92, 104, 255)
    # barrel
    d.line(P([(2, -25), (27, -44)]), fill=steel_d, width=int(6.4 * k))
    d.line(P([(2, -25.8), (27, -44.8)]), fill=steel, width=int(3.2 * k))
    d.line(P([(23, -41), (28.5, -45.2)]), fill=(40, 43, 52, 255), width=int(8.4 * k))
    # turret and hull
    d.polygon(P([(-12, -20), (-13.5, -27), (-8, -32), (6, -32), (14, -26), (13, -20)]), fill=amber)
    d.polygon(P([(-8, -32), (6, -32), (8, -30.4), (-10, -30.4)]), fill=light)
    d.polygon(P([(-26, -12), (-22, -21), (14, -21), (29, -13.5), (29, -12)]), fill=amber)
    d.polygon(P([(-26, -12), (-24, -16.5), (22, -16.5), (29, -13), (29, -12)]), fill=dark)
    d.ellipse([ox - 3.6 * k, oy - 28.6 * k, ox + 3.6 * k, oy - 21.4 * k], fill=(45, 49, 58, 255))
    # tracks and wheels
    d.rounded_rectangle([ox - 27 * k, oy - 12 * k, ox + 29 * k, oy + 1 * k], radius=int(6.5 * k), fill=(22, 24, 32, 255))
    for i in range(6):
        cx = ox + (-21 + i * 8.9) * k
        d.ellipse([cx - 3.9 * k, oy - 9.6 * k, cx + 3.9 * k, oy - 1.8 * k], fill=(112, 120, 142, 255))
        d.ellipse([cx - 1.5 * k, oy - 7.2 * k, cx + 1.5 * k, oy - 4.2 * k], fill=(30, 33, 42, 255))
    return img


def main():
    bg, fg = background(), foreground()
    bg.resize((N, N), Image.LANCZOS).save(f'{RES}/mipmap-xxxhdpi/ic_launcher_background.png')
    fg.resize((N, N), Image.LANCZOS).save(f'{RES}/mipmap-xxxhdpi/ic_launcher_foreground.png')
    # legacy icon for Android 7 and older: the visible middle of both layers, rounded
    s = N * SS
    full = Image.alpha_composite(bg, fg)
    lo, hi = int(s * 18 / 108), int(s * 90 / 108)
    crop = full.crop((lo, lo, hi, hi))
    mask = Image.new('L', crop.size, 0)
    ImageDraw.Draw(mask).rounded_rectangle([0, 0, crop.size[0] - 1, crop.size[1] - 1], radius=int(crop.size[0] * 0.22), fill=255)
    legacy = Image.new('RGBA', crop.size, (0, 0, 0, 0))
    legacy.paste(crop, (0, 0), mask)
    for name, px in (('mdpi', 48), ('hdpi', 72), ('xhdpi', 96), ('xxhdpi', 144), ('xxxhdpi', 192)):
        legacy.resize((px, px), Image.LANCZOS).save(f'{RES}/mipmap-{name}/ic_launcher.png')
    legacy.resize((384, 384), Image.LANCZOS).save('/tmp/icon_preview.png')
    print('icons written')


if __name__ == '__main__':
    main()
