"""Generate public/landing/skyline.svg: the hero's buildings and their continuation below it.

Usage: python3 scripts/generate-skyline.py public/landing/skyline.svg

Based on the Figma "fake-buildings" lines (104:547), shifted into hero coordinates
(+114.03 y). Each building is a front face + right side face; verticals lean toward a
point above the frame (worm's-eye view). Windows are placed with a bilinear map over each
face, with rows getting taller toward the bottom (closer to the viewer) and flattening
toward a horizontal eye level below the frame.

Faces are opaque (dark, sky-matched gradients) so the sun can sit *behind* the buildings
and rise past them. The drawing extends 80px beyond the frame on each side (viewBox
-80..1540) so the hero can slide the group sideways without exposing an edge.

The hero shows y 0..913 (the frame). Below that the buildings carry on for BASE_H and fade out
into the dark band under the hero (components/landing/skyline.tsx).
Keep it an SVG: the strokes are hairlines at any size (non-scaling-stroke), which an image can't
do, and the file is ~6 KB gzipped.
"""
import sys

DY = 114.03
def L(x1, y1, x2, y2):
    return ((x1, y1 + DY), (x2, y2 + DY))

L1 = L(161.718, 799.865, 245.718, 182.865)
L2 = L(253.122, 184.441, 569.122, 125.441)
L3 = L(580.712, 133.894, 637.863, 884.883)
L4 = L(582.663, 130.714, 658.663, 287.714)
L5 = L(663.706, 297.847, 759.706, 852.847)
L6 = L(896.713, 799.934, 895.722, 445.934)
L7 = L(911.117, 440.442, 1238.12, 376.442)
L8 = L(1253.69, 381.798, 1393.69, 884.798)
L9 = L(1260.67, 395.726, 1326.67, 541.817)
L10 = L(1326.69, 541.773, 1435.69, 866.773)
L11 = L(0.106643, 302.444, 142.107, 271.444)
L12 = L(146.711, 276.983, 93.7107, 799.983)
L13 = L(155.567, 270.579, 223.567, 338.579)
L14 = L(1425.72, 799.977, 1358.72, 59.9773)
L15 = L(1357.03, 59.4661, 1509.03, 0.466117)

def meet(a, b):
    (x1, y1), (x2, y2) = a
    (x3, y3), (x4, y4) = b
    d = (x1 - x2) * (y3 - y4) - (y1 - y2) * (x3 - x4)
    t = ((x1 - x3) * (y3 - y4) - (y1 - y3) * (x3 - x4)) / d
    return (x1 + t * (x2 - x1), y1 + t * (y2 - y1))

def at_y(line, y):
    (x1, y1), (x2, y2) = line
    return (x1 + (y - y1) * (x2 - x1) / (y2 - y1), y)

def at_x(line, x):
    (x1, y1), (x2, y2) = line
    return (x, y1 + (x - x1) * (y2 - y1) / (x2 - x1))

def vline(p, q):  # a line through two points
    return (p, q)

GROUND = 1010.0  # eye level sits below the frame, so rows flatten toward the bottom

def face(tl, tr, left_edge, right_edge):
    return dict(tl=tl, tr=tr, bl=at_y(left_edge, GROUND), br=at_y(right_edge, GROUND),
                le=left_edge, re=right_edge)

def lerp(a, b, t):
    return (a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t)

def P(f, u, v):
    top = lerp(f["tl"], f["tr"], u)
    bot = lerp(f["bl"], f["br"], u)
    return lerp(top, bot, v)

def rows(n, r=1.07):
    # cumulative row boundaries 0..1, each row r times taller than the one above
    tot = sum(r ** k for k in range(n))
    out, acc = [0.0], 0.0
    for k in range(n):
        acc += r ** k
        out.append(acc / tot)
    return out

def fmt(p):
    return f"{p[0]:.1f} {p[1]:.1f}"

def poly(pts):
    return "M" + " L".join(fmt(p) for p in pts) + " Z"

# ---------- buildings ----------
B1_tr = meet(L11, L12)
B1_side_tl = meet(L12, L13)
B1_side_tr = meet(L13, L1)
B2_tl = meet(L1, L2)
B2_tr = meet(L2, L3)
B2_side_tr = meet(L4, L5)
B3_tl = meet(L6, L7)
B3_tr = meet(L7, L8)
B3_side_tr = meet(L9, L10)
B4_tl = meet(L14, L15)

VB_LEFT, VB_RIGHT = -80, 1540  # drawing extends past the 0..1454 frame
LEFT_OFF = vline((VB_LEFT - 20, 0), (VB_LEFT - 20, 1000))
RIGHT_OFF = vline((VB_RIGHT + 20, 0), (VB_RIGHT + 20, 1000))

faces = {
    # name: (face geometry, kind)
    "b1_front": face(at_x(L11, VB_LEFT - 20), B1_tr, LEFT_OFF, L12),
    "b1_side": face(B1_side_tl, B1_side_tr, L12, L1),
    "b2_front": face(B2_tl, B2_tr, L1, L3),
    "b2_side": face(B2_tr, B2_side_tr, L3, L5),
    "b3_front": face(B3_tl, B3_tr, L6, L8),
    "b3_side": face(B3_tr, B3_side_tr, L8, L10),
    "b4_front": face(B4_tl, at_x(L15, VB_RIGHT + 20), L14, RIGHT_OFF),
}

def outline(f):
    return [f["tl"], f["tr"], f["br"], f["bl"]]

# Draw back to front: b4, b3, b1, b2 (b2 hides b1's side face, b3 is further back than b2)
order = ["b4_front", "b3_side", "b3_front", "b1_side", "b1_front", "b2_side", "b2_front"]

# Opaque face fills: the hero sky (ink -> midnight) with 2.5% / 6% white mixed in, top to
# bottom of the frame (then fading out below it). They hide the sun behind the buildings.
FILL_STOPS = {"front": ("#080a18", "#171d3a"), "side": ("#111320", "#1f2541")}

def windows(f, cols, nrows, mu=0.2, mv=0.32, skip_top=1, umin=0.0, umax=1.0):
    rb = rows(nrows)
    out = []
    span = (umax - umin) / cols
    for i in range(skip_top, nrows):
        v0, v1 = rb[i], rb[i + 1]
        h = v1 - v0
        for j in range(cols):
            u0 = umin + j * span
            u1 = u0 + span
            w = u1 - u0
            a, b = u0 + w * mu, u1 - w * mu
            c, d = v0 + h * mv, v1 - h * mv * 0.6
            out.append(poly([P(f, a, c), P(f, b, c), P(f, b, d), P(f, a, d)]))
    return out

def floor_lines(f, nrows, skip_top=1):
    rb = rows(nrows)
    return [f"M{fmt(P(f, 0, v))} L{fmt(P(f, 1, v))}" for v in rb[skip_top:-1]]

def mullions(f, cols):
    return [f"M{fmt(P(f, j / cols, 0.03))} L{fmt(P(f, j / cols, 1))}" for j in range(1, cols)]

def parapet(f, v=0.022):
    return f"M{fmt(P(f, 0, v))} L{fmt(P(f, 1, v))}"

detail = {
    # punched windows
    "b2_front": dict(win=windows(faces["b2_front"], cols=7, nrows=17), par=True),
    "b2_side": dict(lines=floor_lines(faces["b2_side"], 17), par=True),
    "b3_front": dict(win=windows(faces["b3_front"], cols=6, nrows=11), par=True),
    "b3_side": dict(lines=floor_lines(faces["b3_side"], 11), par=True),
    # glass tower: floor lines + mullions
    "b4_front": dict(lines=floor_lines(faces["b4_front"], 22) + mullions(faces["b4_front"], 3), par=True),
    "b1_front": dict(lines=floor_lines(faces["b1_front"], 16) + mullions(faces["b1_front"], 3), par=True),
    "b1_side": dict(lines=floor_lines(faces["b1_side"], 16), par=False),
}

# Rooftop details (verticals lean like the building edges)
def lean_up(f, u, length):
    # direction of the face's vertical at u, pointing up
    top, bot = P(f, u, 0), P(f, u, 1)
    dx, dy = top[0] - bot[0], top[1] - bot[1]
    n = (dx * dx + dy * dy) ** 0.5
    return top, (top[0] + dx / n * length, top[1] + dy / n * length)

roof = []
# antenna on the big building
base, tip = lean_up(faces["b2_front"], 0.1, 48)
roof.append(f"M{fmt(base)} L{fmt(tip)}")
# small rooftop unit on the right-hand building
f3 = faces["b3_front"]
a0, a1 = lean_up(f3, 0.18, 26)
b0, b1 = lean_up(f3, 0.36, 26)
# closed + filled so the sun can't show through it
roof_unit = f"M{fmt(a0)} L{fmt(a1)} L{fmt(b1)} L{fmt(b0)} Z"

OUT_OP, WIN_OP, LINE_OP, PAR_OP = 0.42, 0.17, 0.12, 0.26

# ---------- output ----------
# The frame is y 0..FRAME. Below it the buildings carry on for BASE_H and fade out: windows and
# floor lines by eye level (GROUND), edges by the bottom of the drawing (H). The faces stay opaque
# and turn the band's color (the `nightfall` token) by H: the page fades the day sky between them
# out over the same stretch, behind them, so it must not show through.
FRAME, BASE_H = 913, 320
H = FRAME + BASE_H
NIGHTFALL = "#181f3c"

def column(f):
    # the face, carried on down its side edges to the bottom of the drawing
    return [f["tl"], f["tr"], at_y(f["re"], H), at_y(f["le"], H)]

def sides(f):
    # the face's outline: its top and side edges (the bottom is faded out)
    return f"M{fmt(at_y(f['le'], H))} L{fmt(f['tl'])} L{fmt(f['tr'])} L{fmt(at_y(f['re'], H))}"

def vgrad(gid, stops, y2):
    # vertical gradient in frame units from y 0 to y2; stops are (y, color, opacity)
    s = "".join(f'<stop offset="{y / y2:.5f}" stop-color="{c}"' + ("" if o == 1 else f' stop-opacity="{o}"') + "/>"
                for y, c, o in stops)
    return f'<linearGradient id="{gid}" x1="0" y1="0" x2="0" y2="{y2}" gradientUnits="userSpaceOnUse">{s}</linearGradient>'

VB_W = VB_RIGHT - VB_LEFT
parts = [f'<svg xmlns="http://www.w3.org/2000/svg" width="{VB_W}" height="{H}" viewBox="{VB_LEFT} 0 {VB_W} {H}" fill="none">',
         '<style>path{vector-effect:non-scaling-stroke}</style>', '<defs>']
for kind, (top, bottom) in FILL_STOPS.items():
    parts.append(vgrad(f"fill-{kind}", [(0, top, 1), (FRAME, bottom, 1), (H, NIGHTFALL, 1)], H))
# Stroke paints: solid white down to the frame's bottom, then fading out
parts.append(vgrad("fade-long", [(FRAME, "#fff", 1), (H, "#fff", 0)], H))
parts.append(vgrad("fade-short", [(FRAME, "#fff", 1), (GROUND, "#fff", 0)], GROUND))
parts.append('</defs>')
parts.append('<g stroke="#fff" stroke-linejoin="round">')
for name in order:
    f = faces[name]
    kind = "front" if name.endswith("front") else "side"
    d = detail[name]
    parts.append(f'<g id="{name}">')
    parts.append(f'<path d="{poly(column(f))}" fill="url(#fill-{kind})" stroke="none"/>')
    if "win" in d:
        parts.append(f'<path d="{" ".join(d["win"])}" stroke="url(#fade-short)" stroke-opacity="{WIN_OP}"/>')
    if "lines" in d:
        parts.append(f'<path d="{" ".join(d["lines"])}" stroke="url(#fade-short)" stroke-opacity="{LINE_OP}"/>')
    if d.get("par"):
        parts.append(f'<path d="{parapet(f)}" stroke-opacity="{PAR_OP}"/>')
    parts.append(f'<path d="{sides(f)}" stroke="url(#fade-long)" stroke-opacity="{OUT_OP}"/>')
    parts.append('</g>')
parts.append(f'<path d="{" ".join(roof)}" stroke-opacity="{OUT_OP}"/>')
parts.append(f'<path d="{roof_unit}" fill="url(#fill-front)" stroke-opacity="{OUT_OP}"/>')
parts.append('</g></svg>')
open(sys.argv[1], "w").write("\n".join(parts) + "\n")
print(f"ok ({VB_W} x {H})")
