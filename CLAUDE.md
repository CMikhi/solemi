@AGENTS.md

# Solemi: design system rules (Figma → code)

Read these rules before turning a Figma design (via the Figma MCP server) into code in this repo.

> **Current state:** one page (the landing page) with brand and landing components. There's no
> generic `ui/` component library, no Storybook and no tests yet. The rules below set the
> conventions to follow as those get added.

---

## 0. Solemi style guide (source of truth for the look)

**Figma:** [Solemi → "branding section"](https://www.figma.com/design/SorUBQhZtZfZx9bBPsbLkt/Solemi?node-id=104-237)
(fileKey `SorUBQhZtZfZx9bBPsbLkt`, node `104:237`).

**Every UI change must follow this style guide.** It's still a work in progress. Before any UI
work, re-check it (`get_design_context` / `get_screenshot` on node `104:237`). If the
Figma frame has changed, update the tokens in `app/globals.css` and this section first.
Where the guide says nothing (e.g. the body font), follow the closest thing the guide
does define and **ask the user** rather than inventing a new direction.

The **landing page** ([Figma node `104:527`](https://www.figma.com/design/SorUBQhZtZfZx9bBPsbLkt/Solemi?node-id=104-527))
is the second reference. It set the UI font, type scale, card and shadow styles below. New
pages should look like they belong with it.

### Colors (Figma has no variables yet, so these are the raw swatches)
| Token / utility        | Hex       | Where it shows up in the guide                       |
| ---------------------- | --------- | ---------------------------------------------------- |
| `ink`                  | `#020412` | swatch 1: near-black                                 |
| `midnight`             | `#111735` | swatch 2: logo background (navy)                     |
| `sky`                  | `#83b0d9` | swatch 3                                             |
| `dusk`                 | `#785c8d` | swatch 4                                             |
| `sunset`               | `#fe8309` | swatch 5: orange of the logo sun                     |
| `sun`                  | `#f9c74a` | swatch 6: yellow of the logo sun                     |
| `sand`                 | `#f8dcaa` | swatch 7                                             |
| `twilight`             | `#3c345b` | landing page: decorative blocks, gradient mid-stop   |
| `haze`                 | `#547195` | landing page: about-section gradient end             |
| `zenith`               | haze + 25% midnight | hero day sky, top (behind nav + headline) |
| `canvas` / `background`| `#ece7e1` | warm off-white page backdrop                         |
| `surface`              | `#ffffff` | cards                                                |
| `mist`                 | `#e8ecff` | logo letter "S" on midnight                          |
| `foreground`           | `#111735` | default text color (= midnight)                      |
| `tide-*`               | deep `#142a53`, tint `#233c5b`, pale `#d7e9fa`, accent `#acd8ff`, glow `#7ebbfc` → glow-end `#afe8ff` | "Lower expenses" outcome card (blue) |
| `iris-*`               | deep `#231a4c`, tint `#41325e`, pale `#eae1fb`, accent `#decfff` | "Growing your team" outcome card (purple) |
| `lagoon-*`             | deep `#102f3c`, tint `#254a4c`, pale `#d9f3e9`, accent `#b9f3da` | "Save your team time" outcome card (green) |

The swatch names are ours. Figma leaves them unnamed, so if it names them later, rename the
tokens to match. `twilight` and `haze` come from the landing page, not the style guide
swatches. So do the `tide`/`iris`/`lagoon` sets ("What our clients see", node `104:776`). Use
those only inside the outcome card illustrations: deep = glass shadow (and dark text on accent),
tint = the glass's solid lower part, pale = small text and faint fills, accent = highlights.
Live/status dots in those panels use the brand `sunset`. Use only these colors. **Don't use Tailwind's default palette** (`zinc-*`,
`gray-*`, `blue-*` …) and don't use one-off hex values.

### Typography
- **Schibsted Grotesk** (`font-sans`, the default) is the UI and body face. It came from the
  landing page, because the style guide's Typography card is still empty. Scale (tracking −2%
  unless noted):

  | Utility        | Size  | Weight   | Use                                  |
  | -------------- | ----- | -------- | ------------------------------------ |
  | `text-display` | 80px (fluid, min 48px) | 600 | hero headline       |
  | `text-title`   | 60px / 66px (fluid, min 40px), tracking −3% | 500 | section titles |
  | `text-subtitle`| 30px  | 600      | step headings                        |
  | `text-lead`    | 20px  | 400      | body copy                            |
  | `text-body`    | 16px / 19.09px | 400 | nav, email text                 |
  | `text-caption` | 13px / 19.09px | 400 | meta, usually `text-midnight/73` |
  | `text-eyebrow` | 14px / 20px, +6% | 500 | capitals above a section title (with `uppercase`), after a `DotGridIcon`, `midnight/80` |
  | `text-card-title` | 30px / 36px | 400 | outcome card headings |
  | `text-copy`    | 18px / 28px, −1% | 400 | section lead and card copy (`midnight/75`), glass panel titles |
  | `text-metric`  | 40px / 1, −3% | 400 | big numbers in glass panels |
  | `text-small`   | 15px / 23px, no tracking | 400 | panel footers, tiles, footnotes |

  Weight, tracking and line-height come with each token, so don't add `font-*`/`tracking-*`.
  Ask before adding sizes outside this scale.
- **Merriweather** (`font-display`) is the brand face. It's only for the logo lettering
  (`text-logo`, Black 900) and style-guide headings (`text-heading`, Bold 27px).

### Surfaces & shape
- Page: `bg-background` (canvas `#ece7e1`). Content sits on white `bg-surface` cards. "What our
  clients see" sits on a full-width white `bg-surface` sheet.
- Card treatments:
  - Style guide panels: `rounded-card` (21px), no border, no shadow.
  - Landing page content cards and callouts: `rounded-md` (6px) `border border-black/15 shadow-card`.
  - Large feature card: `rounded-tile shadow-card-raised`.
  - Quiet panel on a dark backdrop (the "How we help refine" inbox): `rounded-card bg-canvas`
    with `midnight` text, no border, no shadow, rows split by `midnight/10` hairlines.
  - Decorative color blocks: `rounded-tile` (4.6px) in `midnight`, `midnight/73` or `twilight`.
  - Outcome card glass (after a reference the user shared): `rounded-2xl`, clipped, over a
    `rounded-lg` blurred backdrop. Layers: frosted (`bg-white/15 backdrop-blur-xl`, which also
    softens the backdrop's bottom edge), a tint that fades in from 50% to the solid tint color
    where the backdrop ends, film grain, then a `border-white/25` hairline on top.
    `shadow-glass` colored with the card's deep color at 28%. White text, `white/20` rules,
    `white/70` captions, pills `rounded-full border-white/25 bg-white/10`.
  - Film grain: `public/textures/grain.png` (128px tile of noise around 50% gray, from
    `scripts/generate-grain.mjs`) as a CSS background with `mix-blend-overlay` (opacity 25% on
    backdrops, 20% on glass). It's the one image served as a CSS background, because it tiles.
- Dark bands use `bg-midnight` with `text-mist`. The hero is a vertical `ink → midnight`
  gradient.
- Light theme only. There's no dark mode in the guide, so don't add `dark:` variants.

### Logo
- **Mark:** a Merriweather Black "S" in `mist` on a `midnight` square, with an orange-to-yellow
  sun circle overlapping its lower right. The sun graphic is saved at
  [public/brand/logo-sun.svg](public/brand/logo-sun.svg) (48×48). Use that file and don't redraw it.
- **Wordmark:** "S" + sun + "lemi". The sun stands in for the "o" in Merriweather Black, `mist`
  on dark backgrounds. Use [`<SolemiLogo />`](components/brand/solemi-logo.tsx). The
  style guide's large wordmark slot is still a placeholder.
- **Avatar:** 40px midnight circle with "S" and sun: [`<SolemiAvatar />`](components/brand/solemi-avatar.tsx).
- **Hero art:** white-outlined buildings seen from below at an angle. The style:
  - Outline: white at 42% opacity.
  - Windows: white at about 17%.
  - Faces: opaque dark fills that match the sky, so the sun can pass behind them.
  - Strokes: hairline at every width.

  The art is `public/landing/skyline.svg`, generated by `scripts/generate-skyline.py` from
  Figma's "fake-buildings" lines. Change the script and re-run it instead of editing the SVG
  by hand. Run it with a second path (`public/landing/skyline-base.svg`) to also regenerate the
  buildings' continuation below the hero (see "How we help refine"). The sun is the full circle
  `public/landing/sun.svg`, layered behind the skyline.
- **Hero scroll animation** ([hero.tsx](components/landing/hero.tsx), [hero-scroll.tsx](components/landing/hero-scroll.tsx)):
  the hero stays pinned for about 1.6 extra screens of scroll.
  - **Start:** buildings and sun begin at the Figma pre-load offset (node `104:35`: −28, +368).
  - **Phase 1** (first 45% of the scroll): they rise together to the resting position.
  - **Phase 2:** the sun rises out from behind the left building and ends fully visible in the
    gap between the two middle buildings, about half way down the screen (`SUN_EXTRA_RISE` lifts
    it 100 units above the fitted center). The sun's geometry is in
    [hero-scene.ts](components/landing/hero-scene.ts). Its size is `SUN_SCALE`, set to 0.85 of
    the largest circle that fits the gap. Keep `SUN_SCALE` ≤ 1 so the sun never overlaps a
    building at the end. On short, wide screens
    `--scene-drop` lowers the whole scene so the sun stays at least 24px below the headline.
  - **Stars:** [night-stars.tsx](components/landing/night-stars.tsx) draws about 150 tiny dots
    (not star shapes) in `mist`, behind the buildings. They fade out by the time the day sky is
    55% in. About a third twinkle (`animate-twinkle`, motion-safe only). Positions are seeded,
    so they're the same on every render. The twinkling stars sit in 3 layers (`TWINKLE`), each
    blinking as a whole with its own period, so the animation runs on the GPU. Don't animate
    individual circles: that repaints the whole sky every frame.
  - **Clouds:** two layers of solid, blocky cloud banks in `mist` (`public/landing/clouds-back.webp`
    and `clouds-front.webp`) behind the buildings. They're the shapes of Figma's blocked-in banks
    (pre-load frame, "Group 14", exported to `scripts/assets/clouds-figma.svg`), with the same
    ragged-edge noise texture as in Figma and a light fringe of wispy streaks. They're generated
    by `scripts/generate-clouds.py`. It draws them as filter-heavy SVGs in `scripts/assets/`, then
    runs `scripts/bake-clouds.mjs` (needs Google Chrome) to render those once into the WebP
    images. Never serve the SVGs: browsers re-run the filters on every zoom step, which froze the
    page (7–19 s per zoom step, measured). next/image serves the images as ~10 KB AVIF. As the buildings rise, the back layer rises at 0.3× their
    speed and the front layer at 0.55× (parallax). Each fades from a faint night opacity (close
    to Figma's dark navy banks) to lighter day clouds. Layer settings are in `CLOUD_LAYERS` in
    `hero-scene.ts`, and the look (edge softness, shading, wisps) is in `STYLE` in the script.
  - **Sky:** as the sun rises it fades from night (ink → midnight) to a day sky: `zenith` at
    the top, `haze` at 30%, then solid `sky` from 70% down. Keep the area behind the nav and
    headline at `haze` or darker. `sky` against `mist` text is only about 2:1 contrast.
  - **How it's driven:** the state comes from the CSS variables `--hero-a`, `--hero-b`,
    `--hero-l` and `--scene-drop`. The tunable constants are at the top of `hero-scroll.tsx`.
  - **Reduced motion:** with `prefers-reduced-motion`, the hero isn't pinned and shows the final state.
- **Site header** ([site-header.tsx](components/landing/site-header.tsx),
  [site-header-bar.tsx](components/landing/site-header-bar.tsx)): fixed to the top on every
  scroll position, rendered once in `app/page.tsx` outside `<main>` (not inside the hero: the
  hero panel's `container-type` would trap a fixed element).
  - Its spacing never changes as the user scrolls: content is always 31px from the top (Figma),
    with 31px of room below it (87px with the bottom line).
  - **Open** (the hero, and "How we help refine" until its content has gone by): no background,
    no blur, no gradient. It lets clicks through; only its links take them (`pointer-events-auto`).
  - **Bar:** once the element marked `data-header-outline-after` (the "How we help refine"
    content block) has scrolled up past the header's bottom edge, i.e. from that section's final
    light blue on,
    it gets a solid `haze` background (the color the section ends on) and a 1px `mist/40` bottom
    line, nothing else. Text is `mist` on the bar, and it takes clicks. It stays for the rest of
    the page. Scrolling back up past that point removes it.
  - Anchor jumps clear the bar: `<html>` has `scroll-pt-header-bar` (87px). `--spacing-header`
    (56px) is the content row, used to center the pinned content below the header.
  - While open, each part (logo, each nav link, "Contact Us", marked `data-tone-probe`) picks its
    own text color from the element under its center: the closest `data-header-tone` wins. `"light"` →
    `midnight` text, anything else → `mist`. Mark light surfaces `data-header-tone="light"` (the
    white `OurWork` section, the lip where it starts, the inbox panel) and dark shapes inside them
    `data-header-tone="dark"` (the `OurWork` card illustrations). Unmarked = dark.
  - With no background, content does show through as it scrolls under the nav, and an item
    sitting across a light/dark edge can't match both halves.
  - The chevron (`ChevronDownIcon`) and the logo take the text color.
  - The hero headline's `mt-[175px]` includes the header's 55px, since the header overlays the hero.
- **"How we help refine"** ([how-we-help.tsx](components/landing/how-we-help.tsx),
  [how-we-help-scroll.tsx](components/landing/how-we-help-scroll.tsx)): the right side is an email
  thread. Figma states: `104:528` (step 1), `104:692` (step 2), `104:735` (step 3).
  - **Look:** it picks up where the hero ends. The hero's buildings carry on below its bottom
    edge and fade out (`public/landing/skyline-base.svg`, from `scripts/generate-skyline.py`),
    sized and centered exactly like the hero's scene frame so the lines meet at the seam. The
    backdrop is Figma's about-section gradient (midnight → twilight → haze), and the white
    "What our clients see" sheet starts below as a `rounded-t-card` lip.
  - **Style:** simple and clean, with smaller type than Figma's frames (the user's call, after a
    Mercury reference). No card: `mist` text sits straight on the backdrop, aligned to the site
    header's content edges (heading under the logo).
    - Left: `text-subtitle` heading, then the steps as a plain list split by `mist/15` hairlines.
      Titles `text-lead`, summaries `text-body` at `mist/70`.
    - Right: one quiet inbox panel in the off-white `canvas` (`rounded-card bg-canvas`, `midnight`
      text), fully on screen, with an "Inbox" caption row (`midnight/73`) and one email per step
      as rows split by `midnight/10` hairlines.
  - The content stays pinned for 150svh of scroll, 50svh per step, centered below the site
    header. Content lives in `STEPS`.
  - The active step stands out on the left: a sun marker (`/brand/avatar-sun.svg`), full `mist`,
    with the other titles at `mist/60`, and a line along its top hairline that fills as the user
    scrolls through the step (`--step-p`, 0–1, set on the panel by `HowWeHelpScroll`). Its summary
    opens. Its email opens and the others collapse to their headers, with the subject at
    `midnight/50` and the avatar dimmed. The inbox always stays in chronological order.
  - Pinned, the inbox keeps the height it has with the longest email open (`pinnable:min-h-*`,
    measured at the narrowest width of each breakpoint: 496px from lg, 477px from xl), so the
    content never re-centers between steps. Re-measure if the email copy changes.
  - Anything that opens with a step goes in a `<StepFold step={i}>`. Steps and emails sit in a
    `<StepItem>` and style the active state with `pinnable:group-data-open/step:`.
  - Pinning only happens on `pinnable:` screens (a custom variant in `globals.css`: lg+, at least
    704px tall, motion allowed). Elsewhere (phones, short screens, reduced motion) the section
    isn't pinned and every step shows open.
- **"What our clients see"** ([our-work.tsx](components/landing/our-work.tsx),
  [outcome-card.tsx](components/landing/outcome-card.tsx)). Figma: `104:776`.
  Restyled after a reference the user shared (an "Intelligence Across Every Workflow" section):
  lighter type, an icon in the eyebrow, grainy frosted glass panels laid out like small apps.
  Figma's copy, colors and backdrops stay.
  - **Layout:** white sheet. Centered eyebrow ("Client outcomes" after a `DotGridIcon`),
    `text-title`, and a `text-copy` lead at `midnight/75`. Then three outcome cards (`OUTCOMES`) in
    a 1276px row, 20px apart, and a `text-small` footnote at `midnight/70`. The cards are one
    column on phones, two from md (the third centered below), and three from xl.
  - **Cards:** `<OutcomeCard theme="tide" | "iris" | "lagoon">`: a backdrop with a glass panel
    inset 40px (44px from the top, hanging ~95px below it), then a `text-card-title` heading (no
    colon) and `text-copy` at `midnight/75`. The panel: header row (16px icon, `text-copy` title,
    an accessory on the right: a round "more" button, a `GlassPill`), the content, and a footer
    below a rule. Content uses `Metric` (caption, `text-metric` number, chip) and captioned
    `Row`s with capsule bars. The illustration is `role="img"` with a written `description`.
  - **Numbers** (33% savings, 67% left, 75% team time from 25%) are read off Figma's bars and
    blocks. They're illustrative, covered by the footnote. Keep them in step with the graphics.
  - **Scaling:** the backdrop + glass are drawn at 412 × 386 and scaled as one piece only when the
    column is narrower (`@max-[412px]:[scale:tan(atan2(100cqw,412px))]`; `tan(atan2(a,b))` turns
    a/b into the plain number `scale` needs). Don't reflow the insides: the "Task routing"
    diagram doesn't fit a phone column without scaling.
  - **Backdrops:** Figma's "Gradient backdrop" SVGs use large blurs, so they're baked:
    `scripts/assets/outcome-{costs,routing,week}.svg` (Figma exports, unchanged) →
    `node scripts/bake-outcome-backdrops.mjs` (needs Google Chrome; renders the corners square so
    CSS can round them) → `public/landing/outcome-*.webp` (2×, ~7 KB each).

---

## 1. Stack at a glance

| Concern            | What this repo uses                                                                 |
| ------------------ | ----------------------------------------------------------------------------------- |
| Framework          | **Next.js 16.5.1**, App Router (`app/`), React **19.3.1**, TypeScript (strict)      |
| Rendering          | `cacheComponents: true` + `partialPrefetching: true` (see [next.config.ts](next.config.ts)) |
| Styling            | **Tailwind CSS v4.3** (CSS-first config, no `tailwind.config.*`)                     |
| CSS pipeline       | Turbopack loader `@tailwindcss/turbopack` set in `turbopack.rules` (no PostCSS config) |
| Bundler            | Turbopack (Next 16 default for `next dev` / `next build`)                           |
| Fonts              | `next/font/google`: Schibsted Grotesk (`font-sans`) + Merriweather (`font-display`) |
| Images             | `next/image`, static files in `public/`                                             |
| Lint               | ESLint 10 flat config: `eslint-config-next/core-web-vitals` + `/typescript`          |
| Path alias         | `@/*` → repo root (e.g. `@/components/ui/button`)                                   |

Scripts: `npm run dev`, `npm run build`, `npm run lint`.

**This is not the Next.js from your training data.** Before writing Next.js code, read the
relevant guide in `node_modules/next/dist/docs/` (for example `app/getting-started/css.md`,
`app/getting-started/images.md`, `app/getting-started/fonts.md`,
`app/guides/adopting-partial-prefetching.md`).

---

## 2. Design tokens

### Where they live
All tokens live in **[app/globals.css](app/globals.css)**. Tailwind v4 reads theme config from CSS
`@theme` blocks, not from a JS config file. Don't create `tailwind.config.js`.

```css
@import "tailwindcss";

:root {                         /* 1. raw brand values + semantic roles */
  --solemi-midnight: #111735;
  --solemi-canvas: #ece7e1;
  /* … */
  --background: var(--solemi-canvas);
  --foreground: #000000;
}

@theme inline {                 /* 2. expose as Tailwind utilities */
  --color-background: var(--background);    /* → bg-background */
  --color-midnight: var(--solemi-midnight); /* → bg-midnight, text-midnight */
  --font-display: var(--font-merriweather); /* → font-display */
  --text-heading: 1.6875rem;                /* → text-heading (27px, bold) */
  --text-heading--font-weight: 700;
  --radius-card: 1.3125rem;                 /* → rounded-card (21px) */
}
```

### How it works (no build-time transformation)
There is no Style Dictionary or token pipeline. Tokens go through three plain CSS layers:
1. **Raw brand variables** (`--solemi-*`) and **semantic roles** (`--background`, …) on `:root`.
2. **`@theme inline`** maps them into Tailwind namespaces (`--color-*`, `--font-*`, `--spacing-*`,
   `--radius-*`, `--text-*`, `--shadow-*`, `--breakpoint-*` …). `inline` makes the utility emit
   `var(--background)` so theme switching works at runtime.
3. **Utilities** (`bg-background`, `font-mono`, …) are generated automatically.

### Rules for adding tokens from Figma
- Before writing code, pull Figma variables with `get_variable_defs`. **Map each one to an
  existing token first.** Add a new token only when nothing matches.
- Add new tokens in **both** places: the raw value in `:root` and the mapping in `@theme inline`.
- Name tokens semantically after the Figma variable's role, not its value: `--color-surface-muted`,
  `--color-border-subtle`, `--radius-card`. Avoid names like `--color-gray-100`.
  Convert Figma `Color/Surface/Muted` → `--color-surface-muted` (kebab-case, collection prefix dropped).
- Spacing: Tailwind v4 derives every spacing utility from `--spacing` (default `0.25rem`). Figma
  values on a 4px grid map straight to the default scale (`16px` → `p-4`). Add a named
  `--spacing-*` token only for off-grid values that come up again and again.
- Static (non-themed) tokens can go directly in a plain `@theme { … }` block with literal values.

### Arbitrary values
The landing page keeps exact Figma pixel offsets (e.g. `pt-[47px]`, `left-[1044px]`) for layout
fidelity. That's fine for one-off positions. Colors, type, radii and shadows always come from tokens.

---

## 3. Components

### Where they go (convention to adopt)
```
components/
  ui/            # design-system primitives that mirror Figma library components
    button.tsx   #   (Button, Input, Card, Badge, …), one component per file
  icons/         # React SVG icon components (see §5)
  <feature>/     # composed, feature-specific pieces (e.g. components/checkout/summary.tsx)
lib/
  cn.ts          # className merge helper (add when first needed)
app/
  (group)/…      # routes; colocate route-only components in a `_components/` folder
```
- Import with the alias: `import { Button } from "@/components/ui/button"`.
- File names are kebab-case; component names are PascalCase; use named exports for components
  (Next requires default exports only for `page.tsx` / `layout.tsx` / other file conventions).

### Component architecture
- **Server Components by default.** Add `"use client"` only to the smallest leaf that needs
  state, effects, event handlers or browser APIs. Keep it out of `ui/` primitives unless the
  primitive is interactive.
- Map **Figma variants to typed props** and keep the class lookups in a plain object. Don't add a
  variant library unless the user asks for one.

```tsx
// components/ui/button.tsx
import type { ComponentProps } from "react";

const variants = {
  primary: "bg-foreground text-background hover:opacity-90",
  secondary: "border border-foreground/10 hover:bg-foreground/5",
} as const;

const sizes = {
  md: "h-12 px-5 text-base",
  sm: "h-9 px-3 text-sm",
} as const;

type ButtonProps = ComponentProps<"button"> & {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
};

export function Button({ variant = "primary", size = "md", className = "", ...props }: ButtonProps) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-full font-medium transition-colors ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    />
  );
}
```
- Spread native props (`ComponentProps<"button">`) so primitives stay accessible and composable.
- Pages and layouts get typed props from Next's global helpers: `PageProps<"/route">` and
  `LayoutProps<"/route">` (already used in [app/layout.tsx](app/layout.tsx)).
- **Cache Components is on.** A component that reads `cookies()`, `headers()`, `params`,
  `searchParams` or uncached data must sit inside `<Suspense>`, or use `"use cache"`. Otherwise
  the build/dev overlay reports it. Purely presentational Figma components aren't affected.

### Documentation / Storybook
None exists. If Code Connect is set up later, put `*.figma.tsx` files next to the component
(`components/ui/button.figma.tsx`).

---

## 4. Assets

- **Storage:** static files go in [public/](public/) and are referenced by root-relative URL
  (`/hero.png`). Images used by a single component can instead be imported statically
  (`import hero from "./hero.png"`). That gives automatic width/height/blur placeholder.
- **Always render raster images with `next/image`**, with `alt` and either a static import or
  explicit `width`/`height` (or `fill` inside a sized `relative` parent). For above-the-fold
  images use `loading="eager"`, plus `fetchPriority="high"` on the LCP image. `priority` is
  deprecated in Next 16.
- **Figma MCP asset URLs** (e.g. `http://localhost:3845/assets/…`) are temporary. **Download each
  one into `public/` (or next to the component) and reference the local copy.** Never ship
  localhost or Figma CDN URLs.
- Organise as `public/images/<feature>/…` and `public/icons/…` (non-component icons only).
  Use kebab-case file names.
- **Optimization:** `next/image` serves resized AVIF (WebP fallback, see `images.formats`) on demand. Default `quality` is 75, and
  Next 16 accepts only the values listed in `images.qualities`. To use another quality, add it to
  `next.config.ts` first. SVGs are passed through un-optimized automatically. Don't enable
  `dangerouslyAllowSVG`. SVGs with filters (`feTurbulence`, `feDisplacementMap`, large blurs)
  must be baked to raster first (see the hero clouds and the outcome card backdrops).
- **Remote images / CDN:** none configured. Allowing a remote host means adding
  `images.remotePatterns` in [next.config.ts](next.config.ts). Don't add one without asking.

---

## 5. Icons

- **Current state:** Figma-exported SVGs are saved as files and rendered with `next/image` so
  the asset stays exact. Brand marks are in `public/brand/`. Landing art and icons
  are in `public/landing/`. Icons that change color live in `components/icons/` (e.g.
  `ChevronDownIcon`, from the Figma nav chevron; the outcome cards' `TrendDownIcon`, `MergeIcon`,
  `CalendarIcon`, `CheckCircleIcon`, `MoreVerticalIcon` and the eyebrow's `DotGridIcon`, drawn
  for the restyle since Figma has none). There's no icon package.
- **Exported Figma assets:** download them (§4) and use the file as-is. Don't redraw them or
  inline their paths.
- **Icons that must change color with CSS** (e.g. the same glyph in several colors): make them a
  React component in `components/icons/` with `currentColor`:

```tsx
// components/icons/arrow-right-icon.tsx
import type { SVGProps } from "react";

export function ArrowRightIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}
         aria-hidden="true" {...props}>
      <path d="M5 12h14M13 5l7 7-7 7" />
    </svg>
  );
}

// usage
<ArrowRightIcon className="size-4 text-foreground" />
```
- Naming: file `kebab-case-icon.tsx`, export `PascalCaseIcon`. Name it after the Figma icon's
  meaning without the size suffix (`Icon/Arrow Right/24` → `ArrowRightIcon`).
- Swap hard-coded fills/strokes for `currentColor`. Set size with `size-*` utilities, not
  `width`/`height` attributes. Decorative icons get `aria-hidden`. Icon-only buttons need an
  `aria-label`.
- Don't add an icon library (lucide, heroicons, …) unless the user asks.

---

## 6. Styling

- **Methodology:** Tailwind utility classes on `className`. Don't use CSS Modules,
  styled-components or inline `style` unless there's no way around it (e.g. a computed runtime value).
- **Global CSS:** only [app/globals.css](app/globals.css), imported once in
  [app/layout.tsx](app/layout.tsx). It holds the Tailwind import, tokens and base element styles.
  Use `@layer base` for element defaults and `@utility` for custom utilities. Don't put
  component styles here.
- **Prefer tokens over arbitrary values.** `bg-background`, not `bg-[#fff]`. Use an arbitrary
  value (`w-[158px]`) only for one-off measurements that don't belong in the system.
- **Dark mode:** none. The style guide is light-only, so don't use `dark:` variants. If Figma
  adds a dark theme later, override the semantic roles (`--background` …) in `globals.css`
  rather than adding `dark:` classes everywhere.
- **Responsive:** mobile-first. Unprefixed classes target mobile, then layer `sm:` (40rem),
  `md:` (48rem), `lg:` (64rem), `xl:` (80rem). Starter example:
  `flex flex-col gap-4 sm:flex-row` and `w-full md:w-[158px]`. Map the Figma mobile frame to
  the base classes and the desktop frame to the breakpoint overrides. Custom breakpoints go in
  `@theme` as `--breakpoint-*`.
- **Layout:** the root `<body>` is `min-h-full flex flex-col`. Pages fill it with `flex-1`.
- **Fonts:** Schibsted Grotesk (`font-sans`) and Merriweather (`font-serif` / `font-display`)
  are loaded in `layout.tsx` via `next/font` and exposed as CSS variables. Add new Figma fonts the same way: `next/font` in the root layout with a
  `variable`, mapped in `@theme inline`. Never load fonts with a `<link>` tag.

---

## 7. Project structure

```
solemi/
├── app/                 # App Router: routes, layouts, route-local components
│   ├── layout.tsx       # root layout: fonts, globals.css, <html>/<body>
│   ├── page.tsx         # "/" landing page: SiteHeader (fixed) + Hero → HowWeHelp → OurWork
│   ├── globals.css      # Tailwind import + ALL design tokens
│   └── favicon.ico
├── components/
│   ├── brand/           # SolemiLogo, SolemiAvatar
│   └── landing/         # Hero, SiteHeader, HowWeHelp, EmailCard, OurWork, OutcomeCard
├── lib/                 # (to create) shared helpers
├── public/              # static assets served from /
├── next.config.ts       # cacheComponents, partialPrefetching, Tailwind Turbopack loader
├── eslint.config.mjs
└── tsconfig.json        # strict, alias @/* → ./
```
- Group routes by feature with route groups `app/(marketing)/…`, `app/(app)/…`. Folders
  prefixed with `_` (e.g. `_components`) are excluded from routing.
- Shared, reusable pieces → `components/`. Route-only pieces → colocated `_components/`.

---

## 8. Figma → code checklist

0. Check the result against the **style guide (§0)**. If a design uses a color/font not in it,
   flag it to the user instead of quietly adding it.
1. `create_session` → `get_design_context` (load the `figma-design-to-code` skill first) and
   `get_screenshot` for visual reference. Treat the MCP's React/Tailwind output as a
   **reference to adapt**, not code to paste.
2. `get_variable_defs` → map to tokens in `globals.css` and add any that are missing (§2).
3. Reuse `components/ui/*` before creating new primitives. New primitives follow §3.
4. Replace hex/px literals in the generated code with token utilities.
5. Download assets into `public/` and render them with `next/image`. Turn icons into components (§4–5).
6. Build mobile-first responsive classes (§6). Keep `"use client"` at the leaves.
7. Run `npm run lint` and `npm run build`, then compare against the Figma screenshot.
