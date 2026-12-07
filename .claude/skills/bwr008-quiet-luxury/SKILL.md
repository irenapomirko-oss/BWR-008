---
name: bwr008-quiet-luxury
description: Design system and brand rules for the BWR008 website (quiet-luxury clothing house, Ukrainian copy). Use whenever adding or changing pages, sections, styles, copy or products in this repository, so new work keeps the same palette proportion, typography, tone and restraint.
---

# BWR008: тихий люкс

BWR008 is a Ukrainian clothing house: three colours, natural materials, small runs sewn in Kyiv, no logos on garments.
Read this before touching `css/style.css`, any `*.html`, or `js/data.js`. Use it together with the `frontend-design` skill.

## The one rule: 50 / 30 / 20

Every view, and the catalogue as a whole, keeps the proportion **50% black, 30% white, 20% red**.
- Surfaces: count section backgrounds. Black (`.on-dark`, onyx bands) must dominate; chalk/paper next; bordeaux is the accent.
- Catalogue (`js/data.js`): 10 black, 6 white, 4 red items today. When adding products keep the same ratio (e.g. 5/3/2 per 10 new items).

## Tokens (`:root` in `css/style.css`)

| Token | Hex | Role |
|---|---|---|
| `--onyx` | `#131211` | main black surfaces, text on light |
| `--onyx-2` | `#1c1a19` | image wells on black |
| `--chalk` | `#ecebe7` | white surfaces, text on dark |
| `--paper` | `#f6f5f2` | page background |
| `--stone` | `#d6d2cb` | light image wells |
| `--bordeaux` | `#6a1219` | the 20% accent; deep oxblood, never bright red |
| `--mute` / `--mute-dark` | `#7a756e` / `#9b958c` | secondary text on light / dark |

Never introduce a new hue (no gold, no bright red, no gradients as decoration).

## Type

- Display: **Cormorant Garamond 300/400** (`--serif`), sentence case, lining numerals.
- Text and UI: **Onest 300/400** (`--sans`), 15px, line-height 1.7.
- No all-caps labels, no tracked-out eyebrows, no `→` on links, no numbered markers unless the content is a real sequence (returns steps).
- Only the wordmark `BWR008` is letter-spaced.

## Layout and components

- Generous whitespace: sections use `.section` (80–168px vertical padding). Hairline rules at 12–16% opacity, square corners.
- The one bold moment is the home hero: three bands 50/30/20 with the three-layer `BWR008` wordmark. Keep everything else quiet; do not add a second "statement" element.
- Buttons: `.btn--solid` (onyx), `.btn--light`, `.btn--line`. Inline actions use `.link` (underline that retracts on hover).
- Product cards: image well + name + material/colour line + price + colour chips. No badges; limited pieces get the muted note "Обмежений тираж".
- Motion: only the hero load sequence and slow (1s+) image scale on hover. Respect `prefers-reduced-motion`.

## Copy (Ukrainian)

- Calm, specific, first person plural ("ми шиємо"). Talk about materials, cut, service, longevity.
- No hype words (знижка, хіт, акція, найкращий), no exclamation marks, no emoji.
- Prices as `38 900 грн`. Buttons say exactly what happens ("Додати до кошика", "Оформити замовлення").
- Placeholder facts (address, phone, sourcing claims) are marked in README; replace with real data before launch.

## Imagery

`js/garments.js` draws studio-style garment renders (gradient volume, dashed topstitching, no prints or logos).
When real photography exists, replace `art(p)` in `js/app.js` with `<img>` tags: neutral studio background, soft shadow, 4:5 ratio.

## Before finishing

Screenshot desktop (1440) and phone (390) with Playwright, check `scrollWidth` equals viewport width, test add-to-cart and checkout.
