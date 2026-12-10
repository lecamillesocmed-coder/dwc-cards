# DWC Cards - project notes

Live at https://cards.dwcmagazine.com (GitHub Pages, repo `lecamillesocmed-coder/dwc-cards`, custom subdomain).
Firebase project `dwc-cards` (Realtime Database, Belgium europe-west1). Codes are sold on Shopify and emailed by Make.

House rules for every file: px only (no rem), ASCII-only files (use HTML entities or \u escapes), brand plum #320f2c / #5c2d4e / #6b2760 on white, fonts Libre Bodoni, Playfair Display and DM Sans.

## Wording standard (greeting cards)

Meta's ad review read "card" next to "free", prices, codes and passes as a credit-card offer and rejected the ads as financial services. Every page and ad now uses this wording:

- **Animated greeting cards**: the main phrase for headings, page titles, descriptions and SEO.
- **Greeting card**: the product, singular, everywhere a visitor sees it (buttons, notes, messages, share text).
- **Greeting**: the free offer and ad headlines. "Your first greeting is free", "Send a Christmas greeting".
- **Design**: what she picks in step 1 ("Choose a different design").
- **Code**: the field label is "Code", never "card code".
- Never put a bare "card" next to free, a price, a code or a pass. "DWC Cards" stays as the brand name.

SEO in `index.html`: title "Send a Greeting Card | DWC Magazine", meta description, canonical URL, Open Graph tags with `share.jpg`, and WebSite structured data (JSON-LD). `card.html` is `noindex`, so personal cards stay out of search results.

## Files

| File | What it does | Edit often? |
|---|---|---|
| `cards-core.js` | Settings, prices, gifts, colour themes, categories, every card design, one-liners, and the drawing code. Used by all three pages. | Yes |
| `index.html` | The card maker: DWC header, hero, browse by group, write, send, passes, DWC footer. | Sometimes |
| `card.html` | What the recipient opens: envelope, animated front, message inside, gift panel. | Rarely |
| `admin.html` | Your page for creating card codes and downloading free-card sign-ups. | Rarely |
| `share.jpg` | 1200 x 630 link preview image for Facebook, WhatsApp and Meta ads (the `og:image` in `index.html` and `card.html`). | Rarely |
| `database.rules.json` | Firebase security rules. | Only for a new free gift |
| `promo/` | Ad image template and the five Christmas and New Year 9:16 images. Not uploaded to GitHub. | When making new ads |

Upload changed files in the GitHub web editor (Add file > Upload files, or open the file > pencil > paste). When `index.html` and `cards-core.js` both change, upload both together.

## What is built (December 2026)

43 categories, 424 designs (134 of them watercolour). Every category has 10 designs except DWC Women (4).

| Group on the page | Categories (key in `cards-core.js`) |
|---|---|
| Seasonal | Christmas (`christmas`), Christmas after a loss (`xmasgrief`), Christmas for someone facing cancer (`xmascancer`), Christmas after divorce (`xmasdivorce`), New Year 2027 (`newyear`) |
| Christmas for Family | Partner (`xmaspartner`), Mum (`xmasmum`), Dad (`xmasdad`), Stepmum (`xmasstepmum`), Stepdad (`xmasstepdad`), Mother-in-law (`xmasmil`), Father-in-law (`xmasfil`), Brother (`xmasbro`), Sister (`xmassis`), Son (`xmasson`), Daughter (`xmasdau`), Grandma (`xmasgrandma`), Grandad (`xmasgrandad`), Uncle (`xmasuncle`), Auntie (`xmasauntie`), Niece (`xmasniece`), Nephew (`xmasnephew`), Godmother (`xmasgodmother`), Godfather (`xmasgodfather`), Godson (`xmasgodson`), Goddaughter (`xmasgoddau`) |
| Christmas for Friends & More | Small business owner (`xmasbizowner`), Book lover (`xmasbooks`), New friend (`xmasnewfriend`), Close friend (`xmasclosefriend`) |
| Birthdays | Birthdays (`birthday`), Birthdays for him (`birthdayhim`), Birthdays for her (`birthdayher`) |
| Love | I love you (`loveyou`), Not quite a couple yet (`dating`) |
| Celebrate | Congratulations (`congrats`), Thank you (`thankyou`) |
| Care | Thinking of you (`thinking`), Get well soon (`getwell`), With sympathy (`sympathy`) |
| Inspire | Empowerment (`empowerment`), DWC Women (`dwcwomen`), Small business thoughts (`smallbiz`) |

Standing design decisions:

- Christmas categories need not be plum. Each Christmas-for category has 5 watercolour and 5 flat cards (Mum: all flat; Dad: 4 watercolour).
- Never reuse a drawing in another category. Each category has its own cat and its own dog.
- Sad categories (With sympathy, Christmas after a loss, Christmas for someone facing cancer) use muted colours and no confetti, and replace Funny and Snarky with heartfelt tones.
- Tones: With sympathy and Christmas after a loss use Heartfelt, Comforting, Remembering, Inspiring. Cancer uses Heartfelt, Comforting, Hopeful, Inspiring (no recovery promises, no fight or battle words). Every other category uses Classic, Funny, Snarky, Inspiring.
- Funny lines about divorce are about freedom and fresh starts, never about the ex. Stepmum and Stepdad lines are about thanks and choosing each other, never replacement.
- DWC Women shares the Empowerment one-liners.
- Build new categories two at a time: build, check, send, then the next pair.

## cards-core.js, section by section

### Section 1: settings

`CONFIG.firebase` (live keys), `CONFIG.bundles` (prices and Shopify direct-checkout links), `CONFIG.gifts`, `PASS_DAYS`.

| Option | Price | Shopify variant |
|---|---|---|
| First card | Free (one per email) | - |
| One Card | 3 GBP | 68940695437533 |
| 1 Month | 7 GBP | 68940695470301 |
| 3 Months | 15 GBP | 68940695503069 |
| 1 Year | 29 GBP | 68940695535837 |
| Life Direction Report (gift, card included) | 15 GBP | 68948469579997 |

Passes start on the day the first card is sent, not on the day of purchase.

Gifts: Potato Possibilities (Mike Devlin), Moon Phases (Michelle Wollaston) and the 2027 DWC Journal are free. The Life Direction Report is paid; the recipient sees her gift code to enter on Michelle's Google Form.

### Section 2: designs

**THEMES.** Each theme sets the background, text colour, four art colours (`a1` deepest, `a2` mid, `a3` accent, `a4` pale), four decor colours, and snow/sparkle colours for light themes. `dark: true` means white text.

Plum family: `plum` (dark), `blush`, `mist`.
Paper (for watercolour cards): `paper` (warm cream), `snowpaper` (cool blue-white), `rosepaper` (pale pink).
Colour: `midnight`, `forest`, `noir`, `slate`, `ocean`, `berry` (dark); `scarlet`, `frost`, `caramel`, `champagne`, `coral`, `sage`, `dawn`, `lilac`, `sky`, `sunshine`, `stone` (light).

To add a theme, copy one of the same kind (dark or light) and change the colours. The art picks them up automatically.

**WOMEN.** Julie Hayes and Michelle Wollaston. Photos, quotes and author page links are still placeholders.

**OCCASIONS.** The categories and their order. A category with no designs stays hidden.

**DESIGNS.** One line per card:

    { id: 'ly-roses', occasion: 'loveyou', art: 'roses', headline: 'Just Because I Love You', sub: 'No occasion needed.', decor: 'petals', theme: 'scarlet' }

- `id`: unique, 40 characters max. Never change the id of a live card: sent cards look up their design by id.
- `art`: the animated drawing (list in the comment above DESIGNS). Leave it out for a text-only card.
- `size: 'xl'`: one big shimmering word instead of art. Four letters or fewer print largest; longer words get a slightly smaller size automatically.
- `word`: letters for the `balloons` art (for example `'YAY!'`). Blank for plain balloons.
- `year`: the year used by `numerals`, `countdown`, `balloons` and `calendar`.
- `decor`: confetti, petals, bubbles, glow, rays, snow, sparkle, fireworks.
- `woman`: a key from WOMEN, for DWC Women cards only.

Changing a design's theme or art changes how cards already sent with it look. Their words stay the same.

**TONES and LINES.** One-liners per category and tone, three per tone. A category shows only the tones it has lines for, in TONES order. Each sent card stores its own words, so editing a line never changes cards already sent. Lines must be 160 characters or fewer (Firebase rule).

### Sections 3 onwards: drawing code

**Watercolour.** `wc(inner)` paints soft washes and `ink(inner)` adds fine hand-drawn lines on top. Both use SVG filters (`dwcc-wc`, `dwcc-ink`) that `injectStyles()` adds once per page in a hidden `dwcc-defs` element, so never replace `document.body.innerHTML` on a page that shows cards. Watercolour art keys start with `wc`. `pine()` and `hollyLeaf()` are watercolour helpers. Watercolour takes more work for a phone to draw: if a grid stutters on older phones, keep the watercolour cards still in the grid and animate only the opened card.

Class names inside art must be unique to that art (prefix them with the art's own class, for example `.dwcc-lanterns .lrise`). `.dwcc-art .rise` is a shared rising-heart style.


Every art piece is a `case` in `artHtml()`, with its styles in the `CSS` list. Reusable helpers:

- `catFront(options)` and `dogFront(options)` draw a front-facing sitting cat or dog in any colours, with optional extras (held heart, cape, rose, mask, podium, medal). Use these for new pets.
- `heartPath`, `starPts`, `flameSvg`, `partyHat`, `rosettePetals`.

Every animation stops for visitors who turn on reduced motion.

## index.html (card maker)

- DWC site header and DWC footer are the house standard (from DWC Weekly Issue 116), converted to px.
- Browse groups are set in `GROUPS` near the top of the script. A new category not listed there appears under More. Hero sample cards are set in `HERO`.
- Category buttons sit in one row that scrolls sideways, so the sticky browse bar stays short on phones. Never let them wrap onto several lines: a tall sticky bar hides the cards. The selected tab and button scroll into view automatically.
- Inside the Christmas for Family and Friends & More groups, category names are short (Mum, Dad, Book lover). The group name already says Christmas.
- `SEE_ALSO` adds a cross-link line under a category heading (Small business thoughts and Christmas for a small business owner point to each other).
- All cards view: a row of 5 per category with "See all". Category view: the full grid.
- Step 2 (write) and step 3 (send) are unchanged from the original build: one-liners, gifts, codes, free card, drafts saved while she pays in another tab, link to a design with `index.html?card=DESIGN-ID`.
- The footer newsletter sign-up is a link to dwcmagazine.com, because the PushOwl form only works on Shopify pages.

## Make: emailing codes after payment

Scenario "DWC Cards: Shopify codes" (working and tested):

Shopify Order payment webhook > Iterator (line items) > Tools Switch on `variant_id` > Set variable `tier` > Repeater (quantity) > Google Sheets search and update in "DWC Card Codes (live)" > Gmail.

Sheet columns: `code`, `tier`, `note`, `status`, `order`, `email`, `date`. Empty status means available.
`tier` values: `single`, `month`, `quarter`, `year`, `gift:report`. The report is sold on Shopify (variant 68948469579997) through the same scenario.

To top up codes: create a batch in `admin.html`, download the CSV, File > Import > Append in the sheet.

## Seeing free cards and sign-ups

- **Sign-up list:** https://cards.dwcmagazine.com/admin.html > sign in > Free card sign-ups > Download sign-ups (CSV). One row per free card: sender email, news-and-offers opt-in, date. Only the admin login can read it (locked to the admin UID in the rules).
- **The cards themselves:** Firebase console > dwc-cards > Realtime Database > Data.
  - `leads`: the same sender list as the CSV.
  - `cards`: every card sent, with design, To, From, message, line, gift and time. Free cards show `access: free`; paid ones show `code` or `gift`.
- The CSV has no recipient or message. To count free cards, the CSV is quicker.
- **Recent free cards** (admin.html > Show free cards): every free card, newest first, 25 at a time, with sender email, To, From, design, one-liner, message, gift and an Open card link. It needs the admin read rules on `cards` and `cardAccess` and the `.indexOn` on `access` in `database.rules.json` (published December 2026).
- The console has no filter for free cards only, so use the Recent free cards list instead.

## Marketing

### Ad images (promo/)

- Five 1080 x 1920 (9:16) images: `xmas-tree`, `xmas-gift`, `xmas-globe`, `ny-countdown`, `ny-champagne`.
- Same text on every image: eyebrow "DWC Cards", caption "Forgot the Christmas cards? / We've got you." (second line italic plum), a "Your first greeting is free" button and cards.dwcmagazine.com. Files end in `greeting.png` (re-rendered December 2026 after the financial-services rejection).
- Layout rule: all text and the card sit inside the centre 4:5 area (1080 x 1350, from 285px to 1635px down), so nothing is cut when Meta crops to 4:5. Measured positions: eyebrow 372px, caption 414-557px, card 596-1356px, button 1392-1467px, URL 1485-1522px.
- Background: soft cream radial (#ffffff to #f9f4ee to #efe3ea). Card scaled 1.9x with a 24px radius and a soft shadow.
- Made by rendering the real card designs from `cards-core.js` with `promo/tpl.html` (`?d=DESIGN-ID`) and `promo/render.py` in a headless browser with the brand fonts. To make images for another card, change the design ids and the caption in the template. A Claude session can re-run this; it does not run on a Chromebook.

### Post captions (Christmas and New Year)

Five variants, written to the wording standard. Lead with the problem, explain the greeting, end on "Your first greeting is free" and the URL. Ad headline: "Send a Christmas greeting". Button: Learn More or Send Message.

1. Forgot the Christmas cards? We've got you. Send an animated Christmas greeting by link. Pick a design, write your message and it lands on their phone in minutes, by WhatsApp or email. Your first greeting is free. cards.dwcmagazine.com
2. No stamps. No queue at the post office. No "it'll arrive after Boxing Day." Send an animated Christmas or New Year greeting that opens on their phone. Choose a design, add a message, share the link. Your first greeting is on us. cards.dwcmagazine.com
3. Still owe someone a Christmas greeting? There's time. Choose from over 300 animated Christmas and New Year 2027 designs, write your message and send it in minutes. Your first greeting is free. cards.dwcmagazine.com
4. A greeting that moves. Snow falls, gifts open, glasses clink. Animated greeting cards from DWC Magazine for Christmas, New Year and every occasion after. Send by link, WhatsApp or email. Your first greeting is free. cards.dwcmagazine.com
5. Christmas is in [X] days. Your greetings don't need to be in the post. Send an animated greeting in under five minutes, with your own message and a free gift attached if you like. Your first greeting is free. cards.dwcmagazine.com (update the day count daily)

### Meta ads on the subdomain

- **Decision:** no Meta pixel on the cards pages. One straightforward goal instead.
- **Campaign:** Traffic objective, conversion location Website, performance goal Maximise number of link clicks (Landing page views needs a pixel).
- **Placements:** Facebook and Instagram Feeds, Stories and Reels. Leave out Audience Network.
- **Link:** `https://cards.dwcmagazine.com/?utm_source=meta&utm_campaign=xmas`
- **Measuring:** compare daily free-card sign-ups (admin.html CSV) before and during the ads. Paid passes still show as Shopify orders.
- **Domain verification:** verifying dwcmagazine.com covers cards.dwcmagazine.com.
- **Rejection (December 2026):** the first ads were rejected as financial services because of the "card" wording. Fixed with the wording standard above. Never tick the Financial products and services special ad category.
- **Sharing Debugger:** after changing titles, descriptions or `share.jpg`, paste the URL into developers.facebook.com/tools/debug and press Scrape Again. Response code 206 and the fb:app_id warning are both fine.

## Adding things

- **A card:** add one line to DESIGNS.
- **A category:** add it to OCCASIONS, add three lines per tone to LINES, add 10 designs (new art cases go before `case 'trophy':`, their styles before the reduced-motion rule), add the art names to the comment above DESIGNS, and add its key to a group in `GROUPS` in `index.html`.
- **A tone:** add it to TONES. A category shows only the tones it has lines for, in TONES order.
- **A free gift:** add it to `CONFIG.gifts` with `free: true`, and add its id to the free gift list in `database.rules.json`, then publish the rules in Firebase.
- **A DWC woman:** add her to WOMEN only once her written permission is on file.

## Still to do

1. Christmas categories agreed, not yet built: Our first Christmas together, Colleague, Boss, Teacher, Neighbour, Carer or nurse, Cousin, Far from home or spending Christmas alone (sad: heartfelt tones), New baby's first Christmas, From the pet.
2. Other categories not yet built: New chapter, Support small business (fun, quirky), Husband, Wife, Cat lovers, Dog lovers.
3. Julie and Michelle: photos (bare CDN URL, no `?v=` or `&width=`), approved quotes, author page links.
4. Newsletter sign-up URL for the footer link in `index.html`.
5. Optional: give `card.html` the same DWC header and footer as `index.html`.
6. Optional: `makeWebhook` in CONFIG, to email cards to recipients through Make.
7. Check the watercolour cards on an older phone.

## Known limits

- Sender emails are unverified, so someone can claim a second free card with a different email address.
- Sharing is by link (WhatsApp, email app, copy and paste) until `makeWebhook` is set.
- No scheduled sending yet.
