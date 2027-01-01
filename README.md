# Pizzalato

Public restaurant website at https://pizzalato.pk, for Pizzalato on Chakri Road, Rawalpindi. The responsive storefront includes the menu, meal deals, size and flavour choices, extras, a shopping bag, and a WhatsApp order handoff. The restaurant confirms availability and delivery charges; the site does not take payment.

## Publishing and maintenance

GitHub Pages publishes the repository root from `main`. Keep `CNAME` as `pizzalato.pk` and retain `.nojekyll`. This repository has its own Pages domain; no portfolio or other repository configuration is required.

`index.html` and `full-site.html` provide the same restaurant homepage. Update both together. Layout lives in `storefront.css`; menu data in `menu.js`; ordering in `storefront.js`; photo crops in `photos.js`. The original site is preserved in the `full-site-backup` branch, and older assets remain available in repository history.

The January 2027 redesign retains the owner's original promotional photographs and uses edited derivatives for the storefront. With the owner's approval, the food was retouched and composited into softly lit tabletop scenes to clean up harsh cutout edges and add natural contact shadows. These derivatives are AI-assisted edits, not unchanged source pixels. `photos.js` displays individual scenes through isolated rectangular viewports. Standalone Pepsi packshots remain original retailer product photos. See `assets/photos/SOURCES.md` for provenance.

Prices and bundle contents follow the supplied posters. Midnight deals state their 10:30 PM start, but no unverified closing time is assumed; they use a WhatsApp availability inquiry. The one-metre Express pizza is dine-in only and also uses an inquiry instead of entering the delivery bag. Keep these restrictions when updating menu data.

## Ordering

The bag is stored in the visitor's browser under `pizzalato-bag-v1`. Saved items are validated against the current menu and prices are recalculated. Customer name, address and notes stay in the browser until the visitor continues to WhatsApp. The visitor must send the prepared message themselves; the website does not automatically submit an order.

## Sound and New Year celebration

The single Sound on / Sound off control starts the original tabla/dhol percussion track only after a visitor chooses it. Audio pauses while the page is hidden. The existing generated MP3 is hosted locally.

`new-year-fireworks.js` runs from **1 January 2027 at 00:00 PKT** until **3 January 2027 at 00:00 PKT**. Its transparent overlay never captures clicks, pauses in hidden tabs, respects reduced-motion preferences, and stops at the shared end time.

## Shared click count

`analytics.js` records trusted clicks across the restaurant page, including menu, bag and sound controls. Events go to the existing portfolio collector as interactions (`kind: link`) and increase its shared all-time total without changing unique-visitor counts. Input-label duplicates are suppressed and retries reuse event IDs.

Only a random event ID, the Pizzalato page path and a fixed interaction label are sent. No form values, clicked text, query strings, fragments, cookies or persistent visitor IDs are included.

## January 2027 chain-style layout

The storefront uses a compact delivery/takeaway order bar, a Family Deal campaign hero, six photographic category shortcuts, four featured deals, and a Midnight Pizza campaign. The visual hierarchy is informed by the official Papa Johns Pakistan, McDonald’s Pakistan and KFC Pakistan websites; Pizzalato retains its own branding, source food photographs and offers. Full photographic scenes replace the earlier silhouette masks. Delivery/takeaway buttons synchronize with the bag form, and all existing prices and ordering rules remain in `menu.js` and `storefront.js`.
