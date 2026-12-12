# Open PR triage — 2026-12-12

There are 37 open PRs (#7–#43). This is a snapshot to help clear them; delete it once done.

## 1. Merge these, in this order (23 PRs)

#9, #10, #12, #13, #14, #15, #16, #20, #23, #24, #26, #27, #28, #29, #31, #32,
#34, #37, #38, #39, #40, #41, #43

Simulated locally on `main` at `c398f7a`: after all 23, `npm test` reports 122 passing, 0 failing.
In a headless browser, the shop and `checkout.html` loaded with no errors, and add to cart,
the heart button, the cart panel and the wishlist panel worked.

**Expect `README.md` conflicts.** Most PRs add a line to the same file list. Keep both sides
("accept both changes"). No other file conflicted in this order.

## 2. Close these as duplicates or superseded

| PR | Why |
| --- | --- |
| #7 | Line totals and `+` are already on `main` (#6). Empty state and Clear cart are also in #30. |
| #8, #18, #21, #22 | Other wishlist versions. #12 is in the list above. #8 and #18 filter the grid instead of opening a panel. |
| #11 | Line totals and `+` are already on `main` (#6). |
| #25 | Same feature as #30. |
| #17, #19 | See the tax decision below. |

**Tax decision.** #10 adds per-state tax helpers but shows nothing in the cart. #17 and #19 show a
flat 8% tax line. All three create `src/tax.js`, so only one can merge as is. The list above keeps #10.
If you would rather see tax in the cart now, merge #17 or #19 in its place (both conflict with #37
in `src/app.js`).

## 3. Rebase these one at a time (5 PRs)

Each adds something not covered above, but conflicts with #12 (and possibly with each other)
in `src/app.js`, `src/styles.css` or `index.html`.

| PR | Feature |
| --- | --- |
| #30 | Empty-cart message and Clear cart button |
| #33 | Close cart with Escape, `aria-expanded` |
| #35 | Dark theme |
| #36 | "Added to cart" toast |
| #42 | Keep keyboard focus in the cart |

## 4. Afterwards: helpers that no page uses

With the 23 merged, these modules are not imported by any other source file:
`bulk`, `categories`, `compare`, `currency`, `delivery`, `gift`, `giftcard`, `loyalty`,
`orderNumber`, `pricerange`, `ratings`, `receipt`, `recent`, `sale`, `slug`, `stock`, `tax`,
`urlstate`.

Wiring one into the page, or removing it, is more useful than adding another.
