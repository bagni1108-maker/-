# 번호판 10 만들기 — 홈 화면 아이콘 생성 (192 / 512 / maskable 512 / apple-touch 180)
from PIL import Image, ImageDraw, ImageFont

BG_TOP = (10, 18, 34)
BG_BOT = (7, 12, 22)
PLATE = (249, 251, 255)
PLATE_EDGE = (34, 52, 90)
INK = (11, 18, 32)
ACCENT = (255, 209, 102)


def font(size, bold=True):
    for path in (
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf",
    ):
        try:
            return ImageFont.truetype(path, size)
        except OSError:
            continue
    return ImageFont.load_default()


def make(size, icon_fraction=0.78):
    img = Image.new("RGB", (size, size), BG_TOP)
    d = ImageDraw.Draw(img)
    # 세로 그라데이션 배경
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
    # 중앙 번호판
    pw = int(size * icon_fraction)
    ph = int(pw * 0.52)
    x0 = (size - pw) // 2
    y0 = (size - ph) // 2
    r = max(6, int(ph * 0.16))
    d.rounded_rectangle([x0, y0, x0 + pw, y0 + ph], radius=r, fill=PLATE, outline=PLATE_EDGE,
                        width=max(2, int(size * 0.012)))
    # 번호판 위쪽 어두운 띠 (한국 번호판 느낌)
    strip = max(4, int(ph * 0.13))
    d.rounded_rectangle([x0, y0, x0 + pw, y0 + strip], radius=r, fill=(30, 48, 84))
    d.rectangle([x0, y0 + strip // 2, x0 + pw, y0 + strip], fill=(30, 48, 84))
    # "10" 글자
    f = font(int(ph * 0.56))
    text = "10"
    tb = d.textbbox((0, 0), text, font=f)
    tw, th = tb[2] - tb[0], tb[3] - tb[1]
    tx = x0 + (pw - tw) // 2 - tb[0]
    ty = y0 + strip + (ph - strip - th) // 2 - tb[1]
    d.text((tx, ty), text, font=f, fill=INK)
    # 노란 점 하나 (속도/불꽃 느낌)
    dot = max(3, int(size * 0.018))
    d.ellipse([x0 + int(pw * 0.06), y0 + ph - int(ph * 0.28) - dot,
               x0 + int(pw * 0.06) + 2 * dot, y0 + ph - int(ph * 0.28) + dot], fill=ACCENT)
    return img


for name, size, frac in (
    ("icon-180.png", 180, 0.80),
    ("icon-192.png", 192, 0.80),
    ("icon-512.png", 512, 0.78),
    ("icon-maskable-512.png", 512, 0.62),  # maskable 은 안전 영역 안으로 줄임
):
    make(size, frac).save(name, "PNG", optimize=True)
    print("wrote", name, size)
