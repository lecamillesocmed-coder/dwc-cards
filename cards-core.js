/* DWC Cards - shared core
   Settings, card designs, card drawing and storage.
   Used by index.html (card maker), card.html (card viewer) and admin.html.
   Edit sections 1 and 2. Leave section 3 onwards alone unless something breaks. */
(function (w) {
  'use strict';

  /* ===== 1. SETTINGS - replace every YOUR_ placeholder ===== */
  var CONFIG = {
    // From Firebase console > Project settings > Your apps > Web app.
    // While apiKey still starts with YOUR_ the pages run in demo mode.
    firebase: {
      apiKey: 'AIzaSyBsApS0kznreDty0zDCh3m9shps_6lLxZw',
      authDomain: 'dwc-cards.firebaseapp.com',
      databaseURL: 'https://dwc-cards-default-rtdb.europe-west1.firebasedatabase.app',
      projectId: 'dwc-cards'
    },
    // Leave blank: links use the folder these pages are published in.
    siteBase: '',
    // Optional, phase 2: a Make webhook that emails the card to the recipient.
    // Blank: the sender shares her card link by WhatsApp, email or copy and paste.
    makeWebhook: '',
    magazineUrl: 'https://dwcmagazine.com',
    privacyUrl: 'https://dwcmagazine.com/policies/privacy-policy',
    // tier: single (one card) or a pass. Pass length in days lives in PASS_DAYS below.
    // A pass starts on the day its first card is sent, not on the day of purchase.
    bundles: [
      { tier: 'single', name: 'One Card', detail: 'One card, sent whenever you are ready', price: '\u00A33',
        url: 'https://dwcmagazine.com/cart/68940695437533:1' },
      { tier: 'month', name: '1 Month', detail: 'Unlimited cards for one month', price: '\u00A37',
        url: 'https://dwcmagazine.com/cart/68940695470301:1' },
      { tier: 'quarter', name: '3 Months', detail: 'Unlimited cards for three months', price: '\u00A315',
        url: 'https://dwcmagazine.com/cart/68940695503069:1' },
      { tier: 'year', name: '1 Year', detail: 'Unlimited cards for a whole year', price: '\u00A329',
        url: 'https://dwcmagazine.com/cart/68940695535837:1' }
    ]
    ,
    // Gift add-ons. free: true gifts attach with no code. Paid gifts: the sender buys on
    // Shopify, Make emails her a gift code, she enters it, and the card comes free with it.
    // claim: true shows the recipient her gift code to enter on the form.
    // Adding a new FREE gift? Add its id to the free gift list in database.rules.json too.
    gifts: [
      { id: 'report', name: 'Life Direction Report', by: 'Michelle Wollaston', price: '\u00A315',
        detail: 'A personalised report written for them by Michelle Wollaston.',
        // Shopify direct-checkout link (variant 68948469579997).
        buyUrl: 'https://dwcmagazine.com/cart/68948469579997:1',
        openUrl: 'https://forms.gle/p21LUYXpCtSoMJ5y5', cta: 'Request your report', claim: true },
      { id: 'potato', name: 'Potato Possibilities', by: 'Mike Devlin', free: true,
        detail: 'Mike Devlin\'s potato cookbook.',
        openUrl: 'https://dwcmagazine.com/pages/mike-devlins-potato-possibilities-dwc-weekly-issue-84', cta: 'Open your cookbook' },
      { id: 'moon', name: 'Moon Phases', by: 'Michelle Wollaston', free: true,
        detail: 'A DWC guide by Michelle Wollaston.',
        openUrl: 'https://dwcmagazine.com/pages/conversations-88-michelle-wollaston-moon-phases', cta: 'Open your guide' },
      { id: 'journal', name: '2027 DWC Journal', by: 'DWC Magazine', free: true,
        detail: 'The DWC journal and calendar for the year ahead.',
        openUrl: 'https://dwcmagazine.com/pages/dwc-2027-calendar', cta: 'Open your journal' }
    ]
  };
  var PASS_DAYS = { month: 30, quarter: 90, year: 365 };

  /* ===== 2. CARD DESIGNS ===== */
  // photo: a bare image URL (Cloudinary or Shopify CDN). Blank shows her initials.
  var WOMEN = {
    'julie-hayes': {
      name: 'Julie Hayes', initials: 'JH', photo: '',
      quote: 'Placeholder quote from Julie Hayes. Replace once she approves the wording.',
      url: 'https://dwcmagazine.com/pages/YOUR-JULIE-HAYES-AUTHOR-PAGE'
    },
    'michelle-wollaston': {
      name: 'Michelle Wollaston', initials: 'MW', photo: '',
      quote: 'Placeholder quote from Michelle Wollaston. Replace once she approves the wording.',
      url: 'https://dwcmagazine.com/pages/YOUR-MICHELLE-WOLLASTON-AUTHOR-PAGE'
    }
  };

  // Order here sets the order of the category buttons. Categories with no cards stay hidden.
  var OCCASIONS = {
    christmas: 'Christmas',
    xmasmum: 'Christmas for Mum',
    xmasdad: 'Christmas for Dad',
    newyear: 'New Year 2027',
    birthday: 'Birthdays',
    birthdayhim: 'Birthdays for him',
    birthdayher: 'Birthdays for her',
    loveyou: 'I love you',
    dating: 'Not quite a couple yet',
    congrats: 'Congratulations',
    thankyou: 'Thank you',
    thinking: 'Thinking of you',
    getwell: 'Get well soon',
    sympathy: 'With sympathy',
    empowerment: 'Empowerment',
    dwcwomen: 'DWC Women',
    smallbiz: 'Small business thoughts'
  };

  // Colour themes. dark: white text on a deep background; otherwise dark text on a light one.
  // a1 deepest, a2 mid, a3 accent, a4 pale tint (used by the art). d: four decor colours.
  // sn and sp: snow and sparkle colours on light themes. bd: border on light themes.
  var THEMES = {
    // DWC plum family
    plum: { dark: true, bg: 'linear-gradient(160deg,#320f2c 0%,#5c2d4e 58%,#6b2760 100%)', fg: '#ffffff',
      a1: '#320f2c', a2: '#5c2d4e', a3: '#c9a3bf', a4: '#f3e6ef', d: ['#ffffff', '#e8d3e2', '#c9a3bf', '#f3e6ef'], ray: 'rgba(255,255,255,0.07)' },
    blush: { bg: '#ffffff', fg: '#320f2c', a1: '#320f2c', a2: '#6b2760', a3: '#c9a3bf', a4: '#eadbe5',
      d: ['#320f2c', '#5c2d4e', '#6b2760', '#c9a3bf'], sn: '#d8bfd0', sp: '#c9a3bf', bd: '#eadbe5', ray: 'rgba(107,39,96,0.09)' },
    mist: { bg: 'linear-gradient(180deg,#f5ecf2 0%,#ffffff 70%)', fg: '#320f2c', a1: '#320f2c', a2: '#6b2760', a3: '#c9a3bf', a4: '#eadbe5',
      d: ['#320f2c', '#5c2d4e', '#6b2760', '#c9a3bf'], sn: '#d8bfd0', sp: '#c9a3bf', bd: '#eadbe5', ray: 'rgba(107,39,96,0.09)' },
    // Colour
    midnight: { dark: true, bg: 'linear-gradient(160deg,#0f1b3d 0%,#1f3466 58%,#2b4a8a 100%)', fg: '#ffffff',
      a1: '#0f1b3d', a2: '#1f3466', a3: '#e3c27a', a4: '#f6ead0', d: ['#ffffff', '#e3c27a', '#c9d6f2', '#f6ead0'], ray: 'rgba(255,255,255,0.07)' },
    forest: { dark: true, bg: 'linear-gradient(160deg,#0f2e22 0%,#1d4a36 58%,#2c6148 100%)', fg: '#ffffff',
      a1: '#0f2e22', a2: '#1d4a36', a3: '#e3c27a', a4: '#f6ead0', d: ['#ffffff', '#e3c27a', '#b9d8c5', '#f6ead0'], ray: 'rgba(255,255,255,0.07)' },
    noir: { dark: true, bg: 'linear-gradient(160deg,#121212 0%,#262626 60%,#3a3226 100%)', fg: '#ffffff',
      a1: '#121212', a2: '#3a3226', a3: '#d4af55', a4: '#f1e4c2', d: ['#ffffff', '#d4af55', '#f1e4c2', '#bfa36a'], ray: 'rgba(212,175,85,0.08)' },
    scarlet: { bg: 'linear-gradient(180deg,#fdeeea 0%,#ffffff 70%)', fg: '#7a1023', a1: '#7a1023', a2: '#b3182f', a3: '#d9a441', a4: '#f6dcd6',
      d: ['#b3182f', '#d9a441', '#7a1023', '#f2b8b0'], sn: '#f2b8b0', sp: '#d9a441', bd: '#f3d6cf', ray: 'rgba(179,24,47,0.08)' },
    frost: { bg: 'linear-gradient(180deg,#e6f0f7 0%,#ffffff 70%)', fg: '#1c3a52', a1: '#1c3a52', a2: '#3f7aa6', a3: '#9cc5e0', a4: '#dcebf5',
      d: ['#3f7aa6', '#9cc5e0', '#1c3a52', '#c8dcea'], sn: '#9cc5e0', sp: '#9cc5e0', bd: '#d5e5f0', ray: 'rgba(63,122,166,0.08)' },
    caramel: { bg: 'linear-gradient(180deg,#f7ece0 0%,#ffffff 70%)', fg: '#4a2c1a', a1: '#4a2c1a', a2: '#8a5a3b', a3: '#d9a45f', a4: '#efdcc6',
      d: ['#8a5a3b', '#d9a45f', '#4a2c1a', '#e8c9a4'], sn: '#e8c9a4', sp: '#d9a45f', bd: '#eddccb', ray: 'rgba(138,90,59,0.08)' },
    champagne: { bg: 'linear-gradient(180deg,#f8f1de 0%,#ffffff 72%)', fg: '#3d2f12', a1: '#3d2f12', a2: '#8c6d2c', a3: '#d4af55', a4: '#f1e4c2',
      d: ['#d4af55', '#8c6d2c', '#3d2f12', '#ead7a4'], sn: '#ead7a4', sp: '#d4af55', bd: '#eee2c2', ray: 'rgba(140,109,44,0.08)' },
    coral: { bg: 'linear-gradient(180deg,#ffece6 0%,#ffffff 70%)', fg: '#5a1f1a', a1: '#5a1f1a', a2: '#e5654e', a3: '#f2a541', a4: '#fbd9cf',
      d: ['#e5654e', '#f2a541', '#3f8f8a', '#f08aa0'], sn: '#f7b6a6', sp: '#f2a541', bd: '#f7d8cf', ray: 'rgba(229,101,78,0.08)' },
    sage: { bg: 'linear-gradient(180deg,#eaf1e8 0%,#ffffff 70%)', fg: '#23402f', a1: '#23402f', a2: '#4f7a5c', a3: '#a9c7a0', a4: '#dde9d9',
      d: ['#4f7a5c', '#a9c7a0', '#23402f', '#cfe0c9'], sn: '#cfe0c9', sp: '#a9c7a0', bd: '#d9e6d5', ray: 'rgba(79,122,92,0.08)' },
    dawn: { bg: 'linear-gradient(180deg,#ffe3d3 0%,#fff3ea 45%,#ffffff 80%)', fg: '#4a2340', a1: '#4a2340', a2: '#e0703f', a3: '#f4b860', a4: '#fde6cf',
      d: ['#e0703f', '#f4b860', '#f08a5d', '#f7c9b0'], sn: '#f7c9b0', sp: '#f4b860', bd: '#f6dccd', ray: 'rgba(224,112,63,0.08)' },
    lilac: { bg: 'linear-gradient(180deg,#efe8fb 0%,#ffffff 70%)', fg: '#3b2a63', a1: '#3b2a63', a2: '#7b62c9', a3: '#f4a7c0', a4: '#e4dcf7',
      d: ['#7b62c9', '#f4a7c0', '#3b2a63', '#c9b8f0'], sn: '#c9b8f0', sp: '#f4a7c0', bd: '#e2d9f5', ray: 'rgba(123,98,201,0.08)' },
    sky: { bg: 'linear-gradient(180deg,#e3f1fb 0%,#ffffff 70%)', fg: '#17405e', a1: '#17405e', a2: '#2f86c4', a3: '#f2b544', a4: '#d4e9f7',
      d: ['#2f86c4', '#f2b544', '#e5654e', '#9fd0ef'], sn: '#9fd0ef', sp: '#f2b544', bd: '#d2e6f3', ray: 'rgba(47,134,196,0.08)' },
    sunshine: { bg: 'linear-gradient(180deg,#fff4cc 0%,#ffffff 70%)', fg: '#5a3d00', a1: '#5a3d00', a2: '#e08a00', a3: '#e5654e', a4: '#ffe9a8',
      d: ['#f2b544', '#e5654e', '#3f8f8a', '#f08aa0'], sn: '#ffe9a8', sp: '#f2b544', bd: '#f6e6b0', ray: 'rgba(224,138,0,0.10)' },
    berry: { dark: true, bg: 'linear-gradient(160deg,#4a0d2e 0%,#7a1650 58%,#a3256b 100%)', fg: '#ffffff',
      a1: '#4a0d2e', a2: '#7a1650', a3: '#ffc861', a4: '#ffe3ef', d: ['#ffffff', '#ffc861', '#ff9ccd', '#8fe0d6'], ray: 'rgba(255,255,255,0.07)' },
    slate: { dark: true, bg: 'linear-gradient(160deg,#1c262e 0%,#2d3e4b 58%,#3e566a 100%)', fg: '#ffffff',
      a1: '#1c262e', a2: '#2d3e4b', a3: '#e8a65d', a4: '#e9eef2', d: ['#ffffff', '#e8a65d', '#a9bccb', '#e9eef2'], ray: 'rgba(255,255,255,0.07)' },
    ocean: { dark: true, bg: 'linear-gradient(160deg,#08303a 0%,#0f4f5c 58%,#16707e 100%)', fg: '#ffffff',
      a1: '#08303a', a2: '#0f4f5c', a3: '#f2c14e', a4: '#d8f1f2', d: ['#ffffff', '#f2c14e', '#8fd6d9', '#d8f1f2'], ray: 'rgba(255,255,255,0.07)' },
    paper: { bg: 'linear-gradient(180deg,#fbf6ee 0%,#fffdf9 70%)', fg: '#3d2b22', a1: '#3d2b22', a2: '#8a5a3b', a3: '#c8102e', a4: '#efe4d3',
      d: ['#c8102e', '#2f7d4f', '#d4af55', '#e8d9c4'], sn: '#d9cdbb', sp: '#d4af55', bd: '#ece2d3', ray: 'rgba(138,90,59,0.08)' },
    snowpaper: { bg: 'linear-gradient(180deg,#eef3f7 0%,#fcfdfe 70%)', fg: '#1f3346', a1: '#1f3346', a2: '#4f7391', a3: '#c8102e', a4: '#dde7ef',
      d: ['#9cb6cc', '#c8102e', '#2f7d4f', '#dde7ef'], sn: '#a9c0d3', sp: '#d4af55', bd: '#dde7ef', ray: 'rgba(79,115,145,0.08)' },
    stone: { bg: 'linear-gradient(180deg,#eeebe6 0%,#ffffff 70%)', fg: '#2f2a24', a1: '#2f2a24', a2: '#6f6556', a3: '#c58b4a', a4: '#e5e0d8',
      d: ['#6f6556', '#c58b4a', '#2f2a24', '#cfc6b8'], sn: '#cfc6b8', sp: '#c58b4a', bd: '#e2ddd5', ray: 'rgba(111,101,86,0.08)' }
  };

  // decor: confetti, petals, bubbles, glow, rays, snow, sparkle, fireworks
  // art:   tree, baubles, wreath, clock, numerals (uses year),
  //        star, gift, candle, globe, snowflake, cocoa,
  //        hourglass, glasses, countdown (uses year), balloons (uses word, else year), sparkler, calendar, sunrise,
  //        cake, cupcake, cat, dog, popper, crown, mugs, vinyl, peaks, trophy,
  //        dachshund, coolcat, spotlight, suit,
  //        bouquet, catbox, poodle, tiara, bottle, teacup, butterflies, hearts, disco,
  //        shopfront, laptopcat, corgi, rocket, chart, plant, bulb, bag,
  //        envelope, curlcat, liedog, umbrella, cloudsun, moon, tulip, paperplane,
  //        medal, siamese, dalmatian, gradcap, ribboncut, bullseye, stars5, bunting,
  //        tuxcat, pug, jar, sunflower, laurel, sickcat, conedog, soup, mendheart, bed,
  //        dove, lily, votive, forgetmenot, heartline, feather, catwindow, pawprints,
  //        catheart, dogrose, roses, lock, lovebirds, constellation, kiss,
  //        blushcat, collie, twocups, phone, daisy, tickets,
  //        megaphone, capecat, podiumdog, shield, lighthouse,
  //        santacat, reindog, stocking (uses word), pudding, gingerbread, poinsettia, heartbauble (uses word), cracker,
  //        lightscat, jumpercat, labgift, turkey, armchair, toolcane, socks,
  //        watercolour: wcrobin, wccar, wcholly, wcforest
  // theme: any key in THEMES       size: 'xl' for a one-word headline
  var DESIGNS = [
    // Christmas
    { id: 'xmas-tree', occasion: 'christmas', art: 'tree', headline: 'Merry Christmas', sub: 'Wishing you peace, warmth and joy.', decor: 'snow', theme: 'plum' },
    { id: 'xmas-baubles', occasion: 'christmas', art: 'baubles', headline: 'Season\'s Greetings', sub: 'With love this Christmas.', decor: 'sparkle', theme: 'blush' },
    { id: 'xmas-wreath', occasion: 'christmas', art: 'wreath', headline: 'Merry & Bright', sub: 'Have a wonderful Christmas.', decor: 'snow', theme: 'mist' },
    { id: 'xmas-joy', occasion: 'christmas', headline: 'Joy', size: 'xl', sub: 'To you and yours this Christmas.', decor: 'snow', theme: 'plum' },
    { id: 'xmas-star', occasion: 'christmas', art: 'star', headline: 'Peace & Joy', sub: 'Wishing you a calm and peaceful Christmas.', decor: 'sparkle', theme: 'midnight' },
    { id: 'xmas-gift', occasion: 'christmas', art: 'gift', headline: 'Unwrap the Joy', sub: 'Wishing you a Christmas full of good things.', decor: 'confetti', theme: 'scarlet' },
    { id: 'xmas-candle', occasion: 'christmas', art: 'candle', headline: 'Light & Love', sub: 'May your Christmas glow with warmth.', decor: 'glow', theme: 'forest' },
    { id: 'xmas-globe', occasion: 'christmas', art: 'globe', headline: 'Warmest Wishes', sub: 'For a cosy Christmas and a happy new year.', decor: 'snow', theme: 'frost' },
    { id: 'xmas-snowflake', occasion: 'christmas', art: 'snowflake', headline: 'Merry Everything', sub: 'However you celebrate, I hope it is wonderful.', decor: 'snow', theme: 'mist' },
    { id: 'xmas-cocoa', occasion: 'christmas', art: 'cocoa', headline: 'Cosy Christmas', sub: 'Warm drinks, warm hearts, warm wishes.', decor: 'sparkle', theme: 'caramel' },
    // Christmas for Mum
    { id: 'xmum-mum', occasion: 'xmasmum', headline: 'Mum', size: 'xl', sub: 'Merry Christmas to the heart of our home.', decor: 'snow', theme: 'scarlet' },
    { id: 'xmum-cat', occasion: 'xmasmum', art: 'lightscat', headline: 'Meowy Christmas, Mum', sub: 'I helped with the lights.', decor: 'snow', theme: 'ocean' },
    { id: 'xmum-dog', occasion: 'xmasmum', art: 'reindog', headline: 'Merry Woofmas, Mum', sub: 'Thanks for all the treats this year.', decor: 'snow', theme: 'forest' },
    { id: 'xmum-stocking', occasion: 'xmasmum', art: 'stocking', word: 'MUM', headline: 'Best Mum in the World', sub: 'It says so on the stocking, so it\'s official.', decor: 'sparkle', theme: 'midnight' },
    { id: 'xmum-pudding', occasion: 'xmasmum', art: 'pudding', headline: 'Made With Love', sub: 'Like everything you do, Mum. Merry Christmas.', decor: 'sparkle', theme: 'caramel' },
    { id: 'xmum-ginger', occasion: 'xmasmum', art: 'gingerbread', headline: 'Sweetest Mum Around', sub: 'Merry Christmas from your biggest fan.', decor: 'snow', theme: 'champagne' },
    { id: 'xmum-poinsettia', occasion: 'xmasmum', art: 'poinsettia', headline: 'For You, Mum', sub: 'With all my love this Christmas.', decor: 'snow', theme: 'mist' },
    { id: 'xmum-bauble', occasion: 'xmasmum', art: 'heartbauble', word: 'MUM', headline: 'Love You, Mum', sub: 'Merry Christmas, and thank you for everything.', decor: 'sparkle', theme: 'plum' },
    { id: 'xmum-cracker', occasion: 'xmasmum', art: 'cracker', headline: 'Mum, You\'re a Cracker', sub: 'Merry Christmas. The paper hat is yours.', decor: 'confetti', theme: 'noir' },
    { id: 'xmum-tea', occasion: 'xmasmum', art: 'teacup', headline: 'Put Your Feet Up, Mum', sub: 'Merry Christmas. The washing up is on me.', decor: 'snow', theme: 'sage' },
    // Christmas for Dad (wc = watercolour)
    { id: 'xdad-robin', occasion: 'xmasdad', art: 'wcrobin', headline: 'Merry Christmas, Dad', sub: 'Wishing you a peaceful one.', decor: 'snow', theme: 'snowpaper' },
    { id: 'xdad-cat', occasion: 'xmasdad', art: 'jumpercat', headline: 'Nice Jumper, Dad', sub: 'We match now. Don\'t make it weird.', decor: 'snow', theme: 'slate' },
    { id: 'xdad-dog', occasion: 'xmasdad', art: 'labgift', headline: 'Fetched You a Present', sub: 'Merry Christmas, Dad. It\'s only slightly soggy.', decor: 'confetti', theme: 'sky' },
    { id: 'xdad-car', occasion: 'xmasdad', art: 'wccar', headline: 'The Tree Is Sorted', sub: 'Merry Christmas, Dad. Thanks for always bringing it home.', decor: 'snow', theme: 'paper' },
    { id: 'xdad-turkey', occasion: 'xmasdad', art: 'turkey', headline: 'Head of Carving', sub: 'Merry Christmas, Dad. Nobody does it like you.', decor: 'sparkle', theme: 'stone' },
    { id: 'xdad-holly', occasion: 'xmasdad', art: 'wcholly', headline: 'Season\'s Greetings, Dad', sub: 'With love and good cheer this Christmas.', decor: 'sparkle', theme: 'paper' },
    { id: 'xdad-chair', occasion: 'xmasdad', art: 'armchair', headline: 'Reserved for Dad', sub: 'Your chair. Your remote. Your Christmas.', decor: 'sparkle', theme: 'forest' },
    { id: 'xdad-forest', occasion: 'xmasdad', art: 'wcforest', headline: 'Christmas at Home', sub: 'Nothing beats it. Merry Christmas, Dad.', decor: 'snow', theme: 'snowpaper' },
    { id: 'xdad-tools', occasion: 'xmasdad', art: 'toolcane', headline: 'Fixer of All Things', sub: 'Merry Christmas to the best dad going.', decor: 'sparkle', theme: 'midnight' },
    { id: 'xdad-socks', occasion: 'xmasdad', art: 'socks', headline: 'Socks Again?', sub: 'Merry Christmas, Dad. You love them really.', decor: 'snow', theme: 'frost' },
    // New Year 2027
    { id: 'ny-fireworks', occasion: 'newyear', art: 'numerals', year: '2027', headline: 'Happy New Year', sub: 'Here is to your best year yet.', decor: 'fireworks', theme: 'plum' },
    { id: 'ny-clock', occasion: 'newyear', art: 'clock', headline: 'Here\'s to 2027', sub: 'May it bring you everything you are working for.', decor: 'sparkle', theme: 'blush' },
    { id: 'ny-chapter', occasion: 'newyear', art: 'numerals', year: '2027', headline: 'New Year, New Chapter', sub: 'Cheers to everything ahead.', decor: 'bubbles', theme: 'mist' },
    { id: 'ny-hourglass', occasion: 'newyear', art: 'hourglass', headline: 'Out With the Old', sub: 'In with the wonderful. Happy New Year.', decor: 'sparkle', theme: 'plum' },
    { id: 'ny-champagne', occasion: 'newyear', art: 'glasses', headline: 'Cheers to 2027', sub: 'To laughter, love and new adventures.', decor: 'bubbles', theme: 'champagne' },
    { id: 'ny-countdown', occasion: 'newyear', art: 'countdown', year: '2027', headline: 'Happy New Year', sub: 'Wishing you a brilliant year ahead.', decor: 'fireworks', theme: 'midnight' },
    { id: 'ny-balloons', occasion: 'newyear', art: 'balloons', year: '2027', headline: 'Hello, 2027', sub: 'Let\'s make it a good one.', decor: 'confetti', theme: 'coral' },
    { id: 'ny-sparkler', occasion: 'newyear', art: 'sparkler', headline: 'Make It Sparkle', sub: 'Wishing you a dazzling year ahead.', decor: 'sparkle', theme: 'noir' },
    { id: 'ny-calendar', occasion: 'newyear', art: 'calendar', headline: 'Fresh Start', sub: 'A whole new year of possibility.', decor: 'petals', theme: 'sage' },
    { id: 'ny-sunrise', occasion: 'newyear', art: 'sunrise', headline: 'Rise & Shine', sub: 'May 2027 bring you brighter days.', decor: 'glow', theme: 'dawn' },
    // Birthdays (g-birthday keeps its id so cards already sent still open)
    { id: 'g-birthday', occasion: 'birthday', art: 'cake', headline: 'Happy Birthday', sub: 'Here is to you, today and every day.', decor: 'confetti', theme: 'plum' },
    { id: 'bd-cupcake', occasion: 'birthday', art: 'cupcake', headline: 'Make a Wish', sub: 'May every one of them come true.', decor: 'sparkle', theme: 'blush' },
    { id: 'bd-yay', occasion: 'birthday', headline: 'Yay!', size: 'xl', sub: 'It\'s your birthday. Celebrate big.', decor: 'confetti', theme: 'mist' },
    { id: 'bd-balloons', occasion: 'birthday', art: 'balloons', word: '', headline: 'Here\'s to You', sub: 'Another year of being brilliant.', decor: 'sparkle', theme: 'plum' },
    { id: 'bd-cat', occasion: 'birthday', art: 'cat', headline: 'Have a Purr-fect Birthday', sub: 'Curl up, treat yourself and ignore everyone.', decor: 'confetti', theme: 'lilac' },
    { id: 'bd-dog', occasion: 'birthday', art: 'dog', headline: 'Have a Pawsome Birthday', sub: 'Wishing you belly rubs, treats and zero baths.', decor: 'bubbles', theme: 'sky' },
    { id: 'bd-gift', occasion: 'birthday', art: 'gift', headline: 'It\'s Your Day', sub: 'Unwrap something wonderful this year.', decor: 'confetti', theme: 'sunshine' },
    { id: 'bd-popper', occasion: 'birthday', art: 'popper', headline: 'Let\'s Celebrate', sub: 'Pop the corks. It\'s your birthday.', decor: 'sparkle', theme: 'berry' },
    { id: 'bd-crown', occasion: 'birthday', art: 'crown', headline: 'Birthday Royalty', sub: 'Today, the crown is yours.', decor: 'sparkle', theme: 'noir' },
    { id: 'bd-cheers', occasion: 'birthday', art: 'glasses', headline: 'Cheers to You', sub: 'Here\'s to another fabulous year.', decor: 'bubbles', theme: 'champagne' },
    // Birthdays for him
    { id: 'him-cake', occasion: 'birthdayhim', art: 'cake', headline: 'Happy Birthday', sub: 'Wishing you a brilliant year ahead.', decor: 'confetti', theme: 'noir' },
    { id: 'him-dog', occasion: 'birthdayhim', art: 'dachshund', headline: 'Long Live the Birthday Boy', sub: 'Here\'s to another year of being a very good boy.', decor: 'bubbles', theme: 'sky' },
    { id: 'him-cat', occasion: 'birthdayhim', art: 'coolcat', headline: 'Happy Birthday, Cool Cat', sub: 'Stay laid-back. Nap often. Eat the cake.', decor: 'confetti', theme: 'stone' },
    { id: 'him-mugs', occasion: 'birthdayhim', art: 'mugs', headline: 'Raise a Glass', sub: 'Happy birthday. Here\'s to you.', decor: 'bubbles', theme: 'caramel' },
    { id: 'him-bowtie', occasion: 'birthdayhim', art: 'suit', headline: 'Looking Sharp', sub: 'Another year older and still the best dressed in the room.', decor: 'sparkle', theme: 'midnight' },
    { id: 'him-vinyl', occasion: 'birthdayhim', art: 'vinyl', headline: 'Turn It Up', sub: 'Happy birthday. Play it loud.', decor: 'rays', theme: 'slate' },
    { id: 'him-peaks', occasion: 'birthdayhim', art: 'peaks', headline: 'Another Peak Reached', sub: 'Here\'s to the next adventure.', decor: 'sparkle', theme: 'ocean' },
    { id: 'him-trophy', occasion: 'birthdayhim', art: 'trophy', headline: 'Birthday Champion', sub: 'Officially brilliant for another year.', decor: 'confetti', theme: 'forest' },
    { id: 'him-legend', occasion: 'birthdayhim', headline: 'Legend', size: 'xl', sub: 'Happy birthday to a true one.', decor: 'rays', theme: 'plum' },
    { id: 'him-star', occasion: 'birthdayhim', art: 'spotlight', headline: 'Star of the Show', sub: 'Happy birthday. Take a bow.', decor: 'sparkle', theme: 'plum' },
    // Birthdays for her
    { id: 'her-bouquet', occasion: 'birthdayher', art: 'bouquet', headline: 'Blooming Lovely', sub: 'Happy birthday. Here\'s to you.', decor: 'petals', theme: 'plum' },
    { id: 'her-cat', occasion: 'birthdayher', art: 'catbox', headline: 'You\'re Purr-fect', sub: 'Happy birthday. Never change.', decor: 'confetti', theme: 'blush' },
    { id: 'her-dog', occasion: 'birthdayher', art: 'poodle', headline: 'Happy Birthday, Bestie', sub: 'Sending puppy kisses and plenty of cake.', decor: 'confetti', theme: 'coral' },
    { id: 'her-tiara', occasion: 'birthdayher', art: 'tiara', headline: 'Birthday Queen', sub: 'Wear the crown. You\'ve earned it.', decor: 'sparkle', theme: 'lilac' },
    { id: 'her-bubbly', occasion: 'birthdayher', art: 'bottle', headline: 'Pop the Bubbly', sub: 'It\'s your birthday. Let\'s celebrate properly.', decor: 'bubbles', theme: 'mist' },
    { id: 'her-tea', occasion: 'birthdayher', art: 'teacup', headline: 'Tea, Cake and You', sub: 'The perfect birthday trio.', decor: 'petals', theme: 'lilac' },
    { id: 'her-wings', occasion: 'birthdayher', art: 'butterflies', headline: 'Spread Your Wings', sub: 'Happy birthday. This is your year.', decor: 'sparkle', theme: 'mist' },
    { id: 'her-hearts', occasion: 'birthdayher', art: 'hearts', headline: 'Sending Birthday Love', sub: 'Wishing you a day full of everything you love.', decor: 'confetti', theme: 'coral' },
    { id: 'her-disco', occasion: 'birthdayher', art: 'disco', headline: 'Dance Like It\'s Your Birthday', sub: 'Because it is. Have the best night.', decor: 'sparkle', theme: 'plum' },
    { id: 'her-icon', occasion: 'birthdayher', headline: 'Icon', size: 'xl', sub: 'Happy birthday to a true original.', decor: 'confetti', theme: 'blush' },
    // Small business thoughts
    { id: 'sb-shop', occasion: 'smallbiz', art: 'shopfront', headline: 'Look What You Built', sub: 'Every small business started with one brave yes.', decor: 'sparkle', theme: 'blush' },
    { id: 'sb-cat', occasion: 'smallbiz', art: 'laptopcat', headline: 'Your New Assistant', sub: 'Hard at work. Mostly napping.', decor: 'petals', theme: 'sage' },
    { id: 'sb-dog', occasion: 'smallbiz', art: 'corgi', headline: 'Special Delivery', sub: 'Every order is a little celebration.', decor: 'confetti', theme: 'coral' },
    { id: 'sb-rocket', occasion: 'smallbiz', art: 'rocket', headline: 'Ready for Lift-off', sub: 'Here\'s to big things ahead.', decor: 'sparkle', theme: 'midnight' },
    { id: 'sb-chart', occasion: 'smallbiz', art: 'chart', headline: 'Onwards and Upwards', sub: 'Every sale counts. Keep going.', decor: 'glow', theme: 'plum' },
    { id: 'sb-plant', occasion: 'smallbiz', art: 'plant', headline: 'Growing Something Good', sub: 'Small steps. Deep roots.', decor: 'petals', theme: 'mist' },
    { id: 'sb-bulb', occasion: 'smallbiz', art: 'bulb', headline: 'Big Ideas Live Here', sub: 'Keep dreaming out loud.', decor: 'sparkle', theme: 'ocean' },
    { id: 'sb-bag', occasion: 'smallbiz', art: 'bag', headline: 'Thank You for Shopping Small', sub: 'You made a small business very happy.', decor: 'confetti', theme: 'plum' },
    { id: 'sb-sold', occasion: 'smallbiz', headline: 'Sold!', size: 'xl', sub: 'Here\'s to many more of those.', decor: 'confetti', theme: 'champagne' },
    { id: 'sb-coffee', occasion: 'smallbiz', art: 'cocoa', headline: 'Powered by Coffee', sub: 'And a whole lot of determination.', decor: 'sparkle', theme: 'caramel' },
    // Thinking of you (g-thinking keeps its id so cards already sent still open)
    { id: 'g-thinking', occasion: 'thinking', art: 'envelope', headline: 'Thinking of You', sub: 'Sending you warmth today.', decor: 'petals', theme: 'mist' },
    { id: 'ty-cat', occasion: 'thinking', art: 'curlcat', headline: 'Curl Up and Rest', sub: 'Thinking of you and sending calm.', decor: 'sparkle', theme: 'lilac' },
    { id: 'ty-dog', occasion: 'thinking', art: 'liedog', headline: 'Here If You Need Me', sub: 'Always just a message away.', decor: 'glow', theme: 'dawn' },
    { id: 'ty-umbrella', occasion: 'thinking', art: 'umbrella', headline: 'Here Through Every Storm', sub: 'You are not alone.', decor: 'glow', theme: 'frost' },
    { id: 'ty-sun', occasion: 'thinking', art: 'cloudsun', headline: 'Brighter Days Ahead', sub: 'Thinking of you today.', decor: 'glow', theme: 'sunshine' },
    { id: 'ty-moon', occasion: 'thinking', art: 'moon', headline: 'Rest Easy Tonight', sub: 'Sending you peaceful thoughts.', decor: 'sparkle', theme: 'plum' },
    { id: 'ty-tulip', occasion: 'thinking', art: 'tulip', headline: 'Just Because', sub: 'You have been on my mind.', decor: 'petals', theme: 'blush' },
    { id: 'ty-plane', occasion: 'thinking', art: 'paperplane', headline: 'Sending Love Your Way', sub: 'Wherever you are today.', decor: 'sparkle', theme: 'sage' },
    { id: 'ty-tea', occasion: 'thinking', art: 'teacup', headline: 'Let\'s Catch Up Soon', sub: 'The kettle is on whenever you need it.', decor: 'petals', theme: 'caramel' },
    { id: 'ty-hugs', occasion: 'thinking', headline: 'Hugs', size: 'xl', sub: 'Sending you a big one.', decor: 'petals', theme: 'plum' },
    // Congratulations (g-congrats keeps its id so cards already sent still open)
    { id: 'g-congrats', occasion: 'congrats', art: 'medal', headline: 'Congratulations', sub: 'You did it.', decor: 'rays', theme: 'blush' },
    { id: 'cg-cat', occasion: 'congrats', art: 'siamese', headline: 'Paw-sitively Brilliant', sub: 'Congratulations. You nailed it.', decor: 'sparkle', theme: 'ocean' },
    { id: 'cg-dog', occasion: 'congrats', art: 'dalmatian', headline: 'Best in Show', sub: 'Congratulations. You earned this.', decor: 'confetti', theme: 'scarlet' },
    { id: 'cg-grad', occasion: 'congrats', art: 'gradcap', headline: 'Congrats, Graduate', sub: 'The world is ready for you.', decor: 'sparkle', theme: 'midnight' },
    { id: 'cg-ribbon', occasion: 'congrats', art: 'ribboncut', headline: 'What a Milestone', sub: 'Congratulations on everything you have achieved.', decor: 'confetti', theme: 'coral' },
    { id: 'cg-target', occasion: 'congrats', art: 'bullseye', headline: 'Nailed It', sub: 'Congratulations. Bang on target.', decor: 'glow', theme: 'plum' },
    { id: 'cg-stars', occasion: 'congrats', art: 'stars5', headline: 'Gold Star', sub: 'For being absolutely brilliant.', decor: 'sparkle', theme: 'champagne' },
    { id: 'cg-bunting', occasion: 'congrats', art: 'bunting', headline: 'So Proud of You', sub: 'You worked so hard for this.', decor: 'confetti', theme: 'mist' },
    { id: 'cg-yay', occasion: 'congrats', art: 'balloons', word: 'YAY!', headline: 'You Did It!', sub: 'Time to celebrate.', decor: 'confetti', theme: 'sky' },
    { id: 'cg-bravo', occasion: 'congrats', headline: 'Bravo', size: 'xl', sub: 'Congratulations. Take a bow.', decor: 'fireworks', theme: 'plum' },
    // Thank you
    { id: 'tk-thanks', occasion: 'thankyou', headline: 'Thanks', size: 'xl', sub: 'For everything. Truly.', decor: 'confetti', theme: 'plum' },
    { id: 'tk-cat', occasion: 'thankyou', art: 'tuxcat', headline: 'You\'re the Cat\'s Whiskers', sub: 'Thank you so much.', decor: 'confetti', theme: 'sky' },
    { id: 'tk-dog', occasion: 'thankyou', art: 'pug', headline: 'Much Appreciated', sub: 'Sending a big wag of thanks.', decor: 'confetti', theme: 'sunshine' },
    { id: 'tk-jar', occasion: 'thankyou', art: 'jar', headline: 'My Heart Is Full', sub: 'Thank you for your kindness.', decor: 'sparkle', theme: 'blush' },
    { id: 'tk-laurel', occasion: 'thankyou', art: 'laurel', headline: 'With Gratitude', sub: 'You made such a difference.', decor: 'sparkle', theme: 'plum' },
    { id: 'tk-note', occasion: 'thankyou', art: 'envelope', headline: 'A Note of Thanks', sub: 'For being there when it mattered.', decor: 'petals', theme: 'mist' },
    { id: 'tk-flowers', occasion: 'thankyou', art: 'bouquet', headline: 'Thank You', sub: 'For everything you do.', decor: 'petals', theme: 'coral' },
    { id: 'tk-sunflower', occasion: 'thankyou', art: 'sunflower', headline: 'You Brighten My Day', sub: 'Thank you.', decor: 'glow', theme: 'dawn' },
    { id: 'tk-latte', occasion: 'thankyou', art: 'cocoa', headline: 'Thanks a Latte', sub: 'You are the best.', decor: 'sparkle', theme: 'caramel' },
    { id: 'tk-stars', occasion: 'thankyou', art: 'stars5', headline: 'Five Stars for You', sub: 'Thank you for being brilliant.', decor: 'sparkle', theme: 'midnight' },
    // Get well soon
    { id: 'gw-rest', occasion: 'getwell', headline: 'Rest', size: 'xl', sub: 'Get well soon. Doctor\'s orders.', decor: 'petals', theme: 'plum' },
    { id: 'gw-cat', occasion: 'getwell', art: 'sickcat', headline: 'Feel Better Soon', sub: 'Purr-scribed: lots of rest.', decor: 'sparkle', theme: 'frost' },
    { id: 'gw-dog', occasion: 'getwell', art: 'conedog', headline: 'Been There', sub: 'Get well soon. With cone-dolences.', decor: 'bubbles', theme: 'sage' },
    { id: 'gw-soup', occasion: 'getwell', art: 'soup', headline: 'Soup for the Soul', sub: 'Get well soon.', decor: 'sparkle', theme: 'caramel' },
    { id: 'gw-heart', occasion: 'getwell', art: 'mendheart', headline: 'Sending Healing Wishes', sub: 'Take all the time you need.', decor: 'sparkle', theme: 'blush' },
    { id: 'gw-tea', occasion: 'getwell', art: 'teacup', headline: 'Tea and Rest', sub: 'Get well soon.', decor: 'petals', theme: 'lilac' },
    { id: 'gw-sun', occasion: 'getwell', art: 'cloudsun', headline: 'Sunshine Is Coming', sub: 'Feel better soon.', decor: 'glow', theme: 'sunshine' },
    { id: 'gw-tulip', occasion: 'getwell', art: 'tulip', headline: 'Get Well Soon', sub: 'Thinking of you and wishing you well.', decor: 'petals', theme: 'coral' },
    { id: 'gw-bed', occasion: 'getwell', art: 'bed', headline: 'Rest Up', sub: 'Blankets, films and naps. That is an order.', decor: 'sparkle', theme: 'mist' },
    { id: 'gw-plant', occasion: 'getwell', art: 'plant', headline: 'Stronger Every Day', sub: 'Wishing you a speedy recovery.', decor: 'petals', theme: 'plum' },
    // With sympathy (muted colours, no confetti)
    { id: 'sy-dove', occasion: 'sympathy', art: 'dove', headline: 'With Deepest Sympathy', sub: 'Thinking of you at this difficult time.', decor: 'glow', theme: 'frost' },
    { id: 'sy-lily', occasion: 'sympathy', art: 'lily', headline: 'In Loving Memory', sub: 'Holding you close in my thoughts.', decor: 'petals', theme: 'mist' },
    { id: 'sy-votive', occasion: 'sympathy', art: 'votive', headline: 'A Light for You', sub: 'Sending love and strength.', decor: 'glow', theme: 'plum' },
    { id: 'sy-forget', occasion: 'sympathy', art: 'forgetmenot', headline: 'Forever in Our Hearts', sub: 'Thinking of you and your family.', decor: 'petals', theme: 'lilac' },
    { id: 'sy-heart', occasion: 'sympathy', art: 'heartline', headline: 'With Love and Sympathy', sub: 'I am so sorry for your loss.', decor: 'glow', theme: 'blush' },
    { id: 'sy-feather', occasion: 'sympathy', art: 'feather', headline: 'Here for You', sub: 'Whenever you need me.', decor: 'glow', theme: 'stone' },
    { id: 'sy-wings', occasion: 'sympathy', art: 'butterflies', headline: 'Always Remembered', sub: 'Their light lives on.', decor: 'glow', theme: 'sage' },
    { id: 'sy-sunrise', occasion: 'sympathy', art: 'sunrise', headline: 'May Peace Find You', sub: 'Thinking of you in the days ahead.', decor: 'glow', theme: 'mist' },
    { id: 'sy-cat', occasion: 'sympathy', art: 'catwindow', headline: 'Forever by Your Side', sub: 'Thinking of you after the loss of your companion.', decor: 'sparkle', theme: 'midnight' },
    { id: 'sy-dog', occasion: 'sympathy', art: 'pawprints', headline: 'Until We Meet Again', sub: 'So sorry for the loss of your faithful friend.', decor: 'glow', theme: 'dawn' },
    // I love you
    { id: 'ly-love', occasion: 'loveyou', headline: 'Love', size: 'xl', sub: 'Today, tomorrow and every day after.', decor: 'petals', theme: 'plum' },
    { id: 'ly-cat', occasion: 'loveyou', art: 'catheart', headline: 'Love You Fur-ever', sub: 'And then some.', decor: 'petals', theme: 'blush' },
    { id: 'ly-dog', occasion: 'loveyou', art: 'dogrose', headline: 'You\'re My Favourite Human', sub: 'No contest.', decor: 'petals', theme: 'dawn' },
    { id: 'ly-roses', occasion: 'loveyou', art: 'roses', headline: 'Just Because I Love You', sub: 'No occasion needed.', decor: 'petals', theme: 'scarlet' },
    { id: 'ly-lock', occasion: 'loveyou', art: 'lock', headline: 'You Have My Heart', sub: 'And the only key.', decor: 'sparkle', theme: 'mist' },
    { id: 'ly-letter', occasion: 'loveyou', art: 'envelope', headline: 'Sealed With a Kiss', sub: 'Open it whenever you miss me.', decor: 'petals', theme: 'coral' },
    { id: 'ly-birds', occasion: 'loveyou', art: 'lovebirds', headline: 'Two of a Kind', sub: 'Then, now and always.', decor: 'petals', theme: 'lilac' },
    { id: 'ly-stars', occasion: 'loveyou', art: 'constellation', headline: 'Written in the Stars', sub: 'You and me.', decor: 'sparkle', theme: 'midnight' },
    { id: 'ly-cheers', occasion: 'loveyou', art: 'glasses', headline: 'Here\'s to Us', sub: 'My favourite person, my favourite story.', decor: 'bubbles', theme: 'champagne' },
    { id: 'ly-kiss', occasion: 'loveyou', art: 'kiss', headline: 'Kisses for You', sub: 'Lots of them.', decor: 'sparkle', theme: 'berry' },
    // Not quite a couple yet (dating, getting to know each other)
    { id: 'dt-hey', occasion: 'dating', headline: 'Hey', size: 'xl', sub: 'Fancy another date?', decor: 'sparkle', theme: 'plum' },
    { id: 'dt-cat', occasion: 'dating', art: 'blushcat', headline: 'Just Saying Hi', sub: 'No reason. Okay, one reason.', decor: 'petals', theme: 'lilac' },
    { id: 'dt-dog', occasion: 'dating', art: 'collie', headline: 'Thinking About You', sub: 'A totally normal amount.', decor: 'bubbles', theme: 'sky' },
    { id: 'dt-coffee', occasion: 'dating', art: 'twocups', headline: 'Coffee Sometime?', sub: 'My treat this time.', decor: 'sparkle', theme: 'caramel' },
    { id: 'dt-butterflies', occasion: 'dating', art: 'butterflies', headline: 'You Give Me Butterflies', sub: 'Just thought you should know.', decor: 'petals', theme: 'coral' },
    { id: 'dt-phone', occasion: 'dating', art: 'phone', headline: 'Typing, Deleting, Typing', sub: 'Hi.', decor: 'sparkle', theme: 'mist' },
    { id: 'dt-spark', occasion: 'dating', art: 'sparkler', headline: 'There\'s a Spark', sub: 'Want to find out where it goes?', decor: 'sparkle', theme: 'noir' },
    { id: 'dt-daisy', occasion: 'dating', art: 'daisy', headline: 'Loves Me, Loves Me Not', sub: 'Here\'s hoping for the first one.', decor: 'petals', theme: 'sunshine' },
    { id: 'dt-tickets', occasion: 'dating', art: 'tickets', headline: 'Date Night?', sub: 'I\'ll bring the snacks.', decor: 'sparkle', theme: 'midnight' },
    { id: 'dt-heart', occasion: 'dating', art: 'heartline', headline: 'No Pressure, But...', sub: 'I really like you.', decor: 'glow', theme: 'blush' },
    // Empowerment
    { id: 'em-voice', occasion: 'empowerment', art: 'megaphone', headline: 'Use Your Voice', sub: 'Strong women, strong voices.', decor: 'rays', theme: 'plum' },
    { id: 'em-climb', occasion: 'empowerment', art: 'peaks', headline: 'Look How Far You\'ve Come', sub: 'And you are still climbing.', decor: 'sparkle', theme: 'forest' },
    { id: 'em-crown', occasion: 'empowerment', art: 'crown', headline: 'Wear Your Crown', sub: 'You have earned every jewel.', decor: 'sparkle', theme: 'mist' },
    { id: 'em-cat', occasion: 'empowerment', art: 'capecat', headline: 'Fearless', sub: 'Nine lives, and not one wasted on fear.', decor: 'sparkle', theme: 'midnight' },
    { id: 'em-dog', occasion: 'empowerment', art: 'podiumdog', headline: 'Top Dog Energy', sub: 'Walk in like you own the place.', decor: 'confetti', theme: 'sky' },
    { id: 'em-rocket', occasion: 'empowerment', art: 'rocket', headline: 'Unstoppable', sub: 'Nothing is holding you back.', decor: 'sparkle', theme: 'berry' },
    { id: 'em-grow', occasion: 'empowerment', art: 'plant', headline: 'Grow Through It', sub: 'Every season counts.', decor: 'petals', theme: 'sage' },
    { id: 'em-shield', occasion: 'empowerment', art: 'shield', headline: 'You\'ve Got This', sub: 'And I have got you.', decor: 'sparkle', theme: 'slate' },
    { id: 'em-brave', occasion: 'empowerment', headline: 'Brave', size: 'xl', sub: 'Today and every day.', decor: 'sparkle', theme: 'plum' },
    { id: 'em-light', occasion: 'empowerment', art: 'lighthouse', headline: 'Be the Light', sub: 'Others find their way because of you.', decor: 'sparkle', theme: 'ocean' },
    // DWC Women (Julie Hayes, Michelle Wollaston) - placeholder headlines
    { id: 'jh-empower-1', woman: 'julie-hayes', occasion: 'dwcwomen', headline: 'Keep Going', decor: 'glow', theme: 'plum' },
    { id: 'jh-empower-2', woman: 'julie-hayes', occasion: 'dwcwomen', headline: 'Your Voice Matters', decor: 'bubbles', theme: 'plum' },
    { id: 'mw-empower-1', woman: 'michelle-wollaston', occasion: 'dwcwomen', headline: 'Back Yourself', decor: 'petals', theme: 'plum' },
    { id: 'mw-empower-2', woman: 'michelle-wollaston', occasion: 'dwcwomen', headline: 'Rise', decor: 'rays', theme: 'plum' },
    // Everyday (first drafts, to be redesigned)
  ];


  // One-liners senders can choose, per category and tone. Edit freely: each card
  // stores the words, so changing a line here leaves cards already sent unchanged.
  // A category shows only the tones it has lines for, in this order.
  var TONES = { classic: 'Classic', heartfelt: 'Heartfelt', comforting: 'Comforting', remembering: 'Remembering',
    funny: 'Funny', snarky: 'Snarky', inspiring: 'Inspiring' };
  var LINES = {
    christmas: {
      classic: ["Wishing you a peaceful Christmas and a bright new year.", "May your Christmas be calm, cosy and full of love.", "Warm wishes to you and yours this Christmas."],
      funny: ["May your turkey be moist and your relatives be brief.", "This card is calorie-free. Unlike everything else this week.", "Here's to eating your body weight in mince pies and calling it tradition."],
      snarky: ["Merry Christmas. Yes, I left it to the last minute.", "Hope Santa skips the socks this year. You deserve better.", "Christmas: when we pretend the gym was ever the plan."],
      inspiring: ["The best gifts come from the heart. You give them all year.", "May this season remind you how much light you bring.", "Rest, restore and carry this warmth into the year ahead."]
    },
    xmasmum: {
      classic: ["Merry Christmas, Mum. Thank you for making every Christmas feel like home.", "Wishing you a peaceful Christmas, Mum, with all my love.", "Merry Christmas to the best mum there is."],
      funny: ["Merry Christmas, Mum. I promise to help with the washing up. Eventually.", "Thanks for raising me, Mum. Sorry about the teenage years.", "Merry Christmas, Mum. Your favourite child sent this card. You're welcome."],
      snarky: ["Merry Christmas, Mum. Yes, I'm eating properly.", "I'll ring more next year. Probably. Merry Christmas, Mum.", "Merry Christmas, Mum. I've finally admitted you were right. About most things."],
      inspiring: ["Everything good in me started with you, Mum.", "You taught me what love looks like. Merry Christmas, Mum.", "Thank you for every Christmas you made magic, Mum."]
    },
    xmasdad: {
      classic: ["Merry Christmas, Dad. Thank you for everything, this year and always.", "Wishing you a peaceful Christmas, Dad, with all my love.", "Merry Christmas to the best dad there is."],
      funny: ["Merry Christmas, Dad. I got you socks. Again. Act surprised.", "Thanks for all the dad jokes this year. Most of them were terrible.", "Merry Christmas, Dad. The thermostat stays where it is. Promise."],
      snarky: ["Merry Christmas, Dad. Yes, I checked the oil.", "Merry Christmas, Dad. Please don't fall asleep before the pudding.", "Merry Christmas to the man who still can't work the TV remote."],
      inspiring: ["Everything you taught me, I carry with me. Merry Christmas, Dad.", "Thank you for showing me how it's done, Dad.", "You make Christmas feel like home, Dad."]
    },
    newyear: {
      classic: ["Happy New Year. Wishing you health and happiness in 2027.", "Here's to a year full of good things.", "Cheers to new beginnings and old friends."],
      funny: ["New year, same me. But with better snacks.", "My resolution is more patience. Starting whenever I feel like it.", "2027: the year we finally use all those notebooks."],
      snarky: ["Resolution: fewer meetings that could have been emails.", "New year, new boundaries. You'll love them.", "Let's make 2027 the year we reply to the group chat. Or let's be honest."],
      inspiring: ["Your best chapter starts with the next page.", "2027 is a blank page. Write something brave.", "Begin anyway. The year will meet you there."]
    },
    birthday: {
      classic: ["Happy birthday. Wishing you a day as lovely as you are.", "May the year ahead bring you everything you hope for.", "Celebrating you today and every day."],
      funny: ["Another year older, and still no instruction manual.", "Eat the cake. Birthday calories are a myth. Probably.", "Age is just a number. Yours is simply a more impressive one."],
      snarky: ["Happy birthday. I'd sing, but I like you too much.", "Relax, you look a day over fabulous at most.", "Congratulations on surviving another lap of the sun."],
      inspiring: ["Here's to the woman you are becoming.", "Every year you grow braver. This one will be the same.", "May this be the year you remember most."]
    },
    birthdayhim: {
      classic: ["Happy birthday. Wishing you a brilliant year ahead.", "Here's to you and everything this year brings.", "Have a great day. You deserve it."],
      funny: ["Another year older. Still no idea where the remote is.", "You're not getting older, you're becoming a classic.", "Happy birthday. Try not to pull anything blowing out the candles."],
      snarky: ["Happy birthday. Don't worry, the grey suits you.", "At your age, every candle is a fire hazard.", "Happy birthday. I got you nothing, as requested."],
      inspiring: ["Here's to the man you are and the year ahead of you.", "May this year bring every adventure you've been waiting for.", "Keep being the kind of man people are lucky to know."]
    },
    birthdayher: {
      classic: ["Happy birthday. Wishing you a day as lovely as you are.", "Here's to you and the year ahead.", "Celebrating you today and always."],
      funny: ["Happy birthday. Your real age is safe with me. Mostly.", "Calories don't count on your birthday. Science says so. Probably.", "You're not old. You're vintage, and vintage is expensive."],
      snarky: ["Happy birthday. Act your age? Never heard of it.", "Another year fabulous. Some of us are just built that way.", "Happy birthday. I'd lie about your age too."],
      inspiring: ["Here's to the woman you are and everything you're becoming.", "This is your year. Take up space and shine.", "May this year be as bold and brilliant as you."]
    },
    thankyou: {
      classic: ["Thank you so much. It meant the world.", "With heartfelt thanks for everything.", "Thank you for your kindness."],
      funny: ["Thank you. I would send cake, but I ate it.", "You're a legend. I owe you one. Or several.", "Thanks a million. The cheque is in the post. Probably."],
      snarky: ["Thank you. Don't let it go to your head.", "Fine, you were right. Thank you.", "Thanks. I'll pretend I could have done it without you."],
      inspiring: ["Your kindness made a real difference.", "People like you make the world better.", "Thank you for showing up when it mattered."]
    },
    getwell: {
      classic: ["Get well soon. Thinking of you.", "Wishing you a speedy recovery.", "Sending healing thoughts your way."],
      funny: ["Get well soon. It's boring without you.", "Doctor's orders: rest, films and far too many biscuits.", "Being ill is a lot of work. Take the week off."],
      snarky: ["Please get better. I refuse to do this without you.", "Excuses, excuses. Hurry up and recover.", "Get well soon. The sofa can't keep you forever."],
      inspiring: ["One day at a time. You've got this.", "Rest now. Stronger days are coming.", "Healing takes time. Be gentle with yourself."]
    },
    sympathy: {
      heartfelt: ["I'm so sorry for your loss.", "My heart goes out to you and your family.", "Thinking of you with love at this difficult time."],
      comforting: ["You don't have to be strong today. I'm here.", "Whatever you need, whenever you need it, I'm here.", "Sending you gentle hugs and quiet strength."],
      remembering: ["Remembering a life that touched so many.", "Their love will always be part of your story.", "Holding their memory close with you."],
      inspiring: ["Love doesn't end. It lives on in every memory.", "May the memories bring you comfort in time.", "May you find peace in the days ahead."]
    },
    loveyou: {
      classic: ["I love you. Today and every day.", "You are my favourite person.", "Every day with you is a gift."],
      funny: ["I love you more than coffee. Please don't make me prove it.", "You're the only person I'd share my last chip with.", "I love you even when you're hangry."],
      snarky: ["I love you. Even when you load the dishwasher wrong.", "You're stuck with me. Congratulations.", "I love you. Now, about the thermostat."],
      inspiring: ["With you, home is a person.", "You make the ordinary days extraordinary.", "Together is my favourite place to be."]
    },
    dating: {
      classic: ["I really enjoyed our time together.", "Thinking of you. Hope your day is going well.", "Can't wait to see you again."],
      funny: ["I'm not saying I like you. I'm just saying I'd share my chips with you.", "Is it too soon for a card? Asking for me.", "You're cute. That's it. That's the card."],
      snarky: ["No pressure, but you're on my mind. A lot. Annoyingly.", "I don't usually send cards. Don't let it go to your head.", "Play it cool, they said. Anyway, here's a card."],
      inspiring: ["Here's to new beginnings and wherever this goes.", "Something good is starting. I can feel it.", "Let's see where this takes us."]
    },
    empowerment: {
      classic: ["You are stronger than you know.", "Keep going. You are doing better than you think.", "Proud of you, always."],
      funny: ["You're basically a superhero. Minus the cape. Capes are impractical.", "You handled this week like a boss. A slightly tired boss, but a boss.", "Walk into every room like you own the Wi-Fi."],
      snarky: ["They doubted you. Bless them.", "Your critics called. I sent them to voicemail.", "Be the woman they warned everyone about."],
      inspiring: ["Strong women, strong voices. Use yours.", "Take up space. You have earned every inch.", "The world needs what only you can give."]
    },
    smallbiz: {
      classic: ["Wishing your business every success.", "Thank you for supporting small business.", "Every order is a dream coming true. Thank you."],
      funny: ["Small business owner: CEO, accountant, cleaner and IT department. Before breakfast.", "Running a business is easy, said nobody, ever.", "Office hours: whenever the laptop is open. So, always."],
      snarky: ["Yes, I do this full time. And yes, it's a real job.", "Exposure pays nothing. Invoices pay the bills.", "When someone asks for mates' rates, I hear goodbye."],
      inspiring: ["Every big business started as a small one with a big dream.", "Keep showing up. Your people are finding you.", "You built something from nothing. That's extraordinary."]
    },
    thinking: {
      classic: ["Thinking of you and sending love.", "You are in my thoughts today.", "Sending a little warmth your way."],
      funny: ["Thinking of you. Also of cake. But mostly you.", "This card is a hug that fits in your pocket.", "Just checking you're still fabulous. Yes? Good."],
      snarky: ["Thinking of you. Try to keep it from going to your head.", "Flowers wilt. This card lasts forever and needs no watering.", "Permission granted to ignore everyone today. Except me."],
      inspiring: ["Even on the hard days, you are surrounded by love.", "One step at a time is still moving forward.", "You carry more strength than you realise."]
    },
    congrats: {
      classic: ["Congratulations. You truly deserve this.", "Well done. So proud of you.", "Here's to your wonderful achievement."],
      funny: ["I'll be telling everyone I knew you before you were famous.", "You did it. Please slow down, the rest of us are exhausted.", "Achievement unlocked. Celebration snacks required."],
      snarky: ["Look at you, being all successful.", "Told you so. You're welcome.", "Somewhere, a doubter is eating their words. Enjoy."],
      inspiring: ["This is just the beginning.", "Hard work looks good on you.", "Remember this feeling. You earned it."]
    }
  };

  LINES.dwcwomen = LINES.empowerment;

  /* ===== 3. HELPERS ===== */
  var DEMO = CONFIG.firebase.apiKey.indexOf('YOUR_') === 0;

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function getDesign(id) {
    for (var i = 0; i < DESIGNS.length; i++) { if (DESIGNS[i].id === id) return DESIGNS[i]; }
    return null;
  }
  function siteBase() {
    if (CONFIG.siteBase) return CONFIG.siteBase.replace(/\/?$/, '/');
    return w.location.href.split('#')[0].split('?')[0].replace(/[^\/]*$/, '');
  }
  function fmtDate(ms) {
    return new Date(ms).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  }
  function normCode(c) { return String(c || '').toUpperCase().replace(/\s+/g, ''); }
  function randomId(len) {
    var a = 'abcdefghijkmnpqrstuvwxyz23456789', out = '', b = new Uint8Array(len);
    w.crypto.getRandomValues(b);
    for (var i = 0; i < len; i++) out += a[b[i] % a.length];
    return out;
  }
  async function emailKey(email) {
    var clean = String(email || '').trim().toLowerCase();
    if (w.crypto && w.crypto.subtle && w.TextEncoder) {
      var buf = await w.crypto.subtle.digest('SHA-256', new TextEncoder().encode(clean));
      return Array.prototype.map.call(new Uint8Array(buf), function (x) {
        return ('0' + x.toString(16)).slice(-2);
      }).join('').slice(0, 32);
    }
    // Fallback for pages opened straight from a file (demo only)
    var h = '', seed = 2166136261;
    for (var r = 0; r < 4; r++) {
      var x = seed + r;
      for (var i = 0; i < clean.length; i++) { x ^= clean.charCodeAt(i); x = Math.imul(x, 16777619) >>> 0; }
      h += ('00000000' + x.toString(16)).slice(-8);
    }
    return h;
  }
  function codeStatus(c) {
    if (!c) return { ok: false, msg: 'We could find no match for that code. Check it and try again.' };
    if (c.days) {
      var ends = (c.activated || Date.now()) + c.days * 86400000;
      if (c.activated && ends < Date.now()) return { ok: false, msg: 'This pass ended on ' + fmtDate(ends) + '. Choose an option below to carry on sending.' };
      return { ok: true, pass: true, firstUse: !c.activated, expires: ends };
    }
    if (!(c.remaining > 0)) return { ok: false, msg: 'This code has been used. Choose an option below to carry on sending.' };
    return { ok: true, remaining: c.remaining };
  }
  function b64encode(obj) {
    var s = unescape(encodeURIComponent(JSON.stringify(obj)));
    return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  function b64decode(str) {
    var s = str.replace(/-/g, '+').replace(/_/g, '/');
    while (s.length % 4) s += '=';
    return JSON.parse(decodeURIComponent(escape(atob(s))));
  }

  /* ===== 4. CARD DRAWING ===== */
  var DECOR_COUNT = { confetti: 18, petals: 12, bubbles: 10, glow: 9, rays: 8, snow: 28, sparkle: 14 };
  var FALLING = { confetti: 1, petals: 1, bubbles: 1, snow: 1 };

  function fireworksHtml() {
    var spots = [[18, 16, 0], [76, 12, 0.9], [50, 30, 1.7], [84, 44, 2.4], [14, 46, 3.1]];
    var h = '<div class="dwcc-decor dwcc-fireworks" aria-hidden="true">';
    spots.forEach(function (s, k) {
      h += '<div class="dwcc-burst c' + (k % 4) + '" style="left:' + s[0] + '%;top:' + s[1] + '%">';
      for (var i = 0; i < 12; i++) {
        h += '<b style="transform:rotate(' + (i * 30) + 'deg)"><i style="animation-delay:' + s[2] + 's"></i></b>';
      }
      h += '</div>';
    });
    return h + '</div>';
  }

  function decorHtml(type) {
    if (type === 'fireworks') return fireworksHtml();
    var n = DECOR_COUNT[type] || 0;
    var h = '<div class="dwcc-decor dwcc-' + type + '" aria-hidden="true">';
    if (type === 'rays') h += '<i class="dwcc-ray"></i>';
    for (var i = 0; i < n; i++) {
      var left = (i * 37 + 11) % 96;
      var delay = ((i * 7) % 30) / 5;
      var dur = (type === 'bubbles' ? 9 : type === 'snow' ? 8 : 6) + (i % 5);
      var style = 'left:' + left + '%;animation-delay:-' + delay + 's;animation-duration:' + dur + 's';
      if (!FALLING[type]) style += ';top:' + ((i * 53 + 7) % 92) + '%';
      h += '<span class="s' + (i % 3) + ' c' + (i % 4) + '" style="' + style + '"></span>';
    }
    return h + '</div>';
  }

  function artHtml(d) {
    var i, h;
    switch (d.art) {
      case 'tree':
        h = '<svg class="dwcc-art dwcc-tree" viewBox="0 0 120 150" width="112" height="140" aria-hidden="true">' +
          '<polygon class="tier" points="60,14 92,58 28,58"/><polygon class="tier" points="60,40 104,96 16,96"/>' +
          '<polygon class="tier" points="60,72 116,134 4,134"/><rect class="trunk" x="52" y="134" width="16" height="12" rx="2"/>' +
          '<circle class="top" cx="60" cy="10" r="6"/>';
        var lights = [[52, 50], [70, 46], [40, 86], [62, 80], [84, 88], [28, 124], [50, 116], [74, 120], [96, 126]];
        lights.forEach(function (p, k) { h += '<circle class="light" cx="' + p[0] + '" cy="' + p[1] + '" r="3" style="animation-delay:' + (k * 0.35) + 's"/>'; });
        return h + '</svg>';
      case 'baubles':
        var b = [[30, 34, 13], [70, 58, 17], [120, 40, 15], [170, 62, 18], [210, 30, 12]];
        h = '<svg class="dwcc-art dwcc-baubles" viewBox="0 0 240 90" width="240" height="90" aria-hidden="true">';
        b.forEach(function (p, k) {
          h += '<g class="swing c' + (k % 4) + '" style="transform-origin:' + p[0] + 'px 0px;animation-delay:-' + (k * 0.6) + 's">' +
            '<line x1="' + p[0] + '" y1="0" x2="' + p[0] + '" y2="' + (p[1] - p[2]) + '"/>' +
            '<rect x="' + (p[0] - 4) + '" y="' + (p[1] - p[2] - 4) + '" width="8" height="6" rx="1"/>' +
            '<circle class="ball" cx="' + p[0] + '" cy="' + p[1] + '" r="' + p[2] + '"/>' +
            '<circle class="shine" cx="' + (p[0] - p[2] / 3) + '" cy="' + (p[1] - p[2] / 3) + '" r="' + (p[2] / 4) + '"/></g>';
        });
        return h + '</svg>';
      case 'wreath':
        h = '<svg class="dwcc-art dwcc-wreath" viewBox="0 0 140 140" width="130" height="130" aria-hidden="true"><g class="ring">';
        for (i = 0; i < 26; i++) {
          var a = i * (360 / 26);
          h += '<ellipse class="leaf c' + (i % 3) + '" cx="70" cy="22" rx="7" ry="13" transform="rotate(' + a.toFixed(1) + ' 70 70) rotate(' + (i % 2 ? 28 : -28) + ' 70 22)"/>';
        }
        h += '</g>';
        var berries = [[34, 42], [106, 46], [28, 92], [110, 96], [70, 118], [70, 22]];
        berries.forEach(function (p, k) { h += '<circle class="berry" cx="' + p[0] + '" cy="' + p[1] + '" r="4" style="animation-delay:' + (k * 0.4) + 's"/>'; });
        h += '<path class="bow" d="M70 118 L52 106 L52 130 Z M70 118 L88 106 L88 130 Z"/><circle class="bow" cx="70" cy="118" r="5"/>';
        return h + '</svg>';
      case 'clock':
        h = '<svg class="dwcc-art dwcc-clock" viewBox="0 0 120 120" width="118" height="118" aria-hidden="true">' +
          '<circle class="face" cx="60" cy="60" r="54"/>';
        for (i = 0; i < 12; i++) {
          h += '<line class="tick" x1="60" y1="' + (i % 3 ? 12 : 10) + '" x2="60" y2="' + (i % 3 ? 18 : 22) + '" transform="rotate(' + (i * 30) + ' 60 60)"/>';
        }
        h += '<line class="hand hour" x1="60" y1="60" x2="60" y2="32"/>' +
          '<line class="hand minute" x1="60" y1="60" x2="60" y2="18"/><circle class="pin" cx="60" cy="60" r="4"/>' +
          '<circle class="chime" cx="60" cy="60" r="54"/></svg>';
        return h;
      case 'numerals':
        return '<p class="dwcc-numerals">' + esc(d.year || '2027') + '</p>';
      case 'star':
        h = '<svg class="dwcc-art dwcc-star" viewBox="0 0 120 120" width="118" height="118" aria-hidden="true">' +
          '<circle class="halo" cx="60" cy="60" r="30"/>' +
          '<g class="back"><polygon points="' + starPts(60, 60, 36, 9, 4, 45) + '"/></g>' +
          '<polygon class="main" points="' + starPts(60, 60, 56, 11, 4, 0) + '"/>';
        [[16, 22, 0], [104, 30, 0.8], [98, 100, 1.6], [20, 94, 2.2]].forEach(function (p) {
          h += '<polygon class="tiny" points="' + starPts(p[0], p[1], 6, 1.6, 4, 0) + '" style="animation-delay:' + p[2] + 's"/>';
        });
        return h + '</svg>';
      case 'gift':
        h = '<svg class="dwcc-art dwcc-gift-art" viewBox="0 0 120 120" width="112" height="112" aria-hidden="true">';
        [[44, 1], [60, 0], [76, 1]].forEach(function (p, k) {
          h += '<circle class="pop c' + p[1] + '" cx="' + p[0] + '" cy="30" r="3" style="animation-delay:' + (k * 0.12) + 's"/>';
        });
        h += '<rect class="body" x="20" y="54" width="80" height="58" rx="2"/><rect class="ribbon" x="54" y="54" width="12" height="58"/>' +
          '<g class="lid"><rect class="lidbox" x="14" y="38" width="92" height="16" rx="2"/><rect class="ribbon" x="54" y="38" width="12" height="16"/>' +
          '<ellipse class="bow" cx="48" cy="31" rx="12" ry="6.5" transform="rotate(-24 48 31)"/>' +
          '<ellipse class="bow" cx="72" cy="31" rx="12" ry="6.5" transform="rotate(24 72 31)"/>' +
          '<circle class="knot" cx="60" cy="35" r="4.5"/></g>';
        return h + '</svg>';
      case 'candle':
        return '<svg class="dwcc-art dwcc-candle" viewBox="0 0 120 124" width="112" height="116" aria-hidden="true">' +
          '<circle class="halo" cx="60" cy="34" r="30"/>' +
          '<ellipse class="plate" cx="60" cy="116" rx="38" ry="5"/>' +
          '<ellipse class="leaf" cx="36" cy="112" rx="13" ry="5.5" transform="rotate(-18 36 112)"/>' +
          '<ellipse class="leaf" cx="84" cy="112" rx="13" ry="5.5" transform="rotate(18 84 112)"/>' +
          '<circle class="berry" cx="44" cy="114" r="3"/><circle class="berry" cx="76" cy="114" r="3"/>' +
          '<rect class="wax" x="46" y="52" width="28" height="62" rx="3"/>' +
          '<path class="drip" d="M46 55 H58 V64 A3 3 0 0 1 52 64 V60 A3 3 0 0 0 46 60 Z"/>' +
          '<line class="wick" x1="60" y1="52" x2="60" y2="45"/>' +
          '<g class="flame"><path class="outer" d="M60 16 C69 29 71 38 60 47 C49 38 51 29 60 16 Z"/>' +
          '<path class="inner" d="M60 28 C64 35 64 41 60 45 C56 41 56 35 60 28 Z"/></g></svg>';
      case 'globe':
        h = '<svg class="dwcc-art dwcc-globe" viewBox="0 0 120 120" width="116" height="116" aria-hidden="true">' +
          '<circle class="glass" cx="60" cy="54" r="44"/>' +
          '<path class="hill" d="M23 78 Q60 64 97 78 A44 44 0 0 1 23 78 Z"/>' +
          '<polygon class="pine" points="50,42 61,70 39,70"/><polygon class="pine" points="73,52 81,72 65,72"/>';
        for (i = 0; i < 10; i++) {
          h += '<circle class="flake" cx="' + (38 + (i * 23) % 46) + '" cy="20" r="1.7" style="animation-delay:-' + ((i * 0.53) % 5).toFixed(2) + 's"/>';
        }
        h += '<path class="shine" d="M30 38 A34 34 0 0 1 48 20"/>' +
          '<path class="base" d="M30 92 H90 L98 110 H22 Z"/><rect class="band" x="22" y="110" width="76" height="6" rx="2"/>';
        return h + '</svg>';
      case 'snowflake':
        h = '<svg class="dwcc-art dwcc-snowflake" viewBox="0 0 120 120" width="116" height="116" aria-hidden="true">' +
          '<circle class="halo" cx="60" cy="60" r="50"/><g class="spin">';
        for (i = 0; i < 6; i++) {
          h += '<g transform="rotate(' + (i * 60) + ' 60 60)"><line class="arm" x1="60" y1="60" x2="60" y2="12"/>' +
            '<polyline class="arm" points="50,20 60,30 70,20"/><polyline class="arm" points="53,36 60,42 67,36"/>' +
            '<circle class="tip" cx="60" cy="10" r="3"/></g>';
        }
        h += '<polygon class="core" points="' + starPts(60, 60, 9, 9, 3, 0) + '"/></g>';
        return h + '</svg>';
      case 'cocoa':
        h = '<svg class="dwcc-art dwcc-cocoa" viewBox="0 0 120 124" width="112" height="116" aria-hidden="true">';
        [46, 60, 74].forEach(function (x, k) {
          h += '<path class="steam" d="M' + x + ' 40 q-6 -7 0 -14 q6 -7 0 -14" style="animation-delay:' + (k * 0.8) + 's"/>';
        });
        h += '<ellipse class="saucer" cx="60" cy="114" rx="42" ry="5"/>' +
          '<path class="handle" d="M88 62 C106 62 106 94 86 94"/>' +
          '<path class="mug" d="M30 50 H90 L86 106 Q85 112 79 112 H41 Q35 112 34 106 Z"/>' +
          '<ellipse class="rim" cx="60" cy="50" rx="30" ry="5"/><ellipse class="drink" cx="60" cy="50" rx="26" ry="3.4"/>' +
          '<rect class="mallow" x="48" y="45" width="8" height="6" rx="1.5" transform="rotate(-12 52 48)"/>' +
          '<rect class="mallow" x="62" y="46" width="8" height="6" rx="1.5" transform="rotate(10 66 49)"/>' +
          '<path class="heart" d="M60 92 C45 82 49 69 60 76 C71 69 75 82 60 92 Z"/>';
        return h + '</svg>';
      case 'hourglass':
        return '<svg class="dwcc-art dwcc-hourglass" viewBox="0 0 120 124" width="110" height="114" aria-hidden="true"><g class="flip">' +
          '<rect class="bar" x="28" y="14" width="64" height="7" rx="2"/><rect class="bar" x="28" y="103" width="64" height="7" rx="2"/>' +
          '<line class="post" x1="32" y1="21" x2="32" y2="103"/><line class="post" x1="88" y1="21" x2="88" y2="103"/>' +
          '<path class="glass" d="M38 21 H82 C82 44 63 54 61 62 C63 70 82 80 82 103 H38 C38 80 57 70 59 62 C57 54 38 44 38 21 Z"/>' +
          '<polygon class="sand top" points="43,30 77,30 60,56"/><polygon class="sand bottom" points="43,94 77,94 60,68"/>' +
          '<line class="stream" x1="60" y1="56" x2="60" y2="92"/></g></svg>';
      case 'glasses':
        h = '<svg class="dwcc-art dwcc-glasses" viewBox="0 0 120 112" width="120" height="112" aria-hidden="true">' +
          '<polygon class="spark" points="' + starPts(60, 16, 9, 2.5, 4, 0) + '"/>';
        [[44, 'l'], [76, 'r']].forEach(function (g) {
          var x = g[0];
          h += '<g class="flute ' + g[1] + '" style="transform-origin:' + x + 'px 104px">' +
            '<path class="liquid" d="M' + (x - 8.5) + ' 34 H' + (x + 8.5) + ' L' + (x + 7) + ' 62 Q' + x + ' 70 ' + (x - 7) + ' 62 Z"/>';
          for (var k = 0; k < 3; k++) {
            h += '<circle class="fizz" cx="' + (x - 3 + k * 3) + '" cy="60" r="1.3" style="animation-delay:' + (k * 0.5) + 's"/>';
          }
          h += '<path class="bowl" d="M' + (x - 10) + ' 22 H' + (x + 10) + ' L' + (x + 7) + ' 62 Q' + x + ' 70 ' + (x - 7) + ' 62 Z"/>' +
            '<line class="stem" x1="' + x + '" y1="67" x2="' + x + '" y2="102"/>' +
            '<ellipse class="foot" cx="' + x + '" cy="103" rx="12" ry="3"/></g>';
        });
        return h + '</svg>';
      case 'countdown':
        return '<div class="dwcc-art dwcc-countdown" aria-hidden="true"><span class="n n0">3</span><span class="n n1">2</span>' +
          '<span class="n n2">1</span><span class="yr">' + esc(d.year || '2027') + '</span></div>';
      case 'balloons':
        var yr = String(d.word != null ? d.word : (d.year || '2027')).split('');
        var bx = [[30, 36], [64, 28], [98, 38], [132, 30]];
        h = '<svg class="dwcc-art dwcc-balloons" viewBox="0 0 162 132" width="156" height="127" aria-hidden="true">';
        bx.forEach(function (p, k) {
          h += '<g class="bob" style="animation-delay:-' + (k * 0.7) + 's">' +
            '<path class="string" d="M' + p[0] + ' ' + (p[1] + 24) + ' Q' + (p[0] + (k % 2 ? -6 : 6)) + ' ' + (p[1] + 60) + ' 81 126"/>' +
            '<ellipse class="b b' + k + '" cx="' + p[0] + '" cy="' + p[1] + '" rx="16" ry="20"/>' +
            '<polygon class="b b' + k + '" points="' + p[0] + ',' + (p[1] + 18) + ' ' + (p[0] - 4) + ',' + (p[1] + 25) + ' ' + (p[0] + 4) + ',' + (p[1] + 25) + '"/>' +
            '<ellipse class="gleam" cx="' + (p[0] - 6) + '" cy="' + (p[1] - 8) + '" rx="3" ry="5"/>' +
            '<text class="digit" x="' + p[0] + '" y="' + (p[1] + 7) + '">' + esc(yr[k] || '') + '</text></g>';
        });
        return h + '</svg>';
      case 'sparkler':
        h = '<svg class="dwcc-art dwcc-sparkler" viewBox="0 0 120 124" width="112" height="116" aria-hidden="true">' +
          '<circle class="halo" cx="74" cy="40" r="26"/><line class="stick" x1="36" y1="116" x2="72" y2="44"/>';
        for (i = 0; i < 14; i++) {
          var len = 22 + (i * 7) % 18;
          h += '<g transform="rotate(' + (i * (360 / 14)).toFixed(1) + ' 74 40)"><line class="ray" x1="78" y1="40" x2="' + (78 + len) + '" y2="40" style="animation-delay:' + ((i * 0.13) % 0.9).toFixed(2) + 's"/></g>';
        }
        h += '<circle class="core" cx="74" cy="40" r="4"/>';
        return h + '</svg>';
      case 'calendar':
        var y2 = parseInt(d.year || '2027', 10);
        return '<svg class="dwcc-art dwcc-calendar" viewBox="0 0 120 120" width="112" height="112" aria-hidden="true">' +
          '<g class="page"><rect class="sheet" x="22" y="22" width="76" height="88" rx="6"/><path class="head" d="M22 42 V28 A6 6 0 0 1 28 22 H92 A6 6 0 0 1 98 28 V42 Z"/>' +
          '<text class="mon" x="60" y="36">JAN ' + y2 + '</text><text class="day" x="60" y="92">1</text></g>' +
          '<g class="page old"><rect class="sheet" x="22" y="22" width="76" height="88" rx="6"/><path class="head" d="M22 42 V28 A6 6 0 0 1 28 22 H92 A6 6 0 0 1 98 28 V42 Z"/>' +
          '<text class="mon" x="60" y="36">DEC ' + (y2 - 1) + '</text><text class="day" x="60" y="92">31</text></g>' +
          '<circle class="ring" cx="42" cy="22" r="4"/><circle class="ring" cx="78" cy="22" r="4"/></svg>';
      case 'sunrise':
        h = '<svg class="dwcc-art dwcc-sunrise" viewBox="0 0 120 108" width="124" height="112" aria-hidden="true"><g class="rise"><g class="rays">';
        for (i = 0; i < 12; i++) {
          h += '<line class="ray" x1="60" y1="38" x2="60" y2="28" transform="rotate(' + (i * 30) + ' 60 70)"/>';
        }
        h += '</g><circle class="sun" cx="60" cy="70" r="24"/></g>' +
          '<path class="hill back" d="M0 82 Q30 68 60 78 Q90 88 120 74 V108 H0 Z"/>' +
          '<path class="hill front" d="M0 96 Q40 84 80 94 Q100 99 120 92 V108 H0 Z"/></svg>';
        return h;
      case 'cake':
        h = '<svg class="dwcc-art dwcc-cake" viewBox="0 0 120 120" width="116" height="116" aria-hidden="true">' +
          '<ellipse class="plate" cx="60" cy="110" rx="50" ry="5"/>' +
          '<rect class="t1" x="20" y="76" width="80" height="32" rx="5"/>' +
          '<path class="ice" d="M20 81 Q20 76 25 76 H95 Q100 76 100 81 V86 q-5 6 -10 0 q-5 6 -10 0 q-5 6 -10 0 q-5 6 -10 0 q-5 6 -10 0 q-5 6 -10 0 q-5 6 -10 0 q-5 6 -10 0 Z"/>';
        [[30, 99], [44, 95], [58, 101], [72, 96], [86, 100]].forEach(function (p, k) {
          h += '<circle class="dot c' + (k % 3 + 1) + '" cx="' + p[0] + '" cy="' + p[1] + '" r="2.2"/>';
        });
        h += '<rect class="t2" x="32" y="52" width="56" height="26" rx="5"/>' +
          '<path class="ice" d="M32 57 Q32 52 37 52 H83 Q88 52 88 57 V61 q-7 6 -14 0 q-7 6 -14 0 q-7 6 -14 0 q-7 6 -14 0 Z"/>';
        [44, 57, 70].forEach(function (x, k) {
          h += '<rect class="wax" x="' + x + '" y="32" width="6" height="20" rx="1"/>' + flameSvg(x + 3, 32, k);
        });
        return h + '</svg>';
      case 'cupcake':
        h = '<svg class="dwcc-art dwcc-cupcake" viewBox="0 0 120 124" width="112" height="116" aria-hidden="true">' +
          '<path class="wrap" d="M32 76 H88 L80 116 H40 Z"/>';
        [[42, 46], [54, 56], [66, 64], [78, 74]].forEach(function (p) {
          h += '<line class="pleat" x1="' + p[0] + '" y1="77" x2="' + p[1] + '" y2="115"/>';
        });
        h += '<ellipse class="frost" cx="60" cy="74" rx="32" ry="9"/><ellipse class="frost" cx="60" cy="64" rx="26" ry="9"/>' +
          '<ellipse class="frost" cx="60" cy="54" rx="18" ry="8"/><ellipse class="frost" cx="60" cy="46" rx="9" ry="6"/>';
        [[44, 70, 30], [56, 66, -40], [70, 72, 60], [62, 56, 10], [50, 58, -70], [74, 62, -20], [60, 76, 80]].forEach(function (p, k) {
          h += '<rect class="sprinkle c' + (k % 4) + '" x="' + (p[0] - 1) + '" y="' + (p[1] - 3) + '" width="2.4" height="6" rx="1.2" transform="rotate(' + p[2] + ' ' + p[0] + ' ' + p[1] + ')"/>';
        });
        h += '<rect class="wax" x="57" y="24" width="6" height="18" rx="1"/>' + flameSvg(60, 24, 0);
        return h + '</svg>';
      case 'cat':
        return '<svg class="dwcc-art dwcc-cat" viewBox="0 0 120 128" width="130" height="139" aria-hidden="true">' +
          '<path class="tail" d="M84 108 C106 108 110 82 98 74"/>' +
          '<ellipse class="fur" cx="60" cy="98" rx="26" ry="22"/><ellipse class="cream" cx="60" cy="104" rx="14" ry="14"/>' +
          '<ellipse class="cream" cx="49" cy="118" rx="8" ry="5"/><ellipse class="cream" cx="71" cy="118" rx="8" ry="5"/>' +
          '<polygon class="fur" points="40,52 38,26 57,40"/><polygon class="fur" points="80,52 82,26 63,40"/>' +
          '<polygon class="pink" points="42,45 41,32 52,40"/><polygon class="pink" points="78,45 79,32 68,40"/>' +
          '<circle class="fur" cx="60" cy="58" r="23"/>' +
          '<path class="stripe" d="M54 38 L56 46 M60 36 L60 45 M66 38 L64 46"/>' +
          '<ellipse class="cream" cx="60" cy="67" rx="11" ry="8"/>' +
          '<g class="eye"><ellipse class="iris" cx="51" cy="56" rx="4" ry="5"/><ellipse class="pupil" cx="51" cy="56" rx="1.6" ry="4"/><circle class="glint" cx="52.5" cy="54" r="1"/></g>' +
          '<g class="eye"><ellipse class="iris" cx="69" cy="56" rx="4" ry="5"/><ellipse class="pupil" cx="69" cy="56" rx="1.6" ry="4"/><circle class="glint" cx="70.5" cy="54" r="1"/></g>' +
          '<polygon class="pink" points="57,63 63,63 60,66.5"/>' +
          '<path class="line" d="M60 66.5 Q57 71 54 69 M60 66.5 Q63 71 66 69"/>' +
          '<path class="whisker" d="M47 66 L31 62 M47 69 L31 70 M73 66 L89 62 M73 69 L89 70"/>' +
          partyHat(60, 8, 34) + '</svg>';
      case 'dog':
        return '<svg class="dwcc-art dwcc-dog" viewBox="0 0 120 128" width="130" height="139" aria-hidden="true">' +
          '<path class="tail" d="M82 104 Q100 98 100 80"/>' +
          '<ellipse class="fur" cx="60" cy="100" rx="24" ry="20"/><ellipse class="cream" cx="60" cy="104" rx="12" ry="14"/>' +
          '<ellipse class="cream" cx="50" cy="118" rx="8" ry="5"/><ellipse class="cream" cx="70" cy="118" rx="8" ry="5"/>' +
          '<path class="collar" d="M44 78 Q60 86 76 78"/><circle class="tag" cx="60" cy="84" r="3.5"/>' +
          '<g class="ear l"><ellipse class="brown" cx="39" cy="56" rx="8" ry="16" transform="rotate(18 39 56)"/></g>' +
          '<g class="ear r"><ellipse class="brown" cx="81" cy="56" rx="8" ry="16" transform="rotate(-18 81 56)"/></g>' +
          '<circle class="fur" cx="60" cy="56" r="22"/><circle class="brown" cx="69" cy="51" r="7.5"/>' +
          '<circle class="dark" cx="51" cy="51" r="3"/><circle class="dark" cx="69" cy="51" r="3"/>' +
          '<circle class="glint" cx="52" cy="50" r="1"/><circle class="glint" cx="70" cy="50" r="1"/>' +
          '<ellipse class="cream" cx="60" cy="66" rx="12" ry="9"/>' +
          '<path class="tongue" d="M56.5 69 Q56.5 78 60 78 Q63.5 78 63.5 69 Z"/>' +
          '<ellipse class="dark" cx="60" cy="61" rx="4.5" ry="3.2"/>' +
          '<path class="line" d="M60 64 V68 M60 68 Q56 72 53 69 M60 68 Q64 72 67 69"/>' +
          partyHat(60, 10, 34) + '</svg>';
      case 'popper':
        h = '<svg class="dwcc-art dwcc-popper" viewBox="0 0 120 120" width="116" height="116" aria-hidden="true">' +
          '<path class="streamer c1" d="M56 78 q6 -18 20 -16 q14 2 16 -18"/>' +
          '<path class="streamer c2" d="M58 80 q14 -6 22 4 q8 10 22 2" style="animation-delay:0.15s"/>' +
          '<path class="streamer c3" d="M54 76 q-2 -18 10 -26 q12 -8 8 -22" style="animation-delay:0.3s"/>';
        for (i = 0; i < 12; i++) {
          var ang = (-100 + i * 10) * Math.PI / 180, dist = 40 + (i * 9) % 24;
          h += '<rect class="bit c' + (i % 4) + '" x="53" y="76" width="4" height="7" rx="1" style="--tx:' + (Math.cos(ang) * dist).toFixed(1) +
            'px;--ty:' + (Math.sin(ang) * dist).toFixed(1) + 'px;--r:' + (180 + i * 40) + 'deg;animation-delay:' + ((i % 4) * 0.08).toFixed(2) + 's"/>';
        }
        h += '<polygon class="cone" points="22,112 44,68 66,90"/>' +
          '<line class="band" x1="30.8" y1="94.4" x2="39.6" y2="103.2"/><line class="band" x1="37.4" y1="81.2" x2="52.8" y2="96.6"/>' +
          '<line class="lip" x1="44" y1="68" x2="66" y2="90"/>';
        return h + '</svg>';
      case 'crown':
        h = '<svg class="dwcc-art dwcc-crown" viewBox="0 0 120 108" width="120" height="108" aria-hidden="true"><g class="float">' +
          '<path class="gold" d="M22 86 L18 42 L40 62 L60 30 L80 62 L102 42 L98 86 Z"/>' +
          '<rect class="gold" x="20" y="84" width="80" height="14" rx="3"/><rect class="shade" x="20" y="84" width="80" height="3"/>' +
          '<circle class="tipball" cx="18" cy="42" r="5"/><circle class="tipball" cx="60" cy="30" r="6"/><circle class="tipball" cx="102" cy="42" r="5"/>' +
          '<circle class="gem g0" cx="36" cy="91" r="4"/><circle class="gem g1" cx="60" cy="91" r="5"/><circle class="gem g2" cx="84" cy="91" r="4"/>' +
          '<path class="gem g1" d="M60 52 L66 62 L60 72 L54 62 Z"/></g>';
        [[8, 30, 0], [74, 16, 0.7], [112, 28, 1.4], [30, 24, 2]].forEach(function (p) {
          h += '<polygon class="tw" points="' + starPts(p[0], p[1], 5, 1.4, 4, 0) + '" style="animation-delay:' + p[2] + 's"/>';
        });
        return h + '</svg>';
      case 'mugs':
        h = '<svg class="dwcc-art dwcc-mugs" viewBox="0 0 120 108" width="124" height="112" aria-hidden="true">';
        [[22, 'l', -1], [68, 'r', 1]].forEach(function (m) {
          var x = m[0], hx = m[2] < 0 ? x : x + 30, dir = m[2];
          h += '<g class="tank ' + m[1] + '" style="transform-origin:' + (x + 15) + 'px 98px">' +
            '<path class="handle" d="M' + hx + ' 56 h' + (8 * dir) + ' q' + (4 * dir) + ' 0 ' + (4 * dir) + ' 4 v18 q0 4 ' + (-4 * dir) + ' 4 h' + (-8 * dir) + '"/>' +
            '<rect class="beer" x="' + x + '" y="44" width="30" height="54" rx="4"/>' +
            '<line class="shine" x1="' + (x + 7) + '" y1="54" x2="' + (x + 7) + '" y2="88"/>';
          for (var k = 0; k < 3; k++) {
            h += '<circle class="fizz" cx="' + (x + 12 + k * 5) + '" cy="92" r="1.4" style="animation-delay:' + (k * 0.45) + 's"/>';
          }
          h += '<rect class="foam" x="' + (x - 2) + '" y="40" width="34" height="8" rx="3"/>' +
            '<circle class="foam" cx="' + (x + 5) + '" cy="40" r="6"/><circle class="foam" cx="' + (x + 15) + '" cy="37" r="7"/><circle class="foam" cx="' + (x + 25) + '" cy="40" r="6"/></g>';
        });
        [[56, 34], [62, 30], [66, 36]].forEach(function (p, k) {
          h += '<circle class="splash" cx="' + p[0] + '" cy="' + p[1] + '" r="2.4" style="animation-delay:' + (k * 0.05) + 's"/>';
        });
        return h + '</svg>';
      case 'dachshund':
        return '<svg class="dwcc-art dwcc-dachs" viewBox="0 0 146 112" width="150" height="115" aria-hidden="true"><g class="trot">' +
          '<path class="tail" d="M28 58 Q14 52 12 38"/>' +
          '<rect class="far" x="36" y="70" width="9" height="24" rx="4"/><rect class="far" x="92" y="70" width="9" height="24" rx="4"/>' +
          '<rect class="choc" x="28" y="70" width="9" height="26" rx="4"/><rect class="choc" x="84" y="70" width="9" height="26" rx="4"/>' +
          '<ellipse class="choc" cx="64" cy="64" rx="44" ry="17"/><ellipse class="tan" cx="99" cy="68" rx="8" ry="9"/>' +
          '<polygon class="scarf" points="96,54 114,60 100,72"/>' +
          '<circle class="choc" cx="110" cy="46" r="16"/><ellipse class="choc" cx="126" cy="52" rx="14" ry="8"/>' +
          '<ellipse class="tan" cx="129" cy="56" rx="10" ry="4.5"/><circle class="dark" cx="139" cy="50" r="3.6"/>' +
          '<circle class="dark" cx="117" cy="42" r="2.6"/><circle class="glint" cx="118" cy="41" r="0.9"/><circle class="tan" cx="118" cy="37" r="1.6"/>' +
          '<path class="line" d="M124 58 Q130 61 136 57"/>' +
          '<g class="ear"><ellipse class="far" cx="104" cy="52" rx="7" ry="13" transform="rotate(14 104 52)"/></g>' +
          partyHat(110, 10, 31) + '</g></svg>';
      case 'coolcat':
        return '<svg class="dwcc-art dwcc-coolcat" viewBox="0 0 120 128" width="130" height="139" aria-hidden="true">' +
          '<path class="tail" d="M82 112 Q102 118 98 100 Q94 88 104 82"/>' +
          '<ellipse class="fur" cx="60" cy="96" rx="25" ry="24"/><ellipse class="chest" cx="60" cy="101" rx="11" ry="14"/>' +
          '<ellipse class="paw" cx="50" cy="118" rx="8" ry="5"/><ellipse class="paw" cx="69" cy="118" rx="8" ry="5"/>' +
          '<g class="head"><polygon class="fur" points="38,50 40,26 57,38"/><polygon class="fur" points="82,50 80,26 63,38"/>' +
          '<polygon class="pink" points="41,44 42,31 51,38"/><polygon class="pink" points="79,44 78,31 69,38"/>' +
          '<circle class="fur" cx="60" cy="56" r="23"/>' +
          '<path class="whisker" d="M46 66 L30 63 M46 69 L30 71 M74 66 L90 63 M74 69 L90 71"/>' +
          '<line class="frame" x1="42" y1="53" x2="37" y2="50"/><line class="frame" x1="78" y1="53" x2="83" y2="50"/><line class="frame" x1="58" y1="54" x2="62" y2="54"/>' +
          '<rect class="lens" x="42" y="49" width="16" height="11" rx="4"/><rect class="lens" x="62" y="49" width="16" height="11" rx="4"/>' +
          '<line class="glare" x1="45" y1="57" x2="50" y2="51"/><line class="glare" x1="65" y1="57" x2="70" y2="51"/>' +
          '<polygon class="pink" points="57,64 63,64 60,67"/><path class="smirk" d="M60 67 Q58 71 55 69 M60 67 Q64 70 68 66"/></g></svg>';
      case 'spotlight':
        h = '<svg class="dwcc-art dwcc-spotlight" viewBox="0 0 140 116" width="150" height="124" aria-hidden="true">' +
          '<rect class="stage" x="0" y="100" width="140" height="8"/>' +
          '<g class="beam"><polygon class="cone" points="64,4 76,4 104,102 36,102"/><ellipse class="pool" cx="70" cy="101" rx="34" ry="6"/></g>' +
          '<g class="hero"><polygon class="glow" points="' + starPts(70, 66, 22, 10, 5, 0) + '"/><polygon class="star5" points="' + starPts(70, 66, 16, 7, 5, 0) + '"/></g>' +
          '<path class="curtain" d="M0 0 H36 Q24 46 34 108 H0 Z"/><path class="curtain" d="M140 0 H104 Q116 46 106 108 H140 Z"/>' +
          '<path class="fold" d="M12 6 Q8 56 12 104 M24 6 Q18 56 22 104"/><path class="fold" d="M128 6 Q132 56 128 104 M116 6 Q122 56 118 104"/>' +
          '<path class="valance" d="M0 0 H140 V10';
        for (i = 0; i < 7; i++) h += ' q-10 8 -20 0';
        h += ' Z"/><circle class="lamp" cx="70" cy="4" r="5"/>';
        return h + '</svg>';
      case 'suit':
        return '<svg class="dwcc-art dwcc-suit" viewBox="0 0 120 126" width="114" height="120" aria-hidden="true"><g class="sway">' +
          '<path class="hook" d="M60 24 V14 Q60 6 66 6 Q72 6 72 12"/>' +
          '<path class="jacket" d="M26 40 Q18 44 18 56 L20 120 H100 L102 56 Q102 44 94 40 L74 34 L60 70 L46 34 Z"/>' +
          '<polygon class="shirt" points="46,34 60,70 74,34 60,32"/>' +
          '<polygon class="lapel" points="46,34 60,70 52,76 34,44"/><polygon class="lapel" points="74,34 60,70 68,76 86,44"/>' +
          '<path class="seam" d="M30 62 L32 116 M90 62 L88 116"/>' +
          '<polygon class="tie" points="60,42 50,36 50,48"/><polygon class="tie" points="60,42 70,36 70,48"/><rect class="tie" x="57" y="39" width="6" height="6" rx="1.5"/>' +
          '<line class="pocket" x1="76" y1="72" x2="92" y2="72"/><polygon class="square" points="78,72 81,63 85,67 89,62 91,72"/>' +
          '<circle class="btn" cx="60" cy="88" r="2.6"/><circle class="btn" cx="60" cy="102" r="2.6"/>' +
          '<path class="bar" d="M60 24 L22 42 H98 Z"/></g>' +
          '<polygon class="tw" points="' + starPts(100, 30, 6, 1.6, 4, 0) + '"/><polygon class="tw" points="' + starPts(16, 92, 5, 1.4, 4, 0) + '" style="animation-delay:1.2s"/></svg>';
      case 'bouquet':
        h = '<svg class="dwcc-art dwcc-bouquet" viewBox="24 18 72 104" width="94" height="136" aria-hidden="true"><g class="sway">';
        var fl = [[40, 48], [60, 34], [80, 48], [47, 66], [73, 66]];
        fl.forEach(function (f) { h += '<line class="stem" x1="60" y1="104" x2="' + f[0] + '" y2="' + f[1] + '"/>'; });
        h += '<ellipse class="leaf" cx="38" cy="78" rx="5" ry="11" transform="rotate(-40 38 78)"/><ellipse class="leaf" cx="82" cy="78" rx="5" ry="11" transform="rotate(40 82 78)"/>';
        fl.forEach(function (f, k) {
          h += '<g class="bloom f' + (k % 3) + '" style="animation-delay:' + (k * 0.18).toFixed(2) + 's">';
          for (var q = 0; q < 6; q++) {
            h += '<ellipse class="petal" cx="' + f[0] + '" cy="' + (f[1] - 7) + '" rx="4.6" ry="7" transform="rotate(' + (q * 60) + ' ' + f[0] + ' ' + f[1] + ')"/>';
          }
          h += '<circle class="eye" cx="' + f[0] + '" cy="' + f[1] + '" r="3.6"/></g>';
        });
        h += '<polygon class="wrap" points="38,80 82,80 66,120 54,120"/><polyline class="crease" points="46,82 58,118"/>' +
          '<polygon class="bow" points="60,100 48,94 48,106"/><polygon class="bow" points="60,100 72,94 72,106"/><circle class="bow" cx="60" cy="100" r="3"/></g>';
        return h + '</svg>';
      case 'catbox':
        return '<svg class="dwcc-art dwcc-catbox" viewBox="16 22 88 98" width="124" height="138" aria-hidden="true"><g class="peek">' +
          '<polygon class="grey" points="43,50 42,26 58,40"/><g class="twitch"><polygon class="grey" points="77,50 78,26 62,40"/><polygon class="pink" points="75,44 76,32 67,40"/></g>' +
          '<polygon class="pink" points="45,44 44,32 53,40"/>' +
          '<circle class="grey" cx="60" cy="58" r="21"/>' +
          '<path class="stripe" d="M54 40 L56 47 M60 38 L60 46 M66 40 L64 47 M40 56 L46 57 M80 56 L74 57"/>' +
          '<g class="eye"><circle class="iris" cx="52" cy="57" r="4.8"/><ellipse class="pupil" cx="52" cy="57" rx="1.8" ry="3.6"/><circle class="glint" cx="53.6" cy="55.4" r="1.1"/></g>' +
          '<g class="eye"><circle class="iris" cx="68" cy="57" r="4.8"/><ellipse class="pupil" cx="68" cy="57" rx="1.8" ry="3.6"/><circle class="glint" cx="69.6" cy="55.4" r="1.1"/></g>' +
          '<polygon class="pink" points="57,64 63,64 60,67"/><path class="line" d="M60 67 Q57 71 54 69 M60 67 Q63 71 66 69"/>' +
          '<path class="whisker" d="M47 66 L33 63 M47 69 L33 71 M73 66 L87 63 M73 69 L87 71"/></g>' +
          '<rect class="box" x="24" y="80" width="72" height="38" rx="2"/><rect class="rib" x="55" y="80" width="10" height="38"/><rect class="rib" x="24" y="94" width="72" height="8"/>' +
          '<rect class="rim" x="20" y="76" width="80" height="8" rx="2"/>' +
          '<g class="peek"><ellipse class="grey" cx="47" cy="77" rx="7.5" ry="5"/><ellipse class="grey" cx="73" cy="77" rx="7.5" ry="5"/>' +
          '<path class="line" d="M45 74 V78 M49 74 V78 M71 74 V78 M75 74 V78"/></g></svg>';
      case 'poodle':
        return '<svg class="dwcc-art dwcc-poodle" viewBox="30 12 86 116" width="104" height="140" aria-hidden="true">' +
          '<g class="float"><path class="string" d="M80 96 Q96 70 100 46"/><ellipse class="balloon" cx="100" cy="30" rx="12" ry="15"/>' +
          '<polygon class="balloon" points="100,44 97,49 103,49"/><ellipse class="gleam" cx="95" cy="24" rx="2.5" ry="4.5"/></g>' +
          '<g class="tail"><circle class="fluff" cx="82" cy="104" r="6"/></g>' +
          '<circle class="fluff" cx="60" cy="100" r="18"/><circle class="fluff" cx="48" cy="118" r="7"/><circle class="fluff" cx="72" cy="118" r="7"/>' +
          '<ellipse class="fluff" cx="43" cy="68" rx="8" ry="14"/><ellipse class="fluff" cx="77" cy="68" rx="8" ry="14"/>' +
          '<circle class="fluff" cx="60" cy="60" r="16"/><circle class="fluff" cx="51" cy="44" r="8"/><circle class="fluff" cx="69" cy="44" r="8"/><circle class="fluff" cx="60" cy="40" r="9"/>' +
          '<ellipse class="muzzle" cx="60" cy="68" rx="8" ry="6"/>' +
          '<circle class="dark" cx="54" cy="58" r="2.5"/><circle class="dark" cx="66" cy="58" r="2.5"/><circle class="dark" cx="60" cy="65" r="3"/>' +
          '<path class="tongue" d="M58 70 Q58 75 60 75 Q62 75 62 70 Z"/>' +
          '<g class="bow"><polygon class="ribbon" points="70,38 62,32 62,44"/><polygon class="ribbon" points="70,38 78,32 78,44"/><circle class="ribbon" cx="70" cy="38" r="3"/></g></svg>';
      case 'tiara':
        h = '<svg class="dwcc-art dwcc-tiara" viewBox="12 10 96 84" width="150" height="131" aria-hidden="true"><g class="float">' +
          '<path class="band" d="M18 86 Q60 70 102 86"/>' +
          '<path class="body" d="M20 84 Q60 68 100 84 L94 68 L84 74 L76 54 L67 68 L60 36 L53 68 L44 54 L36 74 L26 68 Z"/>' +
          '<circle class="gem top" cx="60" cy="36" r="6"/><circle class="gem side" cx="44" cy="54" r="4"/><circle class="gem side" cx="76" cy="54" r="4"/>';
        [[30, 79], [45, 75], [60, 73], [75, 75], [90, 79]].forEach(function (p) {
          h += '<circle class="pearl" cx="' + p[0] + '" cy="' + p[1] + '" r="2.2"/>';
        });
        h += '</g>';
        [[60, 18, 0], [24, 50, 0.8], [98, 50, 1.6], [104, 22, 2.2]].forEach(function (p) {
          h += '<polygon class="tw" points="' + starPts(p[0], p[1], 5, 1.4, 4, 0) + '" style="animation-delay:' + p[2] + 's"/>';
        });
        return h + '</svg>';
      case 'bottle':
        h = '<svg class="dwcc-art dwcc-bottle" viewBox="0 0 120 124" width="134" height="138" aria-hidden="true"><g transform="rotate(-24 60 104)">';
        for (i = 0; i < 10; i++) {
          var ba = (-118 + i * 6) * Math.PI / 180, bd = 26 + (i * 7) % 20;
          h += '<circle class="spray c' + (i % 2) + '" cx="60" cy="26" r="' + (1.6 + (i % 3) * 0.6) + '" style="--tx:' + (Math.cos(ba) * bd + 24).toFixed(1) + 'px;--ty:' + (Math.sin(ba) * bd).toFixed(1) + 'px;animation-delay:' + ((i % 5) * 0.06).toFixed(2) + 's"/>';
        }
        h += '<rect class="cork" x="55" y="16" width="10" height="11" rx="2"/>' +
          '<path class="glass" d="M48 62 Q48 54 54 50 V30 H66 V50 Q72 54 72 62 V108 Q72 112 68 112 H52 Q48 112 48 108 Z"/>' +
          '<rect class="foil" x="54" y="28" width="12" height="18" rx="1.5"/><rect class="label" x="51" y="76" width="18" height="20" rx="2"/>' +
          '<line class="mark" x1="55" y1="83" x2="65" y2="83"/><line class="mark" x1="57" y1="88" x2="63" y2="88"/>' +
          '<line class="sheen" x1="52" y1="64" x2="52" y2="104"/></g></svg>';
        return h;
      case 'teacup':
        h = '<svg class="dwcc-art dwcc-teacup" viewBox="24 22 96 88" width="142" height="130" aria-hidden="true">';
        [44, 56, 68].forEach(function (x, k) {
          h += '<path class="steam" d="M' + x + ' 52 q-5 -6 0 -12 q5 -6 0 -12" style="animation-delay:' + (k * 0.8) + 's"/>';
        });
        h += '<ellipse class="saucer" cx="56" cy="100" rx="40" ry="7"/>' +
          '<path class="handle" d="M82 68 Q97 68 95 79 Q93 88 80 87"/>' +
          '<path class="cup" d="M30 62 H82 Q82 93 56 97 Q30 93 30 62 Z"/><ellipse class="tea" cx="56" cy="62" rx="26" ry="5"/>';
        [[40, 74], [56, 80], [72, 74], [48, 86], [64, 86]].forEach(function (p) {
          h += '<circle class="dot" cx="' + p[0] + '" cy="' + p[1] + '" r="2.4"/>';
        });
        h += '<g class="mac"><ellipse class="m1" cx="104" cy="100" rx="11" ry="5"/><rect class="fill" x="93" y="94" width="22" height="3" rx="1.5"/><ellipse class="m1" cx="104" cy="92" rx="11" ry="5"/></g>' +
          '<g class="mac"><ellipse class="m2" cx="104" cy="84" rx="10" ry="4.5"/><rect class="fill" x="94" y="79" width="20" height="3" rx="1.5"/><ellipse class="m2" cx="104" cy="77" rx="10" ry="4.5"/></g>';
        return h + '</svg>';
      case 'butterflies':
        h = '<svg class="dwcc-art dwcc-butterflies" viewBox="2 2 116 112" width="150" height="145" aria-hidden="true">';
        [[58, 60, 1.7, 0], [22, 98, 0.95, 0.6], [98, 26, 1.0, 1.2]].forEach(function (b, k) {
          h += '<g transform="translate(' + b[0] + ' ' + b[1] + ') scale(' + b[2] + ')"><g class="flutter" style="animation-delay:-' + b[3] + 's">' +
            '<g class="wings" style="animation-delay:-' + (k * 0.13).toFixed(2) + 's">' +
            '<ellipse class="up" cx="-11" cy="-7" rx="11" ry="8" transform="rotate(-25 -11 -7)"/><ellipse class="up" cx="11" cy="-7" rx="11" ry="8" transform="rotate(25 11 -7)"/>' +
            '<ellipse class="low" cx="-8" cy="7" rx="7" ry="6" transform="rotate(25 -8 7)"/><ellipse class="low" cx="8" cy="7" rx="7" ry="6" transform="rotate(-25 8 7)"/>' +
            '<circle class="spot" cx="-12" cy="-8" r="2.2"/><circle class="spot" cx="12" cy="-8" r="2.2"/></g>' +
            '<ellipse class="body" cx="0" cy="0" rx="2" ry="11"/><path class="ant" d="M-1 -10 Q-4 -18 -8 -19 M1 -10 Q4 -18 8 -19"/></g></g>';
        });
        return h + '</svg>';
      case 'hearts':
        var hb = [[36, 40, 15, 0], [62, 28, 17, 1], [88, 42, 15, 3]];
        h = '<svg class="dwcc-art dwcc-hearts" viewBox="14 8 96 118" width="112" height="138" aria-hidden="true">';
        hb.forEach(function (b, k) {
          var x = b[0], y = b[1], z = b[2];
          h += '<g class="bob" style="animation-delay:-' + (k * 0.8) + 's">' +
            '<path class="string" d="M' + x + ' ' + (y + z * 0.9) + ' Q' + (x + (k - 1) * -6) + ' ' + (y + 50) + ' 62 124"/>' +
            '<path class="hb b' + b[3] + '" d="M' + x + ' ' + (y + z * 0.9) + ' C' + (x - z * 1.4) + ' ' + (y + z * 0.1) + ' ' + (x - z * 0.9) + ' ' + (y - z * 1.1) + ' ' + x + ' ' + (y - z * 0.4) +
            ' C' + (x + z * 0.9) + ' ' + (y - z * 1.1) + ' ' + (x + z * 1.4) + ' ' + (y + z * 0.1) + ' ' + x + ' ' + (y + z * 0.9) + ' Z"/>' +
            '<ellipse class="gleam" cx="' + (x - z * 0.55) + '" cy="' + (y - z * 0.35) + '" rx="2.4" ry="4" transform="rotate(-30 ' + (x - z * 0.55) + ' ' + (y - z * 0.35) + ')"/></g>';
        });
        return h + '</svg>';
      case 'disco':
        h = '<svg class="dwcc-art dwcc-disco" viewBox="0 0 120 120" width="120" height="120" aria-hidden="true">' +
          '<line class="cord" x1="60" y1="0" x2="60" y2="24"/><g class="flecks">';
        for (i = 0; i < 12; i++) {
          var fa = i * 30 * Math.PI / 180, fd = 44 + (i % 3) * 7;
          h += '<rect class="fleck" x="' + (60 + Math.cos(fa) * fd - 2).toFixed(1) + '" y="' + (58 + Math.sin(fa) * fd - 2).toFixed(1) + '" width="4" height="4" style="animation-delay:' + ((i * 0.23) % 1.6).toFixed(2) + 's"/>';
        }
        h += '</g><circle class="ball" cx="60" cy="58" r="32"/>' +
          '<ellipse class="grid" cx="60" cy="58" rx="32" ry="10"/><ellipse class="grid" cx="60" cy="58" rx="32" ry="22"/><line class="grid" x1="28" y1="58" x2="92" y2="58"/>' +
          '<g class="spin"><ellipse class="grid" cx="60" cy="58" rx="10" ry="32"/><ellipse class="grid" cx="60" cy="58" rx="22" ry="32"/><line class="grid" x1="60" y1="26" x2="60" y2="90"/></g>';
        [[48, 44, 0], [70, 50, 0.6], [56, 70, 1.2], [76, 68, 1.8], [44, 62, 2.4]].forEach(function (p) {
          h += '<rect class="glint" x="' + (p[0] - 3) + '" y="' + (p[1] - 3) + '" width="6" height="6" style="animation-delay:' + p[2] + 's"/>';
        });
        return h + '</svg>';
      case 'shopfront':
        h = '<svg class="dwcc-art dwcc-shop" viewBox="4 4 112 102" width="150" height="137" aria-hidden="true">' +
          '<rect class="wall" x="14" y="36" width="92" height="66"/><rect class="board" x="30" y="8" width="60" height="16" rx="2"/>' +
          '<text class="word" x="60" y="19.5">SHOP</text><line class="post" x1="34" y1="24" x2="34" y2="28"/><line class="post" x1="86" y1="24" x2="86" y2="28"/>';
        for (i = 0; i < 8; i++) {
          var sx = 8 + i * 13, sc = i % 2 ? 'aw1' : 'aw0';
          h += '<rect class="' + sc + '" x="' + sx + '" y="28" width="13" height="12"/><circle class="' + sc + '" cx="' + (sx + 6.5) + '" cy="40" r="6.5"/>';
        }
        h += '<rect class="win" x="22" y="54" width="38" height="30"/><rect class="item a" x="27" y="70" width="8" height="14" rx="1"/>' +
          '<circle class="item b" cx="42" cy="77" r="6"/><rect class="item a" x="50" y="64" width="6" height="20" rx="1"/>' +
          '<rect class="door" x="70" y="54" width="26" height="48"/><rect class="pane" x="74" y="58" width="18" height="12"/><circle class="knob" cx="91" cy="80" r="1.8"/>' +
          '<g class="sign"><line class="cord" x1="79" y1="58" x2="77" y2="64"/><line class="cord" x1="87" y1="58" x2="89" y2="64"/>' +
          '<rect class="tag" x="73" y="64" width="20" height="9" rx="1.5"/><text class="open" x="83" y="70.6">OPEN</text></g>' +
          '<rect class="step" x="10" y="102" width="100" height="4" rx="1"/>' +
          '<polygon class="tw" points="' + starPts(110, 16, 5, 1.4, 4, 0) + '"/><polygon class="tw" points="' + starPts(12, 16, 4, 1.2, 4, 0) + '" style="animation-delay:1.2s"/>';
        return h + '</svg>';
      case 'laptopcat':
        return '<svg class="dwcc-art dwcc-lapcat" viewBox="8 6 122 92" width="160" height="121" aria-hidden="true">' +
          '<rect class="lid" x="30" y="14" width="70" height="48" rx="3"/><rect class="screen" x="34" y="18" width="62" height="40"/>' +
          '<rect class="type" x="39" y="24" width="44" height="3" rx="1.5"/><rect class="type t2" x="39" y="31" width="50" height="3" rx="1.5"/>' +
          '<rect class="type t3" x="39" y="38" width="36" height="3" rx="1.5"/><rect class="type t4" x="39" y="45" width="48" height="3" rx="1.5"/>' +
          '<polygon class="base" points="20,62 110,62 118,72 12,72"/>' +
          '<path class="tail" d="M36 62 Q18 64 18 80 Q18 90 25 92"/>' +
          '<ellipse class="cream" cx="62" cy="58" rx="30" ry="11"/><ellipse class="orange" cx="50" cy="54" rx="11" ry="6"/><ellipse class="black" cx="72" cy="56" rx="8" ry="5"/>' +
          '<ellipse class="cream" cx="86" cy="66" rx="7" ry="3.6"/><ellipse class="cream" cx="78" cy="67" rx="7" ry="3.6"/>' +
          '<polygon class="orange" points="86,46 86,32 96,42"/><polygon class="black" points="104,44 108,31 97,41"/>' +
          '<circle class="cream" cx="96" cy="53" r="13"/><ellipse class="orange" cx="90" cy="47" rx="6" ry="4"/>' +
          '<path class="sleep" d="M88 54 q3 2.4 6 0 M98 54 q3 2.4 6 0"/><polygon class="pink" points="94,58 98,58 96,60.5"/>' +
          '<path class="whisker" d="M88 60 L78 58 M104 60 L114 58"/>' +
          '<text class="zz z1" x="108" y="38">z</text><text class="zz z2" x="114" y="30">z</text><text class="zz z3" x="120" y="22">z</text></svg>';
      case 'corgi':
        return '<svg class="dwcc-art dwcc-corgi" viewBox="16 14 116 84" width="160" height="116" aria-hidden="true"><g class="trot">' +
          '<rect class="far" x="40" y="72" width="8" height="18" rx="4"/><rect class="far" x="80" y="72" width="8" height="18" rx="4"/>' +
          '<rect class="white" x="32" y="72" width="8" height="20" rx="4"/><rect class="white" x="72" y="72" width="8" height="20" rx="4"/>' +
          '<g class="fluff"><circle class="cream" cx="28" cy="64" r="9"/></g>' +
          '<ellipse class="coat" cx="58" cy="64" rx="32" ry="15"/><ellipse class="white" cx="66" cy="72" rx="20" ry="5.5"/>' +
          '<polygon class="coat" points="84,42 82,20 95,36"/><polygon class="coat" points="94,38 99,18 105,38"/>' +
          '<polygon class="pink" points="86,38 85,25 92,35"/><polygon class="pink" points="97,36 100,24 103,36"/>' +
          '<circle class="coat" cx="94" cy="49" r="14"/><ellipse class="white" cx="99" cy="56" rx="8" ry="9"/><ellipse class="white" cx="106" cy="57" rx="9" ry="6"/>' +
          '<circle class="dark" cx="114" cy="55" r="3"/><circle class="dark" cx="98" cy="45" r="2.4"/><circle class="glint" cx="98.8" cy="44.2" r="0.8"/>' +
          '<g class="parcel"><rect class="box" x="104" y="57" width="24" height="17" rx="1.5"/><rect class="strap" x="114" y="57" width="4" height="17"/>' +
          '<rect class="label" x="106" y="66" width="7" height="5" rx="0.8"/></g></g></svg>';
      case 'rocket':
        h = '<svg class="dwcc-art dwcc-rocket" viewBox="10 4 100 120" width="104" height="125" aria-hidden="true">';
        [[26, 0], [94, 0.5], [38, 1.0], [84, 1.5], [60, 0.25]].forEach(function (p) {
          h += '<line class="streak" x1="' + p[0] + '" y1="10" x2="' + p[0] + '" y2="26" style="animation-delay:' + p[1] + 's"/>';
        });
        h += '<g class="fly"><g class="burn"><path class="flame" d="M50 78 Q60 112 70 78 Z"/><path class="core" d="M54 78 Q60 98 66 78 Z"/></g>' +
          '<polygon class="fin" points="44,56 30,82 44,76"/><polygon class="fin" points="76,56 90,82 76,76"/>' +
          '<path class="hull" d="M60 10 Q78 30 76 74 H44 Q42 30 60 10 Z"/><rect class="nozzle" x="49" y="72" width="22" height="7" rx="2"/>' +
          '<circle class="port" cx="60" cy="42" r="8"/><line class="fin" x1="60" y1="56" x2="60" y2="70"/></g>';
        [[48, 112, 0], [64, 116, 0.4], [56, 120, 0.8]].forEach(function (p) {
          h += '<circle class="puff" cx="' + p[0] + '" cy="' + p[1] + '" r="5" style="animation-delay:' + p[2] + 's"/>';
        });
        return h + '</svg>';
      case 'chart':
        h = '<svg class="dwcc-art dwcc-chart" viewBox="8 14 108 92" width="140" height="119" aria-hidden="true">' +
          '<line class="axis" x1="16" y1="98" x2="110" y2="98"/><line class="axis" x1="16" y1="22" x2="16" y2="98"/>';
        [[24, 22], [44, 36], [64, 50], [84, 68]].forEach(function (b, k) {
          h += '<rect class="bar b' + k + '" x="' + b[0] + '" y="' + (98 - b[1]) + '" width="14" height="' + b[1] + '" rx="2" style="animation-delay:' + (k * 0.25) + 's"/>';
        });
        h += '<polyline class="trend" points="22,84 46,66 62,72 100,30"/><polygon class="tip" points="104,24 92,28 100,36"/>';
        return h + '</svg>';
      case 'plant':
        h = '<svg class="dwcc-art dwcc-plant" viewBox="24 16 72 102" width="96" height="136" aria-hidden="true">' +
          '<path class="stem" d="M60 84 Q57 62 60 36"/>';
        [[50, 66, -40, 13, 0.4], [70, 56, 40, 13, 0.7], [52, 46, -36, 10, 1.0], [68, 40, 34, 9, 1.2]].forEach(function (l) {
          h += '<g class="grow" style="animation-delay:' + l[4] + 's"><ellipse class="leaf" cx="' + l[0] + '" cy="' + l[1] + '" rx="5.5" ry="' + l[3] + '" transform="rotate(' + l[2] + ' ' + l[0] + ' ' + l[1] + ')"/></g>';
        });
        h += '<circle class="bud" cx="60" cy="34" r="4.5"/>' +
          '<path class="pot" d="M40 88 H80 L76 116 H44 Z"/><rect class="rim" x="36" y="82" width="48" height="9" rx="2"/>' +
          '<polygon class="tw" points="' + starPts(84, 26, 5, 1.4, 4, 0) + '"/><polygon class="tw" points="' + starPts(34, 34, 4, 1.2, 4, 0) + '" style="animation-delay:1.1s"/>';
        return h + '</svg>';
      case 'bulb':
        h = '<svg class="dwcc-art dwcc-bulb" viewBox="10 4 100 112" width="108" height="121" aria-hidden="true"><circle class="glow" cx="60" cy="46" r="34"/>';
        for (i = 0; i < 7; i++) {
          h += '<line class="ray" x1="60" y1="2" x2="60" y2="10" transform="rotate(' + (-90 + i * 30) + ' 60 46)" style="animation-delay:' + (i * 0.15).toFixed(2) + 's"/>';
        }
        h += '<path class="glass" d="M60 14 C80 14 92 30 90 48 C88 62 76 68 74 82 H46 C44 68 32 62 30 48 C28 30 40 14 60 14 Z"/>' +
          '<path class="wire" d="M52 82 V64 Q56 56 60 64 Q64 56 68 64 V82"/>' +
          '<rect class="cap" x="45" y="82" width="30" height="7" rx="2"/><rect class="cap" x="47" y="90" width="26" height="7" rx="2"/>' +
          '<rect class="cap" x="51" y="98" width="18" height="7" rx="2"/><rect class="cap" x="56" y="106" width="8" height="4" rx="1.5"/>';
        return h + '</svg>';
      case 'bag':
        h = '<svg class="dwcc-art dwcc-bag" viewBox="14 12 92 104" width="112" height="127" aria-hidden="true"><g class="hop">' +
          '<path class="handle" d="M44 46 V34 Q44 20 60 20 Q76 20 76 34 V46"/>' +
          '<path class="body" d="M28 44 H92 L98 112 H22 Z"/><rect class="fold" x="28" y="44" width="64" height="8"/>' +
          '<path class="heart" d="' + heartPath(60, 78, 14) + '"/><text class="word" x="60" y="104">SHOP SMALL</text></g>' +
          '<polygon class="tw" points="' + starPts(100, 28, 5, 1.4, 4, 0) + '"/><polygon class="tw" points="' + starPts(20, 36, 4, 1.2, 4, 0) + '" style="animation-delay:1s"/>';
        return h + '</svg>';
      case 'envelope':
        h = '<svg class="dwcc-art dwcc-env" viewBox="14 10 92 90" width="134" height="131" aria-hidden="true"><g class="float">' +
          '<rect class="back" x="20" y="40" width="80" height="54" rx="3"/>' +
          '<g class="letter"><rect class="paper" x="28" y="24" width="64" height="44" rx="2"/>' +
          '<line class="ln" x1="36" y1="34" x2="76" y2="34"/><line class="ln" x1="36" y1="41" x2="84" y2="41"/><line class="ln" x1="36" y1="48" x2="70" y2="48"/></g>' +
          '<path class="front" d="M20 42 L60 70 L100 42 V92 Q100 94 98 94 H22 Q20 94 20 92 Z"/>' +
          '<path class="fold" d="M22 92 L50 66 M98 92 L70 66"/><path class="seal" d="' + heartPath(60, 70, 7) + '"/></g>';
        [[30, 20, 0], [94, 26, 1.2]].forEach(function (q) {
          h += '<path class="rise" d="' + heartPath(q[0], q[1], 4) + '" style="animation-delay:' + q[2] + 's"/>';
        });
        return h + '</svg>';
      case 'curlcat':
        return '<svg class="dwcc-art dwcc-curlcat" viewBox="22 28 92 70" width="160" height="122" aria-hidden="true">' +
          '<g class="breathe"><ellipse class="fur" cx="60" cy="74" rx="34" ry="21"/>' +
          '<path class="tailline" d="M30 82 Q36 96 62 94 Q82 92 88 84"/><path class="tailfill" d="M30 82 Q36 96 62 94 Q82 92 88 84"/>' +
          '<polygon class="fur" points="74,58 73,44 83,53"/><polygon class="fur" points="91,53 99,43 97,58"/>' +
          '<polygon class="pink" points="76,54 75.5,47 81,52"/><polygon class="pink" points="93,52 97.5,46.5 96,55"/>' +
          '<circle class="fur" cx="86" cy="66" r="15"/>' +
          '<path class="lid" d="M78 66 q3 2.4 6 0 M89 66 q3 2.4 6 0"/><polygon class="pink" points="85,70 89,70 87,72.5"/>' +
          '<path class="lid" d="M87 72.5 Q85 75 83 74 M87 72.5 Q89 75 91 74"/><circle class="blush" cx="80" cy="71" r="2.2"/><circle class="blush" cx="94" cy="71" r="2.2"/></g>' +
          '<path class="rise" d="' + heartPath(104, 44, 4.5) + '"/><path class="rise" d="' + heartPath(110, 34, 3.2) + '" style="animation-delay:1.3s"/></svg>';
      case 'liedog':
        return '<svg class="dwcc-art dwcc-liedog" viewBox="24 32 90 72" width="160" height="128" aria-hidden="true">' +
          '<path class="tail" d="M94 88 Q108 82 110 70"/>' +
          '<ellipse class="gold" cx="60" cy="88" rx="38" ry="13"/>' +
          '<g class="ear l"><ellipse class="deep" cx="41" cy="70" rx="8" ry="15" transform="rotate(16 41 70)"/></g>' +
          '<g class="ear r"><ellipse class="deep" cx="79" cy="70" rx="8" ry="15" transform="rotate(-16 79 70)"/></g>' +
          '<ellipse class="gold" cx="60" cy="70" rx="20" ry="18"/><ellipse class="snout" cx="60" cy="80" rx="10" ry="7"/>' +
          '<ellipse class="dark" cx="60" cy="76" rx="4.5" ry="3"/>' +
          '<circle class="dark" cx="52" cy="65" r="3"/><circle class="dark" cx="68" cy="65" r="3"/><circle class="glint" cx="53" cy="63.8" r="1"/><circle class="glint" cx="69" cy="63.8" r="1"/>' +
          '<g class="brows"><path class="brow" d="M48 59 Q51 57 54 58 M66 58 Q69 57 72 59"/></g>' +
          '<ellipse class="paw" cx="46" cy="96" rx="12" ry="6"/><ellipse class="paw" cx="74" cy="96" rx="12" ry="6"/>' +
          '<path class="rise" d="' + heartPath(90, 40, 5) + '"/></svg>';
      case 'umbrella':
        h = '<svg class="dwcc-art dwcc-umbrella" viewBox="12 6 96 104" width="118" height="128" aria-hidden="true">';
        for (i = 0; i < 12; i++) {
          var rx = 14 + i * 8, inside = rx > 24 && rx < 96;
          h += '<line class="drop ' + (inside ? 'short' : 'long') + '" x1="' + rx + '" y1="6" x2="' + (rx - 2) + '" y2="14" style="animation-delay:' + ((i * 0.37) % 1.2).toFixed(2) + 's"/>';
        }
        h += '<g class="sway"><line class="shaft" x1="60" y1="16" x2="60" y2="96"/><path class="hook" d="M60 96 Q60 104 54 104 Q48 104 48 98"/>' +
          '<path class="canopy" d="M22 56 Q60 10 98 56 Q91 50 85 56 Q79 50 72.5 56 Q66 50 60 56 Q54 50 47.5 56 Q41 50 35 56 Q29 50 22 56 Z"/>' +
          '<path class="rib" d="M60 24 Q46 36 47.5 56 M60 24 Q74 36 72.5 56 M60 24 V56"/></g>' +
          '<path class="heart" d="' + heartPath(60, 80, 11) + '"/>';
        return h + '</svg>';
      case 'cloudsun':
        h = '<svg class="dwcc-art dwcc-cloudsun" viewBox="10 10 104 84" width="150" height="121" aria-hidden="true"><g class="rays">';
        for (i = 0; i < 12; i++) {
          h += '<line class="ray" x1="76" y1="14" x2="76" y2="20" transform="rotate(' + (i * 30) + ' 76 44)"/>';
        }
        h += '</g><circle class="sun" cx="76" cy="44" r="19"/><g class="drift">' +
          '<circle class="edge" cx="44" cy="64" r="14"/><circle class="edge" cx="61" cy="57" r="18"/><circle class="edge" cx="80" cy="64" r="14"/><rect class="edge" x="30" y="64" width="64" height="14" rx="7"/>' +
          '<circle class="puff" cx="44" cy="64" r="14"/><circle class="puff" cx="61" cy="57" r="18"/><circle class="puff" cx="80" cy="64" r="14"/><rect class="puff" x="30" y="64" width="64" height="14" rx="7"/></g>';
        return h + '</svg>';
      case 'moon':
        h = '<svg class="dwcc-art dwcc-moon" viewBox="12 10 96 92" width="130" height="125" aria-hidden="true"><circle class="glow" cx="56" cy="58" r="40"/>' +
          '<g class="rock"><path class="crescent" d="M66 22 A36 36 0 1 0 94 76 A30 30 0 1 1 66 22 Z"/>' +
          '<path class="lid" d="M40 56 q4 3.4 8 0"/><circle class="blush" cx="38" cy="64" r="3"/></g>';
        [[84, 24, 6, 0], [100, 46, 4, 0.7], [76, 92, 4, 1.4], [26, 22, 4, 2.1], [102, 90, 5, 1.0]].forEach(function (p) {
          h += '<polygon class="tw" points="' + starPts(p[0], p[1], p[2], p[2] / 3.5, 4, 0) + '" style="animation-delay:' + p[3] + 's"/>';
        });
        return h + '</svg>';
      case 'tulip':
        return '<svg class="dwcc-art dwcc-tulip" viewBox="26 10 68 106" width="90" height="140" aria-hidden="true">' +
          '<ellipse class="fall" cx="76" cy="40" rx="3" ry="5"/>' +
          '<g class="sway"><path class="stem" d="M60 86 Q57 62 60 44"/>' +
          '<ellipse class="leaf" cx="52" cy="70" rx="4" ry="12" transform="rotate(-30 52 70)"/><ellipse class="leaf" cx="67" cy="64" rx="4" ry="11" transform="rotate(30 67 64)"/>' +
          '<path class="bloom" d="M47 26 Q47 46 60 48 Q73 46 73 26 L66.5 33 L60 22 L53.5 33 Z"/><path class="sheen" d="M52 32 Q52 42 58 44"/></g>' +
          '<path class="vase" d="M48 84 Q44 98 48 112 H72 Q76 98 72 84 Z"/><rect class="band" x="46.5" y="90" width="27" height="4" rx="1"/></svg>';
      case 'paperplane':
        return '<svg class="dwcc-art dwcc-plane" viewBox="6 12 116 86" width="156" height="116" aria-hidden="true">' +
          '<path class="trail" d="M10 88 Q38 96 48 74 Q58 52 40 52 Q24 54 38 68 Q58 82 90 44"/>' +
          '<path class="tiny" d="' + heartPath(22, 66, 4) + '"/><path class="tiny" d="' + heartPath(66, 82, 3.4) + '" style="animation-delay:1.2s"/>' +
          '<g class="fly"><path class="wing" d="M86 46 L116 22 L102 56 L96 46 Z"/><path class="wingfold" d="M96 46 L116 22 L90 50 Z"/><path class="crease" d="M96 46 L116 22"/></g></svg>';
      case 'medal':
        return '<svg class="dwcc-art dwcc-medal" viewBox="26 4 68 112" width="84" height="138" aria-hidden="true"><g class="swing">' +
          '<polygon class="strap a" points="42,6 56,6 66,62 54,64"/><polygon class="strap b" points="78,6 64,6 54,62 66,64"/>' +
          '<circle class="disc" cx="60" cy="86" r="24"/><circle class="inner" cx="60" cy="86" r="17"/>' +
          '<polygon class="emblem" points="' + starPts(60, 86, 11, 4.6, 5, 0) + '"/><path class="shine" d="M45 76 A18 18 0 0 1 56 68"/></g>' +
          '<polygon class="tw" points="' + starPts(86, 70, 5, 1.4, 4, 0) + '"/><polygon class="tw" points="' + starPts(32, 100, 4, 1.2, 4, 0) + '" style="animation-delay:1.1s"/></svg>';
      case 'siamese':
        return '<svg class="dwcc-art dwcc-siamese" viewBox="16 18 92 106" width="122" height="140" aria-hidden="true">' +
          '<path class="tail" d="M80 114 Q102 112 98 92"/>' +
          '<ellipse class="cream" cx="58" cy="98" rx="24" ry="22"/><ellipse class="point" cx="47" cy="118" rx="7.5" ry="5"/><ellipse class="point" cx="66" cy="119" rx="7.5" ry="5"/>' +
          '<polygon class="point" points="37,50 36,26 54,40"/><polygon class="point" points="79,50 80,26 62,40"/>' +
          '<circle class="cream" cx="58" cy="58" r="22"/><ellipse class="mask" cx="58" cy="65" rx="13" ry="11"/>' +
          '<ellipse class="iris" cx="50" cy="57" rx="4.6" ry="3.4"/><ellipse class="iris" cx="66" cy="57" rx="4.6" ry="3.4"/>' +
          '<ellipse class="pupil" cx="50" cy="57" rx="1.4" ry="3"/><ellipse class="pupil" cx="66" cy="57" rx="1.4" ry="3"/>' +
          '<polygon class="nose" points="55.5,64 60.5,64 58,66.5"/><path class="smile" d="M58 66.5 Q55 70.5 52 68.5 M58 66.5 Q61 70.5 64 68.5"/>' +
          '<path class="whisker" d="M45 66 L30 63 M45 69 L30 71 M71 66 L86 63 M71 69 L86 71"/>' +
          '<g class="wave"><path class="arm" d="M72 100 Q84 88 85 72"/><ellipse class="point" cx="85" cy="68" rx="6.5" ry="7"/></g>' +
          '<polygon class="tw" points="' + starPts(98, 52, 5, 1.4, 4, 0) + '"/><polygon class="tw" points="' + starPts(102, 74, 3.5, 1, 4, 0) + '" style="animation-delay:0.6s"/></svg>';
      case 'dalmatian':
        return '<svg class="dwcc-art dwcc-dalm" viewBox="18 22 88 104" width="118" height="140" aria-hidden="true">' +
          '<path class="tail" d="M80 106 Q100 100 100 82"/>' +
          '<ellipse class="white" cx="60" cy="100" rx="24" ry="21"/>' +
          '<circle class="spot" cx="46" cy="98" r="3.5"/><circle class="spot" cx="74" cy="106" r="3"/><circle class="spot" cx="70" cy="92" r="2.4"/><circle class="spot" cx="50" cy="112" r="2.2"/>' +
          '<ellipse class="white" cx="49" cy="120" rx="8" ry="5"/><ellipse class="white" cx="71" cy="120" rx="8" ry="5"/>' +
          '<g class="ear l"><ellipse class="black" cx="40" cy="56" rx="8" ry="15" transform="rotate(16 40 56)"/></g>' +
          '<g class="ear r"><ellipse class="black" cx="80" cy="56" rx="8" ry="15" transform="rotate(-16 80 56)"/></g>' +
          '<circle class="white" cx="60" cy="56" r="21"/><circle class="spot" cx="52" cy="43" r="2.8"/><circle class="spot" cx="71" cy="48" r="2.4"/><circle class="spot" cx="46" cy="61" r="2"/>' +
          '<circle class="dark" cx="52" cy="54" r="2.8"/><circle class="dark" cx="68" cy="54" r="2.8"/><circle class="glint" cx="53" cy="53" r="0.9"/><circle class="glint" cx="69" cy="53" r="0.9"/>' +
          '<ellipse class="muzzle" cx="60" cy="66" rx="10" ry="7.5"/><ellipse class="dark" cx="60" cy="62" rx="4.2" ry="3"/>' +
          '<path class="tongue" d="M57.5 69 Q57.5 76 60 76 Q62.5 76 62.5 69 Z"/><path class="line" d="M60 65 V68.5 M60 68.5 Q56.5 71.5 54 69.5 M60 68.5 Q63.5 71.5 66 69.5"/>' +
          '<g class="rosette"><polygon class="tails" points="55,88 59,88 55,104 51,100"/><polygon class="tails" points="61,88 65,88 69,100 65,104"/>' +
          rosettePetals(60, 84) + '<circle class="centre" cx="60" cy="84" r="5"/></g></svg>';
      case 'gradcap':
        return '<svg class="dwcc-art dwcc-grad" viewBox="14 8 92 96" width="128" height="134" aria-hidden="true"><g class="toss">' +
          '<path class="cap" d="M38 44 V58 Q60 68 82 58 V44 L60 52 Z"/><polygon class="board" points="60,20 100,36 60,52 20,36"/>' +
          '<circle class="button" cx="60" cy="36" r="3"/><g class="tassel"><path class="cord" d="M60 36 L88 44 V62"/>' +
          '<polygon class="end" points="85,62 91,62 93,74 83,74"/></g></g>' +
          '<g class="scroll"><rect class="paper" x="32" y="84" width="56" height="12" rx="6"/><rect class="tie" x="56" y="83" width="8" height="14" rx="1"/>' +
          '<circle class="roll" cx="88" cy="90" r="6"/></g>' +
          '<polygon class="tw" points="' + starPts(22, 18, 5, 1.4, 4, 0) + '"/><polygon class="tw" points="' + starPts(100, 84, 4, 1.2, 4, 0) + '" style="animation-delay:1.2s"/></svg>';
      case 'ribboncut':
        return '<svg class="dwcc-art dwcc-ribbon" viewBox="6 22 112 66" width="164" height="97" aria-hidden="true">' +
          '<rect class="band" x="6" y="58" width="112" height="9"/>' +
          '<polygon class="tailr" points="70,64 64,86 70,82 74,88"/><polygon class="tailr" points="74,64 82,86 76,82 72,88"/>' +
          '<ellipse class="loop" cx="61" cy="56" rx="12" ry="7" transform="rotate(-22 61 56)"/><ellipse class="loop" cx="83" cy="56" rx="12" ry="7" transform="rotate(22 83 56)"/>' +
          '<ellipse class="fold" cx="63" cy="57" rx="6" ry="3" transform="rotate(-22 63 57)"/><ellipse class="fold" cx="81" cy="57" rx="6" ry="3" transform="rotate(22 81 57)"/>' +
          '<circle class="knot" cx="72" cy="62" r="5"/>' +
          '<polygon class="snip" points="' + starPts(36, 62, 8, 2, 4, 0) + '"/>' +
          '<g class="sa"><circle class="ring" cx="30" cy="30" r="6"/><line class="arm" x1="33" y1="35" x2="36" y2="44"/><polygon class="blade" points="36,42 40,44 40,72 37,66"/></g>' +
          '<g class="sb"><circle class="ring" cx="44" cy="30" r="6"/><line class="arm" x1="41" y1="35" x2="38" y2="44"/><polygon class="blade" points="36,44 40,42 35,66 32,72"/></g>' +
          '<circle class="pivot" cx="38" cy="44" r="1.8"/></svg>';
      case 'bullseye':
        h = '<svg class="dwcc-art dwcc-bull" viewBox="16 12 100 90" width="150" height="135" aria-hidden="true">' +
          '<circle class="r0" cx="56" cy="62" r="34"/><circle class="r1" cx="56" cy="62" r="26"/><circle class="r0" cx="56" cy="62" r="18"/>' +
          '<circle class="r2" cx="56" cy="62" r="10"/><circle class="r1" cx="56" cy="62" r="3.5"/><circle class="hit" cx="56" cy="62" r="10"/>' +
          '<g class="arrow"><line class="shaft" x1="56" y1="62" x2="100" y2="26"/>' +
          '<polygon class="fletch" points="96,29 104,16 106,24"/><polygon class="fletch" points="96,29 108,28 102,34"/></g>';
        return h + '</svg>';
      case 'stars5':
        h = '<svg class="dwcc-art dwcc-stars5" viewBox="6 2 108 82" width="156" height="118" aria-hidden="true">' +
          '<g class="big"><polygon class="gold" points="' + starPts(60, 30, 24, 10, 5, 0) + '"/><polygon class="gleam" points="' + starPts(60, 30, 13, 5.4, 5, 0) + '"/></g>';
        for (i = 0; i < 5; i++) {
          var sx5 = 20 + i * 20;
          h += '<polygon class="empty" points="' + starPts(sx5, 72, 8.5, 3.6, 5, 0) + '"/>' +
            '<polygon class="fillstar" points="' + starPts(sx5, 72, 8.5, 3.6, 5, 0) + '" style="animation-delay:' + (0.4 + i * 0.25).toFixed(2) + 's"/>';
        }
        h += '<polygon class="tw" points="' + starPts(94, 16, 4, 1.2, 4, 0) + '"/><polygon class="tw" points="' + starPts(26, 22, 4, 1.2, 4, 0) + '" style="animation-delay:1s"/>';
        return h + '</svg>';
      case 'bunting':
        h = '<svg class="dwcc-art dwcc-bunting" viewBox="6 12 108 78" width="160" height="116" aria-hidden="true">';
        [['M8 20 Q60 48 112 20', [8, 20], [60, 48], [112, 20], 'WELL'], ['M14 54 Q60 82 106 54', [14, 54], [60, 82], [106, 54], 'DONE']].forEach(function (row, r) {
          h += '<path class="line" d="' + row[0] + '"/>';
          row[4].split('').forEach(function (ch, k) {
            var t = 0.2 + k * 0.2, u = 1 - t;
            var px = u * u * row[1][0] + 2 * u * t * row[2][0] + t * t * row[3][0];
            var py = u * u * row[1][1] + 2 * u * t * row[2][1] + t * t * row[3][1];
            var c = (k + r) % 3;
            h += '<g class="flag" style="transform-origin:' + px.toFixed(1) + 'px ' + py.toFixed(1) + 'px;animation-delay:-' + ((k + r * 2) * 0.35).toFixed(2) + 's">' +
              '<polygon class="pn p' + c + '" points="' + (px - 8).toFixed(1) + ',' + py.toFixed(1) + ' ' + (px + 8).toFixed(1) + ',' + py.toFixed(1) + ' ' + px.toFixed(1) + ',' + (py + 19).toFixed(1) + '"/>' +
              '<text class="lt l' + c + '" x="' + px.toFixed(1) + '" y="' + (py + 9).toFixed(1) + '">' + ch + '</text></g>';
          });
        });
        return h + '</svg>';
      case 'tuxcat':
        return '<svg class="dwcc-art dwcc-tux" viewBox="16 18 90 106" width="120" height="141" aria-hidden="true">' +
          '<path class="tail" d="M82 112 Q104 112 100 90"/>' +
          '<ellipse class="black" cx="60" cy="98" rx="25" ry="22"/><ellipse class="white" cx="60" cy="102" rx="13" ry="16"/>' +
          '<g class="nodhead"><polygon class="black" points="39,50 38,26 56,40"/><polygon class="black" points="81,50 82,26 64,40"/>' +
          '<polygon class="pink" points="42,44 41,32 51,40"/><polygon class="pink" points="78,44 79,32 69,40"/>' +
          '<circle class="black" cx="60" cy="58" r="22"/><path class="white" d="M60 44 L66 60 Q72 64 71 70 Q60 80 49 70 Q48 64 54 60 Z"/>' +
          '<ellipse class="iris" cx="51" cy="56" rx="4" ry="4.6"/><ellipse class="iris" cx="69" cy="56" rx="4" ry="4.6"/>' +
          '<ellipse class="pupil" cx="51" cy="56" rx="1.5" ry="3.6"/><ellipse class="pupil" cx="69" cy="56" rx="1.5" ry="3.6"/>' +
          '<polygon class="pink" points="57.5,64 62.5,64 60,66.5"/><path class="smile" d="M60 66.5 Q57 70 54.5 68.5 M60 66.5 Q63 70 65.5 68.5"/>' +
          '<path class="whisker" d="M47 66 L31 63 M47 69 L31 71 M73 66 L89 63 M73 69 L89 71"/></g>' +
          '<path class="heart" d="' + heartPath(60, 96, 11) + '"/><ellipse class="white" cx="47" cy="96" rx="6" ry="5"/><ellipse class="white" cx="73" cy="96" rx="6" ry="5"/>' +
          '<ellipse class="white" cx="49" cy="119" rx="7.5" ry="4.5"/><ellipse class="white" cx="71" cy="119" rx="7.5" ry="4.5"/></svg>';
      case 'pug':
        return '<svg class="dwcc-art dwcc-pug" viewBox="16 20 90 104" width="122" height="141" aria-hidden="true">' +
          '<path class="curl" d="M82 98 q14 -2 12 -12 q-2 -7 -9 -3"/>' +
          '<ellipse class="fawn" cx="60" cy="98" rx="24" ry="21"/><ellipse class="chest" cx="60" cy="102" rx="12" ry="14"/>' +
          '<ellipse class="fawn" cx="49" cy="119" rx="7.5" ry="4.5"/><ellipse class="fawn" cx="71" cy="119" rx="7.5" ry="4.5"/>' +
          '<g class="ear l"><polygon class="mask" points="38,48 46,36 50,50"/></g><g class="ear r"><polygon class="mask" points="82,48 74,36 70,50"/></g>' +
          '<circle class="fawn" cx="60" cy="58" r="22"/><path class="wrinkle" d="M52 44 Q60 40 68 44 M54 48 Q60 45 66 48"/>' +
          '<ellipse class="mask" cx="60" cy="67" rx="13" ry="10"/>' +
          '<circle class="eye" cx="50" cy="56" r="4.8"/><circle class="eye" cx="70" cy="56" r="4.8"/><circle class="glint" cx="51.6" cy="54.4" r="1.4"/><circle class="glint" cx="71.6" cy="54.4" r="1.4"/>' +
          '<ellipse class="nose" cx="60" cy="63" rx="4" ry="2.8"/><path class="tongue" d="M57.5 70 Q57.5 77 60 77 Q62.5 77 62.5 70 Z"/>' +
          '<path class="rise" d="' + heartPath(92, 44, 5) + '"/><path class="rise" d="' + heartPath(98, 32, 3.6) + '" style="animation-delay:1.2s"/></svg>';
      case 'jar':
        h = '<svg class="dwcc-art dwcc-jar" viewBox="26 2 68 114" width="88" height="148" aria-hidden="true">' +
          '<path class="drop" d="' + heartPath(60, 10, 6) + '"/>' +
          '<path class="glass" d="M40 40 V100 Q40 110 50 110 H70 Q80 110 80 100 V40"/>';
        [[52, 100, 6, 'h0'], [66, 101, 6, 'h1'], [59, 90, 6, 'h2'], [48, 88, 5, 'h1'], [71, 89, 5, 'h0'], [60, 79, 5, 'h1']].forEach(function (q) {
          h += '<path class="' + q[3] + '" d="' + heartPath(q[0], q[1], q[2]) + '"/>';
        });
        h += '<path class="front" d="M40 40 V100 Q40 110 50 110 H70 Q80 110 80 100 V40"/><rect class="rim" x="36" y="34" width="48" height="8" rx="3"/>' +
          '<rect class="tag" x="44" y="54" width="32" height="13" rx="2"/><text class="word" x="60" y="62.6">THANKS</text>' +
          '<line class="sheen" x1="45" y1="48" x2="45" y2="98"/></svg>';
        return h;
      case 'sunflower':
        h = '<svg class="dwcc-art dwcc-sunfl" viewBox="20 4 80 116" width="100" height="145" aria-hidden="true"><g class="sway">' +
          '<path class="stem" d="M60 116 Q57 86 60 56"/><ellipse class="leaf" cx="49" cy="90" rx="6" ry="14" transform="rotate(-46 49 90)"/>' +
          '<ellipse class="leaf" cx="71" cy="80" rx="6" ry="13" transform="rotate(46 71 80)"/><g class="head">';
        for (i = 0; i < 14; i++) {
          h += '<ellipse class="petal" cx="60" cy="24" rx="5" ry="11" transform="rotate(' + (i * (360 / 14)).toFixed(1) + ' 60 42)"/>';
        }
        h += '<circle class="disc" cx="60" cy="42" r="12"/>';
        for (i = 0; i < 9; i++) {
          var sa = i * 40 * Math.PI / 180;
          h += '<circle class="seed" cx="' + (60 + Math.cos(sa) * 6.5).toFixed(1) + '" cy="' + (42 + Math.sin(sa) * 6.5).toFixed(1) + '" r="1.3"/>';
        }
        h += '</g></g>';
        return h + '</svg>';
      case 'laurel':
        h = '<svg class="dwcc-art dwcc-laurel" viewBox="10 10 100 104" width="132" height="137" aria-hidden="true">' +
          '<path class="branch" d="M54 104 A42 42 0 0 1 30 30"/><path class="branch" d="M66 104 A42 42 0 0 0 90 30"/>';
        for (i = 0; i < 8; i++) {
          var th = 105 + i * 18;
          [0, 1].forEach(function (inner) {
            var R = inner ? 36 : 48, t = th * Math.PI / 180;
            [[1, 0], [-1, 180]].forEach(function (m) {
              var lx = 60 + m[0] * Math.cos(t) * R * -1, ly = 62 + Math.sin(t) * R;
              lx = m[0] === 1 ? 60 + Math.cos(t) * R : 60 - Math.cos(t) * R;
              var rot = m[0] === 1 ? th + (inner ? 25 : -25) : 180 - th - (inner ? 25 : -25);
              h += '<g class="lf" style="animation-delay:' + (i * 0.1).toFixed(2) + 's"><ellipse class="leaf' + inner + '" cx="' + lx.toFixed(1) + '" cy="' + ly.toFixed(1) +
                '" rx="3.6" ry="8.5" transform="rotate(' + rot.toFixed(1) + ' ' + lx.toFixed(1) + ' ' + ly.toFixed(1) + ')"/></g>';
            });
          });
        }
        h += '<text class="ty" x="60" y="60">THANK</text><text class="ty" x="60" y="76">YOU</text>' +
          '<polygon class="bow" points="60,104 48,98 48,110"/><polygon class="bow" points="60,104 72,98 72,110"/><circle class="bow" cx="60" cy="104" r="3.2"/>';
        return h + '</svg>';
      case 'sickcat':
        return '<svg class="dwcc-art dwcc-sickcat" viewBox="14 26 100 78" width="160" height="125" aria-hidden="true">' +
          '<ellipse class="pillow" cx="46" cy="66" rx="28" ry="12"/>' +
          '<polygon class="fur" points="37,52 35,37 47,47"/><polygon class="fur" points="58,49 64,35 53,45"/>' +
          '<circle class="fur" cx="48" cy="58" r="15"/><path class="stripe" d="M44 44 L45 49 M49 43 L49 48 M53 44 L52 49"/>' +
          '<ellipse class="muzzle" cx="49" cy="64" rx="8" ry="5.5"/>' +
          '<path class="lid" d="M39 56 q3 2 6 0 M51 56 q3 2 6 0"/><polygon class="nose" points="47.5,61 51,61 49.2,63"/>' +
          '<g class="therm"><line class="stick" x1="52" y1="66" x2="70" y2="58"/><line class="mercury" x1="56" y1="64.2" x2="63" y2="61.1"/></g>' +
          '<g class="pack"><rect class="ice" x="37" y="36" width="24" height="10" rx="5" transform="rotate(-10 49 41)"/><rect class="cap" x="58" y="36" width="5" height="7" rx="1.5" transform="rotate(-10 49 41)"/></g>' +
          '<g class="breathe"><path class="duvet" d="M22 74 Q66 62 110 74 Q113 92 106 102 H26 Q19 92 22 74 Z"/><path class="sheet" d="M22 74 Q66 62 110 74"/>' +
          '<path class="quilt" d="M58 69 Q56 86 58 102 M86 70 Q84 86 86 102"/></g>' +
          '<ellipse class="fur" cx="42" cy="72" rx="6" ry="4"/><ellipse class="fur" cx="54" cy="70" rx="6" ry="4"/></svg>';
      case 'conedog':
        return '<svg class="dwcc-art dwcc-conedog" viewBox="12 14 96 110" width="122" height="140" aria-hidden="true">' +
          '<path class="tail" d="M80 106 Q98 100 98 84"/>' +
          '<ellipse class="white" cx="60" cy="100" rx="23" ry="20"/><path class="saddle" d="M40 94 Q60 78 80 94 Q72 90 60 90 Q48 90 40 94 Z"/>' +
          '<ellipse class="white" cx="49" cy="119" rx="7.5" ry="4.5"/><ellipse class="white" cx="71" cy="119" rx="7.5" ry="4.5"/>' +
          '<rect class="bandage" x="64" y="113" width="14" height="6" rx="2"/><line class="wrap" x1="68" y1="113" x2="68" y2="119"/><line class="wrap" x1="72" y1="113" x2="72" y2="119"/>' +
          '<g class="cone"><circle class="funnel" cx="60" cy="56" r="40"/><circle class="neck" cx="60" cy="56" r="24"/></g>' +
          '<g class="ear l"><ellipse class="brown" cx="43" cy="60" rx="7" ry="14" transform="rotate(12 43 60)"/></g>' +
          '<g class="ear r"><ellipse class="brown" cx="77" cy="60" rx="7" ry="14" transform="rotate(-12 77 60)"/></g>' +
          '<circle class="tan" cx="60" cy="54" r="17"/><path class="white" d="M60 38 L64 54 Q70 60 68 66 Q60 74 52 66 Q50 60 56 54 Z"/>' +
          '<circle class="dark" cx="53" cy="52" r="2.6"/><circle class="dark" cx="67" cy="52" r="2.6"/><path class="brow" d="M49 47 Q52 45 55 47 M65 47 Q68 45 71 47"/>' +
          '<ellipse class="dark" cx="60" cy="61" rx="4" ry="2.8"/><path class="line" d="M60 64 V67 M60 67 Q57 69.5 55 68 M60 67 Q63 69.5 65 68"/></svg>';
      case 'soup':
        h = '<svg class="dwcc-art dwcc-soup" viewBox="16 14 92 88" width="138" height="132" aria-hidden="true">';
        [48, 60, 72].forEach(function (x, k) {
          h += '<path class="steam" d="M' + x + ' 52 q-5 -6 0 -12 q5 -6 0 -12" style="animation-delay:' + (k * 0.8) + 's"/>';
        });
        h += '<ellipse class="plate" cx="60" cy="96" rx="42" ry="6"/><line class="spoon" x1="80" y1="60" x2="100" y2="28"/>' +
          '<path class="bowl" d="M24 60 H96 Q96 92 60 96 Q24 92 24 60 Z"/><path class="band" d="M27 72 H93"/>' +
          '<ellipse class="broth" cx="60" cy="60" rx="36" ry="7"/>' +
          '<path class="noodle" d="M38 60 q4 -3 8 0 q4 3 8 0 M62 61 q4 -3 8 0 q4 3 8 0"/>' +
          '<circle class="carrot" cx="50" cy="58" r="2.6"/><circle class="carrot" cx="74" cy="59" r="2.6"/><circle class="pea" cx="58" cy="62" r="2"/><circle class="pea" cx="68" cy="57" r="2"/>';
        return h + '</svg>';
      case 'mendheart':
        return '<svg class="dwcc-art dwcc-mend" viewBox="14 16 92 90" width="134" height="131" aria-hidden="true"><g class="pulse">' +
          '<path class="heart" d="' + heartPath(60, 64, 30) + '"/><path class="crack" d="M60 52 L54 62 L62 70 L56 80"/>' +
          '<g transform="rotate(35 60 64)"><rect class="plaster" x="38" y="58" width="44" height="12" rx="6"/><rect class="pad" x="54" y="59" width="12" height="10" rx="1.5"/>' +
          '<circle class="hole" cx="44" cy="62" r="0.9"/><circle class="hole" cx="44" cy="66" r="0.9"/><circle class="hole" cx="76" cy="62" r="0.9"/><circle class="hole" cx="76" cy="66" r="0.9"/></g>' +
          '<g transform="rotate(-35 60 64)"><rect class="plaster" x="38" y="58" width="44" height="12" rx="6"/><rect class="pad" x="54" y="59" width="12" height="10" rx="1.5"/></g></g>' +
          '<polygon class="tw" points="' + starPts(96, 30, 5, 1.4, 4, 0) + '"/><polygon class="tw" points="' + starPts(24, 36, 4, 1.2, 4, 0) + '" style="animation-delay:1.1s"/></svg>';
      case 'bed':
        return '<svg class="dwcc-art dwcc-bed" viewBox="8 8 108 90" width="156" height="130" aria-hidden="true">' +
          '<rect class="window" x="72" y="12" width="34" height="28" rx="3"/><path class="moon" d="M94 18 A8 8 0 1 0 100 32 A6 6 0 1 1 94 18 Z"/>' +
          '<line class="frame" x1="89" y1="12" x2="89" y2="40"/>' +
          '<rect class="wood" x="12" y="40" width="14" height="52" rx="4"/><rect class="wood" x="100" y="58" width="10" height="34" rx="3"/>' +
          '<rect class="mattress" x="22" y="68" width="82" height="14" rx="3"/><ellipse class="pillow" cx="36" cy="64" rx="12" ry="7"/>' +
          '<g class="breathe"><path class="duvet" d="M40 62 Q56 52 74 58 Q90 60 102 66 V82 H40 Z"/></g>' +
          '<circle class="dot" cx="56" cy="70" r="1.8"/><circle class="dot" cx="70" cy="66" r="1.8"/><circle class="dot" cx="84" cy="72" r="1.8"/><circle class="dot" cx="64" cy="77" r="1.8"/><circle class="dot" cx="92" cy="76" r="1.8"/>' +
          '<rect class="wood" x="22" y="82" width="4" height="10"/><rect class="wood" x="100" y="82" width="4" height="10"/>' +
          '<text class="zz z1" x="44" y="50">z</text><text class="zz z2" x="50" y="42">z</text><text class="zz z3" x="57" y="33">z</text></svg>';
      case 'dove':
        return '<svg class="dwcc-art dwcc-dove" viewBox="10 8 102 72" width="164" height="116" aria-hidden="true"><g class="glide">' +
          '<g class="far"><path class="wing2" d="M56 56 Q50 30 34 20 Q40 40 46 58 Z"/></g>' +
          '<polygon class="body" points="38,58 22,48 25,66"/><ellipse class="body" cx="58" cy="60" rx="24" ry="11"/>' +
          '<circle class="body" cx="80" cy="52" r="8"/><polygon class="beak" points="87,50.5 94,53 87,55"/><circle class="eye" cx="82" cy="50" r="1.2"/>' +
          '<line class="sprig" x1="90" y1="54" x2="104" y2="64"/><ellipse class="olive" cx="96" cy="56" rx="2" ry="4" transform="rotate(-50 96 56)"/>' +
          '<ellipse class="olive" cx="100" cy="64" rx="2" ry="4" transform="rotate(40 100 64)"/><ellipse class="olive" cx="103" cy="60" rx="2" ry="3.6" transform="rotate(-40 103 60)"/>' +
          '<g class="near"><path class="wing" d="M52 56 Q44 24 18 16 Q32 36 40 60 Z"/><path class="vane" d="M46 50 Q38 32 26 24 M42 56 Q34 40 22 32"/></g></g></svg>';
      case 'lily':
        h = '<svg class="dwcc-art dwcc-lily" viewBox="16 14 88 104" width="112" height="132" aria-hidden="true"><g class="sway">' +
          '<path class="stem" d="M60 116 Q58 90 48 46 M60 116 Q64 92 74 62 M60 116 Q54 98 42 76"/>' +
          '<ellipse class="leaf" cx="54" cy="98" rx="4" ry="16" transform="rotate(-24 54 98)"/><ellipse class="leaf" cx="68" cy="100" rx="4" ry="14" transform="rotate(26 68 100)"/>' +
          '<ellipse class="bud" cx="42" cy="72" rx="4.5" ry="10" transform="rotate(-30 42 72)"/>';
        [[48, 44, 22, 0], [74, 62, 18, 0.4]].forEach(function (f) {
          h += '<g class="open" style="animation-delay:' + f[3] + 's">';
          for (var pq = 0; pq < 6; pq++) {
            h += '<ellipse class="petal" cx="' + f[0] + '" cy="' + (f[1] - f[2] * 0.5).toFixed(1) + '" rx="' + (f[2] * 0.26).toFixed(1) + '" ry="' + (f[2] * 0.55).toFixed(1) +
              '" transform="rotate(' + (pq * 60) + ' ' + f[0] + ' ' + f[1] + ')"/>';
          }
          h += '<circle class="inner" cx="' + f[0] + '" cy="' + f[1] + '" r="' + (f[2] * 0.22).toFixed(1) + '"/>';
          for (var q = 0; q < 6; q++) {
            var la = (q * 60 + 30) * Math.PI / 180, lr = f[2] * 0.42;
            h += '<line class="stamen" x1="' + f[0] + '" y1="' + f[1] + '" x2="' + (f[0] + Math.cos(la) * lr).toFixed(1) + '" y2="' + (f[1] + Math.sin(la) * lr).toFixed(1) + '"/>' +
              '<circle class="anther" cx="' + (f[0] + Math.cos(la) * lr).toFixed(1) + '" cy="' + (f[1] + Math.sin(la) * lr).toFixed(1) + '" r="1.4"/>';
          }
          h += '</g>';
        });
        return h + '</g></svg>';
      case 'votive':
        return '<svg class="dwcc-art dwcc-votive" viewBox="24 10 72 100" width="96" height="133" aria-hidden="true">' +
          '<circle class="halo" cx="60" cy="58" r="34"/><circle class="halo2" cx="60" cy="58" r="20"/>' +
          '<rect class="wax" x="48" y="74" width="24" height="28" rx="2"/><ellipse class="pool" cx="60" cy="74" rx="12" ry="2.6"/>' +
          '<line class="wick" x1="60" y1="74" x2="60" y2="69"/>' + flameSvg(60, 70, 0) +
          '<path class="glass" d="M42 64 H78 L76 104 Q76 106 74 106 H46 Q44 106 44 104 Z"/><line class="glint" x1="48" y1="70" x2="49" y2="100"/></svg>';
      case 'forgetmenot':
        h = '<svg class="dwcc-art dwcc-fmn" viewBox="16 14 88 96" width="120" height="131" aria-hidden="true"><g class="sway">';
        var fm = [[44, 40], [60, 30], [76, 42], [52, 56], [70, 58], [38, 64], [84, 66], [60, 74]];
        fm.forEach(function (f) { h += '<path class="stem" d="M60 108 Q' + ((f[0] + 60) / 2) + ' 90 ' + f[0] + ' ' + f[1] + '"/>'; });
        h += '<ellipse class="leaf" cx="48" cy="96" rx="4" ry="12" transform="rotate(-40 48 96)"/><ellipse class="leaf" cx="72" cy="96" rx="4" ry="12" transform="rotate(40 72 96)"/>';
        fm.forEach(function (f, k) {
          h += '<g class="open" style="animation-delay:' + (k * 0.15).toFixed(2) + 's">';
          for (var q = 0; q < 5; q++) {
            var pa = (q * 72 - 90) * Math.PI / 180;
            h += '<circle class="petal" cx="' + (f[0] + Math.cos(pa) * 4.2).toFixed(1) + '" cy="' + (f[1] + Math.sin(pa) * 4.2).toFixed(1) + '" r="3.6"/>';
          }
          h += '<circle class="ring" cx="' + f[0] + '" cy="' + f[1] + '" r="2.4"/><circle class="eye" cx="' + f[0] + '" cy="' + f[1] + '" r="1.3"/></g>';
        });
        return h + '</g></svg>';
      case 'heartline':
        return '<svg class="dwcc-art dwcc-hline" viewBox="18 22 84 80" width="122" height="116" aria-hidden="true">' +
          '<path class="soft" d="' + heartPath(60, 64, 28) + '"/><path class="draw" pathLength="100" d="' + heartPath(60, 64, 28) + '"/>' +
          '<path class="core" d="' + heartPath(60, 64, 9) + '"/></svg>';
      case 'feather':
        return '<svg class="dwcc-art dwcc-feather" viewBox="30 10 60 104" width="87" height="150" aria-hidden="true"><g class="drift">' +
          '<path class="vane" d="M60 18 C78 34 80 66 62 98 C44 66 42 34 60 18 Z"/>' +
          '<path class="barb" d="M60 36 L70 30 M60 46 L73 40 M60 56 L74 50 M60 66 L72 62 M60 76 L68 74 M60 40 L50 34 M60 50 L48 44 M60 60 L47 56 M60 70 L50 68"/>' +
          '<path class="notch" d="M74 52 L68 56 M46 60 L52 62"/><line class="rachis" x1="60" y1="20" x2="60" y2="110"/></g></svg>';
      case 'catwindow':
        h = '<svg class="dwcc-art dwcc-catwin" viewBox="12 8 96 102" width="122" height="130" aria-hidden="true">' +
          '<rect class="sky" x="24" y="14" width="72" height="72" rx="3"/>' +
          '<path class="moon" d="M78 24 A11 11 0 1 0 86 42 A8.5 8.5 0 1 1 78 24 Z"/>';
        [[34, 26, 0], [52, 22, 0.9], [44, 40, 1.6], [88, 58, 0.5], [32, 60, 2.2]].forEach(function (p) {
          h += '<polygon class="tw" points="' + starPts(p[0], p[1], 3, 0.9, 4, 0) + '" style="animation-delay:' + p[2] + 's"/>';
        });
        h += '<line class="bar" x1="60" y1="14" x2="60" y2="86"/><line class="bar" x1="24" y1="50" x2="96" y2="50"/><rect class="frame" x="24" y="14" width="72" height="72" rx="3"/>' +
          '<polygon class="cat" points="51,42 52,30 58,38"/><polygon class="cat" points="69,42 68,30 62,38"/>' +
          '<circle class="cat" cx="60" cy="46" r="10"/><ellipse class="cat" cx="60" cy="72" rx="14" ry="16"/>' +
          '<rect class="sill" x="16" y="86" width="88" height="7" rx="2"/><path class="tail" d="M68 86 Q76 98 68 108"/>';
        return h + '</svg>';
      case 'pawprints':
        h = '<svg class="dwcc-art dwcc-paws" viewBox="14 14 100 94" width="160" height="150" aria-hidden="true">' +
          '<path class="bow b0" d="M70 44 A26 26 0 0 1 112 44"/><path class="bow b1" d="M75 44 A21 21 0 0 1 107 44"/><path class="bow b2" d="M80 44 A16 16 0 0 1 102 44"/>' +
          '<path class="heart" d="' + heartPath(91, 30, 5) + '"/>';
        [[22, 100, 20], [38, 88, 30], [40, 72, 25], [56, 64, 35], [56, 48, 30], [72, 42, 40]].forEach(function (p, k) {
          h += '<g class="print" style="animation-delay:' + (k * 0.5).toFixed(1) + 's"><g transform="rotate(' + p[2] + ' ' + p[0] + ' ' + p[1] + ')">' +
            '<ellipse class="pad" cx="' + p[0] + '" cy="' + (p[1] + 2) + '" rx="5" ry="4.2"/>' +
            '<circle class="pad" cx="' + (p[0] - 5) + '" cy="' + (p[1] - 4) + '" r="1.9"/><circle class="pad" cx="' + (p[0] - 1.8) + '" cy="' + (p[1] - 6.4) + '" r="1.9"/>' +
            '<circle class="pad" cx="' + (p[0] + 1.8) + '" cy="' + (p[1] - 6.4) + '" r="1.9"/><circle class="pad" cx="' + (p[0] + 5) + '" cy="' + (p[1] - 4) + '" r="1.9"/></g></g>';
        });
        return h + '</svg>';
      case 'catheart':
        return '<svg class="dwcc-art dwcc-pet" viewBox="16 18 90 106" width="122" height="144" aria-hidden="true">' +
          catFront({ fur: '#8e9aa8', cream: '#cdd5de', eye: '#e8a23c', ear: '#f0b7c6',
            face: '<circle cx="45" cy="66" r="3" fill="#f4a7c0" opacity="0.6"/><circle cx="75" cy="66" r="3" fill="#f4a7c0" opacity="0.6"/>',
            front: '<path class="pet-heart" d="' + heartPath(60, 94, 12) + '" fill="#e5414f"/><ellipse cx="46" cy="95" rx="6" ry="5" fill="#cdd5de"/><ellipse cx="74" cy="95" rx="6" ry="5" fill="#cdd5de"/>' }) +
          '<path class="rise" d="' + heartPath(96, 36, 4.5) + '"/><path class="rise" d="' + heartPath(102, 24, 3.2) + '" style="animation-delay:1.2s"/></svg>';
      case 'dogrose':
        return '<svg class="dwcc-art dwcc-pet" viewBox="16 18 92 106" width="122" height="141" aria-hidden="true">' +
          dogFront({ fur: '#e3b36f', ear: '#c48e4a', muzzle: '#f8e6cc', chest: '#f8e6cc',
            top: '<g class="rose-in"><path d="M66 68 Q80 70 92 62" stroke="#4f8a5b" stroke-width="2" fill="none"/><ellipse cx="80" cy="66" rx="4" ry="2" transform="rotate(-25 80 66)" fill="#6fa77b"/>' +
              '<circle cx="94" cy="60" r="6" fill="#d7263d"/><path d="M94 60 m-3 0 a3 3 0 1 1 3 3 a5 5 0 1 1 -5 -5" stroke="#9e1b2c" stroke-width="1.1" fill="none"/></g>' }) +
          '<path class="rise" d="' + heartPath(28, 36, 4.5) + '"/></svg>';
      case 'roses':
        h = '<svg class="dwcc-art dwcc-roses" viewBox="22 10 76 110" width="100" height="145" aria-hidden="true"><g class="sway">' +
          '<path class="stem" d="M60 118 Q56 80 42 46 M60 118 Q60 80 60 36 M60 118 Q64 80 78 48"/>' +
          '<ellipse class="leaf" cx="50" cy="80" rx="4.5" ry="10" transform="rotate(-40 50 80)"/><ellipse class="leaf" cx="70" cy="84" rx="4.5" ry="10" transform="rotate(40 70 84)"/>';
        [[42, 44, 11], [60, 32, 12], [78, 46, 11]].forEach(function (r) {
          h += '<circle class="bloom" cx="' + r[0] + '" cy="' + r[1] + '" r="' + r[2] + '"/>' +
            '<path class="swirl" d="M' + r[0] + ' ' + r[1] + ' m-3 0 a3 3 0 1 1 3 3 a6 6 0 1 1 -6 -6 a8.5 8.5 0 1 1 8.5 8.5"/>';
        });
        h += '<polygon class="tie" points="60,100 48,94 48,106"/><polygon class="tie" points="60,100 72,94 72,106"/><circle class="tie" cx="60" cy="100" r="3"/></g>';
        return h + '</svg>';
      case 'lock':
        return '<svg class="dwcc-art dwcc-lock" viewBox="14 10 96 96" width="130" height="130" aria-hidden="true">' +
          '<g class="pulse"><path class="shackle" d="M46 60 V42 Q46 28 60 28 Q74 28 74 42 V60"/>' +
          '<path class="body" d="' + heartPath(60, 74, 24) + '"/><circle class="hole" cx="60" cy="70" r="4.6"/><rect class="hole" x="58" y="72" width="4" height="10" rx="1.5"/></g>' +
          '<g class="key"><circle class="bow" cx="96" cy="44" r="7"/><circle class="bowhole" cx="96" cy="44" r="3"/><rect class="shaft" x="78" y="42.5" width="14" height="3" rx="1.2"/>' +
          '<rect class="shaft" x="80" y="45" width="3" height="5"/><rect class="shaft" x="85" y="45" width="3" height="3.5"/></g>' +
          '<polygon class="tw" points="' + starPts(28, 30, 5, 1.4, 4, 0) + '"/><polygon class="tw" points="' + starPts(100, 90, 4, 1.2, 4, 0) + '" style="animation-delay:1.2s"/></svg>';
      case 'lovebirds':
        h = '<svg class="dwcc-art dwcc-birds" viewBox="8 18 108 78" width="160" height="116" aria-hidden="true">' +
          '<path class="branch" d="M8 84 Q60 74 116 86"/><ellipse class="leaf" cx="22" cy="80" rx="3.5" ry="8" transform="rotate(-60 22 80)"/><ellipse class="leaf" cx="102" cy="82" rx="3.5" ry="8" transform="rotate(60 102 82)"/>';
        [[42, 1, 'b0'], [78, -1, 'b1']].forEach(function (b) {
          var x = b[0], s2 = b[1];
          h += '<g class="perch ' + b[2] + '"><polygon class="tailf" points="' + (x - s2 * 14) + ',66 ' + (x - s2 * 26) + ',74 ' + (x - s2 * 22) + ',62"/>' +
            '<ellipse class="bodyb" cx="' + x + '" cy="64" rx="13" ry="11"/><circle class="bodyb" cx="' + (x + s2 * 9) + '" cy="52" r="8"/>' +
            '<ellipse class="wingb" cx="' + (x - s2 * 2) + '" cy="65" rx="8" ry="6" transform="rotate(' + (s2 * -20) + ' ' + (x - s2 * 2) + ' 65)"/>' +
            '<polygon class="beak" points="' + (x + s2 * 16) + ',52 ' + (x + s2 * 22) + ',54 ' + (x + s2 * 16) + ',56"/>' +
            '<circle class="eye" cx="' + (x + s2 * 11) + '" cy="50" r="1.4"/>' +
            '<line class="feet" x1="' + (x - 3) + '" y1="74" x2="' + (x - 3) + '" y2="80"/><line class="feet" x1="' + (x + 3) + '" y1="74" x2="' + (x + 3) + '" y2="80"/></g>';
        });
        h += '<path class="pop" d="' + heartPath(60, 40, 7) + '"/>';
        return h + '</svg>';
      case 'constellation':
        var cp = [];
        for (i = 0; i < 16; i++) {
          var ct = i / 16 * Math.PI * 2;
          cp.push([60 + 2.6 * 16 * Math.pow(Math.sin(ct), 3), 56 - 2.6 * (13 * Math.cos(ct) - 5 * Math.cos(2 * ct) - 2 * Math.cos(3 * ct) - Math.cos(4 * ct))]);
        }
        h = '<svg class="dwcc-art dwcc-const" viewBox="10 10 100 94" width="140" height="132" aria-hidden="true">' +
          '<polygon class="link" pathLength="100" points="' + cp.map(function (q) { return q[0].toFixed(1) + ',' + q[1].toFixed(1); }).join(' ') + '"/>';
        cp.forEach(function (q, k) {
          h += '<polygon class="star" points="' + starPts(q[0], q[1], k % 3 ? 3.2 : 4.6, k % 3 ? 1 : 1.4, 4, 0) + '" style="animation-delay:' + (k * 0.2).toFixed(1) + 's"/>';
        });
        [[20, 20], [100, 24], [96, 96], [22, 92], [60, 100]].forEach(function (q, k) {
          h += '<circle class="dust" cx="' + q[0] + '" cy="' + q[1] + '" r="1.2" style="animation-delay:' + (k * 0.5) + 's"/>';
        });
        return h + '</svg>';
      case 'kiss':
        h = '<svg class="dwcc-art dwcc-kiss" viewBox="10 14 100 92" width="140" height="129" aria-hidden="true">';
        [[40, 44, -18, 0], [78, 58, 14, 0.5], [50, 86, 8, 1.0]].forEach(function (k) {
          h += '<g transform="translate(' + k[0] + ' ' + k[1] + ') rotate(' + k[2] + ')"><g class="stamp" style="animation-delay:' + k[3] + 's">' +
            '<path class="lip" d="M-16 0 Q-9 -9 -3 -4 Q0 -6.5 3 -4 Q9 -9 16 0 Q8 1.5 0 1.5 Q-8 1.5 -16 0 Z"/>' +
            '<path class="lip" d="M-16 1.5 Q-7 3.5 0 3.5 Q7 3.5 16 1.5 Q9 12 0 12 Q-9 12 -16 1.5 Z"/>' +
            '<path class="crease" d="M-6 7 Q0 8.5 6 7"/></g></g>';
        });
        return h + '</svg>';
      case 'blushcat':
        return '<svg class="dwcc-art dwcc-pet" viewBox="16 14 90 110" width="120" height="146" aria-hidden="true">' +
          catFront({ fur: '#b9bacb', dark: '#85869c', cream: '#f4f4f8', eye: '#6fa8e6', ear: '#f4a7c0', marks: true,
            face: '<ellipse cx="44" cy="65" rx="4.5" ry="3" fill="#f08aa0" opacity="0.65"/><ellipse cx="76" cy="65" rx="4.5" ry="3" fill="#f08aa0" opacity="0.65"/>',
            front: '<ellipse cx="50" cy="96" rx="6" ry="5" fill="#f7f7fa"/><ellipse cx="70" cy="96" rx="6" ry="5" fill="#f7f7fa"/>' }) +
          '<path class="rise" d="' + heartPath(94, 30, 5) + '"/><path class="rise" d="' + heartPath(100, 18, 3.4) + '" style="animation-delay:1.1s"/></svg>';
      case 'collie':
        return '<svg class="dwcc-art dwcc-pet" viewBox="16 8 104 116" width="128" height="143" aria-hidden="true">' +
          dogFront({ fur: '#232323', ear: '#232323', ears: 'up', muzzle: '#ffffff', chest: '#ffffff', paw: '#ffffff', tongue: true,
            blaze: '<path d="M60 36 L64 52 Q70 58 68 64 Q60 72 52 64 Q50 58 56 52 Z" fill="#ffffff"/>' }) +
          '<g class="bubble"><rect x="84" y="12" width="32" height="24" rx="9" fill="#ffffff" stroke="#bcd3e4" stroke-width="1.2"/>' +
          '<polygon points="90,34 86,42 98,35" fill="#ffffff"/><path d="' + heartPath(100, 24, 6) + '" fill="#e5414f"/></g></svg>';
      case 'twocups':
        h = '<svg class="dwcc-art dwcc-cups" viewBox="14 8 92 96" width="130" height="136" aria-hidden="true">';
        [[40, 'l'], [80, 'r']].forEach(function (c) {
          var x = c[0];
          h += '<g class="cup ' + c[1] + '" style="transform-origin:' + x + 'px 96px">' +
            '<path class="body" d="M' + (x - 13) + ' 44 L' + (x + 13) + ' 44 L' + (x + 10) + ' 92 Q' + (x + 10) + ' 96 ' + (x + 6) + ' 96 L' + (x - 6) + ' 96 Q' + (x - 10) + ' 96 ' + (x - 10) + ' 92 Z"/>' +
            '<path class="sleeve" d="M' + (x - 12) + ' 58 L' + (x + 12) + ' 58 L' + (x + 11) + ' 76 L' + (x - 11) + ' 76 Z"/>' +
            '<path class="logo" d="' + heartPath(x, 67, 4) + '"/>' +
            '<rect class="lid" x="' + (x - 15) + '" y="38" width="30" height="7" rx="3"/><rect class="lid" x="' + (x - 8) + '" y="34" width="16" height="5" rx="2"/></g>';
        });
        h += '<path class="rise" d="' + heartPath(48, 24, 5) + '"/><path class="rise" d="' + heartPath(72, 18, 4) + '" style="animation-delay:1.2s"/>';
        return h + '</svg>';
      case 'phone':
        return '<svg class="dwcc-art dwcc-phone" viewBox="26 8 68 104" width="94" height="144" aria-hidden="true"><g class="hold">' +
          '<rect class="case" x="36" y="12" width="48" height="96" rx="9"/><rect class="screen" x="40" y="20" width="40" height="80" rx="3"/>' +
          '<rect class="case" x="52" y="15" width="16" height="3" rx="1.5"/>' +
          '<rect class="in" x="43" y="28" width="26" height="11" rx="5"/><text class="msg" x="56" y="35.6">hey :)</text>' +
          '<g class="typing"><rect class="out" x="56" y="46" width="21" height="11" rx="5"/><circle class="dot d1" cx="61" cy="51.5" r="1.6"/><circle class="dot d2" cx="66.5" cy="51.5" r="1.6"/><circle class="dot d3" cx="72" cy="51.5" r="1.6"/></g>' +
          '<g class="sent"><rect class="out" x="56" y="46" width="21" height="15" rx="5"/><path class="heartmsg" d="' + heartPath(66.5, 53.5, 4.6) + '"/></g></g></svg>';
      case 'daisy':
        h = '<svg class="dwcc-art dwcc-daisy" viewBox="24 6 72 112" width="98" height="152" aria-hidden="true"><g class="sway">' +
          '<path class="stem" d="M60 116 Q56 84 60 52"/><ellipse class="leaf" cx="51" cy="90" rx="4.5" ry="12" transform="rotate(-40 51 90)"/><ellipse class="leaf" cx="69" cy="82" rx="4.5" ry="11" transform="rotate(40 69 82)"/>';
        for (i = 0; i < 14; i++) {
          var drop = (i === 3 || i === 7 || i === 11);
          h += '<g class="' + (drop ? 'drop' : '') + '" style="' + (drop ? 'animation-delay:' + ((i % 4) * 1.4).toFixed(1) + 's' : '') + '"><ellipse class="petal" cx="60" cy="24" rx="4.4" ry="12" transform="rotate(' + (i * (360 / 14)).toFixed(1) + ' 60 40)"/></g>';
        }
        h += '<circle class="disc" cx="60" cy="40" r="8"/><circle class="dimple" cx="57" cy="38" r="1.2"/><circle class="dimple" cx="62" cy="42" r="1.2"/><circle class="dimple" cx="63" cy="37" r="1"/></g>';
        return h + '</svg>';
      case 'tickets':
        h = '<svg class="dwcc-art dwcc-tickets" viewBox="12 14 104 86" width="150" height="124" aria-hidden="true"><g class="float">';
        [['t0', -14, 46, 54], ['t1', 10, 62, 66]].forEach(function (t) {
          h += '<g transform="rotate(' + t[1] + ' ' + t[2] + ' ' + t[3] + ')"><rect class="' + t[0] + '" x="' + (t[2] - 26) + '" y="' + (t[3] - 13) + '" width="52" height="26" rx="3"/>' +
            '<line class="perf" x1="' + (t[2] + 12) + '" y1="' + (t[3] - 11) + '" x2="' + (t[2] + 12) + '" y2="' + (t[3] + 11) + '"/>' +
            '<text class="adm" x="' + (t[2] - 7) + '" y="' + (t[3] + 2) + '">ADMIT ONE</text>' +
            '<polygon class="tstar" points="' + starPts(t[2] + 19, t[3], 4, 1.6, 5, 0) + '"/></g>';
        });
        h += '</g><path class="bucket" d="M84 70 H108 L104 100 H88 Z"/><path class="stripe" d="M90 70 L91.5 100 M96 70 V100 M102 70 L100.5 100"/>';
        [[88, 68], [94, 65], [100, 67], [106, 69], [97, 61]].forEach(function (k) { h += '<circle class="corn" cx="' + k[0] + '" cy="' + k[1] + '" r="3.6"/>'; });
        [[92, 0], [102, 0.7]].forEach(function (k) { h += '<circle class="pop" cx="' + k[0] + '" cy="62" r="3" style="animation-delay:' + k[1] + 's"/>'; });
        return h + '</svg>';
      case 'megaphone':
        h = '<svg class="dwcc-art dwcc-mega" viewBox="16 24 106 76" width="160" height="115" aria-hidden="true"><g class="shout">' +
          '<path class="grip" d="M44 70 L46 92 H55 L52 68 Z"/><rect class="mouth" x="20" y="56" width="12" height="16" rx="2"/>' +
          '<polygon class="cone" points="30,56 76,36 76,92 30,72"/><rect class="band" x="72" y="34" width="9" height="60" rx="2"/></g>';
        [0, 1, 2].forEach(function (k) {
          var r = 12 + k * 9;
          h += '<path class="wave" d="M' + (86 + k * 7) + ' ' + (64 - r) + ' Q' + (96 + k * 12) + ' 64 ' + (86 + k * 7) + ' ' + (64 + r) + '" style="animation-delay:' + (k * 0.25) + 's"/>';
        });
        return h + '</svg>';
      case 'capecat':
        return '<svg class="dwcc-art dwcc-pet" viewBox="14 14 92 112" width="120" height="146" aria-hidden="true">' +
          catFront({ fur: '#b5b5b5', dark: '#6a6a6a', cream: '#eeeeee', eye: '#8cc152', marks: true, whisker: '#dddddd',
            back: '<path class="cape" d="M42 80 Q20 108 22 124 H98 Q100 108 78 80 Z" fill="#d7263d"/>',
            under: '<path d="M39 56 Q49 47 60 53 Q71 47 81 56 Q77 63 68 61 Q60 58 52 61 Q43 63 39 56 Z" fill="#d7263d"/>',
            front: '<circle cx="54" cy="79" r="3" fill="#f2c14e"/><circle cx="66" cy="79" r="3" fill="#f2c14e"/>' }) +
          '<polygon class="tw" points="' + starPts(100, 30, 5, 1.4, 4, 0) + '"/></svg>';
      case 'podiumdog':
        return '<svg class="dwcc-art dwcc-pet" viewBox="16 8 92 140" width="104" height="158" aria-hidden="true">' +
          dogFront({ fur: '#8d99a6', ear: '#5d6875', ears: 'up', muzzle: '#ffffff', chest: '#ffffff', paw: '#ffffff', eye: '#3b7fc4', tongue: true,
            blaze: '<path d="M60 38 L66 52 Q76 56 74 62 Q60 74 46 62 Q44 56 54 52 Z" fill="#ffffff"/>',
            back: '<rect x="30" y="120" width="60" height="26" rx="2" fill="var(--a2)"/><text x="60" y="140" class="place">1</text>',
            front: '<path d="M53 78 L60 92 L67 78" stroke="var(--a3)" stroke-width="3" fill="none"/><circle class="pet-medal" cx="60" cy="96" r="6" fill="#e0b64a" stroke="#c9982f" stroke-width="1.4"/>' +
              '<polygon points="' + starPts(60, 96, 3.4, 1.4, 5, 0) + '" fill="#fff3c4"/>' }) +
          '<polygon class="tw" points="' + starPts(24, 24, 5, 1.4, 4, 0) + '"/><polygon class="tw" points="' + starPts(100, 34, 4, 1.2, 4, 0) + '" style="animation-delay:1s"/></svg>';
      case 'shield':
        return '<svg class="dwcc-art dwcc-shield" viewBox="14 10 92 100" width="120" height="130" aria-hidden="true"><g class="float">' +
          '<path class="outer" d="M60 18 L92 30 V56 Q92 86 60 102 Q28 86 28 56 V30 Z"/><path class="inner" d="M60 27 L84 36 V56 Q84 80 60 93 Q36 80 36 56 V36 Z"/>' +
          '<polygon class="emblem" points="' + starPts(60, 58, 14, 5.8, 5, 0) + '"/><path class="glint" d="M38 40 V56 Q38 70 46 80"/></g>' +
          '<polygon class="tw" points="' + starPts(100, 24, 5, 1.4, 4, 0) + '"/><polygon class="tw" points="' + starPts(20, 90, 4, 1.2, 4, 0) + '" style="animation-delay:1.2s"/></svg>';
      case 'lighthouse':
        return '<svg class="dwcc-art dwcc-lighthouse" viewBox="6 8 112 104" width="156" height="145" aria-hidden="true">' +
          '<g class="beams"><polygon class="beam" points="60,34 120,16 120,52"/><polygon class="beam" points="60,34 0,16 0,52"/></g>' +
          '<circle class="glow" cx="60" cy="34" r="12"/>' +
          '<polygon class="tower" points="51,42 69,42 76,100 44,100"/><polygon class="band" points="49.2,56 70.8,56 72,66 48,66"/><polygon class="band" points="46.8,78 73.2,78 74.4,88 45.6,88"/>' +
          '<rect class="lamp" x="51" y="28" width="18" height="14" rx="1.5"/><line class="frame" x1="57" y1="28" x2="57" y2="42"/><line class="frame" x1="63" y1="28" x2="63" y2="42"/>' +
          '<polygon class="roof" points="48,28 72,28 60,18"/><rect class="rail" x="48" y="41" width="24" height="3"/>' +
          '<path class="rock" d="M30 104 Q38 94 50 98 L76 98 Q88 92 94 104 Z"/>' +
          '<g class="sea"><path class="wave" d="M-20 106 q10 -5 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 V112 H-20 Z"/></g></svg>';
      case 'vinyl':
        h = '<svg class="dwcc-art dwcc-vinyl" viewBox="0 0 124 120" width="120" height="116" aria-hidden="true"><g class="disc">' +
          '<circle class="rec" cx="58" cy="62" r="46"/><circle class="groove" cx="58" cy="62" r="40"/><circle class="groove" cx="58" cy="62" r="33"/>' +
          '<circle class="groove" cx="58" cy="62" r="26"/><circle class="label" cx="58" cy="62" r="14"/><circle class="hole" cx="58" cy="62" r="2.5"/>' +
          '<path class="sheen" d="M28 40 A38 38 0 0 1 50 26"/></g>' +
          '<circle class="pivot" cx="108" cy="18" r="6"/><line class="arm" x1="108" y1="18" x2="96" y2="64"/>' +
          '<rect class="head" x="91" y="62" width="10" height="7" rx="1.5" transform="rotate(14 96 65)"/>';
        [[18, 30, 0], [100, 92, 1.4]].forEach(function (n) {
          h += '<g class="note" style="animation-delay:' + n[2] + 's"><ellipse cx="' + n[0] + '" cy="' + n[1] + '" rx="4" ry="3" transform="rotate(-20 ' + n[0] + ' ' + n[1] + ')"/>' +
            '<line x1="' + (n[0] + 3.6) + '" y1="' + n[1] + '" x2="' + (n[0] + 3.6) + '" y2="' + (n[1] - 14) + '"/></g>';
        });
        return h + '</svg>';
      case 'peaks':
        h = '<svg class="dwcc-art dwcc-peaks" viewBox="0 0 120 104" width="128" height="111" aria-hidden="true">' +
          '<circle class="moon" cx="24" cy="28" r="9"/>' +
          '<polygon class="far" points="4,100 46,40 88,100"/><polygon class="near" points="36,100 76,28 116,100"/>' +
          '<polygon class="cap" points="46,40 39,52 44,49 46,54 49,49 54,52"/><polygon class="cap" points="76,28 67,44 72,41 76,47 80,41 85,44"/>' +
          '<line class="pole" x1="76" y1="28" x2="76" y2="10"/><polygon class="flag" points="76,10 92,14 76,19"/>';
        [[100, 22, 0], [58, 14, 0.9], [10, 56, 1.8]].forEach(function (p) {
          h += '<polygon class="tw" points="' + starPts(p[0], p[1], 4, 1.2, 4, 0) + '" style="animation-delay:' + p[2] + 's"/>';
        });
        return h + '</svg>';
      case 'santacat':
        return '<svg class="dwcc-art dwcc-pet" viewBox="14 6 92 120" width="118" height="154" aria-hidden="true">' +
          catFront({ fur: '#e8964a', dark: '#b8652a', cream: '#fbe7d0', eye: '#5aa469', marks: true, whisker: '#f3d9bf', ear: '#f4b7a0',
            top: '<path d="M41 40 Q46 12 72 10 Q92 10 98 30 L91 33 Q86 22 77 22 Q79 31 79 40 Z" fill="#d7263d"/>' +
              '<rect x="37" y="35" width="46" height="9" rx="4.5" fill="#ffffff"/><circle cx="95" cy="34" r="5" fill="#ffffff"/>',
            front: '<rect x="50" y="102" width="20" height="16" rx="2" fill="#2f7d4f"/><rect x="58" y="102" width="4" height="16" fill="#f2c14e"/>' +
              '<rect x="50" y="108" width="20" height="4" fill="#f2c14e"/><path d="M60 102 Q53 95 55 100 Q57 103 60 102 Q67 95 65 100 Q63 103 60 102 Z" fill="#f2c14e"/>' }) +
          '<polygon class="tw" points="' + starPts(24, 24, 5, 1.4, 4, 0) + '"/><polygon class="tw" points="' + starPts(102, 70, 4, 1.2, 4, 0) + '" style="animation-delay:1.1s"/></svg>';
      case 'reindog':
        return '<svg class="dwcc-art dwcc-pet" viewBox="14 6 92 120" width="118" height="154" aria-hidden="true">' +
          dogFront({ fur: '#c98a4b', ear: '#6b4226', muzzle: '#ffffff', chest: '#ffffff', paw: '#ffffff', tongue: true,
            blaze: '<path d="M57 36 Q60 34 63 36 L65 60 H55 Z" fill="#ffffff"/>',
            top: '<path d="M51 38 L44 20 M46 26 L37 22 M45 23 L49 14 M69 38 L76 20 M74 26 L83 22 M75 23 L71 14" stroke="#8a5a3b" stroke-width="3.4" stroke-linecap="round" fill="none"/>' +
              '<ellipse class="rudolph" cx="60" cy="62" rx="5" ry="3.8" fill="#e5414f"/><circle cx="58.4" cy="60.9" r="1.1" fill="#ffffff" opacity="0.8"/>',
            front: '<path d="M42 78 Q60 88 78 78 L78 85 Q60 95 42 85 Z" fill="#d7263d"/><path d="M68 86 L74 104 L66 104 L63 88 Z" fill="#d7263d"/>' +
              '<path d="M66 100 H74 M65 96 H73" stroke="#ffffff" stroke-width="1.4"/>' }) +
          '<polygon class="tw" points="' + starPts(26, 30, 5, 1.4, 4, 0) + '"/><polygon class="tw" points="' + starPts(100, 64, 4, 1.2, 4, 0) + '" style="animation-delay:1.2s"/></svg>';
      case 'stocking':
        h = '<svg class="dwcc-art dwcc-stocking" viewBox="14 -2 80 122" width="102" height="156" aria-hidden="true"><g class="hang">' +
          '<line class="cord" x1="60" y1="0" x2="60" y2="18"/>' +
          '<path class="cane" d="M68 34 V10 Q68 3 75 3 Q82 3 82 10"/>' +
          '<path class="cane-s" d="M68 30 L68 26 M68 20 L68 16 M68 11 L70 6 M76 3 L80 6"/>' +
          '<path class="sock" d="M40 34 H80 V80 Q80 94 66 102 L44 114 Q30 120 25 109 Q21 99 33 92 L40 87 Z"/>' +
          '<path class="heel" d="M25 109 Q21 99 33 92 L38 98 Q32 104 34 112 Q29 113 25 109 Z"/>';
        [[50, 52], [70, 60], [56, 76], [44, 96], [68, 84]].forEach(function (p, k) {
          h += '<circle class="dot" cx="' + p[0] + '" cy="' + p[1] + '" r="2.4" style="animation-delay:' + (k * 0.5) + 's"/>';
        });
        h += '<rect class="cuff" x="36" y="18" width="48" height="18" rx="4"/>';
        if (d.word) h += '<text class="word" x="60" y="31.5">' + esc(d.word) + '</text>';
        return h + '</g></svg>';
      case 'pudding':
        h = '<svg class="dwcc-art dwcc-pudding" viewBox="10 0 100 120" width="124" height="149" aria-hidden="true">';
        [48, 60, 72].forEach(function (x, k) {
          h += '<path class="steam" d="M' + x + ' 32 q-5 -6 0 -12 q5 -6 0 -12" style="animation-delay:' + (k * 0.8) + 's"/>';
        });
        h += '<ellipse class="plate" cx="60" cy="110" rx="46" ry="6"/>' +
          '<path class="pud" d="M22 106 Q20 54 60 52 Q100 54 98 106 Z"/>';
        [[36, 88], [50, 96], [66, 90], [82, 96], [44, 80], [76, 82], [58, 100]].forEach(function (p) {
          h += '<circle class="fruit" cx="' + p[0] + '" cy="' + p[1] + '" r="1.8"/>';
        });
        h += '<path class="icing" d="M27 74 Q30 55 60 54 Q90 55 93 74 Q88 81 84 72 Q79 84 72 73 Q66 86 60 74 Q54 84 48 73 Q42 82 37 72 Q32 80 27 74 Z"/>' +
          '<ellipse class="holly" cx="49" cy="50" rx="11" ry="5" transform="rotate(-24 49 50)"/>' +
          '<ellipse class="holly" cx="71" cy="50" rx="11" ry="5" transform="rotate(24 71 50)"/>';
        [[56, 51, 0], [64, 51, 0.6], [60, 45, 1.2]].forEach(function (p) {
          h += '<circle class="berry" cx="' + p[0] + '" cy="' + p[1] + '" r="3.6" style="animation-delay:' + p[2] + 's"/>';
        });
        return h + '</svg>';
      case 'gingerbread':
        return '<svg class="dwcc-art dwcc-ginger" viewBox="14 8 92 116" width="112" height="141" aria-hidden="true"><g class="bob">' +
          '<line class="limb" x1="36" y1="62" x2="60" y2="62"/>' +
          '<g class="wave"><line class="limb" x1="60" y1="62" x2="88" y2="50"/><path class="ice" d="M82 47 l2 4 l2 -5 l2 4"/></g>' +
          '<line class="limb" x1="53" y1="86" x2="44" y2="112"/><line class="limb" x1="67" y1="86" x2="76" y2="112"/>' +
          '<ellipse class="body" cx="60" cy="74" rx="17" ry="20"/><circle class="body" cx="60" cy="38" r="15"/>' +
          '<path class="ice" d="M33 58 l2 4 l2 -5 l2 4 M38 106 l2 4 l2 -4 l2 4 M74 106 l2 4 l2 -4 l2 4"/>' +
          '<circle class="eye" cx="54" cy="35" r="2.3"/><circle class="eye" cx="66" cy="35" r="2.3"/>' +
          '<path class="smile" d="M53 42 Q60 49 67 42"/>' +
          '<path class="bow" d="M60 55 L51 50 V60 Z M60 55 L69 50 V60 Z"/><circle class="bow" cx="60" cy="55" r="2.6"/>' +
          '<circle class="btn b0" cx="60" cy="67" r="3"/><circle class="btn b1" cx="60" cy="76" r="3"/><circle class="btn b2" cx="60" cy="85" r="3"/>' +
          '</g><polygon class="tw" points="' + starPts(24, 30, 5, 1.4, 4, 0) + '"/><polygon class="tw" points="' + starPts(100, 92, 4, 1.2, 4, 0) + '" style="animation-delay:1s"/></svg>';
      case 'poinsettia':
        h = '<svg class="dwcc-art dwcc-poinsettia" viewBox="0 0 120 124" width="128" height="132" aria-hidden="true"><g class="sway">';
        for (i = 0; i < 6; i++) h += '<ellipse class="leaf" cx="60" cy="22" rx="9" ry="22" transform="rotate(' + (i * 60 + 30) + ' 60 62)"/>';
        for (i = 0; i < 6; i++) h += '<g class="open" style="animation-delay:' + (i * 0.12) + 's"><ellipse class="petal" cx="60" cy="34" rx="10" ry="26" transform="rotate(' + (i * 60) + ' 60 62)"/></g>';
        for (i = 0; i < 6; i++) h += '<ellipse class="inner" cx="60" cy="46" rx="6" ry="15" transform="rotate(' + (i * 60 + 30) + ' 60 62)"/>';
        [[60, 58], [56, 64], [64, 64], [60, 66], [55, 59], [65, 59]].forEach(function (p, k) {
          h += '<circle class="seed" cx="' + p[0] + '" cy="' + p[1] + '" r="2.4" style="animation-delay:' + (k * 0.4) + 's"/>';
        });
        return h + '</g></svg>';
      case 'heartbauble':
        h = '<svg class="dwcc-art dwcc-hbauble" viewBox="10 0 100 128" width="124" height="159" aria-hidden="true"><g class="hang">' +
          '<line class="cord" x1="60" y1="0" x2="60" y2="58"/><rect class="cap" x="53" y="55" width="14" height="10" rx="1.5"/>' +
          '<path class="ball" d="' + heartPath(60, 82, 40) + '"/>' +
          '<ellipse class="shine" cx="38" cy="72" rx="6" ry="11" transform="rotate(30 38 72)"/>' +
          '<path class="band" d="M26 100 Q60 112 94 100"/>';
        if (d.word) h += '<text class="word" x="60" y="92">' + esc(d.word) + '</text>';
        h += '</g>';
        [[18, 30, 0], [102, 40, 0.8], [96, 104, 1.6], [22, 96, 2.2]].forEach(function (p) {
          h += '<polygon class="tw" points="' + starPts(p[0], p[1], 5, 1.4, 4, 0) + '" style="animation-delay:' + p[2] + 's"/>';
        });
        return h + '</svg>';
      case 'cracker':
        h = '<svg class="dwcc-art dwcc-cracker" viewBox="0 10 120 100" width="150" height="125" aria-hidden="true">' +
          '<g class="crown"><polygon points="44,52 48,36 54,46 60,32 66,46 72,36 76,52"/></g>' +
          '<polygon class="bang" points="' + starPts(60, 70, 18, 7, 8, 0) + '"/>' +
          '<g class="half l"><polygon class="end" points="6,58 22,64 22,76 6,82"/><rect class="tube" x="22" y="60" width="36" height="20" rx="3"/>' +
          '<rect class="band" x="22" y="60" width="6" height="20"/><rect class="band" x="44" y="60" width="4" height="20"/></g>' +
          '<g class="half r"><polygon class="end" points="114,58 98,64 98,76 114,82"/><rect class="tube" x="62" y="60" width="36" height="20" rx="3"/>' +
          '<rect class="band" x="92" y="60" width="6" height="20"/><rect class="band" x="72" y="60" width="4" height="20"/></g>';
        [['#f2c14e', '-30px', '-24px', '120deg'], ['#ffffff', '28px', '-28px', '-90deg'], ['#e5414f', '-22px', '18px', '60deg'], ['#8fe0d6', '26px', '20px', '-140deg'], ['#f2c14e', '0px', '-34px', '200deg']].forEach(function (c, k) {
          h += '<rect class="bit" x="58" y="68" width="4" height="7" rx="1" fill="' + c[0] + '" style="--tx:' + c[1] + ';--ty:' + c[2] + ';--r:' + c[3] + ';animation-delay:' + (k * 0.05) + 's"/>';
        });
        return h + '</svg>';
      case 'lightscat':
        h = '<svg class="dwcc-art dwcc-pet dwcc-lightscat" viewBox="14 14 92 112" width="118" height="144" aria-hidden="true">' +
          catFront({ fur: '#f4f1ec', dark: '#d9d2c7', cream: '#ffffff', eye: '#4fa3d1', ear: '#f4b7a0', whisker: '#c9c1b5', paw: '#ffffff',
            top: '<path class="wire" d="M38 34 Q48 46 58 38 Q66 32 74 40"/>',
            front: '<path class="wire" d="M28 92 Q46 80 62 88 Q78 96 94 84 M32 112 Q50 100 66 108 Q80 114 92 104"/>' });
        [[42, 40, 0], [58, 38, 1], [72, 39, 2], [34, 88, 3], [50, 84, 0], [66, 90, 1], [84, 90, 2], [40, 106, 3], [58, 104, 0], [76, 110, 1], [90, 103, 2]].forEach(function (p, k) {
          h += '<ellipse class="bulb c' + p[2] + '" cx="' + p[0] + '" cy="' + (p[1] + 3) + '" rx="2.6" ry="3.6" style="animation-delay:' + (k * 0.27).toFixed(2) + 's"/>';
        });
        return h + '</svg>';
      case 'wcrobin':
        return '<svg class="dwcc-art dwcc-wc dwcc-wcrobin" viewBox="4 22 116 80" width="180" height="124" aria-hidden="true">' +
          wc('<path d="M6 94 Q50 82 114 72" stroke="#7a5a3e" stroke-width="5" fill="none" opacity="0.75"/>' +
            '<path d="M14 89 Q50 79 108 70" stroke="#a9c0d3" stroke-width="3" fill="none" opacity="0.7"/>' +
            '<ellipse cx="96" cy="58" rx="11" ry="5" fill="#2f7d4f" opacity="0.72" transform="rotate(-30 96 58)"/>' +
            '<ellipse cx="108" cy="62" rx="10" ry="4.5" fill="#5f9e5c" opacity="0.72" transform="rotate(20 108 62)"/>' +
            '<circle cx="101" cy="64" r="3.6" fill="#c8102e" opacity="0.85"/><circle cx="106" cy="68" r="3.4" fill="#c8102e" opacity="0.85"/>') +
          '<g class="hop">' +
          wc('<ellipse cx="58" cy="62" rx="26" ry="22" fill="#a6714a" opacity="0.72"/><ellipse cx="54" cy="69" rx="17" ry="15" fill="#e2552f" opacity="0.82"/>' +
            '<circle cx="44" cy="47" r="13" fill="#a6714a" opacity="0.72"/><ellipse cx="57" cy="79" rx="14" ry="8" fill="#efe3cf" opacity="0.8"/>' +
            '<path d="M80 58 L100 50 L95 64 Z" fill="#7a5a3e" opacity="0.72"/>') +
          ink('<path d="M32 49 Q34 35 46 34 Q56 35 58 45 Q70 41 81 55 L100 50 L95 64 Q84 85 62 85 Q40 85 34 69 Q30 59 32 49"/>' +
            '<path d="M32 49 L25 51 L32 53"/><circle cx="42" cy="45" r="1.6" class="dot"/><path d="M52 85 L50 92 M62 85 L62 92"/>') +
          '</g></svg>';
      case 'wccar':
        h = '<svg class="dwcc-art dwcc-wc dwcc-wccar" viewBox="0 20 140 90" width="176" height="113" aria-hidden="true">' +
          wc('<ellipse cx="70" cy="98" rx="66" ry="8" fill="#b9cbdc" opacity="0.6"/>');
        [0, 1, 2].forEach(function (k) { h += '<circle class="puff" cx="8" cy="84" r="' + (3 + k) + '" style="animation-delay:' + (k * 0.5) + 's"/>'; });
        h += '<g class="bob">' +
          wc('<path d="M28 40 Q62 24 124 36 Q66 48 28 40 Z" fill="#2f7d4f" opacity="0.8"/><path d="M40 39 Q70 30 118 36 Q70 42 40 39 Z" fill="#1f5a3a" opacity="0.6"/>' +
            '<rect x="20" y="37" width="10" height="5" rx="1.5" fill="#7a5a3e" opacity="0.8"/>' +
            '<path d="M14 82 Q14 66 28 64 L40 50 Q44 46 52 46 H88 Q96 46 100 52 L110 64 Q126 66 126 82 Z" fill="#c8102e" opacity="0.78"/>' +
            '<path d="M45 62 L51 52 H67 V62 Z M73 52 H87 L95 62 H73 Z" fill="#bcd6e8" opacity="0.85"/>' +
            '<circle cx="38" cy="84" r="10" fill="#2b2b2b" opacity="0.85"/><circle cx="102" cy="84" r="10" fill="#2b2b2b" opacity="0.85"/>') +
          ink('<path d="M14 82 Q14 66 28 64 L40 50 Q44 46 52 46 H88 Q96 46 100 52 L110 64 Q126 66 126 82 Z"/>' +
            '<path d="M48 46 L44 38 M70 46 V34 M94 46 L98 37 M16 72 H22 M118 72 H126"/>') +
          '<g class="spin" style="transform-origin:38px 84px"><path class="hub" d="M38 78 V90 M32 84 H44"/></g>' +
          '<g class="spin" style="transform-origin:102px 84px"><path class="hub" d="M102 78 V90 M96 84 H108"/></g>' +
          '</g>';
        return h + '</svg>';
      case 'wcholly':
        h = '<svg class="dwcc-art dwcc-wc dwcc-wcholly" viewBox="0 0 120 120" width="140" height="140" aria-hidden="true"><g class="sway">';
        var leaves = [[-140, '#2f7d4f'], [-40, '#3d8a55'], [95, '#2f6b48']];
        h += wc(leaves.map(function (l) { return '<path d="' + hollyLeaf() + '" fill="' + l[1] + '" opacity="0.78" transform="translate(60 62) rotate(' + l[0] + ')"/>'; }).join('') +
          leaves.map(function (l) { return '<path d="M8 0 Q26 4 44 0" stroke="#9ccf8f" stroke-width="2.2" fill="none" opacity="0.5" transform="translate(60 62) rotate(' + l[0] + ')"/>'; }).join('') +
          '<circle cx="54" cy="58" r="7" fill="#c8102e" opacity="0.85"/><circle cx="66" cy="57" r="6.5" fill="#c8102e" opacity="0.85"/><circle cx="60" cy="68" r="7" fill="#b00d26" opacity="0.85"/>');
        h += ink('<circle cx="54" cy="58" r="7"/><circle cx="66" cy="57" r="6.5"/><circle cx="60" cy="68" r="7"/>' + leaves.map(function (l) { return '<path d="M16 0 H44" transform="translate(60 62) rotate(' + l[0] + ')"/>'; }).join(''));
        [[52, 55, 0], [64, 54, 0.8], [58, 65, 1.6]].forEach(function (p) { h += '<circle class="gleam" cx="' + p[0] + '" cy="' + p[1] + '" r="1.6" style="animation-delay:' + p[2] + 's"/>'; });
        return h + '</g></svg>';
      case 'wcforest':
        h = '<svg class="dwcc-art dwcc-wc dwcc-wcforest" viewBox="0 6 130 110" width="156" height="132" aria-hidden="true">' +
          wc('<ellipse cx="65" cy="62" rx="60" ry="48" fill="#c9dcec" opacity="0.5"/>' +
            '<circle cx="100" cy="28" r="8" fill="#f2d27a" opacity="0.85"/>' +
            '<path d="M6 96 Q40 80 70 90 Q100 80 124 92 L124 106 H6 Z" fill="#dfe8f0" opacity="0.9"/>' +
            pine(30, 92, 46, 34) + pine(62, 94, 62, 42) + pine(104, 98, 34, 26) +
            '<rect x="78" y="84" width="20" height="14" fill="#a6714a" opacity="0.75"/><path d="M75 85 L88 74 L101 85 Z" fill="#7a3b2e" opacity="0.75"/>' +
            '<path d="M76 84 L88 74 L100 84" stroke="#ffffff" stroke-width="2.4" fill="none" opacity="0.9"/>') +
          ink('<path d="M30 92 V98 M62 94 V102 M104 98 V102"/><path d="M78 84 V98 H98 V84"/>') +
          '<rect class="glow" x="85" y="87" width="6" height="6" rx="0.8"/>';
        [[18, 30, 0], [48, 20, 1.1], [114, 50, 2]].forEach(function (p) { h += '<polygon class="star" points="' + starPts(p[0], p[1], 3.6, 1.2, 4, 0) + '" style="animation-delay:' + p[2] + 's"/>'; });
        return h + '</svg>';
      case 'jumpercat':
        return '<svg class="dwcc-art dwcc-pet" viewBox="14 14 92 112" width="118" height="144" aria-hidden="true">' +
          catFront({ fur: '#8e959c', dark: '#6f767d', cream: '#b8bec4', eye: '#e0912f', ear: '#d9a4a4', whisker: '#d6dadd', paw: '#8e959c', tail: '#8e959c',
            face: '<path d="M46.5 51.5 H55.5 M64.5 51.5 H73.5" stroke="#8e959c" stroke-width="5" stroke-linecap="round"/>',
            front: '<path d="M35 94 Q35 78 60 78 Q85 78 85 94 L85 112 Q60 118 35 112 Z" fill="#c8102e"/>' +
              '<path d="M44 80 Q60 88 76 80" stroke="#f4f1ec" stroke-width="4" fill="none"/>' +
              '<path d="M36 98 L42 93 L48 98 L54 93 L60 98 L66 93 L72 98 L78 93 L84 98" stroke="#ffffff" stroke-width="2.2" fill="none"/>' +
              '<path d="M60 102 V112 M55 107 H65 M56.5 103.5 L63.5 110.5 M63.5 103.5 L56.5 110.5" stroke="#ffffff" stroke-width="1.6"/>' +
              '<rect x="35" y="110" width="50" height="4" fill="#9e0c24"/>' }) +
          '<polygon class="tw" points="' + starPts(24, 30, 5, 1.4, 4, 0) + '"/><polygon class="tw" points="' + starPts(100, 70, 4, 1.2, 4, 0) + '" style="animation-delay:1.1s"/></svg>';
      case 'labgift':
        return '<svg class="dwcc-art dwcc-pet" viewBox="16 18 90 108" width="120" height="144" aria-hidden="true">' +
          dogFront({ fur: '#6b4226', ear: '#4e2f1a', muzzle: '#8a5a3b', chest: '#7a4c2e', paw: '#7a4c2e',
            top: '<g transform="rotate(-6 60 72)"><rect x="49" y="66" width="22" height="14" rx="1.5" fill="#2f7d4f"/><rect x="58" y="66" width="4" height="14" fill="#f2c14e"/>' +
              '<rect x="49" y="71" width="22" height="3.5" fill="#f2c14e"/><path d="M60 66 Q52 58 54 64 Q56 68 60 66 Q68 58 66 64 Q64 68 60 66 Z" fill="#f2c14e"/></g>' }) +
          '<polygon class="tw" points="' + starPts(26, 30, 5, 1.4, 4, 0) + '"/><polygon class="tw" points="' + starPts(98, 60, 4, 1.2, 4, 0) + '" style="animation-delay:1.2s"/></svg>';
      case 'turkey':
        h = '<svg class="dwcc-art dwcc-turkey" viewBox="0 6 120 104" width="144" height="125" aria-hidden="true">';
        [46, 60, 74].forEach(function (x, k) { h += '<path class="steam" d="M' + x + ' 40 q-5 -6 0 -12 q5 -6 0 -12" style="animation-delay:' + (k * 0.8) + 's"/>'; });
        h += '<ellipse class="platter" cx="60" cy="92" rx="54" ry="13"/><ellipse class="platter-in" cx="60" cy="90" rx="44" ry="9"/>';
        [[14, 88], [22, 96], [98, 96], [106, 88], [30, 100], [90, 100]].forEach(function (p) { h += '<circle class="herb" cx="' + p[0] + '" cy="' + p[1] + '" r="4"/>'; });
        [[1, 30], [-1, 90]].forEach(function (s) {
          var x = s[1];
          h += '<line class="bone" x1="' + x + '" y1="66" x2="' + (x - s[0] * 14) + '" y2="48"/>' +
            '<path class="frill" d="M' + (x - s[0] * 14 - 5) + ' 47 l2 -5 l2 4 l2 -5 l2 4 l2 -4 v6 z"/>' +
            '<ellipse class="leg" cx="' + x + '" cy="70" rx="14" ry="9" transform="rotate(' + (s[0] * -35) + ' ' + x + ' 70)"/>';
        });
        h += '<path class="bird" d="M24 88 Q20 54 60 50 Q100 54 96 88 Z"/><ellipse class="shine" cx="50" cy="64" rx="18" ry="7"/>' +
          '<path class="sprig" d="M60 52 L54 40 M57 46 L52 44 M58 48 L62 42 M55 43 L58 38"/>';
        return h + '</svg>';
      case 'armchair':
        h = '<svg class="dwcc-art dwcc-armchair" viewBox="4 0 112 124" width="124" height="137" aria-hidden="true">' +
          '<path class="wing" d="M26 50 Q18 50 18 62 V96 H30 Z M94 50 Q102 50 102 62 V96 H90 Z"/>' +
          '<path class="back" d="M30 96 V42 Q30 24 60 24 Q90 24 90 42 V96 Z"/>';
        [[46, 40], [60, 36], [74, 40], [46, 56], [60, 54], [74, 56]].forEach(function (p) { h += '<circle class="tuft" cx="' + p[0] + '" cy="' + p[1] + '" r="1.6"/>'; });
        h += '<rect class="seat" x="32" y="74" width="56" height="16" rx="4"/>' +
          '<rect class="arm" x="18" y="66" width="18" height="34" rx="7"/><rect class="arm" x="84" y="66" width="18" height="34" rx="7"/>' +
          '<rect class="base" x="22" y="96" width="76" height="8" rx="2"/><rect class="foot" x="26" y="104" width="5" height="7"/><rect class="foot" x="89" y="104" width="5" height="7"/>' +
          '<g transform="rotate(-12 93 64)"><rect class="remote" x="88" y="56" width="10" height="20" rx="2"/><circle class="rbtn" cx="93" cy="61" r="1.6"/><circle class="rbtn2" cx="93" cy="67" r="1.2"/><circle class="rbtn2" cx="93" cy="71" r="1.2"/></g>' +
          '<ellipse class="slipper" cx="44" cy="116" rx="11" ry="5"/><ellipse class="slipper" cx="74" cy="117" rx="11" ry="5"/>' +
          '<path class="cuff" d="M38 114 Q44 110 50 114 M68 115 Q74 111 80 115"/>' +
          '<g class="crown"><polygon points="46,24 49,10 55,18 60,6 65,18 71,10 74,24"/></g>';
        [[14, 20, 0], [106, 26, 0.9], [104, 84, 1.8]].forEach(function (p) { h += '<polygon class="tw" points="' + starPts(p[0], p[1], 4.5, 1.3, 4, 0) + '" style="animation-delay:' + p[2] + 's"/>'; });
        return h + '</svg>';
      case 'toolcane':
        h = '<svg class="dwcc-art dwcc-toolcane" viewBox="0 0 120 120" width="136" height="136" aria-hidden="true"><g class="wob">' +
          '<g transform="rotate(42 60 60)"><path class="wrench" d="M47 30 Q46 16 54 14 L54 24 H66 V14 Q74 16 73 30 Q72 40 65 42 V96 Q65 101 60 101 Q55 101 55 96 V42 Q48 40 47 30 Z"/>' +
          '<path class="shine" d="M58 46 V92"/></g>' +
          '<g transform="rotate(-42 60 60)"><path class="cane" d="M60 104 V34 Q60 18 74 18 Q88 18 88 32"/><path class="cane-s" d="M60 104 V34 Q60 18 74 18 Q88 18 88 32"/></g>' +
          '<path class="bow" d="M60 62 Q46 50 46 60 Q46 70 60 62 Q74 50 74 60 Q74 70 60 62 Z M60 62 L52 76 M60 62 L68 76"/><circle class="knot" cx="60" cy="62" r="3.4"/>' +
          '</g>';
        [[16, 24, 0], [104, 20, 0.8], [106, 98, 1.6], [14, 96, 2.2]].forEach(function (p) { h += '<polygon class="tw" points="' + starPts(p[0], p[1], 5, 1.4, 4, 0) + '" style="animation-delay:' + p[2] + 's"/>'; });
        return h + '</svg>';
      case 'socks':
        h = '<svg class="dwcc-art dwcc-socks" viewBox="0 8 130 104" width="152" height="122" aria-hidden="true">' +
          '<path class="line" d="M2 22 Q65 36 128 22"/>';
        [[34, 26, 1, 'red', 0], [98, 26, -1, 'green', -1.4]].forEach(function (s) {
          var x = s[0], y = s[1], m = s[2];
          h += '<g class="hang" style="transform-origin:' + x + 'px ' + y + 'px;animation-delay:' + s[4] + 's"><g transform="translate(' + x + ' ' + y + ') scale(' + m + ' 1)">' +
            '<path class="sock ' + s[3] + '" d="M-10 0 H10 V34 Q10 42 18 46 L27 50 Q36 56 30 63 Q24 70 12 63 L-4 54 Q-10 50 -10 42 Z"/>' +
            '<rect class="cuff" x="-10" y="0" width="20" height="9"/>' +
            (s[3] === 'red' ? '<rect class="stripe" x="-10" y="16" width="20" height="4"/><rect class="stripe" x="-10" y="27" width="20" height="4"/>'
              : '<circle class="flake" cx="0" cy="22" r="2"/><circle class="flake" cx="-3" cy="36" r="1.6"/><circle class="flake" cx="14" cy="52" r="1.8"/><path class="toe" d="M24 49 Q36 56 30 63 Q26 67 20 64 Z"/>') +
            '</g><rect class="peg" x="' + (x - 2.5) + '" y="' + (y - 7) + '" width="5" height="11" rx="1"/></g>';
        });
        return h + '</svg>';
      case 'trophy':
        h = '<svg class="dwcc-art dwcc-trophy" viewBox="0 0 120 108" width="118" height="106" aria-hidden="true"><g class="float">' +
          '<path class="ear" d="M38 32 H28 Q22 32 22 40 Q22 54 40 58"/><path class="ear" d="M82 32 H92 Q98 32 98 40 Q98 54 80 58"/>' +
          '<path class="gold" d="M36 24 H84 V44 Q84 70 60 74 Q36 70 36 44 Z"/>' +
          '<rect class="gold" x="55" y="73" width="10" height="13"/><rect class="gold" x="42" y="85" width="36" height="8" rx="2"/>' +
          '<rect class="plinth" x="36" y="93" width="48" height="11" rx="2"/>' +
          '<polygon class="badge" points="' + starPts(60, 46, 10, 4.2, 5, 0) + '"/>' +
          '<path class="gleam" d="M43 30 V46 Q43 60 52 66"/></g>';
        [[14, 22, 0], [106, 18, 0.8], [104, 70, 1.6], [16, 76, 2.2]].forEach(function (p) {
          h += '<polygon class="tw" points="' + starPts(p[0], p[1], 5, 1.4, 4, 0) + '" style="animation-delay:' + p[2] + 's"/>';
        });
        return h + '</svg>';
    }
    return '';
  }

  // Rosette petals around (x, y).
  function rosettePetals(x, y) {
    var out = '';
    for (var k = 0; k < 10; k++) {
      var a = k * 36 * Math.PI / 180;
      out += '<circle class="petal" cx="' + (x + Math.cos(a) * 7).toFixed(1) + '" cy="' + (y + Math.sin(a) * 7).toFixed(1) + '" r="4"/>';
    }
    return out;
  }

  // Heart centred on (x, y) with size z.
  function heartPath(x, y, z) {
    return 'M' + x + ' ' + (y + z * 0.9) + ' C' + (x - z * 1.4) + ' ' + (y + z * 0.1) + ' ' + (x - z * 0.9) + ' ' + (y - z * 1.1) + ' ' + x + ' ' + (y - z * 0.4) +
      ' C' + (x + z * 0.9) + ' ' + (y - z * 1.1) + ' ' + (x + z * 1.4) + ' ' + (y + z * 0.1) + ' ' + x + ' ' + (y + z * 0.9) + ' Z';
  }

  // A front-facing sitting cat. o: fur, dark, cream, eye, ear, extras (front, top, face).
  function catFront(o) {
    var f = o.fur, d = o.dark || o.fur, c = o.cream, e = o.eye;
    var h = '<path class="pet-tail cat" d="M82 112 Q104 112 100 90" stroke="' + (o.tail || f) + '"/>' + (o.back || '') +
      '<ellipse cx="60" cy="98" rx="25" ry="22" fill="' + f + '"/><ellipse cx="60" cy="102" rx="12" ry="15" fill="' + c + '"/>' +
      '<ellipse cx="49" cy="119" rx="7.5" ry="4.5" fill="' + (o.paw || c) + '"/><ellipse cx="71" cy="119" rx="7.5" ry="4.5" fill="' + (o.paw || c) + '"/>' +
      '<g class="pet-nod"><polygon points="39,50 38,26 56,40" fill="' + (o.earc || f) + '"/><polygon points="81,50 82,26 64,40" fill="' + (o.earc || f) + '"/>' +
      '<polygon points="42,44 41,32 51,40" fill="' + (o.ear || '#f4a7c0') + '"/><polygon points="78,44 79,32 69,40" fill="' + (o.ear || '#f4a7c0') + '"/>' +
      '<circle cx="60" cy="58" r="22" fill="' + f + '"/>' + (o.marks ? '<path d="M54 40 L56 47 M60 38 L60 46 M66 40 L64 47" stroke="' + d + '" stroke-width="2.4" stroke-linecap="round" fill="none"/>' : '') +
      '<ellipse cx="60" cy="67" rx="11" ry="8" fill="' + c + '"/>' + (o.under || '') +
      '<g class="pet-blink"><ellipse cx="51" cy="56" rx="4" ry="4.8" fill="' + e + '"/><ellipse cx="51" cy="56" rx="1.6" ry="3.6" fill="#161616"/><circle cx="52.4" cy="54.2" r="1" fill="#ffffff"/></g>' +
      '<g class="pet-blink"><ellipse cx="69" cy="56" rx="4" ry="4.8" fill="' + e + '"/><ellipse cx="69" cy="56" rx="1.6" ry="3.6" fill="#161616"/><circle cx="70.4" cy="54.2" r="1" fill="#ffffff"/></g>' +
      (o.face || '') +
      '<polygon points="57.5,63.6 62.5,63.6 60,66.2" fill="#f08aa0"/><path d="M60 66.2 Q57 70 54.5 68.5 M60 66.2 Q63 70 65.5 68.5" stroke="#4a3a33" stroke-width="1.3" fill="none" stroke-linecap="round"/>' +
      '<path d="M47 66 L31 63 M47 69 L31 71 M73 66 L89 63 M73 69 L89 71" stroke="' + (o.whisker || '#9a8f88') + '" stroke-width="1.1" fill="none"/>' + (o.top || '') + '</g>';
    return h + (o.front || '');
  }
  // A front-facing sitting dog. o: fur, ear, muzzle, patch, ears ('flop' or 'up'), extras.
  function dogFront(o) {
    var f = o.fur, m = o.muzzle, er = o.ear || f;
    var ears = o.ears === 'up'
      ? '<polygon points="40,46 42,22 55,38" fill="' + er + '"/><polygon points="80,46 78,22 65,38" fill="' + er + '"/><polygon points="43,40 44,28 51,37" fill="#f4b7a0"/><polygon points="77,40 76,28 69,37" fill="#f4b7a0"/>'
      : '<g class="pet-ear l"><ellipse cx="40" cy="58" rx="8" ry="15" transform="rotate(16 40 58)" fill="' + er + '"/></g><g class="pet-ear r"><ellipse cx="80" cy="58" rx="8" ry="15" transform="rotate(-16 80 58)" fill="' + er + '"/></g>';
    var h = '<path class="pet-tail dog" d="M80 106 Q100 100 100 82" stroke="' + (o.tail || f) + '"/>' + (o.back || '') +
      '<ellipse cx="60" cy="100" rx="24" ry="20" fill="' + f + '"/><ellipse cx="60" cy="104" rx="12" ry="14" fill="' + (o.chest || m) + '"/>' +
      '<ellipse cx="49" cy="119" rx="7.5" ry="4.5" fill="' + (o.paw || m) + '"/><ellipse cx="71" cy="119" rx="7.5" ry="4.5" fill="' + (o.paw || m) + '"/>' +
      '<g class="pet-tilt">' + ears + '<circle cx="60" cy="56" r="21" fill="' + f + '"/>' + (o.patch || '') + (o.blaze || '') +
      '<ellipse cx="60" cy="66" rx="11" ry="8" fill="' + m + '"/>' +
      '<circle cx="52" cy="53" r="2.9" fill="' + (o.eye || '#1d120a') + '"/><circle cx="68" cy="53" r="2.9" fill="' + (o.eye || '#1d120a') + '"/>' +
      '<circle cx="53" cy="52" r="0.9" fill="#ffffff"/><circle cx="69" cy="52" r="0.9" fill="#ffffff"/>' +
      '<ellipse cx="60" cy="62" rx="4.3" ry="3" fill="#1d120a"/><path d="M60 65 V68.5 M60 68.5 Q56.5 71.5 54 69.5 M60 68.5 Q63.5 71.5 66 69.5" stroke="#1d120a" stroke-width="1.3" fill="none" stroke-linecap="round"/>' +
      (o.tongue ? '<path class="pet-tongue" d="M57.5 69.5 Q57.5 76 60 76 Q62.5 76 62.5 69.5 Z" fill="#f08aa0"/>' : '') + (o.face || '') + (o.top || '') + '</g>';
    return h + (o.front || '');
  }

  // A candle flame centred on x with its base at y. k staggers the flicker.
  function flameSvg(x, y, k) {
    return '<g class="dwcc-flame" style="transform-origin:' + x + 'px ' + y + 'px;animation-delay:-' + (k * 0.4) + 's">' +
      '<path class="outer" d="M' + x + ' ' + (y - 14) + ' C' + (x + 5) + ' ' + (y - 7) + ' ' + (x + 5) + ' ' + (y - 3) + ' ' + x + ' ' + y +
      ' C' + (x - 5) + ' ' + (y - 3) + ' ' + (x - 5) + ' ' + (y - 7) + ' ' + x + ' ' + (y - 14) + ' Z"/>' +
      '<path class="inner" d="M' + x + ' ' + (y - 8) + ' C' + (x + 2) + ' ' + (y - 5) + ' ' + (x + 2) + ' ' + (y - 2) + ' ' + x + ' ' + (y - 1) +
      ' C' + (x - 2) + ' ' + (y - 2) + ' ' + (x - 2) + ' ' + (y - 5) + ' ' + x + ' ' + (y - 8) + ' Z"/></g>';
  }

  // Party hat: tip at (x, top), brim at y = base.
  function partyHat(x, top, base) {
    var hw = 10, f = function (y) { return hw * (y - top) / (base - top); };
    var b1 = top + (base - top) * 0.6, b2 = top + (base - top) * 0.72;
    return '<g class="dwcc-hat" style="transform-origin:' + x + 'px ' + base + 'px">' +
      '<polygon class="cone" points="' + x + ',' + top + ' ' + (x - hw) + ',' + base + ' ' + (x + hw) + ',' + base + '"/>' +
      '<polygon class="band" points="' + (x - f(b1)).toFixed(1) + ',' + b1.toFixed(1) + ' ' + (x + f(b1)).toFixed(1) + ',' + b1.toFixed(1) + ' ' +
      (x + f(b2)).toFixed(1) + ',' + b2.toFixed(1) + ' ' + (x - f(b2)).toFixed(1) + ',' + b2.toFixed(1) + '"/>' +
      '<circle class="pom" cx="' + x + '" cy="' + top + '" r="4"/></g>';
  }

  // Watercolour: wc() paints soft washes, ink() adds fine hand-drawn lines on top.
  // The two filters live once per page in the hidden defs injectStyles() adds.
  function wc(inner) { return '<g class="wc" filter="url(#dwcc-wc)" transform="translate(1.6 1.2)">' + inner + '</g>'; }
  function ink(inner) { return '<g class="ink" filter="url(#dwcc-ink)">' + inner + '</g>'; }
  var DEFS = '<svg width="0" height="0" focusable="false" aria-hidden="true"><defs>' +
    '<filter id="dwcc-wc" x="-25%" y="-25%" width="150%" height="150%" color-interpolation-filters="sRGB">' +
    '<feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="3" seed="7" result="n1"/>' +
    '<feDisplacementMap in="SourceGraphic" in2="n1" scale="7.5" xChannelSelector="R" yChannelSelector="G" result="d"/>' +
    '<feGaussianBlur in="d" stdDeviation="0.45" result="b"/>' +
    '<feTurbulence type="fractalNoise" baseFrequency="0.08" numOctaves="4" seed="2" result="n2"/>' +
    '<feColorMatrix in="n2" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -1.15 1.17" result="mott"/>' +
    '<feComposite in="b" in2="mott" operator="in" result="wash"/>' +
    '<feMorphology in="b" operator="erode" radius="1.5" result="er"/>' +
    '<feComposite in="b" in2="er" operator="out" result="edge"/>' +
    '<feGaussianBlur in="edge" stdDeviation="0.7" result="edgeb"/>' +
    '<feMerge><feMergeNode in="wash"/><feMergeNode in="edgeb"/><feMergeNode in="edgeb"/><feMergeNode in="edgeb"/></feMerge></filter>' +
    '<filter id="dwcc-ink" x="-10%" y="-10%" width="120%" height="120%">' +
    '<feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="2" seed="4" result="n"/>' +
    '<feDisplacementMap in="SourceGraphic" in2="n" scale="2.2" xChannelSelector="R" yChannelSelector="G"/></filter>' +
    '</defs></svg>';

  // A spiky holly leaf, base at 0,0 pointing along x.
  function hollyLeaf() {
    var L = 50, W = 12, n = 5, wd = function (x) { return W * Math.pow(Math.sin(Math.PI * x / L), 0.8); };
    var top = [], bot = [], k, x0, x1, xm;
    for (k = 1; k <= n; k++) {
      x0 = (k - 1) * L / n; x1 = k * L / n; xm = (x0 + x1) / 2;
      top.push('Q' + xm.toFixed(1) + ' ' + (-wd(xm) * 0.45).toFixed(1) + ' ' + x1.toFixed(1) + ' ' + (k === n ? 0 : -wd(x1)).toFixed(1));
    }
    for (k = n; k >= 1; k--) {
      x1 = (k - 1) * L / n; x0 = k * L / n; xm = (x0 + x1) / 2;
      bot.push('Q' + xm.toFixed(1) + ' ' + (wd(xm) * 0.45).toFixed(1) + ' ' + x1.toFixed(1) + ' ' + (k === 1 ? 0 : wd(x1)).toFixed(1));
    }
    return 'M0 0 ' + top.join(' ') + ' ' + bot.join(' ') + ' Z';
  }
  // A watercolour pine: three tiers, darker on the right, with snow on each tier.
  function pine(x, base, h, w) {
    var out = '', t, top, bot, hw;
    for (t = 0; t < 3; t++) {
      top = base - h + t * h * 0.28; bot = base - h * 0.42 + t * h * 0.21; hw = w * (0.5 + t * 0.25) / 2;
      out += '<polygon points="' + x + ',' + top.toFixed(1) + ' ' + (x + hw).toFixed(1) + ',' + bot.toFixed(1) + ' ' + (x - hw).toFixed(1) + ',' + bot.toFixed(1) + '" fill="#2f6b48" opacity="0.72"/>' +
        '<polygon points="' + x + ',' + top.toFixed(1) + ' ' + (x + hw).toFixed(1) + ',' + bot.toFixed(1) + ' ' + x + ',' + bot.toFixed(1) + '" fill="#1f4a33" opacity="0.45"/>' +
        '<path d="M' + (x - hw * 0.9).toFixed(1) + ' ' + (bot - 1).toFixed(1) + ' Q' + x + ' ' + (bot - 5).toFixed(1) + ' ' + (x + hw * 0.9).toFixed(1) + ' ' + (bot - 1).toFixed(1) + '" stroke="#ffffff" stroke-width="2.2" fill="none" opacity="0.85"/>';
    }
    return out;
  }

  // Points for an n-pointed star: outer radius R, inner radius r, turned by rot degrees.
  function starPts(cx, cy, R, r, n, rot) {
    var p = [];
    for (var k = 0; k < n * 2; k++) {
      var a = (Math.PI * k / n) - Math.PI / 2 + (rot || 0) * Math.PI / 180;
      var rad = k % 2 ? r : R;
      p.push((cx + rad * Math.cos(a)).toFixed(1) + ',' + (cy + rad * Math.sin(a)).toFixed(1));
    }
    return p.join(' ');
  }

  function frontHtml(d, card) {
    var line = card && card.line;
    var th = THEMES[d.theme] ? d.theme : 'plum';
    var h = '<div class="dwcc-card dwcc-front dwcc-theme-' + th + (THEMES[th].dark ? ' dwcc-dark' : ' dwcc-light') + (d.art ? ' dwcc-has-art' : '') + '">' + decorHtml(d.decor) + '<div class="dwcc-front-body">';
    if (d.art) h += artHtml(d);
    if (d.woman && WOMEN[d.woman]) {
      var wm = WOMEN[d.woman];
      h += '<p class="dwcc-eyebrow">DWC Women</p>';
      h += '<div class="dwcc-portrait">' + (wm.photo
        ? '<img src="' + esc(wm.photo) + '" alt="' + esc(wm.name) + '">'
        : '<span>' + esc(wm.initials) + '</span>') + '</div>';
      h += '<h2 class="dwcc-headline">' + esc(d.headline) + '</h2>';
      h += '<p class="dwcc-quote">&ldquo;' + esc(wm.quote) + '&rdquo;</p>';
      h += '<p class="dwcc-name">' + esc(wm.name) + '</p>';
    } else {
      h += '<h2 class="dwcc-headline ' + (d.size === 'xl' ? 'dwcc-headline-xl' + (String(d.headline).length > 4 ? ' dwcc-xl-long' : '') : d.art ? 'dwcc-headline-md' : 'dwcc-headline-lg') + '">' + esc(d.headline) + '</h2>';
      var sub = line || d.sub;
      if (sub) h += '<span class="dwcc-rule"></span><p class="dwcc-sub">' + esc(sub) + '</p>';
    }
    return h + '</div><p class="dwcc-mark">DWC</p></div>';
  }

  function insideHtml(d, card) {
    card = card || {};
    var msg = String(card.message || '').trim();
    var paras = msg
      ? msg.split(/\n+/).map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('')
      : '<p class="dwcc-ph">Your message appears here.</p>';
    var h = '<div class="dwcc-card dwcc-inside">';
    h += '<p class="dwcc-inside-mark">DWC Magazine</p>';
    h += '<div class="dwcc-inside-body">';
    if (d && d.woman && card.line) h += '<p class="dwcc-line">' + esc(card.line) + '</p>';
    h += '<p class="dwcc-dear">' + (card.to ? 'Dear ' + esc(card.to) + ',' : '<span class="dwcc-ph">Dear [their name],</span>') + '</p>';
    h += '<div class="dwcc-msg">' + paras + '</div>';
    h += '<p class="dwcc-from">' + (card.from ? esc(card.from) : '<span class="dwcc-ph">[your name]</span>') + '</p>';
    h += '</div>';
    if (d && d.woman && WOMEN[d.woman]) {
      var wm = WOMEN[d.woman];
      h += '<a class="dwcc-meet" href="' + esc(wm.url) + '" target="_blank" rel="noopener">Meet ' + esc(wm.name) + ', the woman on this card &rarr;</a>';
    }
    return h + '</div>';
  }

  function getGift(id) {
    var g = CONFIG.gifts || [];
    for (var i = 0; i < g.length; i++) { if (g[i].id === id) return g[i]; }
    return null;
  }
  // Panel shown to the recipient under her card
  function giftPanelHtml(card) {
    var g = card && card.gift && getGift(card.gift);
    if (!g) return '';
    var h = '<div class="dwcc-gift"><p class="dwcc-gift-eyebrow">A gift for you</p>' +
      '<p class="dwcc-gift-name">' + esc(g.name) + '</p><p class="dwcc-gift-by">by ' + esc(g.by) + '</p>';
    if (g.claim && card.giftCode) h += '<p class="dwcc-gift-code">Your gift code: <strong>' + esc(card.giftCode) + '</strong><br>Enter it on the form so we can match your gift.</p>';
    return h + '<a class="dwcc-gift-btn" href="' + esc(g.openUrl) + '" target="_blank" rel="noopener">' + esc(g.cta) + '</a></div>';
  }

  var CSS = [
    '.dwcc-card{position:relative;width:300px;height:400px;border-radius:14px;overflow:hidden;box-sizing:border-box;font-family:"DM Sans",Arial,sans-serif;box-shadow:0 14px 34px rgba(50,15,44,0.20);background:#fff;}',
    '.dwcc-card *{box-sizing:border-box;}',
    '.dwcc-front{display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;}',
    '.dwcc-front-body{position:relative;z-index:2;padding:26px 26px 34px;width:100%;}',
    '.dwcc-eyebrow{margin:0 0 14px;font-size:10px;letter-spacing:3px;text-transform:uppercase;opacity:0.8;}',
    '.dwcc-portrait{width:116px;height:116px;margin:0 auto 16px;border-radius:50%;border:3px solid rgba(255,255,255,0.65);overflow:hidden;background:rgba(255,255,255,0.12);display:flex;align-items:center;justify-content:center;}',
    '.dwcc-portrait img{width:100%;height:100%;object-fit:cover;display:block;}',
    '.dwcc-portrait span{font-family:"Playfair Display",Georgia,serif;font-size:36px;letter-spacing:2px;}',
    '.dwcc-headline{margin:0;font-family:"Playfair Display",Georgia,serif;font-weight:500;font-size:28px;line-height:1.15;}',
    '.dwcc-headline-lg{font-size:40px;line-height:1.1;}',
    '.dwcc-quote{margin:12px 0 10px;font-family:"Playfair Display",Georgia,serif;font-style:italic;font-size:13px;line-height:1.5;opacity:0.92;}',
    '.dwcc-name{margin:0;font-size:10px;letter-spacing:2.5px;text-transform:uppercase;opacity:0.85;}',
    '.dwcc-rule{display:block;width:40px;height:1px;margin:18px auto;background:currentColor;opacity:0.45;}',
    '.dwcc-sub{margin:0;font-size:14px;line-height:1.5;}',
    '.dwcc-mark{position:absolute;bottom:12px;left:0;right:0;margin:0;z-index:2;font-family:"Libre Bodoni",Georgia,serif;font-size:13px;letter-spacing:3px;text-align:center;opacity:0.7;}',
    /* decor */
    '.dwcc-decor{position:absolute;inset:0;z-index:1;overflow:hidden;pointer-events:none;}',
    '.dwcc-decor span{position:absolute;display:block;animation-iteration-count:infinite;animation-timing-function:linear;}',
    '.dwcc-decor .c0{background:var(--d0);}.dwcc-decor .c1{background:var(--d1);}.dwcc-decor .c2{background:var(--d2);}.dwcc-decor .c3{background:var(--d3);}',
    '.dwcc-confetti span{top:-20px;width:6px;height:11px;border-radius:2px;opacity:0.75;animation-name:dwcc-fall;}',
    '.dwcc-confetti .s1{width:8px;height:8px;border-radius:50%;}.dwcc-confetti .s2{width:4px;height:13px;}',
    '.dwcc-petals span{top:-20px;width:13px;height:9px;border-radius:60% 0 60% 0;opacity:0.5;animation-name:dwcc-petal;animation-timing-function:ease-in-out;}',
    '.dwcc-petals .s1{width:10px;height:7px;}.dwcc-petals .s2{width:16px;height:11px;opacity:0.35;}',
    '.dwcc-bubbles span{top:104%;width:18px;height:18px;border-radius:50%;opacity:0;animation-name:dwcc-rise;animation-timing-function:ease-in;}',
    '.dwcc-bubbles .s1{width:10px;height:10px;}.dwcc-bubbles .s2{width:28px;height:28px;}',
    '.dwcc-glow span,.dwcc-rays span{width:5px;height:5px;border-radius:50%;animation-name:dwcc-twinkle;animation-timing-function:ease-in-out;}',
    '.dwcc-glow .s1,.dwcc-rays .s1{width:3px;height:3px;}.dwcc-glow .s2{width:70px;height:70px;filter:blur(18px);opacity:0.25;}',
    '.dwcc-ray{position:absolute;left:50%;top:50%;width:640px;height:640px;margin:-320px 0 0 -320px;border-radius:50%;background:repeating-conic-gradient(var(--ray) 0deg 9deg,rgba(255,255,255,0) 9deg 24deg);animation:dwcc-spin 60s linear infinite;}',
    '@keyframes dwcc-fall{0%{transform:translateY(0) rotate(0deg);}100%{transform:translateY(440px) rotate(540deg);}}',
    '@keyframes dwcc-petal{0%{transform:translate(0,0) rotate(0deg);}50%{transform:translate(20px,220px) rotate(140deg);}100%{transform:translate(-12px,440px) rotate(280deg);}}',
    '@keyframes dwcc-rise{0%{transform:translateY(0);opacity:0;}15%{opacity:0.35;}100%{transform:translateY(-460px);opacity:0;}}',
    '@keyframes dwcc-twinkle{0%,100%{opacity:0.15;transform:scale(0.6);}50%{opacity:0.9;transform:scale(1);}}',
    '@keyframes dwcc-spin{to{transform:rotate(360deg);}}',
    /* snow, sparkle, fireworks */
    '.dwcc-snow span{top:-12px;width:5px;height:5px;border-radius:50%;opacity:0.85;animation-name:dwcc-snowfall;}',
    '.dwcc-snow .s1{width:3px;height:3px;}.dwcc-snow .s2{width:7px;height:7px;opacity:0.55;filter:blur(1px);}',
    '.dwcc-light .dwcc-snow span{background:var(--sn);}',
    '.dwcc-sparkle span{width:4px;height:4px;border-radius:50%;animation-name:dwcc-twinkle;animation-timing-function:ease-in-out;}.dwcc-sparkle .s1{width:3px;height:3px;}.dwcc-sparkle .s2{width:6px;height:6px;}',
    '.dwcc-light .dwcc-sparkle span{background:var(--sp);}',
    '.dwcc-light .dwcc-glow span{background:var(--sp);}',
    '.dwcc-burst{position:absolute;width:0;height:0;}',
    '.dwcc-burst b{position:absolute;left:0;top:0;width:40px;height:2px;transform-origin:0 50%;}',
    '.dwcc-burst i{display:block;width:9px;height:2px;border-radius:2px;opacity:0;animation:dwcc-pop 3.4s ease-out infinite;}',
    '.dwcc-burst.c0 i{background:var(--d0);}.dwcc-burst.c1 i{background:var(--d1);}.dwcc-burst.c2 i{background:var(--d2);}.dwcc-burst.c3 i{background:var(--d3);}',
    '@keyframes dwcc-snowfall{0%{transform:translate(0,0);}50%{transform:translate(10px,220px);}100%{transform:translate(-6px,440px);}}',
    '@keyframes dwcc-pop{0%{transform:translateX(0) scaleX(0.3);opacity:0;}6%{opacity:1;}55%{transform:translateX(30px) scaleX(1);opacity:0.9;}80%,100%{transform:translateX(40px) scaleX(0.4);opacity:0;}}',
    /* art */
    '.dwcc-has-art .dwcc-front-body{padding-top:18px;}',
    '.dwcc-art{display:block;margin:0 auto 14px;overflow:visible;}',
    '.dwcc-art *{transform-box:view-box;}',
    '.dwcc-headline-md{font-size:30px;}',
    '.dwcc-headline-xl,.dwcc-numerals{font-family:"Libre Bodoni",Georgia,serif;font-weight:400;line-height:1;background:linear-gradient(100deg,var(--fg) 30%,var(--a3) 45%,var(--fg) 60%);background-size:250% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:dwcc-shimmer 5s linear infinite;}',
    '.dwcc-headline-xl{font-size:104px;margin-bottom:4px;}',
    '.dwcc-headline-xl.dwcc-xl-long{font-size:66px;margin-bottom:10px;}',
    '.dwcc-numerals{font-size:78px;letter-spacing:4px;margin:0 0 10px;}',
    '.dwcc-tree .tier{fill:rgba(255,255,255,0.06);stroke:rgba(255,255,255,0.8);stroke-width:1.5;stroke-dasharray:320;animation:dwcc-draw 2.4s ease-out both;}',
    '.dwcc-tree .tier:nth-child(2){animation-delay:0.3s;}.dwcc-tree .tier:nth-child(3){animation-delay:0.6s;}',
    '.dwcc-tree .trunk{fill:rgba(255,255,255,0.45);}',
    '.dwcc-tree .top{fill:#ffffff;transform-origin:60px 10px;animation:dwcc-pulse 2.6s ease-in-out infinite;}',
    '.dwcc-tree .light{fill:#ffffff;animation:dwcc-twinkle 2.4s ease-in-out infinite;transform-origin:center;transform-box:fill-box;}',
    '.dwcc-baubles .swing{animation:dwcc-swing 3.2s ease-in-out infinite alternate;}',
    '.dwcc-baubles line{stroke:#c9a3bf;stroke-width:1;}.dwcc-baubles rect{fill:#6b2760;}.dwcc-baubles .shine{fill:#ffffff;opacity:0.45;}',
    '.dwcc-baubles .c0 .ball{fill:#320f2c;}.dwcc-baubles .c1 .ball{fill:#6b2760;}.dwcc-baubles .c2 .ball{fill:#5c2d4e;}.dwcc-baubles .c3 .ball{fill:#c9a3bf;}',
    '.dwcc-wreath .ring{transform-origin:70px 70px;animation:dwcc-breathe 4s ease-in-out infinite alternate;}',
    '.dwcc-wreath .c0{fill:#5c2d4e;}.dwcc-wreath .c1{fill:#6b2760;}.dwcc-wreath .c2{fill:#8a4f7d;}',
    '.dwcc-wreath .berry{fill:#c9a3bf;animation:dwcc-twinkle 2.8s ease-in-out infinite;transform-origin:center;transform-box:fill-box;}',
    '.dwcc-wreath .bow{fill:#320f2c;}',
    '.dwcc-clock .face{fill:#ffffff;stroke:var(--a1);stroke-width:2;}',
    '.dwcc-clock .tick{stroke:var(--a1);stroke-width:2;stroke-linecap:round;}',
    '.dwcc-clock .hand{stroke:var(--a1);stroke-linecap:round;transform-origin:60px 60px;}',
    '.dwcc-clock .hour{stroke-width:4;animation:dwcc-hour 2.6s ease-out both;}',
    '.dwcc-clock .minute{stroke-width:3;animation:dwcc-minute 2.6s ease-out both;}',
    '.dwcc-clock .pin{fill:var(--a2);}',
    '.dwcc-clock .chime{fill:none;stroke:var(--a2);stroke-width:2;opacity:0;transform-origin:60px 60px;animation:dwcc-chime 2.4s ease-out 2.6s infinite;}',
    '@keyframes dwcc-draw{from{stroke-dashoffset:320;}to{stroke-dashoffset:0;}}',
    '@keyframes dwcc-pulse{0%,100%{transform:scale(0.8);opacity:0.7;}50%{transform:scale(1.25);opacity:1;}}',
    '@keyframes dwcc-swing{from{transform:rotate(-7deg);}to{transform:rotate(7deg);}}',
    '@keyframes dwcc-breathe{from{transform:scale(0.97);}to{transform:scale(1.03);}}',
    '@keyframes dwcc-minute{from{transform:rotate(-120deg);}to{transform:rotate(0deg);}}',
    '@keyframes dwcc-hour{from{transform:rotate(-30deg);}to{transform:rotate(0deg);}}',
    '@keyframes dwcc-chime{0%{transform:scale(1);opacity:0.6;}100%{transform:scale(1.3);opacity:0;}}',
    '@keyframes dwcc-shimmer{from{background-position:150% 0;}to{background-position:-150% 0;}}',
    /* Christmas art, set 2 (colours follow the card theme) */
    '.dwcc-star .halo{fill:#ffffff;opacity:0.12;transform-origin:60px 60px;animation:dwcc-halo 3.2s ease-in-out infinite;}',
    '.dwcc-star .back{transform-origin:60px 60px;animation:dwcc-spin 30s linear infinite;}',
    '.dwcc-star .back polygon{fill:var(--a3);opacity:0.5;}',
    '.dwcc-star .main{fill:rgba(255,255,255,0.14);stroke:#ffffff;stroke-width:1.5;stroke-linejoin:round;stroke-dasharray:420;animation:dwcc-draw-l 2.6s ease-out both;}',
    '.dwcc-star .tiny{fill:var(--a4);transform-box:fill-box;transform-origin:center;animation:dwcc-twinkle 2.6s ease-in-out infinite;}',
    '.dwcc-gift-art .body{fill:var(--a2);}.dwcc-gift-art .lidbox{fill:var(--a1);}.dwcc-gift-art .ribbon,.dwcc-gift-art .bow{fill:var(--a3);}.dwcc-gift-art .knot{fill:var(--a1);}',
    '.dwcc-gift-art .lid{transform-origin:20px 54px;animation:dwcc-lid 3.6s ease-in-out infinite;}',
    '.dwcc-gift-art .pop{opacity:0;transform-box:fill-box;transform-origin:center;animation:dwcc-giftpop 3.6s ease-out infinite;}',
    '.dwcc-gift-art .pop.c0{fill:var(--a2);}.dwcc-gift-art .pop.c1{fill:var(--a3);}',
    '.dwcc-candle .halo{fill:#ffffff;opacity:0.1;transform-origin:60px 34px;animation:dwcc-halo 2.4s ease-in-out infinite;}',
    '.dwcc-candle .plate{fill:rgba(255,255,255,0.22);}.dwcc-candle .leaf{fill:var(--a3);}.dwcc-candle .berry{fill:#ffffff;}',
    '.dwcc-candle .wax{fill:var(--a4);}.dwcc-candle .drip{fill:#ffffff;}',
    '.dwcc-candle .wick{stroke:var(--a1);stroke-width:2;stroke-linecap:round;}',
    '.dwcc-candle .flame{transform-origin:60px 47px;animation:dwcc-flicker 1.6s ease-in-out infinite;}',
    '.dwcc-candle .outer{fill:#ffffff;}.dwcc-candle .inner{fill:var(--a3);}',
    '.dwcc-globe .glass{fill:var(--a4);fill-opacity:0.55;stroke:var(--a1);stroke-width:2;}',
    '.dwcc-globe .hill{fill:#ffffff;}.dwcc-globe .pine{fill:var(--a2);}',
    '.dwcc-globe .flake{fill:var(--a2);opacity:0;animation:dwcc-globesnow 5s linear infinite;}',
    '.dwcc-globe .shine{fill:none;stroke:#ffffff;stroke-width:4;stroke-linecap:round;opacity:0.9;}',
    '.dwcc-globe .base{fill:var(--a1);}.dwcc-globe .band{fill:var(--a2);}',
    '.dwcc-snowflake .halo{fill:var(--a3);opacity:0.15;transform-origin:60px 60px;animation:dwcc-breathe 4s ease-in-out infinite alternate;}',
    '.dwcc-snowflake .spin{transform-origin:60px 60px;animation:dwcc-spin 40s linear infinite;}',
    '.dwcc-snowflake .arm{fill:none;stroke:var(--a2);stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:60;animation:dwcc-draw-s 2s ease-out both;}',
    '.dwcc-snowflake .tip{fill:var(--a3);}.dwcc-snowflake .core{fill:var(--a1);}',
    '.dwcc-cocoa .steam{fill:none;stroke:var(--a3);stroke-width:3;stroke-linecap:round;opacity:0;animation:dwcc-steam 3s ease-out infinite;}',
    '.dwcc-cocoa .saucer{fill:var(--a4);}.dwcc-cocoa .handle{fill:none;stroke:var(--a2);stroke-width:7;stroke-linecap:round;}',
    '.dwcc-cocoa .mug{fill:var(--a2);}.dwcc-cocoa .rim{fill:var(--a1);}.dwcc-cocoa .drink{fill:var(--a1);opacity:0.75;}.dwcc-cocoa .mallow{fill:#ffffff;}',
    '.dwcc-cocoa .heart{fill:var(--a3);transform-origin:60px 82px;animation:dwcc-beat 2.4s ease-in-out infinite;}',
    /* New Year art, set 2 */
    '.dwcc-hourglass .flip{transform-origin:60px 62px;animation:dwcc-flip 7s ease-in-out infinite;}',
    '.dwcc-hourglass .bar{fill:var(--a3);}.dwcc-hourglass .post{stroke:var(--a3);stroke-width:2.5;}',
    '.dwcc-hourglass .glass{fill:rgba(255,255,255,0.08);stroke:#ffffff;stroke-width:1.6;stroke-linejoin:round;}',
    '.dwcc-hourglass .sand{fill:var(--a4);}',
    '.dwcc-hourglass .top{transform-origin:60px 56px;animation:dwcc-drain 7s linear infinite;}',
    '.dwcc-hourglass .bottom{transform-origin:60px 94px;animation:dwcc-fill 7s linear infinite;}',
    '.dwcc-hourglass .stream{stroke:var(--a4);stroke-width:1.6;stroke-dasharray:3 3;animation:dwcc-stream 7s linear infinite;}',
    '.dwcc-glasses .bowl{fill:#ffffff;fill-opacity:0.35;stroke:var(--a2);stroke-width:1.6;stroke-linejoin:round;}',
    '.dwcc-glasses .liquid{fill:var(--a3);}.dwcc-glasses .stem{stroke:var(--a2);stroke-width:2;}.dwcc-glasses .foot{fill:var(--a2);}',
    '.dwcc-glasses .fizz{fill:#ffffff;opacity:0;animation:dwcc-fizz 1.6s ease-in infinite;}',
    '.dwcc-glasses .l{animation:dwcc-clink-l 3.2s ease-in-out infinite;}.dwcc-glasses .r{animation:dwcc-clink-r 3.2s ease-in-out infinite;}',
    '.dwcc-glasses .spark{fill:var(--a3);opacity:0;transform-box:fill-box;transform-origin:center;animation:dwcc-clinkspark 3.2s ease-out infinite;}',
    '.dwcc-countdown{position:relative;width:220px;height:104px;}',
    '.dwcc-countdown span{position:absolute;left:0;right:0;top:0;opacity:0;font-family:"Libre Bodoni",Georgia,serif;line-height:104px;text-align:center;}',
    '.dwcc-countdown .n{font-size:92px;animation:dwcc-tick 8s ease-out infinite;}',
    '.dwcc-countdown .n1{animation-delay:1s;}.dwcc-countdown .n2{animation-delay:2s;}',
    '.dwcc-countdown .yr{font-size:70px;letter-spacing:3px;color:var(--a3);animation:dwcc-year 8s ease-out 3s infinite;}',
    '.dwcc-balloons .bob{animation:dwcc-bob 3.4s ease-in-out infinite alternate;}',
    '.dwcc-balloons .string{fill:none;stroke:currentColor;stroke-width:1;opacity:0.45;}',
    '.dwcc-balloons .b0{fill:var(--d0);}.dwcc-balloons .b1{fill:var(--d1);}.dwcc-balloons .b2{fill:var(--d2);}.dwcc-balloons .b3{fill:var(--d3);}',
    '.dwcc-balloons .gleam{fill:#ffffff;opacity:0.45;}',
    '.dwcc-balloons .digit{fill:#ffffff;font-family:"Libre Bodoni",Georgia,serif;font-size:21px;text-anchor:middle;}',
    '.dwcc-sparkler .halo{fill:#ffffff;opacity:0.1;transform-origin:74px 40px;animation:dwcc-halo 1.2s ease-in-out infinite;}',
    '.dwcc-sparkler .stick{stroke:#8a8a8a;stroke-width:3;stroke-linecap:round;}',
    '.dwcc-sparkler .ray{stroke:var(--a3);stroke-width:2.2;stroke-linecap:round;transform-origin:78px 40px;animation:dwcc-sparkray 0.9s ease-out infinite;}',
    '.dwcc-sparkler g:nth-child(odd) .ray{stroke:#ffffff;}',
    '.dwcc-sparkler .core{fill:#ffffff;}',
    '.dwcc-calendar .sheet{fill:#ffffff;stroke:var(--a3);stroke-width:1.5;}.dwcc-calendar .head{fill:var(--a2);}',
    '.dwcc-calendar .mon{fill:#ffffff;font-family:"DM Sans",Arial,sans-serif;font-size:10px;letter-spacing:2px;text-anchor:middle;}',
    '.dwcc-calendar .day{fill:var(--a1);font-family:"Libre Bodoni",Georgia,serif;font-size:42px;text-anchor:middle;}',
    '.dwcc-calendar .old .head{fill:var(--a3);}.dwcc-calendar .old .day{fill:var(--a3);}',
    '.dwcc-calendar .old{transform-origin:60px 22px;animation:dwcc-pageflip 6s ease-in infinite;}',
    '.dwcc-calendar .ring{fill:var(--a1);}',
    '.dwcc-sunrise .rise{animation:dwcc-sunup 3s ease-out both;}',
    '.dwcc-sunrise .rays{transform-origin:60px 70px;animation:dwcc-spin 30s linear infinite;}',
    '.dwcc-sunrise .ray{stroke:var(--a2);stroke-width:3;stroke-linecap:round;opacity:0.7;}',
    '.dwcc-sunrise .sun{fill:var(--a3);}',
    '.dwcc-sunrise .back{fill:var(--a4);}.dwcc-sunrise .front{fill:var(--a2);opacity:0.35;}',
    /* Birthday art */
    '.dwcc-flame{animation:dwcc-flicker 1.6s ease-in-out infinite;}.dwcc-flame .outer{fill:#ffffff;}.dwcc-flame .inner{fill:#f4b860;}',
    '.dwcc-light .dwcc-flame .outer{fill:#ffd27a;}.dwcc-light .dwcc-flame .inner{fill:#e5654e;}',
    '.dwcc-cupcake .c0,.dwcc-popper .c0{fill:var(--d0);}.dwcc-cupcake .c1,.dwcc-popper .c1{fill:var(--d1);}.dwcc-cupcake .c2,.dwcc-popper .c2{fill:var(--d2);}.dwcc-cupcake .c3,.dwcc-popper .c3{fill:var(--d3);}',
    '.dwcc-cake .plate{fill:rgba(255,255,255,0.22);}.dwcc-cake .t1{fill:var(--a4);}.dwcc-cake .t2{fill:var(--a3);}.dwcc-cake .ice{fill:#ffffff;}',
    '.dwcc-cake .wax{fill:#ffffff;}.dwcc-cake .dot.c1{fill:var(--a2);}.dwcc-cake .dot.c2{fill:var(--a3);}.dwcc-cake .dot.c3{fill:var(--a1);}',
    '.dwcc-cupcake .wrap{fill:var(--a2);}.dwcc-cupcake .pleat{stroke:var(--a1);stroke-width:2;opacity:0.35;}',
    '.dwcc-cupcake .frost{fill:var(--a4);stroke:var(--a3);stroke-width:1.5;}.dwcc-cupcake .wax{fill:var(--a3);}',
    '.dwcc-hat{animation:dwcc-wobble 2.8s ease-in-out infinite alternate;}',
    '.dwcc-hat .cone{fill:var(--a3);}.dwcc-hat .band{fill:var(--a2);}.dwcc-hat .pom{fill:var(--a2);}',
    '.dwcc-cat .fur{fill:#e39a4c;}.dwcc-cat .cream{fill:#fbe3cc;}.dwcc-cat .pink{fill:#f4a7c0;}',
    '.dwcc-cat .tail{fill:none;stroke:#e39a4c;stroke-width:7;stroke-linecap:round;transform-origin:84px 108px;animation:dwcc-swish 2.2s ease-in-out infinite alternate;}',
    '.dwcc-cat .stripe{stroke:#b86a2a;stroke-width:2.5;stroke-linecap:round;fill:none;}',
    '.dwcc-cat .iris{fill:#6bb37a;}.dwcc-cat .pupil{fill:#1d1d1d;}.dwcc-cat .glint,.dwcc-dog .glint{fill:#ffffff;}',
    '.dwcc-cat .eye{transform-box:fill-box;transform-origin:center;animation:dwcc-blink 4.5s ease-in-out infinite;}',
    '.dwcc-cat .line,.dwcc-dog .line{fill:none;stroke:#2a1a10;stroke-width:1.5;stroke-linecap:round;}',
    '.dwcc-cat .whisker{fill:none;stroke:#7a4a22;stroke-width:1.2;opacity:0.6;stroke-linecap:round;}',
    '.dwcc-dog .fur{fill:#d39b62;}.dwcc-dog .cream{fill:#f6e3cc;}.dwcc-dog .brown{fill:#8a5a3b;}.dwcc-dog .dark{fill:#2a1a10;}',
    '.dwcc-dog .tail{fill:none;stroke:#d39b62;stroke-width:6;stroke-linecap:round;transform-origin:82px 104px;animation:dwcc-wag 0.45s ease-in-out infinite alternate;}',
    '.dwcc-dog .collar{fill:none;stroke:var(--a2);stroke-width:5;stroke-linecap:round;}.dwcc-dog .tag{fill:var(--a3);}',
    '.dwcc-dog .ear.l{transform-origin:42px 42px;animation:dwcc-flop 1.8s ease-in-out infinite alternate;}',
    '.dwcc-dog .ear.r{transform-origin:78px 42px;animation:dwcc-flop 1.8s ease-in-out infinite alternate-reverse;}',
    '.dwcc-dog .tongue{fill:#f08aa0;transform-origin:60px 69px;animation:dwcc-pant 0.6s ease-in-out infinite alternate;}',
    '.dwcc-popper .cone{fill:var(--a3);}.dwcc-popper .band{stroke:#ffffff;stroke-width:3;opacity:0.7;}.dwcc-popper .lip{stroke:var(--a4);stroke-width:4;stroke-linecap:round;}',
    '.dwcc-popper .streamer{fill:none;stroke-width:2.5;stroke-linecap:round;stroke-dasharray:80;animation:dwcc-streamer 2.4s ease-out infinite;}',
    '.dwcc-popper .streamer.c1{stroke:var(--d1);}.dwcc-popper .streamer.c2{stroke:var(--d2);}.dwcc-popper .streamer.c3{stroke:var(--d3);}',
    '.dwcc-popper .bit{opacity:0;transform-box:fill-box;transform-origin:center;animation:dwcc-burstout 2.4s ease-out infinite;}',
    '.dwcc-crown .float{animation:dwcc-bob 3s ease-in-out infinite alternate;}',
    '.dwcc-crown .gold{fill:var(--a3);stroke:rgba(0,0,0,0.18);stroke-width:1;}.dwcc-crown .shade{fill:rgba(0,0,0,0.15);}',
    '.dwcc-crown .tipball{fill:var(--a4);}.dwcc-crown .g0{fill:#c2185b;}.dwcc-crown .g1{fill:#2f6fd1;}.dwcc-crown .g2{fill:#2e9e6b;}',
    '.dwcc-crown .tw{fill:#ffffff;transform-box:fill-box;transform-origin:center;animation:dwcc-twinkle 2.4s ease-in-out infinite;}',
    /* Birthdays for him art */
    '.dwcc-mugs .beer{fill:var(--a3);stroke:var(--a1);stroke-width:2;}.dwcc-mugs .handle{fill:none;stroke:var(--a1);stroke-width:4;stroke-linecap:round;}',
    '.dwcc-mugs .foam{fill:#ffffff;}.dwcc-mugs .shine{stroke:#ffffff;stroke-width:3;stroke-linecap:round;opacity:0.45;}',
    '.dwcc-mugs .fizz{fill:#ffffff;opacity:0;animation:dwcc-fizz 1.6s ease-in infinite;}',
    '.dwcc-mugs .l{animation:dwcc-tank-l 3.2s ease-in-out infinite;}.dwcc-mugs .r{animation:dwcc-tank-r 3.2s ease-in-out infinite;}',
    '.dwcc-mugs .splash{fill:var(--a4);stroke:var(--a3);stroke-width:1;opacity:0;transform-box:fill-box;transform-origin:center;animation:dwcc-clinkspark 3.2s ease-out infinite;}',
    '.dwcc-suit .tw,.dwcc-peaks .tw,.dwcc-trophy .tw{fill:#ffffff;transform-box:fill-box;transform-origin:center;animation:dwcc-twinkle 2.4s ease-in-out infinite;}',
    '.dwcc-vinyl .disc{transform-origin:58px 62px;animation:dwcc-spin 4s linear infinite;}',
    '.dwcc-vinyl .rec{fill:#111111;}.dwcc-vinyl .groove{fill:none;stroke:#3a3a3a;stroke-width:1;}.dwcc-vinyl .label{fill:var(--a3);}.dwcc-vinyl .hole{fill:var(--a1);}',
    '.dwcc-vinyl .sheen{fill:none;stroke:#ffffff;stroke-width:3;stroke-linecap:round;opacity:0.2;}',
    '.dwcc-vinyl .pivot{fill:var(--a4);}.dwcc-vinyl .arm{stroke:var(--a4);stroke-width:3;stroke-linecap:round;}.dwcc-vinyl .head{fill:var(--a4);}',
    '.dwcc-vinyl .note{opacity:0;animation:dwcc-note 2.8s ease-out infinite;}.dwcc-vinyl .note ellipse{fill:#ffffff;}.dwcc-vinyl .note line{stroke:#ffffff;stroke-width:1.6;}',
    '.dwcc-peaks .moon{fill:var(--a3);opacity:0.9;}.dwcc-peaks .far{fill:rgba(255,255,255,0.18);}.dwcc-peaks .near{fill:rgba(255,255,255,0.32);}',
    '.dwcc-peaks .cap{fill:#ffffff;}.dwcc-peaks .pole{stroke:#ffffff;stroke-width:1.6;}',
    '.dwcc-peaks .flag{fill:var(--a3);transform-origin:76px 14px;animation:dwcc-flag 1.4s ease-in-out infinite alternate;}',
    '.dwcc-trophy .float{animation:dwcc-bob 3s ease-in-out infinite alternate;}',
    '.dwcc-trophy .gold{fill:var(--a3);}.dwcc-trophy .ear{fill:none;stroke:var(--a3);stroke-width:4;stroke-linecap:round;}',
    '.dwcc-trophy .plinth{fill:var(--a4);}.dwcc-trophy .badge{fill:var(--a1);opacity:0.75;}',
    '.dwcc-trophy .gleam{fill:none;stroke:#ffffff;stroke-width:3;stroke-linecap:round;animation:dwcc-gleam 2.6s ease-in-out infinite;}',
    '.dwcc-dachs .trot{animation:dwcc-bob 0.9s ease-in-out infinite alternate;}',
    '.dwcc-dachs .choc{fill:#6b3f22;}.dwcc-dachs .far{fill:#4e2c17;}.dwcc-dachs .tan{fill:#c58b4a;}.dwcc-dachs .dark{fill:#1d120a;}.dwcc-dachs .glint{fill:#ffffff;}',
    '.dwcc-dachs .scarf{fill:var(--a2);}.dwcc-dachs .line{fill:none;stroke:#1d120a;stroke-width:1.4;stroke-linecap:round;}',
    '.dwcc-dachs .tail{fill:none;stroke:#6b3f22;stroke-width:5;stroke-linecap:round;transform-origin:28px 58px;animation:dwcc-wag 0.4s ease-in-out infinite alternate;}',
    '.dwcc-dachs .ear{transform-origin:104px 42px;animation:dwcc-flop 1.6s ease-in-out infinite alternate;}',
    '.dwcc-coolcat .fur{fill:#2b2b2b;}.dwcc-coolcat .chest{fill:#f2f2f2;}.dwcc-coolcat .paw{fill:#3a3a3a;}.dwcc-coolcat .pink{fill:#e89ab5;}',
    '.dwcc-coolcat .tail{fill:none;stroke:#2b2b2b;stroke-width:7;stroke-linecap:round;transform-origin:82px 112px;animation:dwcc-flop 1.8s ease-in-out infinite alternate;}',
    '.dwcc-coolcat .head{transform-origin:60px 78px;animation:dwcc-nod 2.4s ease-in-out infinite alternate;}',
    '.dwcc-coolcat .lens{fill:#0d0d0d;stroke:var(--a3);stroke-width:1.5;}.dwcc-coolcat .frame{stroke:var(--a3);stroke-width:1.5;stroke-linecap:round;}',
    '.dwcc-coolcat .glare{stroke:#ffffff;stroke-width:1.6;stroke-linecap:round;animation:dwcc-gleam 2.4s ease-in-out infinite;}',
    '.dwcc-coolcat .whisker{fill:none;stroke:#9a9a9a;stroke-width:1.2;stroke-linecap:round;}.dwcc-coolcat .smirk{fill:none;stroke:#8a8a8a;stroke-width:1.4;stroke-linecap:round;}',
    '.dwcc-spotlight .stage{fill:rgba(255,255,255,0.14);}',
    '.dwcc-spotlight .beam{transform-origin:70px 4px;animation:dwcc-sweep 4s ease-in-out infinite alternate;}',
    '.dwcc-spotlight .cone{fill:#ffffff;opacity:0.13;}.dwcc-spotlight .pool{fill:#ffffff;opacity:0.22;}',
    '.dwcc-spotlight .hero{animation:dwcc-bob 2.4s ease-in-out infinite alternate;}',
    '.dwcc-spotlight .glow{fill:#ffffff;opacity:0.18;}.dwcc-spotlight .star5{fill:var(--a4);}',
    '.dwcc-spotlight .curtain{fill:var(--a1);}.dwcc-spotlight .fold{fill:none;stroke:rgba(255,255,255,0.12);stroke-width:2;}',
    '.dwcc-spotlight .valance{fill:var(--a3);}.dwcc-spotlight .lamp{fill:#ffffff;}',
    '.dwcc-suit .sway{transform-origin:66px 6px;animation:dwcc-sway 3.2s ease-in-out infinite alternate;}',
    '.dwcc-suit .hook,.dwcc-suit .bar{fill:none;stroke:var(--a4);stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round;}',
    '.dwcc-suit .jacket{fill:var(--a1);stroke:rgba(255,255,255,0.4);stroke-width:1.2;stroke-linejoin:round;}',
    '.dwcc-suit .shirt{fill:#ffffff;}.dwcc-suit .lapel{fill:rgba(255,255,255,0.08);stroke:rgba(255,255,255,0.4);stroke-width:1.2;stroke-linejoin:round;}',
    '.dwcc-suit .seam{fill:none;stroke:rgba(255,255,255,0.18);stroke-width:1;}',
    '.dwcc-suit .tie,.dwcc-suit .square,.dwcc-suit .btn{fill:var(--a3);}.dwcc-suit .pocket{stroke:rgba(255,255,255,0.4);stroke-width:1.2;}',
    '.dwcc-bouquet .sway{transform-origin:60px 120px;animation:dwcc-sway 3.4s ease-in-out infinite alternate;}',
    '.dwcc-bouquet .stem{stroke:#8fbf9a;stroke-width:2;}.dwcc-bouquet .leaf{fill:#8fbf9a;}',
    '.dwcc-bouquet .bloom{transform-box:fill-box;transform-origin:center;animation:dwcc-bloom 1.4s ease-out both;}',
    '.dwcc-bouquet .f0 .petal{fill:#ffffff;}.dwcc-bouquet .f1 .petal{fill:var(--a3);}.dwcc-bouquet .f2 .petal{fill:#f4a7c0;}.dwcc-bouquet .eye{fill:#f4b860;}',
    '.dwcc-bouquet .wrap{fill:var(--a4);}.dwcc-bouquet .crease{fill:none;stroke:var(--a3);stroke-width:1.2;}.dwcc-bouquet .bow{fill:var(--a3);}',
    '.dwcc-catbox .grey{fill:#9aa3ad;}.dwcc-catbox .pink{fill:#f4a7c0;}.dwcc-catbox .stripe{fill:none;stroke:#6f7882;stroke-width:2.4;stroke-linecap:round;}',
    '.dwcc-catbox .iris{fill:#f2c14e;}.dwcc-catbox .pupil{fill:#1d1d1d;}.dwcc-catbox .glint{fill:#ffffff;}',
    '.dwcc-catbox .eye{transform-box:fill-box;transform-origin:center;animation:dwcc-blink 4s ease-in-out infinite;}',
    '.dwcc-catbox .line{fill:none;stroke:#4a4f55;stroke-width:1.4;stroke-linecap:round;}.dwcc-catbox .whisker{fill:none;stroke:#6f7882;stroke-width:1.1;opacity:0.7;}',
    '.dwcc-catbox .peek{animation:dwcc-peek 4.2s ease-in-out infinite;}',
    '.dwcc-catbox .twitch{transform-origin:70px 46px;animation:dwcc-twitch 3s ease-in-out infinite;}',
    '.dwcc-catbox .box{fill:var(--a2);}.dwcc-catbox .rib{fill:var(--a3);}.dwcc-catbox .rim{fill:var(--a1);}',
    '.dwcc-poodle .fluff{fill:#f8dcc4;stroke:#e6b896;stroke-width:1.5;}.dwcc-poodle .muzzle{fill:#fff1e6;}.dwcc-poodle .dark{fill:#2a1a10;}',
    '.dwcc-poodle .tongue{fill:#f08aa0;transform-origin:60px 70px;animation:dwcc-pant 0.7s ease-in-out infinite alternate;}',
    '.dwcc-poodle .ribbon{fill:var(--a2);}.dwcc-poodle .bow{transform-origin:70px 38px;animation:dwcc-wobble 2.4s ease-in-out infinite alternate;}',
    '.dwcc-poodle .tail{transform-origin:76px 108px;animation:dwcc-wag 0.5s ease-in-out infinite alternate;}',
    '.dwcc-poodle .float{animation:dwcc-bob 2.6s ease-in-out infinite alternate;}',
    '.dwcc-poodle .string{fill:none;stroke:var(--a1);stroke-width:1;opacity:0.45;}.dwcc-poodle .balloon{fill:var(--a3);}.dwcc-poodle .gleam{fill:#ffffff;opacity:0.5;}',
    '.dwcc-tiara .float{animation:dwcc-bob 3s ease-in-out infinite alternate;}',
    '.dwcc-tiara .band{fill:none;stroke:var(--a2);stroke-width:4;stroke-linecap:round;}',
    '.dwcc-tiara .body{fill:var(--a4);stroke:var(--a2);stroke-width:2;stroke-linejoin:round;}',
    '.dwcc-tiara .top{fill:var(--a3);}.dwcc-tiara .side{fill:var(--a2);}.dwcc-tiara .pearl{fill:#ffffff;stroke:var(--a2);stroke-width:1;}',
    '.dwcc-tiara .tw{fill:var(--a3);transform-box:fill-box;transform-origin:center;animation:dwcc-twinkle 2.4s ease-in-out infinite;}',
    '.dwcc-bottle .glass{fill:var(--a1);}.dwcc-bottle .foil{fill:var(--a3);}.dwcc-bottle .label{fill:#ffffff;}',
    '.dwcc-bottle .mark{stroke:var(--a2);stroke-width:1.6;stroke-linecap:round;}.dwcc-bottle .sheen{stroke:#ffffff;stroke-width:2.4;stroke-linecap:round;opacity:0.25;}',
    '.dwcc-bottle .cork{fill:#d9b48a;transform-box:fill-box;transform-origin:center;animation:dwcc-cork 3s ease-out infinite;}',
    '.dwcc-bottle .spray{opacity:0;transform-box:fill-box;transform-origin:center;animation:dwcc-spray 3s ease-out infinite;}',
    '.dwcc-bottle .spray.c0{fill:var(--a3);}.dwcc-bottle .spray.c1{fill:var(--a2);}',
    '.dwcc-teacup .steam{fill:none;stroke:var(--a2);stroke-width:2.6;stroke-linecap:round;opacity:0;animation:dwcc-steam 3s ease-out infinite;}',
    '.dwcc-teacup .saucer,.dwcc-teacup .cup{fill:#ffffff;stroke:var(--a2);stroke-width:2;}.dwcc-teacup .handle{fill:none;stroke:var(--a2);stroke-width:4;stroke-linecap:round;}',
    '.dwcc-teacup .tea{fill:#b07a4a;}.dwcc-teacup .dot{fill:var(--a3);}',
    '.dwcc-teacup .m1{fill:var(--a3);}.dwcc-teacup .m2{fill:var(--a2);opacity:0.8;}.dwcc-teacup .fill{fill:#ffffff;}',
    '.dwcc-butterflies .flutter{animation:dwcc-flutter 6s ease-in-out infinite;}',
    '.dwcc-butterflies .wings{transform-box:fill-box;transform-origin:center;animation:dwcc-flap 0.5s ease-in-out infinite alternate;}',
    '.dwcc-butterflies .up{fill:var(--a2);}.dwcc-butterflies .low{fill:var(--a3);}.dwcc-butterflies .spot{fill:#ffffff;}',
    '.dwcc-butterflies .body{fill:var(--a1);}.dwcc-butterflies .ant{fill:none;stroke:var(--a1);stroke-width:1.2;stroke-linecap:round;}',
    '.dwcc-hearts .bob{animation:dwcc-bob 3.2s ease-in-out infinite alternate;}',
    '.dwcc-hearts .string{fill:none;stroke:currentColor;stroke-width:1;opacity:0.45;}',
    '.dwcc-hearts .b0{fill:var(--d0);}.dwcc-hearts .b1{fill:var(--d1);}.dwcc-hearts .b3{fill:var(--d3);}.dwcc-hearts .gleam{fill:#ffffff;opacity:0.5;}',
    '.dwcc-disco .cord{stroke:var(--a3);stroke-width:1.6;}',
    '.dwcc-disco .ball{fill:var(--a4);}.dwcc-disco .grid{fill:none;stroke:var(--a2);stroke-width:1.2;opacity:0.55;}',
    '.dwcc-disco .spin{transform-origin:60px 58px;animation:dwcc-squeeze 2.4s ease-in-out infinite alternate;}',
    '.dwcc-disco .glint{fill:#ffffff;transform-box:fill-box;transform-origin:center;animation:dwcc-twinkle 1.6s ease-in-out infinite;}',
    '.dwcc-disco .flecks{transform-origin:60px 58px;animation:dwcc-spin 12s linear infinite;}',
    '.dwcc-disco .fleck{fill:#ffffff;transform-box:fill-box;transform-origin:center;animation:dwcc-twinkle 1.6s ease-in-out infinite;}',
    '@keyframes dwcc-bloom{0%{transform:scale(0) rotate(-40deg);}70%{transform:scale(1.12) rotate(4deg);}100%{transform:scale(1) rotate(0deg);}}',
    '@keyframes dwcc-peek{0%,100%{transform:translateY(7px);}22%,78%{transform:translateY(0);}}',
    '@keyframes dwcc-twitch{0%,80%,100%{transform:rotate(0deg);}85%{transform:rotate(-12deg);}90%{transform:rotate(4deg);}}',
    '@keyframes dwcc-cork{0%,20%{transform:translate(0,0) rotate(0deg);opacity:1;}45%{transform:translate(26px,-34px) rotate(200deg);opacity:1;}60%,90%{transform:translate(34px,-46px) rotate(260deg);opacity:0;}100%{transform:translate(0,0);opacity:1;}}',
    '@keyframes dwcc-spray{0%,20%{transform:translate(0,0);opacity:0;}26%{opacity:1;}70%{opacity:0.9;}100%{transform:translate(var(--tx),var(--ty));opacity:0;}}',
    '@keyframes dwcc-flap{from{transform:scaleX(1);}to{transform:scaleX(0.35);}}',
    '@keyframes dwcc-flutter{0%,100%{transform:translate(0,0);}25%{transform:translate(4px,-6px);}50%{transform:translate(-3px,-10px);}75%{transform:translate(-5px,-3px);}}',
    '@keyframes dwcc-squeeze{from{transform:scaleX(1);}to{transform:scaleX(0.55);}}',
    '.dwcc-shop .wall{fill:#ffffff;stroke:var(--a1);stroke-width:2;}.dwcc-shop .board{fill:var(--a1);}.dwcc-shop .post{stroke:var(--a1);stroke-width:2;}',
    '.dwcc-shop .word{fill:#ffffff;font-family:"DM Sans",Arial,sans-serif;font-size:8px;letter-spacing:3px;text-anchor:middle;}',
    '.dwcc-shop .aw0{fill:var(--a2);}.dwcc-shop .aw1{fill:var(--a4);}',
    '.dwcc-shop .win{fill:var(--a4);stroke:var(--a1);stroke-width:2;}.dwcc-shop .item.a{fill:var(--a2);}.dwcc-shop .item.b{fill:var(--a3);}',
    '.dwcc-shop .door{fill:var(--a2);}.dwcc-shop .pane{fill:var(--a4);}.dwcc-shop .knob{fill:var(--a3);}.dwcc-shop .step{fill:var(--a1);}',
    '.dwcc-shop .sign{transform-origin:83px 58px;animation:dwcc-wobble 1.8s ease-in-out infinite alternate;}',
    '.dwcc-shop .cord{stroke:var(--a1);stroke-width:0.8;}.dwcc-shop .tag{fill:#ffffff;stroke:var(--a1);stroke-width:1;}',
    '.dwcc-shop .open{fill:var(--a1);font-family:"DM Sans",Arial,sans-serif;font-size:5px;font-weight:700;letter-spacing:0.6px;text-anchor:middle;}',
    '.dwcc-shop .tw,.dwcc-plant .tw,.dwcc-bag .tw{fill:var(--a3);transform-box:fill-box;transform-origin:center;animation:dwcc-twinkle 2.4s ease-in-out infinite;}',
    '.dwcc-lapcat .lid{fill:var(--a1);}.dwcc-lapcat .screen{fill:var(--a4);}.dwcc-lapcat .base{fill:#cfd6d2;}',
    '.dwcc-lapcat .type{fill:var(--a2);transform-box:fill-box;transform-origin:left center;animation:dwcc-type 3.2s steps(8) infinite;}',
    '.dwcc-lapcat .t2{animation-delay:0.4s;}.dwcc-lapcat .t3{animation-delay:0.8s;}.dwcc-lapcat .t4{animation-delay:1.2s;}',
    '.dwcc-lapcat .cream{fill:#f6efe4;}.dwcc-lapcat .orange{fill:#e39a4c;}.dwcc-lapcat .black{fill:#2b2b2b;}.dwcc-lapcat .pink{fill:#f4a7c0;}',
    '.dwcc-lapcat .tail{fill:none;stroke:#e39a4c;stroke-width:6;stroke-linecap:round;transform-origin:36px 62px;animation:dwcc-flop 2s ease-in-out infinite alternate;}',
    '.dwcc-lapcat .sleep{fill:none;stroke:#2b2b2b;stroke-width:1.5;stroke-linecap:round;}.dwcc-lapcat .whisker{fill:none;stroke:#9a8f84;stroke-width:1;}',
    '.dwcc-lapcat .zz{fill:var(--a2);font-family:"Libre Bodoni",Georgia,serif;font-size:9px;opacity:0;animation:dwcc-zz 3s ease-out infinite;}',
    '.dwcc-lapcat .z2{animation-delay:0.6s;font-size:11px;}.dwcc-lapcat .z3{animation-delay:1.2s;font-size:13px;}',
    '.dwcc-corgi .trot{animation:dwcc-bob 0.8s ease-in-out infinite alternate;}',
    '.dwcc-corgi .coat{fill:#e08a3c;}.dwcc-corgi .white{fill:#ffffff;stroke:#ead9c9;stroke-width:1.2;}.dwcc-corgi .far{fill:#e9d8c8;}.dwcc-corgi .cream{fill:#f6d7b8;}',
    '.dwcc-corgi .pink{fill:#f4b7a0;}.dwcc-corgi .dark{fill:#1d120a;}.dwcc-corgi .glint{fill:#ffffff;}',
    '.dwcc-corgi .fluff{transform-origin:34px 64px;animation:dwcc-wag 0.4s ease-in-out infinite alternate;}',
    '.dwcc-corgi .box{fill:#c89a62;}.dwcc-corgi .strap{fill:var(--a2);}.dwcc-corgi .label{fill:#ffffff;}',
    '.dwcc-rocket .fly{animation:dwcc-bob 1.2s ease-in-out infinite alternate;}',
    '.dwcc-rocket .hull{fill:#ffffff;}.dwcc-rocket .port{fill:var(--a2);stroke:var(--a3);stroke-width:3;}.dwcc-rocket .fin{fill:var(--a3);stroke:var(--a3);stroke-width:2;}',
    '.dwcc-rocket .nozzle{fill:var(--a4);}.dwcc-rocket .flame{fill:#f2b544;}.dwcc-rocket .core{fill:#ffffff;}',
    '.dwcc-rocket .burn{transform-origin:60px 78px;animation:dwcc-thrust 0.25s ease-in-out infinite alternate;}',
    '.dwcc-rocket .streak{stroke:#ffffff;stroke-width:1.5;stroke-linecap:round;opacity:0;animation:dwcc-streak 1.6s linear infinite;}',
    '.dwcc-rocket .puff{fill:#ffffff;opacity:0;transform-box:fill-box;transform-origin:center;animation:dwcc-puff 1.2s ease-out infinite;}',
    '.dwcc-chart .axis{stroke:rgba(255,255,255,0.5);stroke-width:2;stroke-linecap:round;}',
    '.dwcc-chart .bar{transform-box:fill-box;transform-origin:center bottom;animation:dwcc-grow 1.2s ease-out both;}',
    '.dwcc-chart .b0{fill:var(--a4);opacity:0.6;}.dwcc-chart .b1{fill:var(--a4);opacity:0.75;}.dwcc-chart .b2{fill:var(--a3);}.dwcc-chart .b3{fill:#ffffff;}',
    '.dwcc-chart .trend{fill:none;stroke:#ffffff;stroke-width:3;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:120;animation:dwcc-draw-t 1.8s ease-out 0.8s both;}',
    '.dwcc-chart .tip{fill:#ffffff;opacity:0;animation:dwcc-fadein 0.4s ease-out 2.4s both;}',
    '.dwcc-plant .stem{fill:none;stroke:#6fa77b;stroke-width:3;stroke-linecap:round;stroke-dasharray:60;animation:dwcc-draw-s 1.2s ease-out both;}',
    '.dwcc-plant .leaf{fill:#8fbf9a;}.dwcc-plant .grow{transform-box:fill-box;transform-origin:center;animation:dwcc-bloom 1s ease-out both;}',
    '.dwcc-plant .bud{fill:var(--a3);animation:dwcc-fadein 0.6s ease-out 1.4s both;}',
    '.dwcc-plant .pot{fill:var(--a3);}.dwcc-plant .rim{fill:var(--a2);}.dwcc-dark .dwcc-plant .rim{fill:var(--a4);}',
    '.dwcc-bulb .glow{fill:var(--a3);opacity:0.12;transform-origin:60px 46px;animation:dwcc-halo 2.4s ease-in-out infinite;}',
    '.dwcc-bulb .ray{stroke:var(--a3);stroke-width:3;stroke-linecap:round;animation:dwcc-gleam 2.4s ease-in-out infinite;}',
    '.dwcc-bulb .glass{fill:rgba(255,255,255,0.14);stroke:#ffffff;stroke-width:2;}',
    '.dwcc-bulb .wire{fill:none;stroke:var(--a3);stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round;animation:dwcc-buzz 2.4s linear infinite;}',
    '.dwcc-bulb .cap{fill:var(--a4);}',
    '.dwcc-bag .hop{animation:dwcc-bob 1.8s ease-in-out infinite alternate;}',
    '.dwcc-bag .handle{fill:none;stroke:var(--a3);stroke-width:4;stroke-linecap:round;}.dwcc-bag .body{fill:var(--a4);}.dwcc-bag .fold{fill:var(--a3);}',
    '.dwcc-bag .heart{fill:var(--a2);transform-origin:60px 78px;animation:dwcc-beat 2.4s ease-in-out infinite;}',
    '.dwcc-bag .word{fill:var(--a2);font-family:"DM Sans",Arial,sans-serif;font-size:6px;letter-spacing:2px;text-anchor:middle;}',
    '@keyframes dwcc-type{0%{transform:scaleX(0);}60%,100%{transform:scaleX(1);}}',
    '@keyframes dwcc-zz{0%{transform:translate(0,4px);opacity:0;}30%{opacity:0.9;}100%{transform:translate(4px,-8px);opacity:0;}}',
    '@keyframes dwcc-thrust{from{transform:scaleY(0.85);}to{transform:scaleY(1.12);}}',
    '@keyframes dwcc-streak{0%{transform:translateY(0);opacity:0;}20%{opacity:0.7;}100%{transform:translateY(90px);opacity:0;}}',
    '@keyframes dwcc-puff{0%{transform:scale(0.4);opacity:0.5;}100%{transform:scale(1.6) translateY(4px);opacity:0;}}',
    '@keyframes dwcc-grow{from{transform:scaleY(0);}to{transform:scaleY(1);}}',
    '@keyframes dwcc-draw-t{from{stroke-dashoffset:120;}to{stroke-dashoffset:0;}}',
    '@keyframes dwcc-fadein{from{opacity:0;}to{opacity:1;}}',
    '@keyframes dwcc-buzz{0%,100%{opacity:1;}48%{opacity:1;}50%{opacity:0.4;}52%{opacity:1;}70%{opacity:0.7;}72%{opacity:1;}}',
    '.dwcc-env .float{animation:dwcc-bob 3s ease-in-out infinite alternate;}',
    '.dwcc-env .back{fill:var(--a4);}.dwcc-env .paper{fill:#ffffff;stroke:var(--a3);stroke-width:1.2;}.dwcc-env .ln{stroke:var(--a3);stroke-width:2;stroke-linecap:round;}',
    '.dwcc-env .letter{animation:dwcc-letter 4s ease-in-out infinite;}',
    '.dwcc-env .front{fill:#ffffff;stroke:var(--a2);stroke-width:1.6;stroke-linejoin:round;}.dwcc-env .fold{fill:none;stroke:var(--a3);stroke-width:1.2;}',
    '.dwcc-env .seal{fill:var(--a2);transform-origin:60px 70px;animation:dwcc-beat 2.4s ease-in-out infinite;}',
    '.dwcc-art .rise{fill:var(--a3);opacity:0;transform-box:fill-box;transform-origin:center;animation:dwcc-heartrise 3.2s ease-out infinite;}',
    '.dwcc-curlcat .breathe{transform-origin:60px 96px;animation:dwcc-breath 3.6s ease-in-out infinite;}',
    '.dwcc-curlcat .fur{fill:#ffffff;stroke:#d9cfea;stroke-width:1.5;}.dwcc-curlcat .pink{fill:#f4a7c0;}.dwcc-curlcat .blush{fill:#f4a7c0;opacity:0.5;}',
    '.dwcc-curlcat .tailline{fill:none;stroke:#d9cfea;stroke-width:11;stroke-linecap:round;}.dwcc-curlcat .tailfill{fill:none;stroke:#ffffff;stroke-width:8;stroke-linecap:round;}',
    '.dwcc-curlcat .lid{fill:none;stroke:#6b6080;stroke-width:1.4;stroke-linecap:round;}',
    '.dwcc-liedog .gold{fill:#e6b56a;}.dwcc-liedog .deep{fill:#c9944a;}.dwcc-liedog .snout{fill:#f3d9a8;}.dwcc-liedog .dark{fill:#2a1a10;}.dwcc-liedog .glint{fill:#ffffff;}',
    '.dwcc-liedog .paw{fill:#e6b56a;stroke:#c9944a;stroke-width:1.2;}.dwcc-liedog .brow{fill:none;stroke:#c9944a;stroke-width:2;stroke-linecap:round;}',
    '.dwcc-liedog .brows{animation:dwcc-brow 3.4s ease-in-out infinite;}',
    '.dwcc-liedog .tail{fill:none;stroke:#e6b56a;stroke-width:5;stroke-linecap:round;transform-origin:94px 88px;animation:dwcc-wag 0.6s ease-in-out infinite alternate;}',
    '.dwcc-liedog .ear.l{transform-origin:44px 58px;animation:dwcc-flop 2.4s ease-in-out infinite alternate;}.dwcc-liedog .ear.r{transform-origin:76px 58px;animation:dwcc-flop 2.4s ease-in-out infinite alternate-reverse;}',
    '.dwcc-umbrella .drop{stroke:var(--a2);stroke-width:1.6;stroke-linecap:round;opacity:0;}',
    '.dwcc-umbrella .short{animation:dwcc-rain-s 1.2s linear infinite;}.dwcc-umbrella .long{animation:dwcc-rain-l 1.2s linear infinite;}',
    '.dwcc-umbrella .sway{transform-origin:60px 96px;animation:dwcc-sway 3s ease-in-out infinite alternate;}',
    '.dwcc-umbrella .canopy{fill:var(--a2);}.dwcc-umbrella .rib{fill:none;stroke:var(--a1);stroke-width:1.2;opacity:0.35;}',
    '.dwcc-umbrella .shaft,.dwcc-umbrella .hook{fill:none;stroke:var(--a1);stroke-width:2.5;stroke-linecap:round;}',
    '.dwcc-umbrella .heart{fill:#f08aa0;transform-origin:60px 80px;animation:dwcc-beat 2.4s ease-in-out infinite;}',
    '.dwcc-cloudsun .rays{transform-origin:76px 44px;animation:dwcc-spin 24s linear infinite;}.dwcc-cloudsun .ray{stroke:#f2b544;stroke-width:3;stroke-linecap:round;}',
    '.dwcc-cloudsun .sun{fill:#f2b544;}.dwcc-cloudsun .edge{fill:#ecd9a0;transform:translate(0,1.5px);}.dwcc-cloudsun .puff{fill:#ffffff;}',
    '.dwcc-cloudsun .drift{animation:dwcc-drift 6s ease-in-out infinite alternate;}',
    '.dwcc-moon .glow{fill:#ffffff;opacity:0.08;transform-origin:56px 58px;animation:dwcc-halo 4s ease-in-out infinite;}',
    '.dwcc-moon .rock{transform-origin:60px 58px;animation:dwcc-wobble 4s ease-in-out infinite alternate;}',
    '.dwcc-moon .crescent{fill:var(--a4);}.dwcc-moon .lid{fill:none;stroke:var(--a2);stroke-width:1.8;stroke-linecap:round;}.dwcc-moon .blush{fill:var(--a3);opacity:0.6;}',
    '.dwcc-moon .tw{fill:#ffffff;transform-box:fill-box;transform-origin:center;animation:dwcc-twinkle 2.8s ease-in-out infinite;}',
    '.dwcc-tulip .sway{transform-origin:60px 86px;animation:dwcc-wobble 3.4s ease-in-out infinite alternate;}',
    '.dwcc-tulip .stem{fill:none;stroke:#6fa77b;stroke-width:3;stroke-linecap:round;}.dwcc-tulip .leaf{fill:#8fbf9a;}',
    '.dwcc-tulip .bloom{fill:var(--a2);}.dwcc-tulip .sheen{fill:none;stroke:#ffffff;stroke-width:2;stroke-linecap:round;opacity:0.35;}',
    '.dwcc-tulip .vase{fill:var(--a4);stroke:var(--a2);stroke-width:1.5;}.dwcc-tulip .band{fill:var(--a3);}',
    '.dwcc-tulip .fall{fill:var(--a2);opacity:0;transform-box:fill-box;transform-origin:center;animation:dwcc-petalfall 5s ease-in infinite 1s;}',
    '.dwcc-plane .trail{fill:none;stroke:var(--a2);stroke-width:2;stroke-linecap:round;stroke-dasharray:4 6;animation:dwcc-dash 1.4s linear infinite;}',
    '.dwcc-plane .fly{animation:dwcc-bob 1.6s ease-in-out infinite alternate;}',
    '.dwcc-plane .wing{fill:#ffffff;stroke:var(--a1);stroke-width:1.4;stroke-linejoin:round;}.dwcc-plane .wingfold{fill:var(--a4);stroke:var(--a1);stroke-width:1.4;stroke-linejoin:round;}',
    '.dwcc-plane .crease{fill:none;stroke:var(--a1);stroke-width:1.2;}',
    '.dwcc-plane .tiny{fill:var(--a3);transform-box:fill-box;transform-origin:center;animation:dwcc-twinkle 2.4s ease-in-out infinite;}',
    '@keyframes dwcc-letter{0%,100%{transform:translateY(10px);}40%,70%{transform:translateY(0);}}',
    '@keyframes dwcc-heartrise{0%{transform:translateY(8px) scale(0.6);opacity:0;}25%{opacity:0.9;}100%{transform:translateY(-14px) scale(1);opacity:0;}}',
    '@keyframes dwcc-breath{0%,100%{transform:scale(1,1);}50%{transform:scale(1.02,1.05);}}',
    '@keyframes dwcc-brow{0%,70%,100%{transform:translateY(0);}78%,88%{transform:translateY(-2px);}}',
    '@keyframes dwcc-rain-s{0%{transform:translateY(0);opacity:0;}20%{opacity:0.6;}100%{transform:translateY(26px);opacity:0;}}',
    '@keyframes dwcc-rain-l{0%{transform:translateY(0);opacity:0;}15%{opacity:0.6;}100%{transform:translateY(90px);opacity:0;}}',
    '@keyframes dwcc-drift{from{transform:translateX(-12px);}to{transform:translateX(6px);}}',
    '@keyframes dwcc-petalfall{0%{transform:translate(0,0) rotate(0deg);opacity:0;}10%{opacity:0.9;}100%{transform:translate(10px,64px) rotate(160deg);opacity:0;}}',
    '@keyframes dwcc-dash{to{stroke-dashoffset:-20;}}',
    '.dwcc-medal .swing{transform-origin:60px 6px;animation:dwcc-sway 2.6s ease-in-out infinite alternate;}',
    '.dwcc-medal .a{fill:var(--a2);}.dwcc-medal .b{fill:var(--a3);}',
    '.dwcc-medal .disc{fill:#e0b64a;stroke:#c9982f;stroke-width:3;}.dwcc-medal .inner{fill:none;stroke:#f3d27a;stroke-width:1.5;}.dwcc-medal .emblem{fill:#fff3c4;}',
    '.dwcc-medal .shine{fill:none;stroke:#ffffff;stroke-width:2.4;stroke-linecap:round;animation:dwcc-gleam 2.4s ease-in-out infinite;}',
    '.dwcc-medal .tw,.dwcc-grad .tw,.dwcc-stars5 .tw{fill:var(--a3);transform-box:fill-box;transform-origin:center;animation:dwcc-twinkle 2.4s ease-in-out infinite;}',
    '.dwcc-siamese .cream{fill:#f3e6d3;}.dwcc-siamese .point{fill:#5b4334;}.dwcc-siamese .mask{fill:#8a6a55;opacity:0.75;}',
    '.dwcc-siamese .iris{fill:#6fb7e6;}.dwcc-siamese .pupil{fill:#1d1d1d;}.dwcc-siamese .nose{fill:#3b2a20;}',
    '.dwcc-siamese .smile{fill:none;stroke:#3b2a20;stroke-width:1.3;stroke-linecap:round;}.dwcc-siamese .whisker{fill:none;stroke:#ffffff;stroke-width:1.1;opacity:0.75;}',
    '.dwcc-siamese .tail{fill:none;stroke:#5b4334;stroke-width:7;stroke-linecap:round;transform-origin:80px 114px;animation:dwcc-swish 2.2s ease-in-out infinite alternate;}',
    '.dwcc-siamese .arm{fill:none;stroke:#f3e6d3;stroke-width:10;stroke-linecap:round;}',
    '.dwcc-siamese .wave{transform-origin:72px 100px;animation:dwcc-wave 0.9s ease-in-out infinite alternate;}',
    '.dwcc-siamese .tw{fill:#ffffff;transform-box:fill-box;transform-origin:center;animation:dwcc-twinkle 1.8s ease-in-out infinite;}',
    '.dwcc-dalm .white{fill:#ffffff;stroke:#e6cfca;stroke-width:1.4;}.dwcc-dalm .spot,.dwcc-dalm .black{fill:#1f1f1f;}.dwcc-dalm .dark{fill:#1f1f1f;}.dwcc-dalm .glint{fill:#ffffff;}',
    '.dwcc-dalm .muzzle{fill:#ffffff;}.dwcc-dalm .tongue{fill:#f08aa0;}.dwcc-dalm .line{fill:none;stroke:#1f1f1f;stroke-width:1.3;stroke-linecap:round;}',
    '.dwcc-dalm .tail{fill:none;stroke:#ffffff;stroke-width:5;stroke-linecap:round;transform-origin:80px 106px;animation:dwcc-wag 0.45s ease-in-out infinite alternate;}',
    '.dwcc-dalm .ear.l{transform-origin:43px 43px;animation:dwcc-flop 2s ease-in-out infinite alternate;}.dwcc-dalm .ear.r{transform-origin:77px 43px;animation:dwcc-flop 2s ease-in-out infinite alternate-reverse;}',
    '.dwcc-dalm .petal{fill:var(--a2);}.dwcc-dalm .centre{fill:var(--a3);}.dwcc-dalm .tails{fill:var(--a2);}',
    '.dwcc-dalm .rosette{transform-origin:60px 78px;animation:dwcc-wobble 2.4s ease-in-out infinite alternate;}',
    '.dwcc-grad .toss{animation:dwcc-toss 3.2s ease-in-out infinite;}',
    '.dwcc-grad .board,.dwcc-grad .cap{fill:#0b0f1c;stroke:var(--a4);stroke-width:1.2;stroke-linejoin:round;}',
    '.dwcc-grad .button,.dwcc-grad .end{fill:var(--a3);}.dwcc-grad .cord{fill:none;stroke:var(--a3);stroke-width:2;stroke-linejoin:round;}',
    '.dwcc-grad .tassel{transform-origin:88px 44px;animation:dwcc-wobble 1.4s ease-in-out infinite alternate;}',
    '.dwcc-grad .paper{fill:#ffffff;}.dwcc-grad .roll{fill:#f1ead8;stroke:#d8ccb0;stroke-width:1;}.dwcc-grad .tie{fill:var(--a3);}',
    '.dwcc-ribbon .fold{fill:var(--a1);opacity:0.35;}.dwcc-ribbon .loop{stroke:var(--a1);stroke-width:1;stroke-opacity:0.4;}.dwcc-ribbon .band,.dwcc-ribbon .loop,.dwcc-ribbon .tailr{fill:var(--a2);}.dwcc-ribbon .knot{fill:var(--a1);}',
    '.dwcc-ribbon .ring{fill:none;stroke:var(--a1);stroke-width:2.6;}.dwcc-ribbon .arm{stroke:var(--a1);stroke-width:2.6;stroke-linecap:round;}',
    '.dwcc-ribbon .blade{fill:#d7dde3;stroke:#8a96a3;stroke-width:1;stroke-linejoin:round;}.dwcc-ribbon .pivot{fill:var(--a1);}',
    '.dwcc-ribbon .sa{transform-origin:38px 44px;animation:dwcc-snip-a 1.2s ease-in-out infinite;}',
    '.dwcc-ribbon .sb{transform-origin:38px 44px;animation:dwcc-snip-b 1.2s ease-in-out infinite;}',
    '.dwcc-ribbon .snip{fill:var(--a3);opacity:0;transform-box:fill-box;transform-origin:center;animation:dwcc-snippop 1.2s ease-out infinite;}',
    '.dwcc-bull .r0{fill:var(--a4);}.dwcc-bull .r1{fill:var(--a2);}.dwcc-bull .r2{fill:var(--a3);}',
    '.dwcc-bull .hit{fill:none;stroke:#ffffff;stroke-width:2;opacity:0;transform-origin:56px 62px;animation:dwcc-hit 3.6s ease-out infinite;}',
    '.dwcc-bull .arrow{animation:dwcc-arrow 3.6s ease-out infinite;}',
    '.dwcc-bull .shaft{stroke:#ffffff;stroke-width:3;stroke-linecap:round;}.dwcc-bull .fletch{fill:var(--a3);}',
    '.dwcc-stars5 .big{transform-origin:60px 30px;animation:dwcc-breathe 2.6s ease-in-out infinite alternate;}',
    '.dwcc-stars5 .gold{fill:var(--a3);}.dwcc-stars5 .gleam{fill:#ffffff;opacity:0.35;}',
    '.dwcc-stars5 .empty{fill:none;stroke:var(--a2);stroke-width:1.4;stroke-linejoin:round;}',
    '.dwcc-stars5 .fillstar{fill:var(--a3);transform-box:fill-box;transform-origin:center;animation:dwcc-bloom 0.6s ease-out both;}',
    '.dwcc-bunting .line{fill:none;stroke:var(--a1);stroke-width:1.2;}',
    '.dwcc-bunting .flag{animation:dwcc-wobble 2.2s ease-in-out infinite alternate;}',
    '.dwcc-bunting .p0{fill:var(--a2);}.dwcc-bunting .p1{fill:var(--a3);}.dwcc-bunting .p2{fill:var(--a1);}',
    '.dwcc-bunting .lt{font-family:"Libre Bodoni",Georgia,serif;font-size:9px;text-anchor:middle;}.dwcc-bunting .l0,.dwcc-bunting .l2{fill:#ffffff;}.dwcc-bunting .l1{fill:var(--a1);}',
    '@keyframes dwcc-wave{from{transform:rotate(-14deg);}to{transform:rotate(10deg);}}',
    '@keyframes dwcc-toss{0%,100%{transform:translateY(0) rotate(0deg);}40%{transform:translateY(-10px) rotate(-8deg);}60%{transform:translateY(-12px) rotate(6deg);}}',
    '@keyframes dwcc-snip-a{0%,100%{transform:rotate(-12deg);}50%{transform:rotate(0deg);}}',
    '@keyframes dwcc-snip-b{0%,100%{transform:rotate(12deg);}50%{transform:rotate(0deg);}}',
    '@keyframes dwcc-snippop{0%,40%{opacity:0;transform:scale(0.3);}55%{opacity:1;transform:scale(1.1);}80%,100%{opacity:0;transform:scale(0.6);}}',
    '@keyframes dwcc-arrow{0%{transform:translate(46px,-38px);opacity:0;}8%{opacity:1;}20%{transform:translate(0,0);}24%{transform:translate(1.5px,-1.2px);}28%,100%{transform:translate(0,0);opacity:1;}}',
    '@keyframes dwcc-hit{0%,19%{opacity:0;transform:scale(1);}22%{opacity:0.9;}45%,100%{opacity:0;transform:scale(2.6);}}',
    '.dwcc-tux .black{fill:#232323;}.dwcc-tux .white{fill:#ffffff;}.dwcc-tux .pink{fill:#f4a7c0;}.dwcc-tux .iris{fill:#b8d65a;}.dwcc-tux .pupil{fill:#111111;}',
    '.dwcc-tux .smile{fill:none;stroke:#555555;stroke-width:1.3;stroke-linecap:round;}.dwcc-tux .whisker{fill:none;stroke:#bbbbbb;stroke-width:1.1;}',
    '.dwcc-tux .tail{fill:none;stroke:#232323;stroke-width:7;stroke-linecap:round;transform-origin:82px 112px;animation:dwcc-swish 2.2s ease-in-out infinite alternate;}',
    '.dwcc-tux .nodhead{transform-origin:60px 78px;animation:dwcc-nod 2.6s ease-in-out infinite alternate;}',
    '.dwcc-tux .heart{fill:#f08aa0;transform-origin:60px 96px;animation:dwcc-beat 2.2s ease-in-out infinite;}',
    '.dwcc-pug .fawn{fill:#e8c79a;}.dwcc-pug .chest{fill:#f3dcb8;}.dwcc-pug .mask{fill:#3a2e28;}.dwcc-pug .eye{fill:#1d1410;}.dwcc-pug .glint{fill:#ffffff;}.dwcc-pug .nose{fill:#111111;}',
    '.dwcc-pug .wrinkle{fill:none;stroke:#b8925f;stroke-width:1.6;stroke-linecap:round;}.dwcc-pug .curl{fill:none;stroke:#e8c79a;stroke-width:5;stroke-linecap:round;}',
    '.dwcc-pug .tongue{fill:#f08aa0;transform-origin:60px 70px;animation:dwcc-pant 0.6s ease-in-out infinite alternate;}',
    '.dwcc-pug .ear.l{transform-origin:46px 38px;animation:dwcc-flop 1.8s ease-in-out infinite alternate;}.dwcc-pug .ear.r{transform-origin:74px 38px;animation:dwcc-flop 1.8s ease-in-out infinite alternate-reverse;}',
    '.dwcc-jar .glass{fill:rgba(255,255,255,0.7);}.dwcc-jar .front{fill:none;stroke:var(--a2);stroke-width:2;}.dwcc-jar .rim{fill:var(--a2);}',
    '.dwcc-jar .h0{fill:var(--a2);}.dwcc-jar .h1{fill:var(--a3);}.dwcc-jar .h2{fill:#f08aa0;}',
    '.dwcc-jar .tag{fill:#ffffff;stroke:var(--a3);stroke-width:1;}.dwcc-jar .word{fill:var(--a2);font-family:"DM Sans",Arial,sans-serif;font-size:6px;letter-spacing:1.6px;text-anchor:middle;}',
    '.dwcc-jar .sheen{stroke:#ffffff;stroke-width:3;stroke-linecap:round;opacity:0.7;}',
    '.dwcc-jar .drop{fill:#f08aa0;opacity:0;animation:dwcc-jardrop 2.8s ease-in infinite;}',
    '.dwcc-sunfl .sway{transform-origin:60px 116px;animation:dwcc-wobble 3.6s ease-in-out infinite alternate;}',
    '.dwcc-sunfl .stem{fill:none;stroke:#6fa77b;stroke-width:3.4;stroke-linecap:round;}.dwcc-sunfl .leaf{fill:#8fbf9a;}',
    '.dwcc-sunfl .head{transform-origin:60px 42px;animation:dwcc-spin 30s linear infinite;}',
    '.dwcc-sunfl .petal{fill:#f4b860;}.dwcc-sunfl .disc{fill:#6b3f22;}.dwcc-sunfl .seed{fill:#a0703f;}',
    '.dwcc-laurel .lf{transform-box:fill-box;transform-origin:center;animation:dwcc-bloom 0.7s ease-out both;}',
    '.dwcc-laurel .leaf0{fill:var(--a3);}.dwcc-laurel .leaf1{fill:var(--a4);}',
    '.dwcc-laurel .ty{fill:#ffffff;font-family:"Libre Bodoni",Georgia,serif;font-size:11px;letter-spacing:2.4px;text-anchor:middle;}',
    '.dwcc-laurel .bow{fill:var(--a3);}.dwcc-laurel .branch{fill:none;stroke:var(--a3);stroke-width:1.6;}',
    '@keyframes dwcc-jardrop{0%{transform:translateY(0);opacity:0;}15%{opacity:1;}70%{transform:translateY(62px);opacity:1;}85%,100%{transform:translateY(66px);opacity:0;}}',
    '.dwcc-sickcat .pillow{fill:#ffffff;stroke:var(--a4);stroke-width:1.5;}.dwcc-sickcat .fur{fill:#a98563;}.dwcc-sickcat .muzzle{fill:#f3e8dc;}',
    '.dwcc-sickcat .stripe{fill:none;stroke:#6e5238;stroke-width:2;stroke-linecap:round;}.dwcc-sickcat .lid{fill:none;stroke:#3b2a20;stroke-width:1.4;stroke-linecap:round;}.dwcc-sickcat .nose{fill:#f4a7c0;}',
    '.dwcc-sickcat .stick{stroke:#ffffff;stroke-width:3;stroke-linecap:round;}.dwcc-sickcat .mercury{stroke:#e5654e;stroke-width:1.2;stroke-linecap:round;}',
    '.dwcc-sickcat .therm{transform-origin:52px 66px;animation:dwcc-wobble 1.6s ease-in-out infinite alternate;}',
    '.dwcc-sickcat .ice{fill:var(--a3);}.dwcc-sickcat .cap{fill:var(--a2);}.dwcc-sickcat .pack{transform-origin:49px 44px;animation:dwcc-wobble 2.4s ease-in-out infinite alternate;}',
    '.dwcc-sickcat .duvet{fill:var(--a3);}.dwcc-sickcat .sheet{fill:none;stroke:#ffffff;stroke-width:4;opacity:0.85;}.dwcc-sickcat .quilt{fill:none;stroke:var(--a2);stroke-width:1.2;opacity:0.3;}',
    '.dwcc-sickcat .breathe,.dwcc-bed .breathe{transform-origin:66px 104px;animation:dwcc-breath 3.4s ease-in-out infinite;}',
    '.dwcc-conedog .white{fill:#ffffff;stroke:#d6e3d3;stroke-width:1.2;}.dwcc-conedog .saddle{fill:#2b2b2b;}.dwcc-conedog .tan{fill:#c98a4b;}.dwcc-conedog .brown{fill:#7a4a2a;}',
    '.dwcc-conedog .dark{fill:#1d120a;}.dwcc-conedog .brow{fill:none;stroke:#7a4a2a;stroke-width:1.6;stroke-linecap:round;}',
    '.dwcc-conedog .line{fill:none;stroke:#1d120a;stroke-width:1.3;stroke-linecap:round;}',
    '.dwcc-conedog .funnel{fill:rgba(255,255,255,0.55);stroke:#ffffff;stroke-width:2.4;}.dwcc-conedog .neck{fill:rgba(255,255,255,0.35);stroke:var(--a3);stroke-width:1.2;}',
    '.dwcc-conedog .cone{transform-origin:60px 56px;animation:dwcc-wobble 2.6s ease-in-out infinite alternate;}',
    '.dwcc-conedog .bandage{fill:#ffffff;stroke:#d6e3d3;stroke-width:1;}.dwcc-conedog .wrap{stroke:#d6e3d3;stroke-width:1;}',
    '.dwcc-conedog .tail{fill:none;stroke:#ffffff;stroke-width:5;stroke-linecap:round;transform-origin:80px 106px;animation:dwcc-wag 0.5s ease-in-out infinite alternate;}',
    '.dwcc-conedog .ear.l{transform-origin:45px 48px;animation:dwcc-flop 2.2s ease-in-out infinite alternate;}.dwcc-conedog .ear.r{transform-origin:75px 48px;animation:dwcc-flop 2.2s ease-in-out infinite alternate-reverse;}',
    '.dwcc-soup .steam{fill:none;stroke:var(--a3);stroke-width:2.6;stroke-linecap:round;opacity:0;animation:dwcc-steam 3s ease-out infinite;}',
    '.dwcc-soup .plate{fill:var(--a4);}.dwcc-soup .spoon{stroke:#b8c0c8;stroke-width:4;stroke-linecap:round;}',
    '.dwcc-soup .bowl{fill:#ffffff;stroke:var(--a2);stroke-width:2;}.dwcc-soup .band{fill:none;stroke:var(--a3);stroke-width:3;}',
    '.dwcc-soup .broth{fill:#f2c879;}.dwcc-soup .noodle{fill:none;stroke:#fff3c9;stroke-width:1.8;stroke-linecap:round;}.dwcc-soup .carrot{fill:#e5813e;}.dwcc-soup .pea{fill:#8fbf9a;}',
    '.dwcc-mend .pulse{transform-origin:60px 64px;animation:dwcc-beat 2.6s ease-in-out infinite;}',
    '.dwcc-mend .heart{fill:var(--a2);}.dwcc-mend .crack{fill:none;stroke:#ffffff;stroke-width:2;stroke-linejoin:round;opacity:0.6;}',
    '.dwcc-mend .plaster{fill:#f6dcc0;}.dwcc-mend .pad{fill:#ebc79e;}.dwcc-mend .hole{fill:#d7b38a;}',
    '.dwcc-mend .tw{fill:var(--a3);transform-box:fill-box;transform-origin:center;animation:dwcc-twinkle 2.4s ease-in-out infinite;}',
    '.dwcc-bed .window{fill:var(--a1);}.dwcc-bed .moon{fill:#f6ead0;}.dwcc-bed .frame{stroke:var(--a4);stroke-width:1.4;}',
    '.dwcc-bed .wood{fill:var(--a2);}.dwcc-bed .mattress{fill:#ffffff;stroke:var(--a4);stroke-width:1.4;}.dwcc-bed .pillow{fill:#ffffff;stroke:var(--a3);stroke-width:1.4;}',
    '.dwcc-bed .duvet{fill:var(--a3);}.dwcc-bed .dot{fill:#ffffff;opacity:0.7;}',
    '.dwcc-bed .zz{fill:var(--a2);font-family:"Libre Bodoni",Georgia,serif;font-size:9px;opacity:0;animation:dwcc-zz 3s ease-out infinite;}',
    '.dwcc-bed .z2{animation-delay:0.6s;font-size:11px;}.dwcc-bed .z3{animation-delay:1.2s;font-size:13px;}',
    '.dwcc-dove .glide{animation:dwcc-bob 3.4s ease-in-out infinite alternate;}',
    '.dwcc-dove .body,.dwcc-dove .wing{fill:#ffffff;stroke:#bcd3e4;stroke-width:1.2;stroke-linejoin:round;}.dwcc-dove .wing2{fill:#e6f0f7;stroke:#bcd3e4;stroke-width:1.2;}',
    '.dwcc-dove .vane{fill:none;stroke:#bcd3e4;stroke-width:1;}.dwcc-dove .beak{fill:#b8a68a;}.dwcc-dove .eye{fill:var(--a1);}',
    '.dwcc-dove .sprig{stroke:#8fbf9a;stroke-width:1.4;}.dwcc-dove .olive{fill:#8fbf9a;}',
    '.dwcc-dove .near{transform-origin:46px 58px;animation:dwcc-wingbeat 2.6s ease-in-out infinite alternate;}',
    '.dwcc-dove .far{transform-origin:50px 58px;animation:dwcc-wingbeat 2.6s ease-in-out infinite alternate-reverse;}',
    '.dwcc-lily .sway{transform-origin:60px 116px;animation:dwcc-wobble 4.4s ease-in-out infinite alternate;}',
    '.dwcc-lily .stem{fill:none;stroke:#7fae8a;stroke-width:2.4;stroke-linecap:round;}.dwcc-lily .leaf,.dwcc-lily .bud{fill:#9cc4a4;}',
    '.dwcc-lily .open{transform-box:fill-box;transform-origin:center;animation:dwcc-bloom 2s ease-out both;}',
    '.dwcc-lily .petal{fill:#ffffff;stroke:var(--a3);stroke-width:1.2;stroke-linejoin:round;}.dwcc-lily .inner{fill:var(--a4);}',
    '.dwcc-lily .stamen{stroke:var(--a2);stroke-width:0.8;}.dwcc-lily .anther{fill:var(--a2);}',
    '.dwcc-votive .halo{fill:#ffffff;opacity:0.06;transform-origin:60px 58px;animation:dwcc-halo 4s ease-in-out infinite;}',
    '.dwcc-votive .halo2{fill:#f4b860;opacity:0.12;transform-origin:60px 58px;animation:dwcc-halo 3s ease-in-out infinite;}',
    '.dwcc-votive .wax{fill:var(--a4);}.dwcc-votive .pool{fill:#ffffff;}.dwcc-votive .wick{stroke:var(--a1);stroke-width:1.6;}',
    '.dwcc-votive .glass{fill:rgba(255,255,255,0.12);stroke:rgba(255,255,255,0.55);stroke-width:1.4;}.dwcc-votive .glint{stroke:#ffffff;stroke-width:2;stroke-linecap:round;opacity:0.35;}',
    '.dwcc-fmn .sway{transform-origin:60px 108px;animation:dwcc-wobble 4s ease-in-out infinite alternate;}',
    '.dwcc-fmn .stem{fill:none;stroke:#7fae8a;stroke-width:1.4;}.dwcc-fmn .leaf{fill:#9cc4a4;}',
    '.dwcc-fmn .open{transform-box:fill-box;transform-origin:center;animation:dwcc-bloom 1.4s ease-out both;}',
    '.dwcc-fmn .petal{fill:#9db8ea;}.dwcc-fmn .ring{fill:#ffffff;}.dwcc-fmn .eye{fill:#f4d06f;}',
    '.dwcc-hline .soft{fill:var(--a4);opacity:0.6;}',
    '.dwcc-hline .draw{fill:none;stroke:var(--a2);stroke-width:2.4;stroke-linecap:round;stroke-dasharray:100;animation:dwcc-hdraw 6s ease-in-out infinite;}',
    '.dwcc-hline .core{fill:var(--a3);transform-origin:60px 64px;animation:dwcc-beat 3.4s ease-in-out infinite;}',
    '.dwcc-feather .drift{transform-origin:60px 60px;animation:dwcc-featherdrift 7s ease-in-out infinite;}',
    '.dwcc-feather .vane{fill:var(--a4);stroke:var(--a3);stroke-width:1.4;}.dwcc-feather .barb{fill:none;stroke:#ffffff;stroke-width:1.4;stroke-linecap:round;}',
    '.dwcc-feather .notch{stroke:#ffffff;stroke-width:2.4;}.dwcc-feather .rachis{stroke:var(--a2);stroke-width:1.6;stroke-linecap:round;}',
    '.dwcc-catwin .sky{fill:var(--a2);}.dwcc-catwin .moon{fill:var(--a3);}.dwcc-catwin .bar{stroke:var(--a4);stroke-width:1.6;opacity:0.7;}',
    '.dwcc-catwin .frame{fill:none;stroke:var(--a4);stroke-width:3;}.dwcc-catwin .sill{fill:var(--a4);}',
    '.dwcc-catwin .cat{fill:#0a0f1f;}.dwcc-catwin .tail{fill:none;stroke:#0a0f1f;stroke-width:4;stroke-linecap:round;transform-origin:68px 86px;animation:dwcc-flop 3s ease-in-out infinite alternate;}',
    '.dwcc-catwin .tw{fill:#ffffff;transform-box:fill-box;transform-origin:center;animation:dwcc-twinkle 3s ease-in-out infinite;}',
    '.dwcc-paws .bow{fill:none;stroke-width:4;stroke-linecap:round;}.dwcc-paws .b0{stroke:var(--a2);opacity:0.55;}.dwcc-paws .b1{stroke:var(--a3);opacity:0.7;}.dwcc-paws .b2{stroke:var(--a4);}',
    '.dwcc-paws .heart{fill:var(--a2);opacity:0.75;transform-origin:91px 30px;animation:dwcc-beat 3.4s ease-in-out infinite;}',
    '.dwcc-paws .pad{fill:var(--a1);}.dwcc-paws .print{opacity:0;animation:dwcc-pawstep 5s ease-in-out infinite;}',
    '@keyframes dwcc-wingbeat{from{transform:rotate(-8deg);}to{transform:rotate(14deg);}}',
    '@keyframes dwcc-hdraw{0%{stroke-dashoffset:100;opacity:1;}50%,80%{stroke-dashoffset:0;opacity:1;}100%{stroke-dashoffset:0;opacity:0;}}',
    '@keyframes dwcc-featherdrift{0%,100%{transform:translate(-6px,-4px) rotate(-14deg);}50%{transform:translate(6px,4px) rotate(10deg);}}',
    '@keyframes dwcc-pawstep{0%{opacity:0;}10%,60%{opacity:0.75;}80%,100%{opacity:0;}}',
    '.dwcc-pet .pet-tail{fill:none;stroke-width:7;stroke-linecap:round;}',
    '.dwcc-pet .pet-tail.cat{transform-origin:82px 112px;animation:dwcc-swish 2.2s ease-in-out infinite alternate;}',
    '.dwcc-pet .pet-tail.dog{stroke-width:5;transform-origin:80px 106px;animation:dwcc-wag 0.45s ease-in-out infinite alternate;}',
    '.dwcc-pet .pet-nod{transform-origin:60px 78px;animation:dwcc-nod 2.8s ease-in-out infinite alternate;}',
    '.dwcc-pet .pet-tilt{transform-origin:60px 76px;animation:dwcc-tilt 3.2s ease-in-out infinite;}',
    '.dwcc-pet .pet-blink{transform-box:fill-box;transform-origin:center;animation:dwcc-blink 4.4s ease-in-out infinite;}',
    '.dwcc-pet .pet-ear.l{transform-origin:43px 44px;animation:dwcc-flop 2s ease-in-out infinite alternate;}.dwcc-pet .pet-ear.r{transform-origin:77px 44px;animation:dwcc-flop 2s ease-in-out infinite alternate-reverse;}',
    '.dwcc-pet .pet-tongue{transform-origin:60px 70px;animation:dwcc-pant 0.6s ease-in-out infinite alternate;}',
    '.dwcc-pet .pet-heart{transform-origin:60px 94px;animation:dwcc-beat 2.2s ease-in-out infinite;}',
    '.dwcc-roses .sway{transform-origin:60px 118px;animation:dwcc-wobble 3.8s ease-in-out infinite alternate;}',
    '.dwcc-roses .stem{fill:none;stroke:#4f8a5b;stroke-width:2.4;stroke-linecap:round;}.dwcc-roses .leaf{fill:#6fa77b;}',
    '.dwcc-roses .bloom{fill:#d7263d;}.dwcc-roses .swirl{fill:none;stroke:#9e1b2c;stroke-width:1.4;}.dwcc-roses .tie{fill:var(--a3);}',
    '.dwcc-lock .pulse{transform-origin:60px 70px;animation:dwcc-beat 2.6s ease-in-out infinite;}',
    '.dwcc-lock .shackle{fill:none;stroke:var(--a2);stroke-width:6;stroke-linecap:round;}.dwcc-lock .body{fill:var(--a3);stroke:var(--a2);stroke-width:2;}.dwcc-lock .hole{fill:var(--a1);}',
    '.dwcc-lock .key{animation:dwcc-keyin 3.2s ease-in-out infinite;}',
    '.dwcc-lock .bow,.dwcc-lock .shaft{fill:#e0b64a;}.dwcc-lock .bowhole{fill:#ffffff;}',
    '.dwcc-lock .tw{fill:var(--a3);transform-box:fill-box;transform-origin:center;animation:dwcc-twinkle 2.4s ease-in-out infinite;}',
    '.dwcc-birds .branch{fill:none;stroke:#8a6a4f;stroke-width:3;stroke-linecap:round;}.dwcc-birds .leaf{fill:#8fbf9a;}',
    '.dwcc-birds .b0 .bodyb,.dwcc-birds .b0 .tailf{fill:var(--a2);}.dwcc-birds .b1 .bodyb,.dwcc-birds .b1 .tailf{fill:#f08aa0;}',
    '.dwcc-birds .wingb{fill:#ffffff;opacity:0.45;}.dwcc-birds .beak{fill:#f4b860;}.dwcc-birds .eye{fill:#1d1d1d;}.dwcc-birds .feet{stroke:#8a6a4f;stroke-width:1.4;}',
    '.dwcc-birds .b0{transform-origin:42px 80px;animation:dwcc-lean-r 3s ease-in-out infinite;}.dwcc-birds .b1{transform-origin:78px 80px;animation:dwcc-lean-l 3s ease-in-out infinite;}',
    '.dwcc-birds .pop{fill:#e5414f;opacity:0;transform-box:fill-box;transform-origin:center;animation:dwcc-heartpop 3s ease-out infinite;}',
    '.dwcc-const .link{fill:none;stroke:rgba(255,255,255,0.55);stroke-width:1.2;stroke-dasharray:100;animation:dwcc-hdraw 6s ease-in-out infinite;}',
    '.dwcc-const .star{fill:var(--a3);transform-box:fill-box;transform-origin:center;animation:dwcc-twinkle 2.4s ease-in-out infinite;}',
    '.dwcc-const .dust{fill:#ffffff;animation:dwcc-twinkle 3s ease-in-out infinite;}',
    '.dwcc-kiss .stamp{opacity:0;transform-box:fill-box;transform-origin:center;animation:dwcc-stamp 4.5s ease-out infinite;}',
    '.dwcc-kiss .lip{fill:#e5414f;}.dwcc-kiss .crease{fill:none;stroke:#b3182f;stroke-width:1;}',
    '@keyframes dwcc-tilt{0%,60%,100%{transform:rotate(0deg);}70%,85%{transform:rotate(-12deg);}}',
    '@keyframes dwcc-keyin{0%,100%{transform:translate(0,0);}50%{transform:translate(-14px,22px) rotate(-6deg);}}',
    '@keyframes dwcc-lean-r{0%,100%{transform:rotate(0deg);}50%{transform:rotate(6deg);}}',
    '@keyframes dwcc-lean-l{0%,100%{transform:rotate(0deg);}50%{transform:rotate(-6deg);}}',
    '@keyframes dwcc-heartpop{0%,35%{opacity:0;transform:translateY(8px) scale(0.4);}50%{opacity:1;transform:translateY(0) scale(1.1);}80%,100%{opacity:0;transform:translateY(-10px) scale(1);}}',
    '@keyframes dwcc-stamp{0%{opacity:0;transform:scale(1.6);}8%{opacity:1;transform:scale(1);}75%{opacity:1;}90%,100%{opacity:0;}}',
    '.dwcc-pet .bubble{transform-box:fill-box;transform-origin:left bottom;animation:dwcc-bubble 3.6s ease-out infinite;}',
    '.dwcc-cups .body{fill:#ffffff;stroke:var(--a2);stroke-width:1.6;}.dwcc-cups .sleeve{fill:var(--a3);}.dwcc-cups .logo{fill:#ffffff;}.dwcc-cups .lid{fill:var(--a1);}',
    '.dwcc-cups .l{animation:dwcc-cupl 3.2s ease-in-out infinite;}.dwcc-cups .r{animation:dwcc-cupr 3.2s ease-in-out infinite;}',
    '.dwcc-phone .hold{transform-origin:60px 108px;animation:dwcc-wobble 3s ease-in-out infinite alternate;}',
    '.dwcc-phone .case{fill:var(--a1);}.dwcc-phone .screen{fill:#ffffff;}.dwcc-phone .in{fill:var(--a4);}.dwcc-phone .out{fill:var(--a2);}',
    '.dwcc-phone .msg{fill:var(--a1);font-family:"DM Sans",Arial,sans-serif;font-size:6px;text-anchor:middle;}',
    '.dwcc-phone .dot{fill:#ffffff;animation:dwcc-typedot 0.9s ease-in-out infinite;}.dwcc-phone .d2{animation-delay:0.15s;}.dwcc-phone .d3{animation-delay:0.3s;}',
    '.dwcc-phone .typing{animation:dwcc-typingshow 5s linear infinite;}.dwcc-phone .sent{opacity:0;animation:dwcc-sentshow 5s linear infinite;}',
    '.dwcc-phone .heartmsg{fill:#ffffff;}',
    '.dwcc-daisy .sway{transform-origin:60px 116px;animation:dwcc-wobble 3.6s ease-in-out infinite alternate;}',
    '.dwcc-daisy .stem{fill:none;stroke:#6fa77b;stroke-width:3;stroke-linecap:round;}.dwcc-daisy .leaf{fill:#8fbf9a;}',
    '.dwcc-daisy .petal{fill:#ffffff;stroke:#e8d9a0;stroke-width:1;}.dwcc-daisy .disc{fill:#f2b544;}.dwcc-daisy .dimple{fill:#d18f1f;}',
    '.dwcc-daisy .drop{animation:dwcc-petaldrop 5.6s ease-in infinite;}',
    '.dwcc-tickets .float{animation:dwcc-bob 2.8s ease-in-out infinite alternate;}',
    '.dwcc-tickets .t0{fill:var(--a3);}.dwcc-tickets .t1{fill:var(--a4);}.dwcc-tickets .perf{stroke:var(--a1);stroke-width:1;stroke-dasharray:2 2;}',
    '.dwcc-tickets .adm{fill:var(--a1);font-family:"DM Sans",Arial,sans-serif;font-size:5px;letter-spacing:0.8px;text-anchor:middle;font-weight:700;}.dwcc-tickets .tstar{fill:var(--a1);}',
    '.dwcc-tickets .bucket{fill:#ffffff;}.dwcc-tickets .stripe{fill:none;stroke:#e5414f;stroke-width:3;}.dwcc-tickets .corn{fill:#fff3c9;}',
    '.dwcc-tickets .pop{fill:#fff3c9;transform-box:fill-box;transform-origin:center;animation:dwcc-kernel 1.4s ease-out infinite;}',
    '@keyframes dwcc-bubble{0%,10%{transform:scale(0);opacity:0;}20%,80%{transform:scale(1);opacity:1;}95%,100%{transform:scale(1);opacity:0;}}',
    '@keyframes dwcc-cupl{0%,30%,70%,100%{transform:rotate(-6deg);}45%{transform:rotate(5deg);}}',
    '@keyframes dwcc-cupr{0%,30%,70%,100%{transform:rotate(6deg);}45%{transform:rotate(-5deg);}}',
    '@keyframes dwcc-typedot{0%,100%{transform:translateY(0);}50%{transform:translateY(-1.6px);}}',
    '@keyframes dwcc-typingshow{0%,55%{opacity:1;}58%,100%{opacity:0;}}',
    '@keyframes dwcc-sentshow{0%,57%{opacity:0;transform:translateY(4px);}62%,95%{opacity:1;transform:translateY(0);}100%{opacity:0;}}',
    '@keyframes dwcc-petaldrop{0%,40%{transform:translate(0,0) rotate(0deg);opacity:1;}75%{transform:translate(8px,60px) rotate(90deg);opacity:0;}100%{transform:translate(0,0);opacity:0;}}',
    '@keyframes dwcc-kernel{0%{transform:translateY(0);opacity:0;}20%{opacity:1;}60%{transform:translateY(-14px);}100%{transform:translateY(-2px);opacity:0;}}',
    '.dwcc-pet .cape{transform-origin:60px 80px;animation:dwcc-cape 1.6s ease-in-out infinite alternate;}',
    '.dwcc-pet .place{fill:#ffffff;font-family:"Libre Bodoni",Georgia,serif;font-size:16px;text-anchor:middle;}',
    '.dwcc-pet .pet-medal{transform-origin:60px 90px;}',
    '.dwcc-pet .tw{fill:#ffffff;transform-box:fill-box;transform-origin:center;animation:dwcc-twinkle 2.4s ease-in-out infinite;}',
    '.dwcc-light .dwcc-pet .tw{fill:var(--a3);}',
    '.dwcc-mega .shout{transform-origin:50px 64px;animation:dwcc-shout 1.6s ease-in-out infinite;}',
    '.dwcc-mega .cone{fill:var(--a4);}.dwcc-mega .band,.dwcc-mega .mouth,.dwcc-mega .grip{fill:var(--a3);}',
    '.dwcc-mega .wave{fill:none;stroke:#ffffff;stroke-width:3;stroke-linecap:round;opacity:0;animation:dwcc-soundwave 1.6s ease-out infinite;}',
    '.dwcc-shield .float{animation:dwcc-bob 3s ease-in-out infinite alternate;}',
    '.dwcc-shield .outer{fill:var(--a3);stroke:#ffffff;stroke-width:2;}.dwcc-shield .inner{fill:var(--a1);}.dwcc-shield .emblem{fill:#ffffff;}',
    '.dwcc-shield .glint{fill:none;stroke:#ffffff;stroke-width:2.4;stroke-linecap:round;animation:dwcc-gleam 2.4s ease-in-out infinite;}',
    '.dwcc-shield .tw{fill:#ffffff;transform-box:fill-box;transform-origin:center;animation:dwcc-twinkle 2.4s ease-in-out infinite;}',
    '.dwcc-lighthouse .beams{transform-origin:60px 34px;animation:dwcc-spin 7s linear infinite;}',
    '.dwcc-lighthouse .beam{fill:var(--a3);opacity:0.22;}.dwcc-lighthouse .glow{fill:var(--a3);opacity:0.35;transform-origin:60px 34px;animation:dwcc-halo 2s ease-in-out infinite;}',
    '.dwcc-lighthouse .tower{fill:#ffffff;}.dwcc-lighthouse .band,.dwcc-lighthouse .roof{fill:#d7263d;}',
    '.dwcc-lighthouse .lamp{fill:var(--a3);}.dwcc-lighthouse .frame{stroke:var(--a1);stroke-width:1;}.dwcc-lighthouse .rail{fill:var(--a1);}',
    '.dwcc-lighthouse .rock{fill:var(--a1);}.dwcc-lighthouse .wave{fill:rgba(255,255,255,0.25);}',
    '.dwcc-lighthouse .sea{animation:dwcc-sea 3s linear infinite;}',
    '@keyframes dwcc-cape{from{transform:skewX(-6deg) scaleX(0.96);}to{transform:skewX(6deg) scaleX(1.04);}}',
    '@keyframes dwcc-shout{0%,100%{transform:rotate(-4deg);}50%{transform:rotate(2deg) scale(1.03);}}',
    '@keyframes dwcc-soundwave{0%{opacity:0;transform:translateX(-6px);}30%{opacity:0.9;}100%{opacity:0;transform:translateX(6px);}}',
    '@keyframes dwcc-sea{from{transform:translateX(0);}to{transform:translateX(40px);}}',
    '@keyframes dwcc-nod{from{transform:rotate(-5deg);}to{transform:rotate(4deg);}}',
    '@keyframes dwcc-sweep{from{transform:rotate(-7deg);}to{transform:rotate(7deg);}}',
    '@keyframes dwcc-sway{from{transform:rotate(-3deg);}to{transform:rotate(3deg);}}',
    '@keyframes dwcc-tank-l{0%,30%,70%,100%{transform:rotate(-6deg);}45%{transform:rotate(9deg);}52%{transform:rotate(7deg);}}',
    '@keyframes dwcc-tank-r{0%,30%,70%,100%{transform:rotate(6deg);}45%{transform:rotate(-9deg);}52%{transform:rotate(-7deg);}}',
    '@keyframes dwcc-note{0%{transform:translateY(6px);opacity:0;}25%{opacity:0.9;}100%{transform:translateY(-14px);opacity:0;}}',
    '@keyframes dwcc-flag{from{transform:scaleX(1) skewY(0deg);}to{transform:scaleX(0.82) skewY(-6deg);}}',
    '@keyframes dwcc-gleam{0%,100%{opacity:0.2;}50%{opacity:0.75;}}',
    '@keyframes dwcc-wobble{from{transform:rotate(-6deg);}to{transform:rotate(6deg);}}',
    '@keyframes dwcc-swish{from{transform:rotate(-10deg);}to{transform:rotate(12deg);}}',
    '@keyframes dwcc-blink{0%,92%,100%{transform:scaleY(1);}95%{transform:scaleY(0.1);}}',
    '@keyframes dwcc-wag{from{transform:rotate(-16deg);}to{transform:rotate(16deg);}}',
    '@keyframes dwcc-flop{from{transform:rotate(-4deg);}to{transform:rotate(5deg);}}',
    '@keyframes dwcc-pant{from{transform:scaleY(0.85);}to{transform:scaleY(1.1);}}',
    '@keyframes dwcc-streamer{0%{stroke-dashoffset:80;opacity:1;}55%{stroke-dashoffset:0;opacity:1;}100%{stroke-dashoffset:0;opacity:0;}}',
    '@keyframes dwcc-burstout{0%{transform:translate(0,0) rotate(0deg);opacity:0;}10%{opacity:1;}70%{opacity:1;}100%{transform:translate(var(--tx),var(--ty)) rotate(var(--r));opacity:0;}}',
    '@keyframes dwcc-flip{0%,80%{transform:rotate(0deg);}100%{transform:rotate(180deg);}}',
    '@keyframes dwcc-drain{0%{transform:scale(1,1);}78%,100%{transform:scale(0.15,0);}}',
    '@keyframes dwcc-fill{0%{transform:scale(1,0);}78%,100%{transform:scale(1,1);}}',
    '@keyframes dwcc-stream{0%{stroke-dashoffset:0;opacity:1;}76%{stroke-dashoffset:-60;opacity:1;}79%,100%{stroke-dashoffset:-62;opacity:0;}}',
    '@keyframes dwcc-clink-l{0%,30%,70%,100%{transform:rotate(-8deg);}45%{transform:rotate(4deg);}52%{transform:rotate(2deg);}}',
    '@keyframes dwcc-clink-r{0%,30%,70%,100%{transform:rotate(8deg);}45%{transform:rotate(-4deg);}52%{transform:rotate(-2deg);}}',
    '@keyframes dwcc-clinkspark{0%,42%{opacity:0;transform:scale(0.3);}48%{opacity:1;transform:scale(1.2);}62%,100%{opacity:0;transform:scale(0.6);}}',
    '@keyframes dwcc-fizz{0%{transform:translateY(0);opacity:0;}20%{opacity:0.9;}100%{transform:translateY(-24px);opacity:0;}}',
    '@keyframes dwcc-tick{0%{opacity:0;transform:scale(1.4);}3%{opacity:1;transform:scale(1);}10%{opacity:1;}12.5%,100%{opacity:0;transform:scale(0.8);}}',
    '@keyframes dwcc-year{0%{opacity:0;transform:scale(0.6);}5%{opacity:1;transform:scale(1);}58%{opacity:1;transform:scale(1);}62.5%,100%{opacity:0;transform:scale(1);}}',
    '@keyframes dwcc-bob{from{transform:translateY(-4px);}to{transform:translateY(4px);}}',
    '@keyframes dwcc-sparkray{0%{transform:scaleX(0.2);opacity:0;}20%{opacity:1;}100%{transform:scaleX(1);opacity:0;}}',
    '@keyframes dwcc-pageflip{0%,35%{transform:scaleY(1);opacity:1;}50%{transform:scaleY(0);opacity:1;}51%,88%{transform:scaleY(0);opacity:0;}89%{transform:scaleY(1);opacity:0;}100%{transform:scaleY(1);opacity:1;}}',
    '@keyframes dwcc-sunup{from{transform:translateY(30px);}to{transform:translateY(0);}}',
    '@keyframes dwcc-draw-l{from{stroke-dashoffset:420;}to{stroke-dashoffset:0;}}',
    '@keyframes dwcc-draw-s{from{stroke-dashoffset:60;}to{stroke-dashoffset:0;}}',
    '@keyframes dwcc-halo{0%,100%{opacity:0.08;transform:scale(0.85);}50%{opacity:0.22;transform:scale(1.1);}}',
    '@keyframes dwcc-lid{0%,55%,100%{transform:translateY(0) rotate(0deg);}66%{transform:translateY(-14px) rotate(-9deg);}78%{transform:translateY(-4px) rotate(-3deg);}86%{transform:translateY(0) rotate(0deg);}}',
    '@keyframes dwcc-giftpop{0%,58%{opacity:0;transform:translateY(0) scale(0.4);}70%{opacity:1;transform:translateY(-14px) scale(1);}90%,100%{opacity:0;transform:translateY(-24px) scale(0.6);}}',
    '@keyframes dwcc-flicker{0%,100%{transform:scale(1,1) skewX(0deg);}25%{transform:scale(0.94,1.06) skewX(2deg);}50%{transform:scale(1.04,0.95) skewX(-2deg);}75%{transform:scale(0.97,1.03) skewX(1deg);}}',
    '@keyframes dwcc-globesnow{0%{transform:translateY(0);opacity:0;}15%{opacity:0.75;}85%{opacity:0.75;}100%{transform:translateY(54px);opacity:0;}}',
    '@keyframes dwcc-steam{0%{transform:translateY(6px);opacity:0;}30%{opacity:0.9;}100%{transform:translateY(-10px);opacity:0;}}',
    '@keyframes dwcc-beat{0%,60%,100%{transform:scale(1);}70%{transform:scale(1.14);}80%{transform:scale(0.98);}}',
    '.dwcc-pet .rudolph{transform-box:fill-box;transform-origin:center;animation:dwcc-noseglow 1.8s ease-in-out infinite;}',
    '@keyframes dwcc-noseglow{0%,100%{filter:none;transform:scale(1);}50%{filter:drop-shadow(0 0 3px #ff6b6b);transform:scale(1.12);}}',
    '.dwcc-stocking .hang{transform-origin:60px 0px;animation:dwcc-swing 2.8s ease-in-out infinite alternate;}',
    '.dwcc-stocking .cord{stroke:var(--a3);stroke-width:1.4;}',
    '.dwcc-stocking .cane{fill:none;stroke:#ffffff;stroke-width:5;stroke-linecap:round;}.dwcc-stocking .cane-s{fill:none;stroke:#d7263d;stroke-width:5;stroke-linecap:butt;}',
    '.dwcc-stocking .sock{fill:#d7263d;}.dwcc-stocking .heel{fill:#a8152b;}',
    '.dwcc-stocking .dot{fill:#ffffff;opacity:0.85;transform-box:fill-box;transform-origin:center;animation:dwcc-twinkle 2.6s ease-in-out infinite;}',
    '.dwcc-stocking .cuff{fill:#ffffff;}',
    '.dwcc-stocking .word{fill:#d7263d;font-family:"Libre Bodoni",Georgia,serif;font-weight:700;font-size:12px;letter-spacing:2px;text-anchor:middle;}',
    '.dwcc-pudding .steam{fill:none;stroke:var(--a3);stroke-width:3;stroke-linecap:round;opacity:0;animation:dwcc-steam 3s ease-out infinite;}',
    '.dwcc-pudding .plate{fill:var(--a4);}.dwcc-pudding .pud{fill:#5a3a22;}.dwcc-pudding .fruit{fill:#2e1c10;}.dwcc-pudding .icing{fill:#fffaf2;}',
    '.dwcc-pudding .holly{fill:#2f7d4f;}',
    '.dwcc-pudding .berry{fill:#d7263d;transform-box:fill-box;transform-origin:center;animation:dwcc-beat 2.4s ease-in-out infinite;}',
    '.dwcc-ginger .bob{animation:dwcc-bob 1.6s ease-in-out infinite alternate;}',
    '.dwcc-ginger .limb{stroke:#c47a3d;stroke-width:15;stroke-linecap:round;}.dwcc-ginger .body{fill:#c47a3d;}',
    '.dwcc-ginger .wave{transform-origin:60px 62px;animation:dwcc-wave 0.9s ease-in-out infinite alternate;}',
    '.dwcc-ginger .ice{fill:none;stroke:#ffffff;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;}',
    '.dwcc-ginger .eye{fill:#3a2414;}.dwcc-ginger .smile{fill:none;stroke:#ffffff;stroke-width:2.2;stroke-linecap:round;}',
    '.dwcc-ginger .bow{fill:#d7263d;}.dwcc-ginger .b0{fill:#2f7d4f;}.dwcc-ginger .b1{fill:#f2c14e;}.dwcc-ginger .b2{fill:#d7263d;}',
    '.dwcc-ginger .tw{fill:var(--a3);transform-box:fill-box;transform-origin:center;animation:dwcc-twinkle 2.4s ease-in-out infinite;}',
    '.dwcc-dark .dwcc-ginger .tw{fill:#ffffff;}',
    '.dwcc-poinsettia .sway{transform-origin:60px 62px;animation:dwcc-sway 4s ease-in-out infinite alternate;}',
    '.dwcc-poinsettia .leaf{fill:#2f7d4f;}.dwcc-poinsettia .petal{fill:#c8102e;}.dwcc-poinsettia .inner{fill:#e5414f;}',
    '.dwcc-poinsettia .open{transform-origin:60px 62px;animation:dwcc-bloom 1.4s ease-out both;}',
    '.dwcc-poinsettia .seed{fill:#f2c14e;stroke:#2f7d4f;stroke-width:0.8;transform-box:fill-box;transform-origin:center;animation:dwcc-pulse 2.6s ease-in-out infinite;}',
    '.dwcc-hbauble .hang{transform-origin:60px 0px;animation:dwcc-swing 3s ease-in-out infinite alternate;}',
    '.dwcc-hbauble .cord{stroke:var(--a3);stroke-width:1.2;}.dwcc-hbauble .cap{fill:#d4af55;}',
    '.dwcc-hbauble .ball{fill:var(--a3);stroke:#ffffff;stroke-width:1.5;stroke-opacity:0.6;}.dwcc-hbauble .shine{fill:#ffffff;opacity:0.5;}',
    '.dwcc-hbauble .band{fill:none;stroke:var(--a1);stroke-width:2;stroke-dasharray:2 4;stroke-linecap:round;opacity:0.6;}',
    '.dwcc-hbauble .word{fill:var(--a1);font-family:"Libre Bodoni",Georgia,serif;font-weight:700;font-size:19px;letter-spacing:2px;text-anchor:middle;}',
    '.dwcc-hbauble .tw{fill:#ffffff;transform-box:fill-box;transform-origin:center;animation:dwcc-twinkle 2.4s ease-in-out infinite;}',
    '.dwcc-light .dwcc-hbauble .tw{fill:var(--a3);}.dwcc-light .dwcc-hbauble .ball{fill:var(--a2);}.dwcc-light .dwcc-hbauble .word{fill:#ffffff;}.dwcc-light .dwcc-hbauble .band{stroke:#ffffff;}',
    '.dwcc-cracker .tube{fill:#d7263d;}.dwcc-cracker .end{fill:#a8152b;}.dwcc-cracker .band{fill:#f2c14e;}',
    '.dwcc-cracker .half.l{animation:dwcc-crackl 3.2s ease-in-out infinite;}.dwcc-cracker .half.r{animation:dwcc-crackr 3.2s ease-in-out infinite;}',
    '.dwcc-cracker .bang{fill:#f2c14e;opacity:0;transform-origin:60px 70px;animation:dwcc-bang 3.2s ease-out infinite;}',
    '.dwcc-cracker .crown polygon{fill:#f2c14e;stroke:#d4af55;stroke-width:1;}',
    '.dwcc-cracker .crown{opacity:0;transform-origin:60px 52px;animation:dwcc-crown 3.2s ease-out infinite;}',
    '.dwcc-cracker .bit{opacity:0;transform-box:fill-box;transform-origin:center;animation:dwcc-crackbits 3.2s ease-out infinite;}',
    '@keyframes dwcc-crackl{0%,40%,100%{transform:translateX(0) rotate(0deg);}52%,78%{transform:translateX(-9px) rotate(-5deg);}}',
    '@keyframes dwcc-crackr{0%,40%,100%{transform:translateX(0) rotate(0deg);}52%,78%{transform:translateX(9px) rotate(5deg);}}',
    '@keyframes dwcc-bang{0%,46%{opacity:0;transform:scale(0.3);}54%{opacity:1;transform:scale(1.15);}72%,100%{opacity:0;transform:scale(0.8);}}',
    '@keyframes dwcc-crown{0%,50%{opacity:0;transform:translateY(14px) scale(0.5);}64%,84%{opacity:1;transform:translateY(-6px) scale(1);}96%,100%{opacity:0;transform:translateY(-10px) scale(1);}}',
    '@keyframes dwcc-crackbits{0%,48%{opacity:0;transform:translate(0,0) rotate(0deg);}54%{opacity:1;}88%{opacity:1;}100%{opacity:0;transform:translate(var(--tx),var(--ty)) rotate(var(--r));}}',
    '.dwcc-art .ink{fill:none;stroke:#4a3528;stroke-opacity:0.8;stroke-width:0.8;stroke-linecap:round;stroke-linejoin:round;}.dwcc-art .ink .dot{fill:#4a3528;stroke:none;}',
    '.dwcc-dark .dwcc-art .ink{stroke:#ffffff;stroke-opacity:0.7;}',
    '.dwcc-lightscat .wire{fill:none;stroke:#2f5d3a;stroke-width:1.6;stroke-linecap:round;}',
    '.dwcc-lightscat .bulb{transform-box:fill-box;transform-origin:center;animation:dwcc-bulb 1.8s ease-in-out infinite;}',
    '.dwcc-lightscat .c0{fill:#ffd166;}.dwcc-lightscat .c1{fill:#ef476f;}.dwcc-lightscat .c2{fill:#06d6a0;}.dwcc-lightscat .c3{fill:#4cc9f0;}',
    '@keyframes dwcc-bulb{0%,100%{opacity:0.45;filter:none;}50%{opacity:1;filter:drop-shadow(0 0 2.5px currentColor);}}',
    '.dwcc-wcrobin .hop{transform-origin:60px 90px;animation:dwcc-robin 3.6s ease-in-out infinite;}',
    '@keyframes dwcc-robin{0%,60%,100%{transform:translateY(0) rotate(0deg);}68%{transform:translateY(-5px) rotate(-3deg);}76%{transform:translateY(0) rotate(0deg);}84%{transform:translateY(-3px) rotate(2deg);}92%{transform:translateY(0);}}',
    '.dwcc-wccar .bob{animation:dwcc-bob 0.7s ease-in-out infinite alternate;}',
    '.dwcc-wccar .hub{fill:none;stroke:#d6d6d6;stroke-width:1.6;stroke-linecap:round;}',
    '.dwcc-wccar .spin{animation:dwcc-spin 1.2s linear infinite;}',
    '.dwcc-wccar .puff{fill:#b9c3cc;opacity:0;transform-box:fill-box;transform-origin:center;animation:dwcc-carpuff 1.5s ease-out infinite;}',
    '@keyframes dwcc-carpuff{0%{transform:translate(0,0) scale(0.5);opacity:0.6;}100%{transform:translate(-8px,-6px) scale(1.5);opacity:0;}}',
    '.dwcc-wcholly .sway{transform-origin:60px 62px;animation:dwcc-sway 4s ease-in-out infinite alternate;}',
    '.dwcc-wcholly .gleam{fill:#ffffff;animation:dwcc-gleam 2.4s ease-in-out infinite;}',
    '.dwcc-wcforest .glow{fill:#ffd166;animation:dwcc-gleam 2.2s ease-in-out infinite;}',
    '.dwcc-wcforest .star{fill:#d4af55;transform-box:fill-box;transform-origin:center;animation:dwcc-twinkle 2.6s ease-in-out infinite;}',
    '.dwcc-turkey .steam{fill:none;stroke:var(--a3);stroke-width:3;stroke-linecap:round;opacity:0;animation:dwcc-steam 3s ease-out infinite;}',
    '.dwcc-turkey .platter{fill:#ffffff;stroke:#cfc6b8;stroke-width:1.4;}.dwcc-turkey .platter-in{fill:none;stroke:#e5e0d8;stroke-width:1.2;}',
    '.dwcc-turkey .herb{fill:#5f9e5c;}.dwcc-turkey .bone{stroke:#f4e6cf;stroke-width:4;stroke-linecap:round;}.dwcc-turkey .frill{fill:#ffffff;stroke:#e5e0d8;stroke-width:0.6;}',
    '.dwcc-turkey .leg{fill:#b56e30;}.dwcc-turkey .bird{fill:#c9803e;}.dwcc-turkey .shine{fill:#e8aa66;opacity:0.7;}',
    '.dwcc-turkey .sprig{fill:none;stroke:#2f7d4f;stroke-width:2;stroke-linecap:round;}',
    '.dwcc-armchair .wing,.dwcc-armchair .back{fill:#7a1023;}.dwcc-armchair .seat{fill:#b3243f;}.dwcc-armchair .arm{fill:#9b1b33;}',
    '.dwcc-armchair .base{fill:#5e0c1b;}.dwcc-armchair .foot{fill:#3a2414;}.dwcc-armchair .tuft{fill:#e3c27a;}',
    '.dwcc-armchair .remote{fill:#1a1a1a;}.dwcc-armchair .rbtn{fill:#e5414f;}.dwcc-armchair .rbtn2{fill:#8a8a8a;}',
    '.dwcc-armchair .slipper{fill:#c58b4a;}.dwcc-armchair .cuff{fill:none;stroke:#f4e6cf;stroke-width:3;stroke-linecap:round;}',
    '.dwcc-armchair .crown polygon{fill:#f2c14e;stroke:#d4af55;stroke-width:1;}',
    '.dwcc-armchair .crown{transform-origin:60px 24px;animation:dwcc-wobble 1.8s ease-in-out infinite alternate;}',
    '.dwcc-armchair .tw,.dwcc-toolcane .tw{fill:#ffffff;transform-box:fill-box;transform-origin:center;animation:dwcc-twinkle 2.4s ease-in-out infinite;}',
    '.dwcc-light .dwcc-armchair .tw,.dwcc-light .dwcc-toolcane .tw{fill:var(--a3);}',
    '.dwcc-toolcane .wob{transform-origin:60px 60px;animation:dwcc-wobble 2.6s ease-in-out infinite alternate;}',
    '.dwcc-toolcane .wrench{fill:#b8c2cc;}.dwcc-toolcane .shine{stroke:#ffffff;stroke-width:2;stroke-linecap:round;opacity:0.5;}',
    '.dwcc-toolcane .cane{fill:none;stroke:#ffffff;stroke-width:9;stroke-linecap:round;}',
    '.dwcc-toolcane .cane-s{fill:none;stroke:#d7263d;stroke-width:9;stroke-dasharray:6 6;}',
    '.dwcc-toolcane .bow{fill:#d7263d;stroke:#d7263d;stroke-width:2.4;stroke-linecap:round;}.dwcc-toolcane .knot{fill:#a8152b;}',
    '.dwcc-socks .line{fill:none;stroke:var(--a2);stroke-width:1.4;}',
    '.dwcc-socks .hang{animation:dwcc-swing 2.4s ease-in-out infinite alternate;}',
    '.dwcc-socks .sock.red{fill:#d7263d;}.dwcc-socks .sock.green{fill:#2f7d4f;}.dwcc-socks .cuff,.dwcc-socks .stripe,.dwcc-socks .flake{fill:#ffffff;}',
    '.dwcc-socks .toe{fill:#d7263d;}.dwcc-socks .peg{fill:#c58b4a;}',
    '@media (prefers-reduced-motion: reduce){.dwcc-decor span,.dwcc-ray,.dwcc-art *,.dwcc-burst i,.dwcc-headline-xl,.dwcc-numerals{animation:none !important;}.dwcc-confetti span,.dwcc-petals span,.dwcc-snow span{top:auto;bottom:8px;}.dwcc-burst i{opacity:0.8;}.dwcc-cocoa .steam,.dwcc-globe .flake{opacity:0.7;}.dwcc-countdown .yr{opacity:1;}.dwcc-calendar .old{opacity:0;}.dwcc-glasses .fizz{opacity:0.6;}.dwcc-hourglass .bottom,.dwcc-hourglass .stream{opacity:0;}.dwcc-popper .streamer{opacity:1;}.dwcc-vinyl .note{opacity:0.8;}.dwcc-chart .tip,.dwcc-plant .bud{opacity:1;}.dwcc-lapcat .zz,.dwcc-bed .zz,.dwcc-soup .steam{opacity:0.8;}.dwcc-paws .print{opacity:0.7;}.dwcc-kiss .stamp{opacity:1;}.dwcc-phone .sent{opacity:1;}.dwcc-phone .typing{opacity:0;}.dwcc-mega .wave{opacity:0.8;}.dwcc-pudding .steam{opacity:0.7;}.dwcc-cracker .crown{opacity:1;}.dwcc-turkey .steam{opacity:0.7;}.dwcc-lightscat .bulb{opacity:1;}}',
    /* inside */
    '.dwcc-inside{background:#fff;color:#320f2c;border:1px solid #eadbe5;display:flex;flex-direction:column;}',
    '.dwcc-inside-mark{margin:0;padding:16px 0 0;text-align:center;font-family:"Libre Bodoni",Georgia,serif;font-size:11px;letter-spacing:3px;text-transform:uppercase;color:#6b2760;}',
    '.dwcc-inside-body{flex:1;overflow-y:auto;padding:18px 26px 14px;}',
    '.dwcc-dear{margin:0 0 12px;font-family:"Playfair Display",Georgia,serif;font-size:19px;}',
    '.dwcc-msg p{margin:0 0 10px;font-size:15px;line-height:1.6;white-space:pre-wrap;word-wrap:break-word;}',
    '.dwcc-from{margin:16px 0 0;font-family:"Playfair Display",Georgia,serif;font-style:italic;font-size:17px;}',
    '.dwcc-ph{color:#b49aac;}',
    '.dwcc-meet{display:block;padding:12px 20px;border-top:1px solid #eadbe5;background:#faf5f8;color:#6b2760;font-size:12px;text-align:center;text-decoration:none;font-weight:500;}',
    '.dwcc-meet:hover{text-decoration:underline;}',
    '.dwcc-line{margin:0 0 14px;padding:0 0 12px;border-bottom:1px solid #eadbe5;font-family:"Playfair Display",Georgia,serif;font-style:italic;font-size:15px;line-height:1.5;color:#6b2760;}',
    '.dwcc-gift{width:300px;margin:28px auto 0;padding:22px 20px;border:1px solid #eadbe5;border-radius:14px;background:#fff;text-align:center;font-family:"DM Sans",Arial,sans-serif;color:#320f2c;box-sizing:border-box;}',
    '.dwcc-gift-eyebrow{margin:0 0 6px;font-size:11px;letter-spacing:3px;text-transform:uppercase;color:#6b2760;}',
    '.dwcc-gift-name{margin:0;font-family:"Playfair Display",Georgia,serif;font-size:22px;line-height:1.25;}',
    '.dwcc-gift-by{margin:2px 0 14px;font-size:14px;color:#5c2d4e;}',
    '.dwcc-gift-code{margin:0 0 14px;font-size:13px;line-height:1.5;background:#f5ecf2;border-radius:8px;padding:10px 12px;}',
    '.dwcc-gift-btn{display:inline-block;padding:12px 24px;border-radius:999px;background:#320f2c;color:#fff;text-decoration:none;font-weight:500;font-size:15px;}'
  ].join('\n');

  // One rule per theme: background, text colour and the colour variables the art reads.
  function themeCss() {
    return Object.keys(THEMES).map(function (k) {
      var t = THEMES[k];
      return '.dwcc-theme-' + k + '{background:' + t.bg + ';color:' + t.fg + ';--fg:' + t.fg +
        ';--a1:' + t.a1 + ';--a2:' + t.a2 + ';--a3:' + t.a3 + ';--a4:' + t.a4 +
        ';--d0:' + t.d[0] + ';--d1:' + t.d[1] + ';--d2:' + t.d[2] + ';--d3:' + t.d[3] +
        ';--sn:' + (t.sn || t.d[0]) + ';--sp:' + (t.sp || t.d[0]) + ';--ray:' + t.ray + ';' +
        (t.dark ? '' : 'border:1px solid ' + t.bd + ';') + '}';
    }).join('\n');
  }

  function injectStyles() {
    if (!document.getElementById('dwcc-defs')) {
      var addDefs = function () {
        if (document.getElementById('dwcc-defs')) return;
        var dv = document.createElement('div');
        dv.id = 'dwcc-defs';
        dv.setAttribute('aria-hidden', 'true');
        dv.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden;';
        dv.innerHTML = DEFS;
        document.body.appendChild(dv);
      };
      if (document.body) addDefs(); else document.addEventListener('DOMContentLoaded', addDefs);
    }
    if (document.getElementById('dwcc-core-css')) return;
    var s = document.createElement('style');
    s.id = 'dwcc-core-css';
    s.textContent = CSS + '\n' + themeCss();
    document.head.appendChild(s);
  }

  /* ===== 5. STORAGE ===== */
  var FB_VERSION = '10.12.2';
  var fbPromise = null;

  function loadScript(src) {
    return new Promise(function (res, rej) {
      var s = document.createElement('script');
      s.src = src; s.onload = res;
      s.onerror = function () { rej(new Error('Could not load ' + src)); };
      document.head.appendChild(s);
    });
  }
  function firebaseReady(withAuth) {
    if (!fbPromise) {
      var base = 'https://www.gstatic.com/firebasejs/' + FB_VERSION + '/';
      fbPromise = loadScript(base + 'firebase-app-compat.js')
        .then(function () { return loadScript(base + 'firebase-database-compat.js'); })
        .then(function () { return withAuth ? loadScript(base + 'firebase-auth-compat.js') : null; })
        .then(function () {
          if (!w.firebase.apps.length) w.firebase.initializeApp(CONFIG.firebase);
          return w.firebase;
        });
    }
    return fbPromise;
  }

  var firebaseStore = {
    getCard: async function (id) {
      var fb = await firebaseReady();
      var snap = await fb.database().ref('cards/' + id).once('value');
      return snap.val();
    },
    isFreeUsed: async function (key) {
      var fb = await firebaseReady();
      var snap = await fb.database().ref('freeUsed/' + key).once('value');
      return snap.exists();
    },
    getCode: async function (code) {
      if (!/^[A-Z0-9-]{4,30}$/.test(code)) return null;
      var fb = await firebaseReady();
      var snap = await fb.database().ref('codes/' + code).once('value');
      return snap.val();
    },
    createCard: async function (card, opts) {
      var fb = await firebaseReady();
      var id = randomId(12), u = {};
      var TS = fb.database.ServerValue.TIMESTAMP;
      u['cards/' + id] = {
        design: card.design, to: card.to, from: card.from, message: card.message,
        access: opts.access, created: TS
      };
      if (card.line) u['cards/' + id].line = card.line;
      if (opts.freeGift) u['cards/' + id].gift = opts.freeGift;
      if (opts.gift) {
        u['cards/' + id].gift = opts.gift.item;
        u['cards/' + id].giftCode = opts.gift.code;
        u['codes/' + opts.gift.code + '/remaining'] = 0;
      }
      var acc = { emailKey: opts.key };
      if (opts.access === 'code') acc.code = opts.code;
      u['cardAccess/' + id] = acc;
      if (opts.access === 'free') {
        u['freeUsed/' + opts.key] = true;
        u['leads/' + opts.key] = { email: opts.email, marketing: !!opts.marketing, created: TS };
      }
      if (opts.access === 'code') {
        if (opts.codeData.days) {
          if (!opts.codeData.activated) u['codes/' + opts.code + '/activated'] = TS;
        } else {
          u['codes/' + opts.code + '/remaining'] = opts.codeData.remaining - 1;
        }
      }
      await fb.database().ref().update(u);
      return { id: id, link: siteBase() + 'card.html?id=' + id };
    }
  };

  // Demo store: keeps everything in this browser and puts the card inside the link.
  var mem = {};
  function lsGet(k) { try { return JSON.parse(w.localStorage.getItem(k)); } catch (e) { return mem[k] || null; } }
  function lsSet(k, v) { try { w.localStorage.setItem(k, JSON.stringify(v)); } catch (e) { mem[k] = v; } }
  function demoCodes() {
    var c = lsGet('dwcc_demo_codes');
    if (!c) {
      c = {
        DEMO1: { tier: 'single', remaining: 1 },
        GIFTREPORT: { tier: 'gift', item: 'report', remaining: 1 },
        GIFTREPORT2: { tier: 'gift', item: 'report', remaining: 1 },
        DEMOMONTH: { tier: 'month', days: 30 },
        DEMOYEAR: { tier: 'year', days: 365 }
      };
      lsSet('dwcc_demo_codes', c);
    }
    return c;
  }
  var demoStore = {
    getCard: async function () { return null; },
    isFreeUsed: async function (key) { return !!lsGet('dwcc_demo_free_' + key); },
    getCode: async function (code) { return demoCodes()[code] || null; },
    createCard: async function (card, opts) {
      if (opts.access === 'free') lsSet('dwcc_demo_free_' + opts.key, true);
      if (opts.access === 'code') {
        var c = demoCodes();
        if (c[opts.code].days) { if (!c[opts.code].activated) c[opts.code].activated = Date.now(); }
        else c[opts.code].remaining -= 1;
        lsSet('dwcc_demo_codes', c);
      }
      if (opts.gift) { var gc = demoCodes(); gc[opts.gift.code].remaining = 0; lsSet('dwcc_demo_codes', gc); }
      var payload = { design: card.design, to: card.to, from: card.from, message: card.message, created: Date.now() };
      if (card.line) payload.line = card.line;
      if (opts.freeGift) payload.gift = opts.freeGift;
      if (opts.gift) { payload.gift = opts.gift.item; payload.giftCode = opts.gift.code; }
      return { id: 'demo', link: siteBase() + 'card.html#d=' + b64encode(payload) };
    },
    reset: function () {
      try {
        Object.keys(w.localStorage).forEach(function (k) { if (k.indexOf('dwcc_demo_') === 0) w.localStorage.removeItem(k); });
      } catch (e) { mem = {}; }
    }
  };

  w.DWCCards = {
    config: CONFIG, passDays: PASS_DAYS, demo: DEMO, tones: TONES, lines: LINES,
    getGift: getGift, giftPanelHtml: giftPanelHtml, women: WOMEN, occasions: OCCASIONS, designs: DESIGNS,
    esc: esc, getDesign: getDesign, frontHtml: frontHtml, insideHtml: insideHtml,
    themes: THEMES, injectStyles: injectStyles, emailKey: emailKey, normCode: normCode, codeStatus: codeStatus,
    fmtDate: fmtDate, siteBase: siteBase, randomId: randomId, b64decode: b64decode,
    firebaseReady: firebaseReady, lsGet: lsGet, lsSet: lsSet,
    store: DEMO ? demoStore : firebaseStore
  };
})(window);
