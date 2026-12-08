# DWC Cards - setup

## Files

- `index.html` - card maker (choose, write, send) with bundle pricing
- `card.html` - what the recipient sees (envelope, animated front, message inside)
- `admin.html` - your page for creating card codes and downloading free-card sign-ups
- `cards-core.js` - settings, card designs and shared drawing code. Add new cards here once and they appear on every page.
- `database.rules.json` - Firebase security rules

## 1. Try the demo (5 minutes)

1. Create a new GitHub repository called `dwc-cards`.
2. Upload all five files (Add file > Upload files).
3. Settings > Pages > Deploy from branch `main`, folder `/ (root)`.
4. Open `https://YOUR-USERNAME.github.io/dwc-cards/`.

While `cards-core.js` still has `YOUR_API_KEY`, the site runs in demo mode: the card travels inside the link, and the test codes DEMO1 (one card), DEMOMONTH and DEMOYEAR work, plus report gift codes GIFTREPORT and GIFTREPORT2.

## 2. Connect Firebase (all in the browser)

Use a new Firebase project for cards, separate from `dwc-magazine`, so these rules stay apart from your reactions and forum rules.

1. console.firebase.google.com > Add project > `dwc-cards`.
2. Build > Realtime Database > Create database > Belgium (europe-west1) > Start in locked mode.
3. Build > Authentication > Get started > Email/Password > Enable. Users tab > Add user (your email and a strong password). Copy the User UID.
4. Realtime Database > Rules: paste `database.rules.json`, replace `YOUR_ADMIN_UID` (it appears twice) with your UID, then Publish.
5. Project settings > Your apps > Web (</>) > register `dwc-cards`. Copy apiKey, authDomain, databaseURL and projectId into section 1 of `cards-core.js`.
6. Authentication > Settings > Authorised domains > add `YOUR-USERNAME.github.io` (and your custom domain if you use one).

The free Spark plan covers all of this.

## 3. Shopify product

One product with four variants: One Card (£3), 1 Month (£7), 3 Months, 1 Year. Paste each variant's link and price into `bundles` in `cards-core.js`.

Codes must reach the buyer automatically; a £3 buyer will give up waiting for a hand-sent code. Options:

- If Big Digital Download supports licence keys or serial numbers, create a batch of codes per option in `admin.html`, download the CSV and upload it as that variant's key pool. (Unconfirmed: check this in the app.)
- Otherwise a Make scenario on new orders that takes a code from a list and emails it.

Passes start on the day the first card is sent, so codes made in advance lose no time.

## 3b. Gifts

Free gifts (Potato Possibilities, Moon Phases, 2027 DWC Journal) attach to any card with no code. The recipient gets a button to the page.

The Life Direction Report is the paid gift: 15 GBP on Shopify, and the card is included. Paste its product link into `gifts` in `cards-core.js`. Create report gift codes in `admin.html` (Option: Gift) and load them into the same Make scenario as the card codes. The recipient sees her gift code and enters it on Michelle's form: add a short "Gift code" question to the Google Form, and check codes in `admin.html`.

Adding another free gift later: add it to `gifts` with `free: true`, and add its id to the free gift list in `database.rules.json`.

## 3c. One-liners

Senders can add a line in four tones: Classic, Funny, Snarky, Inspiring. Edit them in `LINES` in `cards-core.js`. On DWC Women cards the line sits inside, above the message; on every other card it replaces the words on the front.

## 4. Placeholders to replace

In `cards-core.js`: Firebase settings, bundle prices and variant links, Julie and Michelle's photos (bare CDN URL with no `?v=` or `&width=`), their approved quotes, and their author page links. In `index.html` and `card.html`: `YOUR_SHARE_IMAGE_URL` (the preview image WhatsApp and Facebook show for a link, 1200 x 630 px).

## 5. Adding a card

Add one line to `DESIGNS` in `cards-core.js`. For a new DWC woman, add her to `WOMEN` first, only once her written permission is on file.

## Known limits of this version

- Sender emails are unverified, so someone can claim a second free card with a different email address.
- Sharing is by link (WhatsApp, email app, copy). Emailing the card from DWC needs the optional Make webhook plus Brevo, sent from a subdomain such as cards.dwcmagazine.com.
- No scheduled sending yet.
