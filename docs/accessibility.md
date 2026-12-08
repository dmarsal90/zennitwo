# Accessibility and known contrast limit

Palette from the V5 brief (`--background`, `--surface`, `--deep` in `src/app/globals.css`). Ratios are computed WCAG 2.x contrast, not estimated.

| Pair                                                   | Ratio           | Verdict                                                                   |
| ------------------------------------------------------ | --------------- | ------------------------------------------------------------------------- |
| White text on page `#00AEDB`                           | 2.60:1          | **Fails AA** for normal and large text                                    |
| White text on surface `#007B9A` (cards, panels, forms) | 4.88:1          | Passes AA (normal text)                                                   |
| White text on deep `#005D76` (buttons, inputs, hover)  | 7.43:1          | Passes AAA                                                                |
| Deep `#005D76` on white (sale badge)                   | 7.43:1          | Passes AAA                                                                |
| Placeholder (90% white) on deep / on surface           | 6.36:1 / 4.28:1 | Passes / just under AA on surface                                         |
| Focus ring: white outline vs page / deep halo vs page  | 2.60:1 / 2.86:1 | Under 3:1 against the page; the two bands contrast 7.43:1 with each other |
| Divider (55% white) on page / on surface               | 1.67:1 / 2.54:1 | Decorative separators only                                                |

## Known failure

Everything printed directly on the cyan page (H1/H2, nav links, body copy on the home and status pages, footer, the `Latest drop` heading) is white on `#00AEDB` and does not meet WCAG AA. The client asked for this palette after being warned of the ratio, so it is kept as a recorded decision. **The site is not claimed to conform to WCAG 2.x AA.**

The hero video loops with no pause control, also by client decision, so WCAG 2.2.2 (Pause, Stop, Hide) is not met. Visitors who ask for reduced motion or data saving get the still poster instead.

A page colour of `#0081A2` would give white text 4.5:1; any change of the brand cyan is a design decision and has not been made.

## Mitigations in place

- Forms, cards, the purchase panel, the cart and checkout summaries sit on `surface`, so their text passes AA.
- Heading and nav weights are 700–800 and links are underlined, which helps legibility but does not change the ratio.
- `@media (prefers-contrast: more)` moves the page to `#005D76` (7.43:1 for white text) and deepens panels and borders.
- State is never carried by colour alone: selected options show a check, errors show an icon (`.text-sale::before`), the current page/sort chip is filled and bordered.
- Double focus ring (3px white outline plus a 6px deep halo) on every focusable element.
- Interactive targets measure at least 44px at 390 px wide on home, shop, product, cart, checkout and account pages (header, filters, list actions, form toggles, file input, buttons). Links inside running text and Stripe's own card fields are not covered.
- `scrollbar-gutter: stable` and a sticky-footer layout so streamed content does not shift the page.
- `prefers-reduced-motion` removes transitions and hover motion; forced-colors keeps borders and selection marks.

## Checked (local, Chromium, production build)

- Keyboard: logical tab order on header, product page, cart, checkout; visible ring on every stop; mobile menu closes with Escape and returns focus.
- Widths 320, 360, 390, 720 (200% zoom of 1440), 768, 1440: no horizontal overflow on home, shop, product, cart, checkout, account pages.
- No text whose colour equals its background on shop, product, cart, checkout, account and auth pages.
- Hero with the video request blocked still shows the poster, the heading and the call to action.
- Local production build, 390 and 1440 px: LCP 0.1–0.8 s and CLS ≤ 0.03 on home, shop, product, cart, checkout, login and 404 (a footer jump of 0.1–0.17 on streamed pages and the scrollbar appearing on tall pages were fixed with a sticky-footer layout, `scrollbar-gutter: stable` and a full-height fallback on the product page). Lab numbers on localhost, not field data.

## Not verified

Screen readers (NVDA, VoiceOver, TalkBack), Safari and Firefox, real browser zoom, Windows high-contrast themes, Stripe card field with a real publishable key, pages with real order, address and card data, INP on real devices, and the whole site against WCAG 2.2 AA (blocked by the contrast limit above).
