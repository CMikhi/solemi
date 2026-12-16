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
| `twilight`             | `#3c345b` | landing page: decorative blocks, dusk outcome glass  |
| `haze`                 | `#547195` | landing page: hero day sky mid-stop                  |
| `zenith`               | haze + 25% midnight | hero day sky, top (behind nav + headline) |
| `canvas` / `background`| `#ece7e1` | warm off-white page backdrop                         |
| `surface`              | `#ffffff` | cards                                                |
| `mist`                 | `#e8ecff` | logo letter "S" on midnight                          |
| `night`                | `#0d1227` | site header bar, once the page is scrolled (the user's pick) |
| `nightfall`            | `#181f3c` | "How we help refine" band (Figma `193:95`); matches the buildings' faces above it |
| `umbra`                | `#0a0d21` | block behind the mail window (Figma `221:791`)       |
| `frost`                | `#f8f9ff` | mail window, its email card, the band's title (Figma's cool white) |
| `foreground`           | `#111735` | default text color (= midnight)                      |

The swatch names are ours. Figma leaves them unnamed, so if it names them later, rename the
tokens to match. `twilight`, `haze`, `nightfall`, `umbra` and `frost` come from the landing
page, not the style guide swatches (the last three added at the user's request, to match Figma). Figma's "What our clients see" (node `104:776`) uses its own blue, purple and green;
the site draws it in brand colors instead (the user's call), so don't bring those back. Use only
these colors. **Don't use Tailwind's default palette** (`zinc-*`,
`gray-*`, `blue-*` …) and don't use one-off hex values.

### Typography
- **Schibsted Grotesk** (`font-sans`, the default) is the UI and body face. It came from the
  landing page, because the style guide's Typography card is still empty. Scale (tracking −2%
  unless noted):

  | Utility        | Size  | Weight   | Use                                  |
  | -------------- | ----- | -------- | ------------------------------------ |
  | `text-display` | 80px (fluid, min 48px) | 600 | hero headline       |
  | `text-title`   | 60px / 70px (fluid, min 36px), tracking −2.2px | 600 | section titles ("How we help refine", Figma `221:793`) |
  | `text-subtitle`| 30px  | 600      | section headings, glass panel headlines, the mail window's subject |
  | `text-lead`    | 20px  | 400      | card and menu headings               |
  | `text-body`    | 16px / 19.09px | 400 | nav, email text, section and card copy (`/70`) |
  | `text-caption` | 13px / 19.09px | 400 | meta and labels, usually `text-midnight/73` |

  Weight, tracking and line-height come with each token, so don't add `font-*`/`tracking-*`.
  Every section uses this same scale and nothing else (the user asked for one consistent set
  across the site). Ask before adding sizes outside it.
- **Merriweather** (`font-display`) is the brand face. It's only for the logo lettering
  (`text-logo`, Black 900) and style-guide headings (`text-heading`, Bold 27px).

### Surfaces & shape
- Page: `bg-background` (canvas `#ece7e1`). Content sits on white `bg-surface` cards. "What our
  clients see" sits on a full-width white `bg-surface` sheet.
- Card treatments:
  - Style guide panels: `rounded-card` (21px), no border, no shadow.
  - Landing page content cards and callouts: `rounded-md` (6px) `border border-black/15 shadow-card`.
  - Large feature card: `rounded-tile shadow-card-raised`.
  - Mail window ("How we help refine", Figma `193:214`): `rounded-2xl bg-surface shadow-window`,
    `bg-frost` (Figma's cool white, not `surface`), clipped, `midnight` text, on an `umbra`
    backing block (see "How we help refine"). Its email card is `bg-frost` too. Hairlines `midnight/28` (Figma's `#434860` at 36%). Dark strip and
    dimmed areas `midnight/73`. The email inside is a landing page content card.
  - Decorative color blocks: `rounded-tile` (4.6px) in `midnight`, `midnight/73` or `twilight`.
  - Outcome card glass (after a reference the user shared): `rounded-2xl`, clipped, over a
    `rounded-lg` blurred backdrop. Layers: frosted (`bg-white/15 backdrop-blur-xl`, which also
    softens the backdrop's bottom edge), a tint that fades in from 50% to the solid tint color
    where the backdrop ends, then a `border-white/25` hairline on top. No grain or noise (the
    user had it removed). `shadow-glass shadow-midnight/28`. `mist` text, `mist/20` rules,
    `mist/70` captions, pills `rounded-full border-white/25 bg-white/10`.
- Dark bands use `bg-midnight` with `text-mist` ("How we help refine" is the exception: `nightfall` with `frost`, per Figma). The hero is a vertical `ink → midnight`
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
  by hand. The hero shows the top (the 1454 × 913 frame) through
  [`<Skyline>`](components/landing/skyline.tsx). Below the frame the buildings carry on and fade
  out. `<SkylineBelowHero>` shows that part in the `nightfall` band under the hero, lined up with
  the hero's copy (it follows `--scene-drop`). `<Skyline>` imports the SVG (not `src="/landing/…"`),
  so its URL carries a hash of the file and a re-generated drawing never shows up stale. An open
  page that updated in place once kept the old drawing under new CSS.
  - Keep it an SVG. Don't bake it to WebP/PNG like the clouds. It has no filters, so it's cheap
    to draw. A raster can't keep the hairlines (strokes grow and blur with the image). It's also
    much bigger: 70–830 KB measured, against 5.5 KB gzipped for the SVG.

  The sun is the full circle `public/landing/sun.svg`, layered behind the skyline.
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
    That's common: about 110px on 1440 × 790 and 1920 × 950 windows. It's set on `<html>`, not
    the hero, so anything below the hero that lines up with the scene can follow it.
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
    They thin out just above the hero's bottom edge, so the sky between the buildings meets the
    plain sky below the hero without a line.
  - **Sky:** as the sun rises it fades from night (ink → midnight) to a day sky: `zenith` at
    the top, `haze` at 30%, then solid `sky` from 70% down. Keep the area behind the nav and
    headline at `haze` or darker. `sky` against `mist` text is only about 2:1 contrast.
  - **How it's driven:** the state comes from the CSS variables `--hero-a`, `--hero-b`,
    `--hero-l` and `--scene-drop`. The tunable constants are at the top of `hero-scroll.tsx`.
  - **Reduced motion:** with `prefers-reduced-motion`, the hero isn't pinned and shows the final state.
  - **Below the hero** (end of [hero.tsx](components/landing/hero.tsx)): a `bg-nightfall` stretch
    where the buildings and the day sky between them carry on and fade into `nightfall`
    (`<SkylineBelowHero>`, the user's pick of color; they didn't like a fade to light `sky`, nor
    the first short fade with the title right under the hero). Then 64px more (120px from lg; the
    user asked for room before the next section), and "How we help refine" starts, the same color.
    - The faces stay opaque and turn `nightfall` (`NIGHTFALL` in the script) instead of fading
      out, so the sky between them, fading behind them, never shows through.
    - The sky is CSS, not in the SVG: solid down to the frame's bottom, then fading over the
      drawing's lower part. Where the hero ends in the drawing moves with `--scene-drop`.
    - The stretch is as tall as the buildings' fade, so it grows on wide screens and with
      `--scene-drop`.
- **Site header** ([site-header.tsx](components/landing/site-header.tsx),
  [site-header-bar.tsx](components/landing/site-header-bar.tsx)): fixed to the top on every
  scroll position, rendered once in `app/page.tsx` outside `<main>` (not inside the hero: the
  hero panel's `container-type` would trap a fixed element).
  - Its spacing never changes as the user scrolls: 24px above and below the 24px content row,
    72px in all. (Figma has 31px above; the user asked for a slimmer bar.)
  - **Open** (only at the very top of the page, `scrollY` 0, no menu open): no background. It
    lets clicks through; only its links take them (`pointer-events-auto`).
  - **Bar** (`data-scrolled`, as soon as the page is scrolled at all, or while a nav menu is open,
    via CSS `has-[:popover-open]:`): a solid `night` (`#0d1227`) background that fades in, no
    line, `mist` text everywhere, and it takes clicks. The user's call: one fixed color, shown
    only once the user scrolls, and the same color as the dropdown while one is open.
  - **Nav** (lg+ only): "Services", "AI Transformations", "How It Works", "Q&A" (the user's labels).
    Each tab is a pill (`h-8 rounded-full`) over the 24px row, so the header's height doesn't
    change. The chevron sits after the label (the user's call), on "Services" and "Q&A" (as in
    Figma). "Q&A" has no menu yet.
  - **Services menu** ([services-menu.tsx](components/landing/services-menu.tsx)), after a Mercury
    mega-menu reference the user shared. What they liked is the hairlines: a full-width `night`
    panel hanging from the bar, square corners (the user's call), `mist/15` lines under the nav row, between the
    three service columns, and above a "See client outcomes" link row (`text-subtitle` + a round
    `ArrowRightIcon` button). Columns: Solemi Transformation, Solemi Creative, Solemi Growth, each a
    link with a `text-lead` title, an arrow that slides in on hover, and a `text-body` summary at
    `mist/70`. Content lives in `SERVICES`.
    - Clicking "Services" opens it. While open, the header bar is `night` like the menu, the tab
      is marked (`bg-mist/20` pill with a ring, as in the reference), and its chevron points up.
      Closed, the chevron points down. These three are pure CSS off the popover's open state
      (`has-[:popover-open]:` on the header, the `menu-open:` variant in `globals.css` for
      anything inside the tab's `data-nav-menu` wrapper), so they never drift from the menu.
      Keep them out of JavaScript.
    - It's a native popover (`popover` + `popoverTarget`): the browser handles Escape, click
      outside, focus order and the trigger's expanded state for screen readers (don't set
      `aria-expanded` by hand). `SiteHeaderBar` closes it when one of its links is followed or
      the screen drops below lg, and keeps the text tones right. Don't give the popover element
      a `display` class (it would override the closed popover's `display: none`); lay out an
      inner element instead.
  - Anchor jumps clear the bar: `<html>` has `scroll-pt-header-bar` (72px), and pinned content
    centers below it (`pt-header-bar`). `--spacing-header` (48px) is the content row alone.
  - While open, each part (logo, each nav link, "Contact Us", marked `data-tone-probe`) picks its
    own text color from the element under its center: the closest `data-header-tone` wins. `"light"` →
    `midnight` text, anything else → `mist`. Mark light surfaces `data-header-tone="light"` (the
    white `OurWork` section, the lip where it starts, the mail window) and dark shapes inside them
    `data-header-tone="dark"` (the `OurWork` card illustrations, the window's strip and dimmed rows). Unmarked = dark. An item sitting
    across a light/dark edge can't match both halves.
  - The chevron (`ChevronDownIcon`) and the logo take the text color. Nav tabs show keyboard focus
    as an outline in the text color, not the browser's blue.
  - The hero headline's `mt-[175px]` is measured from the top of the screen, since the header
    overlays the hero.
- **"How we help refine"** ([how-we-help.tsx](components/landing/how-we-help.tsx),
  [how-we-help-scroll.tsx](components/landing/how-we-help-scroll.tsx),
  [email-card.tsx](components/landing/email-card.tsx)): a title and a mail window. Figma:
  about-us-section (`104:528`), window "Frame 4" (`207:605`). The older step frames (`104:692`,
  `104:735`) are out of date.
  - **Look:** a dark band straight under the hero, `bg-nightfall` (Figma's exact color; it
    matches the bottom of the buildings' faces). The hero's buildings and sky fade into it just
    above (see "Below the hero"), where Figma has them stop at the hero's edge.
    It's the one dark band that isn't `midnight`/`mist`: it follows Figma's colors.
  - **Title** (Figma `221:793`): "We find what's holding your business back, and AI fixes it.",
    the section's `h2`. `text-title text-frost`, lined up with the window's left edge, capped at
    `15em` (Figma's 900px at 60px) so it breaks after "holding your" at every size.
  - **Backing block** (Figma `221:791`): `rounded-2xl bg-umbra shadow-window` behind the window,
    78px right and 52px down from it, 87px past its bottom, and running off the screen's right
    edge (the section clips it). On phones it's 24px off each way.
  - **Spacing from lg** (Figma's): 220px from the section's top to the title (after the room below the hero), 125px from the title to the window,
    313px from the window to the white "What our clients see" sheet, which starts as a
    `rounded-t-card` lip.
  - **Window:** 1214 × 623 at Figma width (`max-w-[1214px]`, `lg:min-h-[623px]`), centered.
    - Left, the inbox (419/1214 of the width from lg): a 27px dark strip, one row per step
      (`SolemiAvatar`, `text-body` subject, 5px, `text-caption` preview at `midnight/73`, both
      truncated; rows 77px apart with the hairline, as in Figma), then the rest of the mail (`OTHER_MAIL`), redacted to word-wide bars and dimmed
      under `midnight/73`. Figma sets those rows in a blocks font. The site draws bars instead of
      loading a font. They're lg only, and cut off at the window's bottom.
    - Right, the reading pane: `text-subtitle` "INFO: <subject>" (Figma has 29px Medium; the site
      keeps its scale), then the email card: `SolemiAvatar hairline={false}` (Figma's open email
      has no outline on the avatar), "Solemi", "To: You", the message lined up with the sender's
      name from sm, and the sign-off. Content lives in `STEPS`.
    - Phones: one column, the inbox rows above the reading pane, no redacted rows.
  - **Behavior:** pinned for 150svh of scroll, 50svh per step, centered below the site header's
    bar. Centering moves the window with the screen height, so the track's margins (calc on
    `50svh`, see the comment in `how-we-help.tsx`) keep Figma's 125px and 313px. They assume the
    window is 623px tall (true at every lg width today); update them if it grows. Pinned, the
    panel overlaps the title, so it's `pointer-events-none` and only the window takes clicks.
    The open row is tinted `sky/20` (hover `sky/10`), with a `midnight` line along its top
    that fills as the user scrolls through the step (`--step-p`, 0–1, set on the panel by
    `HowWeHelpScroll`). Its email cross-fades into the reading pane. The inbox stays in
    chronological order.
  - The rows are buttons (`<InboxRow>`, `aria-current="step"`). Pinned, a click scrolls to the
    start of that step, so the scroll position and the open email never disagree. Unpinned, a
    click opens the email directly.
  - Emails sit in `<StepPanel>`s stacked in one grid cell. Pinned, all of them keep their place,
    so the pane keeps the longest email's height and the window never re-centers. Unpinned, only
    the open one takes space.
  - Pinning only happens on `pinnable:` screens (a custom variant in `globals.css`: lg+, at least
    720px tall, motion allowed). Elsewhere (phones, short screens, reduced motion) the section
    isn't pinned and the rows switch the email.
- **"What our clients see"** ([our-work.tsx](components/landing/our-work.tsx),
  [outcome-card.tsx](components/landing/outcome-card.tsx)). Figma: `104:776`.
  Restyled after a reference the user shared (an "Intelligence Across Every Workflow" section):
  an icon in the eyebrow, frosted glass panels laid out like small apps. Figma's copy and
  backdrop shapes stay. Type, spacing and colors follow the rest of the site.
  - **Layout:** white sheet, with the site header's content edges
    (`max-w-[1454px] lg:pl-[92px] lg:pr-[84px]`, `px-6` on phones). Centered
    header: a `text-caption` eyebrow at `midnight/73` ("Client outcomes" after a `DotGridIcon`,
    sentence case), a `text-subtitle` heading, and a `text-body` lead at
    `midnight/70`. Then three outcome cards (`OUTCOMES`), 20px apart. No footnote. The cards are
    one column on phones, two from md (the third centered below), and three from xl.
  - **Cards:** `<OutcomeCard theme="sky" | "dusk" | "sun">`: a backdrop with a glass panel inset
    40px (44px from the top, hanging ~95px below it), then a centered `text-lead` heading (no
    colon) and `text-body` copy at `midnight/70`. The panel: header row (16px icon, `text-body`
    title, an accessory on the right: a round "more" button, a `GlassPill`), the content, and a
    `text-caption` footer below a rule. Content uses a `Headline` (`text-subtitle` words) and
    captioned `Row`s with capsule bars. The illustration is `role="img"` with a written
    `description`.
  - **Colors:** one brand color per card over the brand darks: "Lower expenses" `sky`, "Growing
    your team" `dusk`, "Save your team time" the logo sun (`sun` → `sunset`). The color is in the
    backdrop and the card's highlights (bars, the "AI handles it" tile's text, the team's blocks).
    The glass turns `midnight` (sky, sun) or `twilight` (dusk) at the bottom. Faint fills and
    small marks use `mist` at an opacity.
  - **Numbers** (100% → 67% of costs, team time 25% → 75%) are read off Figma's bars and blocks.
    The big line in each panel is words ("Potential savings", "Time for the team"); the
    percentages are small labels beside the graphics (the user's pick, once the "illustrative"
    footnote was removed). Keep them in step with the graphics.
  - **Scaling:** the backdrop + glass are drawn at 412 × 386 and scaled as one piece only when the
    column is narrower (`@max-[412px]:[scale:tan(atan2(100cqw,412px))]`; `tan(atan2(a,b))` turns
    a/b into the plain number `scale` needs). Don't reflow the insides: the "Task routing"
    diagram doesn't fit a phone column without scaling.
  - **Backdrops:** Figma's "Gradient backdrop" SVGs use large blurs, so they're baked:
    `scripts/assets/outcome-{costs,routing,week}.svg` (Figma exports, unchanged) →
    `node scripts/bake-outcome-backdrops.mjs` (needs Google Chrome; swaps Figma's colors for
    brand colors, see `CARDS`, and renders the corners square so CSS can round them) →
    `public/landing/outcome-*.webp` (2×, 7–10 KB each). After a re-bake, clear
    `.next/cache/images` (and `.next/dev/cache/images`): next/image keeps serving the old ones.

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
  `ChevronDownIcon`, from the Figma nav chevron; the Services menu's `ArrowRightIcon`, drawn to
  match it; the outcome cards' `TrendDownIcon`, `MergeIcon`,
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
│   └── landing/         # Hero, Skyline, SiteHeader, ServicesMenu, HowWeHelp, EmailCard, OurWork, OutcomeCard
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
