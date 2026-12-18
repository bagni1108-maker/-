# 천재들의 놀이터 — 홈 화면 아이콘 생성 (192 / 512 / maskable 512 / apple-touch 180)
from PIL import Image, ImageDraw, ImageFont

SKY_TOP = (168, 221, 246)     # 맑은 하늘
SKY_BOT = (231, 245, 252)
CREAM = (255, 250, 240)
ROOF = (244, 160, 88)         # 따뜻한 주황 지붕
ROOF_DARK = (222, 129, 60)
WINDOW = (255, 206, 102)      # 불 켜진 창
INK = (35, 48, 63)
STAR = (255, 209, 102)

FONT_PATHS = (
    "/usr/share/fonts/pickle-hwp/NotoSansCJKkr-Regular.ttf",
    "/usr/share/fonts/opentype/noto/NotoSansCJKkr-Regular.otf",
    "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
)


def font(size):
    for path in FONT_PATHS:
        try:
            return ImageFont.truetype(path, size)
        except OSError:
            continue
    return ImageFont.load_default()


def make(size, scale=1.0, label=True, dy=0.0):
    """scale: 내용 크기 비율 (maskable 은 안전 영역 안으로 줄임)
       label: 아래 '천재들의 놀이터' 이름 띠를 그릴지 (maskable 은 잘릴 수 있어 끔)
       dy: 집 전체를 위아래로 옮기는 비율"""
    img = Image.new("RGB", (size, size), SKY_TOP)
    d = ImageDraw.Draw(img)

    for y in range(size):
        t = y / max(1, size - 1)
        d.line(
            [(0, y), (size, y)],
            fill=(
                int(SKY_TOP[0] + (SKY_BOT[0] - SKY_TOP[0]) * t),
                int(SKY_TOP[1] + (SKY_BOT[1] - SKY_TOP[1]) * t),
                int(SKY_TOP[2] + (SKY_BOT[2] - SKY_TOP[2]) * t),
            ),
        )

    cx = size // 2
    oy = int(size * dy)

    # 집 몸통
    bw = int(size * 0.50 * scale)
    bh = int(size * 0.34 * scale)
    bx0 = cx - bw // 2
    by1 = int(size * 0.52 + size * 0.16 * scale) + oy
    by0 = by1 - bh
    d.rounded_rectangle([bx0, by0, bx0 + bw, by1], radius=max(3, int(size * 0.03)), fill=CREAM)

    # 지붕 (삼각형)
    rw = int(size * 0.62 * scale)
    rh = int(size * 0.24 * scale)
    apex_y = by0 - rh
    d.polygon(
        [(cx, apex_y), (cx - rw // 2, by0 + max(2, int(size * 0.012))), (cx + rw // 2, by0 + max(2, int(size * 0.012)))],
        fill=ROOF,
    )
    # 지붕 아래 그늘 띠
    d.polygon(
        [(cx - rw // 2, by0 + int(size * 0.012)), (cx + rw // 2, by0 + int(size * 0.012)),
         (cx + rw // 2 - int(rw * 0.06), by0 + int(size * 0.03)), (cx - rw // 2 + int(rw * 0.06), by0 + int(size * 0.03))],
        fill=ROOF_DARK,
    )

    # 창문 (노란 불) + 문
    ww = int(bw * 0.30)
    wh = int(bh * 0.34)
    wy = by0 + int(bh * 0.18)
    wx = cx - int(bw * 0.36) - ww // 2
    d.rounded_rectangle([wx, wy, wx + ww, wy + wh], radius=max(2, int(size * 0.012)), fill=WINDOW)
    # 창틀 십자
    lw = max(1, int(size * 0.008))
    d.line([(wx + ww // 2, wy), (wx + ww // 2, wy + wh)], fill=CREAM, width=lw)
    d.line([(wx, wy + wh // 2), (wx + ww, wy + wh // 2)], fill=CREAM, width=lw)

    # 문
    dw = int(bw * 0.24)
    dh = int(bh * 0.50)
    dx = cx + int(bw * 0.20)
    dy1 = by1
    d.rounded_rectangle([dx, dy1 - dh, dx + dw, dy1], radius=max(2, int(size * 0.012)), fill=ROOF)
    d.ellipse([dx + dw - int(dw * 0.30), dy1 - dh // 2, dx + dw - int(dw * 0.12), dy1 - dh // 2 + int(dw * 0.18)], fill=CREAM)

    # 별 하나 (오른쪽 위)
    sprite = max(3, int(size * 0.026 * scale))
    sx = int(size * 0.76)
    sy = int(size * 0.22) + oy
    d.polygon(
        [(sx, sy - sprite * 2), (sx + int(sprite * 0.6), sy - int(sprite * 0.5)),
         (sx + sprite * 2, sy), (sx + int(sprite * 0.6), sy + int(sprite * 0.5)),
         (sx, sy + sprite * 2), (sx - int(sprite * 0.6), sy + int(sprite * 0.5)),
         (sx - sprite * 2, sy), (sx - int(sprite * 0.6), sy - int(sprite * 0.5))],
        fill=STAR,
    )

    # 아래 '천재들의 놀이터' 글자 띠
    if not label:
        return img

    band_h = int(size * 0.150 * scale)
    band_top = size - band_h - int(size * 0.070 * scale)
    band_pad = int(size * 0.09)
    if size >= 120:
        d.rounded_rectangle(
            [band_pad, band_top, size - band_pad, band_top + band_h],
            radius=max(4, int(band_h * 0.42)),
            fill=(255, 255, 255),
        )
        text = "천재들의 놀이터"
        max_w = (size - band_pad * 2) - int(size * 0.05)
        fs = int(band_h * 0.60)
        f = font(fs)
        tb = d.textbbox((0, 0), text, font=f)
        tw, th = tb[2] - tb[0], tb[3] - tb[1]
        # 긴 이름이 띠 밖으로 넘치지 않게 글자 크기를 줄여 맞춤
        while tw > max_w and fs > 8:
            fs -= 1
            f = font(fs)
            tb = d.textbbox((0, 0), text, font=f)
            tw, th = tb[2] - tb[0], tb[3] - tb[1]
        tx = (size - tw) // 2 - tb[0]
        ty = band_top + (band_h - th) // 2 - tb[1]
        d.text((tx, ty), text, font=f, fill=INK)

    return img


for name, size, scale, label, dy in (
    ("icon-180.png", 180, 0.94, True, 0.0),
    ("icon-192.png", 192, 0.94, True, 0.0),
    ("icon-512.png", 512, 0.94, True, 0.0),
    ("icon-maskable-512.png", 512, 0.72, False, 0.06),  # maskable 은 안전 영역(중앙 80%) 안으로
):
    make(size, scale, label, dy).save(name, "PNG", optimize=True)
    print("wrote", name, size)
