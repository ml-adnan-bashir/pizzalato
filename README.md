# Pizzalato

Public static website for Pizzalato, Chakri Road, Rawalpindi: menu, meal deals, product options, and a shopping bag. Orders are prepared in the browser and handed off to WhatsApp for the restaurant to confirm. The bag is stored locally in the visitor's browser; no payment processing is included.

## GitHub Pages

Publish from the `main` branch and the repository root (`/`). The Pages custom domain and `CNAME` are `pizzalato.pk`. The `.nojekyll` file enables direct static publishing.

## New Year launch

The temporary `index.html` contains the Pizzalato logo, rotating pizza mark, and a large mechanical split-flap countdown to **1 January 2027 at 00:00 Pakistan Standard Time (UTC+05:00)**. The deadline is fixed for all visitors. `launch-countdown.js` opens `full-site.html` at or after that instant, including when a visitor returns to a backgrounded tab.

Sound is off initially. One Sound on / Sound off button controls both the tick-tock clock and original tabla/dhol percussion loop. Audio pauses while the page is hidden. The MP3 assets were generated specifically for this site; they require no external audio service at playback time. Reduced-motion preferences disable the pizza rotation and flap transitions.

`full-site.html` preserves the complete original homepage. Menu data, ordering scripts, styles, and existing assets remain in place. Update the full website in `full-site.html`, `menu.js`, `app.js`, and `style.css` while the countdown is running. The `full-site-backup` branch preserves the entire site as it stood before the temporary landing page.

To remove the temporary landing page later, copy `full-site.html` over `index.html`; keep the domain and Pages settings unchanged.

## Shared click count

`analytics.js` records trusted clicks across the coming-soon page and full website, including menu, bag, sound controls, and background clicks. Events are sent to the existing portfolio collector as interactions (`kind: link`), so they increase its shared all-time total without changing unique-visitor counts. A physical click on an input label counts once. Retries reuse an event ID to avoid duplicate counts.

Only a random event ID, the Pizzalato page path, and a fixed interaction label are sent. The script sends no form values, clicked text, query strings, fragments, cookies, or persistent visitor IDs. The existing portfolio report groups these records under external link interactions.

## New Year fireworks

`new-year-fireworks.js` celebrates on the full website from **1 January 2027 at 00:00 PKT** until **3 January 2027 at 00:00 PKT**. The transparent overlay never captures clicks and leaves the lower page clear. It pauses in hidden tabs, follows reduced-motion preferences, and stops at the shared end time.
