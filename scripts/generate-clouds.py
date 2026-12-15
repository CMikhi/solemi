"""Generate the hero's cloud layers: public/landing/clouds-back.webp and clouds-front.webp.

Usage: python3 scripts/generate-clouds.py

Two steps:
  1. This script draws each layer as an SVG with filters (scripts/assets/clouds-{back,front}.svg).
     Those SVGs are the source. Don't serve them: browsers re-run the filters on every redraw at
     a new pixel density (every zoom step), which froze the page.
  2. It then runs scripts/bake-clouds.mjs, which renders them once in headless Chrome and saves
     the result as the images the hero uses.

Source: the blocked-in cloud banks in Figma's pre-load frame ("Group 14", node 143:1054),
exported to scripts/assets/clouds-figma.svg. Each bank is drawn as a solid mass in the
bank's own shape, with ragged, chunky edges from the same noise texture the Figma group
uses (fractal noise ~0.018, displacement 124). A light fringe of thin streaks runs along the
bank's slope and curls around its edges, so the blocks stay soft and cloud-like.

Output is `mist` (#e8ecff) with alpha, in frame coordinates (Figma 1454 x 913, pre-load
placement), viewBox VB below. The hero sets each layer's opacity (faint at night, brighter
by day) and moves it with its own parallax factor.
"""
import re
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "scripts/assets/clouds-figma.svg"
OUT = ROOT / "scripts/assets"

# Figma placement of the exported group in the pre-load frame (group 143:1054 plus its
# effect padding: inset -6.96% / -3.5%).
OFFSET_X, OFFSET_Y = -231.08, 174.97

# Output viewBox in frame coordinates (keep in sync with CLOUDS_VB in hero-scene.ts)
VB = (-300, 100, 2060, 1200)

# Cloud color: the brand's `mist`, as 0..1 RGB for the filter's color matrix.
MIST = (0xE8 / 255, 0xEC / 255, 0xFF / 255)

# Figma's texture on the cloud group: noise frequency, octaves, seed and displacement.
GRAIN = dict(freq=0.0182, octaves=3, seed=4715, scale=124)

paths = {
    m.group(1): m.group(2)
    for m in re.finditer(r'<path id="([^"]+)" d="([^"]+)"', SOURCE.read_text())
}

# Banks: Figma path, slope of the bank (degrees; streaks run along it), pivot, noise seeds.
# Left banks rise toward the upper left, right banks toward the upper right.
BANKS = {
    "back": [
        dict(path="Union", angle=36, pivot=(300, 560), seed=11, warp_seed=5),
        dict(path="Union_3", angle=-28, pivot=(1250, 640), seed=23, warp_seed=9),
    ],
    "front": [
        dict(path="Union_2", angle=34, pivot=(260, 760), seed=37, warp_seed=13),
        dict(path="Union_4", angle=-26, pivot=(1250, 760), seed=41, warp_seed=17),
    ],
}

# Look of each layer.
#   soft:   blur on the block's edge (px). Low keeps the chunky Figma silhouette.
#   shade:  how much fainter the base of a block is than its top (0 = flat fill).
#   fringe: how far the wispy streaks reach past the block's edge (blur radius, px).
#   freq / warp / gain / bias: streak noise (along-slope, across-slope), how much it curves,
#           and its contrast. wisp: strength of the streaks.
STYLE = {
    "back": dict(soft=2.2, shade=0.3, fringe=34, freq=(0.0016, 0.018), warp=170,
                 gain=3.0, bias=-1.55, wisp=0.55),
    "front": dict(soft=1.6, shade=0.3, fringe=28, freq=(0.0019, 0.024), warp=140,
                  gain=3.2, bias=-1.6, wisp=0.6),
}


def bank_svg(layer: str, i: int, bank: dict) -> tuple[str, str]:
    st = STYLE[layer]
    fid = f"cloud-{layer}-{i}"
    fx, fy = st["freq"]
    r, g, b = (f"{c:.3f}" for c in MIST)
    w = st["wisp"]
    filt = f"""
  <filter id="{fid}" x="-30%" y="-30%" width="160%" height="160%" color-interpolation-filters="sRGB">
    <feTurbulence type="fractalNoise" baseFrequency="{GRAIN['freq']}" numOctaves="{GRAIN['octaves']}" seed="{GRAIN['seed']}" result="grain"/>
    <feDisplacementMap in="SourceGraphic" in2="grain" scale="{GRAIN['scale']}" xChannelSelector="R" yChannelSelector="G" result="mass"/>
    <feGaussianBlur in="mass" stdDeviation="{st['soft']}" result="block"/>
    <feGaussianBlur in="block" stdDeviation="{st['fringe']}" result="field"/>
    <feTurbulence type="fractalNoise" baseFrequency="{fx} {fy}" numOctaves="4" seed="{bank['seed']}" result="streaks"/>
    <feTurbulence type="fractalNoise" baseFrequency="0.0032" numOctaves="2" seed="{bank['warp_seed']}" result="warp"/>
    <feDisplacementMap in="streaks" in2="warp" scale="{st['warp']}" xChannelSelector="R" yChannelSelector="G" result="curved"/>
    <feColorMatrix in="curved" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  {st['gain']} 0 0 0 {st['bias']}" result="wisps"/>
    <feComposite in="wisps" in2="field" operator="in" result="strands"/>
    <feColorMatrix in="strands" type="matrix" values="0 0 0 0 {r}  0 0 0 0 {g}  0 0 0 0 {b}  0 0 0 {w} 0" result="fringe"/>
    <feColorMatrix in="block" type="matrix" values="0 0 0 0 {r}  0 0 0 0 {g}  0 0 0 0 {b}  0 0 0 1 0" result="body"/>
    <feMerge><feMergeNode in="fringe"/><feMergeNode in="body"/></feMerge>
  </filter>"""
    a = bank["angle"]
    px, py = bank["pivot"]
    # The outer group is rotated so the (horizontal) streak noise runs along the bank's slope.
    # The inner group rotates the shape back into place. The fill's alpha shades the block
    # (see shade_gradient).
    body = f"""
  <g filter="url(#{fid})" transform="rotate({a} {px} {py})">
    <g transform="rotate({-a} {px} {py}) translate({OFFSET_X} {OFFSET_Y})">
      <path d="{paths[bank['path']]}" fill="url(#shade-{layer})"/>
    </g>
  </g>"""
    return filt, body


def shade_gradient(layer: str) -> str:
    # Top of the cloud banks fully opaque, base (1 - shade). userSpaceOnUse in the inner
    # group's coordinates, i.e. the Figma export's own (0..1015 tall).
    low = 1 - STYLE[layer]["shade"]
    return f"""
  <linearGradient id="shade-{layer}" gradientUnits="userSpaceOnUse" x1="0" y1="60" x2="0" y2="980">
    <stop offset="0" stop-color="#fff"/>
    <stop offset="1" stop-color="#fff" stop-opacity="{low}"/>
  </linearGradient>"""


for layer, banks in BANKS.items():
    filters, bodies = zip(*(bank_svg(layer, i, b) for i, b in enumerate(banks)))
    x, y, w, h = VB
    svg = (
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="{x} {y} {w} {h}">\n'
        f"<defs>{shade_gradient(layer)}{''.join(filters)}\n</defs>{''.join(bodies)}\n</svg>\n"
    )
    (OUT / f"clouds-{layer}.svg").write_text(svg)
    print(f"wrote scripts/assets/clouds-{layer}.svg ({len(svg)} bytes)", flush=True)

subprocess.run(["node", str(ROOT / "scripts/bake-clouds.mjs")], check=True)
