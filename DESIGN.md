# Design

## Visual direction

Deeper greige paper and near-black ink with a rust accent. The page should read
like a well-set CV on good stock: quiet surfaces, strong typography, one warm
accent used sparingly for links, active states, and metadata.

The greige background is a deliberate identity choice, not a default cream. It
is a desaturated, slightly heavier paper stock, paired with a near-black
neutral dark theme and a rust accent rather than the usual white/gray or
near-black/purple developer-portfolio palette. New surfaces should stay within
this family instead of introducing a second accent hue.

## Palette

Tokens live in `src/styles/global.css` and switch with `light-dark()`.

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| `--bg` | `#ece9e1` | `#131210` | Page background |
| `--surface` | `#f8f6f0` | `#1c1b18` | Cards, pills, raised areas |
| `--text` | `#1b1a17` | `#f0eee8` | Headings and primary copy |
| `--muted` | `#5e5a52` | `#b8b3a8` | Body copy, metadata |
| `--border` | `#dad5cb` | `#302e28` | Dividers and card borders |
| `--accent` | `#9c4f23` | `#e4a96a` | Links, active nav, eyebrows |
| `--accent-strong` | `#7d3d18` | `#cf8a45` | Hover state for accent buttons |

Rules:

- Use `--muted` for body copy and `--text` for headings and emphasised names.
- Accent is for interaction and small metadata, never for large text blocks.
- Do not add a second accent colour. If a new state needs emphasis, vary
  opacity or weight within the existing palette.
- Theme changes follow the browser on every visit. The toggle only overrides
  the current page; nothing is persisted.

## Typography

- **Sans:** Inter Variable. Headings are semibold with tight tracking
  (`tracking-tight`/negative tracking on the hero); body copy is 14–16px with
  relaxed leading.
- **Mono:** JetBrains Mono for dates, eyebrows, tech tags, and small metadata,
  usually uppercase with wide tracking.
- Long-form copy is capped at a readable measure (`max-w-[30rem]` in cards,
  `max-w-2xl` in the hero). Keep new prose near those measures.
- Use `text-wrap: pretty` for paragraphs and list items so a single word does
  not fall onto its own line.

## Layout

- Page container: `max-w-6xl` with `px-6`.
- Sticky header: anchor navigation and the theme toggle.
- Experience entries use a date rail + content column on `lg`, separated by
  hairline rules rather than boxes around each job.
- Product cards share one internal layout at every breakpoint: name, summary,
  highlights, then left-aligned tech tags. Multi-product jobs sit in a
  two-column grid; single-product jobs use the full content width.
- Recency sets emphasis: the current role uses a 24px company name, an accent
  role line, filled cards, accent bullets, and a "Present" dot. Older roles
  step down to an 18px medium name, a muted role line, lighter cards, and
  muted bullets.
- Sections are separated by `border-t` rules with generous vertical padding.

## Components

- **Buttons:** fully rounded. Primary uses `bg-accent` with `text-bg`; secondary
  uses a border and surface fill. Minimum height 44px.
- **Tech tags:** mono, 12px, rounded-full, hairline border, muted text.
- **Cards:** rounded-xl with a hairline border. The current role uses
  `border-border` and `bg-surface/50`; older roles use `border-border/60` and
  `bg-surface/25`. Hover adds a slightly stronger surface and accent-tinted
  border. Whole card is clickable when the product has a link.
- **Eyebrows:** mono, uppercase, wide tracking, accent or muted.
- **Nav underline:** a single 1px accent bar slides between items in 300ms. Do
  not animate a separate underline per link.

## Motion

- Nav indicator: 300ms left/width transition.
- Colour and opacity transitions: 150–300ms.
- Anchor scrolling is smooth; `prefers-reduced-motion` disables it and reduces
  transitions globally.
- Motion should communicate state changes, not decorate idle content.

## Accessibility

- Maintain the existing focus-visible outline: 2px accent, 3px offset.
- External links announce that they open in a new tab.
- Keep the skip link and the `aria-current` state on the active nav item.
- The theme toggle shows the active theme's icon (sun in light, moon in dark)
  and announces the next action. It relies on the browser preference by
  default.
- Body copy and muted metadata must keep at least 4.5:1 contrast in both themes.

## Print

The print stylesheet flattens the page to ink on paper, removes decorative
gradients and interactive chrome, and avoids breaking cards across pages.
"Print / Save PDF" runs `window.print()`. Keep print styles working when
changing layout or colour tokens.
