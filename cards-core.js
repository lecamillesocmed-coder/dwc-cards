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
        url: 'https://dwcmagazine.com/products/YOUR-CARDS-PRODUCT?variant=YOUR_VARIANT_ID_SINGLE' },
      { tier: 'month', name: '1 Month', detail: 'Unlimited cards for one month', price: '\u00A37',
        url: 'https://dwcmagazine.com/products/YOUR-CARDS-PRODUCT?variant=YOUR_VARIANT_ID_MONTH' },
      { tier: 'quarter', name: '3 Months', detail: 'Unlimited cards for three months', price: '\u00A315',
        url: 'https://dwcmagazine.com/products/YOUR-CARDS-PRODUCT?variant=YOUR_VARIANT_ID_QUARTER' },
      { tier: 'year', name: '1 Year', detail: 'Unlimited cards for a whole year', price: '\u00A329',
        url: 'https://dwcmagazine.com/products/YOUR-CARDS-PRODUCT?variant=YOUR_VARIANT_ID_YEAR' }
    ]
    ,
    // Gift add-ons. free: true gifts attach with no code. Paid gifts: the sender buys on
    // Shopify, Make emails her a gift code, she enters it, and the card comes free with it.
    // claim: true shows the recipient her gift code to enter on the form.
    // Adding a new FREE gift? Add its id to the free gift list in database.rules.json too.
    gifts: [
      { id: 'report', name: 'Life Direction Report', by: 'Michelle Wollaston', price: '\u00A315',
        detail: 'A personalised report written for them by Michelle Wollaston.',
        // Shopify product link or a Stripe Payment Link: either works.
        buyUrl: 'https://buy.stripe.com/YOUR_REPORT_PAYMENT_LINK',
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
    newyear: 'New Year 2027',
    birthday: 'Birthdays',
    empowerment: 'Empowerment',
    smallbiz: 'Small business thoughts',
    thinking: 'Thinking of you',
    congrats: 'Congratulations'
  };

  // decor: confetti, petals, bubbles, glow, rays, snow, sparkle, fireworks
  // art:   tree, baubles, wreath, clock, numerals (uses year)
  // theme: plum, blush, mist      size: 'xl' for a one-word headline
  var DESIGNS = [
    // Christmas
    { id: 'xmas-tree', occasion: 'christmas', art: 'tree', headline: 'Merry Christmas', sub: 'Wishing you peace, warmth and joy.', decor: 'snow', theme: 'plum' },
    { id: 'xmas-baubles', occasion: 'christmas', art: 'baubles', headline: 'Season\'s Greetings', sub: 'With love this Christmas.', decor: 'sparkle', theme: 'blush' },
    { id: 'xmas-wreath', occasion: 'christmas', art: 'wreath', headline: 'Merry & Bright', sub: 'Have a wonderful Christmas.', decor: 'snow', theme: 'mist' },
    { id: 'xmas-joy', occasion: 'christmas', headline: 'Joy', size: 'xl', sub: 'To you and yours this Christmas.', decor: 'snow', theme: 'plum' },
    // New Year 2027
    { id: 'ny-fireworks', occasion: 'newyear', art: 'numerals', year: '2027', headline: 'Happy New Year', sub: 'Here is to your best year yet.', decor: 'fireworks', theme: 'plum' },
    { id: 'ny-clock', occasion: 'newyear', art: 'clock', headline: 'Here\'s to 2027', sub: 'May it bring you everything you are working for.', decor: 'sparkle', theme: 'blush' },
    { id: 'ny-chapter', occasion: 'newyear', art: 'numerals', year: '2027', headline: 'New Year, New Chapter', sub: 'Cheers to everything ahead.', decor: 'bubbles', theme: 'mist' },
    // Empowerment (DWC Women) - placeholder headlines
    { id: 'jh-empower-1', woman: 'julie-hayes', occasion: 'empowerment', headline: 'Keep Going', decor: 'glow', theme: 'plum' },
    { id: 'jh-empower-2', woman: 'julie-hayes', occasion: 'empowerment', headline: 'Your Voice Matters', decor: 'bubbles', theme: 'plum' },
    { id: 'mw-empower-1', woman: 'michelle-wollaston', occasion: 'empowerment', headline: 'Back Yourself', decor: 'petals', theme: 'plum' },
    { id: 'mw-empower-2', woman: 'michelle-wollaston', occasion: 'empowerment', headline: 'Rise', decor: 'rays', theme: 'plum' },
    // Everyday (first drafts, to be redesigned)
    { id: 'g-birthday', occasion: 'birthday', headline: 'Happy Birthday', sub: 'Here is to you, today and every day.', decor: 'confetti', theme: 'blush' },
    { id: 'g-thinking', occasion: 'thinking', headline: 'Thinking of You', sub: 'Sending you warmth today.', decor: 'bubbles', theme: 'mist' },
    { id: 'g-congrats', occasion: 'congrats', headline: 'Congratulations', sub: 'You did it.', decor: 'rays', theme: 'blush' }
  ];


  // One-liners senders can choose, per category and tone. Edit freely: each card
  // stores the words, so changing a line here leaves cards already sent unchanged.
  var TONES = { classic: 'Classic', funny: 'Funny', snarky: 'Snarky', inspiring: 'Inspiring' };
  var LINES = {
    christmas: {
      classic: ["Wishing you a peaceful Christmas and a bright new year.", "May your Christmas be calm, cosy and full of love.", "Warm wishes to you and yours this Christmas."],
      funny: ["May your turkey be moist and your relatives be brief.", "This card is calorie-free. Unlike everything else this week.", "Here's to eating your body weight in mince pies and calling it tradition."],
      snarky: ["Merry Christmas. Yes, I left it to the last minute.", "Hope Santa skips the socks this year. You deserve better.", "Christmas: when we pretend the gym was ever the plan."],
      inspiring: ["The best gifts come from the heart. You give them all year.", "May this season remind you how much light you bring.", "Rest, restore and carry this warmth into the year ahead."]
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
    }
    return '';
  }

  function frontHtml(d, card) {
    var line = card && card.line;
    var h = '<div class="dwcc-card dwcc-front dwcc-theme-' + d.theme + (d.art ? ' dwcc-has-art' : '') + '">' + decorHtml(d.decor) + '<div class="dwcc-front-body">';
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
      h += '<h2 class="dwcc-headline ' + (d.size === 'xl' ? 'dwcc-headline-xl' : d.art ? 'dwcc-headline-md' : 'dwcc-headline-lg') + '">' + esc(d.headline) + '</h2>';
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
    '.dwcc-theme-plum{background:linear-gradient(160deg,#320f2c 0%,#5c2d4e 58%,#6b2760 100%);color:#fff;}',
    '.dwcc-theme-blush{background:#fff;color:#320f2c;border:1px solid #eadbe5;}',
    '.dwcc-theme-mist{background:linear-gradient(180deg,#f5ecf2 0%,#ffffff 70%);color:#320f2c;border:1px solid #eadbe5;}',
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
    '.dwcc-theme-plum .c0{background:#ffffff;}.dwcc-theme-plum .c1{background:#e8d3e2;}.dwcc-theme-plum .c2{background:#c9a3bf;}.dwcc-theme-plum .c3{background:#f3e6ef;}',
    '.dwcc-theme-blush .c0,.dwcc-theme-mist .c0{background:#320f2c;}.dwcc-theme-blush .c1,.dwcc-theme-mist .c1{background:#5c2d4e;}.dwcc-theme-blush .c2,.dwcc-theme-mist .c2{background:#6b2760;}.dwcc-theme-blush .c3,.dwcc-theme-mist .c3{background:#c9a3bf;}',
    '.dwcc-confetti span{top:-20px;width:6px;height:11px;border-radius:2px;opacity:0.75;animation-name:dwcc-fall;}',
    '.dwcc-confetti .s1{width:8px;height:8px;border-radius:50%;}.dwcc-confetti .s2{width:4px;height:13px;}',
    '.dwcc-petals span{top:-20px;width:13px;height:9px;border-radius:60% 0 60% 0;opacity:0.5;animation-name:dwcc-petal;animation-timing-function:ease-in-out;}',
    '.dwcc-petals .s1{width:10px;height:7px;}.dwcc-petals .s2{width:16px;height:11px;opacity:0.35;}',
    '.dwcc-bubbles span{top:104%;width:18px;height:18px;border-radius:50%;opacity:0;animation-name:dwcc-rise;animation-timing-function:ease-in;}',
    '.dwcc-bubbles .s1{width:10px;height:10px;}.dwcc-bubbles .s2{width:28px;height:28px;}',
    '.dwcc-glow span,.dwcc-rays span{width:5px;height:5px;border-radius:50%;animation-name:dwcc-twinkle;animation-timing-function:ease-in-out;}',
    '.dwcc-glow .s1,.dwcc-rays .s1{width:3px;height:3px;}.dwcc-glow .s2{width:70px;height:70px;filter:blur(18px);opacity:0.25;}',
    '.dwcc-ray{position:absolute;left:50%;top:50%;width:640px;height:640px;margin:-320px 0 0 -320px;border-radius:50%;background:repeating-conic-gradient(rgba(107,39,96,0.09) 0deg 9deg,rgba(255,255,255,0) 9deg 24deg);animation:dwcc-spin 60s linear infinite;}',
    '.dwcc-theme-plum .dwcc-ray{background:repeating-conic-gradient(rgba(255,255,255,0.07) 0deg 9deg,rgba(255,255,255,0) 9deg 24deg);}',
    '@keyframes dwcc-fall{0%{transform:translateY(0) rotate(0deg);}100%{transform:translateY(440px) rotate(540deg);}}',
    '@keyframes dwcc-petal{0%{transform:translate(0,0) rotate(0deg);}50%{transform:translate(20px,220px) rotate(140deg);}100%{transform:translate(-12px,440px) rotate(280deg);}}',
    '@keyframes dwcc-rise{0%{transform:translateY(0);opacity:0;}15%{opacity:0.35;}100%{transform:translateY(-460px);opacity:0;}}',
    '@keyframes dwcc-twinkle{0%,100%{opacity:0.15;transform:scale(0.6);}50%{opacity:0.9;transform:scale(1);}}',
    '@keyframes dwcc-spin{to{transform:rotate(360deg);}}',
    /* snow, sparkle, fireworks */
    '.dwcc-snow span{top:-12px;width:5px;height:5px;border-radius:50%;opacity:0.85;animation-name:dwcc-snowfall;}',
    '.dwcc-snow .s1{width:3px;height:3px;}.dwcc-snow .s2{width:7px;height:7px;opacity:0.55;filter:blur(1px);}',
    '.dwcc-theme-blush .dwcc-snow span,.dwcc-theme-mist .dwcc-snow span{background:#d8bfd0;}',
    '.dwcc-sparkle span{width:4px;height:4px;border-radius:50%;animation-name:dwcc-twinkle;animation-timing-function:ease-in-out;}.dwcc-sparkle .s1{width:3px;height:3px;}.dwcc-sparkle .s2{width:6px;height:6px;}',
    '.dwcc-theme-blush .dwcc-sparkle span,.dwcc-theme-mist .dwcc-sparkle span{background:#c9a3bf;}',
    '.dwcc-burst{position:absolute;width:0;height:0;}',
    '.dwcc-burst b{position:absolute;left:0;top:0;width:40px;height:2px;transform-origin:0 50%;}',
    '.dwcc-burst i{display:block;width:9px;height:2px;border-radius:2px;opacity:0;animation:dwcc-pop 3.4s ease-out infinite;}',
    '.dwcc-burst.c0 i{background:#ffffff;}.dwcc-burst.c1 i{background:#e8d3e2;}.dwcc-burst.c2 i{background:#c9a3bf;}.dwcc-burst.c3 i{background:#f3e6ef;}',
    '@keyframes dwcc-snowfall{0%{transform:translate(0,0);}50%{transform:translate(10px,220px);}100%{transform:translate(-6px,440px);}}',
    '@keyframes dwcc-pop{0%{transform:translateX(0) scaleX(0.3);opacity:0;}6%{opacity:1;}55%{transform:translateX(30px) scaleX(1);opacity:0.9;}80%,100%{transform:translateX(40px) scaleX(0.4);opacity:0;}}',
    /* art */
    '.dwcc-has-art .dwcc-front-body{padding-top:18px;}',
    '.dwcc-art{display:block;margin:0 auto 14px;overflow:visible;}',
    '.dwcc-art *{transform-box:view-box;}',
    '.dwcc-headline-md{font-size:30px;}',
    '.dwcc-headline-xl,.dwcc-numerals{font-family:"Libre Bodoni",Georgia,serif;font-weight:400;line-height:1;background:linear-gradient(100deg,#ffffff 30%,#c9a3bf 45%,#ffffff 60%);background-size:250% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:dwcc-shimmer 5s linear infinite;}',
    '.dwcc-theme-blush .dwcc-headline-xl,.dwcc-theme-blush .dwcc-numerals,.dwcc-theme-mist .dwcc-headline-xl,.dwcc-theme-mist .dwcc-numerals{background-image:linear-gradient(100deg,#320f2c 30%,#c9a3bf 45%,#320f2c 60%);}',
    '.dwcc-headline-xl{font-size:104px;margin-bottom:4px;}',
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
    '.dwcc-clock .face{fill:#ffffff;stroke:#320f2c;stroke-width:2;}',
    '.dwcc-clock .tick{stroke:#320f2c;stroke-width:2;stroke-linecap:round;}',
    '.dwcc-clock .hand{stroke:#320f2c;stroke-linecap:round;transform-origin:60px 60px;}',
    '.dwcc-clock .hour{stroke-width:4;animation:dwcc-hour 2.6s ease-out both;}',
    '.dwcc-clock .minute{stroke-width:3;animation:dwcc-minute 2.6s ease-out both;}',
    '.dwcc-clock .pin{fill:#6b2760;}',
    '.dwcc-clock .chime{fill:none;stroke:#6b2760;stroke-width:2;opacity:0;transform-origin:60px 60px;animation:dwcc-chime 2.4s ease-out 2.6s infinite;}',
    '@keyframes dwcc-draw{from{stroke-dashoffset:320;}to{stroke-dashoffset:0;}}',
    '@keyframes dwcc-pulse{0%,100%{transform:scale(0.8);opacity:0.7;}50%{transform:scale(1.25);opacity:1;}}',
    '@keyframes dwcc-swing{from{transform:rotate(-7deg);}to{transform:rotate(7deg);}}',
    '@keyframes dwcc-breathe{from{transform:scale(0.97);}to{transform:scale(1.03);}}',
    '@keyframes dwcc-minute{from{transform:rotate(-120deg);}to{transform:rotate(0deg);}}',
    '@keyframes dwcc-hour{from{transform:rotate(-30deg);}to{transform:rotate(0deg);}}',
    '@keyframes dwcc-chime{0%{transform:scale(1);opacity:0.6;}100%{transform:scale(1.3);opacity:0;}}',
    '@keyframes dwcc-shimmer{from{background-position:150% 0;}to{background-position:-150% 0;}}',
    '@media (prefers-reduced-motion: reduce){.dwcc-decor span,.dwcc-ray,.dwcc-art *,.dwcc-burst i,.dwcc-headline-xl,.dwcc-numerals{animation:none !important;}.dwcc-confetti span,.dwcc-petals span,.dwcc-snow span{top:auto;bottom:8px;}.dwcc-burst i{opacity:0.8;}}',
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

  function injectStyles() {
    if (document.getElementById('dwcc-core-css')) return;
    var s = document.createElement('style');
    s.id = 'dwcc-core-css';
    s.textContent = CSS;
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
    injectStyles: injectStyles, emailKey: emailKey, normCode: normCode, codeStatus: codeStatus,
    fmtDate: fmtDate, siteBase: siteBase, randomId: randomId, b64decode: b64decode,
    firebaseReady: firebaseReady, lsGet: lsGet, lsSet: lsSet,
    store: DEMO ? demoStore : firebaseStore
  };
})(window);
