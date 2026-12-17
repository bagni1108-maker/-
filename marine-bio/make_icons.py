#!/usr/bin/env python3
"""해양·민물 생물 아카이브 아이콘 생성 (192/512/180 + maskable 512)."""
from PIL import Image, ImageDraw

DEEP = (8, 19, 28)
TOP = (11, 93, 122)
ACCENT = (56, 189, 248)


def gradient(size):
    img = Image.new("RGB", (size, size), DEEP)
    d = ImageDraw.Draw(img)
    for y in range(size):
        t = y / max(1, size - 1)
        # 위쪽은 짙은 청록, 아래로 갈수록 심해
        r = int(TOP[0] * (1 - t) + DEEP[0] * t)
        g = int(TOP[1] * (1 - t) + DEEP[1] * t)
        b = int(TOP[2] * (1 - t) + DEEP[2] * t)
        d.line([(0, y), (size, y)], fill=(r, g, b))
    return img


def draw_fish(d, size, scale=1.0, cx=None, cy=None):
    cx = size * 0.5 if cx is None else cx
    cy = size * 0.52 if cy is None else cy
    body_w = size * 0.46 * scale
    body_h = size * 0.28 * scale

    # 꼬리
    tail = [
        (cx - body_w * 0.42, cy),
        (cx - body_w * 0.96, cy - body_h * 0.78),
        (cx - body_w * 0.96, cy + body_h * 0.78),
    ]
    d.polygon(tail, fill=(255, 255, 255, 255))

    # 몸통
    d.ellipse(
        [cx - body_w * 0.55, cy - body_h * 0.55, cx + body_w * 0.55, cy + body_h * 0.55],
        fill=(255, 255, 255, 255),
    )
    # 위 지느러미
    d.polygon(
        [
            (cx - body_w * 0.10, cy - body_h * 0.52),
            (cx + body_w * 0.16, cy - body_h * 1.02),
            (cx + body_w * 0.30, cy - body_h * 0.44),
        ],
        fill=(255, 255, 255, 255),
    )
    # 눈
    eye_r = size * 0.028 * scale
    d.ellipse(
        [cx + body_w * 0.28 - eye_r, cy - body_h * 0.18 - eye_r,
         cx + body_w * 0.28 + eye_r, cy - body_h * 0.18 + eye_r],
        fill=(11, 93, 122, 255),
    )


def draw_bubbles(d, size, scale=1.0):
    specs = [(0.30, 0.30, 0.035), (0.22, 0.20, 0.022), (0.37, 0.16, 0.014)]
    for fx, fy, fr in specs:
        r = size * fr * scale
        x = size * 0.5 + (fx - 0.5) * size * scale * 0.9
        y = size * 0.5 + (fy - 0.5) * size * scale * 0.9
        d.ellipse([x - r, y - r, x + r, y + r], outline=ACCENT + (230,), width=max(2, int(size * 0.008)))


def make(path, size, scale=1.0, rounded=False, radius_ratio=0.22):
    img = gradient(size).convert("RGBA")
    layer = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    draw_fish(d, size, scale)
    draw_bubbles(d, size, scale)
    img = Image.alpha_composite(img, layer)
    if rounded:
        mask = Image.new("L", (size, size), 0)
        ImageDraw.Draw(mask).rounded_rectangle(
            [0, 0, size - 1, size - 1], radius=int(size * radius_ratio), fill=255
        )
        img.putalpha(mask)
    img.save(path, "PNG")
    print("wrote", path, size)


if __name__ == "__main__":
    make("icon-512.png", 512, scale=1.0, rounded=True)
    make("icon-192.png", 192, scale=1.0, rounded=True)
    make("icon-180.png", 180, scale=1.0, rounded=False)  # iOS가 직접 둥글게 자름
    make("icon-maskable-512.png", 512, scale=0.72, rounded=False)  # 안전 영역 안쪽
