"""Draws the stains on the kitchen printout: static/img/coffee-ring.png and static/img/plum-stain.png.

Liquid dries darkest along its edge, so each stain has a wobbly outline, a dark rim and a pale middle. Needs only Python.
Run from the devlog root: python tools/stains.py
"""
import math, random, struct, zlib

SIZE = 320  # twice the size it is shown at


def noise(seed, cells):
    """Smooth 2D noise from -1 to 1 over the picture, with this many cells across."""
    rng = random.Random(seed)
    grid = [[rng.uniform(-1, 1) for _ in range(cells + 2)] for _ in range(cells + 2)]

    def at(x, y):
        u, v = x / SIZE * cells, y / SIZE * cells
        i, j = int(u), int(v)
        s, t = u - i, v - j
        s, t = s * s * (3 - 2 * s), t * t * (3 - 2 * t)
        top = grid[j][i] + (grid[j][i + 1] - grid[j][i]) * s
        low = grid[j + 1][i] + (grid[j + 1][i + 1] - grid[j + 1][i]) * s
        return top + (low - top) * t
    return at


def step(low, high, value):
    t = min(1.0, max(0.0, (value - low) / (high - low)))
    return t * t * (3 - 2 * t)


def dried(inside, rim, middle):
    """Strength of a dried puddle, `inside` pixels in from its edge: crisp outside, dark rim, paler middle."""
    return step(-0.8, 0.8, inside) * (middle + (1 - middle) * math.exp(-max(0.0, inside) / rim))


def save(path, colour, strength):
    """strength(x, y) from 0 to 1 becomes the picture's alpha."""
    rows = bytearray()
    for y in range(SIZE):
        rows.append(0)
        for x in range(SIZE):
            rows += bytes((*colour, round(255 * min(1.0, max(0.0, strength(x, y))) / 6) * 6 % 256))
    chunk = lambda kind, data: struct.pack(">I", len(data)) + kind + data + struct.pack(">I", zlib.crc32(kind + data))
    with open(path, "wb") as out:
        out.write(b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", struct.pack(">IIBBBBB", SIZE, SIZE, 8, 6, 0, 0, 0))
                  + chunk(b"IDAT", zlib.compress(bytes(rows), 9)) + chunk(b"IEND", b""))


wide, middle, fine, grain = noise(3, 4), noise(8, 11), noise(21, 34), noise(34, 110)


def wobble(x, y, amount):
    return amount * (wide(x, y) + 0.45 * middle(x, y) + 0.18 * fine(x, y))


def drop(x, y, cx, cy, radius, rim=2.5, pale=0.4):
    return dried(radius - math.hypot(x - cx, y - cy) + wobble(x, y, radius * 0.3), rim, pale)


def print_of_cup(x, y, cx, cy, radius, seed_angle):
    """One print of the cup's foot: a band that swells, thins and breaks off on its way round."""
    dx, dy = x - cx, (y - cy) * 1.025
    away, angle = math.hypot(dx, dy), math.atan2(dy, dx) - seed_angle
    wet = 0.5 + 0.5 * math.cos(angle) + 0.38 * math.sin(2 * angle + 1.1) + 0.24 * math.sin(5 * angle + 0.4) + 0.5 * middle(x, y)
    if wet <= 0:
        return 0.0
    width = 1.0 + 6.5 * step(0.1, 1.5, wet) + 1.2 * fine(x, y)
    off = away - radius - wobble(x, y, 2.6) - width * 0.35
    return dried(width - abs(off), 2.2, 0.42) * step(0.0, 0.5, wet)


def coffee(x, y):
    first = print_of_cup(x, y, 152, 166, 128, 2.5)
    second = 0.42 * print_of_cup(x, y, 164, 158, 127, -0.5)
    run = 0.8 * drop(x, y, 62 + 0.25 * (y - 262), 262, 13) if y > 230 else 0.0
    specks = max(drop(x, y, 262, 36, 7), drop(x, y, 283, 54, 3.2), drop(x, y, 24, 290, 4))
    haze = 0.07 * step(128, 118, math.hypot(x - 152, y - 166)) * (1 + wide(x, y))
    return (max(first, second, run, 0.7 * specks) * 0.66 + haze) * (0.86 + 0.2 * grain(x, y))


def plum(x, y):
    """A blob of plum that was wiped once towards the right, and what it spattered."""
    dx, dy = x - 120, y - 170
    body = dried(62 - math.hypot(dx * (0.95 if dx < 0 else 0.72), dy * 1.2) + wobble(x, y, 30), 5, 0.42)
    smear = 0.3 * step(0, 60, dx) * step(250, 130, dx) * step(26, 8, abs(dy + 8 + 0.12 * dx + 9 * wide(x, y))) * (0.6 + 0.6 * fine(x, y * 1.0))
    spots = max(drop(x, y, 236, 236, 9), drop(x, y, 262, 92, 5), drop(x, y, 208, 262, 4), drop(x, y, 50, 82, 5))
    return max(body, smear, 0.85 * spots) * 0.62 * (0.85 + 0.25 * grain(x, y))


save("static/img/coffee-ring.png", (122, 64, 14), coffee)
save("static/img/plum-stain.png", (104, 34, 62), plum)
