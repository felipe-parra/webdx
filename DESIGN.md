# DESIGN.md — DX_SESSION_OS

**Brand bible for `webdx`.** It describes the complete visual language so it can be reproduced
outside this app — in slides, in another repo, or by another agent — without having to read the
source.

These values are not proposals: they are extracted from `src/components/cfp-terminal.tsx`,
`src/components/qr-creator.tsx` and `src/index.css`. The executable tokens live in
[`design/tokens.css`](design/tokens.css) and [`design/tokens.json`](design/tokens.json);
[`design/slide-template.html`](design/slide-template.html) demonstrates them applied.

> Language: this document is written in en-US, like the rest of the repo. Note that the
> product's own copy is deliberately bilingual — see §6.1. That is a product decision, not a
> documentation one.

---

## 1. Identity

> **An eighties terminal operating system that turned out to be a modern web app.**

This is not "dark theme with green". It is a sustained fiction: every surface presents itself as
a software product with a system name, a semantic version and a status bar. The user is not on a
page — they are *connected* to something.

The three existing incarnations show the pattern:

| Surface | System name | Version | Fiction detail |
| :-- | :-- | :-- | :-- |
| CFP terminal | `DX_SESSION_OS` | `v1.0.4` | `ssh cfp@dx.internal` in the title bar |
| QR generator | `QR_SHARE_OS` | `v1.0.0` | "Transmission locked", "payload" |
| Window | `DX_SESSION_CFP` | — | macOS traffic lights + status bar |

**Rules of the fiction:**

- Every system has a **`SCREAMING_SNAKE` name** and a **visible semver**.
- Every screen has a **persistent status bar** at the bottom: identity on the left, state on the right.
- States are reported like a build: `[OK]`, `Compiling...`, `BUILD SUCCESSFUL ✓`.
- Never break character. An error is `error`, not "Oops!".

### Logo

Black square with a radius of ≈15% of its side. Inside it, `_DX` in phosphor green, oblique,
heavy weight. The **leading underscore is a prompt cursor**, not a typographic flourish: it is the
signature that ties the logo to the terminal. On light backgrounds the black square stays — the
logo is never inverted to green-on-white.

---

## 2. Color

### 2.1 Elevation ramp

The four blacks **are not variants of the same token**. They are depth levels, and using them
interchangeably flattens the interface:

| Token | Value | Role |
| :-- | :-- | :-- |
| `--dx-void` | `#050505` | The page. The emptiness everything floats on. |
| `--dx-panel` | `#0a0a0a` | Terminal window, cards. First elevation level. |
| `--dx-chrome` | `#111111` | Title bar and status bar. The system's frame. |
| `--dx-surface-alt` | `#161616` | Raised surface *inside* a panel. |

Two extra blacks exist only as gradient stops: `#030303` (`--dx-abyss`) and `#071108`
(`--dx-void-green`, black with a green tint — the detail that makes the background feel irradiated
by the phosphor rather than merely dark).

### 2.2 Accent

| Token | Value | Usage |
| :-- | :-- | :-- |
| `--dx-accent` | `#00FF41` | Phosphor green. **The brand color.** |
| `--dx-accent-alt` | `#FFB000` | Vintage terminal amber. Secondary accent and `warn`. |
| `--dx-on-accent` | `#041106` | Text on an accent fill. **Never `#000`** — it is a black with green inside it. |

### 2.3 The alpha ladder — the most important rule in the brand

If only one thing from this document gets replicated, make it this one.

**The accent is almost never used at full opacity.** Only four elements earn it: accent text, the
`❯` prompt, the `█` cursor and the primary button fill. **Everything else — every border, every
background, every glow — is accent between 2% and 13%.**

That is what produces the sense of phosphor radiating from inside the black, rather than green
painted on top of it. A green border at 100% kills the illusion instantly.

| Suffix | Alpha | Token | Canonical usage in the code |
| :-- | --: | :-- | :-- |
| `06` | 2.4% | `--dx-accent-06` | Inner glow (`inset`) |
| `08` | 3.1% | `--dx-accent-08` | Status bar background · scan sweep · outer glow layer |
| `0a` | 3.9% | `--dx-accent-0a` | Input top border |
| `0c` | 4.7% | `--dx-accent-0c` | Chip background at rest |
| `11` | 6.7% | `--dx-accent-11` | Status bar border |
| `15` | 8.2% | `--dx-accent-15` | Title bar bottom border · near glow layer |
| `18` | 9.4% | `--dx-accent-18` | Badge fill (canvas) |
| `1a` | 10.2% | `--dx-accent-1a` | Chip background on hover |
| `22` | 13.3% | `--dx-accent-22` | **Terminal window border** |
| `33` | 20.0% | `--dx-accent-33` | Scrollbar · quote rule |
| `44` | 26.7% | `--dx-accent-44` | Badge border · card frame |
| `55` | 33.3% | `--dx-accent-55` | Scrollbar on hover |
| `66` | 40.0% | `--dx-accent-66` | Chip border on hover |
| `99` | 60.0% | `--dx-accent-99` | Secondary label on black |

Note how dense the low range is: **nine of the fourteen steps live below 14%.** The ladder is
non-linear on purpose.

### 2.4 Semantic line colors

From `TermLine`'s `styleMap`. `error`, `success` and `info` come from the **Dracula** palette —
that is the project's real lineage, and it is worth naming rather than reinventing equivalents:

| Style | Token | Value | Origin |
| :-- | :-- | :-- | :-- |
| `accent` | `--dx-accent` | `#00FF41` | Brand |
| `warn` | `--dx-warn` | `#FFB000` | Brand |
| `error` | `--dx-error` | `#ff5555` | Dracula red |
| `success` | `--dx-success` | `#50fa7b` | Dracula green |
| `info` | `--dx-info` | `#8be9fd` | Dracula cyan |
| `default` | `--dx-text` | `#ccc` | — |
| `muted` | `--dx-text-muted` | `#888` | — |
| `dim` | `--dx-text-dim` | `#666` | — |

Chrome grays, in order of fade: `#555` (`--dx-text-faint`, title bar labels), `#444`
(`--dx-text-ghost`, status bar and placeholders), `#333` (`--dx-border-subtle`, neutral control
borders).

Form error surface: background `rgba(255,85,85,0.12)`, border `rgba(255,85,85,0.28)`, text
`#ff9a9a`. Note that it follows the same low-alpha logic as the accent.

### 2.5 System chrome

Literal macOS traffic lights: `#ff5f57` / `#ffbd2e` / `#28c840`. 10px circles, 6px gap.
Canvas cyan badge: `#00FFFF` (fill at `18`, border at `44`).

### 2.6 Editorial variant

`qr-creator` introduces a heavily desaturated green text layer for long-form reading surfaces,
where the terminal's `#ccc` would read as cold:

`--dx-ed-text` `#e8ffe8` with its opacity ramp (78% / 72% / 64%), `--dx-ed-muted` `#7fa88a`,

> Watch the naming: the tokens are called `--dx-ed-text-80/-70/-60` but they are worth
> **78% / 72% / 64%**. The suffix is a step label, not the exact alpha.

panels at `rgba(10,14,10,0.92)` and input fills at `rgba(255,255,255,0.03)`.

### 2.7 The QR sub-brand — the trap

The blues `#114b91` / `#0a3f7f` / `#1c63b4` **are not core tokens.** They are the product color of
the shareable QR card, chosen because a green QR on black does not scan reliably.

They live isolated under `qr-subbrand`. Using them in any other context breaks the brand — it is
the easiest mistake to make when replicating from the code, because they appear prominently in
`QR_CONFIG` right next to the real tokens.

---

## 3. Typography

**A single mono stack:** `'Fira Code', 'JetBrains Mono', 'Cascadia Code', monospace`.

### 3.1 Two coexisting scales

This is a decision, not an accident. The two scales do different jobs and **never mix inside the
same block**:

**Terminal scale** — dense, functional, generous leading so the output can breathe:

| Role | Size | Line-height | Letter-spacing |
| :-- | --: | --: | --: |
| Status bar | 10px | — | 0.5px |
| Title bar / chrome | 12px | — | 1px |
| Terminal body | 13.5px | 1.7 | — |

**Editorial scale** — hero, tight leading, negative tracking:

| Role | Size | Line-height | Letter-spacing |
| :-- | --: | --: | --: |
| Hero | `clamp(34px, 5vw, 66px)` | 1.0 | **−0.05em** |
| Title | `clamp(28px, 4vw, 44px)` | 1.05 | — |
| Lead | `clamp(15px, 2vw, 18px)` | 1.7 | — |

The **negative tracking on the hero is essential**: a mono at 66px with normal tracking reads like
an airport departure board. At −0.05em it compacts and picks up editorial weight.

### 3.2 The kicker

12–13px, `UPPERCASE`, letter-spacing `0.12em` (standard) or `0.18em` (wide version, for the system
identifier). Colored in `--dx-accent` or `--dx-accent-alt`.

It is **the connective tissue between the two scales**: it sits above almost every title, and it
is what lets a 66px hero coexist with a 13.5px body without the jump feeling broken.

### 3.3 Weights

The code loads `400`, `700` and one medium weight, and only declares `700` explicitly — everything
else inherits `400`. Canonical rule:

| Weight | Usage |
| :-- | :-- |
| `400` | Body, terminal output, chrome. The default for everything. |
| `600` | Titles, kickers, emphasis labels. |
| `700` | Hero, numerals, the `_DX` logotype. Display only. |

> The two components load different medium weights — `500` in `cfp-terminal`, `600` in
> `qr-creator`. **Canonical: `600`** (see §8.7). Load all three: `wght@400;600;700`.

### 3.4 The non-mono exception

The QR card's label uses **Arial bold**. Deliberate: that card gets printed, projected and scanned
from a distance, and Fira Code loses legibility far away. It is the only license taken.

---

## 4. Geometry and spacing

### 4.1 Two radius languages

**Rule: if it has terminal chrome → sharp. If it is a content surface → soft.**

| Language | Values | Applies to |
| :-- | :-- | :-- |
| **Sharp** | 3px scrollbar · 4px chips and badges · 12px window | Anything simulating an operating system |
| **Soft** | 14px buttons · 16px inputs · 18px cards · 28px panels | Editorial and reading surfaces |

Mixing them inside a single component is the most visible failure when replicating.

### 4.2 Spacing

Observed scale: **8 · 10 · 12 · 14 · 16 · 18 · 20 · 24 · 32**. It is not a pure modular scale
(there is no constant ratio); it is a pragmatic gap scale. When extending it, prefer values
already present over interpolating new ones.

### 4.3 Layout

| Measure | Value |
| :-- | :-- |
| Terminal, width | 900px max / 320px min |
| Terminal, height | `90vh`, 800px max |
| Editorial shell | 1180px max |
| Breakpoints | 920px · 768px · 640px · 480px |

The terminal window is a **four-row flex column**: title bar (`flex-shrink: 0`) / body (`flex: 1`,
`overflow-y: auto`) / input (`flex-shrink: 0`) / status bar (`flex-shrink: 0`). Only the body
scrolls — the chrome stays pinned. That is what makes it read as an application window rather than
a page.

---

## 5. Effects — the CRT cookbook

Five layers that stack. Applied together they produce the effect; applied individually, they do
not.

### 5.1 Scanlines

```css
/* ::before, inset:0, pointer-events:none, z-index:2 */
background: repeating-linear-gradient(
  0deg,
  rgba(0,0,0,.15) 0px, rgba(0,0,0,.15) 1px,
  transparent 1px, transparent 3px
);
```

Black at 15%, 1px on / 2px off. **Dark lines over the content**, not green lines: this simulates
the tube's aperture grille, not a laser.

### 5.2 Vignette

```css
/* ::after, inset:0, pointer-events:none */
background: radial-gradient(ellipse at center, transparent 60%, rgba(0,0,0,.4) 100%);
```

Transparent out to 60% of the radius, then falling to black at 40%. It curves the plane.

### 5.3 Phosphor glow

```css
box-shadow:
  0   0  80px -20px rgba(0,255,65,0.082),  /* near halo     */
  0   0 200px -40px rgba(0,255,65,0.031),  /* far halo      */
  inset 0 0 60px -30px rgba(0,255,65,0.024); /* inner bleed */
```

Three layers: near, far and inside. The `inset` is the one that makes the panel look like it
**emits** light rather than being lit. The negative spreads keep the halo hugging the edge.

### 5.4 Scan sweep

A **4px** bar traveling down the window over **8s linear infinite**:

```css
background: linear-gradient(transparent, rgba(0,255,65,0.031), transparent);
animation: dx-scan 8s linear infinite; /* translateY(-100%) -> translateY(100%) */
```

Slow and nearly invisible. If you consciously notice it, it is miscalibrated.

### 5.5 Cursor blink

```css
@keyframes dx-blink { 50% { opacity: 0; } }
animation: dx-blink 1s step-end infinite;
```

**`step-end` is mandatory.** A cursor that fades reads as modern CSS; one that switches hard reads
as hardware. It is a one-character detail and one of the highest-yield ones.

### 5.6 Micro-interactions

| Element | Behavior |
| :-- | :-- |
| Line boot | `opacity 0→1` + `translateY(4px→0)`, 0.25s ease, staggered by `delay` |
| Chip hover | `translateX(4px)` + alpha jump `0c→1a` (background) and `33→66` (border), 0.15s |
| Button `:active` | Global `scale(.97)` |
| Scrollbar | 6px, thumb at accent `33`, hover `55`, 3px radius |

### 5.7 Progress bar

Unicode blocks, **never** a `<progress>`:

```
[███████████░░░░░░░░░░░░░░] 45%
```

25 characters wide (`█` filled, `░` empty), steps **10/25/40/55/70/85/95/100** at **120ms**.
The steps are irregular on purpose — linear progress looks fake.

### 5.8 Soft variant (editorial)

For long-form reading surfaces the CRT is dialed down:

```css
/* white scanline, wider spacing */
background: linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px);
background-size: 100% 5px;
opacity: 0.06;

/* base background */
background:
  radial-gradient(circle at top, rgba(0,255,65,0.12), transparent 34%),
  linear-gradient(160deg, #030303 0%, #050505 45%, #071108 100%);
```

### 5.9 Accessibility

Scan sweep and blink are **purely decorative**: they switch off under `prefers-reduced-motion`
with no loss of information. Scanlines and vignette can stay (they do not move), but if they drop
text contrast below 4.5:1, remove them. `tokens.css` already ships the media query.

---

## 6. Voice and copy

### 6.1 Bilingual by design

**The UI is in English. The easter eggs and console messages are in Spanish.**

This is not sloppiness: it is the signature. The system presents itself in software's neutral
language, and breaks into Spanish when it speaks one-to-one to whoever is poking around —

> `👀 Sí, nombramos nuestras variables así a propósito.`
> `// FIXME: El dev que lee esto aún no ha hecho submit.`

**Preserve this split when replicating.** Do not translate the UI, and do not anglicize the eggs.

### 6.2 Register

- **Command-line imperatives** for prompts:
  *"SELECT YOUR WEAPON (Track):"* · *"DEFINE SESSION PARAMETERS (Format):"* · *"Please authenticate."*
- **Build-system metaphors** for states:
  *Compiling proposal...* · *BUILD SUCCESSFUL ✓* · *payload* · *transmission locked*
- **Dry developer humor, never cruel.** The system mocks itself and the rituals of the craft, never
  the user: *"node_modules: 847MB. Patience: 0MB."*
- **Self-aware about being a terminal**: *"You're already in the console. We see you."*

### 6.3 Canonical glyphs

| Glyph | Role |
| :-- | :-- |
| `❯` | Prompt |
| `█` | Cursor (and progress bar fill) |
| `░` | Progress bar empty |
| `[OK]` | Success in a boot sequence |
| `●` | Status indicator in the title bar |
| `✓` | Confirmation |
| `──  ──` | Section rule (canvas) |
| `[1]` | Option index in a chip |

### 6.4 Capitalization

`UPPERCASE` **only** in prompts and kickers. Sentence case throughout the body. System names go in
`SCREAMING_SNAKE`. Never Title Case.

---

## 7. Slides

The operational chapter. Tool-agnostic: tokens + composition rules + absolute measurements,
translatable to HTML, Slidev, Reveal, Figma Slides or Keynote.

### 7.1 Canvas

| Measure | Value |
| :-- | --: |
| Canvas | 1920 × 1080 (16:9) |
| Safe margin | 96px |
| Content column | 1728px |
| Two-column grid | 848px + 32px gap + 848px |

**If you scale the deck, scale the container — never the tokens.** Everything is defined against
the full canvas, and a `transform: scale()` is applied to the whole thing.

### 7.2 Slide type scale

`clamp()` does not exist outside CSS, so the editorial scale is frozen into px:

| Token | px | Role | Leading | Tracking |
| :-- | --: | :-- | --: | --: |
| `--dx-s-numeral` | 200 | Section divider numeral | 0.9 | −0.05em |
| `--dx-s-boot` | 140 | Opening logotype / ASCII | 1.0 | −0.04em |
| `--dx-s-hero` | 112 | Cover title | 1.0 | −0.05em |
| `--dx-s-title` | 72 | Interior slide title | 1.05 | −0.03em |
| `--dx-s-lead` | 36 | Subtitle / lead | 1.5 | — |
| `--dx-s-body` | 28 | Body | 1.6 | — |
| `--dx-s-code` | 26 | Code block | 1.6 | — |
| `--dx-s-term` | 24 | Terminal output | 1.7 | — |
| `--dx-s-kicker` | 20 | Eyebrow | 1.2 | +0.18em |
| `--dx-s-caption` | 18 | Deck status bar, captions | 1.4 | +0.05em |

Vertical rhythm: `24px` between siblings, `40px` between kicker and title, `64px` between major
blocks.

> **Legibility floor:** 24px against 1080 ≈ 2.2% of the height. Below that it cannot be read from
> the back of a room. Terminal output is the smallest admissible element; never go below
> `--dx-s-term`.

### 7.3 Persistent deck chrome

Every slide (except Boot and Cover) carries a **bottom status bar**, traced from the terminal
window:

```
  DX_SESSION_OS · v1.0.4                    ███████░░░░░░░░  slide 07/24
```

- 56px tall, `--dx-accent-08` background, `--dx-accent-11` top border.
- 18px text in `--dx-text-ghost` (`#444`), `0.05em` tracking.
- **Progress uses `█░` blocks, not a bar.** That is the detail that keeps the fiction alive.

### 7.4 The ten slide types

**1 · Boot** — the deck's opening
Pure `--dx-void` background, no chrome. `_DX` logo or centered ASCII at `--dx-s-boot`. Below it,
the boot sequence at `--dx-s-term` in `--dx-text-dim`, with the `[OK]`s in `--dx-success`,
revealed line by line with the 0.25s stagger. Scan sweep active. It is the only slide allowed to
take its time "loading" — that wait is the hook.

**2 · Cover / Hero**
Kicker in `--dx-accent` on top (`SYSTEM_NAME · v1.0.0`), 40px of air, title at `--dx-s-hero` with
−0.05em tracking in `--dx-text`. Optional lead at `--dx-s-lead` in `--dx-ed-text-70`. Editorial
background with the upper radial glow — the exact recipe is in §5.8. Left-aligned against the 96px
margin — **never centered**: centering breaks the terminal logic.

**3 · Section divider**
The most graphic one. Giant numeral at `--dx-s-numeral` in `--dx-accent-33` (not at full opacity),
with the section title at `--dx-s-title` overlaid or adjacent in white. Scanlines at maximum. No
status bar — it marks the breath between acts.

**4 · Terminal demo**
The full CRT chrome as the container: traffic lights, title bar with `ssh user@host`, body, status
bar. 1440px wide, centered, `--dx-r-window` radius (12px), `--dx-accent-22` border, `--dx-glow`
applied. Output at `--dx-s-term` using the semantic colors from §2.4. It is the system's flagship
slide.

**5 · Bullets**
**There are no bullets.** Each point is a chip: `[1]` prefix in `--dx-accent` at 50% opacity, text
in `--dx-text`, `--dx-accent-0c` background, `--dx-accent-33` border, 4px radius, 20/28px padding.
Stacked with a 24px gap, left-aligned, width fitted to the content (not 100%). Five per slide,
maximum.

**6 · Code**
Mono at `--dx-s-code`. Line numbers in `--dx-accent` at 40% (`--dx-accent-66`). `--dx-panel`
background with a `--dx-accent-22` border, 12px radius, 48px padding. Line highlight: full-width
`--dx-accent-0c` background. No multicolor syntax highlighting — code goes in `--dx-text` with the
key identifiers in `--dx-accent`. More than 12 lines will not fit legibly.

**7 · Stat / metric**
Number at `--dx-s-numeral` in `--dx-accent`, label below at `--dx-s-kicker` in `--dx-text-muted`,
uppercase, 0.18em tracking. Up to three per slide in a horizontal grid. That number is the only
element in the entire system that uses full-opacity accent at large size — which is exactly why it
works.

**8 · Quote**
A 2px vertical rule in `--dx-accent-33` on the left (mirroring how the abstract is treated in the
export card canvas), text at `--dx-s-lead` in `--dx-ed-text` with straight quotes `"`, attribution
below at `--dx-s-body` in `--dx-text-muted`, preceded by `—`.

**9 · Comparison**
Two panels in an 848+32+848 grid. Each one: `--dx-ed-panel` background, `--dx-accent-22` border,
`--dx-r-soft-xl` radius (28px), 48px padding. Its own kicker above each panel — one in
`--dx-accent`, the other in `--dx-accent-alt`, so the contrast is carried by color rather than
weight.

**10 · Closing / QR**
The blue share-card: `--dx-qr-blue` background (`#114b91`), QR on white with a 14px radius and
inner padding, label below in white Arial bold. **It is the only slide where blue appears** — and
the only non-mono concession. Minimum QR size when projected: 480×480px.

### 7.5 Cross-cutting rules

- **Left-aligned by default.** Centering is reserved for Boot, Divider and Closing.
- **One message per slide.** The scale is calibrated for that; cramming in two forces you below
  `--dx-s-term` and you lose the room.
- **The accent is earned.** Per slide: at most one element at full accent. Everything else lives on
  the alpha ladder.
- **CRT effects go on the slide container, not on the elements.** Scanlines and vignette as
  pseudo-elements of the whole slide, `pointer-events: none`, above the content.

### 7.6 Per-tool translation table

| Concept | CSS / HTML | Slidev / Reveal | Figma Slides / Keynote |
| :-- | :-- | :-- | :-- |
| Canvas | `1920×1080` + `transform: scale()` | `canvasWidth: 1920` | 1920×1080 px slide size |
| Color tokens | `var(--dx-*)` from `tokens.css` | Same file via the theme's `style.css` | Local color styles, imported from `tokens.json` |
| Type scale | `var(--dx-s-*)` | Theme utility classes | Named text styles (`s-hero`, `s-title`…) |
| Slide types | `.dx-slide--hero` etc. classes | `layout: hero` in frontmatter | Slide templates (masters) |
| Scanlines | `::before` with `repeating-linear-gradient` | Same, in the theme layout | Rectangle with a pattern fill at 15%, locked in the master |
| Vignette | `::after` with `radial-gradient` | Same | Ellipse with a radial gradient fill, multiply mode |
| Glow | 3-layer `box-shadow` | Same | Three outer shadows + one inner shadow on the panel |
| Scan sweep | `@keyframes dx-scan` | Same | Omit (or a looping build animation) |
| Progress bar | `█░` characters | Theme component | Text field with `█░` + slide number |
| Cursor blink | `@keyframes` + `step-end` | Same | Omit — or two builds alternating opacity |

For Figma/Keynote, `tokens.json` imports via Style Dictionary or a tokens plugin; the animated
effects degrade to static ones without the identity suffering (the static ones — scanlines,
vignette, glow — are what carry the visual weight).

---

## 8. Debt and canonical resolutions

The code diverges from itself in several places. This section **pins the correct value**. These
are documented observations; no existing file was modified while writing this bible.

**8.1 · Two backgrounds** — `#050505` (`index.css` body, `qr-creator` shell) vs `#0a0a0a`
(`CFP_CONFIG.background`, terminal panel).
→ **This is not a conflict: it is an elevation ramp.** `#050505` is the page, `#0a0a0a` the panel.
Already resolved in §2.1. Both are canonical, in their own roles.

**8.2 · `muted` has three values** — `CFP_CONFIG.event.branding.muted` declares `#333333`, but
**that value is never used anywhere**: `TermLine` maps `muted` to `#888`, and `QR_CONFIG.muted` is
`#7fa88a`.
→ Canonical: **`#888`** is `--dx-text-muted`. `#333333` is renamed to `--dx-border-subtle` (which
is its actual use in the controls). `#7fa88a` is scoped as `--dx-ed-muted`, editorial only.

**8.3 · The manifest contradicts the brand** — `public/site.webmanifest` declares
`"theme_color": "#ffffff"` and `"background_color": "#ffffff"`. In a black-first brand that
produces a white flash when installing the PWA, and a white system bar on Android.
→ Recommended fix: `"background_color": "#050505"`, `"theme_color": "#00FF41"`.

**8.4 · `index.css` is mostly Vite boilerplate** — it still carries the link blues `#646cff` /
`#535bf2` / `#747bff`, the `:root`'s `background-color: #242424`, the `#1a1a1a` buttons and an
`@media (prefers-color-scheme: light)` block that paints a `#ffffff` background with `#213547`
text. None of that belongs to the brand, and the light mode contradicts it head-on. Only the line
that matters survives: `body { background-color: #050505 }`.
→ Debt. None of those values made it into the tokens.

**8.5 · Fonts loaded with `@import` inside an injected `<style>`** — the Google Fonts `@import` is
duplicated across `cfp-terminal.tsx` and `qr-creator.tsx`, inside `<style>` tags in the JSX. It is
render-blocking and evaluated twice.
→ Debt. It should be a `<link rel="preconnect">` + `<link>` in `index.html`, or self-hosted.

**8.6 · No single source of tokens** — the two palettes live in independent TS objects
(`CFP_CONFIG.event.branding` and `QR_CONFIG`) that have already diverged.
→ `design/tokens.css` and `design/tokens.json` are now that source. The convergence path would be
to consume the custom properties from the components instead of JS literals.

**8.7 · The two components load different font weights** — `cfp-terminal.tsx` requests
`wght@400;500;700` and `qr-creator.tsx` requests `wght@400;600;700`. Neither uses the medium
weight explicitly, so today the divergence is invisible — but the moment someone applies
`font-weight: 600` in the first component, it will fall back to a synthetic.
→ Canonical: **`wght@400;600;700`** (§3.3).

**8.8 · The alpha ladder is implicit** — it is built by string concatenation
(`` `${accent}22` ``), which only works because the accent is a 6-digit hex. Fragile against any
change to `rgb()` or to a color with alpha.
→ `tokens.css` materializes it as fourteen named vars.

---

## How to use this bible

1. **To build slides:** §7 is self-sufficient. Import `design/tokens.css`, open
   `design/slide-template.html` as a living reference, and start from the closest slide type.
2. **To replicate the brand in another product:** §2.3 (the alpha ladder), §5 (the CRT cookbook)
   and §6 (voice) are the irreducible core. Without those three, it is just a dark UI with green
   in it.
3. **To extend the system:** add the token to `design/tokens.css` first, regenerate `tokens.json`,
   and document the reasoning here. A token with no entry in this bible is debt from day one.

---

*Extracted from `felipe-parra/webdx` · Brand author: Felipe Parra*
