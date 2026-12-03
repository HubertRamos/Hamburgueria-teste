# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary user:** Hungry consumers browsing online to pick and order artisanal burgers, crispy chicken, and combos for delivery.
- **Secondary user:** Organizers or corporate contacts submitting catering/private event inquiries through the contact modal.
- **Job to be done:** Quickly inspect menu options and ingredients, customize add-ons or combo deals, see transparent BRL pricing and delivery fee rules, and complete an order (or submit an event request) in a single storefront flow.

## Product Purpose

BurgVoid is a consumer-facing web storefront and direct-ordering experience for an artisanal burger house, written in Brazilian Portuguese (`pt-BR`). It enables customers to explore the menu by category, customize burgers with add-ons, choose signature combo deals, manage a delivery bag with live totals, and place a simulated delivery order. Success means a visitor can move effortlessly from discovering the menu to configuring an order and completing checkout without leaving the storefront.

## Positioning

A focused, direct-to-consumer storefront built around artisanal grilled burgers, crispy chicken, and shareable combos with upfront customization and bundle savings. Specific competitive claims, physical store details, and mobile app differentiators in the current prototype are unconfirmed placeholders rather than verified business commitments.

## Operating Context

- **Single-page storefront flow:** Visitors land on the hero showcase, filter the menu (`Destaques`, `Carne Bovina`, `Frango Crocante`, `Combos`), open an item or combo configurator modal to select add-ons and quantity, and review/checkout in a slide-over order drawer.
- **Cart & checkout rules:** Client-side bag calculates subtotal, applies free delivery at `R$ 100,00` or above (otherwise a `R$ 10,00` delivery fee), supports `PIX` or cash-on-delivery (`COD`) payment selection, requires customer name, phone (min. 8 digits), and delivery address, and generates a simulated `BV-XXXX` order confirmation.
- **Inquiries:** Corporate lunch and private event requests are captured via a client-side contact form modal.

## Capabilities and Constraints

- **Scope:** Consumer storefront and direct ordering only (`web`); no kitchen display, back-office, or admin dashboard is in scope.
- **Language & locale:** Strictly Brazilian Portuguese (`pt-BR`) with `BRL` (`R$`) pricing. (`metadata.json` currently contains English description metadata.)
- **Checkout & backend:** Client-side simulated checkout and contact confirmation for now; no real payment gateway, WhatsApp handoff, or server-side order persistence is wired yet.
- **Existing tech boundary:** Runs as a Vite + React web application (`package.json` includes `@google/genai` and `express` as dependencies, though no backend routes exist in `src/`).
- **Unconfirmed prototype placeholders (undecided business facts):** The street address (`Rua Augusta, 1480 — Jardins, São Paulo - SP`), phone number (`+55 (11) 3555-8420`), hours (`10h00 às 23h00`), delivery time/rating (`4,9 · Entrega 15m`), and mobile app claims (Google Play / App Store QR code modal and `VOIDAPP` `R$ 15,00` discount coupon) are placeholder content, not confirmed operational facts.

## Brand Commitments

- **Brand name:** BurgVoid (`BurgVoid — Hambúrgueres Artesanais & Combos`).
- **Voice & language:** Appetizing, direct, natural Brazilian Portuguese (`pt-BR`).
- **Assets to preserve:** Keep the existing food photography in `src/assets/images/` (`logo.jpg` is also present in `src/assets/images/`, alongside the inline `BurgVoidLogoIcon` mark in `src/components/Icons.tsx`).

## Evidence on Hand

- **Menu & pricing data (`src/data/menuData.ts`):**
  - 4 menu items: `CARNE & QUEIJO` (`R$ 42,00`), `COGUMELOS & SUÍÇO` (`R$ 45,00`), `FRANGO CROCANTE` (`R$ 40,00`), and `COMBO COMPLETO` (`R$ 55,00`) with calorie counts, prep time estimates, and ingredient lists.
  - 4 add-on options: `Cheddar Maturado Duplo` (`+R$ 8,00`), `Bacon Bovino Defumado` (`+R$ 12,00`), `Cogumelos na Manteiga` (`+R$ 9,00`), and `Adicionar Fritas e Refri` (`+R$ 15,00`).
  - 2 combo deals: `FESTIVAL TRIO VOID` (`R$ 135,00`, original `R$ 158,00`) and `DUPLA NA BRASA` (`R$ 98,00`, original `R$ 114,00`).
  - 4 benefit pillars: `INGREDIENTES FRESCOS`, `ENTREGA RÁPIDA`, `SABOR PREMIUM`, and `PREÇO JUSTO`.
- **Photography (`src/assets/images/`):** `hero_burgvoid_burger_1796254972165.jpg`, `menu_beef_cheese_1796254971521.jpg`, `menu_mushroom_swiss_1796254972312.jpg`, `menu_crispy_chicken_1796254972288.jpg`, `menu_combo_meal_1796254973105.jpg`, and `promo_best_combos_1796254973957.jpg`.
- **Absences not to fabricate:** No verified store address, phone, operating hours, live delivery SLA, customer testimonials, third-party reviews, or real mobile app store listings exist yet—future work must not invent these as real proof.

## Product Principles

1. **Direct path from menu to bag:** Keep browsing, customizing add-ons/combos, and reviewing the bag fast and self-contained on the consumer storefront.
2. **Preserve confirmed pt-BR menu & real imagery:** Maintain Brazilian Portuguese copy, BRL menu structure, and existing food photography unless explicitly updated.
3. **Keep prototype placeholders honest:** Clearly treat location, hours, phone, ratings, and mobile app claims as unconfirmed placeholders and never fabricate customer proof or live-dispatch guarantees.
4. **Stay browser-self-contained until backend scope is added:** Keep order confirmation and contact inquiries cleanly simulated on the client until a real checkout or API integration is requested.
