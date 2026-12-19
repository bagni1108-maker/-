# 예강 공부방 — 홈 화면 아이콘 생성 (192 / 512 / maskable 512 / apple-touch 180)
# 차분한 연둣빛·아이보리 바탕에 펼친 책과 새싹, 아래에 '예강 공부방' 이름 띠
import math
from PIL import Image, ImageDraw, ImageFont

BG_TOP = (201, 222, 213)      # 연한 연둣빛 하늘
BG_BOT = (250, 246, 236)      # 아이보리
COVER = (78, 122, 99)         # 차분한 진초록 책표지
PAGE = (255, 255, 255)
PAGE_LINE = (198, 213, 206)
SPINE = (205, 222, 214)
STEM = (78, 122, 99)
LEAF_A = (110, 163, 127)
LEAF_B = (90, 143, 109)
LEAF_C = (124, 177, 140)
STAR = (229, 190, 106)
INK = (46, 58, 54)

FONT_PATHS = (
    "/usr/share/fonts/pickle-hwp/NotoSansCJKkr-Regular.ttf",
    "/usr/share/fonts/opentype/noto/NotoSansCJKkr-Regular.otf",
    "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
)


def font(size):
    for path in FONT_PATHS:
        try:
            return ImageFont.truetype(path, int(size))
        except OSError:
            continue
    return ImageFont.load_default()


def leaf_points(bx, by, length, half_w, angle_deg, steps=18):
    """잎사귀: base(bx,by)에서 angle 방향으로 뻗고 가운데가 부푼 모양"""
    a = math.radians(angle_deg)
    ca, sa = math.cos(a), math.sin(a)
    pts_top, pts_bot = [], []
    for i in range(steps + 1):
        t = i / steps
        d = t * length
        hw = half_w * (math.sin(math.pi * t) ** 0.75)
        px, py = bx + ca * d, by + sa * d
        pts_top.append((px - sa * hw, py + ca * hw))
        pts_bot.append((px + sa * hw, py - ca * hw))
    return pts_top + pts_bot[::-1]


def star_points(cx, cy, r, inner=0.36):
    pts = []
    for i in range(8):
        ang = math.radians(-90 + i * 45)
        rad = r if i % 2 == 0 else r * inner
        pts.append((cx + math.cos(ang) * rad, cy + math.sin(ang) * rad))
    return pts


def make(size, scale=1.0, label=True, dy=0.0):
    img = Image.new("RGB", (size, size), BG_TOP)
    d = ImageDraw.Draw(img)

    for y in range(size):
        t = y / max(1, size - 1)
        d.line(
            [(0, y), (size, y)],
            fill=(
                int(BG_TOP[0] + (BG_BOT[0] - BG_TOP[0]) * t),
                int(BG_TOP[1] + (BG_BOT[1] - BG_TOP[1]) * t),
                int(BG_TOP[2] + (BG_BOT[2] - BG_TOP[2]) * t),
            ),
        )

    # 디자인 좌표(512 기준) → 실제 픽셀
    u = (size / 512.0) * scale
    cy = size * 0.46 + dy * size

    def P(x, y):
        return (size / 2 + (x - 256) * u, cy + (y - 256) * u)

    # 1) 책표지
    x0, y0 = P(86, 268)
    x1, y1 = P(426, 420)
    d.rounded_rectangle([x0, y0, x1, y1], radius=max(2, int(16 * u)), fill=COVER)

    # 2) 펼친 책 페이지 (왼쪽·오른쪽)
    d.polygon([P(110, 248), P(252, 268), P(252, 404), P(110, 384)], fill=PAGE)
    d.polygon([P(402, 248), P(260, 268), P(260, 404), P(402, 384)], fill=PAGE)

    # 3) 책갈피 선(가운데 접힘)
    d.line([P(256, 272), P(256, 402)], fill=SPINE, width=max(1, int(6 * u)))

    # 4) 페이지 위 글줄
    lw = max(1, int(5 * u))
    for off in (42, 64, 86, 108):
        # 왼쪽 페이지
        d.line([P(130, 251 + off), P(232, 265 + off)], fill=PAGE_LINE, width=lw)
        # 오른쪽 페이지
        d.line([P(280, 265 + off), P(382, 251 + off)], fill=PAGE_LINE, width=lw)

    # 5) 새싹 (줄기 + 잎 세 장)
    d.line([P(256, 274), P(256, 192)], fill=STEM, width=max(1, int(9 * u)))
    d.polygon([P(*p) for p in leaf_points(252, 224, 66, 22, 207)], fill=LEAF_A)
    d.polygon([P(*p) for p in leaf_points(261, 208, 72, 24, -32)], fill=LEAF_B)
    d.polygon([P(*p) for p in leaf_points(256, 196, 38, 14, -90)], fill=LEAF_C)

    # 6) 반짝이 별
    d.polygon([P(*p) for p in star_points(398, 152, 24)], fill=STAR)
    d.polygon([P(*p) for p in star_points(100, 180, 10)], fill=STAR)

    # 7) 아래 '예강 공부방' 이름 띠 (maskable 은 잘릴 수 있어 끔)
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
        text = "예강 공부방"
        max_w = (size - band_pad * 2) - int(size * 0.05)
        fs = int(band_h * 0.60)
        f = font(fs)
        tb = d.textbbox((0, 0), text, font=f)
        tw, th = tb[2] - tb[0], tb[3] - tb[1]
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
    ("icon-180.png", 180, 0.90, True, 0.0),
    ("icon-192.png", 192, 0.90, True, 0.0),
    ("icon-512.png", 512, 0.90, True, 0.0),
    ("icon-maskable-512.png", 512, 0.72, False, 0.02),  # maskable 은 안전 영역(중앙 80%) 안으로
):
    make(size, scale, label, dy).save(name, "PNG", optimize=True)
    print("wrote", name, size)
