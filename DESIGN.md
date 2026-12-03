---
name: BurgVoid
description: Warm culinary editorial storefront pairing Brioche Cream surfaces, Cast-Iron Navy anchors, Flame Amber accents, and heavy slab-serif display typography.
colors:
  flame-amber: "#FD9519"
  flame-ember: "#E87908"
  roasted-sienna: "#C25E1B"
  apricot-glaze: "#FCE0BB"
  cast-iron-navy: "#12212B"
  espresso-char: "#180D0A"
  roasted-cocoa: "#4E220D"
  brioche-cream: "#FDF6EE"
  ivory-sheet: "#FFFFFE"
  parchment-warm: "#FDF5E9"
  buttercream-soft: "#FEF6E3"
  warm-umber: "#66594F"
  oat-border: "#E9DCCB"
  muted-sand: "#C9BBAA"
  chili-red: "#B93824"
  herb-green: "#34734B"
typography:
  display:
    fontFamily: "\"Roboto Slab\", Georgia, serif"
    fontSize: "4.25rem"
    fontWeight: 900
    lineHeight: 0.94
    letterSpacing: "-0.022em"
  headline:
    fontFamily: "\"Roboto Slab\", Georgia, serif"
    fontSize: "2.625rem"
    fontWeight: 900
    lineHeight: 0.98
    letterSpacing: "-0.024em"
  title:
    fontFamily: "\"Poppins\", Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: "-0.012em"
  body:
    fontFamily: "\"Poppins\", Arial, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: "0em"
  label:
    fontFamily: "\"Poppins\", Arial, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.02em"
rounded:
  sm: "8px"
  md: "12px"
  lg: "18px"
  xl: "24px"
  pill: "999px"
spacing:
  "1": "4px"
  "2": "8px"
  "3": "12px"
  "4": "16px"
  "5": "20px"
  "6": "24px"
  "8": "32px"
  "10": "40px"
  "12": "48px"
  "16": "64px"
  "20": "80px"
components:
  button-primary:
    backgroundColor: "{colors.flame-amber}"
    textColor: "{colors.ivory-sheet}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 24px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.flame-ember}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.cast-iron-navy}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 24px"
    height: "44px"
  button-secondary-hover:
    backgroundColor: "{colors.cast-iron-navy}"
    textColor: "{colors.ivory-sheet}"
  button-dark:
    backgroundColor: "{colors.cast-iron-navy}"
    textColor: "{colors.ivory-sheet}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 20px"
    height: "42px"
  button-promo:
    backgroundColor: "{colors.flame-amber}"
    textColor: "{colors.cast-iron-navy}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 28px"
    height: "44px"
  chip-filter:
    backgroundColor: "transparent"
    textColor: "{colors.warm-umber}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 16px"
    height: "36px"
  chip-filter-active:
    backgroundColor: "{colors.cast-iron-navy}"
    textColor: "{colors.ivory-sheet}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 16px"
    height: "36px"
  card-product:
    backgroundColor: "{colors.parchment-warm}"
    textColor: "{colors.cast-iron-navy}"
    rounded: "{rounded.lg}"
    padding: "16px"
  card-showcase:
    backgroundColor: "{colors.ivory-sheet}"
    textColor: "{colors.cast-iron-navy}"
    rounded: "{rounded.xl}"
    padding: "32px"
  input-field:
    backgroundColor: "{colors.ivory-sheet}"
    textColor: "{colors.cast-iron-navy}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: "0 14px"
    height: "44px"
  nav-link:
    textColor: "{colors.cast-iron-navy}"
    typography: "{typography.label}"
    padding: "4px 0"
  nav-link-active:
    textColor: "{colors.roasted-sienna}"
    typography: "{typography.label}"
    padding: "4px 0"
---

# Design System: BurgVoid

## Overview

**Creative North Star: "The Artisanal Smokehouse Counter"**

BurgVoid pairs a warm culinary editorial sheet with bold, direct-to-consumer ordering clarity. Rather than mimicking sterile tech minimalism or cluttered fast-food coupon flyers, the interface stages high-resolution food photography directly onto cream and toasted-parchment planes framed by heavy slab-serif headlines and decisive cast-iron slate anchors.

The visual system is appetizing, tactile, and direct: generous pill buttons invite immediate action, tonal cream layers separate browsing from customization without heavy boxes, and warm ember orange punctuates key calls to action, promotional bands, and culinary accents. Every surface balances appetite appeal with scannable BRL pricing and low-friction bag controls.

**Key Characteristics:**
- Warm tonal canvas progression from Brioche Cream (`#FDF6EE`) to Ivory Sheet (`#FFFFFE`) to Toasted Parchment (`#FDF5E9`).
- High-contrast pairing of uppercase black `Roboto Slab` display typography and geometric `Poppins` UI copy with `tabular-nums` pricing.
- Generously rounded tactile surfaces (`18px` cards, `24px` container sheets, `999px` pill actions) paired with handcrafted SVG flourishes (brush splash, curved pointer, torn-paper divider).
- Hybrid elevation combining quiet tonal layering at rest with soft warm-tinted ambient shadows on sheets, card hover, and overlays.

## Colors

The palette anchors warm culinary creams and roasted browns against deep Cast-Iron Navy (`#12212B`), reserving Flame Amber (`#FD9519`) for high-energy moments and Roasted Sienna (`#C25E1B`) for readable accent text on light backgrounds.

### Primary
- **Flame Amber** (`#FD9519`): Primary brand accent used for primary CTA buttons, hero accent headlines, section divider rules, organic brush splashes, and the full-bleed app download banner.
- **Flame Ember** (`#E87908`): Hover state for primary and promotional buttons, deepening chroma under pointer interaction.
- **Roasted Sienna** (`#C25E1B`): Accessible warm accent text and icon color used on light surfaces for prices, active navigation links, bag icons, and kicker labels.
- **Apricot Glaze** (`#FCE0BB`): Soft warm highlight fill for icon badge backgrounds, selected add-on tiles, mobile active nav states, and close-button hover states.

### Secondary
- **Cast-Iron Navy** (`#12212B`): Primary dark anchor for body copy, headings, dark header CTAs, active category pills, promo banner background, footer canvas, smartphone frame, and focus outlines.
- **Espresso Char** (`#180D0A`): Deepest warm-black tone used for store badge hover states and dark shadow tinting.
- **Roasted Cocoa** (`#4E220D`): Deep culinary brown reserved for SVG icon details and warm graphic accents.

### Neutral
- **Brioche Cream** (`#FDF6EE`): Global page canvas, sticky header backdrop, drawer header fill, and inverse light text on dark bands.
- **Ivory Sheet** (`#FFFFFE`): Elevated main showcase sheet container, modal/drawer bodies, form inputs, quick-add buttons, and light button text.
- **Toasted Parchment** (`#FDF5E9`): Resting fill for menu product cards, the benefits strip, cart item rows, category filter tray, and order summary cards.
- **Soft Buttercream** (`#FEF6E3`): Subtle warm surface tint reserved in the root palette for gentle tonal variation.
- **Warm Umber** (`#66594F`): Muted body copy, card descriptions, input labels, metadata (`kcal` / prep time), and unselected filter tabs.
- **Oat Border** (`#E9DCCB`): Structural hairline borders (`1px`) for section dividers, input strokes, card separators, and sticky header bottom edge.
- **Muted Sand** (`#C9BBAA`): Footer secondary legal copy and unchecked add-on checkbox borders.

### Semantic
- **Chili Red** (`#B93824`): Validation alert messages and destructive remove-item hover state.
- **Herb Green** (`#34734B`): Positive feedback for the brief "Adicionado" quick-add state, unlocked free delivery status, and order/contact confirmation badges.

### Named Rules
**The Sienna-Over-Cream Contrast Rule.** Never set raw Flame Amber (`#FD9519`) as small text or inline prices on Brioche Cream (`#FDF6EE`), Ivory Sheet (`#FFFFFE`), or Toasted Parchment (`#FDF5E9`); use Roasted Sienna (`#C25E1B`) for legible accent text and reserve Flame Amber for large display headlines, fills, and graphic strokes.

**The Warmth-Over-Gray Rule.** Never use cool neutral grays (`#6B7280`, `#E5E7EB`, `#000000`) for surfaces, borders, or muted text; every neutral must carry the cream, oat, umber, or cast-iron navy temperature of the smokehouse palette.

## Typography

**Display Font:** `"Roboto Slab"` (with `Georgia, serif` fallback)  
**Body Font:** `"Poppins"` (with `Arial, sans-serif` fallback)

**Character:** Heavy uppercase slab-serif headlines bring wood-fired diner authority and poster punch, while geometric `Poppins` keeps descriptions, ingredient lists, and tabular BRL pricing clean and scannable at small sizes.

### Hierarchy
- **Display** (`900`, `48px` mobile / `58px` sm / `68px` lg, `0.94` line-height, `-1.5px` tracking): Uppercase hero headline (`FEITO MELHOR.`), anchoring the opening viewport alongside the hero burger photo.
- **Headline** (`900`, `22px`–`42px` responsive, `0.94`–`1.1` line-height, `-0.5px` to `-1px` tracking): Uppercase section titles (`NOSSO CARDÁPIO`, `MELHORES COMBOS`, `BATEU A FOME?`) and modal titles (`20px`–`24px`).
- **Title** (`800`, `15px`–`16px`, `1.2` line-height, `-0.2px` tracking): Uppercase `Poppins` titles on menu product cards, combo deals, and benefit headings.
- **Body** (`400`–`600`, `12px`–`17px`, `1.4`–`1.6` line-height): `15px`–`17px` semibold hero lead copy (capped around `390px`), `13px` modal/footer copy, and `12px` card descriptions clamped to two lines.
- **Label** (`700`–`800`, `11px`–`13px`, `1.2` line-height): Pill button text (`13px` bold), form field labels (`11px` bold), uppercase kickers (`11px`–`12px` with `0.06em`–`0.14em` tracking), and tabular numeric prices (`tabular-nums`).

### Named Rules
**The Slab-For-Statement Rule.** Reserve `Roboto Slab` strictly for uppercase display headlines, section banners, and modal titles; keep all body paragraphs, navigation links, buttons, form controls, and tabular pricing in `Poppins`.

**The Tabular Price Rule.** Apply `tabular-nums` (`font-variant-numeric: tabular-nums`) to every BRL currency figure, quantity counter, phone number, and order code so totals align vertically across cards, modals, and the order drawer.

## Layout

BurgVoid uses a single-column editorial storefront flow centered inside a `1160px` container (`.burgvoid-container`) with `20px` horizontal gutters on mobile scaling to `28px` at `>=768px`. Sections alternate between open canvas bands (`#FDF6EE`), an enclosed elevated Ivory showcase sheet (`#FFFFFE`), and full-bleed dark (`#12212B`) or orange (`#FD9519`) moments.

- **Grid & Responsive Behavior:**
  - **Header:** Full-width sticky bar (`64px` mobile / `80px` desktop) with three clean zones: brand lockup left, 5 single-line nav links center (`hidden` below `768px`, replaced by a collapsible drawer), and 1 primary CTA + mobile menu toggle right.
  - **Hero:** 12-column grid (`5` columns copy / `7` columns food photography) collapsing to a single stack below `1024px`.
  - **Main Showcase Sheet:** Single rounded `24px` Ivory Sheet (`20px` padding mobile / `32px` sm+) with `32px` vertical rhythm uniting the 4-column menu grid (`1` col mobile -> `2` cols `640px` -> `4` cols `1024px`, `16px` gap), the embedded 12-column dark promo banner, and the 4-column benefits strip separated by vertical Oat hairlines on desktop.
  - **App Download & Footer:** Torn-paper edge transitions into a 12-column orange band (`5` cols angled phone mockup / `7` cols store CTAs), followed by a 12-column dark footer (`5` / `4` / `3`).

## Elevation & Depth

Depth relies on a hybrid of tonal surface stepping (`#FDF6EE` canvas -> `#FFFFFE` showcase sheet -> `#FDF5E9` cards) and restrained, warm-tinted ambient shadows. Surfaces remain quiet at rest and step upward through shadow and subtle vertical translation (`-1px` to `-2px`) only on interaction or overlay presentation.

### Shadow Vocabulary
- **Showcase Sheet** (`box-shadow: 0 4px 16px rgba(18, 33, 43, 0.05)`): Soft resting lift separating the central Ivory Sheet from the Brioche Cream canvas.
- **Product Hover** (`box-shadow: 0 8px 24px rgba(24, 13, 10, 0.08)` to `0.10`): Warm espresso-tinted lift applied when hovering a menu product card (`-2px` Y-translate).
- **Floating Modal & Drawer** (`box-shadow: 0 12px 32px rgba(18, 33, 43, 0.16)` to `0.22`): Deep elevation for centered dialogs and the slide-over order drawer over a `backdrop-blur-xs` Cast-Iron Navy scrim (`60%`–`65%` opacity).
- **Primary Hero CTA Glow** (`box-shadow: 0 6px 18px rgba(253, 149, 25, 0.28)`): Warm amber halo reserved for the primary hero "Ver Cardápio" action.

### Named Rules
**The Tonal-First, Shadow-Second Rule.** Use background stepping (`#FDF6EE` -> `#FFFFFE` -> `#FDF5E9`) and `1px` Oat Borders (`#E9DCCB`) to separate nested regions; reserve noticeable shadows for the main showcase sheet, active hover lifts, and modal overlays.

**The Multiply-Cutout Photo Rule.** Render isolated product photography with `mix-blend-multiply` on `#FDF6EE`, `#FFFFFE`, or `#FDF5E9` surfaces so studio light backgrounds dissolve cleanly into the warm paper palette without hard rectangular edges.

## Shapes

The shape language is tactile, friendly, and confident—combining full pill controls (`999px`), rounded container radii (`12px`–`24px`), and organic hand-cut culinary motifs.

- **Corner Hierarchy:** Nested radii step down cleanly from outer containers (`24px` showcase sheet and modals) -> embedded panels and cards (`20px` promo banner, `18px` product cards and benefits strip) -> controls and thumbnails (`12px` inputs, add-on buttons, store badges) -> small checkboxes (`4px`–`8px`) -> full pills (`999px` buttons, filter tabs, quantity steppers, icon badges).
- **Handcrafted Flourishes:** Custom inline SVGs break grid rigidity with an organic Flame Amber brush splash behind the hero burger, a hand-drawn curved pointer arrow, a horizontal torn-paper edge transitioning into the orange App Download band, and burst ticks flanking "MELHORES COMBOS".

### Named Rules
**The Concentric Nesting Rule.** Step corner radii inward across containment layers (`24px` outer sheet -> `18px`–`20px` inner cards/banners -> `12px` inner media frames -> `999px` interactive pills) so nested corners never visually pinch.

## Components

Components feel tactile and confident: generously rounded pills and cards with crisp `1px`–`1.5px` warm borders, decisive dark/amber contrast, and snappy `180ms` (`cubic-bezier(0.16, 1, 0.3, 1)`) hover-lift / press-scale feedback.

### Buttons
- **Shape:** Full pill (`999px` radius), minimum `44px` touch height (`40px`–`42px` in compact header/combo contexts), `13px` bold `Poppins`, `white-space: nowrap`.
- **Primary:** Flame Amber (`#FD9519`) fill with Ivory (`#FFFFFE`) text, `0 24px` horizontal padding; promotional variant pairs `#FD9519` fill with Cast-Iron Navy (`#12212B`) text for high contrast inside dark banners.
- **Hover / Focus:** Translates `-2px` vertically (`-1px` on dark variant) and darkens to Flame Ember (`#E87908`) on hover; scales to `0.97` on `:active`; displays a `3px` solid Cast-Iron Navy focus ring (`3px` offset) on `:focus-visible`.
- **Secondary / Dark / Quick-Add:** Secondary uses transparent fill with `1.5px` `#12212B` border inverting to solid `#12212B` / `#FFFFFE` on hover. Dark header button uses `#12212B` fill. Card quick-add uses `#FFFFFE` fill with `1px` Oat Border (`#E9DCCB`), shifting to `#FD9519` on hover and Herb Green (`#34734B`) during confirmation.

### Chips
- **Style:** Category filter tray sits inside a `#FDF5E9` pill container with `1px` Oat Border (`#E9DCCB`); individual tabs use `999px` radius, `36px` min-height, `0 16px` padding, `12px` bold type.
- **State:** Unselected tabs show Warm Umber (`#66594F`) darkening to `#12212B` on hover; active tab switches to solid Cast-Iron Navy (`#12212B`) fill with Ivory (`#FFFFFE`) text.

### Cards / Containers
- **Corner Style:** `24px` radius for the main showcase sheet and dialog shells; `18px` radius for menu product cards and the benefits strip.
- **Background:** `#FFFFFE` for the main showcase sheet and dialogs; `#FDF5E9` for product cards, combo cards, cart line items, and the benefits strip.
- **Shadow Strategy:** Showcase sheet carries a subtle resting shadow (`0 4px 16px rgba(18, 33, 43, 0.05)`); product cards are flat at rest and lift `-2px` with warm product shadow (`0 8px 24px rgba(24, 13, 10, 0.08)`) and `1.04` image scale on hover.
- **Border:** Product cards rely on tonal contrast against `#FFFFFE` without borders; inner confirmation/notice cards and the category tray use `1px` `#E9DCCB` borders.
- **Internal Padding:** `16px` on product cards (`p-4`), `20px`–`32px` on the showcase sheet (`p-5 sm:p-8`), `24px`–`32px` on modals (`p-6 sm:p-8`).

### Inputs / Fields
- **Style:** `44px` height (`h-11`), `12px` radius, `0 14px` horizontal padding, `#FFFFFE` background, `1px` Oat Border (`#E9DCCB`), `13px` `#12212B` text with Warm Umber (`#66594F`) placeholders and `11px`–`12px` bold labels above.
- **Focus:** `3px` solid `#12212B` outline with `3px` offset (`:focus-visible`), plus `#FD9519` border highlight on hover.
- **Error / Disabled:** Inline alert text uses Chili Red (`#B93824`, `12px` semibold); muted/unchecked states use Muted Sand (`#C9BBAA`).

### Navigation
- **Style, typography, default/hover/active states, mobile treatment:** Sticky `#FDF6EE` bar at `95%` opacity with `backdrop-blur-sm` and a `1px` `#E9DCCB` bottom hairline (`70%` opacity). Desktop links use `13px` bold `#12212B` shifting to `#C25E1B` on hover/active, with a `2px` rounded `#FD9519` underline indicator on the active link. Mobile collapses into a full-width drawer below the header with `44px`-tall rows and `#FCE0BB` (`60%` opacity) active row fill.

### Signature Components
- **Torn-Edge App Showcase Band:** Combines an irregular cream-to-orange SVG torn-paper divider (`TornTopDivider`) seamlessly joined (`-mb-px`) to a full-bleed `#FD9519` section featuring a tilted (`-6deg`, straightening on hover) `#12212B` smartphone preview mockup.
- **Dark Smokehouse Promo Banner:** Embedded `20px`-radius `#12212B` container inside the Ivory Sheet pairing centered/left-aligned display typography with SVG burst ticks and a gradient-masked (`from-[#12212B] to-transparent`) trio photography crop.

## Do's and Don'ts

### Do:
- **Do** preserve the warm cream-to-parchment tonal stepping (`#FDF6EE` -> `#FFFFFE` -> `#FDF5E9`) as the structural backbone of every page and overlay.
- **Do** use Roasted Sienna (`#C25E1B`) rather than Flame Amber (`#FD9519`) for prices, kickers, and active text links on light surfaces.
- **Do** enforce `44px` minimum interactive heights on primary buttons, inputs, icon close buttons, and mobile nav links, and keep `tabular-nums` on all BRL figures.
- **Do** respect `prefers-reduced-motion: reduce` by collapsing transitions and smooth scrolling as defined in `src/index.css`.

### Don't:
- **Don't** introduce cold grays, pure `#000000` blacks, or neon tech gradients that break the warm smokehouse counter palette.
- **Don't** apply `Roboto Slab` to body paragraphs, ingredient tags, or form inputs—keep slab-serif strictly for uppercase display and section headings.
- **Don't** wrap isolated food cutouts in heavy bordered boxes on top of `#FDF5E9` cards; rely on `mix-blend-multiply` so imagery sits naturally on the parchment plane.
- **Don't** replace pill (`999px`) buttons with sharp rectangular buttons or strip away hover-lift and focus-visible contrast rings.
