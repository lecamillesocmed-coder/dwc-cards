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
      { tier: 'single', name: 'One Greeting Card', detail: 'One greeting card, sent whenever you are ready', price: '\u00A33',
        url: 'https://dwcmagazine.com/cart/68940695437533:1' },
      { tier: 'month', name: '1 Month', detail: 'Unlimited greeting cards for one month', price: '\u00A37',
        url: 'https://dwcmagazine.com/cart/68940695470301:1' },
      { tier: 'quarter', name: '3 Months', detail: 'Unlimited greeting cards for three months', price: '\u00A315',
        url: 'https://dwcmagazine.com/cart/68940695503069:1' },
      { tier: 'year', name: '1 Year', detail: 'Unlimited greeting cards for a whole year', price: '\u00A329',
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
    xmasmum: 'Mum',
    xmasdad: 'Dad',
    xmasbro: 'Brother',
    xmassis: 'Sister',
    xmasson: 'Son',
    xmasdau: 'Daughter',
    xmasniece: 'Niece',
    xmasnephew: 'Nephew',
    xmasgodson: 'Godson',
    xmasgoddau: 'Goddaughter',
    xmasgrief: 'Christmas after a loss',
    xmasdivorce: 'Christmas after divorce',
    xmasbizowner: 'Small business owner',
    xmasbooks: 'Book lover',
    xmascats: 'Cat lover',
    xmasdogs: 'Dog lover',
    xmasbaby: 'Baby\'s first Christmas',
    xmasuncle: 'Uncle',
    xmasauntie: 'Auntie',
    xmasgodmother: 'Godmother',
    xmasgodfather: 'Godfather',
    xmasgrandma: 'Grandma',
    xmasgrandad: 'Grandad',
    xmasstepmum: 'Stepmum',
    xmasstepdad: 'Stepdad',
    xmasnewfriend: 'New friend',
    xmasclosefriend: 'Close friend',
    xmascancer: 'Christmas for someone facing cancer',
    xmaspartner: 'My partner',
    xmashusband: 'Husband',
    xmaswife: 'Wife',
    xmasmil: 'Mother-in-law',
    xmasfil: 'Father-in-law',
    newyear: 'New Year 2027',
    birthday: 'Birthdays',
    birthdayhim: 'Birthdays for him',
    birthdayher: 'Birthdays for her',
    loveyou: 'I love you',
    dating: 'Not quite a couple yet',
    congrats: 'Congratulations',
    thankyou: 'Thank you',
    newchapter: 'New chapter',
    thinking: 'Thinking of you',
    getwell: 'Get well soon',
    sympathy: 'With sympathy',
    empowerment: 'Empowerment',
    dwcwomen: 'DWC Women',
    smallbiz: 'Small business thoughts',
    sorry: 'I\'m sorry',
    sorrysaid: 'Sorry I said something stupid',
    sorrybday: 'Sorry I forgot your birthday',
    sorryfriend: 'Sorry I\'ve been a bad friend'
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
    rosepaper: { bg: 'linear-gradient(180deg,#fbeff1 0%,#fffafa 70%)', fg: '#4a2235', a1: '#4a2235', a2: '#b05a7a', a3: '#c8102e', a4: '#f6e1e6',
      d: ['#e7a9bf', '#c8102e', '#d4af55', '#f6e1e6'], sn: '#e8c4cf', sp: '#d4af55', bd: '#f3dde3', ray: 'rgba(176,90,122,0.08)' },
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
  //        swipecat, frenchie, snowballs, sprouts, hangerjumper, mufflecat, shihtzu, mulled, diary, gingerhouse,
  //        watercolour: wcrobin, wccar, wcholly, wcforest, wcsnowman, wcsled, wcbeanie, wclantern, wcfox,
  //        wcmistletoe, wcbells, wcskates, wcgifts, wchellebore,
  //        wcpenguin, wctrain, wcdrum, wcstar, wcpolarbear, wcballoon, wcowl, wcteddy, wcwreath, wcsnowflakes,
  //        elfcat, santadog, robot, dino, advent, wandcat, snowpup, musicbox, cookies, sleighmoon
  //        wcmittens, wcreindeer, wcbunny, wccanes, wcpasteltree, pomcat, tinselpom, carousel, wishstar, snowangel,
  //        wcigloo, wcpinecones, wchedgehog, wcbiplane, wcaurora, gamercat, boxerdog, skateboard, blocks, yeti
  //        sorry: wctulipjar, wcsorrynote, wcolivebranch, wcteapour, wcplasterheart, sorrycat, whiteflag, rainbowclear, sorrypuzzle,
  //        puddleboot, zipmouth, wceraser, wcspeech, wchumblepie, doghouse, rewindtape, wccolander, backspacekey,
  //        wcbelatedslice, wcmissedday, wcsnailgift, wcbelatedparcel, wcpostbox, latecat, alarmring, stickynotes, deflated,
  //        wcmissedcalls, wccoffeetwo, wcparkbench, wcbracelet, wcwaterplant, balldog, tincans, tumbleweed, cobwebchat
  //        husband and wife: wcxmasgrill, wcfairylights, wctoolbox, wcladderlights, wcbestmug, beardcat, remotedog, wrapfail, santaheart,
  //        wcwinterbouquet, wcbubblebath, wcpearls, wcpyjamas, wccandlejar, scarfcat, tinselpup, heartlights, hearttree
  //        cat and dog lovers: wccatcurl, wccatbauble, wccatbox, wccatstocking, wcpawtrail, reindeercat, treecat, yarnbauble, catletter,
  //        wcdogsleep, wcdogjumper, wcbonegift, wcdognose, wcdogbowl, elfpup, leadgift, ballstocking, dogsnowman
  //        new chapter: wcchapterbook, wcdoorkey, wcsuitcase, wcsproutpot, wcroadahead, movingcat, hotairrise, stairsup, compassrose
  //        baby: wcbabystocking, wcbabymobile, wcrockinghorse, wcbabybauble, wcbabybooties, rattlecat, bibpup, pram, santateddy
  //        wcstable, wcadventcandles, wclamb, wccamel, wcchapel, angelcat, sheepdog, rockinghorse, toysoldier, paperstar,
  //        wcangel, wcswan, wcberries, wcmoonstars, wcheartwreath, vancat, cavalier, locket, fairydoor, stargarland
  //        wcrobinpost, wcwindow, wcsnowdrops, wcstarhill, wcbench, firecat, restdog, skylanterns, memorybauble, wrappedheart,
  //        wcflyingbird, wcdoorwreath, wctreeforone, wcopenroad, wcreadingnook, sofacat, shibadrum, suitcase, karaoke, bubblebath
  //        wcmarketstall, wcparcels, wcopensign, wcnotebook, wcpricetag, bosscat, bulldogcap, cardreader, outofoffice, deliveryvan,
  //        wcbookstack, wcopenbook, wcbooktree, wcbookmark, wcspecs, sphynxbook, schnauzer, bookgift, quillink, bookworm
  //        wccabin, wcwellies, wcguitar, wcfishing, wcflatcap, whiskercat, bassetnap, cheeseboard, boardgame, magichat,
  //        wcteapot, wcposy, wcknitting, wcxmascake, wcglobe2, pearlcat, chihuahua, prosecco, giftwrap, heels
  //        wcguidestar, wcamaryllis, wcletter, wcbirdhouse, wcwings, starcat, bichon, heartballoon, bakingtray, bigem,
  //        wcoak, wcpocketwatch, wcsailboat, wcchess, wcmap, tophatcat, shepherd, golf, campfire, kite
  //        wcrocker, wcmixbowl, wcphoto, wcquilt, wcmincepies, slippercat, scottie, sewingtin, hottie, trifle,
  //        wcbarrow, wcradio, wcshed, wccardigan, wclogbasket, crosswordcat, borderterrier, dominoes, quiztv, grandadmug
  //        wcjoinedhearts, wcnest, wctwobirds, wcstringlights, wcjarflowers, heartcat, doodle, heartkey, familytree, tagbox,
  //        wcpuzzle, wcbridge, wcfootsteps, wctwopeaks, wcgate, catkitten, bernese, ladderstar, bikestab
  //        wcseedling, wcsparrow, wccrosspaths, wccocoamug, wcbunting, wavekitten, cocker, twobaubles, speechbubbles,
  //        wcpeas, wctwinstars, wcotters, wcphotostrip, wcmagpies, bffcat, boston, matchjumpers, bffbracelet
  //        wcsunbreak, wcblanketmug, wcribbon, wcumbrellasnow, wcpenguinhug, blanketcat, blacklab, carebox, starjar, gentlestar,
  //        wcwindowheart, wcmittenheart, wcdinner, wcroseinsnow, wchometwo, mistlecat, samoyed, mugsmeyou, cosytoes
  //        wcgravyboat, wcrecipecard, wcplacecard, wcxmascactus, wcperfume, tortiebow, yorkie, cakestand, chocbox,
  //        wcfireplace, wctiebox, wcwhisky, wctractor, wcbinoculars, bowtiecat, beagle, santagnome, snowshovel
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
    // Christmas for Brother (wc = watercolour)
    { id: 'xbro-snowman', occasion: 'xmasbro', art: 'wcsnowman', headline: 'Merry Christmas, Bro', sub: 'Wishing you a cracking one.', decor: 'snow', theme: 'snowpaper' },
    { id: 'xbro-cat', occasion: 'xmasbro', art: 'swipecat', headline: 'It Wasn\'t Me', sub: 'Merry Christmas, Bro. Blame the cat.', decor: 'confetti', theme: 'champagne' },
    { id: 'xbro-dog', occasion: 'xmasbro', art: 'frenchie', headline: 'Player Two Has Entered', sub: 'Merry Christmas, Bro. Rematch?', decor: 'sparkle', theme: 'coral' },
    { id: 'xbro-sled', occasion: 'xmasbro', art: 'wcsled', headline: 'Race You to the Bottom', sub: 'Some things never change. Merry Christmas, Bro.', decor: 'snow', theme: 'paper' },
    { id: 'xbro-snowballs', occasion: 'xmasbro', art: 'snowballs', headline: 'Snowball Fight Rematch', sub: 'Merry Christmas, Bro. I\'m still winning.', decor: 'snow', theme: 'midnight' },
    { id: 'xbro-beanie', occasion: 'xmasbro', art: 'wcbeanie', headline: 'Wrap Up Warm, Bro', sub: 'Merry Christmas from someone who still nicks your hats.', decor: 'snow', theme: 'snowpaper' },
    { id: 'xbro-sprouts', occasion: 'xmasbro', art: 'sprouts', headline: 'You Can Have My Sprouts', sub: 'That\'s love, Bro. Merry Christmas.', decor: 'confetti', theme: 'sage' },
    { id: 'xbro-lantern', occasion: 'xmasbro', art: 'wclantern', headline: 'Peace and Light', sub: 'Wishing you a calm Christmas, Bro.', decor: 'glow', theme: 'paper' },
    { id: 'xbro-jumper', occasion: 'xmasbro', art: 'hangerjumper', headline: 'Ugly Jumper Champion', sub: 'Merry Christmas, Bro. Wear it with pride.', decor: 'snow', theme: 'scarlet' },
    { id: 'xbro-fox', occasion: 'xmasbro', art: 'wcfox', headline: 'Rest Up, Bro', sub: 'Merry Christmas. You\'ve earned a long nap.', decor: 'snow', theme: 'snowpaper' },
    // Christmas for Sister (wc = watercolour)
    { id: 'xsis-mistletoe', occasion: 'xmassis', art: 'wcmistletoe', headline: 'Merry Christmas, Sis', sub: 'With all my love this Christmas.', decor: 'sparkle', theme: 'rosepaper' },
    { id: 'xsis-cat', occasion: 'xmassis', art: 'mufflecat', headline: 'Stay Cosy, Sis', sub: 'Merry Christmas. Hot chocolate\'s on me.', decor: 'snow', theme: 'berry' },
    { id: 'xsis-dog', occasion: 'xmassis', art: 'shihtzu', headline: 'Sending Puppy Hugs', sub: 'Merry Christmas, Sis. Extra fluffy ones.', decor: 'confetti', theme: 'lilac' },
    { id: 'xsis-bells', occasion: 'xmassis', art: 'wcbells', headline: 'Ring in Christmas, Sis', sub: 'Wishing you joy, peace and plenty of cake.', decor: 'sparkle', theme: 'paper' },
    { id: 'xsis-mulled', occasion: 'xmassis', art: 'mulled', headline: 'Mulled Wine and Gossip', sub: 'Merry Christmas, Sis. Let\'s catch up properly.', decor: 'glow', theme: 'plum' },
    { id: 'xsis-skates', occasion: 'xmassis', art: 'wcskates', headline: 'Let\'s Go Skating, Sis', sub: 'I\'ll hold on. You do the graceful bit.', decor: 'snow', theme: 'snowpaper' },
    { id: 'xsis-diary', occasion: 'xmassis', art: 'diary', headline: 'Keeper of My Secrets', sub: 'Merry Christmas, Sis. They\'re safe with me.', decor: 'petals', theme: 'blush' },
    { id: 'xsis-gifts', occasion: 'xmassis', art: 'wcgifts', headline: 'All Wrapped Up for You', sub: 'Merry Christmas to my favourite sister.', decor: 'sparkle', theme: 'rosepaper' },
    { id: 'xsis-house', occasion: 'xmassis', art: 'gingerhouse', headline: 'Home Is Wherever You Are', sub: 'Merry Christmas, Sis.', decor: 'snow', theme: 'frost' },
    { id: 'xsis-hellebore', occasion: 'xmassis', art: 'wchellebore', headline: 'Christmas Roses for You', sub: 'Merry Christmas, Sis. Bloom where you are.', decor: 'petals', theme: 'rosepaper' },
    // Christmas for Son (wc = watercolour)
    { id: 'xson-penguin', occasion: 'xmasson', art: 'wcpenguin', headline: 'Merry Christmas, Son', sub: 'Wishing you a cool and cosy one.', decor: 'snow', theme: 'snowpaper' },
    { id: 'xson-cat', occasion: 'xmasson', art: 'elfcat', headline: 'Santa\'s Little Helper', sub: 'Merry Christmas, Son. Thanks for all the help. Mostly.', decor: 'confetti', theme: 'sky' },
    { id: 'xson-dog', occasion: 'xmasson', art: 'santadog', headline: 'Who\'s a Good Boy?', sub: 'You are, Son. Merry Christmas.', decor: 'snow', theme: 'forest' },
    { id: 'xson-train', occasion: 'xmasson', art: 'wctrain', headline: 'All Aboard for Christmas', sub: 'Merry Christmas, Son. Enjoy the ride.', decor: 'snow', theme: 'paper' },
    { id: 'xson-robot', occasion: 'xmasson', art: 'robot', headline: 'Fully Charged for Christmas', sub: 'Merry Christmas, Son. Have the best one.', decor: 'sparkle', theme: 'frost' },
    { id: 'xson-drum', occasion: 'xmasson', art: 'wcdrum', headline: 'Drum Roll, Please', sub: 'It\'s Christmas, Son. Make some noise.', decor: 'confetti', theme: 'snowpaper' },
    { id: 'xson-dino', occasion: 'xmasson', art: 'dino', headline: 'Have a Roarsome Christmas', sub: 'Merry Christmas, Son.', decor: 'confetti', theme: 'sunshine' },
    { id: 'xson-star', occasion: 'xmasson', art: 'wcstar', headline: 'Proud of You, Son', sub: 'Merry Christmas to our shining star.', decor: 'sparkle', theme: 'paper' },
    { id: 'xson-advent', occasion: 'xmasson', art: 'advent', headline: 'Counting Down to Christmas', sub: 'Merry Christmas, Son. The wait is nearly over.', decor: 'sparkle', theme: 'caramel' },
    { id: 'xson-bear', occasion: 'xmasson', art: 'wcpolarbear', headline: 'Bear Hugs, Son', sub: 'Sending big ones this Christmas.', decor: 'snow', theme: 'snowpaper' },
    // Christmas for Daughter (wc = watercolour)
    { id: 'xdau-balloon', occasion: 'xmasdau', art: 'wcballoon', headline: 'Merry Christmas, Sweetheart', sub: 'To the most wonderful daughter.', decor: 'snow', theme: 'rosepaper' },
    { id: 'xdau-cat', occasion: 'xmasdau', art: 'wandcat', headline: 'A Little Christmas Magic', sub: 'Merry Christmas, darling daughter.', decor: 'sparkle', theme: 'plum' },
    { id: 'xdau-dog', occasion: 'xmasdau', art: 'snowpup', headline: 'Snow Much Love', sub: 'Merry Christmas to my wonderful daughter.', decor: 'snow', theme: 'mist' },
    { id: 'xdau-owl', occasion: 'xmasdau', art: 'wcowl', headline: 'Wise and Wonderful', sub: 'Just like you. Merry Christmas.', decor: 'snow', theme: 'paper' },
    { id: 'xdau-music', occasion: 'xmasdau', art: 'musicbox', headline: 'You Make My Heart Sing', sub: 'Merry Christmas, darling daughter.', decor: 'sparkle', theme: 'champagne' },
    { id: 'xdau-teddy', occasion: 'xmasdau', art: 'wcteddy', headline: 'Big Christmas Hugs', sub: 'However grown up you get.', decor: 'petals', theme: 'rosepaper' },
    { id: 'xdau-cookies', occasion: 'xmasdau', art: 'cookies', headline: 'Cookies for Santa', sub: 'And a few for you. Merry Christmas, darling.', decor: 'sparkle', theme: 'dawn' },
    { id: 'xdau-wreath', occasion: 'xmasdau', art: 'wcwreath', headline: 'Season\'s Greetings, Sweetheart', sub: 'With all my love this Christmas.', decor: 'sparkle', theme: 'paper' },
    { id: 'xdau-sleigh', occasion: 'xmasdau', art: 'sleighmoon', headline: 'Believe in the Magic', sub: 'Merry Christmas, darling daughter.', decor: 'sparkle', theme: 'midnight' },
    { id: 'xdau-flakes', occasion: 'xmasdau', art: 'wcsnowflakes', headline: 'One of a Kind', sub: 'Just like a snowflake. Merry Christmas, darling.', decor: 'snow', theme: 'snowpaper' },
    // Christmas for Niece (wc = watercolour)
    { id: 'xnie-mittens', occasion: 'xmasniece', art: 'wcmittens', headline: 'Merry Christmas, Niece', sub: 'Wishing you a cosy and wonderful one.', decor: 'snow', theme: 'rosepaper' },
    { id: 'xnie-cat', occasion: 'xmasniece', art: 'pomcat', headline: 'Purr-fectly Festive', sub: 'Merry Christmas to my favourite niece.', decor: 'snow', theme: 'frost' },
    { id: 'xnie-dog', occasion: 'xmasniece', art: 'tinselpom', headline: 'Fluffy and Fabulous', sub: 'Just like you. Merry Christmas.', decor: 'sparkle', theme: 'noir' },
    { id: 'xnie-reindeer', occasion: 'xmasniece', art: 'wcreindeer', headline: 'Oh Deer, It\'s Christmas', sub: 'Have the loveliest one.', decor: 'snow', theme: 'paper' },
    { id: 'xnie-carousel', occasion: 'xmasniece', art: 'carousel', headline: 'Round and Round We Go', sub: 'Merry Christmas. Enjoy every magical minute.', decor: 'confetti', theme: 'blush' },
    { id: 'xnie-bunny', occasion: 'xmasniece', art: 'wcbunny', headline: 'Snow Bunny', sub: 'Merry Christmas to my sweet niece.', decor: 'snow', theme: 'snowpaper' },
    { id: 'xnie-wish', occasion: 'xmasniece', art: 'wishstar', headline: 'Make a Christmas Wish', sub: 'I hope every one comes true.', decor: 'sparkle', theme: 'midnight' },
    { id: 'xnie-canes', occasion: 'xmasniece', art: 'wccanes', headline: 'Sweet as Can Be', sub: 'Merry Christmas to my favourite niece.', decor: 'sparkle', theme: 'paper' },
    { id: 'xnie-angel', occasion: 'xmasniece', art: 'snowangel', headline: 'Little Snow Angel', sub: 'Merry Christmas to the sweetest niece.', decor: 'snow', theme: 'sky' },
    { id: 'xnie-tree', occasion: 'xmasniece', art: 'wcpasteltree', headline: 'Merry and Bright', sub: 'Have a magical Christmas.', decor: 'sparkle', theme: 'rosepaper' },
    // Christmas for Nephew (wc = watercolour)
    { id: 'xnep-igloo', occasion: 'xmasnephew', art: 'wcigloo', headline: 'Merry Christmas, Nephew', sub: 'Wishing you a cool Christmas and a warm welcome home.', decor: 'snow', theme: 'snowpaper' },
    { id: 'xnep-cat', occasion: 'xmasnephew', art: 'gamercat', headline: 'Game On, Nephew', sub: 'Merry Christmas. Try to look up from the screen.', decor: 'sparkle', theme: 'ocean' },
    { id: 'xnep-dog', occasion: 'xmasnephew', art: 'boxerdog', headline: 'Back of the Net', sub: 'Merry Christmas, Nephew. You\'re a star player.', decor: 'confetti', theme: 'sky' },
    { id: 'xnep-cones', occasion: 'xmasnephew', art: 'wcpinecones', headline: 'Season\'s Greetings, Nephew', sub: 'Wishing you peace and plenty this Christmas.', decor: 'snow', theme: 'paper' },
    { id: 'xnep-skate', occasion: 'xmasnephew', art: 'skateboard', headline: 'Roll Into Christmas', sub: 'Merry Christmas, Nephew. Have a wheely good one.', decor: 'confetti', theme: 'coral' },
    { id: 'xnep-hedgehog', occasion: 'xmasnephew', art: 'wchedgehog', headline: 'Sending Prickly Hugs', sub: 'The softest kind. Merry Christmas, Nephew.', decor: 'snow', theme: 'snowpaper' },
    { id: 'xnep-blocks', occasion: 'xmasnephew', art: 'blocks', headline: 'Building Up to Christmas', sub: 'Merry Christmas, Nephew. Have a brilliant one.', decor: 'confetti', theme: 'stone' },
    { id: 'xnep-plane', occasion: 'xmasnephew', art: 'wcbiplane', headline: 'Flying Home for Christmas', sub: 'Merry Christmas, Nephew. Fly high next year.', decor: 'snow', theme: 'paper' },
    { id: 'xnep-yeti', occasion: 'xmasnephew', art: 'yeti', headline: 'Abominably Merry', sub: 'Merry Christmas, Nephew. Stay cool.', decor: 'snow', theme: 'berry' },
    { id: 'xnep-aurora', occasion: 'xmasnephew', art: 'wcaurora', headline: 'Christmas Lights', sub: 'The best ones are in the sky. Merry Christmas, Nephew.', decor: 'sparkle', theme: 'midnight' },
    // Christmas for Godson (wc = watercolour)
    { id: 'xgs-lamb', occasion: 'xmasgodson', art: 'wclamb', headline: 'Merry Christmas, Godson', sub: 'Wishing you a gentle, peaceful Christmas.', decor: 'snow', theme: 'snowpaper' },
    { id: 'xgs-cat', occasion: 'xmasgodson', art: 'angelcat', headline: 'A Little Angel', sub: 'Mostly. Merry Christmas, Godson.', decor: 'sparkle', theme: 'sage' },
    { id: 'xgs-dog', occasion: 'xmasgodson', art: 'sheepdog', headline: 'Fur-ever Proud of You', sub: 'Merry Christmas, Godson.', decor: 'snow', theme: 'slate' },
    { id: 'xgs-stable', occasion: 'xmasgodson', art: 'wcstable', headline: 'Joy to the World', sub: 'Merry Christmas, Godson. Wishing you light and love.', decor: 'snow', theme: 'paper' },
    { id: 'xgs-horse', occasion: 'xmasgodson', art: 'rockinghorse', headline: 'Rock On, Godson', sub: 'Merry Christmas. Have the best time.', decor: 'confetti', theme: 'stone' },
    { id: 'xgs-advent', occasion: 'xmasgodson', art: 'wcadventcandles', headline: 'Peace, Hope, Joy and Love', sub: 'All of these for you this Christmas, Godson.', decor: 'glow', theme: 'paper' },
    { id: 'xgs-soldier', occasion: 'xmasgodson', art: 'toysoldier', headline: 'Standing Proud', sub: 'Merry Christmas, Godson. So proud of you.', decor: 'snow', theme: 'midnight' },
    { id: 'xgs-camel', occasion: 'xmasgodson', art: 'wccamel', headline: 'Follow Your Star', sub: 'Merry Christmas, Godson. Wherever it leads.', decor: 'sparkle', theme: 'paper' },
    { id: 'xgs-star', occasion: 'xmasgodson', art: 'paperstar', headline: 'Shine Bright, Godson', sub: 'Merry Christmas. The world needs your light.', decor: 'glow', theme: 'plum' },
    { id: 'xgs-chapel', occasion: 'xmasgodson', art: 'wcchapel', headline: 'Christmas Blessings', sub: 'Thinking of you this Christmas, Godson.', decor: 'snow', theme: 'snowpaper' },
    // Christmas for Goddaughter (wc = watercolour)
    { id: 'xgd-angel', occasion: 'xmasgoddau', art: 'wcangel', headline: 'Merry Christmas, Goddaughter', sub: 'Wishing you a Christmas full of love and light.', decor: 'sparkle', theme: 'rosepaper' },
    { id: 'xgd-cat', occasion: 'xmasgoddau', art: 'vancat', headline: 'Ribbons and Bows', sub: 'Merry Christmas, Goddaughter. All wrapped up with love.', decor: 'confetti', theme: 'berry' },
    { id: 'xgd-dog', occasion: 'xmasgoddau', art: 'cavalier', headline: 'Crowned With Love', sub: 'Merry Christmas, Goddaughter.', decor: 'petals', theme: 'lilac' },
    { id: 'xgd-swan', occasion: 'xmasgoddau', art: 'wcswan', headline: 'Grace and Joy', sub: 'Merry Christmas, Goddaughter.', decor: 'snow', theme: 'snowpaper' },
    { id: 'xgd-locket', occasion: 'xmasgoddau', art: 'locket', headline: 'Always in My Heart', sub: 'Merry Christmas, Goddaughter.', decor: 'sparkle', theme: 'mist' },
    { id: 'xgd-berries', occasion: 'xmasgoddau', art: 'wcberries', headline: 'Winter Blessings', sub: 'Thinking of you this Christmas, Goddaughter.', decor: 'snow', theme: 'paper' },
    { id: 'xgd-fairy', occasion: 'xmasgoddau', art: 'fairydoor', headline: 'There\'s Magic Everywhere', sub: 'Merry Christmas, Goddaughter. Keep looking for it.', decor: 'sparkle', theme: 'forest' },
    { id: 'xgd-moon', occasion: 'xmasgoddau', art: 'wcmoonstars', headline: 'To the Moon and Back', sub: 'That\'s how much you\'re loved. Merry Christmas.', decor: 'sparkle', theme: 'rosepaper' },
    { id: 'xgd-garland', occasion: 'xmasgoddau', art: 'stargarland', headline: 'You\'re a Star, Goddaughter', sub: 'Merry Christmas. Shine on.', decor: 'sparkle', theme: 'champagne' },
    { id: 'xgd-wreath', occasion: 'xmasgoddau', art: 'wcheartwreath', headline: 'With Love at Christmas', sub: 'Merry Christmas, Goddaughter.', decor: 'petals', theme: 'paper' },
    // Christmas after a loss (gentle colours, no confetti; tones as With sympathy)
    { id: 'xgr-robin', occasion: 'xmasgrief', art: 'wcrobinpost', headline: 'When Robins Appear', sub: 'Thinking of you and the one you\'re missing this Christmas.', decor: 'snow', theme: 'snowpaper' },
    { id: 'xgr-cat', occasion: 'xmasgrief', art: 'firecat', headline: 'Sending Quiet Comfort', sub: 'Thinking of you this Christmas.', decor: 'glow', theme: 'stone' },
    { id: 'xgr-dog', occasion: 'xmasgrief', art: 'restdog', headline: 'Here for You', sub: 'This Christmas and every day after.', decor: 'snow', theme: 'sage' },
    { id: 'xgr-window', occasion: 'xmasgrief', art: 'wcwindow', headline: 'A Light in the Window', sub: 'For the one you\'re missing this Christmas.', decor: 'snow', theme: 'paper' },
    { id: 'xgr-lanterns', occasion: 'xmasgrief', art: 'skylanterns', headline: 'Lighting a Light for Them', sub: 'Thinking of you this Christmas.', decor: 'sparkle', theme: 'slate' },
    { id: 'xgr-drops', occasion: 'xmasgrief', art: 'wcsnowdrops', headline: 'Gentle Hope', sub: 'Even in winter, something grows. Thinking of you.', decor: 'snow', theme: 'snowpaper' },
    { id: 'xgr-bauble', occasion: 'xmasgrief', art: 'memorybauble', headline: 'A Special Place on the Tree', sub: 'Remembering them with you this Christmas.', decor: 'sparkle', theme: 'mist' },
    { id: 'xgr-star', occasion: 'xmasgrief', art: 'wcstarhill', headline: 'Shining On', sub: 'Their light is still here. Thinking of you this Christmas.', decor: 'snow', theme: 'midnight' },
    { id: 'xgr-heart', occasion: 'xmasgrief', art: 'wrappedheart', headline: 'Wrapping You in Love', sub: 'This Christmas is hard. I\'m thinking of you.', decor: 'glow', theme: 'frost' },
    { id: 'xgr-bench', occasion: 'xmasgrief', art: 'wcbench', headline: 'A Quiet Moment', sub: 'Take all the time you need this Christmas.', decor: 'snow', theme: 'paper' },
    // Christmas after divorce
    { id: 'xdv-bird', occasion: 'xmasdivorce', art: 'wcflyingbird', headline: 'Flying Solo This Christmas', sub: 'And looking good doing it.', decor: 'snow', theme: 'snowpaper' },
    { id: 'xdv-cat', occasion: 'xmasdivorce', art: 'sofacat', headline: 'The Whole Sofa Is Mine Now', sub: 'Merry Christmas. Stretch out and enjoy it.', decor: 'confetti', theme: 'sunshine' },
    { id: 'xdv-dog', occasion: 'xmasdivorce', art: 'shibadrum', headline: 'Nobody to Share With? Perfect.', sub: 'Merry Christmas. Every drumstick is yours.', decor: 'confetti', theme: 'sky' },
    { id: 'xdv-door', occasion: 'xmasdivorce', art: 'wcdoorwreath', headline: 'New Home, New Traditions', sub: 'Merry Christmas. Make this one yours.', decor: 'snow', theme: 'paper' },
    { id: 'xdv-suitcase', occasion: 'xmasdivorce', art: 'suitcase', headline: 'Next Christmas: Anywhere You Like', sub: 'The world is wide open. Merry Christmas.', decor: 'sparkle', theme: 'coral' },
    { id: 'xdv-tree', occasion: 'xmasdivorce', art: 'wctreeforone', headline: 'Treat Yourself', sub: 'You deserve the best present under the tree. Merry Christmas.', decor: 'sparkle', theme: 'rosepaper' },
    { id: 'xdv-karaoke', occasion: 'xmasdivorce', art: 'karaoke', headline: 'Sing It Loud', sub: 'Your Christmas, your playlist.', decor: 'sparkle', theme: 'berry' },
    { id: 'xdv-road', occasion: 'xmasdivorce', art: 'wcopenroad', headline: 'New Road Ahead', sub: 'Merry Christmas. Here\'s to where it takes you.', decor: 'snow', theme: 'snowpaper' },
    { id: 'xdv-bath', occasion: 'xmasdivorce', art: 'bubblebath', headline: 'Self-Care Is the Plan', sub: 'Merry Christmas. Run the bath. Lock the door.', decor: 'sparkle', theme: 'lilac' },
    { id: 'xdv-nook', occasion: 'xmasdivorce', art: 'wcreadingnook', headline: 'Peace and Quiet at Last', sub: 'Merry Christmas. Enjoy every minute.', decor: 'snow', theme: 'paper' },
    // Christmas for a small business owner (wc = watercolour)
    { id: 'xbiz-stall', occasion: 'xmasbizowner', art: 'wcmarketstall', headline: 'Merry Christmas, Boss', sub: 'To the hardest-working person I know.', decor: 'snow', theme: 'snowpaper' },
    { id: 'xbiz-cat', occasion: 'xmasbizowner', art: 'bosscat', headline: 'The Real Boss', sub: 'Merry Christmas. Take the day off. The cat insists.', decor: 'sparkle', theme: 'coral' },
    { id: 'xbiz-dog', occasion: 'xmasbizowner', art: 'bulldogcap', headline: 'Christmas Delivery Squad', sub: 'Merry Christmas. Every order made someone smile.', decor: 'snow', theme: 'frost' },
    { id: 'xbiz-parcels', occasion: 'xmasbizowner', art: 'wcparcels', headline: 'Every Order Mattered', sub: 'Thank you for everything you built this year.', decor: 'sparkle', theme: 'paper' },
    { id: 'xbiz-reader', occasion: 'xmasbizowner', art: 'cardreader', headline: 'Ka-ching!', sub: 'Here\'s to a brilliant year of sales. Merry Christmas.', decor: 'confetti', theme: 'sunshine' },
    { id: 'xbiz-sign', occasion: 'xmasbizowner', art: 'wcopensign', headline: 'Closed for Christmas', sub: 'You\'ve earned every minute of it.', decor: 'snow', theme: 'paper' },
    { id: 'xbiz-ooo', occasion: 'xmasbizowner', art: 'outofoffice', headline: 'Out of Office', sub: 'Merry Christmas. The emails can wait.', decor: 'snow', theme: 'midnight' },
    { id: 'xbiz-notebook', occasion: 'xmasbizowner', art: 'wcnotebook', headline: 'Big Plans for 2027', sub: 'But first, Christmas. Merry Christmas.', decor: 'sparkle', theme: 'snowpaper' },
    { id: 'xbiz-van', occasion: 'xmasbizowner', art: 'deliveryvan', headline: 'Delivered With Love', sub: 'Merry Christmas to a small business with a big heart.', decor: 'snow', theme: 'sky' },
    { id: 'xbiz-tag', occasion: 'xmasbizowner', art: 'wcpricetag', headline: 'Thank You for a Brilliant Year', sub: 'Merry Christmas from a very happy customer.', decor: 'sparkle', theme: 'rosepaper' },
    // Christmas for a book lover (wc = watercolour)
    { id: 'xbk-stack', occasion: 'xmasbooks', art: 'wcbookstack', headline: 'Merry Christmas, Book Lover', sub: 'A good book and a quiet Christmas. Perfect.', decor: 'snow', theme: 'paper' },
    { id: 'xbk-cat', occasion: 'xmasbooks', art: 'sphynxbook', headline: 'Just One More Chapter', sub: 'Merry Christmas from one reader to another.', decor: 'sparkle', theme: 'berry' },
    { id: 'xbk-dog', occasion: 'xmasbooks', art: 'schnauzer', headline: 'Read Me a Story?', sub: 'Merry Christmas. Bedtime is a suggestion.', decor: 'snow', theme: 'sage' },
    { id: 'xbk-open', occasion: 'xmasbooks', art: 'wcopenbook', headline: 'Lost in a Story', sub: 'Wishing you a Christmas full of good ones.', decor: 'sparkle', theme: 'snowpaper' },
    { id: 'xbk-gift', occasion: 'xmasbooks', art: 'bookgift', headline: 'The Best Gifts Are Book-Shaped', sub: 'Merry Christmas. Happy reading.', decor: 'confetti', theme: 'scarlet' },
    { id: 'xbk-tree', occasion: 'xmasbooks', art: 'wcbooktree', headline: 'Oh Christmas Tree', sub: 'Made entirely of books. As it should be.', decor: 'sparkle', theme: 'paper' },
    { id: 'xbk-quill', occasion: 'xmasbooks', art: 'quillink', headline: 'Write Your Own Story', sub: 'Merry Christmas. Make 2027 a page-turner.', decor: 'sparkle', theme: 'plum' },
    { id: 'xbk-mark', occasion: 'xmasbooks', art: 'wcbookmark', headline: 'Saving My Place', sub: 'Back after Christmas dinner.', decor: 'snow', theme: 'rosepaper' },
    { id: 'xbk-worm', occasion: 'xmasbooks', art: 'bookworm', headline: 'Merry Christmas, Bookworm', sub: 'May your to-read pile grow ever taller.', decor: 'snow', theme: 'lilac' },
    { id: 'xbk-specs', occasion: 'xmasbooks', art: 'wcspecs', headline: 'Do Not Disturb', sub: 'Reading in progress. Merry Christmas.', decor: 'snow', theme: 'paper' },
    // Christmas for Uncle (wc = watercolour)
    { id: 'xunc-cabin', occasion: 'xmasuncle', art: 'wccabin', headline: 'Merry Christmas, Uncle', sub: 'Wishing you a warm and cosy one.', decor: 'snow', theme: 'snowpaper' },
    { id: 'xunc-cat', occasion: 'xmasuncle', art: 'whiskercat', headline: 'Uncle Whiskers', sub: 'Merry Christmas to the most dapper uncle around.', decor: 'sparkle', theme: 'slate' },
    { id: 'xunc-dog', occasion: 'xmasuncle', art: 'bassetnap', headline: 'Post-Dinner Nap Champion', sub: 'Merry Christmas, Uncle. You\'ve earned it.', decor: 'snow', theme: 'stone' },
    { id: 'xunc-wellies', occasion: 'xmasuncle', art: 'wcwellies', headline: 'Ready for the Boxing Day Walk', sub: 'Merry Christmas, Uncle. Lead the way.', decor: 'snow', theme: 'paper' },
    { id: 'xunc-cheese', occasion: 'xmasuncle', art: 'cheeseboard', headline: 'Cheese Board Champion', sub: 'Merry Christmas, Uncle. Save me some brie.', decor: 'sparkle', theme: 'sage' },
    { id: 'xunc-guitar', occasion: 'xmasuncle', art: 'wcguitar', headline: 'Christmas Jam Session', sub: 'Merry Christmas, Uncle. Play us a tune.', decor: 'sparkle', theme: 'paper' },
    { id: 'xunc-game', occasion: 'xmasuncle', art: 'boardgame', headline: 'Game Night Legend', sub: 'Merry Christmas, Uncle. Rematch on Boxing Day?', decor: 'confetti', theme: 'frost' },
    { id: 'xunc-fish', occasion: 'xmasuncle', art: 'wcfishing', headline: 'Hooked on Christmas', sub: 'Merry Christmas, Uncle. Hope you land a big one.', decor: 'snow', theme: 'snowpaper' },
    { id: 'xunc-magic', occasion: 'xmasuncle', art: 'magichat', headline: 'The Magic Uncle', sub: 'Merry Christmas. Still waiting to see how that coin trick works.', decor: 'sparkle', theme: 'berry' },
    { id: 'xunc-cap', occasion: 'xmasuncle', art: 'wcflatcap', headline: 'Dapper as Ever', sub: 'Merry Christmas to my favourite uncle.', decor: 'snow', theme: 'paper' },
    // Christmas for Auntie (wc = watercolour)
    { id: 'xaun-teapot', occasion: 'xmasauntie', art: 'wcteapot', headline: 'Merry Christmas, Auntie', sub: 'Pop the kettle on. I\'m on my way.', decor: 'snow', theme: 'rosepaper' },
    { id: 'xaun-cat', occasion: 'xmasauntie', art: 'pearlcat', headline: 'Fabulous Auntie Energy', sub: 'Merry Christmas, darling. Pearls optional.', decor: 'sparkle', theme: 'plum' },
    { id: 'xaun-dog', occasion: 'xmasauntie', art: 'chihuahua', headline: 'Small but Mighty', sub: 'Just like my favourite auntie. Merry Christmas.', decor: 'confetti', theme: 'lilac' },
    { id: 'xaun-posy', occasion: 'xmasauntie', art: 'wcposy', headline: 'For My Favourite Auntie', sub: 'With love this Christmas.', decor: 'petals', theme: 'paper' },
    { id: 'xaun-flute', occasion: 'xmasauntie', art: 'prosecco', headline: 'Prosecco O\'Clock', sub: 'Merry Christmas, Auntie. Cheers to you.', decor: 'sparkle', theme: 'noir' },
    { id: 'xaun-knit', occasion: 'xmasauntie', art: 'wcknitting', headline: 'Knitted With Love', sub: 'Merry Christmas, Auntie. Thank you for every scarf.', decor: 'snow', theme: 'snowpaper' },
    { id: 'xaun-wrap', occasion: 'xmasauntie', art: 'giftwrap', headline: 'Chief Present Wrapper', sub: 'Merry Christmas, Auntie. Nobody does a bow like you.', decor: 'confetti', theme: 'champagne' },
    { id: 'xaun-cake', occasion: 'xmasauntie', art: 'wcxmascake', headline: 'Cake Is Always the Answer', sub: 'Merry Christmas, Auntie. Save me a slice.', decor: 'sparkle', theme: 'rosepaper' },
    { id: 'xaun-heels', occasion: 'xmasauntie', art: 'heels', headline: 'Dancing Into Christmas', sub: 'Merry Christmas, Auntie. Save me a dance.', decor: 'sparkle', theme: 'midnight' },
    { id: 'xaun-globe', occasion: 'xmasauntie', art: 'wcglobe2', headline: 'Shake Up Some Magic', sub: 'Merry Christmas to my wonderful auntie.', decor: 'snow', theme: 'snowpaper' },
    // Christmas for Godmother (wc = watercolour)
    { id: 'xgm-star', occasion: 'xmasgodmother', art: 'wcguidestar', headline: 'Merry Christmas, Godmother', sub: 'Thank you for always lighting the way.', decor: 'snow', theme: 'snowpaper' },
    { id: 'xgm-cat', occasion: 'xmasgodmother', art: 'starcat', headline: 'My Star Godmother', sub: 'Merry Christmas. You shine brighter than the tree.', decor: 'sparkle', theme: 'champagne' },
    { id: 'xgm-dog', occasion: 'xmasgodmother', art: 'bichon', headline: 'Fluffy Christmas Hugs', sub: 'Merry Christmas, Godmother. Sending the softest ones.', decor: 'snow', theme: 'midnight' },
    { id: 'xgm-amaryllis', occasion: 'xmasgodmother', art: 'wcamaryllis', headline: 'Blooming Lovely', sub: 'Just like you. Merry Christmas, Godmother.', decor: 'petals', theme: 'paper' },
    { id: 'xgm-balloon', occasion: 'xmasgodmother', art: 'heartballoon', headline: 'Thank You for Everything', sub: 'Merry Christmas, Godmother.', decor: 'confetti', theme: 'blush' },
    { id: 'xgm-letter', occasion: 'xmasgodmother', art: 'wcletter', headline: 'A Note to Say Thank You', sub: 'For every word of advice and every hug. Merry Christmas.', decor: 'sparkle', theme: 'rosepaper' },
    { id: 'xgm-bake', occasion: 'xmasgodmother', art: 'bakingtray', headline: 'Thank You for All the Baking', sub: 'Merry Christmas, Godmother. Save me a star.', decor: 'snow', theme: 'dawn' },
    { id: 'xgm-birds', occasion: 'xmasgodmother', art: 'wcbirdhouse', headline: 'Always There for Me', sub: 'Merry Christmas to my wonderful godmother.', decor: 'snow', theme: 'snowpaper' },
    { id: 'xgm-gem', occasion: 'xmasgodmother', art: 'bigem', headline: 'You\'re a Gem', sub: 'Merry Christmas, Godmother. One in a million.', decor: 'sparkle', theme: 'plum' },
    { id: 'xgm-wings', occasion: 'xmasgodmother', art: 'wcwings', headline: 'My Guardian Angel', sub: 'Merry Christmas, Godmother. Thank you for watching over me.', decor: 'sparkle', theme: 'rosepaper' },
    // Christmas for Godfather (wc = watercolour)
    { id: 'xgf-oak', occasion: 'xmasgodfather', art: 'wcoak', headline: 'Merry Christmas, Godfather', sub: 'Strong as an oak, and always there.', decor: 'snow', theme: 'snowpaper' },
    { id: 'xgf-cat', occasion: 'xmasgodfather', art: 'tophatcat', headline: 'Top Cat Godfather', sub: 'Merry Christmas. Still the coolest one I know.', decor: 'sparkle', theme: 'slate' },
    { id: 'xgf-dog', occasion: 'xmasgodfather', art: 'shepherd', headline: 'Always Looking Out for Me', sub: 'Merry Christmas, Godfather. Thank you.', decor: 'snow', theme: 'sky' },
    { id: 'xgf-watch', occasion: 'xmasgodfather', art: 'wcpocketwatch', headline: 'Thank You for Your Time', sub: 'It\'s the best gift you ever gave me. Merry Christmas.', decor: 'sparkle', theme: 'paper' },
    { id: 'xgf-golf', occasion: 'xmasgodfather', art: 'golf', headline: 'Hole in One Godfather', sub: 'Merry Christmas. Par for the course, you\'re brilliant.', decor: 'snow', theme: 'frost' },
    { id: 'xgf-sail', occasion: 'xmasgodfather', art: 'wcsailboat', headline: 'Steady Through Every Storm', sub: 'Merry Christmas, Godfather. Thank you for keeping me afloat.', decor: 'snow', theme: 'snowpaper' },
    { id: 'xgf-fire', occasion: 'xmasgodfather', art: 'campfire', headline: 'Campfire Stories', sub: 'Merry Christmas, Godfather. Tell me another one.', decor: 'sparkle', theme: 'midnight' },
    { id: 'xgf-chess', occasion: 'xmasgodfather', art: 'wcchess', headline: 'Checkmate, Godfather', sub: 'Merry Christmas. Rematch at New Year?', decor: 'snow', theme: 'paper' },
    { id: 'xgf-kite', occasion: 'xmasgodfather', art: 'kite', headline: 'You Help Me Fly', sub: 'Merry Christmas, Godfather.', decor: 'confetti', theme: 'sunshine' },
    { id: 'xgf-map', occasion: 'xmasgodfather', art: 'wcmap', headline: 'You Always Point Me the Right Way', sub: 'Merry Christmas, Godfather.', decor: 'snow', theme: 'paper' },
    // Christmas for Grandma (wc = watercolour)
    { id: 'xgma-rocker', occasion: 'xmasgrandma', art: 'wcrocker', headline: 'Merry Christmas, Grandma', sub: 'Wishing you the cosiest Christmas.', decor: 'snow', theme: 'paper' },
    { id: 'xgma-cat', occasion: 'xmasgrandma', art: 'slippercat', headline: 'Cosy as Grandma\'s Slippers', sub: 'Merry Christmas. Sending warm toes and big love.', decor: 'snow', theme: 'lilac' },
    { id: 'xgma-dog', occasion: 'xmasgrandma', art: 'scottie', headline: 'Best Grandma in the World', sub: 'Merry Christmas. The dog agrees.', decor: 'snow', theme: 'frost' },
    { id: 'xgma-bowl', occasion: 'xmasgrandma', art: 'wcmixbowl', headline: 'Grandma\'s Kitchen', sub: 'Where all the best Christmas memories are made.', decor: 'sparkle', theme: 'snowpaper' },
    { id: 'xgma-tin', occasion: 'xmasgrandma', art: 'sewingtin', headline: 'The Biscuit Tin', sub: 'We all know it\'s full of sewing things. Merry Christmas, Grandma.', decor: 'confetti', theme: 'sunshine' },
    { id: 'xgma-photo', occasion: 'xmasgrandma', art: 'wcphoto', headline: 'Making Memories', sub: 'Merry Christmas, Grandma. Here\'s to many more.', decor: 'snow', theme: 'rosepaper' },
    { id: 'xgma-hottie', occasion: 'xmasgrandma', art: 'hottie', headline: 'Warm Hugs, Grandma', sub: 'For the chilly nights. Merry Christmas.', decor: 'snow', theme: 'sky' },
    { id: 'xgma-quilt', occasion: 'xmasgrandma', art: 'wcquilt', headline: 'Stitched With Love', sub: 'Just like everything you do. Merry Christmas, Grandma.', decor: 'petals', theme: 'paper' },
    { id: 'xgma-trifle', occasion: 'xmasgrandma', art: 'trifle', headline: 'Trifle Queen', sub: 'Merry Christmas, Grandma. Nobody makes it better.', decor: 'sparkle', theme: 'plum' },
    { id: 'xgma-mince', occasion: 'xmasgrandma', art: 'wcmincepies', headline: 'Mince Pies and Memories', sub: 'Merry Christmas, Grandma. Save me one.', decor: 'snow', theme: 'snowpaper' },
    // Christmas for Grandad (wc = watercolour)
    { id: 'xgda-barrow', occasion: 'xmasgrandad', art: 'wcbarrow', headline: 'Merry Christmas, Grandad', sub: 'Wishing you a peaceful one.', decor: 'snow', theme: 'snowpaper' },
    { id: 'xgda-cat', occasion: 'xmasgrandad', art: 'crosswordcat', headline: 'Help With the Crossword?', sub: 'Merry Christmas, Grandad. Seven down is "cat".', decor: 'snow', theme: 'champagne' },
    { id: 'xgda-dog', occasion: 'xmasgrandad', art: 'borderterrier', headline: 'Walkies, Grandad?', sub: 'Merry Christmas. Boxing Day walk is on.', decor: 'snow', theme: 'sage' },
    { id: 'xgda-radio', occasion: 'xmasgrandad', art: 'wcradio', headline: 'Golden Oldies', sub: 'Merry Christmas, Grandad. Turn it up.', decor: 'sparkle', theme: 'paper' },
    { id: 'xgda-dom', occasion: 'xmasgrandad', art: 'dominoes', headline: 'Dominoes Champion', sub: 'Merry Christmas, Grandad. Undefeated since 1972.', decor: 'confetti', theme: 'stone' },
    { id: 'xgda-shed', occasion: 'xmasgrandad', art: 'wcshed', headline: 'Off to the Shed', sub: 'Merry Christmas, Grandad. See you at dinner.', decor: 'snow', theme: 'snowpaper' },
    { id: 'xgda-tv', occasion: 'xmasgrandad', art: 'quiztv', headline: 'Christmas Quiz Champion', sub: 'Merry Christmas, Grandad. You know all the answers.', decor: 'sparkle', theme: 'midnight' },
    { id: 'xgda-cardi', occasion: 'xmasgrandad', art: 'wccardigan', headline: 'Cosy Cardigan Season', sub: 'Merry Christmas, Grandad. Stay warm.', decor: 'snow', theme: 'paper' },
    { id: 'xgda-mug', occasion: 'xmasgrandad', art: 'grandadmug', headline: 'Fancy a Cuppa?', sub: 'Merry Christmas to the best grandad going.', decor: 'snow', theme: 'frost' },
    { id: 'xgda-logs', occasion: 'xmasgrandad', art: 'wclogbasket', headline: 'Keeping the Fire Going', sub: 'Merry Christmas, Grandad. You always do.', decor: 'glow', theme: 'paper' },
    // Christmas for Stepmum (wc = watercolour)
    { id: 'xsm-hearts', occasion: 'xmasstepmum', art: 'wcjoinedhearts', headline: 'Merry Christmas, Stepmum', sub: 'Family is made with love. Thank you for yours.', decor: 'petals', theme: 'rosepaper' },
    { id: 'xsm-cat', occasion: 'xmasstepmum', art: 'heartcat', headline: 'Fur-ever Grateful', sub: 'Merry Christmas, Stepmum.', decor: 'sparkle', theme: 'berry' },
    { id: 'xsm-dog', occasion: 'xmasstepmum', art: 'doodle', headline: 'So Glad You\'re Here', sub: 'Merry Christmas, Stepmum. Lots of love.', decor: 'confetti', theme: 'sky' },
    { id: 'xsm-nest', occasion: 'xmasstepmum', art: 'wcnest', headline: 'Thank You for Making Room for Me', sub: 'Merry Christmas, Stepmum.', decor: 'snow', theme: 'snowpaper' },
    { id: 'xsm-key', occasion: 'xmasstepmum', art: 'heartkey', headline: 'Thank You for Opening Your Heart', sub: 'Merry Christmas, Stepmum.', decor: 'sparkle', theme: 'mist' },
    { id: 'xsm-birds', occasion: 'xmasstepmum', art: 'wctwobirds', headline: 'Better Together', sub: 'Merry Christmas, Stepmum. Our family is happier with you in it.', decor: 'snow', theme: 'paper' },
    { id: 'xsm-tree', occasion: 'xmasstepmum', art: 'familytree', headline: 'Our Family Tree Grew', sub: 'And it\'s all the better for it. Merry Christmas.', decor: 'petals', theme: 'stone' },
    { id: 'xsm-lights', occasion: 'xmasstepmum', art: 'wcstringlights', headline: 'You Light Up Our Home', sub: 'Merry Christmas, Stepmum.', decor: 'sparkle', theme: 'paper' },
    { id: 'xsm-gift', occasion: 'xmasstepmum', art: 'tagbox', headline: 'Wrapped With Love', sub: 'Merry Christmas to the best stepmum.', decor: 'confetti', theme: 'scarlet' },
    { id: 'xsm-jar', occasion: 'xmasstepmum', art: 'wcjarflowers', headline: 'Thank You for Everything', sub: 'Merry Christmas, Stepmum. You mean so much to me.', decor: 'petals', theme: 'rosepaper' },
    // Christmas for Stepdad (wc = watercolour)
    { id: 'xsd-puzzle', occasion: 'xmasstepdad', art: 'wcpuzzle', headline: 'Merry Christmas, Stepdad', sub: 'We fit together. Thank you for being here.', decor: 'snow', theme: 'snowpaper' },
    { id: 'xsd-cat', occasion: 'xmasstepdad', art: 'catkitten', headline: 'Not Related, Still Family', sub: 'Merry Christmas, Stepdad.', decor: 'sparkle', theme: 'slate' },
    { id: 'xsd-dog', occasion: 'xmasstepdad', art: 'bernese', headline: 'Big Heart, Always There', sub: 'Merry Christmas, Stepdad. Thank you.', decor: 'snow', theme: 'frost' },
    { id: 'xsd-bridge', occasion: 'xmasstepdad', art: 'wcbridge', headline: 'Thanks for Building Bridges', sub: 'Merry Christmas, Stepdad.', decor: 'snow', theme: 'paper' },
    { id: 'xsd-bike', occasion: 'xmasstepdad', art: 'bikestab', headline: 'Thanks for Holding On', sub: 'Until I was ready to let go. Merry Christmas, Stepdad.', decor: 'confetti', theme: 'sky' },
    { id: 'xsd-steps', occasion: 'xmasstepdad', art: 'wcfootsteps', headline: 'Walking Beside Me', sub: 'Merry Christmas, Stepdad. Thank you for every step.', decor: 'snow', theme: 'snowpaper' },
    { id: 'xsd-ladder', occasion: 'xmasstepdad', art: 'ladderstar', headline: 'Thanks for Helping Me Reach', sub: 'Merry Christmas, Stepdad.', decor: 'sparkle', theme: 'midnight' },
    { id: 'xsd-peaks', occasion: 'xmasstepdad', art: 'wctwopeaks', headline: 'Thanks for the Climb', sub: 'The view is better with you. Merry Christmas.', decor: 'snow', theme: 'paper' },
    { id: 'xsd-bonus', occasion: 'xmasstepdad', headline: 'Bonus Dad', size: 'xl', sub: 'Merry Christmas. The best kind of bonus.', decor: 'confetti', theme: 'plum' },
    { id: 'xsd-gate', occasion: 'xmasstepdad', art: 'wcgate', headline: 'Thanks for Letting Me In', sub: 'Merry Christmas, Stepdad.', decor: 'snow', theme: 'snowpaper' },
    // Christmas for a new friend (wc = watercolour)
    { id: 'xnf-sparrow', occasion: 'xmasnewfriend', art: 'wcsparrow', headline: 'Hello, New Friend', sub: 'So glad we met this year. Merry Christmas.', decor: 'snow', theme: 'snowpaper' },
    { id: 'xnf-cat', occasion: 'xmasnewfriend', art: 'wavekitten', headline: 'Just Saying Hello', sub: 'Merry Christmas. Here\'s to more chats.', decor: 'confetti', theme: 'coral' },
    { id: 'xnf-dog', occasion: 'xmasnewfriend', art: 'cocker', headline: 'Pawsitively Glad We Met', sub: 'Merry Christmas, friend.', decor: 'snow', theme: 'sage' },
    { id: 'xnf-seed', occasion: 'xmasnewfriend', art: 'wcseedling', headline: 'A Friendship Just Beginning', sub: 'Merry Christmas. Can\'t wait to see it grow.', decor: 'snow', theme: 'paper' },
    { id: 'xnf-baubles', occasion: 'xmasnewfriend', art: 'twobaubles', headline: 'Just Getting Started', sub: 'Merry Christmas. Here\'s to the year ahead.', decor: 'sparkle', theme: 'midnight' },
    { id: 'xnf-paths', occasion: 'xmasnewfriend', art: 'wccrosspaths', headline: 'Glad Our Paths Crossed', sub: 'Merry Christmas, new friend.', decor: 'snow', theme: 'snowpaper' },
    { id: 'xnf-bubbles', occasion: 'xmasnewfriend', art: 'speechbubbles', headline: 'Let\'s Catch Up Soon', sub: 'Merry Christmas. The next coffee\'s on me.', decor: 'confetti', theme: 'berry' },
    { id: 'xnf-cocoa', occasion: 'xmasnewfriend', art: 'wccocoamug', headline: 'Hot Chocolate Soon?', sub: 'Merry Christmas. Let\'s make it a date.', decor: 'snow', theme: 'rosepaper' },
    { id: 'xnf-hi', occasion: 'xmasnewfriend', headline: 'Hi!', size: 'xl', sub: 'New friend, first Christmas card. Merry Christmas.', decor: 'confetti', theme: 'sunshine' },
    { id: 'xnf-bunting', occasion: 'xmasnewfriend', art: 'wcbunting', headline: 'So Glad We Met', sub: 'Wishing you a very merry Christmas.', decor: 'sparkle', theme: 'paper' },
    // Christmas for a close friend (wc = watercolour)
    { id: 'xcf-peas', occasion: 'xmasclosefriend', art: 'wcpeas', headline: 'Two Peas in a Pod', sub: 'Merry Christmas to my favourite person.', decor: 'snow', theme: 'paper' },
    { id: 'xcf-cat', occasion: 'xmasclosefriend', art: 'bffcat', headline: 'Best Friends Fur-ever', sub: 'Merry Christmas. You have the other half.', decor: 'sparkle', theme: 'lilac' },
    { id: 'xcf-dog', occasion: 'xmasclosefriend', art: 'boston', headline: 'Partner in Crime', sub: 'Merry Christmas. Same time next year?', decor: 'confetti', theme: 'sky' },
    { id: 'xcf-otters', occasion: 'xmasclosefriend', art: 'wcotters', headline: 'Never Letting Go', sub: 'Merry Christmas, my dearest friend.', decor: 'snow', theme: 'snowpaper' },
    { id: 'xcf-bff', occasion: 'xmasclosefriend', headline: 'BFF', size: 'xl', sub: 'Merry Christmas to my forever friend.', decor: 'sparkle', theme: 'plum' },
    { id: 'xcf-stars', occasion: 'xmasclosefriend', art: 'wctwinstars', headline: 'Shining Together', sub: 'Merry Christmas. Life is brighter with you in it.', decor: 'sparkle', theme: 'rosepaper' },
    { id: 'xcf-jumpers', occasion: 'xmasclosefriend', art: 'matchjumpers', headline: 'Matching Jumpers, Obviously', sub: 'Merry Christmas, bestie.', decor: 'snow', theme: 'frost' },
    { id: 'xcf-strip', occasion: 'xmasclosefriend', art: 'wcphotostrip', headline: 'Remember This?', sub: 'Here\'s to more memories. Merry Christmas.', decor: 'confetti', theme: 'paper' },
    { id: 'xcf-bracelet', occasion: 'xmasclosefriend', art: 'bffbracelet', headline: 'Friends for Life', sub: 'Merry Christmas. Never taking this off.', decor: 'sparkle', theme: 'blush' },
    { id: 'xcf-magpies', occasion: 'xmasclosefriend', art: 'wcmagpies', headline: 'Two for Joy', sub: 'Merry Christmas to my favourite partner in mischief.', decor: 'snow', theme: 'snowpaper' },
    // Christmas for someone facing cancer (gentle colours, no confetti; heartfelt tones only)
    { id: 'xca-sun', occasion: 'xmascancer', art: 'wcsunbreak', headline: 'Light Through the Clouds', sub: 'Thinking of you and sending love this Christmas.', decor: 'snow', theme: 'snowpaper' },
    { id: 'xca-cat', occasion: 'xmascancer', art: 'blanketcat', headline: 'Snuggled Up and Thinking of You', sub: 'Sending quiet comfort this Christmas.', decor: 'snow', theme: 'lilac' },
    { id: 'xca-dog', occasion: 'xmascancer', art: 'blacklab', headline: 'Here, Whenever You Need Me', sub: 'This Christmas and always.', decor: 'glow', theme: 'stone' },
    { id: 'xca-blanket', occasion: 'xmascancer', art: 'wcblanketmug', headline: 'Wrapped in Warmth', sub: 'Rest, be gentle with yourself, and know you\'re loved.', decor: 'snow', theme: 'paper' },
    { id: 'xca-box', occasion: 'xmascancer', art: 'carebox', headline: 'A Little Box of Comfort', sub: 'Thinking of you all this Christmas.', decor: 'sparkle', theme: 'frost' },
    { id: 'xca-ribbon', occasion: 'xmascancer', art: 'wcribbon', headline: 'You\'re Not Alone', sub: 'We\'re with you, every step. Merry Christmas.', decor: 'glow', theme: 'rosepaper' },
    { id: 'xca-jar', occasion: 'xmascancer', art: 'starjar', headline: 'Sending All My Wishes', sub: 'For you and your family this Christmas.', decor: 'sparkle', theme: 'mist' },
    { id: 'xca-umbrella', occasion: 'xmascancer', art: 'wcumbrellasnow', headline: 'Sheltering You With Love', sub: 'Thinking of you this Christmas.', decor: 'snow', theme: 'snowpaper' },
    { id: 'xca-star', occasion: 'xmascancer', art: 'gentlestar', headline: 'One Day at a Time', sub: 'Sending strength and love this Christmas.', decor: 'glow', theme: 'midnight' },
    { id: 'xca-penguins', occasion: 'xmascancer', art: 'wcpenguinhug', headline: 'Sending the Warmest Hug', sub: 'To you and everyone who loves you.', decor: 'snow', theme: 'snowpaper' },
    // Christmas for my partner (wc = watercolour)
    { id: 'xpt-window', occasion: 'xmaspartner', art: 'wcwindowheart', headline: 'Merry Christmas, My Love', sub: 'Every Christmas is better with you.', decor: 'snow', theme: 'snowpaper' },
    { id: 'xpt-cat', occasion: 'xmaspartner', art: 'mistlecat', headline: 'Under the Mistletoe', sub: 'You know what to do. Merry Christmas.', decor: 'sparkle', theme: 'berry' },
    { id: 'xpt-dog', occasion: 'xmaspartner', art: 'samoyed', headline: 'Fluffy, Soft and All Yours', sub: 'Merry Christmas, my love.', decor: 'snow', theme: 'sky' },
    { id: 'xpt-mittens', occasion: 'xmaspartner', art: 'wcmittenheart', headline: 'Hand in Hand', sub: 'This Christmas and every one after.', decor: 'snow', theme: 'rosepaper' },
    { id: 'xpt-mugs', occasion: 'xmaspartner', art: 'mugsmeyou', headline: 'Me + You', sub: 'My favourite Christmas tradition.', decor: 'sparkle', theme: 'champagne' },
    { id: 'xpt-dinner', occasion: 'xmaspartner', art: 'wcdinner', headline: 'Our Christmas', sub: 'Candlelight, good food and you. Perfect.', decor: 'glow', theme: 'paper' },
    { id: 'xpt-us', occasion: 'xmaspartner', headline: 'Us', size: 'xl', sub: 'My favourite Christmas present.', decor: 'sparkle', theme: 'plum' },
    { id: 'xpt-rose', occasion: 'xmaspartner', art: 'wcroseinsnow', headline: 'You Make Winter Bloom', sub: 'Merry Christmas, my love.', decor: 'snow', theme: 'snowpaper' },
    { id: 'xpt-toes', occasion: 'xmaspartner', art: 'cosytoes', headline: 'Cosy Toes, Warm Hearts', sub: 'Merry Christmas. Your feet are freezing, by the way.', decor: 'snow', theme: 'midnight' },
    { id: 'xpt-home', occasion: 'xmaspartner', art: 'wchometwo', headline: 'Home Is You', sub: 'Merry Christmas, my love.', decor: 'snow', theme: 'paper' },
    // Christmas for my mother-in-law (wc = watercolour)
    { id: 'xml-gravy', occasion: 'xmasmil', art: 'wcgravyboat', headline: 'Queen of Christmas Dinner', sub: 'Thank you for every delicious year.', decor: 'sparkle', theme: 'paper' },
    { id: 'xml-cat', occasion: 'xmasmil', art: 'tortiebow', headline: 'Purrfectly Festive', sub: 'Merry Christmas from your favourite in-law.', decor: 'snow', theme: 'lilac' },
    { id: 'xml-dog', occasion: 'xmasmil', art: 'yorkie', headline: 'All Dressed Up for Christmas', sub: 'Wishing you the merriest one yet.', decor: 'sparkle', theme: 'scarlet' },
    { id: 'xml-recipe', occasion: 'xmasmil', art: 'wcrecipecard', headline: 'Made With Love', sub: 'Merry Christmas to the heart of the family.', decor: 'snow', theme: 'rosepaper' },
    { id: 'xml-stand', occasion: 'xmasmil', art: 'cakestand', headline: 'Mince Pies at Yours?', sub: 'Merry Christmas. I\'ll bring the cream.', decor: 'glow', theme: 'caramel' },
    { id: 'xml-place', occasion: 'xmasmil', art: 'wcplacecard', headline: 'A Place at Your Table', sub: 'Thank you for making me family. Merry Christmas.', decor: 'glow', theme: 'paper' },
    { id: 'xml-family', occasion: 'xmasmil', headline: 'Family', size: 'xl', sub: 'Thank you for making me part of yours.', decor: 'snow', theme: 'plum' },
    { id: 'xml-cactus', occasion: 'xmasmil', art: 'wcxmascactus', headline: 'Blooming Lovely', sub: 'Merry Christmas to a wonderful mother-in-law.', decor: 'snow', theme: 'snowpaper' },
    { id: 'xml-choc', occasion: 'xmasmil', art: 'chocbox', headline: 'You Deserve the Good Ones', sub: 'Merry Christmas. The caramels are all yours.', decor: 'sparkle', theme: 'berry' },
    { id: 'xml-perfume', occasion: 'xmasmil', art: 'wcperfume', headline: 'A Little Christmas Sparkle', sub: 'For someone who deserves it all.', decor: 'sparkle', theme: 'rosepaper' },
    // Christmas for my father-in-law (wc = watercolour)
    { id: 'xfl-fire', occasion: 'xmasfil', art: 'wcfireplace', headline: 'Feet Up by the Fire', sub: 'You\'ve earned it. Merry Christmas.', decor: 'glow', theme: 'paper' },
    { id: 'xfl-cat', occasion: 'xmasfil', art: 'bowtiecat', headline: 'Dapper for Christmas', sub: 'Merry Christmas to a true gentleman.', decor: 'sparkle', theme: 'midnight' },
    { id: 'xfl-dog', occasion: 'xmasfil', art: 'beagle', headline: 'On the Scent of Mince Pies', sub: 'Merry Christmas. Save one for me.', decor: 'snow', theme: 'forest' },
    { id: 'xfl-tie', occasion: 'xmasfil', art: 'wctiebox', headline: 'Yes, It\'s a Tie', sub: 'Merry Christmas. Wear it with pride.', decor: 'sparkle', theme: 'snowpaper' },
    { id: 'xfl-gnome', occasion: 'xmasfil', art: 'santagnome', headline: 'Gnome for Christmas', sub: 'Merry Christmas to a brilliant father-in-law.', decor: 'snow', theme: 'sage' },
    { id: 'xfl-whisky', occasion: 'xmasfil', art: 'wcwhisky', headline: 'A Christmas Toast to You', sub: 'Cheers to a wonderful father-in-law.', decor: 'glow', theme: 'paper' },
    { id: 'xfl-cheers', occasion: 'xmasfil', headline: 'Cheers', size: 'xl', sub: 'To a brilliant father-in-law. Merry Christmas.', decor: 'sparkle', theme: 'noir' },
    { id: 'xfl-tractor', occasion: 'xmasfil', art: 'wctractor', headline: 'Bringing Home the Tree', sub: 'Merry Christmas to the man with the plan.', decor: 'snow', theme: 'snowpaper' },
    { id: 'xfl-shovel', occasion: 'xmasfil', art: 'snowshovel', headline: 'Clearing the Way', sub: 'Thank you for always making room for me. Merry Christmas.', decor: 'snow', theme: 'frost' },
    { id: 'xfl-binos', occasion: 'xmasfil', art: 'wcbinoculars', headline: 'On Santa Watch', sub: 'Merry Christmas. Shout when you spot him.', decor: 'snow', theme: 'snowpaper' },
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
    // Sorry: I'm sorry
    { id: 'sr-tulips', occasion: 'sorry', art: 'wctulipjar', headline: 'I\'m Sorry', sub: 'I really mean it.', decor: 'petals', theme: 'rosepaper' },
    { id: 'sr-note', occasion: 'sorry', art: 'wcsorrynote', headline: 'A Note to Say Sorry', sub: 'Some things are worth saying properly.', decor: 'glow', theme: 'paper' },
    { id: 'sr-olive', occasion: 'sorry', art: 'wcolivebranch', headline: 'Can We Start Again?', sub: 'Here\'s my olive branch.', decor: 'glow', theme: 'sage' },
    { id: 'sr-tea', occasion: 'sorry', art: 'wcteapour', headline: 'Can We Talk?', sub: 'The kettle\'s on whenever you\'re ready.', decor: 'glow', theme: 'caramel' },
    { id: 'sr-plaster', occasion: 'sorry', art: 'wcplasterheart', headline: 'Let Me Make It Right', sub: 'I\'m sorry I hurt you.', decor: 'sparkle', theme: 'blush' },
    { id: 'sr-cat', occasion: 'sorry', art: 'sorrycat', headline: 'Forgive Me?', sub: 'I\'ll even give you the good spot on the sofa.', decor: 'petals', theme: 'lilac' },
    { id: 'sr-xl', occasion: 'sorry', headline: 'Sorry', size: 'xl', sub: 'From the bottom of my heart.', decor: 'glow', theme: 'plum' },
    { id: 'sr-flag', occasion: 'sorry', art: 'whiteflag', headline: 'I Surrender', sub: 'You were right. I was wrong.', decor: 'sparkle', theme: 'ocean' },
    { id: 'sr-rainbow', occasion: 'sorry', art: 'rainbowclear', headline: 'Clearing the Air', sub: 'I\'m sorry. Let\'s let the sun back in.', decor: 'rays', theme: 'dawn' },
    { id: 'sr-puzzle', occasion: 'sorry', art: 'sorrypuzzle', headline: 'We Fit Better Together', sub: 'I\'m sorry. Let\'s put this right.', decor: 'sparkle', theme: 'midnight' },
    // Sorry: I said something stupid
    { id: 'ss-boot', occasion: 'sorrysaid', art: 'puddleboot', headline: 'I Put My Foot in It', sub: 'Sorry for what I said. Truly.', decor: 'bubbles', theme: 'sky' },
    { id: 'ss-zip', occasion: 'sorrysaid', art: 'zipmouth', headline: 'Zipping It', sub: 'Sorry. That should have stayed in my head.', decor: 'sparkle', theme: 'coral' },
    { id: 'ss-eraser', occasion: 'sorrysaid', art: 'wceraser', headline: 'If I Could Take It Back', sub: 'I\'d rub it out in a heartbeat.', decor: 'glow', theme: 'paper' },
    { id: 'ss-speech', occasion: 'sorrysaid', art: 'wcspeech', headline: 'That Came Out All Wrong', sub: 'What I meant was much kinder.', decor: 'petals', theme: 'rosepaper' },
    { id: 'ss-pie', occasion: 'sorrysaid', art: 'wchumblepie', headline: 'Eating Humble Pie', sub: 'Sorry. Every last crumb of it.', decor: 'glow', theme: 'caramel' },
    { id: 'ss-dog', occasion: 'sorrysaid', art: 'doghouse', headline: 'In the Doghouse', sub: 'Sorry for what I said. Can I come out now?', decor: 'sparkle', theme: 'mist' },
    { id: 'ss-oops', occasion: 'sorrysaid', headline: 'Oops', size: 'xl', sub: 'Sorry for what I said.', decor: 'confetti', theme: 'berry' },
    { id: 'ss-rewind', occasion: 'sorrysaid', art: 'rewindtape', headline: 'Can I Rewind That?', sub: 'Sorry. That came out all wrong.', decor: 'sparkle', theme: 'noir' },
    { id: 'ss-filter', occasion: 'sorrysaid', art: 'wccolander', headline: 'My Filter Failed', sub: 'Sorry. That should never have left my mouth.', decor: 'bubbles', theme: 'snowpaper' },
    { id: 'ss-delete', occasion: 'sorrysaid', art: 'backspacekey', headline: 'Backspace, Backspace', sub: 'Sorry for what I said. I wish I could delete it.', decor: 'glow', theme: 'slate' },
    // Sorry: I forgot your birthday
    { id: 'sbd-slice', occasion: 'sorrybday', art: 'wcbelatedslice', headline: 'Better Late Than Never', sub: 'Happy belated birthday. I saved you a slice.', decor: 'confetti', theme: 'rosepaper' },
    { id: 'sbd-calendar', occasion: 'sorrybday', art: 'wcmissedday', headline: 'I Missed the Date', sub: 'Never the person. Happy belated birthday.', decor: 'glow', theme: 'paper' },
    { id: 'sbd-snail', occasion: 'sorrybday', art: 'wcsnailgift', headline: 'Running a Little Late', sub: 'Slow, but sincere. Happy belated birthday.', decor: 'petals', theme: 'sage' },
    { id: 'sbd-parcel', occasion: 'sorrybday', art: 'wcbelatedparcel', headline: 'Still Wrapped With Love', sub: 'Sorry it\'s late. Happy birthday.', decor: 'sparkle', theme: 'caramel' },
    { id: 'sbd-post', occasion: 'sorrybday', art: 'wcpostbox', headline: 'Lost in the Post?', sub: 'Nice try. I forgot. Happy belated birthday.', decor: 'glow', theme: 'snowpaper' },
    { id: 'sbd-cat', occasion: 'sorrybday', art: 'latecat', headline: 'Fashionably Late', sub: 'Happy belated birthday. The party never really stops.', decor: 'confetti', theme: 'blush' },
    { id: 'sbd-xl', occasion: 'sorrybday', headline: 'Belated', size: 'xl', sub: 'But every bit as heartfelt. Happy birthday.', decor: 'confetti', theme: 'plum' },
    { id: 'sbd-alarm', occasion: 'sorrybday', art: 'alarmring', headline: 'My Wake-Up Call', sub: 'I forgot your birthday. I\'m so sorry.', decor: 'sparkle', theme: 'sunshine' },
    { id: 'sbd-sticky', occasion: 'sorrybday', art: 'stickynotes', headline: 'I Should Have Written It Down', sub: 'Sorry I missed it. Happy belated birthday.', decor: 'petals', theme: 'lilac' },
    { id: 'sbd-balloon', occasion: 'sorrybday', art: 'deflated', headline: 'A Little Deflated', sub: 'Sorry I missed your big day.', decor: 'sparkle', theme: 'midnight' },
    // Sorry: I've been a bad friend
    { id: 'sf-calls', occasion: 'sorryfriend', art: 'wcmissedcalls', headline: 'I\'ve Been a Terrible Texter', sub: 'Sorry. I\'m here now, and I\'ve missed you.', decor: 'glow', theme: 'rosepaper' },
    { id: 'sf-coffee', occasion: 'sorryfriend', art: 'wccoffeetwo', headline: 'Coffee? My Treat', sub: 'I owe you that, and a proper catch-up.', decor: 'glow', theme: 'caramel' },
    { id: 'sf-bench', occasion: 'sorryfriend', art: 'wcparkbench', headline: 'I Saved You a Seat', sub: 'Sorry I\'ve been away. Sit with me?', decor: 'petals', theme: 'sage' },
    { id: 'sf-bracelet', occasion: 'sorryfriend', art: 'wcbracelet', headline: 'Still Your Friend?', sub: 'I\'m sorry I let us drift.', decor: 'sparkle', theme: 'paper' },
    { id: 'sf-water', occasion: 'sorryfriend', art: 'wcwaterplant', headline: 'Friendships Need Watering', sub: 'Sorry I let ours get dry.', decor: 'glow', theme: 'snowpaper' },
    { id: 'sf-dog', occasion: 'sorryfriend', art: 'balldog', headline: 'Can We Play Again?', sub: 'Sorry I\'ve been so quiet.', decor: 'confetti', theme: 'coral' },
    { id: 'sf-xl', occasion: 'sorryfriend', headline: 'Hey', size: 'xl', sub: 'Sorry I went quiet. I\'ve missed you.', decor: 'sparkle', theme: 'berry' },
    { id: 'sf-cans', occasion: 'sorryfriend', art: 'tincans', headline: 'Still on the Line?', sub: 'Sorry I\'ve been hard to reach.', decor: 'sparkle', theme: 'sky' },
    { id: 'sf-tumble', occasion: 'sorryfriend', art: 'tumbleweed', headline: 'It\'s Been Quiet Over Here', sub: 'Too quiet. Sorry, friend.', decor: 'glow', theme: 'champagne' },
    { id: 'sf-web', occasion: 'sorryfriend', art: 'cobwebchat', headline: 'Has It Really Been That Long?', sub: 'Sorry. Let\'s dust this chat off.', decor: 'glow', theme: 'slate' },
    // Christmas: Husband
    { id: 'xhu-grill', occasion: 'xmashusband', art: 'wcxmasgrill', headline: 'Master of the Christmas Grill', sub: 'Merry Christmas to my favourite chef.', decor: 'sparkle', theme: 'paper' },
    { id: 'xhu-lights', occasion: 'xmashusband', art: 'wcfairylights', headline: 'Thank You for Untangling the Lights', sub: 'Every single year. Merry Christmas, husband.', decor: 'snow', theme: 'snowpaper' },
    { id: 'xhu-tools', occasion: 'xmashusband', art: 'wctoolbox', headline: 'Mr Fix-It', sub: 'Merry Christmas to the man who mends everything.', decor: 'sparkle', theme: 'paper' },
    { id: 'xhu-ladder', occasion: 'xmashusband', art: 'wcladderlights', headline: 'Up the Ladder Again', sub: 'The house looks brilliant. So do you. Merry Christmas.', decor: 'snow', theme: 'snowpaper' },
    { id: 'xhu-mug', occasion: 'xmashusband', art: 'wcbestmug', headline: 'It\'s Official', sub: 'Merry Christmas to the world\'s best husband.', decor: 'snow', theme: 'rosepaper' },
    { id: 'xhu-cat', occasion: 'xmashusband', art: 'beardcat', headline: 'Ho Ho Husband', sub: 'Merry Christmas. The beard suits you.', decor: 'snow', theme: 'frost' },
    { id: 'xhu-dog', occasion: 'xmashusband', art: 'remotedog', headline: 'Who Has the Remote?', sub: 'Merry Christmas. It\'s yours today. Probably.', decor: 'snow', theme: 'champagne' },
    { id: 'xhu-mine', occasion: 'xmashusband', headline: 'Mine', size: 'xl', sub: 'Merry Christmas to my husband, my best friend.', decor: 'sparkle', theme: 'noir' },
    { id: 'xhu-wrap', occasion: 'xmashusband', art: 'wrapfail', headline: 'You Wrapped This?', sub: 'I love it anyway. I love you more. Merry Christmas.', decor: 'snow', theme: 'scarlet' },
    { id: 'xhu-heart', occasion: 'xmashusband', art: 'santaheart', headline: 'All My Love This Christmas', sub: 'Merry Christmas to my wonderful husband.', decor: 'snow', theme: 'midnight' },
    // Christmas: Wife
    { id: 'xwi-bouquet', occasion: 'xmaswife', art: 'wcwinterbouquet', headline: 'Merry Christmas, Beautiful', sub: 'For my wonderful wife, with all my love.', decor: 'snow', theme: 'rosepaper' },
    { id: 'xwi-bath', occasion: 'xmaswife', art: 'wcbubblebath', headline: 'You Deserve a Long Soak', sub: 'Merry Christmas. I\'ll keep everyone out.', decor: 'bubbles', theme: 'snowpaper' },
    { id: 'xwi-pearls', occasion: 'xmaswife', art: 'wcpearls', headline: 'A Gem of a Wife', sub: 'Merry Christmas to the one who makes it all sparkle.', decor: 'sparkle', theme: 'paper' },
    { id: 'xwi-pjs', occasion: 'xmaswife', art: 'wcpyjamas', headline: 'Christmas Pyjamas, Sorted', sub: 'Merry Christmas to my favourite person to be lazy with.', decor: 'snow', theme: 'snowpaper' },
    { id: 'xwi-candle', occasion: 'xmaswife', art: 'wccandlejar', headline: 'Calm, Cosy and Merry', sub: 'Merry Christmas, my love. Put your feet up.', decor: 'glow', theme: 'paper' },
    { id: 'xwi-cat', occasion: 'xmaswife', art: 'scarfcat', headline: 'Wrapped Up Warm', sub: 'Merry Christmas to my wonderful wife.', decor: 'snow', theme: 'lilac' },
    { id: 'xwi-dog', occasion: 'xmaswife', art: 'tinselpup', headline: 'Dressed for the Occasion', sub: 'Merry Christmas. We both adore you.', decor: 'snow', theme: 'sage' },
    { id: 'xwi-love', occasion: 'xmaswife', headline: 'Love', size: 'xl', sub: 'Merry Christmas to my wife, my everything.', decor: 'snow', theme: 'plum' },
    { id: 'xwi-lights', occasion: 'xmaswife', art: 'heartlights', headline: 'You Light Up Christmas', sub: 'And every day after it. Merry Christmas, my love.', decor: 'sparkle', theme: 'berry' },
    { id: 'xwi-tree', occasion: 'xmaswife', art: 'hearttree', headline: 'Love Grows Here', sub: 'Merry Christmas to the heart of our home.', decor: 'snow', theme: 'champagne' },
    // Christmas: Cat lover
    { id: 'xcl-curl', occasion: 'xmascats', art: 'wccatcurl', headline: 'All Is Calm', sub: 'Wishing you a purrfectly peaceful Christmas.', decor: 'snow', theme: 'paper' },
    { id: 'xcl-bauble', occasion: 'xmascats', art: 'wccatbauble', headline: 'Decorating, Cat Style', sub: 'One bauble at a time. Merry Christmas.', decor: 'snow', theme: 'snowpaper' },
    { id: 'xcl-box', occasion: 'xmascats', art: 'wccatbox', headline: 'The Box Was the Present', sub: 'Merry Christmas from one cat lover to another.', decor: 'sparkle', theme: 'rosepaper' },
    { id: 'xcl-stocking', occasion: 'xmascats', art: 'wccatstocking', headline: 'Look What Santa Left', sub: 'Merry Christmas to you and your furry boss.', decor: 'snow', theme: 'paper' },
    { id: 'xcl-paws', occasion: 'xmascats', art: 'wcpawtrail', headline: 'Following the Fish', sub: 'Merry Christmas, cat lover.', decor: 'snow', theme: 'snowpaper' },
    { id: 'xcl-reindeer', occasion: 'xmascats', art: 'reindeercat', headline: 'Rudolph Who?', sub: 'Merry Christmas from the real star of the show.', decor: 'snow', theme: 'forest' },
    { id: 'xcl-tree', occasion: 'xmascats', art: 'treecat', headline: 'Found the Cat', sub: 'Merry Christmas. Good luck with your tree.', decor: 'snow', theme: 'midnight' },
    { id: 'xcl-yarn', occasion: 'xmascats', art: 'yarnbauble', headline: 'Irresistible', sub: 'Merry Christmas to you and your little tree-wrecker.', decor: 'sparkle', theme: 'champagne' },
    { id: 'xcl-meow', occasion: 'xmascats', headline: 'Purr', size: 'xl', sub: 'Merry Christmas from one cat lover to another.', decor: 'snow', theme: 'plum' },
    { id: 'xcl-letter', occasion: 'xmascats', art: 'catletter', headline: 'Dear Santa', sub: 'I\'ve been mostly good. Merry Christmas.', decor: 'snow', theme: 'lilac' },
    // Christmas: Dog lover
    { id: 'xdl-sleep', occasion: 'xmasdogs', art: 'wcdogsleep', headline: 'Silent Night', sub: 'Finally. Merry Christmas, dog lover.', decor: 'snow', theme: 'paper' },
    { id: 'xdl-jumper', occasion: 'xmasdogs', art: 'wcdogjumper', headline: 'Jumper Season', sub: 'Merry Christmas to you and your best-dressed pup.', decor: 'snow', theme: 'snowpaper' },
    { id: 'xdl-bone', occasion: 'xmasdogs', art: 'wcbonegift', headline: 'Pawsitively Festive', sub: 'Merry Christmas to you and your very good dog.', decor: 'sparkle', theme: 'rosepaper' },
    { id: 'xdl-window', occasion: 'xmasdogs', art: 'wcdognose', headline: 'Waiting for Santa', sub: 'Nose to the glass. Merry Christmas.', decor: 'snow', theme: 'snowpaper' },
    { id: 'xdl-bowl', occasion: 'xmasdogs', art: 'wcdogbowl', headline: 'Christmas Dinner Is Served', sub: 'Merry Christmas from one dog lover to another.', decor: 'sparkle', theme: 'paper' },
    { id: 'xdl-elf', occasion: 'xmasdogs', art: 'elfpup', headline: 'Santa\'s Little Helper', sub: 'Merry Christmas to you and your four-legged elf.', decor: 'snow', theme: 'sky' },
    { id: 'xdl-lead', occasion: 'xmasdogs', art: 'leadgift', headline: 'Walkies, Then Mince Pies', sub: 'Merry Christmas, dog lover.', decor: 'snow', theme: 'forest' },
    { id: 'xdl-stocking', occasion: 'xmasdogs', art: 'ballstocking', headline: 'All the Balls', sub: 'Merry Christmas to a very good dog and their human.', decor: 'snow', theme: 'champagne' },
    { id: 'xdl-woof', occasion: 'xmasdogs', headline: 'Woof', size: 'xl', sub: 'Merry Christmas from one dog lover to another.', decor: 'snow', theme: 'berry' },
    { id: 'xdl-snowman', occasion: 'xmasdogs', art: 'dogsnowman', headline: 'Snow Dog', sub: 'Merry Christmas. Best snowman on the street.', decor: 'snow', theme: 'frost' },
    // New chapter
    { id: 'nc-book', occasion: 'newchapter', art: 'wcchapterbook', headline: 'A New Chapter Begins', sub: 'Here\'s to the story you\'re writing next.', decor: 'glow', theme: 'paper' },
    { id: 'nc-door', occasion: 'newchapter', art: 'wcdoorkey', headline: 'The Door Is Open', sub: 'Step through. Good things are waiting.', decor: 'glow', theme: 'sage' },
    { id: 'nc-case', occasion: 'newchapter', art: 'wcsuitcase', headline: 'Onwards', sub: 'Wishing you every happiness in your next adventure.', decor: 'confetti', theme: 'sky' },
    { id: 'nc-sprout', occasion: 'newchapter', art: 'wcsproutpot', headline: 'New Beginnings', sub: 'May this fresh start grow into something wonderful.', decor: 'petals', theme: 'dawn' },
    { id: 'nc-road', occasion: 'newchapter', art: 'wcroadahead', headline: 'The Road Ahead', sub: 'Bright, open and all yours.', decor: 'rays', theme: 'paper' },
    { id: 'nc-cat', occasion: 'newchapter', art: 'movingcat', headline: 'Fresh Start, Fully Packed', sub: 'The cat\'s coming too, obviously.', decor: 'confetti', theme: 'blush' },
    { id: 'nc-next', occasion: 'newchapter', headline: 'Next', size: 'xl', sub: 'Here\'s to your next chapter.', decor: 'sparkle', theme: 'plum' },
    { id: 'nc-balloon', occasion: 'newchapter', art: 'hotairrise', headline: 'Up, Up and Away', sub: 'Wishing you a soaring start.', decor: 'sparkle', theme: 'mist' },
    { id: 'nc-stairs', occasion: 'newchapter', art: 'stairsup', headline: 'One Step at a Time', sub: 'And look how far you\'ve come.', decor: 'sparkle', theme: 'midnight' },
    { id: 'nc-compass', occasion: 'newchapter', art: 'compassrose', headline: 'Find Your True North', sub: 'Good luck in your new chapter.', decor: 'glow', theme: 'ocean' },
    // Christmas: Baby's first Christmas
    { id: 'xbb-stocking', occasion: 'xmasbaby', art: 'wcbabystocking', headline: 'Baby\'s First Christmas', sub: 'The smallest stocking holds the biggest love.', decor: 'snow', theme: 'snowpaper' },
    { id: 'xbb-mobile', occasion: 'xmasbaby', art: 'wcbabymobile', headline: 'Sweet Dreams, Little One', sub: 'Merry first Christmas.', decor: 'snow', theme: 'rosepaper' },
    { id: 'xbb-horse', occasion: 'xmasbaby', art: 'wcrockinghorse', headline: 'Giddy Up, Little One', sub: 'Merry first Christmas to your little one.', decor: 'snow', theme: 'paper' },
    { id: 'xbb-bauble', occasion: 'xmasbaby', art: 'wcbabybauble', headline: 'A Christmas to Remember', sub: 'Wishing your family a magical first Christmas together.', decor: 'sparkle', theme: 'paper' },
    { id: 'xbb-booties', occasion: 'xmasbaby', art: 'wcbabybooties', headline: 'Tiny Feet, Big Joy', sub: 'Merry first Christmas to your little one.', decor: 'snow', theme: 'rosepaper' },
    { id: 'xbb-cat', occasion: 'xmasbaby', art: 'rattlecat', headline: 'Ready to Play', sub: 'Merry first Christmas from the family cat.', decor: 'snow', theme: 'lilac' },
    { id: 'xbb-dog', occasion: 'xmasbaby', art: 'bibpup', headline: 'On Baby Duty', sub: 'Merry first Christmas. Every crumb is mine.', decor: 'snow', theme: 'sky' },
    { id: 'xbb-baby', occasion: 'xmasbaby', headline: 'Baby', size: 'xl', sub: 'Merry first Christmas, little one.', decor: 'snow', theme: 'plum' },
    { id: 'xbb-pram', occasion: 'xmasbaby', art: 'pram', headline: 'Our Little Star', sub: 'Merry first Christmas.', decor: 'snow', theme: 'midnight' },
    { id: 'xbb-teddy', occasion: 'xmasbaby', art: 'santateddy', headline: 'Bear-y Merry Christmas', sub: 'Wishing your little one a cosy first Christmas.', decor: 'snow', theme: 'scarlet' },
    // Everyday (first drafts, to be redesigned)
  ];


  // One-liners senders can choose, per category and tone. Edit freely: each card
  // stores the words, so changing a line here leaves cards already sent unchanged.
  // A category shows only the tones it has lines for, in this order.
  var TONES = { classic: 'Classic', heartfelt: 'Heartfelt', comforting: 'Comforting', remembering: 'Remembering', hopeful: 'Hopeful',
    funny: 'Funny', snarky: 'Snarky', inspiring: 'Inspiring' };
  var LINES = {
    newchapter: {
      classic: ["Wishing you every happiness in your new chapter.", "Good luck with everything that comes next.", "Here's to new beginnings and all the joy they bring."],
      funny: ["New chapter, same brilliant you. Plot twists welcome.", "Congratulations on the fresh start. Please keep the snacks from the old one.", "Here's to new beginnings and finally finding where you packed the kettle."],
      snarky: ["Look at you, all brave and grown up. Still owe me a coffee.", "New chapter? About time. The last one dragged a bit.", "Go on then, show everyone how it's done. You usually do."],
      inspiring: ["Every ending makes room for something better.", "You've got this. You always have.", "The best stories have more than one chapter. Yours is just getting good."]
    },
    xmasbaby: {
      classic: ["Merry first Christmas to your little one.", "Wishing your family a magical first Christmas together.", "Welcome to the world, and to your very first Christmas."],
      funny: ["Baby's first Christmas: guaranteed to love the wrapping paper most.", "Wishing you a merry Christmas and at least four hours of sleep.", "Santa's checking his list. Your little one is already on the nice side."],
      snarky: ["Enjoy it now. Next year they'll want the box and the present.", "Merry Christmas. Yes, the baby has more presents than you.", "First Christmas, first tiny outfit, first of many photos. Brace yourselves."],
      inspiring: ["The best gift this year came wrapped in a blanket.", "May your little one's first Christmas be filled with warmth and wonder.", "Here's to the first of many Christmases together."]
    },
    xmascats: {
      classic: ["Merry Christmas to you and your cat.", "Wishing you a warm, cosy Christmas full of purrs.", "Merry Christmas from one cat lover to another."],
      funny: ["May your tree stay upright and your baubles stay on it.", "Merry Christmas. Your cat will love the box. The gift, less so.", "Hoping your cat lets you have the sofa for at least an hour on Christmas Day."],
      snarky: ["Merry Christmas. We both know who really runs your house.", "Merry Christmas. Your cat has already judged your decorations.", "Merry Christmas. Yes, the cat's present cost more than mine."],
      inspiring: ["Here's to slow mornings, warm laps and gentle purrs.", "May your Christmas be as content as a cat by the fire.", "The best companions ask for little and give so much. Merry Christmas."]
    },
    xmasdogs: {
      classic: ["Merry Christmas to you and your dog.", "Wishing you a Christmas full of wagging tails.", "Merry Christmas from one dog lover to another."],
      funny: ["May your Christmas dinner survive the puppy-dog eyes.", "Merry Christmas. Keep an eye on the turkey. Your dog already is.", "Wishing you a Christmas walk with no muddy paws. Good luck with that."],
      snarky: ["Merry Christmas. Your dog is still the favourite in your house.", "Merry Christmas. Yes, the dog got a stocking. Of course they did.", "Merry Christmas. The wrapping paper didn't stand a chance."],
      inspiring: ["Here's to the loyal hearts that make every day better.", "May your Christmas be as joyful as a dog in fresh snow.", "The best friends greet us at the door every single time. Merry Christmas."]
    },
    xmashusband: {
      classic: ["Merry Christmas to my wonderful husband.", "Christmas with you is my favourite kind of Christmas.", "Wishing my husband a merry Christmas, with all my love."],
      funny: ["Merry Christmas. I married you for your lights-untangling skills.", "Merry Christmas. Yes, I know you want socks. You'll get socks.", "Merry Christmas to the man who carves the turkey like it owes him money."],
      snarky: ["Merry Christmas. The thermostat is still mine.", "Merry Christmas. I've hidden the chocolates. Don't bother looking.", "Merry Christmas. You're still lucky I said yes."],
      inspiring: ["Every Christmas with you feels like home.", "Thank you for the life we keep building together.", "Here's to us, and every Christmas still ahead."]
    },
    xmaswife: {
      classic: ["Merry Christmas to my beautiful wife.", "You make every Christmas special. Merry Christmas, my love.", "Wishing my wife a merry Christmas, with all my love."],
      funny: ["Merry Christmas. I promise to wrap my own presents next year.", "Merry Christmas to the woman who remembers everyone's gifts, including mine.", "Merry Christmas. You were right about the tree. Again."],
      snarky: ["Merry Christmas. Yes, I did the shopping last minute. You married me anyway.", "Merry Christmas. I'll pretend I didn't see you open your present early.", "Merry Christmas. The good chocolates are yours. The rest are mine."],
      inspiring: ["You're the warmth in every Christmas we share.", "Thank you for the love you put into everything.", "Here's to us, and the beautiful life we're making."]
    },
    sorrybday: {
      classic: ["Happy belated birthday. Sorry I missed the day itself.", "Late, but with all my love. Happy birthday.", "Sorry I forgot. I hope your birthday was wonderful."],
      heartfelt: ["I'm sorry I missed your birthday. You deserved to hear from me on the day.", "Forgetting the date says nothing about how much you mean to me. Happy belated birthday.", "I'm sorry I wasn't there on your day. Let me make it up to you."],
      funny: ["Happy birthday. I'm celebrating it on the scenic route.", "I didn't forget. I'm extending the celebrations. Generously.", "Belated, like a fine wine. Or a very slow snail. Happy birthday."],
      inspiring: ["Here's to celebrating you every day, starting with this one.", "A birthday wish doesn't expire. Mine for you is as warm as ever.", "Late wishes still carry love. May this year be your best yet."]
    },
    sorryfriend: {
      classic: ["Sorry I've been so distant. I've missed you.", "I've been a rubbish friend lately. I'm sorry.", "Sorry for going quiet. Can we catch up soon?"],
      heartfelt: ["You've always shown up for me, and I'm sorry I haven't done the same lately.", "I let life get in the way of us. I'm sorry. You matter so much to me.", "I'm sorry I've been absent. Our friendship means the world to me."],
      funny: ["Sorry I've been off the radar. My phone and I are working on our relationship.", "I've left you on read longer than some people stay married. Sorry.", "I owe you a coffee, a catch-up and roughly 47 replies."],
      inspiring: ["Real friendships can pick up right where they left off. Shall we?", "Distance never changed how much I value you.", "Here's to more time together, and fewer missed messages."]
    },
    sorry: {
      classic: ["I'm sorry. I really mean it.", "I'm so sorry for how things went. Can we talk?", "Sorry. You matter far more to me than being right."],
      heartfelt: ["I hate that I hurt you. I'm truly sorry, and I'm here when you're ready.", "You deserved better from me. I'm sorry, and I want to make it right.", "No excuses, just this: I'm sorry, and I care about you very much."],
      funny: ["I'm sorry. I've rehearsed this in the mirror nine times.", "Sorry. I'd bake you an apology cake, but we both know how that ends.", "Consider this my official white flag. Slightly crumpled, fully sincere."],
      inspiring: ["Saying sorry is the first step. I'd like to take the next one with you.", "Some things are worth repairing. We're one of them.", "Here's to starting again, a little wiser and a lot kinder."]
    },
    sorrysaid: {
      classic: ["Sorry for what I said. It came out all wrong.", "I spoke without thinking. I'm sorry.", "I'm sorry for my words. You deserved better."],
      heartfelt: ["I wish I could take back what I said. I'm sorry I hurt you.", "My words were careless, and you deserved so much better. I'm truly sorry.", "I've thought about what I said, and I'm sorry. You matter to me."],
      funny: ["My brain and my mouth are no longer on speaking terms. Sorry.", "Foot, meet mouth. Mouth, meet apology.", "I've had a stern word with my mouth. It sends its apologies."],
      inspiring: ["I'm learning to pause before I speak. Thank you for your patience.", "Words can sting, but they can also mend. Here are mine: I'm sorry.", "I'd rather be kind than clever. I'm sorry I forgot that."]
    },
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
    xmasbro: {
      classic: ["Merry Christmas, Bro. Wishing you a brilliant one.", "Have a great Christmas, Bro. You deserve it.", "Merry Christmas to the best brother there is."],
      funny: ["Merry Christmas, Bro. I'm still Mum's favourite.", "Merry Christmas, Bro. Your present is me not telling Mum what you did in 2009.", "Merry Christmas, Bro. Let's argue about the board game rules again."],
      snarky: ["Merry Christmas, Bro. I'm letting you win at Monopoly this year. Once.", "Merry Christmas to my brother. Yes, the card counts as your present.", "Merry Christmas, Bro. Try to help with the washing up this time."],
      inspiring: ["Through every fight and every laugh, you've had my back. Merry Christmas, Bro.", "Lucky to have you as my brother. Merry Christmas.", "Here's to more Christmases together, Bro."]
    },
    xmassis: {
      classic: ["Merry Christmas, Sis. Wishing you a wonderful one.", "Sending you all my love this Christmas, Sis.", "Merry Christmas to the best sister there is."],
      funny: ["Merry Christmas, Sis. I'm still borrowing your jumper.", "Merry Christmas, Sis. You're my favourite sister. Don't tell the others.", "Merry Christmas, Sis. I'll bring the wine. You bring the gossip."],
      snarky: ["Merry Christmas, Sis. I've forgiven you for the haircut you gave me.", "Merry Christmas, Sis. Yes, I know you were right.", "Merry Christmas, Sis. Please don't start the trifle debate again."],
      inspiring: ["A sister is a friend for life. Merry Christmas, Sis.", "You make every Christmas brighter, Sis.", "So proud to call you my sister. Merry Christmas."]
    },
    xmasson: {
      classic: ["Merry Christmas, Son. Wishing you a wonderful one.", "Sending you all my love this Christmas, Son.", "Merry Christmas to the best son there is."],
      funny: ["Merry Christmas, Son. Yes, there's food in the fridge.", "Merry Christmas, Son. Your old room is still a gym. Sorry.", "Merry Christmas, Son. Please ring your mother. Or your father. Or both."],
      snarky: ["Merry Christmas, Son. Your washing is not a present for me.", "Merry Christmas, Son. Phone down, crackers up.", "Merry Christmas, Son. I still have your baby photos. Behave."],
      inspiring: ["So proud of the man you're becoming. Merry Christmas, Son.", "You make every Christmas brighter, Son.", "Wherever you go, you carry our love with you. Merry Christmas."]
    },
    xmasdau: {
      classic: ["Merry Christmas, darling. Wishing you a wonderful one.", "Sending you all my love this Christmas, sweetheart.", "Merry Christmas to the best daughter there is."],
      funny: ["Merry Christmas, darling. I still have your school nativity costume.", "Merry Christmas, sweetheart. Yes, you can borrow the car. No, not that one.", "Merry Christmas, darling. You're still not too old for a stocking."],
      snarky: ["Merry Christmas, darling. Phone down, crackers up.", "Merry Christmas, sweetheart. I've hidden the good chocolates. Good luck.", "Merry Christmas, darling. Yes, I'm still taking photos of everything."],
      inspiring: ["So proud of the woman you're becoming. Merry Christmas, darling.", "You light up every Christmas, sweetheart.", "Wherever life takes you, you carry my love with you."]
    },
    xmasniece: {
      classic: ["Merry Christmas to my wonderful niece.", "Wishing you a Christmas full of joy and sparkle.", "Sending you lots of love this Christmas."],
      funny: ["Merry Christmas! I'm the fun relative. Remember that when you pick a favourite.", "Merry Christmas. Don't tell your parents how much chocolate I sent.", "Merry Christmas to my favourite niece. Yes, even if you're my only niece."],
      snarky: ["Merry Christmas. Please don't tell everyone what I did at last year's party.", "Merry Christmas. You're cooler than your parents. Don't tell them I said so.", "Merry Christmas. I'm still waiting for my thank-you card from 2019."],
      inspiring: ["Watching you grow is one of life's greatest gifts. Merry Christmas.", "Dream big this Christmas and every day after.", "So proud to be your auntie or uncle. Merry Christmas."]
    },
    xmasnephew: {
      classic: ["Merry Christmas to my wonderful nephew.", "Wishing you a brilliant Christmas and a happy new year.", "Sending you lots of love this Christmas."],
      funny: ["Merry Christmas! I'm the fun relative. Remember that when you pick a favourite.", "Merry Christmas, Nephew. Leave some turkey for the rest of us.", "Merry Christmas. Don't tell your parents how much chocolate I sent."],
      snarky: ["Merry Christmas, Nephew. You're cooler than your parents. Don't tell them I said so.", "Merry Christmas. I'll beat you at the board games this year.", "Merry Christmas, Nephew. Phone down, crackers up."],
      inspiring: ["Watching you grow is one of life's greatest gifts. Merry Christmas.", "Aim high this Christmas and every day after.", "So proud to be your auntie or uncle. Merry Christmas."]
    },
    xmasgodson: {
      classic: ["Merry Christmas, Godson. Wishing you a wonderful one.", "Thinking of you this Christmas, with love.", "Merry Christmas to the best godson there is."],
      funny: ["Merry Christmas, Godson. I promise this card is more fun than a hymn.", "Merry Christmas. Being your godparent is my favourite job.", "Merry Christmas, Godson. Save me a mince pie."],
      snarky: ["Merry Christmas, Godson. Yes, I'm the cool godparent.", "Merry Christmas. Behave, or I'll tell everyone about the christening.", "Merry Christmas, Godson. Phone down, crackers up."],
      inspiring: ["Watching you grow is one of my greatest joys. Merry Christmas.", "May your Christmas be full of peace and your year full of light.", "I'm always in your corner, Godson. Merry Christmas."]
    },
    xmasgoddau: {
      classic: ["Merry Christmas, Goddaughter. Wishing you a wonderful one.", "Thinking of you this Christmas, with love.", "Merry Christmas to the best goddaughter there is."],
      funny: ["Merry Christmas, Goddaughter. Being your godparent is my favourite job.", "Merry Christmas. I'm the fun godparent. Remember that.", "Merry Christmas, Goddaughter. Save me some chocolate."],
      snarky: ["Merry Christmas, Goddaughter. Yes, I'm the cool godparent.", "Merry Christmas. Behave, or I'll tell everyone about the christening.", "Merry Christmas, Goddaughter. Phone down, crackers up."],
      inspiring: ["Watching you grow is one of my greatest joys. Merry Christmas.", "May your Christmas be full of peace and your year full of light.", "I'm always in your corner, Goddaughter. Merry Christmas."]
    },
    xmasgrief: {
      heartfelt: ["Thinking of you this Christmas and the one you're missing.", "I know this Christmas feels different. I'm here.", "Sending love to you this Christmas, when it's needed most."],
      comforting: ["There's no right way to do Christmas this year. Do what you need.", "You don't have to be merry. You just have to be you.", "If you need company or quiet, I'm a message away."],
      remembering: ["Remembering them with you this Christmas.", "Their place at the table is empty, but their love isn't.", "Raising a glass to them, and to you."],
      inspiring: ["Love doesn't stop at Christmas. It carries on in you.", "May the memories bring you warmth this Christmas.", "One day at a time. One light at a time."]
    },
    xmasdivorce: {
      classic: ["Merry Christmas. Here's to new beginnings.", "Thinking of you this Christmas. You've got this.", "Wishing you a peaceful Christmas and a brilliant new year."],
      funny: ["Merry Christmas. Look on the bright side: half the in-laws.", "Merry Christmas. The remote, the duvet and the last mince pie are all yours.", "Merry Christmas. No more pretending to like that gift."],
      snarky: ["Merry Christmas. Best present this year? The one you returned.", "Merry Christmas. Your new year's resolution is already done.", "Merry Christmas. Less baggage, more room for presents."],
      inspiring: ["This is your fresh start. Make it beautiful.", "You're stronger than you know. Merry Christmas.", "New chapter, new traditions. Here's to you."]
    },
    xmasbizowner: {
      classic: ["Merry Christmas. Thank you for everything you've built this year.", "Wishing you a restful Christmas and a brilliant 2027.", "Here's to you and your amazing business. Merry Christmas."],
      funny: ["Merry Christmas. Your inbox can wait. Probably.", "Merry Christmas to the CEO, CFO, marketing team and tea maker. All of you.", "Merry Christmas. Yes, wrapping orders counts as cardio."],
      snarky: ["Merry Christmas. Step away from the spreadsheet.", "Merry Christmas. No, you can't answer that customer email on Christmas Day.", "Merry Christmas. The business will survive one day without you. Probably."],
      inspiring: ["Every big business started small. Look how far you've come.", "You built something from nothing. That's worth celebrating.", "Here's to a 2027 that's even bigger and bolder."]
    },
    xmasbooks: {
      classic: ["Merry Christmas. Wishing you cosy nights and good books.", "May your Christmas be full of stories.", "Merry Christmas to my favourite reader."],
      funny: ["Merry Christmas. Yes, buying another book counts as self-care.", "Merry Christmas. Your to-read pile called. It needs a bigger shelf.", "Merry Christmas. I know you'd rather be reading. Me too."],
      snarky: ["Merry Christmas. No spoilers, I promise.", "Merry Christmas. Please put the book down for the turkey.", "Merry Christmas. I'm not lending you this one. You never give them back."],
      inspiring: ["A reader lives a thousand lives. Here's to the next one.", "May 2027 be your best chapter yet.", "The best stories are still ahead of you. Merry Christmas."]
    },
    xmasuncle: {
      classic: ["Merry Christmas, Uncle. Wishing you a brilliant one.", "Thinking of you this Christmas, with love.", "Merry Christmas to the best uncle there is."],
      funny: ["Merry Christmas, Uncle. Your jokes are still terrible. Never change.", "Merry Christmas. Save some room for the cheese board.", "Merry Christmas, Uncle. I'm still your favourite. Obviously."],
      snarky: ["Merry Christmas, Uncle. Please don't do the coin trick again.", "Merry Christmas. Yes, I noticed you fell asleep during the film.", "Merry Christmas, Uncle. Let's skip the politics this year."],
      inspiring: ["Thank you for always being in my corner. Merry Christmas.", "You've taught me more than you know, Uncle.", "Here's to more Christmases and more stories."]
    },
    xmasauntie: {
      classic: ["Merry Christmas, Auntie. Wishing you a wonderful one.", "Sending you all my love this Christmas, Auntie.", "Merry Christmas to the best auntie there is."],
      funny: ["Merry Christmas, Auntie. I'll bring the gossip if you bring the prosecco.", "Merry Christmas, Auntie. Thank you for spoiling me all these years.", "Merry Christmas. You're the fun auntie. Everyone knows it."],
      snarky: ["Merry Christmas, Auntie. Yes, I'm still single. Pass the stuffing.", "Merry Christmas, Auntie. Please don't show the baby photos again.", "Merry Christmas, Auntie. I've hidden the karaoke machine. You're welcome."],
      inspiring: ["Thank you for always believing in me. Merry Christmas, Auntie.", "You showed me what a strong woman looks like.", "Here's to more Christmases and more laughter, Auntie."]
    },
    xmasgodmother: {
      classic: ["Merry Christmas, Godmother. Thank you for everything.", "Thinking of you this Christmas, with love.", "Merry Christmas to the best godmother there is."],
      funny: ["Merry Christmas, Godmother. Thank you for all the presents my parents wouldn't buy me.", "Merry Christmas. You're the fun godparent. We both know it.", "Merry Christmas, Godmother. I still owe you for the christening. Sorry about the crying."],
      snarky: ["Merry Christmas, Godmother. Yes, I'm eating my vegetables. Mostly.", "Merry Christmas. You promised to keep me on the right path. Good luck.", "Merry Christmas, Godmother. I'm turning out fine. Ish."],
      inspiring: ["You've always believed in me. Thank you, Godmother.", "Your love and guidance mean the world to me.", "Here's to more Christmases together. Merry Christmas."]
    },
    xmasgodfather: {
      classic: ["Merry Christmas, Godfather. Thank you for everything.", "Thinking of you this Christmas, with love.", "Merry Christmas to the best godfather there is."],
      funny: ["Merry Christmas, Godfather. Thank you for all the advice I ignored.", "Merry Christmas. You're the cool godparent. Don't tell the others.", "Merry Christmas, Godfather. Still waiting for you to win at chess."],
      snarky: ["Merry Christmas, Godfather. No, I won't be taking up golf.", "Merry Christmas. Your stories get longer every year. I love them anyway.", "Merry Christmas, Godfather. Yes, I turned out alright. You're welcome."],
      inspiring: ["You've always been in my corner. Thank you, Godfather.", "Your guidance has shaped who I am. Merry Christmas.", "Here's to more Christmases and more adventures."]
    },
    xmasgrandma: {
      classic: ["Merry Christmas, Grandma. Sending you all my love.", "Wishing you a warm and wonderful Christmas, Grandma.", "Merry Christmas to the best grandma in the world."],
      funny: ["Merry Christmas, Grandma. Yes, I've eaten. Yes, I'll have more.", "Merry Christmas, Grandma. I'm still your favourite. Don't tell the cousins.", "Merry Christmas, Grandma. I promise to call more. Honestly."],
      snarky: ["Merry Christmas, Grandma. No, I don't need another jumper. But thank you.", "Merry Christmas, Grandma. Yes, I'm wrapped up warm.", "Merry Christmas, Grandma. I know you peeked at your presents."],
      inspiring: ["You make every Christmas feel like home, Grandma.", "Thank you for every story, every hug and every biscuit.", "Our family started with your love. Merry Christmas."]
    },
    xmasgrandad: {
      classic: ["Merry Christmas, Grandad. Sending you all my love.", "Wishing you a warm and peaceful Christmas, Grandad.", "Merry Christmas to the best grandad in the world."],
      funny: ["Merry Christmas, Grandad. Your cracker jokes are still the best.", "Merry Christmas, Grandad. Please stay awake for the Queen's speech. Sorry, the King's.", "Merry Christmas, Grandad. I'm still your favourite. Obviously."],
      snarky: ["Merry Christmas, Grandad. No, I can't fix the telly from here.", "Merry Christmas, Grandad. Yes, things were cheaper in your day.", "Merry Christmas, Grandad. Let someone else win at dominoes this year."],
      inspiring: ["Thank you for every story and every lesson, Grandad.", "You make every Christmas feel like home.", "Our family started with your love. Merry Christmas."]
    },
    xmasstepmum: {
      classic: ["Merry Christmas, Stepmum. Thank you for everything.", "Wishing you a wonderful Christmas, with love.", "Merry Christmas to a very special stepmum."],
      funny: ["Merry Christmas. You chose us, and you stayed. Brave.", "Merry Christmas, Stepmum. Thank you for putting up with all of us.", "Merry Christmas. Bonus family, bonus presents."],
      snarky: ["Merry Christmas, Stepmum. Yes, I'll help with the washing up this year.", "Merry Christmas. Don't worry, I'll still be the favourite.", "Merry Christmas, Stepmum. We're a lot. You handle it brilliantly."],
      inspiring: ["Family is who loves you. Thank you for loving us.", "You didn't have to, but you did. Thank you.", "Our family is stronger because of you."]
    },
    xmasstepdad: {
      classic: ["Merry Christmas, Stepdad. Thank you for everything.", "Wishing you a brilliant Christmas, with love.", "Merry Christmas to a very special stepdad."],
      funny: ["Merry Christmas. You chose us, and you stayed. Brave.", "Merry Christmas, Stepdad. Thank you for putting up with all of us.", "Merry Christmas. Bonus family, bonus dad jokes."],
      snarky: ["Merry Christmas, Stepdad. Yes, I'll help with the washing up this year.", "Merry Christmas. Your jokes are improving. Slowly.", "Merry Christmas, Stepdad. We're a lot. You handle it brilliantly."],
      inspiring: ["Family is who shows up. Thank you for showing up.", "You didn't have to, but you did. Thank you.", "Our family is stronger because of you."]
    },
    xmasnewfriend: {
      classic: ["Merry Christmas. I'm so glad we met this year.", "Wishing you a wonderful Christmas, new friend.", "Here's to a lovely Christmas and many more catch-ups."],
      funny: ["Merry Christmas. Yes, we're at the sending-cards stage now. Exciting.", "Merry Christmas. Officially more than acquaintances.", "Merry Christmas. Next year, I'll know your coffee order."],
      snarky: ["Merry Christmas. You're stuck with me now.", "Merry Christmas. Is it too soon for a card? Too late.", "Merry Christmas. I promise I'm normal. Mostly."],
      inspiring: ["Some of the best friendships start in the most unexpected ways.", "Meeting you was one of the best parts of this year.", "Here's to a friendship that keeps growing."]
    },
    xmasclosefriend: {
      classic: ["Merry Christmas to my best friend. Love you lots.", "Wishing you the happiest Christmas, my friend.", "I'm so lucky to have you. Merry Christmas."],
      funny: ["Merry Christmas. You know too much. You're stuck with me forever.", "Merry Christmas. Thank you for laughing at all my terrible jokes.", "Merry Christmas. I'd share my last roast potato with you. Probably."],
      snarky: ["Merry Christmas. I'm still not returning your jumper.", "Merry Christmas. Let's never tell anyone about last New Year.", "Merry Christmas. Yes, the gift is late again. You love me anyway."],
      inspiring: ["Friends like you are family we choose. Merry Christmas.", "Thank you for being there for every high and every low.", "Here's to another year of adventures together."]
    },
    xmascancer: {
      heartfelt: ["Thinking of you this Christmas, with so much love.", "Sending love to you and your family this Christmas.", "You're in my heart this Christmas and every day."],
      comforting: ["However you spend Christmas this year, it's the right way.", "No need to reply. Just know I'm thinking of you.", "If you need anything, a meal, a chat or quiet company, I'm here."],
      hopeful: ["Wishing you peaceful days and gentle moments this Christmas.", "Holding on to hope with you this Christmas.", "Here's to small joys and better days ahead."],
      inspiring: ["You are so much more than this. Thinking of you.", "Your courage amazes me. Sending love this Christmas.", "One day at a time. I'm right here with you."]
    },
    xmaspartner: {
      classic: ["Merry Christmas, my love. Every day with you is a gift.", "Christmas is better with you. Always.", "Merry Christmas to my favourite person."],
      funny: ["Merry Christmas. I love you more than the last roast potato. Nearly.", "Merry Christmas. You can have the remote. Today only.", "Merry Christmas to the person who steals the duvet. I love you anyway."],
      snarky: ["Merry Christmas. Yes, I saw you shake your presents.", "Merry Christmas. Your cold feet are still unacceptable.", "Merry Christmas. I'm keeping the good chocolates. Love you."],
      inspiring: ["Here's to us, and every Christmas still to come.", "With you, home is a person.", "My favourite place to be is next to you."]
    },
    xmasmil: {
      classic: ["Merry Christmas to the best mother-in-law I could ask for.", "Thank you for welcoming me into your family. Merry Christmas.", "Wishing you a warm and wonderful Christmas."],
      funny: ["Merry Christmas. Thank you for raising someone worth marrying.", "Merry Christmas. Your recipes are safe with me. Mostly.", "Merry Christmas. I'm washing up this year. Probably."],
      snarky: ["Merry Christmas. Yes, your gravy is still better than mine.", "Merry Christmas. You're my favourite in-law. Keep it quiet.", "Merry Christmas. The cracker jokes are on me this year. Sorry in advance."],
      inspiring: ["You showed me what family can be. Merry Christmas.", "Thank you for the love you give so freely.", "Here's to many more Christmases together."]
    },
    xmasfil: {
      classic: ["Merry Christmas to a wonderful father-in-law.", "Thank you for making me feel part of the family. Merry Christmas.", "Wishing you a relaxing Christmas and a great new year."],
      funny: ["Merry Christmas. I've been practising my carving. Stand well back.", "Merry Christmas. Thanks for raising someone almost as great as you.", "Merry Christmas. I'll help with the washing up. After a nap."],
      snarky: ["Merry Christmas. Yes, I've heard that joke. Tell it again anyway.", "Merry Christmas. I'll pretend I understand the offside rule.", "Merry Christmas. You get the big chair. Just for today."],
      inspiring: ["Thank you for the quiet ways you look after us all.", "You lead by example, and we're grateful. Merry Christmas.", "Here's to many more Christmases around your table."]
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
      case 'wcsnowman':
        return '<svg class="dwcc-art dwcc-wc dwcc-wcsnowman" viewBox="18 6 84 122" width="104" height="151" aria-hidden="true">' +
          wc('<ellipse cx="60" cy="118" rx="50" ry="7" fill="#c9d9e6" opacity="0.7"/>') + '<g class="sway">' +
          wc('<circle cx="60" cy="96" r="24" fill="#dbe5ee" opacity="0.9"/><path d="M70 76 Q86 92 74 116 Q82 96 70 76 Z" fill="#b9cbdc" opacity="0.8"/>' +
            '<circle cx="60" cy="62" r="17" fill="#dbe5ee" opacity="0.9"/><circle cx="60" cy="36" r="13" fill="#dbe5ee" opacity="0.9"/>' +
            '<path d="M44 47 Q60 55 76 47 L76 53 Q60 61 44 53 Z" fill="#c8102e" opacity="0.85"/><path d="M68 52 L74 72 L66 72 L63 54 Z" fill="#c8102e" opacity="0.85"/>' +
            '<rect x="48" y="12" width="24" height="14" fill="#2b2b2b" opacity="0.85"/><rect x="42" y="25" width="36" height="4" fill="#2b2b2b" opacity="0.85"/>' +
            '<rect x="48" y="20" width="24" height="3" fill="#2f7d4f" opacity="0.85"/><path d="M60 37 L76 40 L60 41 Z" fill="#f2a541" opacity="0.9"/>') +
          ink('<circle cx="60" cy="96" r="24"/><circle cx="60" cy="62" r="17"/><circle cx="60" cy="36" r="13"/>' +
            '<circle cx="55" cy="33" r="1.4" class="dot"/><circle cx="65" cy="33" r="1.4" class="dot"/>' +
            '<circle cx="54" cy="44" r="0.9" class="dot"/><circle cx="58" cy="46" r="0.9" class="dot"/><circle cx="62" cy="46" r="0.9" class="dot"/><circle cx="66" cy="44" r="0.9" class="dot"/>' +
            '<circle cx="60" cy="64" r="1.4" class="dot"/><circle cx="60" cy="72" r="1.4" class="dot"/><circle cx="60" cy="90" r="1.4" class="dot"/>' +
            '<path d="M44 62 L24 50 M30 54 L26 46"/>') +
          '<g class="arm">' + ink('<path d="M76 62 L96 50 M90 54 L97 58"/>') + '</g></g></svg>';
      case 'wcsled':
        return '<svg class="dwcc-art dwcc-wc dwcc-wcsled" viewBox="2 34 128 74" width="180" height="104" aria-hidden="true">' +
          wc('<path d="M4 96 Q60 86 128 94 V104 H4 Z" fill="#c9d9e6" opacity="0.7"/>') + '<g class="glide">' +
          wc('<rect x="26" y="46" width="26" height="24" fill="#c8102e" opacity="0.8"/><rect x="56" y="52" width="22" height="18" fill="#2f7d4f" opacity="0.8"/>' +
            '<rect x="81" y="40" width="18" height="30" fill="#d4af55" opacity="0.8"/>' +
            '<rect x="37" y="46" width="4" height="24" fill="#f4e6cf" opacity="0.9"/><rect x="65" y="52" width="4" height="18" fill="#f4e6cf" opacity="0.9"/><rect x="81" y="53" width="18" height="4" fill="#c8102e" opacity="0.8"/>' +
            '<rect x="18" y="70" width="88" height="8" rx="2" fill="#a6714a" opacity="0.85"/>') +
          ink('<path d="M12 90 H104 Q118 90 118 78"/><path d="M26 78 V90 M60 78 V90 M96 78 V90"/><path d="M106 72 Q122 62 128 70"/>' +
            '<rect x="26" y="46" width="26" height="24"/><rect x="56" y="52" width="22" height="18"/><rect x="81" y="40" width="18" height="30"/>' +
            '<path d="M39 46 Q32 38 36 44 M39 46 Q46 38 42 44"/>') +
          '</g></svg>';
      case 'wcbeanie':
        return '<svg class="dwcc-art dwcc-wc dwcc-wcbeanie" viewBox="10 6 100 104" width="128" height="133" aria-hidden="true"><g class="wig">' +
          wc('<path d="M24 82 Q24 36 60 34 Q96 36 96 82 Z" fill="#2f6b8a" opacity="0.8"/>' +
            '<path d="M27 62 L33 56 L39 62 L45 56 L51 62 L57 56 L63 62 L69 56 L75 62 L81 56 L87 62 L93 56" stroke="#f4efe6" stroke-width="4" fill="none" opacity="0.9"/>' +
            '<path d="M28 70 H92" stroke="#c8102e" stroke-width="4" opacity="0.75"/>' +
            '<rect x="20" y="78" width="80" height="20" rx="6" fill="#1f4f6a" opacity="0.85"/>') +
          ink('<path d="M24 80 Q24 36 60 34 Q96 36 96 80"/><path d="M28 81 V95 M36 81 V96 M44 81 V96 M52 81 V96 M60 81 V96 M68 81 V96 M76 81 V96 M84 81 V96 M92 81 V95"/>') +
          '<g class="pom">' + wc('<circle cx="60" cy="28" r="12" fill="#dbe5ee" opacity="0.95"/><circle cx="64" cy="31" r="7" fill="#b9cbdc" opacity="0.7"/>') +
          ink('<path d="M50 22 l-3 -2 M56 17 l-1 -3 M66 18 l2 -3 M71 25 l3 -1 M70 34 l3 2"/>') + '</g></g></svg>';
      case 'wclantern':
        return '<svg class="dwcc-art dwcc-wc dwcc-wclantern" viewBox="10 0 100 124" width="118" height="146" aria-hidden="true">' +
          '<circle class="halo" cx="60" cy="72" r="34"/><g class="sway">' +
          wc('<path d="M40 38 L60 22 L80 38 Z" fill="#2b2b2b" opacity="0.8"/><rect x="38" y="38" width="44" height="58" fill="#f6e3a8" opacity="0.75"/>' +
            '<rect x="34" y="96" width="52" height="8" rx="2" fill="#2b2b2b" opacity="0.8"/>' +
            '<ellipse cx="44" cy="36" rx="10" ry="4.5" fill="#2f7d4f" opacity="0.8" transform="rotate(-20 44 36)"/><ellipse cx="76" cy="36" rx="10" ry="4.5" fill="#2f7d4f" opacity="0.8" transform="rotate(20 76 36)"/>' +
            '<path d="M60 34 Q48 26 50 34 Q52 40 60 34 Q72 26 70 34 Q68 40 60 34 Z" fill="#c8102e" opacity="0.85"/>' +
            '<rect x="54" y="70" width="12" height="24" rx="2" fill="#fffaf0" opacity="0.95"/>') +
          flameSvg(60, 70, 0) +
          ink('<circle cx="60" cy="14" r="6"/><path d="M60 20 V22"/><rect x="38" y="38" width="44" height="58"/><path d="M53 38 V96 M67 38 V96 M38 58 H82"/>') +
          '</g></svg>';
      case 'wcfox':
        return '<svg class="dwcc-art dwcc-wc dwcc-wcfox" viewBox="2 34 126 76" width="164" height="99" aria-hidden="true">' +
          wc('<path d="M4 98 Q64 86 126 98 V108 H4 Z" fill="#c9d9e6" opacity="0.7"/>') + '<g class="breathe">' +
          wc('<ellipse cx="70" cy="78" rx="36" ry="18" fill="#d9772b" opacity="0.8"/>' +
            '<path d="M30 86 Q28 102 62 100 Q98 98 104 84 Q84 94 62 92 Q44 92 30 86 Z" fill="#e08a3e" opacity="0.85"/>' +
            '<ellipse cx="30" cy="88" rx="9" ry="6" fill="#f4efe6" opacity="0.95"/>' +
            '<circle cx="40" cy="72" r="13" fill="#d9772b" opacity="0.85"/><ellipse cx="34" cy="79" rx="9" ry="5" fill="#f4efe6" opacity="0.95"/>' +
            '<path d="M30 64 L30 50 L40 60 Z M44 60 L50 48 L52 63 Z" fill="#7a3b1e" opacity="0.8"/>') +
          ink('<path d="M34 70 q3 2 6 0 M44 69 q3 2 6 0"/><circle cx="26" cy="79" r="1.3" class="dot"/><path d="M52 62 Q70 58 98 66 Q108 74 104 84"/>') +
          '</g></svg>';
      case 'swipecat':
        h = '<svg class="dwcc-art dwcc-pet dwcc-swipecat" viewBox="14 14 100 112" width="124" height="139" aria-hidden="true">' +
          catFront({ fur: '#2a2a2e', dark: '#1a1a1a', cream: '#3d3d44', eye: '#f2c14e', ear: '#d98a9a', whisker: '#9a9aa0', paw: '#2a2a2e', tail: '#2a2a2e' }) +
          '<rect class="shelf" x="84" y="80" width="30" height="4" rx="1"/>' +
          '<g class="paw"><path d="M76 96 Q80 84 88 77" stroke="#2a2a2e" stroke-width="11" stroke-linecap="round" fill="none"/><ellipse cx="90" cy="75" rx="7.5" ry="5.5" fill="#2a2a2e"/><ellipse cx="92" cy="76" rx="3" ry="2" fill="#d98a9a"/></g>' +
          '<g class="drop"><circle cx="104" cy="72" r="7" fill="#d7263d"/><rect x="101" y="62" width="6" height="4" rx="1" fill="#d4af55"/><circle cx="102" cy="70" r="2" fill="#ffffff" opacity="0.5"/></g>';
        return h + '</svg>';
      case 'frenchie':
        return '<svg class="dwcc-art dwcc-pet" viewBox="16 14 90 112" width="118" height="147" aria-hidden="true">' +
          dogFront({ fur: '#d8c6ae', ear: '#b9a588', ears: 'up', muzzle: '#4a3d33', chest: '#efe6d8', paw: '#efe6d8', tongue: true,
            face: '<path d="M50 46 Q55 43 58 47 M62 47 Q65 43 70 46" stroke="#8a7560" stroke-width="1.2" fill="none"/>',
            front: '<g class="pad"><path d="M40 98 Q40 88 50 88 H70 Q80 88 80 98 Q80 108 72 106 L66 100 H54 L48 106 Q40 108 40 98 Z" fill="#2b2b2b"/>' +
              '<path d="M47 94 H53 M50 91 V97" stroke="#ffffff" stroke-width="1.6"/><circle cx="70" cy="92" r="1.8" fill="#ef476f"/><circle cx="74" cy="96" r="1.8" fill="#06d6a0"/><circle cx="66" cy="96" r="1.8" fill="#ffd166"/></g>' }) +
          '<polygon class="tw" points="' + starPts(26, 30, 5, 1.4, 4, 0) + '"/><polygon class="tw" points="' + starPts(98, 66, 4, 1.2, 4, 0) + '" style="animation-delay:1.2s"/></svg>';
      case 'snowballs':
        h = '<svg class="dwcc-art dwcc-snowballs" viewBox="0 24 130 84" width="178" height="115" aria-hidden="true">' +
          '<path class="drift" d="M66 104 Q90 70 126 104 Z"/>';
        [[84, 92, 8], [100, 92, 8], [116, 94, 7], [92, 80, 8], [108, 81, 7], [100, 70, 7]].forEach(function (b) {
          h += '<circle class="ball" cx="' + b[0] + '" cy="' + b[1] + '" r="' + b[2] + '"/><circle class="shade" cx="' + (b[0] + 2) + '" cy="' + (b[1] + 2) + '" r="' + (b[2] * 0.6) + '"/>';
        });
        [[0, 0], [1, 0.9], [2, 1.8]].forEach(function (t) {
          h += '<g class="throw" style="animation-delay:' + t[1] + 's"><circle class="ball" cx="10" cy="74" r="7"/><circle class="shade" cx="12" cy="76" r="4"/></g>';
        });
        h += '<g class="splat"><circle cx="98" cy="40" r="3"/><circle cx="106" cy="34" r="2.4"/><circle cx="92" cy="32" r="2"/><circle cx="104" cy="46" r="2"/></g>';
        return h + '</svg>';
      case 'sprouts':
        h = '<svg class="dwcc-art dwcc-sprouts" viewBox="4 40 108 70" width="164" height="106" aria-hidden="true">' +
          '<ellipse class="plate" cx="56" cy="84" rx="46" ry="14"/><ellipse class="plate-in" cx="56" cy="82" rx="34" ry="9"/>' +
          '<path class="fork" d="M100 52 L84 86 M96 48 L98 56 M100 47 L101 55 M104 48 L103 56"/>';
        [[40, 78], [54, 76], [68, 79], [47, 70], [61, 69]].forEach(function (p) {
          h += '<circle class="sprout" cx="' + p[0] + '" cy="' + p[1] + '" r="7"/><path class="vein" d="M' + (p[0] - 5) + ' ' + p[1] + ' Q' + p[0] + ' ' + (p[1] - 4) + ' ' + (p[0] + 5) + ' ' + p[1] + ' M' + p[0] + ' ' + (p[1] - 6) + ' V' + (p[1] + 5) + '"/>';
        });
        h += '<g class="roll"><circle class="sprout" cx="0" cy="0" r="7"/><path class="vein" d="M-5 0 Q0 -4 5 0 M0 -6 V5"/></g>';
        return h + '</svg>';
      case 'hangerjumper':
        return '<svg class="dwcc-art dwcc-hjumper" viewBox="6 2 108 120" width="124" height="138" aria-hidden="true"><g class="hang">' +
          '<path class="hook" d="M60 22 V14 Q60 6 66 6 Q72 6 72 12"/><path class="hanger" d="M60 22 L22 40 H98 Z"/>' +
          '<path class="body" d="M30 36 L46 30 Q60 40 74 30 L90 36 L112 74 L98 82 L90 66 V112 H30 V66 L22 82 L8 74 Z"/>' +
          '<path class="band" d="M30 98 H90 M30 104 H90"/><path class="zig" d="M30 46 L36 50 L42 46 L48 50 L54 46 L60 50 L66 46 L72 50 L78 46 L84 50 L90 46"/>' +
          '<circle class="head" cx="60" cy="76" r="13"/><path class="antler" d="M52 65 L46 54 M49 59 L42 57 M68 65 L74 54 M71 59 L78 57"/>' +
          '<circle class="eye" cx="55" cy="74" r="1.8"/><circle class="eye" cx="65" cy="74" r="1.8"/><circle class="nose" cx="60" cy="82" r="4"/>' +
          '</g></svg>';
      case 'wcmistletoe':
        h = '<svg class="dwcc-art dwcc-wc dwcc-wcmistle" viewBox="22 0 76 96" width="110" height="139" aria-hidden="true"><g class="hang">' +
          ink('<path d="M60 0 V30"/><path d="M60 40 L48 64 M60 40 L72 66 M60 40 L60 76"/>');
        var ml = [[48, 64, -40], [48, 64, 30], [72, 66, -30], [72, 66, 40], [60, 76, -20], [60, 76, 20]];
        h += wc(ml.map(function (l) { return '<ellipse cx="' + l[0] + '" cy="' + (l[1] + 10) + '" rx="5.5" ry="13" fill="#8db87a" opacity="0.8" transform="rotate(' + l[2] + ' ' + l[0] + ' ' + l[1] + ')"/>'; }).join('') +
          '<path d="M60 32 Q44 18 46 30 Q48 40 60 32 Q76 18 74 30 Q72 40 60 32 Z" fill="#c8102e" opacity="0.85"/><path d="M60 32 L52 48 M60 32 L68 48" stroke="#c8102e" stroke-width="3" opacity="0.85"/>' +
          '<circle cx="48" cy="64" r="4" fill="#ece6d8"/><circle cx="53" cy="62" r="3.6" fill="#ece6d8"/><circle cx="72" cy="66" r="4" fill="#ece6d8"/><circle cx="66" cy="64" r="3.6" fill="#ece6d8"/><circle cx="60" cy="76" r="4" fill="#ece6d8"/>');
        h += ink('<circle cx="48" cy="64" r="4"/><circle cx="53" cy="62" r="3.6"/><circle cx="72" cy="66" r="4"/><circle cx="66" cy="64" r="3.6"/><circle cx="60" cy="76" r="4"/>');
        return h + '</g></svg>';
      case 'wcbells':
        h = '<svg class="dwcc-art dwcc-wc dwcc-wcbells" viewBox="20 14 80 92" width="120" height="138" aria-hidden="true">';
        [[46, -16, 'l'], [74, 16, 'r']].forEach(function (b) {
          h += '<g class="ring ' + b[2] + '" style="transform-origin:' + b[0] + 'px 40px"><g transform="translate(' + b[0] + ' 64) rotate(' + b[1] + ')">' +
            wc('<path d="M-15 20 Q-15 -16 0 -18 Q15 -16 15 20 Q17 25 20 26 H-20 Q-17 25 -15 20 Z" fill="#d4af55" opacity="0.85"/><path d="M4 -16 Q14 -12 14 20 Q16 25 19 26 H6 Z" fill="#a8841f" opacity="0.5"/>' +
              '<circle cx="0" cy="30" r="4.5" fill="#8c6d2c" opacity="0.85"/>') +
            ink('<path d="M-15 20 Q-15 -16 0 -18 Q15 -16 15 20 Q17 25 20 26 H-20 Q-17 25 -15 20 Z"/>') + '</g></g>';
        });
        h += wc('<ellipse cx="48" cy="34" rx="12" ry="5" fill="#2f7d4f" opacity="0.8" transform="rotate(-25 48 34)"/><ellipse cx="72" cy="34" rx="12" ry="5" fill="#3d8a55" opacity="0.8" transform="rotate(25 72 34)"/>' +
          '<path d="M60 36 Q44 22 46 34 Q48 44 60 36 Q76 22 74 34 Q72 44 60 36 Z" fill="#c8102e" opacity="0.85"/><path d="M60 36 L52 54 M60 36 L68 54" stroke="#c8102e" stroke-width="3" opacity="0.85"/>');
        return h + '</svg>';
      case 'wcskates':
        h = '<svg class="dwcc-art dwcc-wc dwcc-wcskates" viewBox="6 0 112 120" width="128" height="137" aria-hidden="true">' + ink('<path d="M50 0 L46 30 M50 0 L76 38"/>');
        [[46, 30, 0, 'a'], [76, 38, 1, 'b']].forEach(function (s) {
          h += '<g class="sk ' + s[3] + '" style="transform-origin:' + s[0] + 'px ' + s[1] + 'px"><g transform="translate(' + (s[0] - 12) + ' ' + s[1] + ')">' +
            wc('<path d="M4 0 H22 V42 Q22 48 30 50 Q40 52 40 60 V64 H2 Q0 64 0 60 V8 Q0 0 4 0 Z" fill="#ece2d6" opacity="0.95"/>' +
              '<path d="M0 50 H40 V64 H2 Q0 64 0 60 Z" fill="#cdbfb0" opacity="0.6"/><circle cx="13" cy="-2" r="6" fill="#e08aa0" opacity="0.9"/>') +
            ink('<path d="M4 0 H22 V42 Q22 48 30 50 Q40 52 40 60 V64 H2 Q0 64 0 60 V8 Q0 0 4 0 Z"/><path d="M6 10 L18 14 M6 18 L18 22 M6 26 L18 30 M6 34 L18 38"/>' +
              '<path d="M-2 72 H40 Q46 72 44 66 M6 64 V72 M34 64 V72"/>') + '</g></g>';
        });
        return h + '</svg>';
      case 'wcgifts':
        return '<svg class="dwcc-art dwcc-wc dwcc-wcgifts" viewBox="10 8 100 108" width="124" height="134" aria-hidden="true">' +
          wc('<ellipse cx="60" cy="110" rx="46" ry="5" fill="#d9c7c0" opacity="0.6"/>' +
            '<rect x="28" y="72" width="64" height="36" fill="#c8102e" opacity="0.8"/><rect x="56" y="72" width="8" height="36" fill="#f4e6cf" opacity="0.9"/>' +
            '<rect x="38" y="48" width="44" height="24" fill="#2f7d4f" opacity="0.8"/><rect x="38" y="57" width="44" height="6" fill="#d4af55" opacity="0.85"/>') +
          ink('<rect x="28" y="72" width="64" height="36"/><rect x="38" y="48" width="44" height="24"/>') +
          '<g class="hop">' + wc('<rect x="48" y="30" width="24" height="18" fill="#e7b7c8" opacity="0.9"/><rect x="58" y="30" width="4" height="18" fill="#b05a7a" opacity="0.8"/>' +
            '<path d="M60 30 Q48 18 50 27 Q52 34 60 30 Q72 18 70 27 Q68 34 60 30 Z" fill="#b05a7a" opacity="0.85"/>') +
          ink('<rect x="48" y="30" width="24" height="18"/>') + '</g></svg>';
      case 'wchellebore':
        h = '<svg class="dwcc-art dwcc-wc dwcc-wchell" viewBox="4 8 112 106" width="138" height="131" aria-hidden="true"><g class="sway">' +
          wc('<path d="M60 110 Q58 90 40 70 M60 110 Q64 86 82 64 M60 110 V70" stroke="#5f8a4f" stroke-width="2.6" fill="none" opacity="0.8"/>' +
            '<ellipse cx="34" cy="96" rx="20" ry="7" fill="#2f6b48" opacity="0.75" transform="rotate(-30 34 96)"/><ellipse cx="88" cy="98" rx="20" ry="7" fill="#3d8a55" opacity="0.75" transform="rotate(28 88 98)"/>');
        [[40, 58, 15, 0], [82, 54, 14, 1], [60, 70, 13, 2]].forEach(function (f) {
          var p = '', q = '', k;
          for (k = 0; k < 5; k++) {
            p += '<ellipse cx="' + f[0] + '" cy="' + (f[1] - f[2] * 0.62) + '" rx="' + (f[2] * 0.5) + '" ry="' + (f[2] * 0.66) + '" fill="#f6eef2" opacity="0.95" transform="rotate(' + (k * 72 + f[3] * 15) + ' ' + f[0] + ' ' + f[1] + ')"/>' +
              '<ellipse cx="' + f[0] + '" cy="' + (f[1] - f[2] * 0.45) + '" rx="' + (f[2] * 0.3) + '" ry="' + (f[2] * 0.4) + '" fill="#e7a9bf" opacity="0.6" transform="rotate(' + (k * 72 + f[3] * 15) + ' ' + f[0] + ' ' + f[1] + ')"/>';
            q += '<path d="M' + f[0] + ' ' + f[1] + ' l0 -' + (f[2] * 0.4).toFixed(1) + '" transform="rotate(' + (k * 72 + 36) + ' ' + f[0] + ' ' + f[1] + ')"/>';
          }
          h += wc(p + '<circle cx="' + f[0] + '" cy="' + f[1] + '" r="' + (f[2] * 0.22) + '" fill="#c9c46a"/>') + ink(q);
        });
        return h + '</g></svg>';
      case 'mufflecat':
        return '<svg class="dwcc-art dwcc-pet" viewBox="14 12 92 114" width="118" height="146" aria-hidden="true">' +
          catFront({ fur: '#f7f3ee', dark: '#d9d2c7', cream: '#ffffff', eye: '#6fb36a', ear: '#f4b7a0', whisker: '#c9c1b5', paw: '#ffffff',
            back: '<ellipse cx="72" cy="94" rx="11" ry="9" fill="#e8964a"/><ellipse cx="46" cy="104" rx="8" ry="7" fill="#2a2a2e"/>',
            under: '<path d="M60 36 Q74 36 80 50 Q72 46 64 50 Q62 42 60 36 Z" fill="#e8964a"/><path d="M40 52 Q42 40 52 37 Q50 46 46 52 Z" fill="#2a2a2e"/>',
            top: '<path d="M38 46 Q38 24 60 24 Q82 24 82 46" stroke="#f08aa0" stroke-width="3.5" fill="none"/>' +
              '<circle cx="38" cy="47" r="8.5" fill="#f08aa0"/><circle cx="82" cy="47" r="8.5" fill="#f08aa0"/><circle cx="36" cy="45" r="3" fill="#ffffff" opacity="0.5"/><circle cx="80" cy="45" r="3" fill="#ffffff" opacity="0.5"/>',
            front: '<path d="M38 82 Q60 92 82 82 L82 88 Q60 98 38 88 Z" fill="#7b62c9"/><path d="M72 88 L78 106 L70 106 L67 90 Z" fill="#7b62c9"/>' }) +
          '<polygon class="tw" points="' + starPts(24, 30, 5, 1.4, 4, 0) + '"/><polygon class="tw" points="' + starPts(100, 72, 4, 1.2, 4, 0) + '" style="animation-delay:1.1s"/></svg>';
      case 'shihtzu':
        return '<svg class="dwcc-art dwcc-pet" viewBox="14 10 92 116" width="118" height="149" aria-hidden="true">' +
          dogFront({ fur: '#f2ead8', ear: '#c9a46a', muzzle: '#ffffff', chest: '#ffffff', paw: '#ffffff', tongue: true,
            patch: '<path d="M44 46 Q52 36 60 44 Q68 36 76 46 Q68 40 60 48 Q52 40 44 46 Z" fill="#c9a46a"/>',
            top: '<path d="M60 36 Q54 26 60 22 Q66 26 60 36 Z" fill="#f2ead8"/><path d="M60 30 Q50 22 51 29 Q52 34 60 30 Q70 22 69 29 Q68 34 60 30 Z" fill="#d7263d"/><circle cx="60" cy="30" r="2.4" fill="#a8152b"/>',
            front: '<g transform="rotate(-14 74 100)"><path d="M74 118 V96 Q74 88 81 88 Q88 88 88 95" stroke="#ffffff" stroke-width="4.5" fill="none" stroke-linecap="round"/>' +
              '<path d="M74 118 V96 Q74 88 81 88 Q88 88 88 95" stroke="#d7263d" stroke-width="4.5" fill="none" stroke-dasharray="3 3"/></g>' }) +
          '<polygon class="tw" points="' + starPts(26, 28, 5, 1.4, 4, 0) + '"/><polygon class="tw" points="' + starPts(98, 66, 4, 1.2, 4, 0) + '" style="animation-delay:1.2s"/></svg>';
      case 'mulled':
        h = '<svg class="dwcc-art dwcc-mulled" viewBox="10 4 100 114" width="120" height="137" aria-hidden="true">';
        [46, 60, 74].forEach(function (x, k) { h += '<path class="steam" d="M' + x + ' 34 q-5 -6 0 -12 q5 -6 0 -12" style="animation-delay:' + (k * 0.8) + 's"/>'; });
        h += '<path class="handle" d="M84 58 Q102 60 100 78 Q98 94 82 92"/>' +
          '<path class="glass" d="M32 40 H88 L84 106 Q83 112 77 112 H43 Q37 112 36 106 Z"/>' +
          '<path class="wine" d="M35 52 H85 L82 104 Q81 109 76 109 H44 Q39 109 38 104 Z"/>' +
          '<path class="gleam" d="M42 56 L44 100"/>' +
          '<g class="slice"><circle cx="78" cy="44" r="13" class="rind"/><circle cx="78" cy="44" r="10.5" class="flesh"/>' +
          '<path class="seg" d="M78 34 V54 M68 44 H88 M71 37 L85 51 M85 37 L71 51"/></g>' +
          '<rect class="stick" x="44" y="26" width="6" height="34" rx="2" transform="rotate(-14 47 43)"/>' +
          '<polygon class="anise" points="' + starPts(60, 52, 7, 2.6, 8, 0) + '"/>';
        return h + '</svg>';
      case 'diary':
        h = '<svg class="dwcc-art dwcc-diary" viewBox="10 4 100 116" width="118" height="137" aria-hidden="true">';
        [[46, 0], [62, 1.1], [74, 2.2]].forEach(function (p) { h += '<path class="rise" d="' + heartPath(p[0], 30, 5) + '" style="animation-delay:' + p[1] + 's"/>'; });
        h += '<rect class="pages" x="34" y="42" width="58" height="72" rx="4"/>' +
          '<rect class="cover" x="28" y="38" width="58" height="72" rx="4"/><rect class="spine" x="28" y="38" width="10" height="72" rx="3"/>' +
          '<path class="deco" d="M44 46 H80 V102 H44 Z"/>' +
          '<path class="strap" d="M86 68 H96 V84 H86"/><path class="heart" d="' + heartPath(64, 72, 10) + '"/>' +
          '<rect class="lock" x="90" y="72" width="10" height="9" rx="1.5"/><path class="shack" d="M92 72 V69 Q95 65 98 69 V72"/>';
        return h + '</svg>';
      case 'gingerhouse':
        h = '<svg class="dwcc-art dwcc-ghouse" viewBox="4 4 112 112" width="128" height="128" aria-hidden="true">' +
          '<rect class="chim" x="78" y="22" width="10" height="20"/>';
        [0, 1, 2].forEach(function (k) { h += '<circle class="smoke" cx="83" cy="18" r="' + (3 + k) + '" style="animation-delay:' + (k * 0.7) + 's"/>'; });
        h += '<rect class="wall" x="26" y="56" width="68" height="50"/>' +
          '<path class="roof" d="M16 60 L60 22 L104 60 Z"/>' +
          '<path class="icing" d="M16 60 Q22 66 27 60 Q32 66 38 60 Q43 66 49 60 Q54 66 60 60 Q65 66 71 60 Q76 66 82 60 Q87 66 93 60 Q98 66 104 60 L60 22 Z" opacity="0.95"/>' +
          '<rect class="win" x="34" y="68" width="14" height="13" rx="2"/><rect class="win" x="72" y="68" width="14" height="13" rx="2" style="animation-delay:0.8s"/>' +
          '<path class="frame" d="M41 68 V81 M34 74.5 H48 M79 68 V81 M72 74.5 H86"/>' +
          '<path class="door" d="M52 106 V88 Q52 80 60 80 Q68 80 68 88 V106 Z"/><circle class="knob" cx="64" cy="94" r="1.4"/>';
        [[30, 100, 'c0'], [90, 100, 'c1'], [60, 40, 'c2'], [48, 50, 'c1'], [72, 50, 'c0']].forEach(function (p) { h += '<circle class="sweet ' + p[2] + '" cx="' + p[0] + '" cy="' + p[1] + '" r="3"/>'; });
        h += '<path class="snow" d="M10 110 Q60 102 110 110 V114 H10 Z"/>';
        return h + '</svg>';
      case 'wcpenguin':
        return '<svg class="dwcc-art dwcc-wc dwcc-wcpenguin" viewBox="22 22 76 98" width="106" height="137" aria-hidden="true">' +
          wc('<ellipse cx="60" cy="112" rx="34" ry="6" fill="#b9cbdc" opacity="0.8"/>') + '<g class="waddle">' +
          wc('<ellipse cx="38" cy="80" rx="6" ry="16" fill="#2b3440" opacity="0.85" transform="rotate(18 38 80)"/><ellipse cx="82" cy="80" rx="6" ry="16" fill="#2b3440" opacity="0.85" transform="rotate(-18 82 80)"/>' +
            '<ellipse cx="60" cy="80" rx="22" ry="28" fill="#2b3440" opacity="0.85"/><ellipse cx="60" cy="86" rx="15" ry="21" fill="#f1ede6" opacity="0.95"/>' +
            '<circle cx="60" cy="46" r="16" fill="#2b3440" opacity="0.85"/><circle cx="54" cy="47" r="6" fill="#f1ede6"/><circle cx="66" cy="47" r="6" fill="#f1ede6"/>' +
            '<path d="M56 53 L64 53 L60 59 Z" fill="#f2a541" opacity="0.95"/><ellipse cx="52" cy="108" rx="7" ry="3" fill="#f2a541" opacity="0.9"/><ellipse cx="68" cy="108" rx="7" ry="3" fill="#f2a541" opacity="0.9"/>' +
            '<path d="M44 60 Q60 68 76 60 L76 66 Q60 74 44 66 Z" fill="#c8102e" opacity="0.85"/><path d="M68 65 L72 84 L65 84 L63 67 Z" fill="#c8102e" opacity="0.85"/>') +
          ink('<circle cx="55" cy="47" r="1.6" class="dot"/><circle cx="65" cy="47" r="1.6" class="dot"/><path d="M44 46 Q44 30 60 30 Q76 30 76 46"/><path d="M71 76 H73 M71 80 H73"/>') +
          '</g></svg>';
      case 'wctrain':
        h = '<svg class="dwcc-art dwcc-wc dwcc-wctrain" viewBox="0 18 140 82" width="176" height="103" aria-hidden="true">' +
          ink('<path d="M2 92 H138"/><path d="M8 95 V92 M24 95 V92 M40 95 V92 M56 95 V92 M72 95 V92 M88 95 V92 M104 95 V92 M120 95 V92 M136 95 V92"/>');
        [0, 1, 2].forEach(function (k) { h += '<circle class="puff" cx="62" cy="40" r="' + (4 + k) + '" style="animation-delay:' + (k * 0.6) + 's"/>'; });
        h += '<g class="bob">' +
          wc('<rect x="12" y="66" width="34" height="16" fill="#2f7d4f" opacity="0.8"/>' +
            '<polygon points="29,36 40,64 18,64" fill="#2f6b48" opacity="0.85"/><rect x="34" y="58" width="9" height="8" fill="#c8102e" opacity="0.85"/><rect x="15" y="58" width="8" height="8" fill="#d4af55" opacity="0.85"/>' +
            '<rect x="52" y="58" width="32" height="24" fill="#2f6b8a" opacity="0.8"/><rect x="58" y="44" width="8" height="14" fill="#2b2b2b" opacity="0.85"/>' +
            '<rect x="82" y="46" width="28" height="36" fill="#c8102e" opacity="0.8"/><rect x="78" y="42" width="36" height="5" fill="#2b2b2b" opacity="0.8"/>' +
            '<rect x="88" y="52" width="16" height="12" fill="#f6e3a8" opacity="0.9"/><path d="M110 82 L120 82 L114 72 Z" fill="#d4af55" opacity="0.85"/>' +
            '<circle cx="24" cy="84" r="6" fill="#2b2b2b" opacity="0.85"/><circle cx="38" cy="84" r="6" fill="#2b2b2b" opacity="0.85"/>' +
            '<circle cx="60" cy="84" r="7" fill="#2b2b2b" opacity="0.85"/><circle cx="76" cy="84" r="7" fill="#2b2b2b" opacity="0.85"/><circle cx="98" cy="83" r="9" fill="#2b2b2b" opacity="0.85"/>') +
          ink('<rect x="12" y="66" width="34" height="16"/><rect x="52" y="58" width="32" height="24"/><rect x="82" y="46" width="28" height="36"/><path d="M46 76 H52"/>') +
          '<polygon class="tstar" points="' + starPts(29, 35, 4.5, 1.8, 5, 0) + '"/></g>';
        return h + '</svg>';
      case 'wcdrum':
        return '<svg class="dwcc-art dwcc-wc dwcc-wcdrum" viewBox="14 10 92 104" width="120" height="136" aria-hidden="true">' +
          '<g class="stick l">' + wc('<path d="M38 18 L60 46" stroke="#a6714a" stroke-width="4" opacity="0.9"/><circle cx="37" cy="16" r="5" fill="#f1ede6" opacity="0.95"/>') + '</g>' +
          '<g class="stick r">' + wc('<path d="M82 18 L60 46" stroke="#a6714a" stroke-width="4" opacity="0.9"/><circle cx="83" cy="16" r="5" fill="#f1ede6" opacity="0.95"/>') + '</g>' +
          wc('<rect x="26" y="52" width="68" height="46" fill="#c8102e" opacity="0.8"/><ellipse cx="60" cy="98" rx="34" ry="10" fill="#c8102e" opacity="0.8"/>' +
            '<path d="M26 56 H94 M26 94 H94" stroke="#d4af55" stroke-width="5" opacity="0.85"/>' +
            '<path d="M28 58 L40 92 L52 58 L64 92 L76 58 L88 92" stroke="#f4efe6" stroke-width="2.4" fill="none" opacity="0.95"/>' +
            '<ellipse cx="60" cy="52" rx="34" ry="10" fill="#efe6d8" opacity="0.95"/>') +
          ink('<ellipse cx="60" cy="52" rx="34" ry="10"/><path d="M26 52 V98 Q26 108 60 108 Q94 108 94 98 V52"/>') + '</svg>';
      case 'wcstar':
        h = '<svg class="dwcc-art dwcc-wc dwcc-wcstar" viewBox="6 6 108 108" width="132" height="132" aria-hidden="true"><g class="glowup">' +
          wc('<polygon points="' + starPts(60, 62, 46, 19, 5, 0) + '" fill="#d4af55" opacity="0.8"/><polygon points="' + starPts(60, 64, 28, 11, 5, 0) + '" fill="#f6e3a8" opacity="0.9"/>') +
          ink('<polygon points="' + starPts(60, 62, 46, 19, 5, 0) + '"/>') + '</g>';
        [[16, 24, 0], [104, 20, 0.8], [102, 100, 1.6], [18, 96, 2.2], [60, 10, 1.2]].forEach(function (p) {
          h += '<polygon class="tw" points="' + starPts(p[0], p[1], 5, 1.4, 4, 0) + '" style="animation-delay:' + p[2] + 's"/>';
        });
        return h + '</svg>';
      case 'wcpolarbear':
        return '<svg class="dwcc-art dwcc-wc dwcc-wcpolar" viewBox="22 22 76 94" width="110" height="136" aria-hidden="true">' +
          wc('<ellipse cx="60" cy="110" rx="36" ry="5" fill="#b9cbdc" opacity="0.8"/>') + '<g class="tilt">' +
          wc('<ellipse cx="60" cy="88" rx="24" ry="22" fill="#dde6ed" opacity="0.95"/><path d="M72 70 Q90 88 76 108 Q84 88 72 70 Z" fill="#a9bccc" opacity="0.9"/>' +
            '<ellipse cx="48" cy="106" rx="9" ry="6" fill="#cfdbe5"/><ellipse cx="72" cy="106" rx="9" ry="6" fill="#cfdbe5"/>' +
            '<circle cx="45" cy="38" r="6" fill="#dde6ed"/><circle cx="75" cy="38" r="6" fill="#dde6ed"/><circle cx="45" cy="38" r="3" fill="#a9bccc"/><circle cx="75" cy="38" r="3" fill="#a9bccc"/>' +
            '<circle cx="60" cy="52" r="17" fill="#dde6ed" opacity="0.95"/><ellipse cx="60" cy="59" rx="8" ry="6" fill="#f8f6f2"/>' +
            '<path d="M44 68 Q60 76 76 68 L76 74 Q60 82 44 74 Z" fill="#2f7d4f" opacity="0.85"/><path d="M50 72 L46 90 L53 90 L55 74 Z" fill="#2f7d4f" opacity="0.85"/>') +
          ink('<circle cx="45" cy="38" r="6"/><circle cx="75" cy="38" r="6"/><circle cx="60" cy="52" r="17"/><ellipse cx="60" cy="88" rx="24" ry="22"/><circle cx="54" cy="50" r="1.6" class="dot"/><circle cx="66" cy="50" r="1.6" class="dot"/>' +
            '<ellipse cx="60" cy="56.5" rx="3" ry="2" class="dot"/><path d="M60 58.5 V61 Q57 64 55 62 M60 61 Q63 64 65 62"/>') + '</g></svg>';
      case 'elfcat':
        return '<svg class="dwcc-art dwcc-pet" viewBox="14 6 96 120" width="118" height="148" aria-hidden="true">' +
          catFront({ fur: '#d9a25c', dark: '#8a5a2b', cream: '#f3e2c6', eye: '#7cb342', marks: true, whisker: '#f3e2c6', ear: '#f4b7a0',
            back: '<circle cx="48" cy="90" r="3.4" fill="#8a5a2b"/><circle cx="73" cy="88" r="3" fill="#8a5a2b"/><circle cx="76" cy="104" r="2.6" fill="#8a5a2b"/><circle cx="44" cy="104" r="2.6" fill="#8a5a2b"/>',
            under: '<circle cx="46" cy="60" r="2" fill="#8a5a2b"/><circle cx="74" cy="60" r="2" fill="#8a5a2b"/>',
            top: '<path d="M41 41 Q44 12 72 10 Q92 10 100 22 Q92 22 88 28 Q82 24 79 41 Z" fill="#2f7d4f"/>' +
              '<path d="M38 36 L43 44 L48 36 L53 44 L58 36 L63 44 L68 36 L73 44 L78 36 L82 44 V46 H38 Z" fill="#d7263d"/>' +
              '<g class="bell"><circle cx="100" cy="25" r="5" fill="#f2c14e"/><circle cx="100" cy="27.5" r="1.2" fill="#8c6d2c"/></g>' }) +
          '<polygon class="tw" points="' + starPts(24, 30, 5, 1.4, 4, 0) + '"/><polygon class="tw" points="' + starPts(102, 74, 4, 1.2, 4, 0) + '" style="animation-delay:1.1s"/></svg>';
      case 'santadog':
        return '<svg class="dwcc-art dwcc-pet" viewBox="14 6 92 120" width="118" height="154" aria-hidden="true">' +
          dogFront({ fur: '#ffffff', ear: '#b5763f', muzzle: '#ffffff', chest: '#ffffff', paw: '#ffffff', tongue: true, tail: '#ffffff',
            patch: '<path d="M60 36 Q76 36 80 52 Q72 58 64 52 Q62 44 60 36 Z" fill="#b5763f"/>',
            top: '<path d="M42 42 Q48 14 70 12 Q88 12 93 30 L86 33 Q83 23 75 23 Q77 32 78 42 Z" fill="#d7263d"/>' +
              '<rect x="39" y="37" width="42" height="9" rx="4.5" fill="#ffffff" stroke="#e5e0d8" stroke-width="0.8"/><circle cx="90" cy="32" r="5" fill="#ffffff" stroke="#e5e0d8" stroke-width="0.8"/>' }) +
          '<polygon class="tw" points="' + starPts(26, 28, 5, 1.4, 4, 0) + '"/><polygon class="tw" points="' + starPts(100, 64, 4, 1.2, 4, 0) + '" style="animation-delay:1.2s"/></svg>';
      case 'robot':
        return '<svg class="dwcc-art dwcc-robot" viewBox="14 0 92 120" width="112" height="146" aria-hidden="true"><g class="bob">' +
          '<line class="ant" x1="60" y1="24" x2="60" y2="10"/><circle class="led" cx="60" cy="8" r="4"/>' +
          '<rect class="head" x="38" y="24" width="44" height="30" rx="7"/>' +
          '<rect class="eye" x="47" y="33" width="8" height="8" rx="2"/><rect class="eye" x="65" y="33" width="8" height="8" rx="2"/>' +
          '<path class="grille" d="M50 47 H70 M50 47 V50 M55 47 V50 M60 47 V50 M65 47 V50 M70 47 V50"/>' +
          '<path class="bow" d="M74 24 Q66 14 68 22 Q70 28 74 24 Q82 14 80 22 Q78 28 74 24 Z"/>' +
          '<rect class="neck" x="54" y="54" width="12" height="5"/>' +
          '<rect class="body" x="34" y="58" width="52" height="40" rx="6"/><rect class="panel" x="44" y="66" width="32" height="22" rx="3"/>' +
          '<path class="heart" d="' + heartPath(60, 77, 7) + '"/>' +
          '<g class="arm l"><rect class="limb" x="22" y="62" width="10" height="26" rx="5"/></g>' +
          '<g class="arm r"><rect class="limb" x="88" y="62" width="10" height="26" rx="5"/></g>' +
          '<rect class="limb" x="42" y="98" width="12" height="14" rx="3"/><rect class="limb" x="66" y="98" width="12" height="14" rx="3"/>' +
          '<rect class="foot" x="38" y="110" width="20" height="6" rx="3"/><rect class="foot" x="62" y="110" width="20" height="6" rx="3"/>' +
          '</g></svg>';
      case 'dino':
        h = '<svg class="dwcc-art dwcc-dino" viewBox="0 6 130 110" width="152" height="129" aria-hidden="true"><g class="bob">';
        var plates = [[22, 74, -60], [32, 62, -40], [44, 54, -22], [56, 48, -10], [68, 42, 0]];
        plates.forEach(function (q) { h += '<polygon class="plate" points="-6,2 0,-10 6,2" transform="translate(' + q[0] + ' ' + q[1] + ') rotate(' + q[2] + ')"/>'; });
        h += '<path class="skin" d="M28 84 Q6 88 4 72 Q16 80 30 74 Z"/>' +
          '<path class="skin" d="M26 94 Q20 60 50 54 Q58 34 78 30 Q104 28 106 46 Q108 62 90 64 Q84 74 86 94 Z"/>' +
          '<path class="belly" d="M44 94 Q42 72 62 66 Q74 66 76 94 Z"/>' +
          '<rect class="skin" x="40" y="90" width="14" height="16" rx="5"/><rect class="skin" x="68" y="90" width="14" height="16" rx="5"/>' +
          '<path class="arm" d="M80 66 Q90 70 92 76"/>' +
          '<circle class="eyew" cx="86" cy="42" r="6"/><circle class="eyep" cx="88" cy="42" r="3"/><circle cx="89" cy="41" r="1" fill="#ffffff"/>' +
          '<path class="smile" d="M90 56 Q98 58 104 52"/><circle class="nostril" cx="102" cy="44" r="1.2"/>' +
          '<polygon class="topstar" points="' + starPts(76, 24, 7, 3, 5, 0) + '"/>';
        plates.forEach(function (q, k) { h += '<circle class="orn c' + (k % 3) + '" cx="' + q[0] + '" cy="' + (q[1] + 6) + '" r="3.2" style="animation-delay:' + (k * 0.3) + 's"/>'; });
        return h + '</g></svg>';
      case 'advent':
        h = '<svg class="dwcc-art dwcc-advent" viewBox="8 0 104 116" width="116" height="129" aria-hidden="true">' +
          '<ellipse class="holly" cx="50" cy="12" rx="10" ry="4.5" transform="rotate(-20 50 12)"/><ellipse class="holly" cx="70" cy="12" rx="10" ry="4.5" transform="rotate(20 70 12)"/>' +
          '<circle class="berry" cx="57" cy="13" r="3.2"/><circle class="berry" cx="63" cy="13" r="3.2"/>' +
          '<rect class="board" x="16" y="14" width="88" height="96" rx="5"/>';
        var nums = [3, 12, 7, 19, 1, 15, 9, 22, 5, 17, 11, 20];
        nums.forEach(function (n, k) {
          var x = 24 + (k % 4) * 20, y = 22 + Math.floor(k / 4) * 20;
          h += '<rect class="door" x="' + x + '" y="' + y + '" width="14" height="14" rx="1.5"/><text class="num" x="' + (x + 7) + '" y="' + (y + 10) + '">' + n + '</text>';
        });
        h += '<rect class="behind" x="44" y="84" width="32" height="20" rx="1.5"/><polygon class="prize" points="' + starPts(60, 94, 8, 3.4, 5, 0) + '"/>' +
          '<g class="flap"><rect class="door big" x="44" y="84" width="32" height="20" rx="1.5"/><text class="num big" x="60" y="98">24</text></g>';
        return h + '</svg>';
      case 'wcballoon':
        return '<svg class="dwcc-art dwcc-wc dwcc-wcballoon" viewBox="22 2 76 112" width="104" height="153" aria-hidden="true"><g class="float">' +
          wc('<path d="M60 8 Q92 8 92 42 Q92 64 68 80 H52 Q28 64 28 42 Q28 8 60 8 Z" fill="#e7a9bf" opacity="0.85"/>' +
            '<path d="M60 8 Q74 10 76 42 Q76 66 64 80 H56 Q44 66 44 42 Q46 10 60 8 Z" fill="#f2d27a" opacity="0.85"/>' +
            '<path d="M30 42 Q60 52 90 42" stroke="#c8102e" stroke-width="4" fill="none" opacity="0.7"/>' +
            '<rect x="52" y="90" width="16" height="12" fill="#a6714a" opacity="0.85"/>') +
          ink('<path d="M60 8 Q92 8 92 42 Q92 64 68 80 H52 Q28 64 28 42 Q28 8 60 8 Z"/><path d="M60 8 Q46 30 52 80 M60 8 Q74 30 68 80"/>' +
            '<path d="M52 80 L53 90 M68 80 L67 90"/><rect x="52" y="90" width="16" height="12"/>') + '</g></svg>';
      case 'wcowl':
        return '<svg class="dwcc-art dwcc-wc dwcc-wcowl" viewBox="14 14 92 100" width="120" height="130" aria-hidden="true">' +
          wc('<path d="M14 102 Q60 94 106 100" stroke="#7a5a3e" stroke-width="5" fill="none" opacity="0.8"/><path d="M20 99 Q60 92 100 97" stroke="#b9cbdc" stroke-width="2.6" fill="none" opacity="0.8"/>') +
          '<g class="tilt">' +
          wc('<path d="M42 38 L40 24 L50 34 Z M78 38 L80 24 L70 34 Z" fill="#7a5a3e" opacity="0.85"/>' +
            '<ellipse cx="60" cy="70" rx="22" ry="28" fill="#a6714a" opacity="0.8"/><ellipse cx="40" cy="74" rx="7" ry="18" fill="#7a5a3e" opacity="0.7" transform="rotate(10 40 74)"/>' +
            '<ellipse cx="80" cy="74" rx="7" ry="18" fill="#7a5a3e" opacity="0.7" transform="rotate(-10 80 74)"/><ellipse cx="60" cy="80" rx="13" ry="16" fill="#efe3cf" opacity="0.95"/>' +
            '<circle cx="51" cy="50" r="10" fill="#f1e6d6"/><circle cx="69" cy="50" r="10" fill="#f1e6d6"/>' +
            '<circle cx="51" cy="50" r="5.5" fill="#e0a33a" opacity="0.95"/><circle cx="69" cy="50" r="5.5" fill="#e0a33a" opacity="0.95"/>' +
            '<path d="M57 56 L63 56 L60 62 Z" fill="#d4af55"/><path d="M42 62 Q60 70 78 62 L78 67 Q60 75 42 67 Z" fill="#e08aa0" opacity="0.9"/>' +
            '<ellipse cx="52" cy="98" rx="5" ry="2.5" fill="#f2a541"/><ellipse cx="68" cy="98" rx="5" ry="2.5" fill="#f2a541"/>') +
          ink('<circle cx="51" cy="50" r="5.5"/><circle cx="69" cy="50" r="5.5"/><circle cx="51" cy="50" r="2" class="dot"/><circle cx="69" cy="50" r="2" class="dot"/>' +
            '<path d="M54 80 l3 3 l3 -3 l3 3 M52 88 l3 3 l3 -3 l3 3 l3 -3"/>') + '</g></svg>';
      case 'wcteddy':
        return '<svg class="dwcc-art dwcc-wc dwcc-wcteddy" viewBox="20 18 80 100" width="108" height="135" aria-hidden="true"><g class="tilt">' +
          wc('<circle cx="44" cy="34" r="9" fill="#b7834f" opacity="0.85"/><circle cx="76" cy="34" r="9" fill="#b7834f" opacity="0.85"/>' +
            '<circle cx="44" cy="34" r="4.5" fill="#e8d3b5"/><circle cx="76" cy="34" r="4.5" fill="#e8d3b5"/>' +
            '<ellipse cx="38" cy="80" rx="7" ry="13" fill="#a87543" opacity="0.85" transform="rotate(30 38 80)"/><ellipse cx="82" cy="80" rx="7" ry="13" fill="#a87543" opacity="0.85" transform="rotate(-30 82 80)"/>' +
            '<ellipse cx="60" cy="86" rx="20" ry="22" fill="#b7834f" opacity="0.85"/><ellipse cx="60" cy="90" rx="11" ry="13" fill="#e8d3b5"/>' +
            '<circle cx="46" cy="106" r="10" fill="#b7834f" opacity="0.9"/><circle cx="74" cy="106" r="10" fill="#b7834f" opacity="0.9"/>' +
            '<circle cx="46" cy="107" r="5" fill="#e8d3b5"/><circle cx="74" cy="107" r="5" fill="#e8d3b5"/>' +
            '<circle cx="60" cy="48" r="18" fill="#b7834f" opacity="0.88"/><ellipse cx="60" cy="54" rx="8" ry="6" fill="#e8d3b5"/>' +
            '<path d="M60 66 Q48 58 49 66 Q50 72 60 66 Q72 58 71 66 Q70 72 60 66 Z" fill="#e08aa0" opacity="0.95"/>') +
          ink('<circle cx="53" cy="44" r="1.7" class="dot"/><circle cx="67" cy="44" r="1.7" class="dot"/><ellipse cx="60" cy="52" rx="2.6" ry="1.8" class="dot"/>' +
            '<path d="M60 54 V56 Q57 59 55 57 M60 56 Q63 59 65 57"/><path d="M60 72 V102" stroke-dasharray="2 2.5"/>') + '</g></svg>';
      case 'wcwreath':
        h = '<svg class="dwcc-art dwcc-wc dwcc-wcwreath" viewBox="4 4 112 112" width="136" height="136" aria-hidden="true"><g class="ring">';
        var lv = '', cols = ['#2f7d4f', '#5f9e5c', '#3d8a55'];
        for (i = 0; i < 24; i++) {
          lv += '<ellipse cx="60" cy="24" rx="7" ry="13" fill="' + cols[i % 3] + '" opacity="0.8" transform="rotate(' + (i * 15) + ' 60 60) rotate(' + (i % 2 ? 28 : -28) + ' 60 24)"/>';
        }
        [[28, 44], [94, 48], [32, 84], [88, 86], [60, 22]].forEach(function (p) {
          lv += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="3.6" fill="#c8102e" opacity="0.9"/><circle cx="' + (p[0] + 5) + '" cy="' + (p[1] + 2) + '" r="3.2" fill="#c8102e" opacity="0.9"/>';
        });
        h += wc(lv) + '</g>' +
          wc('<path d="M60 96 Q44 82 44 94 Q44 106 60 96 Q76 82 76 94 Q76 106 60 96 Z" fill="#e08aa0" opacity="0.95"/><path d="M60 96 L50 114 M60 96 L70 114" stroke="#e08aa0" stroke-width="4" opacity="0.95"/>') +
          ink('<path d="M60 96 Q44 82 44 94 Q44 106 60 96 Q76 82 76 94 Q76 106 60 96 Z"/>');
        return h + '</svg>';
      case 'wcsnowflakes':
        h = '<svg class="dwcc-art dwcc-wc dwcc-wcflakes" viewBox="4 4 112 112" width="140" height="140" aria-hidden="true">';
        [[46, 52, 30, '#7fa7c9', 'a'], [86, 34, 16, '#e7a9bf', 'b'], [86, 88, 18, '#b9a7e0', 'c']].forEach(function (f) {
          var d = '', k, a, ex, ey, bx, by, R = f[2];
          for (k = 0; k < 6; k++) {
            a = k * Math.PI / 3; ex = f[0] + R * Math.cos(a); ey = f[1] + R * Math.sin(a);
            bx = f[0] + R * 0.58 * Math.cos(a); by = f[1] + R * 0.58 * Math.sin(a);
            d += 'M' + f[0] + ' ' + f[1] + ' L' + ex.toFixed(1) + ' ' + ey.toFixed(1) + ' ';
            d += 'M' + bx.toFixed(1) + ' ' + by.toFixed(1) + ' L' + (bx + R * 0.3 * Math.cos(a + 0.8)).toFixed(1) + ' ' + (by + R * 0.3 * Math.sin(a + 0.8)).toFixed(1) + ' ';
            d += 'M' + bx.toFixed(1) + ' ' + by.toFixed(1) + ' L' + (bx + R * 0.3 * Math.cos(a - 0.8)).toFixed(1) + ' ' + (by + R * 0.3 * Math.sin(a - 0.8)).toFixed(1) + ' ';
          }
          h += '<g class="turn ' + f[4] + '" style="transform-origin:' + f[0] + 'px ' + f[1] + 'px">' +
            wc('<path d="' + d + '" stroke="' + f[3] + '" stroke-width="' + (R > 20 ? 4 : 3) + '" stroke-linecap="round" fill="none" opacity="0.9"/><circle cx="' + f[0] + '" cy="' + f[1] + '" r="' + (R * 0.14).toFixed(1) + '" fill="' + f[3] + '"/>') + '</g>';
        });
        return h + '</svg>';
      case 'wandcat':
        h = '<svg class="dwcc-art dwcc-pet dwcc-wandcat" viewBox="14 12 96 114" width="120" height="142" aria-hidden="true">' +
          catFront({ fur: '#f3ece2', dark: '#8a6e5a', cream: '#ffffff', eye: '#4f8fd8', ear: '#d6a6a0', earc: '#8a6e5a', whisker: '#c9bcae', paw: '#ffffff', tail: '#8a6e5a',
            under: '<path d="M45 52 Q60 44 75 52 Q72 66 60 68 Q48 66 45 52 Z" fill="#b89a82" opacity="0.55"/>',
            front: '<path d="M70 114 L94 72" stroke="#d4af55" stroke-width="3" stroke-linecap="round"/><ellipse cx="71" cy="115" rx="7.5" ry="4.5" fill="#ffffff"/>' }) +
          '<polygon class="wstar" points="' + starPts(96, 68, 9, 3.8, 5, 0) + '"/>';
        [[84, 54, 0], [106, 58, 0.5], [102, 84, 1], [88, 44, 1.5]].forEach(function (p) {
          h += '<polygon class="tw" points="' + starPts(p[0], p[1], 3.6, 1, 4, 0) + '" style="animation-delay:' + p[2] + 's"/>';
        });
        return h + '</svg>';
      case 'snowpup':
        return '<svg class="dwcc-art dwcc-pet dwcc-snowpup" viewBox="16 8 90 118" width="118" height="155" aria-hidden="true">' +
          dogFront({ fur: '#e0a95c', ear: '#c98a3e', muzzle: '#f3d29c', chest: '#f3d29c', paw: '#f3d29c', tongue: true,
            front: '<path d="M60 82 Q48 72 49 81 Q50 88 60 82 Q72 72 71 81 Q70 88 60 82 Z" fill="#f08aa0"/><circle cx="60" cy="82" r="2.8" fill="#d65f82"/>' }) +
          '<g class="flake"><polygon points="' + starPts(60, 58, 4.5, 1.6, 6, 0) + '"/></g></svg>';
      case 'musicbox':
        h = '<svg class="dwcc-art dwcc-musicbox" viewBox="10 4 100 112" width="120" height="134" aria-hidden="true">' +
          '<path class="lid" d="M30 76 L38 42 H98 L90 76 Z"/><path class="lidin" d="M36 72 L42 48 H92 L86 72 Z"/>' +
          '<ellipse class="stage" cx="60" cy="74" rx="11" ry="3"/>' +
          '<g class="dancer"><circle cx="60" cy="40" r="4"/><path d="M57 46 H63 L62 54 H58 Z"/><ellipse cx="60" cy="56" rx="12" ry="3.6"/>' +
          '<path class="limb" d="M58 58 L57 73 M62 58 L66 66 L62 72 M57 46 Q50 36 56 32 M63 46 Q70 36 64 32"/></g>' +
          '<rect class="box" x="28" y="76" width="64" height="32" rx="3"/><path class="trim" d="M28 82 H92 M28 102 H92"/>' +
          '<path class="key" d="' + heartPath(60, 92, 5) + '"/>';
        [[96, 0], [104, 1.2]].forEach(function (n) {
          h += '<g class="note" style="animation-delay:' + n[1] + 's"><ellipse cx="' + n[0] + '" cy="62" rx="4" ry="3" transform="rotate(-20 ' + n[0] + ' 62)"/><path d="M' + (n[0] + 3.5) + ' 61 V46 L' + (n[0] + 9) + ' 49"/></g>';
        });
        return h + '</svg>';
      case 'cookies':
        h = '<svg class="dwcc-art dwcc-cookies" viewBox="6 24 112 86" width="152" height="117" aria-hidden="true">' +
          '<rect class="milk" x="90" y="46" width="20" height="44" rx="3"/><rect class="glass" x="88" y="38" width="24" height="54" rx="4"/>' +
          '<ellipse class="plate" cx="52" cy="90" rx="46" ry="13"/><ellipse class="plate-in" cx="52" cy="88" rx="34" ry="8"/>' +
          '<circle class="round" cx="64" cy="82" r="13"/><circle class="chip" cx="60" cy="78" r="1.8"/><circle class="chip" cx="68" cy="80" r="1.8"/><circle class="chip" cx="63" cy="87" r="1.8"/><circle class="chip" cx="70" cy="88" r="1.6"/>' +
          '<polygon class="tree" points="78,50 92,78 64,78"/><g class="wig"><polygon class="star" points="' + starPts(38, 72, 16, 7.5, 5, 0) + '"/>' +
          '<polygon class="ice" points="' + starPts(38, 72, 11, 5, 5, 0) + '"/></g>';
        [[74, 64, 'c0', 0], [80, 70, 'c1', 0.5], [72, 72, 'c2', 1], [84, 76, 'c0', 1.5], [78, 58, 'c1', 2]].forEach(function (p) {
          h += '<circle class="spr ' + p[2] + '" cx="' + p[0] + '" cy="' + p[1] + '" r="1.8" style="animation-delay:' + p[3] + 's"/>';
        });
        return h + '</svg>';
      case 'sleighmoon':
        h = '<svg class="dwcc-art dwcc-sleigh" viewBox="0 6 130 104" width="150" height="120" aria-hidden="true">' +
          '<circle class="moon" cx="66" cy="56" r="36"/><circle class="crater" cx="54" cy="44" r="6"/><circle class="crater" cx="80" cy="70" r="4.5"/><circle class="crater" cx="76" cy="40" r="3"/>';
        [[14, 20, 0], [116, 16, 0.7], [112, 92, 1.4], [18, 88, 2.1], [104, 50, 1]].forEach(function (p) {
          h += '<polygon class="tw" points="' + starPts(p[0], p[1], 4, 1.2, 4, 0) + '" style="animation-delay:' + p[2] + 's"/>';
        });
        h += '<g class="fly"><path class="sil" d="M2 58 Q4 66 14 66 H24 Q28 66 28 60 L22 54 H8 Z M0 70 H26 Q30 70 30 66"/><circle class="sil" cx="13" cy="51" r="3.2"/><path class="sil" d="M10 54 h7 v4 h-7 z"/>' +
          '<path class="rein" d="M28 60 L40 54 L56 50"/>';
        [[42, 54], [58, 50]].forEach(function (r) {
          var x = r[0], y = r[1];
          h += '<ellipse class="sil" cx="' + x + '" cy="' + y + '" rx="7" ry="3.2"/><circle class="sil" cx="' + (x + 8) + '" cy="' + (y - 4) + '" r="2.4"/>' +
            '<path class="leg" d="M' + (x - 5) + ' ' + (y + 2) + ' l-4 5 M' + (x - 2) + ' ' + (y + 2) + ' l-3 6 M' + (x + 3) + ' ' + (y + 2) + ' l4 5 M' + (x + 5) + ' ' + (y + 2) + ' l5 4' +
            ' M' + (x + 8) + ' ' + (y - 6) + ' l-2 -5 M' + (x + 7) + ' ' + (y - 9) + ' l-3 -1 M' + (x + 9) + ' ' + (y - 6) + ' l2 -5"/>';
        });
        return h + '</g></svg>';
      case 'wcmittens':
        h = '<svg class="dwcc-art dwcc-wc dwcc-wcmitts" viewBox="8 0 104 112" width="126" height="136" aria-hidden="true">' + ink('<path d="M10 6 Q60 30 110 6"/>');
        [[30, 18, 1, '#e7a9bf', 'a'], [90, 18, -1, '#b9a7e0', 'b']].forEach(function (m) {
          h += '<g class="sk ' + m[4] + '" style="transform-origin:' + m[0] + 'px ' + m[1] + 'px"><g transform="translate(' + m[0] + ' ' + m[1] + ') scale(' + m[2] + ' 1) translate(-12 0)">' +
            wc('<path d="M0 12 H24 V44 Q32 42 34 50 Q36 58 26 60 V72 Q26 80 16 80 H8 Q0 80 0 72 Z" fill="' + m[3] + '" opacity="0.88"/><rect x="-1" y="0" width="26" height="14" rx="3" fill="#f4efe6" opacity="0.95"/>') +
            ink('<path d="M0 12 H24 V44 Q32 42 34 50 Q36 58 26 60 V72 Q26 80 16 80 H8 Q0 80 0 72 Z"/><path d="M4 2 V12 M9 2 V12 M14 2 V12 M19 2 V12"/>' +
              '<path d="M12 30 V46 M5 38 H19 M7 33 L17 43 M17 33 L7 43"/>') + '</g></g>';
        });
        return h + '</svg>';
      case 'wcreindeer':
        return '<svg class="dwcc-art dwcc-wc dwcc-wcdeer" viewBox="16 2 88 108" width="114" height="140" aria-hidden="true"><g class="tilt">' +
          wc('<path d="M48 40 L40 20 L30 16 M42 25 L32 28 M40 20 L42 8 M72 40 L80 20 L90 16 M78 25 L88 28 M80 20 L78 8" stroke="#7a5a3e" stroke-width="4" stroke-linecap="round" fill="none" opacity="0.85"/>' +
            '<ellipse cx="38" cy="54" rx="6" ry="12" fill="#a6714a" opacity="0.85" transform="rotate(-50 38 54)"/><ellipse cx="82" cy="54" rx="6" ry="12" fill="#a6714a" opacity="0.85" transform="rotate(50 82 54)"/>' +
            '<ellipse cx="39" cy="54" rx="3" ry="7" fill="#e8c9a4" transform="rotate(-50 39 54)"/><ellipse cx="81" cy="54" rx="3" ry="7" fill="#e8c9a4" transform="rotate(50 81 54)"/>' +
            '<ellipse cx="60" cy="66" rx="20" ry="24" fill="#a6714a" opacity="0.88"/><ellipse cx="60" cy="82" rx="12" ry="9" fill="#e8c9a4" opacity="0.95"/>' +
            '<circle cx="48" cy="74" r="4" fill="#f08aa0" opacity="0.6"/><circle cx="72" cy="74" r="4" fill="#f08aa0" opacity="0.6"/>' +
            '<circle cx="60" cy="76" r="5.5" fill="#c8102e" opacity="0.95"/>' +
            '<ellipse cx="52" cy="42" rx="7" ry="3.4" fill="#2f7d4f" transform="rotate(-20 52 42)"/><circle cx="57" cy="43" r="2.4" fill="#c8102e"/>') +
          ink('<circle cx="53" cy="62" r="1.8" class="dot"/><circle cx="67" cy="62" r="1.8" class="dot"/><path d="M56 85 Q60 88 64 85"/>') + '</g></svg>';
      case 'wcbunny':
        return '<svg class="dwcc-art dwcc-wc dwcc-wcbunny" viewBox="22 10 76 104" width="104" height="142" aria-hidden="true">' +
          wc('<ellipse cx="60" cy="108" rx="34" ry="5" fill="#c9d9e6" opacity="0.8"/>') + '<g class="tilt">' +
          wc('<ellipse cx="80" cy="96" rx="7" ry="6" fill="#ffffff"/><ellipse cx="60" cy="90" rx="20" ry="18" fill="#e6ded4" opacity="0.95"/>' +
            '<path d="M72 76 Q86 90 74 106 Q80 90 72 76 Z" fill="#cbbfb2" opacity="0.8"/>' +
            '<g class="ear">' + '<ellipse cx="52" cy="32" rx="5.5" ry="17" fill="#e6ded4" transform="rotate(-8 52 32)"/><ellipse cx="52" cy="33" rx="2.6" ry="12" fill="#f4b7c0" transform="rotate(-8 52 33)"/></g>' +
            '<ellipse cx="68" cy="32" rx="5.5" ry="17" fill="#e6ded4" transform="rotate(8 68 32)"/><ellipse cx="68" cy="33" rx="2.6" ry="12" fill="#f4b7c0" transform="rotate(8 68 33)"/>' +
            '<circle cx="60" cy="60" r="14" fill="#e6ded4" opacity="0.95"/><path d="M46 72 Q60 80 74 72 L74 77 Q60 85 46 77 Z" fill="#e08aa0" opacity="0.9"/>') +
          ink('<circle cx="60" cy="60" r="14"/><ellipse cx="60" cy="90" rx="20" ry="18"/><circle cx="55" cy="58" r="1.6" class="dot"/><circle cx="65" cy="58" r="1.6" class="dot"/>' +
            '<path d="M58.5 64 H61.5 L60 66 Z M60 66 Q58 68 56 67 M60 66 Q62 68 64 67 M52 66 L44 64 M68 66 L76 64"/>') + '</g></svg>';
      case 'wccanes':
        h = '<svg class="dwcc-art dwcc-wc dwcc-wccanes" viewBox="16 6 88 108" width="114" height="140" aria-hidden="true"><g class="sway">';
        [[-14, 0], [0, 1], [14, 2]].forEach(function (c) {
          var t = 'rotate(' + c[0] + ' 60 100)', d = 'M60 104 V40 Q60 24 74 24 Q88 24 88 38';
          h += wc('<path d="' + d + '" stroke="#f4efe6" stroke-width="9" stroke-linecap="round" fill="none" transform="' + t + '"/>' +
            '<path d="' + d + '" stroke="#c8102e" stroke-width="9" stroke-dasharray="6 7" fill="none" opacity="0.85" transform="' + t + '"/>') +
            ink('<path d="' + d + '" transform="' + t + '" stroke-dasharray="1 0"/>');
        });
        h += wc('<path d="M60 80 Q44 66 44 78 Q44 90 60 80 Q76 66 76 78 Q76 90 60 80 Z" fill="#2f7d4f" opacity="0.85"/><path d="M60 80 L52 98 M60 80 L68 98" stroke="#2f7d4f" stroke-width="4" opacity="0.85"/>');
        return h + '</g></svg>';
      case 'wcpasteltree':
        h = '<svg class="dwcc-art dwcc-wc dwcc-wcptree" viewBox="16 2 88 116" width="108" height="142" aria-hidden="true">' +
          wc('<polygon points="60,18 82,52 38,52" fill="#9fcfb8" opacity="0.85"/><polygon points="60,36 92,78 28,78" fill="#8cc4aa" opacity="0.85"/>' +
            '<polygon points="60,58 100,104 20,104" fill="#7fbaa0" opacity="0.85"/><rect x="54" y="104" width="12" height="8" fill="#a6714a" opacity="0.85"/>' +
            '<rect x="24" y="100" width="16" height="12" fill="#e7a9bf" opacity="0.9"/><rect x="80" y="98" width="14" height="14" fill="#b9a7e0" opacity="0.9"/>');
        [[52, 44, 'p'], [68, 48, 'g'], [44, 70, 'l'], [62, 66, 'p'], [78, 72, 'g'], [36, 96, 'g'], [54, 90, 'l'], [72, 94, 'p'], [88, 98, 'l'], [60, 30, 'g']].forEach(function (b, k) {
          h += '<circle class="bb ' + b[2] + '" cx="' + b[0] + '" cy="' + b[1] + '" r="3.4" style="animation-delay:' + (k * 0.3).toFixed(1) + 's"/>';
        });
        h += ink('<path d="M44 50 Q60 58 76 48 M34 76 Q60 86 86 74 M26 102 Q60 112 94 100"/>') +
          '<polygon class="topstar" points="' + starPts(60, 16, 8, 3.4, 5, 0) + '"/>';
        return h + '</svg>';
      case 'pomcat':
        return '<svg class="dwcc-art dwcc-pet" viewBox="14 4 92 122" width="116" height="154" aria-hidden="true">' +
          catFront({ fur: '#3a2e2a', dark: '#1f1814', cream: '#c97b3c', eye: '#e0b64a', ear: '#d98a9a', whisker: '#a8968a', paw: '#3a2e2a', tail: '#3a2e2a',
            back: '<ellipse cx="70" cy="92" rx="10" ry="8" fill="#d9772b"/><ellipse cx="48" cy="106" rx="8" ry="6" fill="#d9772b"/>',
            under: '<path d="M62 38 Q76 40 80 54 Q72 50 66 54 Q64 46 62 38 Z" fill="#d9772b"/><path d="M42 58 Q46 48 54 50 Q50 56 46 62 Z" fill="#d9772b"/>',
            top: '<path d="M40 42 Q40 20 60 20 Q80 20 80 42 Z" fill="#f08aa0"/><rect x="38" y="38" width="44" height="8" rx="3" fill="#ffffff"/>' +
              '<path d="M44 38 V46 M50 38 V46 M56 38 V46 M62 38 V46 M68 38 V46 M74 38 V46" stroke="#f3d6dd" stroke-width="1.4"/><circle class="pompom" cx="60" cy="17" r="7" fill="#ffffff"/>' }) +
          '<polygon class="tw" points="' + starPts(24, 30, 5, 1.4, 4, 0) + '"/><polygon class="tw" points="' + starPts(100, 70, 4, 1.2, 4, 0) + '" style="animation-delay:1.1s"/></svg>';
      case 'tinselpom':
        return '<svg class="dwcc-art dwcc-pet" viewBox="16 14 90 112" width="118" height="147" aria-hidden="true">' +
          dogFront({ fur: '#e8964a', ear: '#d27a33', ears: 'up', muzzle: '#f6c48a', chest: '#f6c48a', paw: '#f6c48a', tongue: true, tail: '#e8964a',
            back: '<circle cx="60" cy="70" r="27" fill="#e8964a"/><path d="M34 70 l-4 6 l6 -1 M86 70 l4 6 l-6 -1 M40 88 l-5 4 l6 1 M80 88 l5 4 l-6 1" stroke="#e8964a" stroke-width="5" stroke-linecap="round"/>',
            front: '<path class="tinsel" d="M32 84 Q46 96 60 88 Q74 80 88 92"/><path class="tinsel2" d="M32 84 Q46 96 60 88 Q74 80 88 92"/>' }) +
          '<polygon class="tw" points="' + starPts(26, 28, 5, 1.4, 4, 0) + '"/><polygon class="tw" points="' + starPts(98, 66, 4, 1.2, 4, 0) + '" style="animation-delay:1.2s"/></svg>';
      case 'carousel':
        h = '<svg class="dwcc-art dwcc-carousel" viewBox="8 0 104 118" width="124" height="141" aria-hidden="true">' +
          '<polygon class="cap" points="60,6 104,34 16,34"/><path class="stripe" d="M60 6 L38 34 M60 6 L60 34 M60 6 L82 34"/>' +
          '<path class="valance" d="M16 34 Q22 42 27 34 Q32 42 38 34 Q43 42 49 34 Q54 42 60 34 Q65 42 71 34 Q76 42 82 34 Q87 42 93 34 Q98 42 104 34 Z"/>' +
          '<circle class="flag" cx="60" cy="6" r="3"/><ellipse class="base" cx="60" cy="104" rx="46" ry="8"/>';
        [[30, 0], [60, 0.6], [90, 1.2]].forEach(function (q) {
          var x = q[0];
          h += '<line class="pole" x1="' + x + '" y1="38" x2="' + x + '" y2="100"/><g class="horse" style="animation-delay:' + q[1] + 's">' +
            '<ellipse cx="' + x + '" cy="72" rx="11" ry="6"/><path d="M' + (x + 8) + ' 70 L' + (x + 14) + ' 58 Q' + (x + 18) + ' 56 ' + (x + 18) + ' 62 L' + (x + 13) + ' 72 Z"/>' +
            '<path class="legs" d="M' + (x - 7) + ' 76 l-4 8 M' + (x - 3) + ' 77 l0 8 M' + (x + 5) + ' 77 l3 7 M' + (x + 8) + ' 76 l6 4"/>' +
            '<path class="mane" d="M' + (x + 12) + ' 58 Q' + (x + 8) + ' 62 ' + (x + 9) + ' 68"/><rect class="saddle" x="' + (x - 4) + '" y="66" width="8" height="4" rx="1"/></g>';
        });
        return h + '</svg>';
      case 'wishstar':
        h = '<svg class="dwcc-art dwcc-wish" viewBox="0 0 130 110" width="150" height="127" aria-hidden="true">';
        [[18, 80, 0], [40, 20, 0.6], [104, 90, 1.2], [116, 30, 1.8], [70, 96, 2.4], [92, 56, 0.9]].forEach(function (p) {
          h += '<polygon class="tw" points="' + starPts(p[0], p[1], 3.6, 1, 4, 0) + '" style="animation-delay:' + p[2] + 's"/>';
        });
        h += '<g class="shoot"><path class="trail" d="M10 92 Q50 70 88 34"/><path class="trail t2" d="M20 96 Q56 76 90 40"/>' +
          '<polygon class="star" points="' + starPts(92, 30, 12, 5, 5, 20) + '"/></g>';
        return h + '</svg>';
      case 'snowangel':
        h = '<svg class="dwcc-art dwcc-sangel" viewBox="6 6 108 104" width="136" height="131" aria-hidden="true">' +
          '<ellipse class="snow" cx="60" cy="60" rx="52" ry="46"/>' +
          '<g class="print"><path d="M60 52 Q30 30 20 52 Q28 66 52 64 Z M60 52 Q90 30 100 52 Q92 66 68 64 Z"/>' +
          '<path d="M52 56 H68 L82 96 Q60 104 38 96 Z"/><circle cx="60" cy="40" r="11"/></g>' +
          '<path class="halo" d="M48 24 Q60 18 72 24"/>';
        [[24, 30, 0], [98, 28, 0.7], [100, 92, 1.4], [20, 90, 2.1]].forEach(function (p) {
          h += '<polygon class="tw" points="' + starPts(p[0], p[1], 4.5, 1.3, 4, 0) + '" style="animation-delay:' + p[2] + 's"/>';
        });
        return h + '</svg>';
      case 'wcigloo':
        return '<svg class="dwcc-art dwcc-wc dwcc-wcigloo" viewBox="8 30 112 80" width="160" height="114" aria-hidden="true">' +
          '<circle class="doorglow" cx="86" cy="86" r="16"/>' +
          wc('<path d="M8 100 Q60 90 120 100 V108 H8 Z" fill="#c9d9e6" opacity="0.8"/>' +
            '<path d="M20 98 Q20 48 60 46 Q100 48 100 98 Z" fill="#dde6ed" opacity="0.95"/><path d="M74 98 V82 Q74 72 86 72 Q98 72 98 82 V98 Z" fill="#cfdbe5" opacity="0.95"/>' +
            '<path d="M79 98 V86 Q79 78 86 78 Q93 78 93 86 V98 Z" fill="#f6c070" opacity="0.95"/>') +
          ink('<path d="M20 98 Q20 48 60 46 Q100 48 100 98"/><path d="M24 80 H74 M30 64 H92 M42 52 H80 M40 98 V80 M56 98 V80 M34 80 V64 M50 80 V64 M66 80 V64 M82 64 V52 M56 64 V52 M70 52 V47"/>' +
            '<path d="M74 98 V82 Q74 72 86 72 Q98 72 98 82 V98"/>') + '</svg>';
      case 'wcpinecones':
        h = '<svg class="dwcc-art dwcc-wc dwcc-wccones" viewBox="6 10 108 100" width="146" height="135" aria-hidden="true"><g class="sway">';
        var nd = '';
        for (i = 0; i < 14; i++) {
          var a = -170 + i * 12, r = 40 + (i % 3) * 6;
          nd += 'M60 66 L' + (60 + r * Math.cos(a * Math.PI / 180)).toFixed(1) + ' ' + (66 + r * Math.sin(a * Math.PI / 180)).toFixed(1) + ' ';
        }
        h += wc('<path d="' + nd + '" stroke="#2f6b48" stroke-width="2.6" stroke-linecap="round" fill="none" opacity="0.8"/>');
        [[44, 74, -20], [74, 78, 18]].forEach(function (c) {
          var sc = '', row, k, w2;
          for (row = 0; row < 6; row++) {
            w2 = [2, 3, 3, 4, 3, 2][row];
            for (k = 0; k < w2; k++) {
              sc += '<ellipse cx="' + (c[0] + (k - (w2 - 1) / 2) * 7) + '" cy="' + (c[1] - 18 + row * 6.5) + '" rx="4.6" ry="3.6" fill="' + (row % 2 ? '#8a5a3b' : '#a6714a') + '" opacity="0.9"/>';
            }
          }
          h += '<g transform="rotate(' + c[2] + ' ' + c[0] + ' ' + c[1] + ')">' + wc(sc) + '</g>';
        });
        h += wc('<circle cx="58" cy="60" r="3.6" fill="#c8102e"/><circle cx="64" cy="58" r="3.4" fill="#c8102e"/><circle cx="61" cy="65" r="3.4" fill="#c8102e"/>');
        return h + '</g></svg>';
      case 'wchedgehog':
        var sp = 'M20 96', n = 22;
        for (i = 0; i <= n; i++) {
          var an = Math.PI - i * Math.PI / n, rr = i % 2 ? 34 : 28;
          sp += ' L' + (54 + rr * Math.cos(an)).toFixed(1) + ' ' + (96 - rr * 0.82 * Math.sin(an)).toFixed(1);
        }
        return '<svg class="dwcc-art dwcc-wc dwcc-wchedge" viewBox="10 40 108 66" width="164" height="100" aria-hidden="true">' +
          wc('<path d="M10 98 Q60 90 116 98 V106 H10 Z" fill="#c9d9e6" opacity="0.8"/>') + '<g class="sniff">' +
          wc('<path d="' + sp + ' Z" fill="#7a5a3e" opacity="0.88"/><ellipse cx="54" cy="88" rx="26" ry="14" fill="#a6714a" opacity="0.8"/>' +
            '<path d="M76 74 Q94 80 106 90 Q96 98 78 96 Z" fill="#e8d3b5" opacity="0.95"/>' +
            '<ellipse cx="44" cy="68" rx="8" ry="3.6" fill="#2f7d4f" transform="rotate(-25 44 68)"/><ellipse cx="58" cy="66" rx="8" ry="3.6" fill="#3d8a55" transform="rotate(20 58 66)"/>' +
            '<circle cx="51" cy="66" r="3" fill="#c8102e"/>') +
          ink('<circle cx="88" cy="84" r="1.6" class="dot"/><circle cx="106" cy="90" r="2.2" class="dot"/><path d="M60 98 V102 M80 97 V101"/>') + '</g></svg>';
      case 'wcbiplane':
        return '<svg class="dwcc-art dwcc-wc dwcc-wcplane" viewBox="0 20 140 80" width="176" height="101" aria-hidden="true">' +
          wc('<ellipse cx="24" cy="40" rx="18" ry="7" fill="#dfe8f0" opacity="0.9"/><ellipse cx="116" cy="84" rx="20" ry="7" fill="#dfe8f0" opacity="0.9"/>') +
          '<g class="bob">' +
          wc('<rect x="40" y="40" width="64" height="7" rx="3" fill="#f2d27a" opacity="0.9"/><rect x="40" y="70" width="64" height="7" rx="3" fill="#f2d27a" opacity="0.9"/>' +
            '<path d="M22 58 Q24 52 34 52 H96 Q106 54 108 60 Q106 66 96 68 H34 Q24 66 22 62 Z" fill="#c8102e" opacity="0.85"/>' +
            '<path d="M24 58 L16 44 L28 50 Z" fill="#c8102e" opacity="0.85"/><circle cx="70" cy="50" r="5" fill="#a6714a" opacity="0.9"/>' +
            '<path d="M66 50 Q54 46 44 50" stroke="#f4efe6" stroke-width="3" fill="none" opacity="0.95"/>' +
            '<circle cx="78" cy="82" r="5" fill="#2b2b2b" opacity="0.85"/>') +
          ink('<path d="M54 47 V70 M88 47 V70 M78 68 V78"/><path d="M22 58 Q24 52 34 52 H96 Q106 54 108 60 Q106 66 96 68 H34 Q24 66 22 62 Z"/>') +
          '<ellipse class="prop" cx="110" cy="60" rx="2.4" ry="14"/></g></svg>';
      case 'wcaurora':
        h = '<svg class="dwcc-art dwcc-wc dwcc-wcaurora" viewBox="0 10 130 100" width="156" height="120" aria-hidden="true">';
        [[18, 22, 0], [50, 16, 0.8], [112, 20, 1.6], [96, 40, 2.2], [30, 46, 1.2]].forEach(function (p) {
          h += '<circle class="st" cx="' + p[0] + '" cy="' + p[1] + '" r="1.3" style="animation-delay:' + p[2] + 's"/>';
        });
        h += '<g class="lights">' +
          wc('<path d="M-6 64 Q20 30 48 52 Q78 74 104 40 Q120 22 140 34" stroke="#6fcfa5" stroke-width="14" stroke-linecap="round" fill="none" opacity="0.6"/>' +
            '<path d="M-6 76 Q24 48 52 66 Q80 84 108 54 Q124 40 140 50" stroke="#4fb3c9" stroke-width="10" stroke-linecap="round" fill="none" opacity="0.5"/>' +
            '<path d="M0 50 Q26 24 56 40 Q84 56 112 28" stroke="#9b7ad8" stroke-width="7" stroke-linecap="round" fill="none" opacity="0.45"/>') + '</g>' +
          wc('<path d="M0 96 Q34 78 66 90 Q98 78 130 92 V112 H0 Z" fill="#dfe8f0" opacity="0.95"/>' +
            '<polygon points="22,72 30,92 14,92" fill="#1f4a33" opacity="0.9"/><polygon points="34,78 41,94 27,94" fill="#1f4a33" opacity="0.9"/>' +
            '<polygon points="100,74 108,94 92,94" fill="#1f4a33" opacity="0.9"/>');
        return h + '</svg>';
      case 'gamercat':
        return '<svg class="dwcc-art dwcc-pet" viewBox="14 12 92 114" width="118" height="146" aria-hidden="true">' +
          catFront({ fur: '#8a6a4a', dark: '#4e3a26', cream: '#efe3cf', eye: '#e0b64a', marks: true, whisker: '#efe3cf', ear: '#e8b4a0',
            top: '<path d="M38 27 l-1 -6 M82 27 l1 -6" stroke="#4e3a26" stroke-width="2" stroke-linecap="round"/>' +
              '<path d="M36 54 Q36 30 60 30 Q84 30 84 54" stroke="#2b2b2b" stroke-width="4" fill="none"/>' +
              '<rect x="30" y="48" width="12" height="16" rx="5" fill="#2b2b2b"/><rect x="78" y="48" width="12" height="16" rx="5" fill="#2b2b2b"/>' +
              '<circle class="led" cx="36" cy="56" r="2" fill="#06d6a0"/><path d="M36 62 Q38 74 50 74" stroke="#2b2b2b" stroke-width="2" fill="none"/><circle cx="51" cy="74" r="2.2" fill="#2b2b2b"/>' }) +
          '<polygon class="tw" points="' + starPts(24, 30, 5, 1.4, 4, 0) + '"/><polygon class="tw" points="' + starPts(100, 72, 4, 1.2, 4, 0) + '" style="animation-delay:1.1s"/></svg>';
      case 'boxerdog':
        return '<svg class="dwcc-art dwcc-pet dwcc-boxer" viewBox="16 16 96 110" width="124" height="142" aria-hidden="true">' +
          dogFront({ fur: '#b5763f', ear: '#8a5a2b', muzzle: '#3a2a20', chest: '#ffffff', paw: '#ffffff', tongue: true,
            blaze: '<path d="M57 36 Q60 34 63 36 L64 58 H56 Z" fill="#ffffff"/>' }) +
          '<g class="ball"><circle cx="90" cy="110" r="9" fill="#ffffff" stroke="#2b2b2b" stroke-width="1"/><polygon points="' + starPts(90, 110, 3.6, 3.6, 5, 0) + '" fill="#2b2b2b"/>' +
          '<path d="M90 106.4 V101 M86.6 108.9 L82 106 M93.4 108.9 L98 106 M87.9 113 L85 117.5 M92.1 113 L95 117.5" stroke="#2b2b2b" stroke-width="1"/></g></svg>';
      case 'skateboard':
        return '<svg class="dwcc-art dwcc-skate" viewBox="2 38 126 38" width="184" height="56" aria-hidden="true"><g class="roll">' +
          '<path class="deck" d="M12 60 Q6 60 6 54 Q8 50 14 52 H116 Q122 50 124 54 Q124 60 118 60 Z"/>' +
          '<path class="stripes" d="M24 52 L20 60 M38 52 L34 60 M52 52 L48 60 M66 52 L62 60 M80 52 L76 60 M94 52 L90 60 M108 52 L104 60"/>' +
          '<rect class="truck" x="26" y="60" width="18" height="4"/><rect class="truck" x="86" y="60" width="18" height="4"/>' +
          '<g class="wheel" style="transform-origin:28px 68px"><circle cx="28" cy="68" r="6"/><path d="M28 63 V73"/></g>' +
          '<g class="wheel" style="transform-origin:42px 68px"><circle cx="42" cy="68" r="6"/><path d="M42 63 V73"/></g>' +
          '<g class="wheel" style="transform-origin:88px 68px"><circle cx="88" cy="68" r="6"/><path d="M88 63 V73"/></g>' +
          '<g class="wheel" style="transform-origin:102px 68px"><circle cx="102" cy="68" r="6"/><path d="M102 63 V73"/></g>' +
          '<path class="bow" d="M65 52 Q56 42 57 49 Q58 54 65 52 Q74 42 73 49 Q72 54 65 52 Z"/></g>' +
          '<path class="speed" d="M0 50 H-10 M-2 58 H-14"/></svg>';
      case 'blocks':
        h = '<svg class="dwcc-art dwcc-blocks" viewBox="4 34 116 64" width="168" height="93" aria-hidden="true">';
        [[8, 66, 'N', 'c0', 0], [35, 66, 'O', 'c1', 0.2], [62, 66, 'E', 'c2', 0.4], [89, 66, 'L', 'c3', 0.6]].forEach(function (b) {
          h += '<g class="blk" style="animation-delay:' + b[4] + 's">' + '<rect class="' + b[3] + '" x="' + b[0] + '" y="' + b[1] + '" width="24" height="24" rx="3"/>' +
            '<rect class="inner" x="' + (b[0] + 4) + '" y="' + (b[1] + 4) + '" width="16" height="16" rx="2"/>' +
            '<text class="lt" x="' + (b[0] + 12) + '" y="' + (b[1] + 18) + '">' + b[2] + '</text></g>';
        });
        h += '<polygon class="topstar" points="' + starPts(60, 46, 9, 3.8, 5, 0) + '"/>';
        return h + '</svg>';
      case 'yeti':
        return '<svg class="dwcc-art dwcc-yeti" viewBox="10 6 100 112" width="122" height="137" aria-hidden="true"><g class="bob">' +
          '<path class="horn" d="M40 30 Q34 18 40 12 Q42 22 46 26 Z M80 30 Q86 18 80 12 Q78 22 74 26 Z"/>' +
          '<path class="fur" d="M30 108 Q22 60 34 40 Q42 22 60 22 Q78 22 86 40 Q98 60 90 108 Q84 102 80 108 Q74 102 68 108 Q62 102 56 108 Q50 102 44 108 Q38 102 30 108 Z"/>' +
          '<path class="fur" d="M32 62 Q18 70 16 84 Q22 82 26 86 Q30 76 36 72 Z"/>' +
          '<g class="arm"><path class="fur" d="M86 60 Q100 52 104 36 Q98 38 96 32 Q90 44 82 54 Z"/></g>' +
          '<ellipse class="face" cx="60" cy="52" rx="18" ry="15"/>' +
          '<circle class="eye" cx="53" cy="48" r="2.6"/><circle class="eye" cx="67" cy="48" r="2.6"/>' +
          '<path class="mouth" d="M50 56 Q60 66 70 56 Z"/><rect class="tooth" x="57" y="56" width="6" height="4" rx="1"/>' +
          '<path class="belly" d="M46 80 Q60 74 74 80"/></g></svg>';
      case 'wcstable':
        h = '<svg class="dwcc-art dwcc-wc dwcc-wcstable" viewBox="6 6 108 102" width="146" height="138" aria-hidden="true">' +
          '<circle class="halo" cx="60" cy="24" r="16"/>' +
          wc('<path d="M6 98 Q60 88 114 98 V108 H6 Z" fill="#c9d9e6" opacity="0.8"/>' +
            '<rect x="30" y="62" width="60" height="34" fill="#a6714a" opacity="0.85"/><path d="M22 64 L60 40 L98 64 Z" fill="#7a5a3e" opacity="0.85"/>' +
            '<path d="M24 62 L60 40 L96 62" stroke="#eef3f7" stroke-width="3" fill="none" opacity="0.9"/>' +
            '<path d="M48 96 V76 Q48 68 60 68 Q72 68 72 76 V96 Z" fill="#f6c070" opacity="0.95"/>' +
            '<polygon points="' + starPts(60, 22, 11, 4, 8, 0) + '" fill="#d4af55" opacity="0.9"/>') +
          ink('<rect x="30" y="62" width="60" height="34"/><path d="M48 96 V76 Q48 68 60 68 Q72 68 72 76 V96"/><path d="M60 34 V40 M44 18 L36 14 M76 18 L84 14 M46 28 L38 32 M74 28 L82 32"/>');
        return h + '</svg>';
      case 'wcadventcandles':
        h = '<svg class="dwcc-art dwcc-wc dwcc-wcadvent" viewBox="8 18 104 92" width="146" height="129" aria-hidden="true">';
        var lf = '';
        for (i = 0; i < 18; i++) {
          var aa = i * 20 * Math.PI / 180;
          lf += '<ellipse cx="' + (60 + 42 * Math.cos(aa)).toFixed(1) + '" cy="' + (94 + 10 * Math.sin(aa)).toFixed(1) + '" rx="9" ry="4" fill="' + (i % 2 ? '#2f7d4f' : '#5f9e5c') + '" opacity="0.85" transform="rotate(' + (i * 20 + 90) % 180 + ' ' + (60 + 42 * Math.cos(aa)).toFixed(1) + ' ' + (94 + 10 * Math.sin(aa)).toFixed(1) + ')"/>';
        }
        var cnd = [[28, 54, '#7b62c9'], [46, 58, '#7b62c9'], [66, 60, '#e08aa0'], [84, 56, '#7b62c9']];
        h += wc(lf + cnd.map(function (c) { return '<rect x="' + (c[0] - 5) + '" y="' + c[1] + '" width="10" height="' + (94 - c[1]) + '" fill="' + c[2] + '" opacity="0.85"/>'; }).join('') +
          '<circle cx="40" cy="96" r="3" fill="#c8102e"/><circle cx="78" cy="98" r="3" fill="#c8102e"/><circle cx="58" cy="102" r="3" fill="#c8102e"/>');
        h += ink(cnd.map(function (c) { return '<rect x="' + (c[0] - 5) + '" y="' + c[1] + '" width="10" height="' + (94 - c[1]) + '"/><path d="M' + c[0] + ' ' + c[1] + ' V' + (c[1] - 3) + '"/>'; }).join(''));
        cnd.forEach(function (c, k) { h += flameSvg(c[0], c[1] - 3, k); });
        return h + '</svg>';
      case 'wclamb':
        var wool = '', wp = [[44, 82], [54, 76], [66, 76], [76, 82], [80, 92], [70, 98], [58, 100], [46, 98], [40, 90], [60, 88]];
        wp.forEach(function (p) { wool += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="10" fill="#efe9e2" opacity="0.95"/>'; });
        return '<svg class="dwcc-art dwcc-wc dwcc-wclamb" viewBox="18 36 88 80" width="140" height="127" aria-hidden="true">' +
          wc('<ellipse cx="60" cy="112" rx="42" ry="5" fill="#c9d9e6" opacity="0.8"/>') + '<g class="tilt">' +
          ink('<path d="M48 100 V112 M56 102 V112 M66 102 V112 M74 100 V112" stroke-width="2.4"/>') +
          wc(wool + '<path d="M72 96 Q86 90 84 80" stroke="#d6ccc0" stroke-width="5" fill="none" opacity="0.7"/>' +
            '<ellipse cx="30" cy="76" rx="9" ry="4" fill="#5a4a42" opacity="0.85" transform="rotate(-20 30 76)"/><ellipse cx="50" cy="72" rx="8" ry="4" fill="#5a4a42" opacity="0.85" transform="rotate(30 50 72)"/>' +
            '<ellipse cx="40" cy="80" rx="10" ry="12" fill="#5a4a42" opacity="0.88"/><circle cx="40" cy="68" r="8" fill="#efe9e2"/>' +
            '<path d="M36 92 Q42 98 50 92" stroke="#c8102e" stroke-width="3.4" fill="none" opacity="0.9"/>') +
          ink('<circle cx="36" cy="78" r="1.5" class="dot"/><circle cx="44" cy="78" r="1.5" class="dot"/><path d="M38 86 Q40 88 42 86"/>' +
            '<path d="M56 84 q2 -3 4 0 M66 90 q2 -3 4 0 M50 94 q2 -3 4 0 M70 80 q2 -3 4 0"/>') + '</g></svg>';
      case 'wccamel':
        return '<svg class="dwcc-art dwcc-wc dwcc-wccamel" viewBox="0 8 130 100" width="152" height="117" aria-hidden="true">' +
          wc('<path d="M0 96 Q40 80 74 92 Q104 82 130 92 V108 H0 Z" fill="#e8c9a4" opacity="0.85"/>' +
            '<polygon points="' + starPts(104, 22, 9, 3.4, 5, 0) + '" fill="#d4af55" opacity="0.95"/><path d="M98 26 Q80 34 64 32" stroke="#f2d27a" stroke-width="3" fill="none" opacity="0.7"/>') +
          '<g class="walk">' +
          wc('<path d="M30 70 Q30 52 42 52 Q48 40 56 52 Q62 44 68 52 Q78 54 78 66 L84 50 Q86 40 94 40 Q100 42 98 48 L92 50 L86 70 Q84 78 74 80 H38 Q30 78 30 70 Z" fill="#c58b4a" opacity="0.88"/>' +
            '<path d="M44 58 H70 V70 H44 Z" fill="#c8102e" opacity="0.8"/><path d="M44 70 L46 74 L48 70 L50 74 L52 70 L54 74 L56 70 L58 74 L60 70 L62 74 L64 70 L66 74 L68 70" stroke="#d4af55" stroke-width="1.6" fill="none"/>') +
          ink('<path d="M38 80 L36 96 M46 80 L48 96 M66 80 L64 96 M74 80 L78 96"/><circle cx="93" cy="45" r="1.4" class="dot"/><path d="M30 70 Q24 72 22 80"/>') +
          '</g></svg>';
      case 'wcchapel':
        return '<svg class="dwcc-art dwcc-wc dwcc-wcchapel" viewBox="8 2 104 108" width="140" height="145" aria-hidden="true">' +
          wc('<path d="M8 100 Q60 90 112 100 V110 H8 Z" fill="#c9d9e6" opacity="0.8"/>' +
            pine(18, 100, 30, 20) + pine(102, 100, 34, 22) +
            '<rect x="30" y="60" width="52" height="38" fill="#efe3cf" opacity="0.95"/><path d="M26 62 L56 38 L86 62 Z" fill="#7a3b2e" opacity="0.85"/>' +
            '<rect x="70" y="30" width="14" height="32" fill="#efe3cf" opacity="0.95"/><path d="M68 32 L77 12 L86 32 Z" fill="#7a3b2e" opacity="0.85"/>' +
            '<path d="M28 60 L56 38 L84 60" stroke="#ffffff" stroke-width="3" fill="none" opacity="0.9"/>' +
            '<path d="M50 98 V84 Q50 78 56 78 Q62 78 62 84 V98 Z" fill="#7a3b2e" opacity="0.85"/>') +
          '<path class="glow" d="M36 80 V70 Q36 66 40 66 Q44 66 44 70 V80 Z"/><path class="glow" d="M68 80 V70 Q68 66 72 66 Q76 66 76 70 V80 Z" style="animation-delay:0.9s"/>' +
          '<circle class="glow" cx="77" cy="42" r="3" style="animation-delay:0.4s"/>' +
          ink('<rect x="30" y="60" width="52" height="38"/><rect x="70" y="30" width="14" height="32"/><path d="M77 12 V4 M74 7 H80"/>') + '</svg>';
      case 'angelcat':
        return '<svg class="dwcc-art dwcc-pet dwcc-angelcat" viewBox="6 10 108 116" width="130" height="140" aria-hidden="true">' +
          catFront({ fur: '#c27a45', dark: '#8a4e26', cream: '#e8c39a', eye: '#6aa84f', ear: '#f0b8a0', whisker: '#e8c39a',
            back: '<g class="wing l"><path d="M40 86 Q8 72 10 46 Q24 60 42 70 Z" fill="#ffffff"/><path d="M36 78 Q20 70 16 58 M38 72 Q26 66 22 56" stroke="#e5e0d8" stroke-width="1.4" fill="none"/></g>' +
              '<g class="wing r"><path d="M80 86 Q112 72 110 46 Q96 60 78 70 Z" fill="#ffffff"/><path d="M84 78 Q100 70 104 58 M82 72 Q94 66 98 56" stroke="#e5e0d8" stroke-width="1.4" fill="none"/></g>',
            top: '<ellipse class="halo" cx="60" cy="24" rx="14" ry="4" fill="none" stroke="#f2c14e" stroke-width="3"/>' }) + '</svg>';
      case 'sheepdog':
        return '<svg class="dwcc-art dwcc-pet" viewBox="16 18 90 108" width="120" height="144" aria-hidden="true">' +
          dogFront({ fur: '#e9e6e1', ear: '#9aa3ab', muzzle: '#ffffff', chest: '#ffffff', paw: '#ffffff', tongue: true, tail: '#e9e6e1',
            patch: '<path d="M60 76 Q46 80 42 94 Q50 90 60 92 Z" fill="#9aa3ab"/>',
            top: '<path d="M38 58 Q40 36 60 34 Q80 36 82 58 Q78 52 74 58 Q70 50 66 58 Q62 50 58 58 Q54 50 50 58 Q46 52 42 58 Z" fill="#e9e6e1"/>' +
              '<path d="M46 50 V56 M54 48 V56 M62 48 V56 M70 50 V56" stroke="#c9c4bc" stroke-width="1.2"/>',
            front: '<path d="M44 80 Q60 88 76 80" stroke="#d7263d" stroke-width="4" fill="none"/><g class="pet-bell"><circle cx="60" cy="88" r="4.5" fill="#f2c14e"/><circle cx="60" cy="90" r="1.1" fill="#8c6d2c"/></g>' }) + '</svg>';
      case 'rockinghorse':
        return '<svg class="dwcc-art dwcc-rocking" viewBox="4 10 116 100" width="146" height="126" aria-hidden="true"><g class="rock">' +
          '<path class="rocker" d="M14 92 Q60 112 106 92"/>' +
          '<path class="leg" d="M40 70 L30 96 M48 72 L46 98 M76 72 L76 98 M84 70 L92 96"/>' +
          '<path class="tail" d="M30 62 Q14 64 16 82 Q22 72 32 70 Z"/>' +
          '<ellipse class="body" cx="60" cy="64" rx="30" ry="12"/>' +
          '<path class="body" d="M80 60 L90 34 Q94 26 102 28 L108 34 Q110 40 104 42 L96 42 L90 64 Z"/>' +
          '<path class="mane" d="M90 32 Q82 40 84 56 M94 28 Q86 36 88 50"/>' +
          '<circle class="dap" cx="50" cy="60" r="3"/><circle class="dap" cx="62" cy="66" r="2.6"/><circle class="dap" cx="72" cy="58" r="2.4"/><circle class="dap" cx="42" cy="68" r="2.2"/>' +
          '<path class="saddle" d="M52 52 H72 V58 Q62 62 52 58 Z"/><circle cx="100" cy="34" r="1.6" fill="#1d120a"/>' +
          '<path class="rein" d="M104 40 Q90 46 72 54"/></g></svg>';
      case 'toysoldier':
        return '<svg class="dwcc-art dwcc-soldier" viewBox="24 2 72 120" width="94" height="157" aria-hidden="true"><g class="march">' +
          '<rect class="busby" x="46" y="6" width="28" height="30" rx="10"/><path class="plume" d="M74 14 Q82 8 78 2"/>' +
          '<circle class="face" cx="60" cy="42" r="11"/><circle class="cheek" cx="54" cy="45" r="2.4"/><circle class="cheek" cx="66" cy="45" r="2.4"/>' +
          '<circle class="eye" cx="56" cy="40" r="1.4"/><circle class="eye" cx="64" cy="40" r="1.4"/><path class="strap" d="M49 40 Q60 58 71 40"/>' +
          '<rect class="coat" x="44" y="52" width="32" height="34" rx="4"/><path class="belt" d="M46 54 L74 84 M74 54 L46 84"/>' +
          '<circle class="btn" cx="60" cy="62" r="1.6"/><circle class="btn" cx="60" cy="72" r="1.6"/><rect class="sash" x="44" y="84" width="32" height="4"/>' +
          '<rect class="trous" x="46" y="88" width="12" height="26"/><rect class="trous" x="62" y="88" width="12" height="26"/>' +
          '<rect class="boot" x="44" y="112" width="15" height="6" rx="2"/><rect class="boot" x="61" y="112" width="15" height="6" rx="2"/>' +
          '<rect class="coat" x="34" y="54" width="9" height="28" rx="4"/>' +
          '<g class="salute"><rect class="coat" x="77" y="54" width="9" height="28" rx="4"/></g></g></svg>';
      case 'paperstar':
        h = '<svg class="dwcc-art dwcc-pstar" viewBox="10 0 100 120" width="118" height="141" aria-hidden="true">' +
          '<circle class="halo" cx="60" cy="62" r="40"/><g class="hang"><line class="cord" x1="60" y1="0" x2="60" y2="26"/>' +
          '<polygon class="star" points="' + starPts(60, 62, 36, 16, 8, 0) + '"/>';
        var fold = '';
        for (i = 0; i < 8; i++) { var ang = (i * 45 - 90) * Math.PI / 180; fold += 'M60 62 L' + (60 + 36 * Math.cos(ang)).toFixed(1) + ' ' + (62 + 36 * Math.sin(ang)).toFixed(1) + ' '; }
        h += '<path class="fold" d="' + fold + '"/><circle class="core" cx="60" cy="62" r="7"/>' +
          '<path class="tassel" d="M60 98 V112 M57 104 V114 M63 104 V114"/></g>';
        return h + '</svg>';
      case 'wcangel':
        return '<svg class="dwcc-art dwcc-wc dwcc-wcangel" viewBox="14 4 92 112" width="118" height="144" aria-hidden="true"><g class="float">' +
          wc('<ellipse cx="38" cy="58" rx="16" ry="30" fill="#f2d27a" opacity="0.6" transform="rotate(-24 38 58)"/><ellipse cx="82" cy="58" rx="16" ry="30" fill="#f2d27a" opacity="0.6" transform="rotate(24 82 58)"/>' +
            '<path d="M50 50 H70 L86 108 Q60 114 34 108 Z" fill="#f6eef2" opacity="0.95"/><path d="M64 50 H70 L86 108 Q76 111 70 110 Z" fill="#e7a9bf" opacity="0.55"/>' +
            '<circle cx="60" cy="38" r="11" fill="#a6714a" opacity="0.8"/><circle cx="60" cy="40" r="8.5" fill="#f1d3b8"/>' +
            '<polygon points="' + starPts(60, 66, 6, 2.4, 5, 0) + '" fill="#d4af55"/>') +
          ink('<ellipse cx="60" cy="24" rx="10" ry="3"/><path d="M50 50 H70 L86 108 Q60 114 34 108 Z"/><path d="M52 56 Q56 64 58 66 M68 56 Q64 64 62 66"/>' +
            '<circle cx="57" cy="40" r="1" class="dot"/><circle cx="63" cy="40" r="1" class="dot"/><path d="M58 44 Q60 45.5 62 44"/>') + '</g></svg>';
      case 'wcswan':
        return '<svg class="dwcc-art dwcc-wc dwcc-wcswan" viewBox="4 28 112 76" width="164" height="111" aria-hidden="true">' +
          wc('<ellipse cx="60" cy="90" rx="56" ry="12" fill="#b9cbdc" opacity="0.75"/>' +
            '<path d="M8 84 L10 60 M14 84 L16 66 M108 84 L104 62 M112 84 L112 66" stroke="#7a5a3e" stroke-width="2.4" opacity="0.7"/>') +
          '<g class="glide">' +
          wc('<path d="M34 82 Q30 64 52 64 Q66 62 76 70 Q88 66 96 74 Q92 86 72 88 H44 Q34 88 34 82 Z" fill="#efeae4" opacity="0.95"/>' +
            '<path d="M46 70 Q60 62 78 72 Q66 80 50 78 Z" fill="#cfd8de" opacity="0.8"/>' +
            '<path d="M40 76 Q30 60 34 46 Q38 36 46 40" stroke="#efeae4" stroke-width="7" stroke-linecap="round" fill="none"/>' +
            '<path d="M46 40 L54 44 L46 46 Z" fill="#f2a541"/>') +
          ink('<path d="M34 82 Q30 64 52 64 Q66 62 76 70 Q88 66 96 74 Q92 86 72 88 H44 Q34 88 34 82 Z"/><circle cx="44" cy="41" r="1.3" class="dot"/>' +
            '<path d="M30 94 Q40 92 50 94 M60 96 Q72 94 84 96"/>') + '</g></svg>';
      case 'wcberries':
        h = '<svg class="dwcc-art dwcc-wc dwcc-wcberries" viewBox="4 8 112 100" width="146" height="130" aria-hidden="true"><g class="sway">' +
          wc('<path d="M10 100 Q50 70 108 20" stroke="#7a5a3e" stroke-width="4" fill="none" opacity="0.85"/>' +
            '<path d="M40 76 Q34 60 38 50 M66 54 Q74 42 70 30 M84 40 Q96 40 100 32" stroke="#7a5a3e" stroke-width="2.4" fill="none" opacity="0.8"/>' +
            '<path d="M14 95 Q50 66 104 20" stroke="#dde7ef" stroke-width="3" fill="none" opacity="0.9"/>');
        var bl = '';
        [[38, 50], [42, 56], [34, 56], [70, 30], [74, 36], [66, 34], [100, 32], [94, 36], [104, 38], [56, 66], [60, 60], [86, 46], [26, 86], [22, 80]].forEach(function (b) {
          bl += '<circle cx="' + b[0] + '" cy="' + b[1] + '" r="3.8" fill="#c8102e" opacity="0.88"/>';
        });
        h += wc(bl);
        [[38, 50, 0], [70, 30, 0.6], [100, 32, 1.2], [56, 66, 1.8]].forEach(function (p) { h += '<circle class="gleam" cx="' + (p[0] - 1) + '" cy="' + (p[1] - 1.4) + '" r="1.2" style="animation-delay:' + p[2] + 's"/>'; });
        return h + '</g></svg>';
      case 'wcmoonstars':
        h = '<svg class="dwcc-art dwcc-wc dwcc-wcmoon" viewBox="10 4 100 112" width="126" height="141" aria-hidden="true"><g class="sway">' +
          wc('<path d="M62 14 A36 36 0 1 0 62 86 A46 46 0 0 1 62 14 Z" fill="#f2d27a" opacity="0.9"/>') +
          ink('<path d="M62 14 A36 36 0 1 0 62 86 A46 46 0 0 1 62 14 Z"/><circle cx="40" cy="52" r="1.3" class="dot"/><path d="M36 60 Q40 63 44 60"/>');
        [[52, 86, 104, '#e7a9bf', 0], [70, 74, 100, '#d4af55', 0.6], [84, 58, 90, '#b9a7e0', 1.2]].forEach(function (s) {
          h += '<g class="dangle" style="transform-origin:' + s[0] + 'px ' + s[1] + 'px;animation-delay:-' + s[4] + 's">' + ink('<path d="M' + s[0] + ' ' + s[1] + ' V' + (s[2] - 7) + '"/>') +
            wc('<polygon points="' + starPts(s[0], s[2], 7, 3, 5, 0) + '" fill="' + s[3] + '" opacity="0.95"/>') + '</g>';
        });
        return h + '</g></svg>';
      case 'wcheartwreath':
        h = '<svg class="dwcc-art dwcc-wc dwcc-wchwreath" viewBox="6 6 108 108" width="138" height="138" aria-hidden="true"><g class="ring">';
        var hl = '', hb = '', N = 30, t, x0, y0, x1, y1, ag;
        for (i = 0; i < N; i++) {
          t = i * 2 * Math.PI / N;
          x0 = 60 + 2.5 * 16 * Math.pow(Math.sin(t), 3);
          y0 = 56 - 2.5 * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
          x1 = 60 + 2.5 * 16 * Math.pow(Math.sin(t + 0.05), 3);
          y1 = 56 - 2.5 * (13 * Math.cos(t + 0.05) - 5 * Math.cos(2 * (t + 0.05)) - 2 * Math.cos(3 * (t + 0.05)) - Math.cos(4 * (t + 0.05)));
          ag = Math.atan2(y1 - y0, x1 - x0) * 180 / Math.PI + (i % 2 ? 35 : -35);
          hl += '<ellipse cx="' + x0.toFixed(1) + '" cy="' + y0.toFixed(1) + '" rx="8" ry="4" fill="' + ['#2f7d4f', '#5f9e5c', '#3d8a55'][i % 3] + '" opacity="0.85" transform="rotate(' + ag.toFixed(0) + ' ' + x0.toFixed(1) + ' ' + y0.toFixed(1) + ')"/>';
          if (i % 5 === 2) hb += '<circle cx="' + x0.toFixed(1) + '" cy="' + y0.toFixed(1) + '" r="3.4" fill="#c8102e" opacity="0.9"/>';
        }
        h += wc(hl + hb) + '</g>' +
          wc('<path d="M60 36 Q46 24 46 34 Q46 44 60 36 Q74 24 74 34 Q74 44 60 36 Z" fill="#e08aa0" opacity="0.95"/>') +
          ink('<path d="M60 36 Q46 24 46 34 Q46 44 60 36 Q74 24 74 34 Q74 44 60 36 Z"/>');
        return h + '</svg>';
      case 'vancat':
        return '<svg class="dwcc-art dwcc-pet dwcc-vancat" viewBox="14 14 100 112" width="124" height="139" aria-hidden="true">' +
          catFront({ fur: '#ffffff', dark: '#e5ddd3', cream: '#ffffff', eye: '#4fa3d1', ear: '#f4b7a0', earc: '#e8964a', whisker: '#c9c1b5', tail: '#e8964a',
            under: '<path d="M60 36 Q78 36 82 52 Q72 46 64 48 Q62 42 60 36 Z M60 36 Q42 36 38 52 Q48 46 56 48 Q58 42 60 36 Z" fill="#e8964a"/>',
            front: '<rect x="66" y="106" width="16" height="14" rx="3" fill="#f08aa0"/><rect x="66" y="110" width="16" height="6" fill="#d65f82"/>' +
              '<path class="ribbon" d="M82 112 Q96 104 92 92 Q88 82 100 76 Q110 72 108 62"/>' }) + '</svg>';
      case 'cavalier':
        return '<svg class="dwcc-art dwcc-pet" viewBox="16 14 90 112" width="118" height="147" aria-hidden="true">' +
          dogFront({ fur: '#ffffff', ear: '#b5602f', muzzle: '#ffffff', chest: '#ffffff', paw: '#ffffff', tongue: true, tail: '#b5602f',
            patch: '<circle cx="50" cy="52" r="8" fill="#b5602f"/><circle cx="70" cy="52" r="8" fill="#b5602f"/><path d="M42 46 Q60 30 78 46 Q72 40 60 44 Q48 40 42 46 Z" fill="#b5602f"/>',
            top: '<ellipse cx="46" cy="38" rx="6" ry="3" fill="#2f7d4f" transform="rotate(-30 46 38)"/><ellipse cx="54" cy="34" rx="6" ry="3" fill="#5f9e5c" transform="rotate(-12 54 34)"/>' +
              '<ellipse cx="66" cy="34" rx="6" ry="3" fill="#2f7d4f" transform="rotate(12 66 34)"/><ellipse cx="74" cy="38" rx="6" ry="3" fill="#5f9e5c" transform="rotate(30 74 38)"/>' +
              '<circle cx="60" cy="33" r="2.8" fill="#d7263d"/><circle cx="50" cy="35" r="2.2" fill="#d7263d"/><circle cx="70" cy="35" r="2.2" fill="#d7263d"/>' }) +
          '<polygon class="tw" points="' + starPts(26, 30, 5, 1.4, 4, 0) + '"/><polygon class="tw" points="' + starPts(98, 66, 4, 1.2, 4, 0) + '" style="animation-delay:1.2s"/></svg>';
      case 'locket':
        h = '<svg class="dwcc-art dwcc-locket" viewBox="10 0 100 118" width="118" height="139" aria-hidden="true">' +
          '<path class="chain" d="M24 4 Q60 60 96 4"/><circle class="ring" cx="60" cy="38" r="4"/>' +
          '<path class="inside" d="' + heartPath(60, 70, 26) + '"/><path class="pink" d="' + heartPath(60, 70, 10) + '"/>' +
          '<g class="door"><path class="gold" d="' + heartPath(60, 70, 26) + '"/><path class="engrave" d="' + heartPath(60, 70, 18) + '"/></g>';
        [[22, 50, 0], [98, 46, 0.7], [96, 100, 1.4], [24, 98, 2.1]].forEach(function (p) {
          h += '<polygon class="tw" points="' + starPts(p[0], p[1], 4.5, 1.3, 4, 0) + '" style="animation-delay:' + p[2] + 's"/>';
        });
        return h + '</svg>';
      case 'fairydoor':
        h = '<svg class="dwcc-art dwcc-fdoor" viewBox="8 4 104 110" width="126" height="133" aria-hidden="true">' +
          '<path class="trunk" d="M24 112 Q30 80 32 4 H88 Q90 80 96 112 Z"/><path class="bark" d="M40 10 Q42 40 38 70 M80 14 Q78 44 82 74 M60 6 V30"/>' +
          '<path class="door" d="M46 110 V78 Q46 62 60 62 Q74 62 74 78 V110 Z"/><path class="plank" d="M53 66 V110 M60 62 V110 M67 66 V110"/>' +
          '<circle class="knob" cx="70" cy="90" r="2"/><circle class="win" cx="60" cy="50" r="6"/><path class="pane" d="M54 50 H66 M60 44 V56"/>' +
          '<ellipse class="cap" cx="30" cy="104" rx="10" ry="6"/><rect class="stem" x="27" y="104" width="6" height="8"/><ellipse class="cap" cx="90" cy="102" rx="8" ry="5"/><rect class="stem" x="88" y="102" width="4" height="10"/>' +
          '<circle class="spot" cx="27" cy="102" r="1.6"/><circle class="spot" cx="33" cy="101" r="1.4"/><circle class="spot" cx="90" cy="100" r="1.4"/>';
        [[44, 70, 0], [76, 72, 0.6], [56, 58, 1.2], [70, 54, 1.8], [50, 86, 2.4], [80, 90, 0.9]].forEach(function (p) {
          h += '<circle class="dust" cx="' + p[0] + '" cy="' + p[1] + '" r="1.6" style="animation-delay:' + p[2] + 's"/>';
        });
        return h + '</svg>';
      case 'stargarland':
        h = '<svg class="dwcc-art dwcc-garland" viewBox="0 0 130 100" width="156" height="120" aria-hidden="true"><path class="cord" d="M2 14 Q65 50 128 14"/>';
        [[18, 22, 'g'], [40, 32, 'p'], [65, 36, 'w'], [90, 32, 'g'], [112, 22, 'p']].forEach(function (s, k) {
          var len = 22 + (k % 2) * 14;
          h += '<g class="dangle" style="transform-origin:' + s[0] + 'px ' + s[1] + 'px;animation-delay:-' + (k * 0.5) + 's"><line class="string" x1="' + s[0] + '" y1="' + s[1] + '" x2="' + s[0] + '" y2="' + (s[1] + len) + '"/>' +
            '<polygon class="pst ' + s[2] + '" points="' + starPts(s[0], s[1] + len + 8, 10, 4.2, 5, 0) + '"/></g>';
        });
        return h + '</svg>';
      case 'wcrobinpost':
        return '<svg class="dwcc-art dwcc-wc dwcc-wcrpost" viewBox="12 14 96 100" width="128" height="133" aria-hidden="true">' +
          wc('<rect x="12" y="72" width="96" height="5" fill="#a68a6a" opacity="0.7"/><rect x="12" y="90" width="96" height="5" fill="#a68a6a" opacity="0.7"/>' +
            '<rect x="52" y="58" width="16" height="52" fill="#8a6a4a" opacity="0.85"/><ellipse cx="60" cy="58" rx="11" ry="4" fill="#dde7ef" opacity="0.95"/>' +
            '<path d="M12 72 H108" stroke="#dde7ef" stroke-width="2" opacity="0.9"/><path d="M8 110 Q60 102 112 110 V114 H8 Z" fill="#c9d9e6" opacity="0.8"/>') +
          '<g class="hop">' +
          wc('<path d="M48 50 L36 44 L40 54 Z" fill="#7a5a3e" opacity="0.8"/><ellipse cx="58" cy="46" rx="13" ry="10" fill="#a6714a" opacity="0.8"/>' +
            '<ellipse cx="63" cy="49" rx="8" ry="7" fill="#e2552f" opacity="0.88"/><circle cx="68" cy="38" r="7" fill="#a6714a" opacity="0.82"/><circle cx="70" cy="41" r="4" fill="#e2552f" opacity="0.85"/>') +
          ink('<circle cx="70" cy="36" r="1.2" class="dot"/><path d="M75 38 L80 39 L75 40"/><path d="M56 55 V58 M62 55 V58"/>') + '</g></svg>';
      case 'wcwindow':
        return '<svg class="dwcc-art dwcc-wc dwcc-wcwindow" viewBox="14 6 92 106" width="118" height="136" aria-hidden="true">' +
          wc('<rect x="26" y="14" width="68" height="74" fill="#c9dcec" opacity="0.75"/><path d="M26 70 Q40 62 60 70 Q80 78 94 68 V88 H26 Z" fill="#eef3f7" opacity="0.9"/>' +
            '<path d="M20 10 Q30 50 24 92 H34 Q40 50 32 10 Z M100 10 Q90 50 96 92 H86 Q80 50 88 10 Z" fill="#b9a7e0" opacity="0.7"/>' +
            '<rect x="18" y="92" width="84" height="8" fill="#a6714a" opacity="0.85"/><rect x="55" y="72" width="10" height="20" fill="#fffaf0" opacity="0.95"/>') +
          '<circle class="halo" cx="60" cy="68" r="18"/>' + flameSvg(60, 72, 0) +
          ink('<rect x="26" y="14" width="68" height="74"/><path d="M60 14 V88 M26 50 H94"/><path d="M32 22 l4 4 M84 24 l-3 3 M40 60 l3 -3"/>') + '</svg>';
      case 'wcsnowdrops':
        h = '<svg class="dwcc-art dwcc-wc dwcc-wcdrops" viewBox="14 10 92 100" width="124" height="135" aria-hidden="true"><g class="sway">' +
          wc('<path d="M14 104 Q60 92 106 104 V110 H14 Z" fill="#dde7ef" opacity="0.95"/>' +
            '<path d="M44 104 Q42 70 54 46 M62 104 Q64 66 74 40 M78 104 Q82 78 92 60" stroke="#5f8a4f" stroke-width="2.6" fill="none" opacity="0.85"/>' +
            '<path d="M38 104 Q34 84 40 72 M84 104 Q88 88 84 76 M56 104 Q52 86 58 78" stroke="#7fae6a" stroke-width="4" fill="none" opacity="0.7"/>');
        [[54, 46, 0], [74, 40, 1], [92, 60, 2]].forEach(function (f) {
          var x = f[0], y = f[1];
          h += wc('<path d="M' + x + ' ' + y + ' Q' + (x - 9) + ' ' + (y + 8) + ' ' + (x - 4) + ' ' + (y + 20) + ' Q' + x + ' ' + (y + 16) + ' ' + (x + 4) + ' ' + (y + 20) + ' Q' + (x + 9) + ' ' + (y + 8) + ' ' + x + ' ' + y + ' Z" fill="#f6f4ef"/>' +
            '<ellipse cx="' + x + '" cy="' + (y + 15) + '" rx="2.6" ry="2" fill="#7fae6a"/>') +
            ink('<path d="M' + x + ' ' + y + ' Q' + (x - 9) + ' ' + (y + 8) + ' ' + (x - 4) + ' ' + (y + 20) + ' Q' + x + ' ' + (y + 16) + ' ' + (x + 4) + ' ' + (y + 20) + ' Q' + (x + 9) + ' ' + (y + 8) + ' ' + x + ' ' + y + ' Z"/>');
        });
        return h + '</g></svg>';
      case 'wcstarhill':
        h = '<svg class="dwcc-art dwcc-wc dwcc-wcstarhill" viewBox="0 8 130 100" width="156" height="120" aria-hidden="true">' +
          '<circle class="halo" cx="70" cy="34" r="22"/>' +
          wc('<polygon points="' + starPts(70, 34, 13, 4.6, 8, 0) + '" fill="#f2d27a" opacity="0.95"/>' +
            '<path d="M4 86 Q40 62 76 80 Q104 68 126 80 Q118 104 65 106 Q12 104 4 86 Z" fill="#dfe8f0" opacity="0.95"/><path d="M14 98 Q50 84 116 94 Q100 106 65 106 Q26 106 14 98 Z" fill="#c9d9e6" opacity="0.9"/>' +
            '<polygon points="20,70 27,86 13,86" fill="#2f6b48" opacity="0.9"/><polygon points="110,66 117,80 103,80" fill="#2f6b48" opacity="0.9"/>');
        [[20, 22, 0], [40, 40, 0.8], [104, 24, 1.6], [118, 46, 2.2]].forEach(function (p) {
          h += '<circle class="st" cx="' + p[0] + '" cy="' + p[1] + '" r="1.3" style="animation-delay:' + p[2] + 's"/>';
        });
        return h + '</svg>';
      case 'wcbench':
        return '<svg class="dwcc-art dwcc-wc dwcc-wcbench" viewBox="6 8 112 100" width="148" height="132" aria-hidden="true">' +
          '<circle class="halo" cx="96" cy="28" r="14"/>' +
          ink('<path d="M24 100 Q22 60 30 30 M30 52 Q18 40 14 26 M28 40 Q38 28 46 20 M26 70 Q14 64 10 54" stroke-width="1.6"/>') +
          wc('<path d="M6 100 Q60 92 118 100 V108 H6 Z" fill="#dde7ef" opacity="0.95"/>' +
            '<rect x="40" y="70" width="48" height="5" fill="#7a5a3e" opacity="0.85"/><rect x="40" y="60" width="48" height="4" fill="#7a5a3e" opacity="0.85"/><rect x="40" y="52" width="48" height="4" fill="#7a5a3e" opacity="0.85"/>' +
            '<path d="M40 52 H88" stroke="#eef3f7" stroke-width="2.4" opacity="0.95"/><path d="M40 70 H88" stroke="#eef3f7" stroke-width="2.4" opacity="0.95"/>' +
            '<rect x="94" y="30" width="4" height="70" fill="#2b2b2b" opacity="0.8"/><path d="M90 30 L96 20 L102 30 Z" fill="#2b2b2b" opacity="0.8"/><rect x="92" y="24" width="8" height="6" fill="#f6e3a8"/>') +
          ink('<path d="M44 75 V96 M84 75 V96 M42 52 V75 M86 52 V75"/>') + '</svg>';
      case 'firecat':
        h = '<svg class="dwcc-art dwcc-firecat" viewBox="8 8 108 104" width="136" height="131" aria-hidden="true">' +
          '<rect class="mantel" x="14" y="16" width="96" height="10" rx="2"/><rect class="surround" x="20" y="26" width="84" height="58"/>' +
          '<path class="hearth" d="M36 84 V52 Q36 40 62 40 Q88 40 88 52 V84 Z"/><circle class="glow" cx="62" cy="72" r="20"/>';
        [[52, 80, 0], [62, 80, 1], [72, 80, 2]].forEach(function (f) { h += flameSvg(f[0], f[1], f[2]); });
        h += '<path class="log" d="M46 82 H78"/><rect class="rug" x="10" y="92" width="104" height="14" rx="7"/>' +
          '<g class="breathe"><path class="cfur" d="M86 98 Q104 100 104 88 Q102 96 92 94 Z"/><ellipse class="cfur" cx="66" cy="94" rx="24" ry="10"/>' +
          '<circle class="cfur" cx="44" cy="90" r="9"/><polygon class="cfur" points="37,84 38,74 44,82"/><polygon class="cfur" points="49,82 52,74 53,84"/>' +
          '<path class="lid" d="M39 90 q2 1.6 4 0 M46 90 q2 1.6 4 0"/><ellipse class="cwhite" cx="60" cy="100" rx="10" ry="3"/></g>';
        return h + '</svg>';
      case 'restdog':
        return '<svg class="dwcc-art dwcc-restdog" viewBox="4 40 116 66" width="164" height="93" aria-hidden="true">' +
          '<rect class="blanket" x="6" y="88" width="112" height="14" rx="4"/><path class="check" d="M6 95 H118 M26 88 V102 M50 88 V102 M74 88 V102 M98 88 V102"/>' +
          '<path class="tail" d="M96 84 Q112 76 114 66"/>' +
          '<ellipse class="liver" cx="74" cy="80" rx="26" ry="11"/><ellipse class="white" cx="66" cy="84" rx="14" ry="6"/>' +
          '<ellipse class="white" cx="34" cy="90" rx="14" ry="4"/>' +
          '<ellipse class="liver" cx="34" cy="74" rx="13" ry="11"/><path class="white" d="M30 64 Q34 62 38 64 L40 82 H26 Z"/>' +
          '<ellipse class="ear" cx="46" cy="80" rx="7" ry="13" transform="rotate(-20 46 80)"/>' +
          '<ellipse class="white" cx="24" cy="82" rx="9" ry="6"/><ellipse class="nose" cx="17" cy="80" rx="3" ry="2.4"/>' +
          '<circle class="eye" cx="30" cy="72" r="2"/><path class="brow" d="M27 68 Q30 66 33 68"/></svg>';
      case 'skylanterns':
        h = '<svg class="dwcc-art dwcc-lanterns" viewBox="0 0 130 116" width="150" height="134" aria-hidden="true">';
        [[18, 24, 0], [110, 18, 0.7], [104, 70, 1.4], [16, 80, 2.1], [64, 12, 1]].forEach(function (p) {
          h += '<polygon class="tw" points="' + starPts(p[0], p[1], 3.6, 1, 4, 0) + '" style="animation-delay:' + p[2] + 's"/>';
        });
        [[42, 70, 1, 0], [78, 56, 0.8, 1.6], [60, 92, 0.65, 3.2]].forEach(function (l) {
          var x = l[0], y = l[1], s = l[2];
          h += '<g class="lrise" style="animation-delay:-' + l[3] + 's"><g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' +
            '<circle class="lglow" cx="0" cy="0" r="22"/><path class="paper" d="M-11 -16 H11 L14 14 Q0 18 -14 14 Z"/>' +
            '<path class="fold" d="M-4 -16 L-5 15 M4 -16 L5 15"/><ellipse class="flamey" cx="0" cy="14" rx="3" ry="4"/></g></g>';
        });
        return h + '</svg>';
      case 'memorybauble':
        h = '<svg class="dwcc-art dwcc-mbauble" viewBox="16 0 88 120" width="112" height="153" aria-hidden="true"><g class="hang">' +
          '<line class="cord" x1="60" y1="0" x2="60" y2="34"/><rect class="cap" x="53" y="32" width="14" height="9" rx="1.5"/>' +
          '<circle class="glass" cx="60" cy="76" r="34"/>' +
          '<g class="feather"><path class="vane" d="M48 96 Q44 70 66 52 Q76 48 74 58 Q70 80 48 96 Z"/><path class="shaft" d="M44 102 Q56 78 72 54"/>' +
          '<path class="barbs" d="M52 86 L62 82 M56 78 L66 74 M60 70 L69 66 M54 82 L50 76 M58 74 L55 68"/></g>' +
          '<path class="shine" d="M38 62 Q40 50 50 46"/></g>';
        [[24, 40, 0], [98, 50, 0.8], [96, 106, 1.6], [24, 104, 2.2]].forEach(function (p) {
          h += '<polygon class="tw" points="' + starPts(p[0], p[1], 4.5, 1.3, 4, 0) + '" style="animation-delay:' + p[2] + 's"/>';
        });
        return h + '</svg>';
      case 'wrappedheart':
        return '<svg class="dwcc-art dwcc-wheart" viewBox="10 10 100 100" width="132" height="132" aria-hidden="true"><g class="beat">' +
          '<path class="heart" d="' + heartPath(60, 62, 36) + '"/>' +
          '<path class="scarf" d="M24 52 Q60 68 96 52 L98 66 Q60 82 22 66 Z"/>' +
          '<path class="knit" d="M30 58 l3 4 M38 61 l3 4 M46 63 l3 4 M54 64 l3 4 M62 64 l3 4 M70 63 l3 4 M78 61 l3 4 M86 58 l3 4"/>' +
          '<path class="scarf" d="M80 64 L90 96 L80 98 L72 68 Z"/><path class="fringe" d="M81 97 V104 M84 96.5 V103.5 M87 96 V103"/>' +
          '</g></svg>';
      case 'wcflyingbird':
        return '<svg class="dwcc-art dwcc-wc dwcc-wcfly" viewBox="0 10 130 96" width="156" height="115" aria-hidden="true">' +
          wc('<path d="M2 96 Q40 80 70 88" stroke="#7a5a3e" stroke-width="4" fill="none" opacity="0.85"/><path d="M6 92 Q38 78 66 85" stroke="#dde7ef" stroke-width="2.4" fill="none" opacity="0.9"/>') +
          '<g class="fly">' +
          '<g class="wing u">' + wc('<path d="M76 46 Q70 22 90 14 Q88 34 82 48 Z" fill="#4f86c6" opacity="0.85"/>') + '</g>' +
          wc('<ellipse cx="82" cy="52" rx="14" ry="9" fill="#f2d27a" opacity="0.9"/><path d="M68 52 L56 48 L60 56 Z" fill="#4f86c6" opacity="0.85"/>' +
            '<circle cx="94" cy="46" r="7" fill="#4f86c6" opacity="0.85"/><ellipse cx="95" cy="48" rx="4" ry="3" fill="#f6f4ef"/>') +
          ink('<circle cx="96" cy="45" r="1.2" class="dot"/><path d="M101 46 L105 47 L101 48"/>') +
          '<g class="wing d">' + wc('<path d="M80 54 Q72 72 86 80 Q90 66 88 54 Z" fill="#3a6ea8" opacity="0.8"/>') + '</g></g></svg>';
      case 'wcdoorwreath':
        return '<svg class="dwcc-art dwcc-wc dwcc-wcdoor" viewBox="14 4 92 112" width="114" height="139" aria-hidden="true">' +
          wc('<rect x="20" y="8" width="80" height="98" fill="#efe3cf" opacity="0.9"/><rect x="36" y="18" width="48" height="86" fill="#2f7d82" opacity="0.88"/>' +
            '<rect x="28" y="104" width="64" height="8" fill="#b8b0a6" opacity="0.9"/><path d="M14 112 Q60 106 106 112" stroke="#dde7ef" stroke-width="4" opacity="0.9"/>') +
          '<g class="ring">' + wc((function () { var o = '', k; for (k = 0; k < 16; k++) { o += '<ellipse cx="60" cy="38" rx="4" ry="8" fill="' + (k % 2 ? '#2f7d4f' : '#5f9e5c') + '" opacity="0.85" transform="rotate(' + (k * 22.5) + ' 60 52) rotate(' + (k % 2 ? 25 : -25) + ' 60 38)"/>'; } return o; })() +
            '<circle cx="52" cy="42" r="2.6" fill="#c8102e"/><circle cx="70" cy="46" r="2.6" fill="#c8102e"/><circle cx="56" cy="64" r="2.6" fill="#c8102e"/>' +
            '<path d="M60 66 Q52 60 53 66 Q54 70 60 66 Q68 60 67 66 Q66 70 60 66 Z" fill="#c8102e" opacity="0.9"/>') + '</g>' +
          ink('<rect x="36" y="18" width="48" height="86"/><rect x="42" y="74" width="16" height="24"/><rect x="62" y="74" width="16" height="24"/><circle cx="78" cy="66" r="2" class="dot"/>') + '</svg>';
      case 'wctreeforone':
        return '<svg class="dwcc-art dwcc-wc dwcc-wctree1" viewBox="22 6 76 106" width="104" height="145" aria-hidden="true">' +
          wc('<polygon points="60,20 78,48 42,48" fill="#2f7d4f" opacity="0.85"/><polygon points="60,36 84,70 36,70" fill="#3d8a55" opacity="0.85"/>' +
            '<path d="M48 70 H72 L68 90 H52 Z" fill="#c8102e" opacity="0.85"/>' +
            '<circle cx="54" cy="44" r="2.6" fill="#f2d27a"/><circle cx="66" cy="58" r="2.6" fill="#e08aa0"/><circle cx="50" cy="62" r="2.6" fill="#f2d27a"/>' +
            '<rect x="70" y="86" width="22" height="18" fill="#d4af55" opacity="0.85"/><rect x="79" y="86" width="4" height="18" fill="#c8102e" opacity="0.85"/>' +
            '<path d="M28 104 H96" stroke="#a6714a" stroke-width="4" opacity="0.85"/>') +
          ink('<path d="M44 56 Q60 62 76 54"/><path d="M92 92 L100 98 L96 104 L88 98 Z"/><text x="94" y="101.5" class="tag">ME</text>') +
          '<polygon class="topstar" points="' + starPts(60, 18, 7, 3, 5, 0) + '"/></svg>';
      case 'wcopenroad':
        h = '<svg class="dwcc-art dwcc-wc dwcc-wcroad" viewBox="0 10 130 96" width="156" height="115" aria-hidden="true">' +
          '<circle class="sun" cx="70" cy="52" r="14"/>' +
          wc('<path d="M0 60 Q40 48 70 58 Q100 48 130 56 V106 H0 Z" fill="#dfe8f0" opacity="0.95"/>' +
            '<path d="M66 58 Q60 70 50 80 Q36 94 20 106 H76 Q72 92 74 80 Q76 68 72 58 Z" fill="#b8b0a6" opacity="0.8"/>' +
            pine(26, 70, 22, 14) + pine(110, 68, 26, 16) + pine(96, 76, 18, 12)) +
          ink('<path d="M69 62 V66 M66 74 L64 80 M58 88 L54 96"/>');
        return h + '</svg>';
      case 'wcreadingnook':
        h = '<svg class="dwcc-art dwcc-wc dwcc-wcnook" viewBox="6 10 112 100" width="146" height="130" aria-hidden="true">';
        [96, 104].forEach(function (x, k) { h += '<path class="steam" d="M' + x + ' 54 q-4 -5 0 -10 q4 -5 0 -10" style="animation-delay:' + (k * 0.9) + 's"/>'; });
        h += wc('<path d="M20 96 V48 Q20 32 40 32 H64 Q84 32 84 48 V96 Z" fill="#b05a7a" opacity="0.8"/>' +
          '<rect x="12" y="62" width="18" height="34" rx="7" fill="#8c3f5e" opacity="0.85"/><rect x="74" y="62" width="18" height="34" rx="7" fill="#8c3f5e" opacity="0.85"/>' +
          '<rect x="26" y="72" width="52" height="14" rx="4" fill="#c97a96" opacity="0.85"/>' +
          '<path d="M30 46 Q46 60 40 90 L66 92 Q58 60 70 44 Z" fill="#e8dcc8" opacity="0.9"/>' +
          '<rect x="88" y="60" width="24" height="40" fill="#a6714a" opacity="0.85"/><rect x="94" y="54" width="12" height="10" fill="#efe3cf" opacity="0.95"/>' +
          '<path d="M44 66 L56 60 L68 66 L56 70 Z" fill="#2f6b8a" opacity="0.85"/>') +
          ink('<path d="M20 96 V48 Q20 32 40 32 H64 Q84 32 84 48 V96"/><path d="M56 60 V70"/><path d="M36 52 H38 M34 60 H40 M38 70 H44"/>');
        return h + '</svg>';
      case 'sofacat':
        return '<svg class="dwcc-art dwcc-sofacat" viewBox="4 30 116 76" width="164" height="107" aria-hidden="true">' +
          '<rect class="sofa" x="10" y="50" width="104" height="26" rx="8"/><rect class="arm" x="4" y="58" width="16" height="36" rx="7"/><rect class="arm" x="104" y="58" width="16" height="36" rx="7"/>' +
          '<rect class="seat" x="16" y="74" width="92" height="18" rx="5"/><rect class="leg" x="18" y="92" width="6" height="8"/><rect class="leg" x="100" y="92" width="6" height="8"/>' +
          '<g class="stretch"><path class="tail" d="M98 74 Q112 70 110 60"/><ellipse class="cfur" cx="64" cy="70" rx="34" ry="9"/><ellipse class="cbelly" cx="62" cy="68" rx="20" ry="5"/>' +
          '<path class="paws" d="M46 64 L42 52 M56 62 L58 50 M80 64 L86 54 M88 66 L96 58"/>' +
          '<circle class="cfur" cx="30" cy="68" r="10"/><polygon class="cfur" points="22,62 18,52 28,59"/><polygon class="cfur" points="30,58 34,48 37,60"/>' +
          '<path class="lid" d="M24 68 q2 1.6 4 0 M32 66 q2 1.6 4 0"/><path class="smug" d="M27 73 Q30 75 33 73"/></g>' +
          '<g transform="rotate(20 68 46)"><rect class="remote" x="62" y="38" width="8" height="18" rx="2"/><circle class="rbtn" cx="66" cy="42" r="1.4"/></g></svg>';
      case 'shibadrum':
        return '<svg class="dwcc-art dwcc-pet" viewBox="16 14 96 112" width="122" height="142" aria-hidden="true">' +
          dogFront({ fur: '#e0904a', ear: '#c97a36', ears: 'up', muzzle: '#fff3e3', chest: '#fff3e3', paw: '#fff3e3', tail: '#e0904a',
            face: '<ellipse cx="50" cy="60" rx="5" ry="3.5" fill="#fff3e3"/><ellipse cx="70" cy="60" rx="5" ry="3.5" fill="#fff3e3"/>',
            top: '<g transform="rotate(-10 62 72)"><ellipse cx="78" cy="72" rx="16" ry="9" fill="#c9803e"/><ellipse cx="74" cy="69" rx="9" ry="3.5" fill="#e8aa66" opacity="0.7"/>' +
              '<path d="M62 72 H46" stroke="#f4e6cf" stroke-width="5" stroke-linecap="round"/><circle cx="44" cy="70" r="3.4" fill="#f4e6cf"/><circle cx="44" cy="75" r="3.4" fill="#f4e6cf"/></g>' }) +
          '<polygon class="tw" points="' + starPts(26, 30, 5, 1.4, 4, 0) + '"/><polygon class="tw" points="' + starPts(102, 40, 4, 1.2, 4, 0) + '" style="animation-delay:1.2s"/></svg>';
      case 'suitcase':
        return '<svg class="dwcc-art dwcc-suitcase" viewBox="8 4 104 112" width="124" height="134" aria-hidden="true">' +
          '<g class="plane"><path d="M0 0 L14 -3 L18 -9 L21 -9 L19 -2 L28 -1 Q31 0 28 1 L19 2 L21 9 L18 9 L14 3 L0 0 Z"/></g>' +
          '<path class="handle" d="M48 40 V30 Q48 24 54 24 H66 Q72 24 72 30 V40"/>' +
          '<rect class="case" x="26" y="40" width="68" height="62" rx="8"/><path class="rib" d="M42 40 V102 M78 40 V102"/>' +
          '<circle class="stick s0" cx="52" cy="58" r="8"/><rect class="stick s1" x="60" y="70" width="18" height="11" rx="2" transform="rotate(-10 69 75)"/>' +
          '<polygon class="stick s2" points="' + starPts(40, 84, 8, 3.6, 5, 0) + '"/><circle class="stick s3" cx="84" cy="52" r="5"/>' +
          '<circle class="wheel" cx="36" cy="106" r="4"/><circle class="wheel" cx="84" cy="106" r="4"/></svg>';
      case 'karaoke':
        h = '<svg class="dwcc-art dwcc-karaoke" viewBox="10 4 100 112" width="122" height="137" aria-hidden="true">' +
          '<path class="beam" d="M60 4 L28 110 H92 Z"/><g class="tilt">' +
          '<rect class="handle" x="54" y="58" width="12" height="46" rx="5"/><rect class="band" x="52" y="56" width="16" height="7" rx="2"/>' +
          '<circle class="head" cx="60" cy="40" r="18"/><path class="mesh" d="M46 34 H74 M44 40 H76 M46 46 H74 M54 24 V56 M60 22 V58 M66 24 V56"/></g>';
        [[88, 40, 0], [96, 62, 0.8], [26, 50, 1.6]].forEach(function (n) {
          h += '<g class="note" style="animation-delay:' + n[2] + 's"><ellipse cx="' + n[0] + '" cy="' + n[1] + '" rx="4" ry="3" transform="rotate(-20 ' + n[0] + ' ' + n[1] + ')"/><path d="M' + (n[0] + 3.5) + ' ' + (n[1] - 1) + ' V' + (n[1] - 16) + ' L' + (n[0] + 9) + ' ' + (n[1] - 13) + '"/></g>';
        });
        return h + '</svg>';
      case 'bubblebath':
        h = '<svg class="dwcc-art dwcc-bath" viewBox="4 10 116 96" width="150" height="124" aria-hidden="true">';
        [[30, 46, 6, 0], [46, 38, 4, 0.8], [70, 34, 5, 1.6], [88, 44, 3.6, 2.4], [58, 28, 3, 1.2]].forEach(function (b) {
          h += '<circle class="bub" cx="' + b[0] + '" cy="' + b[1] + '" r="' + b[2] + '" style="animation-delay:' + b[3] + 's"/>';
        });
        h += '<path class="foam" d="M14 64 Q20 52 30 58 Q36 48 46 56 Q54 46 64 56 Q72 48 80 56 Q90 48 98 58 Q108 52 110 64 Z"/>' +
          '<path class="tub" d="M10 62 H114 V70 Q112 92 90 94 H34 Q12 92 10 70 Z"/><path class="rim" d="M8 62 H116"/>' +
          '<path class="foot" d="M28 94 L24 102 M96 94 L100 102"/>' +
          '<g class="duck"><ellipse cx="84" cy="56" rx="9" ry="6"/><circle cx="90" cy="49" r="5"/><path class="beak" d="M94 49 L99 50 L94 52 Z"/><circle class="deye" cx="91" cy="48" r="1"/></g>' +
          '<rect class="candle" x="104" y="44" width="6" height="18" rx="1"/>' + flameSvg(107, 44, 0);
        return h + '</svg>';
      case 'wcmarketstall':
        h = '<svg class="dwcc-art dwcc-wc dwcc-wcstall" viewBox="6 8 112 100" width="148" height="132" aria-hidden="true">' +
          wc('<path d="M6 100 Q60 92 118 100 V108 H6 Z" fill="#dde7ef" opacity="0.95"/>' +
            '<rect x="22" y="48" width="80" height="50" fill="#a6714a" opacity="0.85"/><path d="M14 50 L62 22 L110 50 Z" fill="#7a3b2e" opacity="0.85"/>' +
            '<path d="M16 48 L62 22 L108 48" stroke="#eef3f7" stroke-width="3.4" fill="none" opacity="0.95"/>' +
            '<rect x="30" y="60" width="64" height="22" fill="#f6e3a8" opacity="0.9"/><rect x="26" y="82" width="72" height="6" fill="#7a5a3e" opacity="0.9"/>' +
            '<rect x="34" y="70" width="10" height="12" fill="#c8102e" opacity="0.85"/><rect x="48" y="66" width="12" height="16" fill="#2f7d4f" opacity="0.85"/>' +
            '<circle cx="70" cy="76" r="6" fill="#e08aa0" opacity="0.85"/><rect x="80" y="68" width="10" height="14" fill="#2f6b8a" opacity="0.85"/>') +
          ink('<rect x="22" y="48" width="80" height="50"/><path d="M30 60 H94 M26 88 H98"/><path d="M14 50 Q38 58 62 50 Q86 58 110 50"/>');
        [[22, 53], [34, 56], [46, 57], [58, 56], [70, 56], [82, 57], [94, 55]].forEach(function (b, k) {
          h += '<circle class="bulb c' + (k % 4) + '" cx="' + b[0] + '" cy="' + b[1] + '" r="2" style="animation-delay:' + (k * 0.25).toFixed(2) + 's"/>';
        });
        return h + '</svg>';
      case 'wcparcels':
        return '<svg class="dwcc-art dwcc-wc dwcc-wcparcels" viewBox="10 10 100 100" width="132" height="132" aria-hidden="true">' +
          wc('<ellipse cx="60" cy="104" rx="46" ry="5" fill="#d9cdbb" opacity="0.7"/>' +
            '<rect x="22" y="66" width="48" height="36" fill="#c69c6d" opacity="0.88"/><rect x="66" y="74" width="34" height="28" fill="#b88a5a" opacity="0.88"/>' +
            '<rect x="34" y="34" width="40" height="32" fill="#d4ae80" opacity="0.88"/>' +
            '<rect x="40" y="76" width="16" height="10" fill="#fffaf0"/><circle cx="54" cy="50" r="5" fill="#c8102e" opacity="0.9"/>' +
            '<ellipse cx="80" cy="70" rx="7" ry="3" fill="#2f7d4f" transform="rotate(-20 80 70)"/><circle cx="85" cy="71" r="2.4" fill="#c8102e"/>') +
          ink('<rect x="22" y="66" width="48" height="36"/><rect x="66" y="74" width="34" height="28"/><rect x="34" y="34" width="40" height="32"/>' +
            '<path d="M54 34 V66 M34 50 H74 M83 74 V102 M66 88 H100 M46 66 V102"/><path d="M42 80 H54 M42 83 H50"/>' +
            '<path d="M54 34 Q46 26 48 32 Q50 36 54 34 Q62 26 60 32 Q58 36 54 34"/>') + '</svg>';
      case 'wcopensign':
        return '<svg class="dwcc-art dwcc-wc dwcc-wcsign" viewBox="10 0 100 100" width="138" height="138" aria-hidden="true">' +
          ink('<path d="M60 4 L36 40 M60 4 L84 40"/><circle cx="60" cy="4" r="2.4" class="dot"/>') +
          '<g class="swing">' +
          wc('<rect x="24" y="40" width="72" height="34" rx="4" fill="#a6714a" opacity="0.88"/><rect x="28" y="44" width="64" height="26" rx="3" fill="#efe3cf" opacity="0.95"/>' +
            '<ellipse cx="30" cy="42" rx="8" ry="3.4" fill="#2f7d4f" transform="rotate(-20 30 42)"/><ellipse cx="38" cy="40" rx="8" ry="3.4" fill="#5f9e5c" transform="rotate(14 38 40)"/>' +
            '<circle cx="34" cy="44" r="2.8" fill="#c8102e"/><circle cx="38" cy="45" r="2.6" fill="#c8102e"/>') +
          '<text class="say open" x="60" y="62">OPEN</text><text class="say closed" x="60" y="62">CLOSED</text>' +
          ink('<rect x="24" y="40" width="72" height="34" rx="4"/>') + '</g></svg>';
      case 'wcnotebook':
        h = '<svg class="dwcc-art dwcc-wc dwcc-wcnote" viewBox="8 14 108 92" width="146" height="124" aria-hidden="true">';
        [96, 104].forEach(function (x, k) { h += '<path class="steam" d="M' + x + ' 52 q-4 -5 0 -10 q4 -5 0 -10" style="animation-delay:' + (k * 0.9) + 's"/>'; });
        h += wc('<rect x="16" y="40" width="64" height="58" rx="3" fill="#2f6b48" opacity="0.88"/><rect x="22" y="44" width="56" height="52" rx="2" fill="#fbf7f0"/>' +
          '<rect x="88" y="62" width="22" height="30" fill="#c8102e" opacity="0.85"/><rect x="86" y="58" width="26" height="6" fill="#fbf7f0" opacity="0.9"/>' +
          '<path d="M84 30 L52 92" stroke="#d4af55" stroke-width="4" stroke-linecap="round" opacity="0.9"/>') +
          ink('<path d="M28 54 H70 M28 62 H66 M28 70 H70 M28 78 H58 M28 86 H64"/><text x="48" y="51" class="note">2027</text>' +
            '<path d="M20 44 V96"/><path class="tick" d="M60 74 l3 3 l6 -7"/>');
        return h + '</svg>';
      case 'wcpricetag':
        return '<svg class="dwcc-art dwcc-wc dwcc-wctag" viewBox="8 4 104 104" width="136" height="136" aria-hidden="true"><g class="swing">' +
          ink('<path d="M14 8 Q30 30 38 40"/>') +
          wc('<path d="M34 36 L54 22 L104 72 L76 100 Z" fill="#d4ae80" opacity="0.9"/>' +
            '<ellipse cx="78" cy="38" rx="12" ry="5" fill="#2f7d4f" opacity="0.85" transform="rotate(30 78 38)"/><ellipse cx="90" cy="48" rx="12" ry="5" fill="#5f9e5c" opacity="0.85" transform="rotate(60 90 48)"/>' +
            '<circle cx="82" cy="46" r="3.4" fill="#c8102e"/><circle cx="86" cy="42" r="3" fill="#c8102e"/>') +
          ink('<path d="M34 36 L54 22 L104 72 L76 100 Z"/><circle cx="46" cy="34" r="3.4"/>') +
          '<text class="say" x="68" y="68" transform="rotate(45 68 68)">THANK YOU</text></g></svg>';
      case 'bosscat':
        return '<svg class="dwcc-art dwcc-pet dwcc-bosscat" viewBox="14 14 92 112" width="118" height="144" aria-hidden="true">' +
          catFront({ fur: '#b8bec4', dark: '#6f767d', cream: '#eef0f2', eye: '#e0b64a', marks: true, whisker: '#eef0f2', ear: '#f0b8b8',
            back: '<path d="M40 86 Q60 96 80 86" stroke="#6f767d" stroke-width="3" fill="none"/>',
            front: '<path d="M56 80 L60 84 L64 80 L62 100 L60 104 L58 100 Z" fill="#c8102e"/><path d="M56 80 L60 84 L64 80 Z" fill="#9e0c24"/>' +
              '<rect x="64" y="90" width="18" height="10" rx="2" fill="#ffffff" stroke="#d4af55" stroke-width="1"/><text class="badge" x="73" y="97">BOSS</text>' }) +
          '<polygon class="tw" points="' + starPts(24, 30, 5, 1.4, 4, 0) + '"/><polygon class="tw" points="' + starPts(100, 70, 4, 1.2, 4, 0) + '" style="animation-delay:1.1s"/></svg>';
      case 'bulldogcap':
        return '<svg class="dwcc-art dwcc-pet dwcc-bulldog" viewBox="10 14 104 112" width="130" height="140" aria-hidden="true">' +
          '<rect class="box b0" x="84" y="96" width="24" height="24" rx="2"/><rect class="box b1" x="88" y="78" width="18" height="18" rx="2"/><path class="tape" d="M96 96 V120 M84 108 H108 M97 78 V96"/>' +
          dogFront({ fur: '#e8d3b5', ear: '#c9a46a', muzzle: '#ffffff', chest: '#ffffff', paw: '#ffffff', tongue: true,
            patch: '<path d="M60 36 Q74 36 78 50 Q70 54 64 50 Z" fill="#c9a46a"/>',
            face: '<path d="M48 64 Q60 76 72 64 Q72 74 60 76 Q48 74 48 64 Z" fill="#f6ead8"/>',
            top: '<path d="M42 42 Q42 28 60 28 Q78 28 78 42 Z" fill="#c8102e"/><path d="M60 42 Q76 42 86 46 Q76 48 60 46 Z" fill="#9e0c24"/><rect x="42" y="40" width="36" height="4" fill="#9e0c24"/>' }) + '</svg>';
      case 'cardreader':
        h = '<svg class="dwcc-art dwcc-reader" viewBox="14 4 92 112" width="112" height="137" aria-hidden="true"><g class="tilt">' +
          '<rect class="body" x="34" y="20" width="52" height="88" rx="8"/><rect class="screen" x="40" y="28" width="40" height="30" rx="3"/>' +
          '<circle class="ok" cx="60" cy="43" r="10"/><path class="tick" d="M54 43 l4 4 l8 -9"/>';
        for (i = 0; i < 9; i++) { h += '<rect class="key" x="' + (42 + (i % 3) * 13) + '" y="' + (64 + Math.floor(i / 3) * 11) + '" width="10" height="7" rx="2"/>'; }
        h += '<rect class="key go" x="42" y="97" width="36" height="6" rx="2"/></g>' +
          '<path class="wave w1" d="M92 30 Q98 38 92 46"/><path class="wave w2" d="M98 26 Q106 38 98 50"/>';
        [[22, 26, 0], [98, 90, 0.8], [20, 94, 1.6]].forEach(function (p) { h += '<polygon class="tw" points="' + starPts(p[0], p[1], 5, 1.4, 4, 0) + '" style="animation-delay:' + p[2] + 's"/>'; });
        return h + '</svg>';
      case 'outofoffice':
        return '<svg class="dwcc-art dwcc-ooo" viewBox="4 18 116 86" width="160" height="119" aria-hidden="true">' +
          '<rect class="desk" x="4" y="92" width="116" height="8" rx="2"/>' +
          '<path class="lid" d="M20 92 L28 82 H96 L104 92 Z"/><rect class="base" x="14" y="90" width="96" height="5" rx="2"/>' +
          '<g class="hat"><path d="M40 82 Q48 52 72 52 Q86 52 92 64 L86 66 Q82 60 76 60 Q78 70 80 82 Z" fill="#d7263d"/><rect x="36" y="78" width="48" height="7" rx="3.5" fill="#ffffff"/><circle cx="89" cy="66" r="4.5" fill="#ffffff"/></g>' +
          '<g class="note"><rect x="70" y="34" width="34" height="30" fill="#ffe680" transform="rotate(8 87 49)"/>' +
          '<text class="txt" x="87" y="47" transform="rotate(8 87 49)">OUT OF</text><text class="txt" x="87" y="56" transform="rotate(8 87 49)">OFFICE</text></g></svg>';
      case 'deliveryvan':
        return '<svg class="dwcc-art dwcc-van" viewBox="0 30 130 76" width="160" height="94" aria-hidden="true">' +
          '<path class="road" d="M0 96 H130"/><path class="dash" d="M0 96 H130"/><g class="bob">' +
          '<path class="vbody" d="M10 84 V52 Q10 46 16 46 H78 V84 Z"/><path class="cab" d="M78 56 H98 L112 70 V84 H78 Z"/><path class="win" d="M84 60 H96 L106 70 H84 Z"/>' +
          '<rect class="parcel" x="22" y="58" width="14" height="14"/><rect class="parcel p2" x="40" y="62" width="12" height="10"/><rect class="parcel" x="56" y="56" width="14" height="16"/>' +
          '<circle class="wr" cx="112" cy="76" r="5"/><circle class="wrb" cx="112" cy="80" r="1.8"/>' +
          '<g class="wheel" style="transform-origin:30px 86px"><circle cx="30" cy="86" r="8"/><path d="M30 80 V92 M24 86 H36"/></g>' +
          '<g class="wheel" style="transform-origin:94px 86px"><circle cx="94" cy="86" r="8"/><path d="M94 80 V92 M88 86 H100"/></g></g></svg>';
      case 'wcbookstack':
        h = '<svg class="dwcc-art dwcc-wc dwcc-wcbooks" viewBox="14 8 92 104" width="122" height="138" aria-hidden="true">' +
          '<circle class="halo" cx="60" cy="34" r="14"/>' +
          wc('<rect x="24" y="92" width="72" height="14" fill="#2f6b48" opacity="0.88"/><rect x="30" y="78" width="62" height="14" fill="#c8102e" opacity="0.85"/>' +
            '<rect x="26" y="64" width="66" height="14" fill="#2f6b8a" opacity="0.85"/><rect x="34" y="52" width="54" height="12" fill="#d4af55" opacity="0.88"/>' +
            '<rect x="54" y="34" width="12" height="18" fill="#fffaf0" opacity="0.95"/>' +
            '<ellipse cx="78" cy="50" rx="9" ry="3.6" fill="#2f7d4f" transform="rotate(-15 78 50)"/><circle cx="84" cy="50" r="2.6" fill="#c8102e"/>') +
          flameSvg(60, 34, 0) +
          ink('<rect x="24" y="92" width="72" height="14"/><rect x="30" y="78" width="62" height="14"/><rect x="26" y="64" width="66" height="14"/><rect x="34" y="52" width="54" height="12"/>' +
            '<path d="M90 96 H94 M90 100 H94 M86 82 H90 M28 68 H32 M80 56 H84"/>');
        return h + '</svg>';
      case 'wcopenbook':
        h = '<svg class="dwcc-art dwcc-wc dwcc-wcobook" viewBox="4 4 112 104" width="148" height="138" aria-hidden="true">';
        [[40, 40, 0], [60, 30, 0.8], [80, 38, 1.6], [50, 24, 2.4], [72, 22, 1.2]].forEach(function (p) {
          h += '<polygon class="rs" points="' + starPts(p[0], p[1], 4.5, 1.6, 5, 0) + '" style="animation-delay:' + p[2] + 's"/>';
        });
        h += wc('<path d="M10 70 Q34 60 60 72 Q86 60 110 70 V100 Q86 90 60 102 Q34 90 10 100 Z" fill="#7a1023" opacity="0.85"/>' +
          '<path d="M14 66 Q36 56 60 68 V96 Q36 86 14 94 Z" fill="#fbf7f0"/><path d="M106 66 Q84 56 60 68 V96 Q84 86 106 94 Z" fill="#f4ede0"/>') +
          ink('<path d="M14 66 Q36 56 60 68 Q84 56 106 66"/><path d="M60 68 V96"/><path d="M22 70 Q36 66 52 72 M22 76 Q36 72 52 78 M22 82 Q36 78 52 84 M68 72 Q84 66 98 70 M68 78 Q84 72 98 76 M68 84 Q84 78 98 82"/>');
        return h + '</svg>';
      case 'wcbooktree':
        h = '<svg class="dwcc-art dwcc-wc dwcc-wcbtree" viewBox="16 2 88 114" width="108" height="140" aria-hidden="true">';
        var bk = '', bi = '', cols = ['#c8102e', '#2f6b48', '#2f6b8a', '#d4af55', '#7a1023', '#5f9e5c', '#b05a7a'], rows = 8, r, w2, y;
        for (r = 0; r < rows; r++) {
          w2 = 14 + r * 9; y = 26 + r * 10;
          bk += '<rect x="' + (60 - w2 / 2) + '" y="' + y + '" width="' + w2 + '" height="9" fill="' + cols[r % cols.length] + '" opacity="0.88" transform="rotate(' + (r % 2 ? 2 : -2) + ' 60 ' + (y + 4) + ')"/>';
          bi += '<rect x="' + (60 - w2 / 2) + '" y="' + y + '" width="' + w2 + '" height="9" transform="rotate(' + (r % 2 ? 2 : -2) + ' 60 ' + (y + 4) + ')"/>';
        }
        h += wc(bk) + ink(bi);
        [[52, 40], [68, 52], [44, 62], [76, 74], [50, 86], [70, 96]].forEach(function (p, k) { h += '<circle class="bulb c' + (k % 4) + '" cx="' + p[0] + '" cy="' + p[1] + '" r="2" style="animation-delay:' + (k * 0.3).toFixed(1) + 's"/>'; });
        h += '<polygon class="topstar" points="' + starPts(60, 18, 9, 3.8, 5, 0) + '"/>';
        return h + '</svg>';
      case 'wcbookmark':
        return '<svg class="dwcc-art dwcc-wc dwcc-wcmark" viewBox="18 0 84 116" width="102" height="141" aria-hidden="true">' +
          wc('<rect x="24" y="40" width="72" height="70" fill="#2f6b8a" opacity="0.85"/><rect x="28" y="44" width="64" height="62" fill="#fbf7f0"/>') +
          ink('<rect x="24" y="40" width="72" height="70"/><path d="M34 56 H86 M34 64 H82 M34 72 H86 M34 80 H74 M34 88 H84 M34 96 H70"/>') +
          '<g class="mark">' + wc('<path d="M52 0 H70 V60 L61 52 L52 60 Z" fill="#c8102e" opacity="0.9"/>' +
            '<ellipse cx="56" cy="20" rx="7" ry="3.2" fill="#2f7d4f" transform="rotate(-20 56 20)"/><ellipse cx="66" cy="20" rx="7" ry="3.2" fill="#5f9e5c" transform="rotate(20 66 20)"/><circle cx="61" cy="22" r="2.6" fill="#f4efe6"/>') +
          ink('<path d="M61 60 Q58 70 62 78 M61 60 Q66 70 60 80"/>') + '</g></svg>';
      case 'wcspecs':
        h = '<svg class="dwcc-art dwcc-wc dwcc-wcspecs" viewBox="6 20 112 88" width="150" height="118" aria-hidden="true">';
        [96, 104].forEach(function (x, k) { h += '<path class="steam" d="M' + x + ' 50 q-4 -5 0 -10 q4 -5 0 -10" style="animation-delay:' + (k * 0.9) + 's"/>'; });
        return h + wc('<rect x="12" y="78" width="74" height="22" fill="#7a1023" opacity="0.85"/><rect x="16" y="74" width="70" height="6" fill="#fbf7f0"/>' +
          '<rect x="88" y="58" width="22" height="34" fill="#efe3cf" opacity="0.95"/><rect x="88" y="56" width="22" height="6" fill="#a6714a" opacity="0.8"/>' +
          '<ellipse cx="36" cy="70" rx="12" ry="8" fill="#c9dcec" opacity="0.55"/><ellipse cx="64" cy="70" rx="12" ry="8" fill="#c9dcec" opacity="0.55"/>') +
          ink('<rect x="12" y="78" width="74" height="22"/><ellipse cx="36" cy="70" rx="12" ry="8"/><ellipse cx="64" cy="70" rx="12" ry="8"/><path d="M48 68 Q50 64 52 68 M24 68 L8 62 M76 68 L90 60"/>' +
            '<rect x="88" y="58" width="22" height="34"/><path d="M110 66 Q118 70 110 80"/>') + '</svg>';
      case 'sphynxbook':
        return '<svg class="dwcc-art dwcc-pet dwcc-sphynx" viewBox="14 12 92 114" width="118" height="146" aria-hidden="true">' +
          catFront({ fur: '#e8c4b0', dark: '#c99a86', cream: '#f2d6c6', eye: '#7cb342', ear: '#e8a0a0', whisker: '#c99a86', paw: '#f2d6c6', tail: '#e8c4b0',
            face: '<circle cx="51" cy="56" r="7" fill="none" stroke="#3a2a20" stroke-width="1.6"/><circle cx="69" cy="56" r="7" fill="none" stroke="#3a2a20" stroke-width="1.6"/><path d="M58 56 H62" stroke="#3a2a20" stroke-width="1.6"/>',
            front: '<g class="page"><path d="M38 108 Q48 102 60 106 V120 Q48 116 38 122 Z" fill="#fbf7f0" stroke="#7a1023" stroke-width="1.4"/>' +
              '<path d="M82 108 Q72 102 60 106 V120 Q72 116 82 122 Z" fill="#fbf7f0" stroke="#7a1023" stroke-width="1.4"/></g>' }) +
          '<polygon class="tw" points="' + starPts(24, 30, 5, 1.4, 4, 0) + '"/><polygon class="tw" points="' + starPts(100, 70, 4, 1.2, 4, 0) + '" style="animation-delay:1.1s"/></svg>';
      case 'schnauzer':
        return '<svg class="dwcc-art dwcc-pet" viewBox="16 14 92 112" width="120" height="146" aria-hidden="true">' +
          dogFront({ fur: '#8e959c', ear: '#6f767d', ears: 'up', muzzle: '#e9e6e1', chest: '#e9e6e1', paw: '#e9e6e1', tail: '#8e959c',
            face: '<path d="M46 47 Q52 42 57 47 M63 47 Q68 42 74 47" stroke="#e9e6e1" stroke-width="3" fill="none" stroke-linecap="round"/>' +
              '<path d="M48 66 Q50 84 60 86 Q70 84 72 66 Q66 72 60 70 Q54 72 48 66 Z" fill="#e9e6e1"/>',
            top: '<g transform="rotate(-8 60 76)"><rect x="44" y="70" width="32" height="10" rx="1.5" fill="#2f6b8a"/><rect x="46" y="70" width="28" height="3" fill="#fbf7f0"/><rect x="58" y="70" width="3" height="10" fill="#d4af55"/></g>' }) +
          '<polygon class="tw" points="' + starPts(26, 30, 5, 1.4, 4, 0) + '"/><polygon class="tw" points="' + starPts(98, 64, 4, 1.2, 4, 0) + '" style="animation-delay:1.2s"/></svg>';
      case 'bookgift':
        h = '<svg class="dwcc-art dwcc-bookgift" viewBox="10 6 100 104" width="128" height="133" aria-hidden="true"><g class="hop">' +
          '<rect class="cover" x="24" y="36" width="72" height="62" rx="3"/><rect class="pages" x="24" y="92" width="72" height="6"/>' +
          '<path class="pagel" d="M24 94 H96"/><rect class="rib" x="56" y="36" width="8" height="62"/><rect class="rib" x="24" y="62" width="72" height="8"/>' +
          '<path class="bow" d="M60 36 Q44 20 46 32 Q48 42 60 36 Q76 20 74 32 Q72 42 60 36 Z"/><circle class="knot" cx="60" cy="36" r="3.4"/></g>' +
          '<g class="tagg"><path class="tag" d="M76 70 L98 64 L104 76 L82 82 Z"/><text class="tagt" x="92" y="75" transform="rotate(-15 92 75)">READ ME</text></g>';
        [[20, 26, 0], [100, 30, 0.8], [104, 100, 1.6], [16, 98, 2.2]].forEach(function (p) { h += '<polygon class="tw" points="' + starPts(p[0], p[1], 4.5, 1.3, 4, 0) + '" style="animation-delay:' + p[2] + 's"/>'; });
        return h + '</svg>';
      case 'quillink':
        return '<svg class="dwcc-art dwcc-quill" viewBox="10 4 100 110" width="122" height="134" aria-hidden="true">' +
          '<path class="paper" d="M18 64 H94 V108 H18 Z"/><path class="line" d="M26 76 H86 M26 84 H80 M26 92 H84 M26 100 H60"/>' +
          '<path class="ink" d="M26 76 H86 M26 84 H80 M26 92 H84 M26 100 H60"/>' +
          '<path class="pot" d="M70 56 Q66 66 72 72 H94 Q100 66 96 56 Z"/><rect class="potneck" x="76" y="50" width="14" height="7" rx="2"/>' +
          '<g class="write"><path class="feather" d="M84 50 Q70 30 72 6 Q88 18 92 42 Z"/><path class="spine" d="M86 52 Q78 30 74 10"/>' +
          '<path class="barb" d="M80 34 L74 30 M82 40 L76 38 M78 26 L74 22 M86 34 L90 28 M88 42 L92 36"/></g></svg>';
      case 'bookworm':
        h = '<svg class="dwcc-art dwcc-bworm" viewBox="10 14 100 98" width="130" height="127" aria-hidden="true">' +
          '<rect class="cover" x="20" y="64" width="80" height="40" rx="3"/><rect class="pages" x="24" y="60" width="72" height="8" rx="1"/>' +
          '<path class="hole" d="M58 64 Q60 60 62 64"/><g class="peek">' +
          '<path class="worm" d="M60 66 Q54 50 62 40 Q70 32 64 24"/><circle class="head" cx="64" cy="22" r="9"/>' +
          '<circle class="lens" cx="60" cy="21" r="3.6"/><circle class="lens" cx="68" cy="21" r="3.6"/><path class="bridge" d="M63.6 21 H64.4"/>' +
          '<circle class="pupil" cx="60" cy="21" r="1.2"/><circle class="pupil" cx="68" cy="21" r="1.2"/><path class="smile" d="M61 26 Q64 28.5 67 26"/>' +
          '<path class="scarf" d="M56 32 Q64 36 72 32 L72 36 Q64 40 56 36 Z"/></g>';
        [[24, 30, 0], [98, 34, 0.8], [96, 104, 1.6]].forEach(function (p) { h += '<polygon class="tw" points="' + starPts(p[0], p[1], 4.5, 1.3, 4, 0) + '" style="animation-delay:' + p[2] + 's"/>'; });
        return h + '</svg>';
      case 'wccabin':
        h = '<svg class="dwcc-art dwcc-wc dwcc-wccabin" viewBox="4 6 116 100" width="150" height="129" aria-hidden="true">';
        [0, 1, 2].forEach(function (k) { h += '<circle class="smoke" cx="82" cy="24" r="' + (3 + k) + '" style="animation-delay:' + (k * 0.7) + 's"/>'; });
        h += wc('<path d="M4 98 Q60 88 120 98 V106 H4 Z" fill="#dde7ef" opacity="0.95"/>' + pine(14, 98, 36, 22) + pine(110, 98, 40, 24) +
          '<rect x="32" y="56" width="58" height="40" fill="#8a5a3b" opacity="0.88"/><path d="M26 58 L61 32 L96 58 Z" fill="#5a3a22" opacity="0.88"/>' +
          '<path d="M28 57 L61 32 L94 57" stroke="#eef3f7" stroke-width="3.4" fill="none" opacity="0.95"/><rect x="78" y="28" width="8" height="16" fill="#6b4226" opacity="0.88"/>' +
          '<rect x="54" y="74" width="14" height="22" fill="#4e2f1a" opacity="0.9"/>') +
          ink('<path d="M32 64 H90 M32 72 H54 M68 72 H90 M32 80 H54 M68 80 H90 M32 88 H54 M68 88 H90"/>') +
          '<rect class="glow" x="38" y="66" width="10" height="9"/><rect class="glow" x="74" y="66" width="10" height="9" style="animation-delay:0.8s"/>';
        return h + '</svg>';
      case 'wcwellies':
        h = '<svg class="dwcc-art dwcc-wc dwcc-wcwell" viewBox="14 10 92 100" width="120" height="130" aria-hidden="true">' +
          wc('<path d="M14 104 Q60 96 106 104 V110 H14 Z" fill="#dde7ef" opacity="0.95"/>');
        [[30, '#2f6b48'], [62, '#2f6b48']].forEach(function (b, k) {
          var x = b[0];
          h += '<g class="stomp" style="animation-delay:' + (k * 0.5) + 's">' + wc('<path d="M' + x + ' 30 H' + (x + 18) + ' V86 Q' + (x + 18) + ' 90 ' + (x + 26) + ' 92 Q' + (x + 34) + ' 94 ' + (x + 34) + ' 102 H' + x + ' Z" fill="' + b[1] + '" opacity="0.88"/>' +
            '<rect x="' + x + '" y="96" width="34" height="6" fill="#1f3d2c" opacity="0.9"/><rect x="' + x + '" y="30" width="18" height="5" fill="#1f4a33" opacity="0.9"/>') +
            ink('<path d="M' + x + ' 30 H' + (x + 18) + ' V86 Q' + (x + 18) + ' 90 ' + (x + 26) + ' 92 Q' + (x + 34) + ' 94 ' + (x + 34) + ' 102 H' + x + ' Z"/><path d="M' + (x + 4) + ' 70 Q' + (x + 10) + ' 66 ' + (x + 16) + ' 72" stroke-opacity="0.4"/>') + '</g>';
        });
        h += wc('<ellipse cx="38" cy="28" rx="8" ry="3.4" fill="#2f7d4f" transform="rotate(-25 38 28)"/><ellipse cx="46" cy="27" rx="8" ry="3.4" fill="#5f9e5c" transform="rotate(20 46 27)"/><circle cx="42" cy="29" r="3" fill="#c8102e"/>');
        return h + '</svg>';
      case 'wcguitar':
        h = '<svg class="dwcc-art dwcc-wc dwcc-wcguitar" viewBox="10 4 100 112" width="122" height="137" aria-hidden="true"><g class="sway" transform="rotate(-18 60 70)">' +
          wc('<rect x="56" y="6" width="8" height="54" fill="#5a3a22" opacity="0.9"/><rect x="53" y="2" width="14" height="12" rx="2" fill="#3a2414" opacity="0.9"/>' +
            '<path d="M60 56 Q38 54 38 72 Q38 82 44 86 Q34 94 38 104 Q44 116 60 116 Q76 116 82 104 Q86 94 76 86 Q82 82 82 72 Q82 54 60 56 Z" fill="#c9803e" opacity="0.9"/>' +
            '<circle cx="60" cy="82" r="7" fill="#3a2414" opacity="0.9"/><rect x="52" y="100" width="16" height="4" fill="#3a2414" opacity="0.9"/>' +
            '<path d="M60 60 Q48 52 50 58 Q52 64 60 60 Q72 52 70 58 Q68 64 60 60 Z" fill="#c8102e" opacity="0.9"/>') +
          ink('<path d="M58 8 V102 M60 8 V102 M62 8 V102"/>') + '</g>';
        [[90, 30, 0], [96, 54, 0.8]].forEach(function (n) {
          h += '<g class="note" style="animation-delay:' + n[2] + 's"><ellipse cx="' + n[0] + '" cy="' + n[1] + '" rx="4" ry="3" transform="rotate(-20 ' + n[0] + ' ' + n[1] + ')"/><path d="M' + (n[0] + 3.5) + ' ' + (n[1] - 1) + ' V' + (n[1] - 15) + '"/></g>';
        });
        return h + '</svg>';
      case 'wcfishing':
        return '<svg class="dwcc-art dwcc-wc dwcc-wcfish" viewBox="4 8 116 100" width="150" height="129" aria-hidden="true">' +
          wc('<ellipse cx="66" cy="98" rx="52" ry="9" fill="#9cb6cc" opacity="0.75"/>') +
          ink('<path d="M10 100 L58 24" stroke-width="2.4"/><path d="M58 24 Q76 30 80 52" stroke-width="0.8"/>') +
          '<g class="bobbing">' + ink('<path d="M80 52 V62"/>') +
          wc('<circle cx="80" cy="70" r="9" fill="#c8102e" opacity="0.9"/><rect x="77" y="58" width="6" height="4" fill="#d4af55"/><circle cx="77" cy="67" r="2.4" fill="#ffffff" opacity="0.6"/>') + '</g>' +
          '<g class="jump">' + wc('<path d="M38 88 Q48 78 58 88 Q48 96 38 88 Z M58 88 L64 82 L64 94 Z" fill="#d4af55" opacity="0.9"/>') +
          ink('<circle cx="44" cy="87" r="0.9" class="dot"/>') + '</g></svg>';
      case 'wcflatcap':
        return '<svg class="dwcc-art dwcc-wc dwcc-wccap" viewBox="10 28 100 76" width="150" height="114" aria-hidden="true"><g class="tilt">' +
          wc('<path d="M18 80 Q18 50 56 46 Q92 46 96 66 Q104 74 104 82 Q70 90 18 80 Z" fill="#8a7a62" opacity="0.88"/>' +
            '<path d="M60 80 Q84 78 104 82 Q96 92 74 92 Q62 90 60 80 Z" fill="#6f6250" opacity="0.88"/>' +
            '<path d="M26 72 L90 60 M28 64 L84 54 M30 78 L96 68" stroke="#c8102e" stroke-width="1.2" opacity="0.5"/>' +
            '<ellipse cx="40" cy="52" rx="9" ry="3.6" fill="#2f7d4f" transform="rotate(-30 40 52)"/><ellipse cx="48" cy="50" rx="9" ry="3.6" fill="#5f9e5c" transform="rotate(10 48 50)"/><circle cx="44" cy="54" r="3" fill="#c8102e"/>') +
          ink('<path d="M18 80 Q18 50 56 46 Q92 46 96 66 Q104 74 104 82 Q70 90 18 80"/><circle cx="56" cy="48" r="2" class="dot"/>') + '</g></svg>';
      case 'whiskercat':
        return '<svg class="dwcc-art dwcc-pet" viewBox="14 14 92 112" width="118" height="144" aria-hidden="true">' +
          catFront({ fur: '#e8964a', dark: '#b8652a', cream: '#fbe7d0', eye: '#6aa84f', marks: true, whisker: '#ffffff', ear: '#f4b7a0',
            face: '<path d="M60 67 Q50 74 40 70 Q48 66 60 66 Q72 66 80 70 Q70 74 60 67 Z" fill="#b8652a"/>',
            front: '<path d="M50 80 L60 85 L50 90 Z M70 80 L60 85 L70 90 Z" fill="#2f6b8a"/><circle cx="60" cy="85" r="2.6" fill="#1f4f6a"/>' }) +
          '<polygon class="tw" points="' + starPts(24, 30, 5, 1.4, 4, 0) + '"/><polygon class="tw" points="' + starPts(100, 70, 4, 1.2, 4, 0) + '" style="animation-delay:1.1s"/></svg>';
      case 'bassetnap':
        return '<svg class="dwcc-art dwcc-pet dwcc-basset" viewBox="16 6 96 120" width="118" height="148" aria-hidden="true">' +
          dogFront({ fur: '#c98a4b', ear: '#6b4226', muzzle: '#ffffff', chest: '#ffffff', paw: '#ffffff',
            blaze: '<path d="M57 36 Q60 34 63 36 L65 60 H55 Z" fill="#ffffff"/>',
            face: '<path d="M47 53 Q52 50 57 53 L57 55 H47 Z M63 53 Q68 50 73 53 L73 55 H63 Z" fill="#c98a4b"/><path d="M48 55 Q52 57 56 55 M64 55 Q68 57 72 55" stroke="#1d120a" stroke-width="1.2" fill="none"/>' }) +
          '<text class="zz z1" x="82" y="40">z</text><text class="zz z2" x="90" y="30">z</text><text class="zz z3" x="98" y="20">Z</text></svg>';
      case 'cheeseboard':
        return '<svg class="dwcc-art dwcc-cheese" viewBox="4 26 116 80" width="160" height="110" aria-hidden="true">' +
          '<path class="board" d="M10 80 Q10 66 24 66 H100 Q114 66 114 80 Q114 94 100 94 H24 Q10 94 10 80 Z"/><circle class="hole" cx="106" cy="80" r="3"/>' +
          '<path class="wedge" d="M20 78 L50 64 L50 84 L20 84 Z"/><circle class="h" cx="38" cy="76" r="2.4"/><circle class="h" cx="44" cy="80" r="1.6"/>' +
          '<path class="blue" d="M54 70 H76 V86 H54 Z"/><path class="vein" d="M58 74 Q62 78 60 82 M68 72 Q70 78 72 84"/>' +
          '<circle class="brie" cx="88" cy="78" r="9"/><path class="brie-in" d="M88 78 L97 74 A9 9 0 0 1 97 82 Z"/>' +
          '<g class="grapes"><circle cx="70" cy="56" r="4"/><circle cx="78" cy="56" r="4"/><circle cx="74" cy="62" r="4"/><circle cx="82" cy="62" r="4"/><circle cx="78" cy="68" r="4"/></g>' +
          '<path class="gstem" d="M74 52 L76 46"/><rect class="cracker" x="28" y="54" width="14" height="10" rx="1.5" transform="rotate(-10 35 59)"/>' +
          '<rect class="cracker" x="40" y="50" width="14" height="10" rx="1.5" transform="rotate(8 47 55)"/></svg>';
      case 'boardgame':
        return '<svg class="dwcc-art dwcc-game" viewBox="6 20 112 88" width="152" height="119" aria-hidden="true">' +
          '<path class="board" d="M10 90 L36 66 H108 L86 90 Z"/><path class="grid" d="M28 74 H100 M20 82 H92 M46 66 L34 90 M64 66 L54 90 M82 66 L72 90"/>' +
          '<g class="pawn p0"><circle cx="50" cy="66" r="4"/><path d="M45 78 Q50 68 55 78 Z"/></g><g class="pawn p1"><circle cx="76" cy="70" r="4"/><path d="M71 82 Q76 72 81 82 Z"/></g>' +
          '<g class="die d0"><rect x="22" y="36" width="20" height="20" rx="4"/><circle cx="27" cy="41" r="1.8"/><circle cx="32" cy="46" r="1.8"/><circle cx="37" cy="51" r="1.8"/></g>' +
          '<g class="die d1"><rect x="88" y="34" width="18" height="18" rx="4"/><circle cx="93" cy="39" r="1.6"/><circle cx="101" cy="47" r="1.6"/><circle cx="93" cy="47" r="1.6"/><circle cx="101" cy="39" r="1.6"/></g></svg>';
      case 'magichat':
        h = '<svg class="dwcc-art dwcc-magic" viewBox="10 10 100 100" width="130" height="130" aria-hidden="true">' +
          '<g class="ears"><ellipse cx="54" cy="44" rx="5" ry="16" fill="#ffffff"/><ellipse cx="54" cy="46" rx="2.4" ry="11" fill="#f4b7c0"/>' +
          '<ellipse cx="66" cy="44" rx="5" ry="16" fill="#ffffff" transform="rotate(12 66 56)"/><ellipse cx="66" cy="46" rx="2.4" ry="11" fill="#f4b7c0" transform="rotate(12 66 56)"/></g>' +
          '<ellipse class="brim" cx="60" cy="62" rx="34" ry="8"/><path class="crown" d="M36 62 V96 Q60 104 84 96 V62 Q60 70 36 62 Z"/><path class="band" d="M36 84 Q60 92 84 84 V90 Q60 98 36 90 Z"/>' +
          '<g class="wand"><path d="M86 52 L104 30" stroke="#1a1a1a" stroke-width="4" stroke-linecap="round"/><path d="M100 35 L104 30" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/></g>';
        [[100, 22, 0], [110, 36, 0.5], [92, 18, 1]].forEach(function (p) { h += '<polygon class="tw" points="' + starPts(p[0], p[1], 4, 1.2, 4, 0) + '" style="animation-delay:' + p[2] + 's"/>'; });
        return h + '</svg>';
      case 'wcteapot':
        h = '<svg class="dwcc-art dwcc-wc dwcc-wcpot" viewBox="6 10 112 96" width="150" height="129" aria-hidden="true">';
        [44, 56].forEach(function (x, k) { h += '<path class="steam" d="M' + (x + 46) + ' 40 q-4 -5 0 -10 q4 -5 0 -10" style="animation-delay:' + (k * 0.9) + 's"/>'; });
        return h + wc('<ellipse cx="54" cy="98" rx="46" ry="5" fill="#d9cdbb" opacity="0.7"/>' +
          '<path d="M24 66 Q24 44 50 42 Q76 44 76 66 Q76 92 50 94 Q24 92 24 66 Z" fill="#f2f0ec" opacity="0.95"/>' +
          '<path d="M76 58 Q92 54 98 40 L94 38 Q88 50 76 52 Z" fill="#f2f0ec" opacity="0.95"/><path d="M24 56 Q8 60 12 74 Q16 84 26 80" stroke="#e7a9bf" stroke-width="5" fill="none" opacity="0.85"/>' +
          '<ellipse cx="50" cy="42" rx="16" ry="4" fill="#e7a9bf" opacity="0.85"/><circle cx="50" cy="36" r="4" fill="#e7a9bf"/>' +
          '<circle cx="40" cy="64" r="5" fill="#c8102e" opacity="0.8"/><circle cx="56" cy="74" r="5" fill="#c8102e" opacity="0.8"/><ellipse cx="48" cy="72" rx="5" ry="2.4" fill="#2f7d4f" transform="rotate(-30 48 72)"/>' +
          '<path d="M86 86 Q86 98 98 98 Q110 98 110 86 Z" fill="#f2f0ec" opacity="0.95"/><ellipse cx="98" cy="86" rx="12" ry="3" fill="#b07a4a" opacity="0.9"/>') +
          ink('<path d="M24 66 Q24 44 50 42 Q76 44 76 66 Q76 92 50 94 Q24 92 24 66 Z"/><path d="M86 86 Q86 98 98 98 Q110 98 110 86"/><path d="M110 88 Q116 90 110 94"/>') + '</svg>';
      case 'wcposy':
        h = '<svg class="dwcc-art dwcc-wc dwcc-wcposy" viewBox="14 4 92 112" width="116" height="141" aria-hidden="true"><g class="sway">' +
          wc('<path d="M60 112 L50 70 M60 112 L60 62 M60 112 L72 68 M60 112 L40 80 M60 112 L82 78" stroke="#5f8a4f" stroke-width="2.4" opacity="0.85"/>' +
            '<ellipse cx="38" cy="58" rx="5" ry="9" fill="#9bb7a0" opacity="0.85" transform="rotate(-30 38 58)"/><ellipse cx="84" cy="56" rx="5" ry="9" fill="#9bb7a0" opacity="0.85" transform="rotate(30 84 56)"/>' +
            '<ellipse cx="44" cy="44" rx="4.4" ry="8" fill="#9bb7a0" opacity="0.85" transform="rotate(-15 44 44)"/><ellipse cx="78" cy="42" rx="4.4" ry="8" fill="#9bb7a0" opacity="0.85" transform="rotate(15 78 42)"/>' +
            '<circle cx="48" cy="52" r="12" fill="#f6eef2"/><circle cx="72" cy="50" r="11" fill="#f6eef2"/><circle cx="60" cy="38" r="12" fill="#e7a9bf" opacity="0.9"/>' +
            '<circle cx="34" cy="70" r="3" fill="#c8102e"/><circle cx="38" cy="74" r="3" fill="#c8102e"/><circle cx="86" cy="68" r="3" fill="#c8102e"/>' +
            '<path d="M48 92 H72 L68 102 H52 Z" fill="#c8102e" opacity="0.85"/>') +
          ink('<circle cx="48" cy="52" r="12"/><circle cx="72" cy="50" r="11"/><circle cx="60" cy="38" r="12"/><path d="M44 50 Q48 46 52 50 Q48 56 44 50 M68 48 Q72 44 76 48 Q72 54 68 48 M56 36 Q60 32 64 36 Q60 42 56 36"/>');
        return h + '</g></svg>';
      case 'wcknitting':
        return '<svg class="dwcc-art dwcc-wc dwcc-wcknit" viewBox="6 18 112 88" width="150" height="118" aria-hidden="true">' +
          wc('<path d="M60 92 Q78 80 92 96 Q100 104 112 100" stroke="#c8102e" stroke-width="2.4" fill="none" opacity="0.85"/>' +
            '<path d="M12 64 H62 V92 H12 Z" fill="#c8102e" opacity="0.85"/><path d="M12 72 H62 M12 84 H62" stroke="#f4efe6" stroke-width="3" opacity="0.9"/>') +
          ink('<path d="M16 64 v28 M22 64 v28 M28 64 v28 M34 64 v28 M40 64 v28 M46 64 v28 M52 64 v28 M58 64 v28" stroke-opacity="0.35"/><path d="M8 58 L70 52 M10 62 L72 68" stroke-width="1.8"/>') +
          '<g class="roll">' + wc('<circle cx="88" cy="74" r="18" fill="#c8102e" opacity="0.85"/>') +
          ink('<path d="M74 66 Q88 58 102 70 M72 76 Q88 66 104 80 M76 86 Q90 76 102 88 M80 58 Q92 72 84 92"/>') + '</g></svg>';
      case 'wcxmascake':
        return '<svg class="dwcc-art dwcc-wc dwcc-wccake" viewBox="8 20 104 90" width="140" height="121" aria-hidden="true">' +
          wc('<ellipse cx="60" cy="100" rx="48" ry="7" fill="#d9cdbb" opacity="0.8"/>' +
            '<path d="M22 54 V92 Q60 102 98 92 V54 Z" fill="#f6f4ef"/><ellipse cx="60" cy="54" rx="38" ry="9" fill="#fbfaf7"/>' +
            '<path d="M22 76 Q60 86 98 76 V86 Q60 96 22 86 Z" fill="#c8102e" opacity="0.85"/>' +
            '<ellipse cx="54" cy="48" rx="9" ry="4" fill="#2f7d4f" transform="rotate(-20 54 48)"/><ellipse cx="68" cy="48" rx="9" ry="4" fill="#5f9e5c" transform="rotate(20 68 48)"/>' +
            '<circle cx="60" cy="50" r="3.4" fill="#c8102e"/><circle cx="64" cy="47" r="3" fill="#c8102e"/>') +
          ink('<ellipse cx="60" cy="54" rx="38" ry="9"/><path d="M22 54 V92 Q60 102 98 92 V54"/><path d="M26 60 Q30 66 34 60 Q38 66 42 61 M78 61 Q82 66 86 60 Q90 66 94 60"/>') +
          '<polygon class="tw" points="' + starPts(24, 34, 4.5, 1.3, 4, 0) + '"/><polygon class="tw" points="' + starPts(98, 30, 4, 1.2, 4, 0) + '" style="animation-delay:1s"/></svg>';
      case 'wcglobe2':
        h = '<svg class="dwcc-art dwcc-wc dwcc-wcglobe" viewBox="14 8 92 104" width="118" height="133" aria-hidden="true">' +
          wc('<circle cx="60" cy="56" r="38" fill="#dbe8f2" opacity="0.6"/><path d="M26 72 Q60 62 94 72 Q90 86 60 92 Q30 86 26 72 Z" fill="#f6f8fa"/>' +
            '<rect x="50" y="60" width="20" height="14" fill="#c97a96" opacity="0.88"/><path d="M47 61 L60 50 L73 61 Z" fill="#7a3b2e" opacity="0.88"/>' + pine(40, 72, 18, 12) + pine(80, 72, 20, 12) +
            '<path d="M30 92 H90 L96 108 H24 Z" fill="#a6714a" opacity="0.9"/>') +
          ink('<circle cx="60" cy="56" r="38"/><path d="M30 92 H90 L96 108 H24 Z"/><rect x="57" y="65" width="5" height="5"/>');
        [[44, 34], [62, 26], [78, 40], [50, 50], [72, 52], [36, 56]].forEach(function (p, k) { h += '<circle class="gsnow" cx="' + p[0] + '" cy="' + p[1] + '" r="1.6" style="animation-delay:' + (k * 0.4).toFixed(1) + 's"/>'; });
        return h + '</svg>';
      case 'pearlcat':
        h = '<svg class="dwcc-art dwcc-pet" viewBox="14 12 92 114" width="118" height="146" aria-hidden="true">' +
          catFront({ fur: '#c9ced6', dark: '#9aa3ab', cream: '#e8ebef', eye: '#e08a3e', ear: '#e8b4b4', whisker: '#eef0f2', paw: '#e8ebef',
            back: '<circle cx="60" cy="74" r="24" fill="#c9ced6"/>' });
        for (i = 0; i < 9; i++) { var pa = (200 + i * 17.5) * Math.PI / 180; h += '<circle cx="' + (60 + 20 * Math.cos(pa)).toFixed(1) + '" cy="' + (64 - 14 * Math.sin(pa)).toFixed(1) + '" r="2.6" fill="#fbf7f0" stroke="#e0d6c8" stroke-width="0.6"/>'; }
        return h + '<polygon class="tw" points="' + starPts(24, 30, 5, 1.4, 4, 0) + '"/><polygon class="tw" points="' + starPts(100, 70, 4, 1.2, 4, 0) + '" style="animation-delay:1.1s"/></svg>';
      case 'chihuahua':
        return '<svg class="dwcc-art dwcc-pet dwcc-chi" viewBox="14 12 96 114" width="118" height="140" aria-hidden="true">' +
          dogFront({ fur: '#e8c39a', ear: '#d9a46a', ears: 'up', muzzle: '#f6e3cc', chest: '#f6e3cc', paw: '#f6e3cc', tongue: true,
            top: '<path d="M68 38 Q62 28 66 26 Q70 30 72 36 Q78 28 82 30 Q78 36 72 40 Z" fill="#f08aa0"/>' }) +
          '<path class="handles" d="M40 84 Q40 64 60 64 Q80 64 80 84"/><path class="bag" d="M30 84 H90 L86 118 Q60 124 34 118 Z"/><rect class="clasp" x="56" y="86" width="8" height="6" rx="1.5"/>' +
          '<polygon class="tw" points="' + starPts(24, 30, 5, 1.4, 4, 0) + '"/><polygon class="tw" points="' + starPts(100, 60, 4, 1.2, 4, 0) + '" style="animation-delay:1.2s"/></svg>';
      case 'prosecco':
        h = '<svg class="dwcc-art dwcc-flute" viewBox="24 4 72 112" width="96" height="149" aria-hidden="true"><g class="clink">' +
          '<path class="glass" d="M48 10 H72 L70 56 Q60 66 50 56 Z"/><path class="fizz-in" d="M49 24 H71 L70 56 Q60 66 50 56 Z"/>' +
          '<path class="stem" d="M60 62 V100"/><ellipse class="foot" cx="60" cy="102" rx="14" ry="3.6"/>' +
          '<path class="berry" d="M70 16 Q80 10 84 18 Q86 28 74 28 Q68 24 70 16 Z"/><path class="leaf" d="M76 12 L80 6 L82 12 Z"/>';
        [[56, 50, 0], [62, 44, 0.5], [58, 38, 1], [64, 32, 1.5]].forEach(function (b) { h += '<circle class="bub" cx="' + b[0] + '" cy="' + b[1] + '" r="1.6" style="animation-delay:' + b[2] + 's"/>'; });
        return h + '</g></svg>';
      case 'giftwrap':
        return '<svg class="dwcc-art dwcc-wrap" viewBox="4 20 116 88" width="156" height="118" aria-hidden="true">' +
          '<path class="sheet" d="M8 66 H70 V100 H8 Z"/><path class="pattern" d="M16 74 l3 -4 l3 4 Z M36 88 l3 -4 l3 4 Z M56 72 l3 -4 l3 4 Z M24 94 l3 -4 l3 4 Z M48 96 l3 -4 l3 4 Z"/>' +
          '<g class="roll"><rect class="tube" x="66" y="56" width="16" height="48" rx="8"/><ellipse class="end" cx="74" cy="56" rx="8" ry="3"/></g>' +
          '<g class="snip"><path class="blade" d="M86 40 L110 62 M86 62 L110 40"/><circle class="ring" cx="84" cy="38" r="5"/><circle class="ring" cx="84" cy="64" r="5"/></g>' +
          '<path class="bow" d="M38 52 Q26 40 28 50 Q30 58 38 52 Q50 40 48 50 Q46 58 38 52 Z"/><circle class="knot" cx="38" cy="52" r="2.6"/></svg>';
      case 'heels':
        h = '<svg class="dwcc-art dwcc-heels" viewBox="6 50 112 58" width="164" height="85" aria-hidden="true"><path class="floor" d="M8 101 H116"/>';
        [[14, 0], [62, 1]].forEach(function (s) {
          var x = s[0];
          h += '<g class="step" style="animation-delay:' + (s[1] * 0.45) + 's">' +
            '<path class="heel" d="M' + x + ' 72 L' + (x + 7) + ' 82 L' + (x + 5) + ' 100 H' + (x + 2) + ' L' + (x + 1) + ' 80 Z"/>' +
            '<path class="shoe" d="M' + x + ' 72 Q' + (x + 2) + ' 66 ' + (x + 8) + ' 68 Q' + (x + 18) + ' 84 ' + (x + 32) + ' 90 Q' + (x + 46) + ' 94 ' + (x + 46) + ' 100 H' + (x + 22) + ' Q' + (x + 12) + ' 94 ' + (x + 6) + ' 82 Z"/>' +
            '<circle class="gem" cx="' + (x + 30) + '" cy="92" r="2.6"/></g>';
        });
        [[30, 60, 0], [80, 58, 0.6], [108, 70, 1.2], [56, 66, 1.8]].forEach(function (p) { h += '<polygon class="tw" points="' + starPts(p[0], p[1], 4.5, 1.3, 4, 0) + '" style="animation-delay:' + p[2] + 's"/>'; });
        return h + '</svg>';
      case 'wcguidestar':
        h = '<svg class="dwcc-art dwcc-wc dwcc-wcguide" viewBox="4 6 116 100" width="150" height="129" aria-hidden="true"><circle class="halo" cx="86" cy="24" r="14"/>' +
          wc('<polygon points="' + starPts(86, 24, 10, 3.6, 8, 0) + '" fill="#f2d27a" opacity="0.95"/>' +
            '<path d="M8 80 Q50 62 116 74 Q112 104 60 106 Q14 104 8 80 Z" fill="#c9d9e6" opacity="0.95"/><path d="M20 104 Q50 90 70 76 Q78 72 84 70" stroke="#eef3f7" stroke-width="10" fill="none" opacity="0.95"/>' + pine(22, 82, 26, 16) + pine(104, 80, 30, 18));
        [[30, 98], [40, 92], [50, 86], [58, 80], [66, 76], [74, 72]].forEach(function (p, k) {
          h += '<ellipse class="print" cx="' + p[0] + '" cy="' + p[1] + '" rx="2.6" ry="1.6" style="animation-delay:' + (k * 0.4).toFixed(1) + 's"/>';
        });
        return h + '</svg>';
      case 'wcamaryllis':
        return '<svg class="dwcc-art dwcc-wc dwcc-wcamary" viewBox="18 2 84 114" width="104" height="141" aria-hidden="true"><g class="sway">' +
          wc('<path d="M60 92 V40" stroke="#5f8a4f" stroke-width="4" opacity="0.88"/><path d="M58 92 Q40 70 34 56 M62 92 Q78 72 86 60" stroke="#7fae6a" stroke-width="5" fill="none" opacity="0.8"/>' +
            (function () { var o = '', k; for (k = 0; k < 6; k++) { o += '<ellipse cx="60" cy="20" rx="7" ry="16" fill="' + (k % 2 ? '#c8102e' : '#d7263d') + '" opacity="0.88" transform="rotate(' + (k * 60) + ' 60 34)"/>'; } return o; })() +
            '<circle cx="60" cy="34" r="4" fill="#f6e3a8"/><path d="M42 92 H78 L74 112 H46 Z" fill="#b8b0a6" opacity="0.9"/>') +
          ink('<path d="M42 92 H78 L74 112 H46 Z"/><path d="M60 34 L56 26 M60 34 L64 26 M60 34 L60 25"/>') + '</g></svg>';
      case 'wcletter':
        return '<svg class="dwcc-art dwcc-wc dwcc-wcletter" viewBox="8 14 104 92" width="140" height="124" aria-hidden="true"><g class="float">' +
          wc('<rect x="16" y="32" width="88" height="58" fill="#efe3cf" opacity="0.95"/><path d="M16 32 L60 66 L104 32" fill="#e5d6bd" opacity="0.9"/>' +
            '<circle cx="60" cy="64" r="9" fill="#9e0c24" opacity="0.92"/><ellipse cx="78" cy="78" rx="9" ry="3.6" fill="#2f7d4f" transform="rotate(-20 78 78)"/><circle cx="84" cy="80" r="2.6" fill="#c8102e"/>') +
          ink('<rect x="16" y="32" width="88" height="58"/><path d="M16 32 L60 66 L104 32 M16 90 L48 58 M104 90 L72 58"/><path d="M56 62 Q60 58 64 62 Q60 68 56 62"/>') + '</g></svg>';
      case 'wcbirdhouse':
        return '<svg class="dwcc-art dwcc-wc dwcc-wcbhouse" viewBox="14 4 92 112" width="114" height="139" aria-hidden="true">' +
          wc('<rect x="56" y="70" width="8" height="46" fill="#7a5a3e" opacity="0.88"/><rect x="38" y="36" width="44" height="36" fill="#c97a96" opacity="0.88"/>' +
            '<path d="M32 38 L60 14 L88 38 Z" fill="#7a3b2e" opacity="0.88"/><path d="M34 37 L60 14 L86 37" stroke="#eef3f7" stroke-width="3.4" fill="none" opacity="0.95"/>' +
            '<circle cx="60" cy="52" r="6" fill="#3a2414" opacity="0.9"/><rect x="58" y="60" width="4" height="8" fill="#7a5a3e"/>') +
          '<g class="hop">' + wc('<ellipse cx="30" cy="70" rx="8" ry="6" fill="#a6714a" opacity="0.85"/><circle cx="24" cy="66" r="4" fill="#a6714a" opacity="0.85"/><ellipse cx="27" cy="72" rx="4" ry="3" fill="#e2552f" opacity="0.9"/>') +
          ink('<circle cx="23" cy="65" r="0.9" class="dot"/><path d="M20 66 L17 67 L20 68"/>') + '</g>' +
          '<g class="hop h2">' + wc('<ellipse cx="90" cy="72" rx="7" ry="5.4" fill="#4f86c6" opacity="0.85"/><circle cx="96" cy="68" r="3.6" fill="#4f86c6" opacity="0.85"/><ellipse cx="92" cy="74" rx="3.6" ry="2.6" fill="#f2d27a" opacity="0.9"/>') +
          ink('<circle cx="97" cy="67" r="0.9" class="dot"/><path d="M100 68 L103 69 L100 70"/>') + '</g>' +
          ink('<rect x="38" y="36" width="44" height="36"/><path d="M18 76 H102"/>') + '</svg>';
      case 'wcwings':
        h = '<svg class="dwcc-art dwcc-wc dwcc-wcwings" viewBox="6 12 108 92" width="146" height="124" aria-hidden="true"><circle class="halo" cx="60" cy="30" r="12"/>';
        [[-1, 'l'], [1, 'r']].forEach(function (w) {
          var o = '', k;
          for (k = 0; k < 5; k++) { o += '<ellipse cx="' + (60 + w[0] * (14 + k * 8)) + '" cy="' + (58 + k * 4) + '" rx="7" ry="' + (22 - k * 2) + '" fill="' + (k % 2 ? '#e7a9bf' : '#e3c27a') + '" opacity="0.95" transform="rotate(' + (w[0] * (30 + k * 10)) + ' ' + (60 + w[0] * (14 + k * 8)) + ' ' + (58 + k * 4) + ')"/>'; }
          h += '<g class="wing ' + w[1] + '">' + wc(o) + ink('<path d="M60 56 Q' + (60 + w[0] * 30) + ' 40 ' + (60 + w[0] * 50) + ' 54"/>') + '</g>';
        });
        h += ink('<ellipse cx="60" cy="30" rx="10" ry="3"/>');
        return h + '</svg>';
      case 'starcat':
        return '<svg class="dwcc-art dwcc-pet" viewBox="14 6 92 120" width="116" height="151" aria-hidden="true">' +
          catFront({ fur: '#7a5a3e', dark: '#5a3a22', cream: '#a6714a', eye: '#e0b64a', ear: '#d6a6a0', whisker: '#c9b49a', paw: '#7a5a3e',
            top: '<path d="M40 40 Q60 28 80 40" stroke="#d4af55" stroke-width="3" fill="none"/><polygon class="hstar" points="' + starPts(60, 26, 8, 3.4, 5, 0) + '" fill="#f2c14e"/>' }) +
          '<polygon class="tw" points="' + starPts(24, 30, 5, 1.4, 4, 0) + '"/><polygon class="tw" points="' + starPts(100, 70, 4, 1.2, 4, 0) + '" style="animation-delay:1.1s"/></svg>';
      case 'bichon':
        return '<svg class="dwcc-art dwcc-pet" viewBox="14 14 92 112" width="118" height="144" aria-hidden="true">' +
          dogFront({ fur: '#ffffff', ear: '#f2eee8', muzzle: '#ffffff', chest: '#ffffff', paw: '#ffffff', tongue: true, tail: '#ffffff',
            back: '<circle cx="60" cy="56" r="28" fill="#ffffff"/><circle cx="38" cy="44" r="10" fill="#ffffff"/><circle cx="82" cy="44" r="10" fill="#ffffff"/><circle cx="60" cy="30" r="12" fill="#ffffff"/>',
            top: '<path d="M70 34 Q62 26 64 32 Q66 36 70 34 Q78 26 76 32 Q74 36 70 34 Z" fill="#d7263d"/>' }) +
          '<polygon class="tw" points="' + starPts(26, 30, 5, 1.4, 4, 0) + '"/><polygon class="tw" points="' + starPts(98, 66, 4, 1.2, 4, 0) + '" style="animation-delay:1.2s"/></svg>';
      case 'heartballoon':
        return '<svg class="dwcc-art dwcc-hballoon" viewBox="20 4 80 114" width="104" height="148" aria-hidden="true"><g class="float">' +
          '<path class="string" d="M60 70 Q54 86 62 98 Q68 108 60 116"/><path class="bal" d="' + heartPath(60, 40, 30) + '"/>' +
          '<path class="knot" d="M57 70 L63 70 L60 74 Z"/><ellipse class="shine" cx="46" cy="30" rx="5" ry="9" transform="rotate(30 46 30)"/></g></svg>';
      case 'bakingtray':
        h = '<svg class="dwcc-art dwcc-bake" viewBox="4 30 116 74" width="160" height="102" aria-hidden="true">' +
          '<rect class="tray" x="10" y="62" width="82" height="34" rx="4"/>';
        [[24, 72, 's'], [44, 72, 't'], [64, 72, 's'], [80, 72, 'h'], [24, 88, 'h'], [44, 88, 's'], [64, 88, 't']].forEach(function (c, k) {
          if (c[2] === 's') h += '<polygon class="ck" points="' + starPts(c[0], c[1], 7, 3.2, 5, 0) + '"/>';
          else if (c[2] === 't') h += '<polygon class="ck g" points="' + c[0] + ',' + (c[1] - 7) + ' ' + (c[0] + 7) + ',' + (c[1] + 6) + ' ' + (c[0] - 7) + ',' + (c[1] + 6) + '"/>';
          else h += '<path class="ck p" d="' + heartPath(c[0], c[1], 6) + '"/>';
        });
        h += '<g class="pin"><rect class="roll" x="90" y="40" width="30" height="10" rx="5" transform="rotate(-30 105 45)"/><path class="handles" d="M84 58 L90 54 M118 38 L124 34"/></g>';
        [[20, 44, 0], [56, 40, 0.8]].forEach(function (p) { h += '<path class="steam" d="M' + p[0] + ' ' + (p[1] + 14) + ' q-4 -5 0 -10 q4 -5 0 -10" style="animation-delay:' + p[2] + 's"/>'; });
        return h + '</svg>';
      case 'bigem':
        h = '<svg class="dwcc-art dwcc-gem" viewBox="10 10 100 100" width="130" height="130" aria-hidden="true"><g class="spin">' +
          '<polygon class="f0" points="36,46 50,30 70,30 84,46"/><polygon class="f1" points="36,46 84,46 60,96"/>' +
          '<polygon class="f2" points="50,30 60,46 70,30"/><polygon class="f3" points="36,46 60,46 60,96"/>' +
          '<path class="edge" d="M36 46 L50 30 H70 L84 46 L60 96 Z M36 46 H84 M50 30 L60 46 L70 30 M60 46 V96"/></g>';
        [[28, 28, 0], [92, 24, 0.6], [94, 84, 1.2], [24, 80, 1.8]].forEach(function (p) { h += '<polygon class="tw" points="' + starPts(p[0], p[1], 5, 1.4, 4, 0) + '" style="animation-delay:' + p[2] + 's"/>'; });
        return h + '</svg>';
      case 'wcoak':
        h = '<svg class="dwcc-art dwcc-wc dwcc-wcoak" viewBox="6 4 108 108" width="140" height="140" aria-hidden="true"><g class="sway">' +
          wc('<path d="M6 100 Q60 90 114 100 V112 H6 Z" fill="#dde7ef" opacity="0.95"/>' +
            '<path d="M54 100 Q56 74 52 56 H68 Q64 74 66 100 Z" fill="#6b4226" opacity="0.9"/>' +
            '<ellipse cx="60" cy="40" rx="40" ry="28" fill="#b9cbdc" opacity="0.55"/>') +
          ink('<path d="M60 60 Q46 46 30 42 M60 58 Q74 44 92 40 M58 56 Q52 36 44 22 M62 56 Q68 34 78 20 M40 44 Q32 34 22 34 M82 42 Q92 32 100 32 M50 30 L42 26 M72 28 L82 22" stroke-width="1.6"/>') +
          wc('<path d="M30 42 Q40 38 48 40 M88 38 Q80 36 74 40 M40 26 Q46 24 50 26 M74 22 Q78 20 82 22" stroke="#ffffff" stroke-width="2.6" fill="none" opacity="0.9"/>');
        return h + '</g></svg>';
      case 'wcpocketwatch':
        h = '<svg class="dwcc-art dwcc-wc dwcc-wcwatch" viewBox="14 0 92 116" width="114" height="144" aria-hidden="true"><g class="swing">' +
          ink('<path d="M60 0 Q50 12 58 22 Q64 30 60 36" stroke-dasharray="2 2"/>') +
          wc('<circle cx="60" cy="76" r="34" fill="#d4af55" opacity="0.9"/><circle cx="60" cy="76" r="28" fill="#fbf7f0"/><rect x="55" y="36" width="10" height="8" rx="2" fill="#d4af55"/><circle cx="60" cy="38" r="4" fill="none" stroke="#d4af55" stroke-width="2"/>') +
          ink('<circle cx="60" cy="76" r="34"/><circle cx="60" cy="76" r="28"/><path d="M60 50 V54 M60 98 V102 M34 76 H38 M82 76 H86"/>') +
          '<g class="hand m"><path d="M60 76 V56"/></g><g class="hand h"><path d="M60 76 L72 70"/></g><circle class="pin" cx="60" cy="76" r="2"/>';
        return h + '</g></svg>';
      case 'wcsailboat':
        return '<svg class="dwcc-art dwcc-wc dwcc-wcsail" viewBox="4 10 116 96" width="150" height="124" aria-hidden="true">' +
          wc('<path d="M4 86 Q30 80 60 86 Q90 92 120 86 V106 H4 Z" fill="#7fa7c9" opacity="0.75"/>') + '<g class="rock">' +
          wc('<path d="M60 20 L60 76 L30 76 Z" fill="#f6f4ef"/><path d="M64 28 L64 76 L92 76 Z" fill="#c8102e" opacity="0.85"/>' +
            '<path d="M24 80 H98 L88 92 H34 Z" fill="#7a3b2e" opacity="0.9"/>') +
          ink('<path d="M62 16 V80"/><path d="M60 20 L30 76 H60 M64 28 L92 76 H64"/><path d="M24 80 H98 L88 92 H34 Z"/>') + '</g>' +
          ink('<path d="M10 96 Q20 92 30 96 M80 98 Q90 94 100 98"/>') + '</svg>';
      case 'wcchess':
        return '<svg class="dwcc-art dwcc-wc dwcc-wcchess" viewBox="10 8 100 100" width="132" height="132" aria-hidden="true">' +
          wc((function () { var o = '', r, c; for (r = 0; r < 3; r++) { for (c = 0; c < 6; c++) { o += '<rect x="' + (18 + c * 14) + '" y="' + (78 + r * 8) + '" width="14" height="8" fill="' + ((r + c) % 2 ? '#3a2a20' : '#efe3cf') + '" opacity="0.9"/>'; } } return o; })()) +
          '<g class="tilt">' + wc('<path d="M50 78 H70 L66 70 H54 Z M54 70 Q50 56 56 48 H64 Q70 56 66 70 Z" fill="#2b3440" opacity="0.9"/><circle cx="60" cy="44" r="6" fill="#2b3440" opacity="0.9"/>' +
            '<path d="M60 26 V38 M55 31 H65" stroke="#d4af55" stroke-width="3"/>') +
          ink('<path d="M50 78 H70 L66 70 H54 Z M54 70 Q50 56 56 48 H64 Q70 56 66 70"/>') + '</g>' +
          wc('<path d="M84 78 H96 L94 72 H86 Z M86 72 Q84 64 88 60 Q86 54 90 52 Q96 54 94 62 Q98 66 94 72 Z" fill="#efe3cf" opacity="0.95"/>') +
          ink('<path d="M84 78 H96 L94 72 H86 Z M86 72 Q84 64 88 60 Q86 54 90 52 Q96 54 94 62 Q98 66 94 72"/>') + '</svg>';
      case 'wcmap':
        return '<svg class="dwcc-art dwcc-wc dwcc-wcmap" viewBox="6 10 108 96" width="146" height="130" aria-hidden="true">' +
          wc('<path d="M12 24 L42 16 L78 24 L108 16 V92 L78 100 L42 92 L12 100 Z" fill="#efe3cf" opacity="0.95"/>' +
            '<path d="M22 40 Q40 30 52 46 Q60 58 50 70 Q36 78 26 66 Z" fill="#9bb7a0" opacity="0.8"/><path d="M70 30 Q88 34 92 50 Q86 60 74 54 Z" fill="#9bb7a0" opacity="0.8"/>') +
          ink('<path d="M12 24 L42 16 L78 24 L108 16 V92 L78 100 L42 92 L12 100 Z M42 16 V92 M78 24 V100"/><path d="M30 80 Q50 70 62 78 Q72 84 84 72" stroke-dasharray="3 3"/><path d="M82 70 l4 4 M86 70 l-4 4"/>') +
          '<g class="compass"><circle class="cring" cx="88" cy="84" r="11"/><g class="needle"><polygon class="nn" points="88,74 91,84 85,84"/><polygon class="ns" points="88,94 91,84 85,84"/></g></g></svg>';
      case 'tophatcat':
        return '<svg class="dwcc-art dwcc-pet" viewBox="14 0 92 126" width="112" height="153" aria-hidden="true">' +
          catFront({ fur: '#f2e3c6', dark: '#d9c4a0', cream: '#fbf4e6', eye: '#d4842a', ear: '#e8b4a0', whisker: '#c9b49a', paw: '#fbf4e6',
            top: '<g class="tophat"><rect x="44" y="10" width="32" height="26" rx="2" fill="#1a1a1a"/><rect x="38" y="34" width="44" height="6" rx="3" fill="#1a1a1a"/><rect x="44" y="28" width="32" height="5" fill="#c8102e"/></g>' }) +
          '<polygon class="tw" points="' + starPts(24, 30, 5, 1.4, 4, 0) + '"/><polygon class="tw" points="' + starPts(100, 70, 4, 1.2, 4, 0) + '" style="animation-delay:1.1s"/></svg>';
      case 'shepherd':
        return '<svg class="dwcc-art dwcc-pet" viewBox="16 10 90 116" width="116" height="150" aria-hidden="true">' +
          dogFront({ fur: '#c98a4b', ear: '#3a2a20', ears: 'up', muzzle: '#3a2a20', chest: '#e0b07a', paw: '#e0b07a', tongue: true,
            patch: '<path d="M44 46 Q60 30 76 46 Q68 40 60 42 Q52 40 44 46 Z" fill="#3a2a20"/>',
            front: '<path d="M42 78 Q60 90 78 78 L60 100 Z" fill="#c8102e"/><circle cx="54" cy="84" r="1.4" fill="#ffffff"/><circle cx="66" cy="84" r="1.4" fill="#ffffff"/><circle cx="60" cy="90" r="1.4" fill="#ffffff"/>' }) +
          '<polygon class="tw" points="' + starPts(26, 30, 5, 1.4, 4, 0) + '"/><polygon class="tw" points="' + starPts(98, 66, 4, 1.2, 4, 0) + '" style="animation-delay:1.2s"/></svg>';
      case 'golf':
        return '<svg class="dwcc-art dwcc-golf" viewBox="4 20 116 86" width="156" height="116" aria-hidden="true">' +
          '<ellipse class="green" cx="62" cy="92" rx="56" ry="12"/><ellipse class="hole" cx="90" cy="92" rx="6" ry="2.4"/>' +
          '<line class="flagpole" x1="90" y1="92" x2="90" y2="40"/><path class="flag" d="M90 40 L110 46 L90 54 Z"/>' +
          '<g class="putt"><circle class="ball" cx="30" cy="88" r="4.6"/><circle class="dimple" cx="29" cy="87" r="0.8"/></g>' +
          '<g class="club"><path class="shaft" d="M14 30 L26 84"/><path class="head" d="M22 84 H34 V90 H22 Z"/></g>' +
          '<path class="snowcap" d="M10 90 Q30 84 50 90" /></svg>';
      case 'campfire':
        h = '<svg class="dwcc-art dwcc-camp" viewBox="10 14 100 96" width="132" height="127" aria-hidden="true"><circle class="glow" cx="56" cy="80" r="26"/>' +
          '<path class="log" d="M32 98 L80 86 M36 86 L84 98"/>';
        [[48, 88, 0], [58, 86, 1], [66, 89, 2]].forEach(function (f) { h += flameSvg(f[0], f[1], f[2]); });
        h += '<g class="toast"><path class="stick" d="M108 30 L66 66"/><rect class="mallow" x="60" y="62" width="10" height="9" rx="2" transform="rotate(-40 65 66)"/></g>';
        [[50, 60, 0], [60, 56, 0.6], [56, 50, 1.2]].forEach(function (s) { h += '<circle class="spark" cx="' + s[0] + '" cy="' + s[1] + '" r="1.4" style="animation-delay:' + s[2] + 's"/>'; });
        return h + '</svg>';
      case 'kite':
        return '<svg class="dwcc-art dwcc-kite" viewBox="6 4 108 112" width="138" height="143" aria-hidden="true">' +
          '<path class="line" d="M12 112 Q40 90 70 46"/><g class="fly">' +
          '<polygon class="k0" points="78,10 98,40 78,60 58,40"/><polygon class="k1" points="78,10 98,40 78,40"/><polygon class="k1" points="58,40 78,40 78,60"/>' +
          '<path class="spar" d="M78 10 V60 M58 40 H98"/><path class="tail" d="M78 60 Q70 74 80 84 Q90 94 82 106"/>' +
          '<path class="bow b0" d="M76 72 l-6 -4 v8 z M80 72 l6 -4 v8 z"/><path class="bow b1" d="M82 94 l-6 -4 v8 z M86 94 l6 -4 v8 z"/></g></svg>';
      case 'wcrocker':
        return '<svg class="dwcc-art dwcc-wc dwcc-wcrocker" viewBox="10 6 100 104" width="132" height="137" aria-hidden="true"><g class="rock">' +
          wc('<path d="M30 96 Q60 110 92 96" stroke="#7a5a3e" stroke-width="5" fill="none" opacity="0.88"/>' +
            '<path d="M36 20 V84 M76 20 V84" stroke="#8a5a3b" stroke-width="5" opacity="0.88"/><path d="M36 26 H76 M36 40 H76" stroke="#8a5a3b" stroke-width="4" opacity="0.88"/>' +
            '<rect x="30" y="70" width="56" height="8" fill="#8a5a3b" opacity="0.88"/><path d="M38 86 L36 98 M80 86 L82 98" stroke="#8a5a3b" stroke-width="4" opacity="0.88"/>' +
            '<path d="M38 30 Q58 36 76 30 V70 Q60 96 40 90 Z" fill="#c8102e" opacity="0.75"/><path d="M40 46 H74 M40 58 H74" stroke="#f4efe6" stroke-width="3" opacity="0.8"/>' +
            '<rect x="56" y="62" width="20" height="10" rx="4" fill="#e7a9bf" opacity="0.9"/>') +
          ink('<path d="M38 30 Q58 36 76 30 V70 Q60 96 40 90 Z"/><path d="M44 36 v50 M52 37 v52 M60 37 v50 M68 36 v44" stroke-opacity="0.3"/>') + '</g></svg>';
      case 'wcmixbowl':
        return '<svg class="dwcc-art dwcc-wc dwcc-wcbowl" viewBox="6 16 112 90" width="150" height="120" aria-hidden="true">' +
          wc('<ellipse cx="54" cy="100" rx="46" ry="5" fill="#d9cdbb" opacity="0.8"/>' +
            '<path d="M14 56 H94 Q92 96 54 98 Q16 96 14 56 Z" fill="#e7d3b0" opacity="0.92"/><ellipse cx="54" cy="56" rx="40" ry="8" fill="#f6eedd"/>' +
            '<path d="M18 70 H90" stroke="#2f6b8a" stroke-width="4" opacity="0.6"/><path d="M20 78 H88" stroke="#2f6b8a" stroke-width="2" opacity="0.5"/>' +
            '<ellipse cx="102" cy="90" rx="7" ry="9" fill="#f4ede0"/><ellipse cx="112" cy="94" rx="6" ry="8" fill="#e8d6bd"/>') +
          '<g class="stir">' + wc('<path d="M54 56 L84 20" stroke="#a6714a" stroke-width="5" stroke-linecap="round" opacity="0.92"/><ellipse cx="52" cy="58" rx="6" ry="4" fill="#a6714a" opacity="0.92"/>') + '</g>' +
          ink('<ellipse cx="54" cy="56" rx="40" ry="8"/><path d="M14 56 Q16 96 54 98 Q92 96 94 56"/>') +
          '<circle class="puff" cx="40" cy="48" r="3"/><circle class="puff" cx="66" cy="46" r="2.4" style="animation-delay:0.7s"/></svg>';
      case 'wcphoto':
        return '<svg class="dwcc-art dwcc-wc dwcc-wcphoto" viewBox="14 4 92 110" width="114" height="136" aria-hidden="true"><g class="tilt">' +
          wc('<rect x="24" y="20" width="72" height="84" fill="#d4af55" opacity="0.9"/><rect x="32" y="28" width="56" height="64" fill="#e7eef4"/>' +
            '<circle cx="50" cy="56" r="7" fill="#a6714a" opacity="0.8"/><path d="M40 92 Q40 68 50 68 Q60 68 60 92 Z" fill="#c8102e" opacity="0.75"/>' +
            '<circle cx="72" cy="60" r="6" fill="#7a5a3e" opacity="0.8"/><path d="M63 92 Q63 72 72 72 Q81 72 81 92 Z" fill="#2f6b48" opacity="0.75"/>' +
            '<ellipse cx="34" cy="22" rx="9" ry="3.6" fill="#2f7d4f" transform="rotate(-25 34 22)"/><ellipse cx="42" cy="20" rx="9" ry="3.6" fill="#5f9e5c" transform="rotate(15 42 20)"/><circle cx="38" cy="23" r="3" fill="#c8102e"/>') +
          ink('<rect x="24" y="20" width="72" height="84"/><rect x="32" y="28" width="56" height="64"/><path d="M60 20 L60 10"/><path d="' + heartPath(61, 42, 4) + '"/>') + '</g></svg>';
      case 'wcquilt':
        h = '<svg class="dwcc-art dwcc-wc dwcc-wcquilt" viewBox="10 10 100 100" width="132" height="132" aria-hidden="true"><g class="wave">';
        var qc = ['#e7a9bf', '#9bb7a0', '#f2d27a', '#b9a7e0', '#c8102e', '#9cc5e0'], q = '', qi = '', r, c;
        for (r = 0; r < 4; r++) { for (c = 0; c < 4; c++) { q += '<rect x="' + (20 + c * 20) + '" y="' + (20 + r * 20) + '" width="20" height="20" fill="' + qc[(r * 4 + c * 3) % qc.length] + '" opacity="0.85"/>'; qi += '<rect x="' + (22 + c * 20) + '" y="' + (22 + r * 20) + '" width="16" height="16" stroke-dasharray="2 2"/>'; } }
        h += wc(q + '<path d="' + heartPath(60, 60, 14) + '" fill="#c8102e" opacity="0.9"/>') + ink(qi + '<rect x="20" y="20" width="80" height="80"/>');
        return h + '</g></svg>';
      case 'wcmincepies':
        h = '<svg class="dwcc-art dwcc-wc dwcc-wcmince" viewBox="6 30 112 74" width="160" height="106" aria-hidden="true">' +
          wc('<ellipse cx="62" cy="88" rx="52" ry="12" fill="#f4f1ec"/>');
        [[36, 80], [62, 84], [88, 80], [50, 72], [76, 72]].forEach(function (p) {
          h += wc('<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="12" ry="6" fill="#d9a865" opacity="0.92"/><polygon points="' + starPts(p[0], p[1] - 2, 7, 3, 5, 0) + '" fill="#e8c08a" opacity="0.95"/>') +
            ink('<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="12" ry="6"/>');
        });
        [[40, 50, 0], [62, 46, 0.6], [84, 50, 1.2]].forEach(function (s) { h += '<circle class="sugar" cx="' + s[0] + '" cy="' + s[1] + '" r="1.4" style="animation-delay:' + s[2] + 's"/>'; });
        return h + '</svg>';
      case 'slippercat':
        return '<svg class="dwcc-art dwcc-pet" viewBox="14 14 92 112" width="118" height="144" aria-hidden="true">' +
          catFront({ fur: '#8e959c', dark: '#6f767d', cream: '#ffffff', eye: '#7cb342', ear: '#f0b8b8', whisker: '#ffffff', paw: '#ffffff', tail: '#8e959c',
            under: '<path d="M60 44 L54 64 H66 Z" fill="#ffffff"/>',
            front: '<path d="M24 104 Q24 92 40 92 H84 Q100 92 100 106 Q100 122 84 122 H40 Q24 122 24 104 Z" fill="#f08aa0"/>' +
              '<path d="M30 96 Q60 86 94 96" stroke="#ffffff" stroke-width="7" stroke-linecap="round" fill="none"/>' }) + '</svg>';
      case 'scottie':
        return '<svg class="dwcc-art dwcc-pet" viewBox="16 14 90 112" width="118" height="146" aria-hidden="true">' +
          dogFront({ fur: '#2b2b2b', ear: '#1a1a1a', ears: 'up', muzzle: '#3a3a3a', chest: '#3a3a3a', paw: '#2b2b2b', eye: '#d9c4a0',
            face: '<path d="M44 62 Q46 88 60 90 Q74 88 76 62 Q66 70 60 68 Q54 70 44 62 Z" fill="#6a6a6a"/><path d="M46 64 l-2 6 M50 68 l-1 7 M70 68 l1 7 M74 64 l2 6" stroke="#8a8a8a" stroke-width="1.2"/><path d="M45 47 L57 50 M75 47 L63 50" stroke="#8a8a8a" stroke-width="3.4" stroke-linecap="round"/>',
            front: '<path d="M42 78 Q60 88 78 78 L78 85 Q60 95 42 85 Z" fill="#c8102e"/><path d="M42 81 H78 M50 78 V88 M60 80 V92 M70 78 V88" stroke="#2f7d4f" stroke-width="1.6"/><path d="M68 86 L72 104 L64 104 L62 88 Z" fill="#c8102e"/>' }) +
          '<polygon class="tw" points="' + starPts(26, 30, 5, 1.4, 4, 0) + '"/><polygon class="tw" points="' + starPts(98, 66, 4, 1.2, 4, 0) + '" style="animation-delay:1.2s"/></svg>';
      case 'sewingtin':
        return '<svg class="dwcc-art dwcc-tin" viewBox="6 20 112 88" width="152" height="119" aria-hidden="true">' +
          '<g class="lid"><ellipse cx="44" cy="44" rx="34" ry="10"/><ellipse class="rim" cx="44" cy="44" rx="28" ry="7"/></g>' +
          '<path class="body" d="M40 74 V96 Q76 108 112 96 V74 Z"/><ellipse class="top" cx="76" cy="74" rx="36" ry="10"/>' +
          '<rect class="sp s0" x="54" y="62" width="10" height="14" rx="2"/><rect class="sp s1" x="68" y="60" width="10" height="16" rx="2"/><rect class="sp s2" x="82" y="62" width="10" height="14" rx="2"/>' +
          '<path class="pins" d="M96 70 L104 58 M100 72 L110 62"/><circle class="pinhead" cx="104" cy="58" r="2"/><circle class="pinhead" cx="110" cy="62" r="2"/>' +
          '<path class="thread" d="M64 70 Q76 50 90 60"/></svg>';
      case 'hottie':
        return '<svg class="dwcc-art dwcc-hottie" viewBox="20 6 80 108" width="104" height="141" aria-hidden="true"><g class="squish">' +
          '<rect class="neck" x="52" y="12" width="16" height="14" rx="3"/><rect class="cap" x="50" y="8" width="20" height="6" rx="2"/>' +
          '<path class="bottle" d="M34 34 Q34 24 46 24 H74 Q86 24 86 34 V96 Q86 108 74 108 H46 Q34 108 34 96 Z"/>' +
          '<path class="knit" d="M38 44 H82 M38 52 H82 M38 88 H82 M38 96 H82"/><path class="heart" d="' + heartPath(60, 70, 12) + '"/></g></svg>';
      case 'trifle':
        return '<svg class="dwcc-art dwcc-trifle" viewBox="10 10 100 100" width="130" height="130" aria-hidden="true">' +
          '<path class="glass" d="M20 40 H100 L92 92 Q60 102 28 92 Z"/>' +
          '<path class="sponge" d="M26 76 H94 L92 92 Q60 102 28 92 Z"/><path class="jelly" d="M23 62 H97 L95 76 H25 Z"/><path class="custard" d="M21 50 H99 L97 62 H23 Z"/>' +
          '<path class="cream" d="M20 46 Q26 34 34 42 Q40 30 48 40 Q54 28 62 38 Q70 28 76 40 Q84 30 88 42 Q96 34 100 46 Z"/>' +
          '<circle class="cherry" cx="60" cy="32" r="5"/><path class="cstem" d="M60 28 Q62 20 68 18"/>' +
          '<ellipse class="foot" cx="60" cy="104" rx="22" ry="4"/><path class="stem" d="M60 96 V102"/></svg>';
      case 'wcbarrow':
        return '<svg class="dwcc-art dwcc-wc dwcc-wcbarrow" viewBox="4 10 116 96" width="150" height="124" aria-hidden="true">' +
          wc('<path d="M4 98 Q60 90 120 98 V106 H4 Z" fill="#dde7ef" opacity="0.95"/>' + pine(62, 64, 40, 30) +
            '<path d="M22 64 H96 L86 86 H34 Z" fill="#c8102e" opacity="0.85"/><rect x="74" y="54" width="14" height="12" fill="#d4af55" opacity="0.9"/>' +
            '<circle cx="40" cy="92" r="8" fill="#2b2b2b" opacity="0.85"/>') +
          ink('<path d="M22 64 H96 L86 86 H34 Z M96 66 L116 58 M86 86 L90 98 M40 84 V92"/><circle cx="40" cy="92" r="8"/>') + '</svg>';
      case 'wcradio':
        h = '<svg class="dwcc-art dwcc-wc dwcc-wcradio" viewBox="10 10 100 96" width="132" height="127" aria-hidden="true"><g class="tilt">' +
          wc('<path d="M22 46 Q22 28 60 28 Q98 28 98 46 V92 H22 Z" fill="#a6714a" opacity="0.9"/><rect x="30" y="44" width="38" height="40" rx="4" fill="#e8d3b5" opacity="0.95"/>' +
            '<rect x="74" y="46" width="16" height="8" fill="#f6e3a8"/><circle cx="82" cy="68" r="5" fill="#7a5a3e" opacity="0.9"/><circle cx="82" cy="80" r="3.6" fill="#7a5a3e" opacity="0.9"/>') +
          ink('<path d="M22 46 Q22 28 60 28 Q98 28 98 46 V92 H22 Z"/><path d="M34 50 V80 M40 50 V80 M46 50 V80 M52 50 V80 M58 50 V80 M64 50 V80"/><path d="M76 50 H88"/>') + '</g>';
        [[96, 30, 0], [104, 46, 0.8], [18, 34, 1.6]].forEach(function (n) {
          h += '<g class="note" style="animation-delay:' + n[2] + 's"><ellipse cx="' + n[0] + '" cy="' + n[1] + '" rx="3.6" ry="2.6" transform="rotate(-20 ' + n[0] + ' ' + n[1] + ')"/><path d="M' + (n[0] + 3) + ' ' + (n[1] - 1) + ' V' + (n[1] - 13) + '"/></g>';
        });
        return h + '</svg>';
      case 'wcshed':
        return '<svg class="dwcc-art dwcc-wc dwcc-wcshed" viewBox="6 10 108 96" width="146" height="130" aria-hidden="true">' +
          wc('<path d="M6 98 Q60 90 114 98 V106 H6 Z" fill="#dde7ef" opacity="0.95"/>' +
            '<rect x="26" y="50" width="64" height="46" fill="#6f8a6a" opacity="0.88"/><path d="M20 52 L58 30 L96 52 Z" fill="#4e3a26" opacity="0.88"/>' +
            '<path d="M22 51 L58 30 L94 51" stroke="#eef3f7" stroke-width="3.4" fill="none" opacity="0.95"/><rect x="62" y="62" width="18" height="34" fill="#4e5f4a" opacity="0.9"/>' +
            '<rect x="34" y="60" width="18" height="14" fill="#f6e3a8" opacity="0.9"/>' +
            '<circle cx="71" cy="70" r="6" fill="none" stroke="#2f7d4f" stroke-width="3"/><circle cx="71" cy="75" r="1.8" fill="#c8102e"/>' +
            '<path d="M96 96 V70 M92 74 L96 70 L100 74" stroke="#7a5a3e" stroke-width="2.4" fill="none" opacity="0.9"/>') +
          ink('<rect x="26" y="50" width="64" height="46"/><path d="M26 58 H90 M26 66 H62 M26 74 H62 M26 82 H62 M26 90 H62 M43 60 V74 M34 67 H52"/>') + '</svg>';
      case 'wccardigan':
        return '<svg class="dwcc-art dwcc-wc dwcc-wccardi" viewBox="6 2 108 114" width="132" height="139" aria-hidden="true"><g class="swing">' +
          ink('<path d="M60 22 V14 Q60 6 66 6 Q72 6 72 12 M60 22 L24 40 H96 Z"/>') +
          wc('<path d="M30 36 L48 30 L58 50 V112 H30 V64 L22 82 L8 74 Z" fill="#8a7a62" opacity="0.88"/>' +
            '<path d="M90 36 L72 30 L62 50 V112 H90 V64 L98 82 L112 74 Z" fill="#8a7a62" opacity="0.88"/>' +
            '<ellipse cx="16" cy="66" rx="5" ry="7" fill="#7a3b2e" opacity="0.7" transform="rotate(-30 16 66)"/><ellipse cx="104" cy="66" rx="5" ry="7" fill="#7a3b2e" opacity="0.7" transform="rotate(30 104 66)"/>' +
            '<rect x="36" y="76" width="16" height="12" fill="#7a6a54" opacity="0.8"/><rect x="68" y="76" width="16" height="12" fill="#7a6a54" opacity="0.8"/>') +
          ink('<circle cx="54" cy="58" r="1.8" class="dot"/><circle cx="54" cy="72" r="1.8" class="dot"/><circle cx="54" cy="86" r="1.8" class="dot"/><circle cx="54" cy="100" r="1.8" class="dot"/>' +
            '<path d="M30 104 H58 M62 104 H90 M30 108 H58 M62 108 H90"/>') + '</g></svg>';
      case 'wclogbasket':
        h = '<svg class="dwcc-art dwcc-wc dwcc-wclogs" viewBox="6 20 112 86" width="152" height="117" aria-hidden="true">' +
          wc('<path d="M18 64 H86 L80 98 H24 Z" fill="#a6714a" opacity="0.88"/>' +
            '<circle cx="34" cy="60" r="9" fill="#8a5a3b" opacity="0.9"/><circle cx="52" cy="58" r="9" fill="#8a5a3b" opacity="0.9"/><circle cx="70" cy="60" r="9" fill="#8a5a3b" opacity="0.9"/><circle cx="44" cy="46" r="8" fill="#8a5a3b" opacity="0.9"/><circle cx="62" cy="46" r="8" fill="#8a5a3b" opacity="0.9"/>' +
            '<circle cx="34" cy="60" r="5" fill="#d9b98a"/><circle cx="52" cy="58" r="5" fill="#d9b98a"/><circle cx="70" cy="60" r="5" fill="#d9b98a"/><circle cx="44" cy="46" r="4.4" fill="#d9b98a"/><circle cx="62" cy="46" r="4.4" fill="#d9b98a"/>' +
            '<ellipse cx="80" cy="50" rx="9" ry="3.6" fill="#2f7d4f" transform="rotate(-25 80 50)"/><circle cx="84" cy="52" r="2.6" fill="#c8102e"/>') +
          ink('<path d="M18 64 H86 L80 98 H24 Z M22 74 H84 M24 84 H82"/><path d="M28 64 Q52 36 76 64"/>') +
          '<circle class="glow" cx="102" cy="80" r="16"/>';
        [[98, 90, 0], [106, 90, 1]].forEach(function (f) { h += flameSvg(f[0], f[1], f[2]); });
        return h + '</svg>';
      case 'crosswordcat':
        return '<svg class="dwcc-art dwcc-pet" viewBox="14 14 96 112" width="120" height="140" aria-hidden="true">' +
          catFront({ fur: '#6f767d', dark: '#4e5560', cream: '#9aa3ab', eye: '#e0b64a', ear: '#d9a0a0', whisker: '#c9ced6', paw: '#6f767d', tail: '#6f767d',
            front: '<g transform="rotate(-8 60 108)"><rect x="34" y="96" width="52" height="28" fill="#f4f1ec"/>' +
              '<path d="M38 100 H58 M38 104 H56 M38 108 H58" stroke="#9aa3ab" stroke-width="1.4"/>' +
              '<rect x="62" y="99" width="20" height="20" fill="#ffffff" stroke="#3a3a40" stroke-width="0.8"/><path d="M67 99 V119 M72 99 V119 M77 99 V119 M62 104 H82 M62 109 H82 M62 114 H82" stroke="#3a3a40" stroke-width="0.6"/>' +
              '<rect x="67" y="104" width="5" height="5" fill="#3a3a40"/><rect x="77" y="109" width="5" height="5" fill="#3a3a40"/></g>' +
              '<path d="M88 92 L100 80" stroke="#d7263d" stroke-width="3" stroke-linecap="round"/>' }) + '</svg>';
      case 'borderterrier':
        return '<svg class="dwcc-art dwcc-pet" viewBox="16 14 96 112" width="122" height="142" aria-hidden="true">' +
          dogFront({ fur: '#a87a4f', ear: '#6b4a2f', muzzle: '#7a5a3e', chest: '#c9a27a', paw: '#c9a27a', tail: '#a87a4f',
            face: '<path d="M48 64 Q50 76 60 78 Q70 76 72 64 Q66 70 60 68 Q54 70 48 64 Z" fill="#8a6a4a"/>',
            top: '<path d="M54 70 Q66 74 78 72 Q96 70 104 92 Q108 108 98 118" stroke="#c8102e" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="54" cy="70" r="2.6" fill="#d4af55"/>' }) + '</svg>';
      case 'dominoes':
        h = '<svg class="dwcc-art dwcc-dom" viewBox="4 40 116 60" width="164" height="85" aria-hidden="true">';
        for (i = 0; i < 6; i++) {
          var dx = 14 + i * 17;
          h += '<g class="dm" style="transform-origin:' + (dx + 5) + 'px 92px;animation-delay:' + (i * 0.25).toFixed(2) + 's"><rect x="' + dx + '" y="52" width="10" height="40" rx="2"/><path class="split" d="M' + dx + ' 72 H' + (dx + 10) + '"/>' +
            '<circle class="pip" cx="' + (dx + 5) + '" cy="' + (i % 2 ? 58 : 62) + '" r="1.4"/><circle class="pip" cx="' + (dx + 5) + '" cy="82" r="1.4"/>' + (i % 3 ? '<circle class="pip" cx="' + (dx + 5) + '" cy="66" r="1.4"/>' : '') + '</g>';
        }
        return h + '<path class="table" d="M6 93 H118"/></svg>';
      case 'quiztv':
        h = '<svg class="dwcc-art dwcc-tv" viewBox="10 4 100 110" width="122" height="134" aria-hidden="true">' +
          '<path class="ant" d="M50 26 L38 6 M70 26 L82 6"/><rect class="box" x="18" y="26" width="84" height="66" rx="10"/>' +
          '<rect class="screen" x="26" y="34" width="56" height="50" rx="8"/><text class="q" x="54" y="72">?</text>' +
          '<circle class="knob" cx="92" cy="44" r="4"/><circle class="knob" cx="92" cy="58" r="4"/><path class="leg" d="M34 92 L28 106 M86 92 L92 106"/>';
        [[30, 40, 0], [76, 42, 0.6], [40, 80, 1.2]].forEach(function (p) { h += '<polygon class="tw" points="' + starPts(p[0], p[1], 3.6, 1, 4, 0) + '" style="animation-delay:' + p[2] + 's"/>'; });
        return h + '</svg>';
      case 'grandadmug':
        h = '<svg class="dwcc-art dwcc-gmug" viewBox="10 6 100 104" width="132" height="137" aria-hidden="true">';
        [46, 60, 74].forEach(function (x, k) { h += '<path class="steam" d="M' + x + ' 34 q-5 -6 0 -12 q5 -6 0 -12" style="animation-delay:' + (k * 0.8) + 's"/>'; });
        return h + '<ellipse class="saucer" cx="60" cy="104" rx="42" ry="5"/><path class="handle" d="M86 54 Q106 54 104 74 Q102 92 84 90"/>' +
          '<path class="mug" d="M28 40 H90 L86 98 Q85 104 78 104 H40 Q33 104 32 98 Z"/><ellipse class="tea" cx="59" cy="40" rx="31" ry="5"/>' +
          '<rect class="band" x="31" y="58" width="56" height="18"/><text class="word" x="59" y="71">GRANDAD</text>' +
          '<path class="heart" d="' + heartPath(59, 88, 6) + '"/></svg>';
      case 'wcjoinedhearts':
        return '<svg class="dwcc-art dwcc-wc dwcc-wcjoin" viewBox="10 10 100 100" width="132" height="132" aria-hidden="true"><g class="beat">' +
          wc('<path d="' + heartPath(48, 58, 26) + '" fill="#e7a9bf" opacity="0.8"/><path d="' + heartPath(72, 62, 26) + '" fill="#c8102e" opacity="0.7"/>') +
          ink('<path d="' + heartPath(48, 58, 26) + '"/><path d="' + heartPath(72, 62, 26) + '"/>') + '</g></svg>';
      case 'wcnest':
        h = '<svg class="dwcc-art dwcc-wc dwcc-wcnest" viewBox="6 30 112 76" width="156" height="106" aria-hidden="true">' +
          wc('<path d="M6 76 Q60 66 118 58" stroke="#7a5a3e" stroke-width="5" fill="none" opacity="0.85"/><path d="M10 72 Q60 62 114 55" stroke="#dde7ef" stroke-width="2.6" fill="none" opacity="0.9"/>' +
            '<path d="M32 70 Q34 92 60 92 Q86 92 88 70 Z" fill="#a6714a" opacity="0.85"/>' +
            '<ellipse cx="50" cy="70" rx="7" ry="9" fill="#9cc5e0" opacity="0.95"/><ellipse cx="62" cy="68" rx="7" ry="9" fill="#9cc5e0" opacity="0.95"/><ellipse cx="72" cy="71" rx="6" ry="8" fill="#b9d7ea" opacity="0.95"/>') +
          ink('<path d="M32 70 Q34 92 60 92 Q86 92 88 70 M36 78 Q60 86 84 78 M40 86 Q60 90 80 86"/>');
        return h + '<polygon class="tw" points="' + starPts(92, 40, 4.5, 1.3, 4, 0) + '"/><polygon class="tw" points="' + starPts(24, 50, 4, 1.2, 4, 0) + '" style="animation-delay:1s"/></svg>';
      case 'wctwobirds':
        h = '<svg class="dwcc-art dwcc-wc dwcc-wcbirds2" viewBox="6 30 112 72" width="156" height="100" aria-hidden="true">' +
          wc('<path d="M6 86 Q60 76 118 82" stroke="#7a5a3e" stroke-width="4" fill="none" opacity="0.85"/>');
        [[44, 1, '#e08aa0'], [74, -1, '#4f86c6']].forEach(function (b, k) {
          var x = b[0], m = b[1];
          h += '<g class="hop" style="animation-delay:' + (k * 1.4) + 's;transform-origin:' + x + 'px 84px">' +
            wc('<ellipse cx="' + x + '" cy="72" rx="12" ry="10" fill="' + b[2] + '" opacity="0.88"/><circle cx="' + (x + m * 9) + '" cy="62" r="6.5" fill="' + b[2] + '" opacity="0.88"/>' +
              '<ellipse cx="' + (x + m * 3) + '" cy="75" rx="6" ry="5" fill="#f6eedd"/><path d="M' + (x - m * 10) + ' 72 L' + (x - m * 20) + ' 66 L' + (x - m * 16) + ' 76 Z" fill="' + b[2] + '" opacity="0.88"/>') +
            ink('<circle cx="' + (x + m * 10) + '" cy="61" r="1" class="dot"/><path d="M' + (x + m * 15) + ' 61 L' + (x + m * 19) + ' 62 L' + (x + m * 15) + ' 63"/>') + '</g>';
        });
        return h + '<path class="rise" d="' + heartPath(59, 50, 5) + '"/></svg>';
      case 'wcstringlights':
        h = '<svg class="dwcc-art dwcc-wc dwcc-wclights" viewBox="0 10 130 90" width="156" height="108" aria-hidden="true">' + ink('<path d="M4 24 Q34 60 64 40 Q96 18 126 52"/>');
        [[14, 38, 'c0'], [30, 52, 'c1'], [48, 52, 'c2'], [64, 42, 'c3'], [82, 30, 'c0'], [100, 30, 'c1'], [116, 42, 'c2']].forEach(function (b, k) {
          h += '<g class="glowb" style="animation-delay:' + (k * 0.3).toFixed(1) + 's">' + wc('<ellipse cx="' + b[0] + '" cy="' + (b[1] + 9) + '" rx="5" ry="7" fill="' + ['#f2d27a', '#e08aa0', '#7fc6a4', '#9cc5e0'][+b[2].slice(1)] + '" opacity="0.95"/>') +
            '<rect x="' + (b[0] - 2.5) + '" y="' + (b[1] - 1) + '" width="5" height="4" fill="#4a4a4a"/></g>';
        });
        return h + '</svg>';
      case 'wcjarflowers':
        return '<svg class="dwcc-art dwcc-wc dwcc-wcjarf" viewBox="18 4 84 112" width="104" height="139" aria-hidden="true"><g class="sway">' +
          wc('<path d="M60 70 L48 30 M60 70 L60 22 M60 70 L72 32 M60 70 L40 46 M60 70 L80 48" stroke="#5f8a4f" stroke-width="2.2" opacity="0.85"/>' +
            '<circle cx="48" cy="28" r="8" fill="#f2d27a" opacity="0.9"/><circle cx="60" cy="20" r="9" fill="#e7a9bf" opacity="0.9"/><circle cx="72" cy="30" r="8" fill="#f6eef2"/>' +
            '<circle cx="40" cy="44" r="5" fill="#c8102e" opacity="0.85"/><circle cx="80" cy="46" r="5" fill="#b9a7e0" opacity="0.9"/>' +
            '<path d="M40 64 H80 V106 Q80 112 74 112 H46 Q40 112 40 106 Z" fill="#cfe2ee" opacity="0.6"/><path d="M38 64 H82" stroke="#c9a46a" stroke-width="5" opacity="0.9"/>') +
          ink('<path d="M40 64 H80 V106 Q80 112 74 112 H46 Q40 112 40 106 Z"/><circle cx="72" cy="30" r="8"/><path d="M50 74 L54 70"/>') + '</g></svg>';
      case 'heartcat':
        return '<svg class="dwcc-art dwcc-pet" viewBox="14 14 92 112" width="118" height="144" aria-hidden="true">' +
          catFront({ fur: '#f3e2c6', dark: '#d9c4a0', cream: '#ffffff', eye: '#4fa3d1', ear: '#f4b7a0', whisker: '#c9b49a', paw: '#ffffff',
            front: '<path class="pet-heart" d="' + heartPath(60, 100, 14) + '" fill="#e08aa0"/><path d="' + heartPath(60, 100, 9) + '" fill="none" stroke="#ffffff" stroke-width="1.2" stroke-dasharray="2 2"/>' }) +
          '<polygon class="tw" points="' + starPts(24, 30, 5, 1.4, 4, 0) + '"/><polygon class="tw" points="' + starPts(100, 70, 4, 1.2, 4, 0) + '" style="animation-delay:1.1s"/></svg>';
      case 'doodle':
        return '<svg class="dwcc-art dwcc-pet" viewBox="14 12 92 114" width="118" height="146" aria-hidden="true">' +
          dogFront({ fur: '#e0a46a', ear: '#c98a4b', muzzle: '#f0c79a', chest: '#f0c79a', paw: '#f0c79a', tongue: true, tail: '#e0a46a',
            back: '<circle cx="40" cy="44" r="9" fill="#e0a46a"/><circle cx="52" cy="36" r="9" fill="#e0a46a"/><circle cx="68" cy="36" r="9" fill="#e0a46a"/><circle cx="80" cy="44" r="9" fill="#e0a46a"/>',
            top: '<circle cx="48" cy="38" r="6" fill="#e0a46a"/><circle cx="60" cy="34" r="7" fill="#e0a46a"/><circle cx="72" cy="38" r="6" fill="#e0a46a"/>',
            front: '<path d="M60 82 Q48 72 49 81 Q50 88 60 82 Q72 72 71 81 Q70 88 60 82 Z" fill="#c8102e"/>' }) +
          '<polygon class="tw" points="' + starPts(26, 30, 5, 1.4, 4, 0) + '"/><polygon class="tw" points="' + starPts(98, 66, 4, 1.2, 4, 0) + '" style="animation-delay:1.2s"/></svg>';
      case 'heartkey':
        return '<svg class="dwcc-art dwcc-hkey" viewBox="10 10 100 100" width="130" height="130" aria-hidden="true"><g class="swing">' +
          '<path class="ribbon" d="M60 10 V30"/><path class="bow" d="M60 30 Q48 20 50 28 Q52 34 60 30 Q72 20 70 28 Q68 34 60 30 Z"/>' +
          '<path class="bowk" d="' + heartPath(60, 50, 16) + '"/><path class="hole" d="' + heartPath(60, 50, 7) + '"/>' +
          '<path class="shaft" d="M60 64 V104"/><path class="teeth" d="M60 90 H70 V96 H64 M60 100 H68"/></g></svg>';
      case 'familytree':
        h = '<svg class="dwcc-art dwcc-ftree" viewBox="10 6 100 108" width="124" height="134" aria-hidden="true">' +
          '<path class="trunk" d="M54 112 Q56 86 50 70 M66 112 Q64 86 70 70 M58 112 V60 M50 70 Q38 58 32 48 M70 70 Q82 58 88 48 M58 60 Q52 44 46 32 M58 60 Q66 44 74 30"/>';
        [[32, 44], [46, 28], [60, 22], [74, 28], [88, 44], [40, 58], [80, 58], [52, 42], [68, 42], [24, 56], [96, 56]].forEach(function (p, k) {
          h += '<path class="hleaf c' + (k % 3) + '" d="' + heartPath(p[0], p[1], 6) + '" style="animation-delay:' + (k * 0.2).toFixed(1) + 's"/>';
        });
        return h + '</svg>';
      case 'tagbox':
        return '<svg class="dwcc-art dwcc-tagbox" viewBox="10 10 100 100" width="130" height="130" aria-hidden="true"><g class="hop">' +
          '<rect class="box" x="26" y="48" width="64" height="52" rx="2"/><rect class="lid" x="22" y="40" width="72" height="12" rx="2"/>' +
          '<rect class="rib" x="54" y="40" width="8" height="60"/><path class="bow" d="M58 40 Q44 26 46 36 Q48 44 58 40 Q72 26 70 36 Q68 44 58 40 Z"/></g>' +
          '<g class="tagg"><path class="tag" d="M70 70 L104 62 L108 80 L74 88 Z"/><text class="tagt" x="90" y="78" transform="rotate(-13 90 78)">STEPMUM</text></g></svg>';
      case 'wcpuzzle':
        var pz = function (x, y) { return 'M' + x + ' ' + y + ' h12 q0 -8 6 -8 q6 0 6 8 h12 v12 q8 0 8 6 q0 6 -8 6 v12 h-36 Z'; };
        return '<svg class="dwcc-art dwcc-wc dwcc-wcpuz" viewBox="10 20 104 80" width="146" height="112" aria-hidden="true">' +
          '<g class="left">' + wc('<path d="' + pz(18, 44) + '" fill="#2f6b8a" opacity="0.85"/>') + ink('<path d="' + pz(18, 44) + '"/>') + '</g>' +
          '<g class="right">' + wc('<path d="M62 44 h36 v36 h-36 v-12 q8 0 8 -6 q0 -6 -8 -6 Z" fill="#c8102e" opacity="0.85"/>') + ink('<path d="M62 44 h36 v36 h-36 v-12 q8 0 8 -6 q0 -6 -8 -6 Z"/>') + '</g></svg>';
      case 'wcbridge':
        return '<svg class="dwcc-art dwcc-wc dwcc-wcbridge" viewBox="4 20 116 84" width="156" height="113" aria-hidden="true">' +
          wc('<path d="M4 84 Q60 78 120 84 V104 H4 Z" fill="#7fa7c9" opacity="0.7"/>' + pine(14, 64, 26, 16) + pine(110, 64, 28, 16) +
            '<path d="M20 64 Q60 34 100 64 V74 H86 Q60 54 34 74 H20 Z" fill="#b8b0a6" opacity="0.9"/><path d="M20 62 Q60 32 100 62" stroke="#eef3f7" stroke-width="3" fill="none" opacity="0.95"/>') +
          ink('<path d="M20 64 Q60 34 100 64 V74 H86 Q60 54 34 74 H20 Z"/><path d="M40 52 V58 M52 46 V52 M68 46 V52 M80 52 V58"/><path d="M30 92 Q40 88 50 92 M70 94 Q80 90 90 94"/>') + '</svg>';
      case 'wcfootsteps':
        h = '<svg class="dwcc-art dwcc-wc dwcc-wcsteps" viewBox="10 10 100 100" width="132" height="132" aria-hidden="true">' +
          wc('<ellipse cx="60" cy="62" rx="48" ry="44" fill="#dde7ef" opacity="0.8"/>');
        [[40, 98, 7], [48, 80, 7], [40, 62, 7], [48, 44, 7], [40, 26, 7], [74, 96, 4.4], [80, 84, 4.4], [74, 72, 4.4], [80, 60, 4.4], [74, 48, 4.4], [80, 36, 4.4]].forEach(function (p, k) {
          h += '<g class="step" style="animation-delay:' + (k % 6 * 0.4).toFixed(1) + 's">' + wc('<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="' + (p[2] * 0.6) + '" ry="' + p[2] + '" fill="#7f97ab" opacity="0.75"/>') + '</g>';
        });
        return h + '</svg>';
      case 'wctwopeaks':
        return '<svg class="dwcc-art dwcc-wc dwcc-wcpeaks2" viewBox="4 16 116 88" width="156" height="118" aria-hidden="true"><circle class="sun" cx="78" cy="44" r="12"/>' +
          wc('<path d="M4 96 L44 36 L66 66 L84 46 L120 96 Z" fill="#7f97ab" opacity="0.85"/><path d="M36 48 L44 36 L52 48 L46 46 L42 50 Z M78 54 L84 46 L90 54 L86 52 Z" fill="#ffffff"/>' +
            '<path d="M4 96 Q60 84 120 96 V104 H4 Z" fill="#dde7ef" opacity="0.95"/>') +
          ink('<path d="M24 96 L34 84 L44 92 L54 78 M60 90 L72 80"/>') + '</svg>';
      case 'wcgate':
        return '<svg class="dwcc-art dwcc-wc dwcc-wcgate" viewBox="4 20 116 84" width="156" height="113" aria-hidden="true">' +
          wc('<path d="M4 96 Q60 88 120 96 V104 H4 Z" fill="#dde7ef" opacity="0.95"/><rect x="10" y="50" width="8" height="46" fill="#7a5a3e" opacity="0.88"/><rect x="102" y="50" width="8" height="46" fill="#7a5a3e" opacity="0.88"/>' +
            '<path d="M10 50 Q4 42 14 40 Q24 42 18 50 Z M102 50 Q96 42 106 40 Q116 42 110 50 Z" fill="#eef3f7"/>' +
            '<path d="M24 58 H50 V92 H24 Z" fill="#a6714a" opacity="0.4"/>') +
          '<g class="open">' + ink('<path d="M18 58 H48 V94 H18 M18 70 H48 M18 82 H48 M26 58 V94 M34 58 V94 M42 58 V94"/>') +
          wc('<circle cx="33" cy="64" r="6" fill="none" stroke="#2f7d4f" stroke-width="3"/><circle cx="33" cy="69" r="1.8" fill="#c8102e"/>') + '</g>' +
          ink('<path d="M70 94 H102 V58 H70 Z M70 70 H102 M70 82 H102 M78 58 V94 M86 58 V94 M94 58 V94"/>') + '</svg>';
      case 'catkitten':
        return '<svg class="dwcc-art dwcc-pet dwcc-ck" viewBox="10 14 104 112" width="130" height="140" aria-hidden="true">' +
          '<g transform="translate(-10 0)">' + catFront({ fur: '#8e959c', dark: '#6f767d', cream: '#dfe3e7', eye: '#e0b64a', marks: true, whisker: '#dfe3e7', ear: '#e8b4b4' }) + '</g>' +
          '<g class="kit" transform="translate(52 52) scale(0.58)">' + catFront({ fur: '#e8964a', dark: '#b8652a', cream: '#fbe7d0', eye: '#6aa84f', marks: true, whisker: '#fbe7d0', ear: '#f4b7a0' }) + '</g>' +
          '<path class="rise" d="' + heartPath(70, 40, 5) + '"/></svg>';
      case 'bernese':
        return '<svg class="dwcc-art dwcc-pet" viewBox="16 14 90 112" width="118" height="147" aria-hidden="true">' +
          dogFront({ fur: '#2b2420', ear: '#2b2420', muzzle: '#ffffff', chest: '#ffffff', paw: '#ffffff', tongue: true, tail: '#2b2420',
            blaze: '<path d="M57 36 Q60 34 63 36 L64 60 H56 Z" fill="#ffffff"/>',
            face: '<circle cx="51" cy="47" r="2.6" fill="#b5602f"/><circle cx="69" cy="47" r="2.6" fill="#b5602f"/><path d="M46 62 Q44 70 50 72 M74 62 Q76 70 70 72" stroke="#b5602f" stroke-width="3" fill="none"/>' }) +
          '<polygon class="tw" points="' + starPts(26, 30, 5, 1.4, 4, 0) + '"/><polygon class="tw" points="' + starPts(98, 66, 4, 1.2, 4, 0) + '" style="animation-delay:1.2s"/></svg>';
      case 'ladderstar':
        return '<svg class="dwcc-art dwcc-ladder" viewBox="10 4 100 112" width="124" height="139" aria-hidden="true">' +
          '<path class="rail" d="M36 112 L58 26 M60 112 L82 26"/><path class="rung" d="M39 100 H63 M43 84 H67 M47 68 H71 M51 52 H75 M55 36 H79"/>' +
          '<circle class="halo" cx="76" cy="18" r="12"/><polygon class="star" points="' + starPts(76, 18, 10, 4.2, 5, 0) + '"/></svg>';
      case 'bikestab':
        return '<svg class="dwcc-art dwcc-bike" viewBox="4 30 116 74" width="160" height="102" aria-hidden="true"><g class="roll">' +
          '<g class="wheel" style="transform-origin:34px 80px"><circle cx="34" cy="80" r="16"/><path d="M34 64 V96 M18 80 H50"/></g>' +
          '<g class="wheel" style="transform-origin:90px 80px"><circle cx="90" cy="80" r="16"/><path d="M90 64 V96 M74 80 H106"/></g>' +
          '<circle class="stab" cx="24" cy="92" r="5"/><path class="frame" d="M34 80 L54 56 H82 L90 80 M54 56 L62 80 L82 56 M34 80 H62 M86 46 L82 56 M80 46 H92 M50 50 H60"/>' +
          '<path class="basket" d="M94 50 H110 L106 62 H96 Z"/><circle class="bell" cx="84" cy="44" r="2.6"/></g></svg>';
      case 'wcseedling':
        return '<svg class="dwcc-art dwcc-wc dwcc-wcseed" viewBox="20 20 80 88" width="110" height="121" aria-hidden="true">' +
          wc('<path d="M20 98 Q60 88 100 98 V108 H20 Z" fill="#dde7ef" opacity="0.95"/><path d="M40 88 H80 L76 104 H44 Z" fill="#c97a5a" opacity="0.88"/>') +
          '<g class="grow">' + wc('<path d="M60 88 V56" stroke="#5f8a4f" stroke-width="3" opacity="0.9"/><ellipse cx="50" cy="58" rx="10" ry="5" fill="#7fae6a" opacity="0.9" transform="rotate(-30 50 58)"/>' +
            '<ellipse cx="70" cy="52" rx="10" ry="5" fill="#5f9e5c" opacity="0.9" transform="rotate(30 70 52)"/>') + '</g>' +
          ink('<path d="M40 88 H80 L76 104 H44 Z"/>') + '<polygon class="tw" points="' + starPts(84, 34, 4.5, 1.3, 4, 0) + '"/></svg>';
      case 'wcsparrow':
        return '<svg class="dwcc-art dwcc-wc dwcc-wcsparrow" viewBox="10 30 100 72" width="140" height="101" aria-hidden="true">' +
          wc('<path d="M10 90 Q60 80 110 86" stroke="#7a5a3e" stroke-width="4" fill="none" opacity="0.85"/>') + '<g class="hop">' +
          wc('<ellipse cx="56" cy="70" rx="16" ry="12" fill="#a6714a" opacity="0.85"/><circle cx="70" cy="60" r="8" fill="#8a5a3b" opacity="0.88"/><ellipse cx="62" cy="76" rx="9" ry="6" fill="#efe3cf"/>' +
            '<path d="M42 68 L28 62 L34 74 Z" fill="#7a5a3e" opacity="0.85"/><circle cx="72" cy="64" r="3" fill="#efe3cf"/>') +
          ink('<circle cx="72" cy="58" r="1.2" class="dot"/><path d="M77 59 L82 60 L77 61 M50 66 Q56 62 62 66"/>') + '</g>' +
          '<g class="hi"><rect class="bub" x="78" y="30" width="26" height="16" rx="8"/><path class="bub" d="M82 44 L80 50 L88 45 Z"/><text class="say" x="91" y="41.5">Hi!</text></g></svg>';
      case 'wccrosspaths':
        return '<svg class="dwcc-art dwcc-wc dwcc-wccross" viewBox="6 10 108 96" width="146" height="130" aria-hidden="true">' +
          wc('<ellipse cx="60" cy="60" rx="54" ry="46" fill="#dde7ef" opacity="0.85"/>' +
            '<path d="M16 96 Q40 70 60 60 Q80 50 104 22" stroke="#c9b49a" stroke-width="8" fill="none" opacity="0.7"/><path d="M16 26 Q44 46 60 60 Q78 74 104 94" stroke="#c9b49a" stroke-width="8" fill="none" opacity="0.7"/>' + pine(24, 60, 22, 14) + pine(98, 60, 24, 14)) +
          '<path class="meet" d="' + heartPath(60, 60, 7) + '"/></svg>';
      case 'wccocoamug':
        h = '<svg class="dwcc-art dwcc-wc dwcc-wccocoa" viewBox="14 6 92 106" width="116" height="134" aria-hidden="true">';
        [48, 60, 72].forEach(function (x, k) { h += '<path class="steam" d="M' + x + ' 36 q-5 -6 0 -12 q5 -6 0 -12" style="animation-delay:' + (k * 0.8) + 's"/>'; });
        return h + wc('<ellipse cx="60" cy="104" rx="40" ry="5" fill="#d9cdbb" opacity="0.8"/><path d="M30 46 H90 L86 98 Q85 104 78 104 H42 Q35 104 34 98 Z" fill="#c8102e" opacity="0.82"/>' +
          '<path d="M88 58 Q106 58 104 76 Q102 92 86 90" stroke="#c8102e" stroke-width="6" fill="none" opacity="0.82"/>' +
          '<path d="M32 46 Q34 34 46 38 Q50 30 60 34 Q70 28 76 38 Q88 34 88 46 Z" fill="#fbfaf7"/><circle cx="48" cy="40" r="3" fill="#f6c6d2"/><circle cx="70" cy="38" r="3" fill="#f6c6d2"/>' +
          '<path d="M60 76 Q46 66 48 74 Q50 82 60 76 Q70 66 72 74 Q70 82 60 76 Z" fill="#fbf7f0" opacity="0.9"/>') +
          ink('<path d="M30 46 H90 L86 98 Q85 104 78 104 H42 Q35 104 34 98 Z"/>') + '</svg>';
      case 'wcbunting':
        h = '<svg class="dwcc-art dwcc-wc dwcc-wcbunt" viewBox="0 10 130 80" width="156" height="96" aria-hidden="true">' + ink('<path d="M2 20 Q65 50 128 20"/>');
        var bc = ['#c8102e', '#2f7d4f', '#f2d27a', '#e7a9bf', '#2f6b8a', '#c8102e', '#2f7d4f'];
        for (i = 0; i < 7; i++) {
          var bx = 10 + i * 18, by = 20 + 30 * Math.sin(Math.PI * (bx - 2) / 126) * 0.95;
          h += '<g class="flagb" style="transform-origin:' + bx + 'px ' + by.toFixed(1) + 'px;animation-delay:-' + (i * 0.3).toFixed(1) + 's">' +
            wc('<path d="M' + (bx - 7) + ' ' + by.toFixed(1) + ' H' + (bx + 7) + ' L' + bx + ' ' + (by + 20).toFixed(1) + ' Z" fill="' + bc[i] + '" opacity="0.88"/>') + '</g>';
        }
        return h + '</svg>';
      case 'wavekitten':
        return '<svg class="dwcc-art dwcc-pet dwcc-wavek" viewBox="14 14 96 112" width="120" height="140" aria-hidden="true">' +
          catFront({ fur: '#f6eadb', dark: '#9a7a62', cream: '#ffffff', eye: '#4fa3d1', ear: '#c99a86', earc: '#9a7a62', whisker: '#c9b49a', paw: '#ffffff', tail: '#9a7a62',
            under: '<path d="M46 52 Q60 46 74 52 Q72 64 60 66 Q48 64 46 52 Z" fill="#c9a98f" opacity="0.6"/>' }) +
          '<g class="wpaw"><path d="M78 96 Q86 80 92 70" stroke="#f6eadb" stroke-width="10" stroke-linecap="round"/><ellipse cx="93" cy="67" rx="6.5" ry="5.5" fill="#ffffff"/></g></svg>';
      case 'cocker':
        return '<svg class="dwcc-art dwcc-pet" viewBox="14 14 92 112" width="118" height="144" aria-hidden="true">' +
          dogFront({ fur: '#d9a45a', ear: '#c98a3e', muzzle: '#e8bf7a', chest: '#e8bf7a', paw: '#e8bf7a', tongue: true, tail: '#d9a45a',
            top: '<path d="M38 52 Q30 70 36 86 Q42 76 46 60 Z M82 52 Q90 70 84 86 Q78 76 74 60 Z" fill="#c98a3e"/>' }) +
          '<polygon class="tw" points="' + starPts(26, 30, 5, 1.4, 4, 0) + '"/><polygon class="tw" points="' + starPts(98, 66, 4, 1.2, 4, 0) + '" style="animation-delay:1.2s"/></svg>';
      case 'twobaubles':
        return '<svg class="dwcc-art dwcc-tbaub" viewBox="10 0 100 112" width="124" height="139" aria-hidden="true">' +
          '<g class="sw l"><line class="cord" x1="40" y1="0" x2="40" y2="44"/><rect class="cap" x="35" y="42" width="10" height="7" rx="1"/><circle class="b0" cx="40" cy="68" r="20"/><circle class="shine" cx="33" cy="61" r="5"/></g>' +
          '<g class="sw r"><line class="cord" x1="80" y1="0" x2="80" y2="44"/><rect class="cap" x="75" y="42" width="10" height="7" rx="1"/><circle class="b1" cx="80" cy="68" r="20"/><circle class="shine" cx="73" cy="61" r="5"/></g>' +
          '<polygon class="spark" points="' + starPts(60, 70, 7, 2, 4, 0) + '"/></svg>';
      case 'speechbubbles':
        return '<svg class="dwcc-art dwcc-bubbles" viewBox="10 14 100 92" width="130" height="120" aria-hidden="true">' +
          '<g class="b1"><rect class="bb0" x="14" y="20" width="56" height="30" rx="14"/><path class="bb0" d="M26 48 L22 58 L36 49 Z"/><text class="t0" x="42" y="40">Hello!</text></g>' +
          '<g class="b2"><rect class="bb1" x="46" y="58" width="60" height="30" rx="14"/><path class="bb1" d="M94 86 L98 96 L84 87 Z"/><text class="t1" x="76" y="78">Merry Xmas!</text></g></svg>';
      case 'wcpeas':
        return '<svg class="dwcc-art dwcc-wc dwcc-wcpeas" viewBox="6 34 112 62" width="164" height="91" aria-hidden="true"><g class="sway">' +
          wc('<path d="M12 66 Q60 36 108 66 Q60 92 12 66 Z" fill="#7fae6a" opacity="0.88"/><path d="M20 66 Q60 46 100 66 Q60 84 20 66 Z" fill="#c9e3b4" opacity="0.9"/>' +
            '<circle cx="44" cy="66" r="11" fill="#6a9e3f" opacity="0.92"/><circle cx="76" cy="66" r="11" fill="#6a9e3f" opacity="0.92"/>' +
            '<path d="M108 66 Q116 58 114 50" stroke="#5f8a4f" stroke-width="2.4" fill="none"/>') +
          ink('<path d="M12 66 Q60 36 108 66 Q60 92 12 66"/><circle cx="40" cy="64" r="1.2" class="dot"/><circle cx="48" cy="64" r="1.2" class="dot"/><path d="M41 70 Q44 72 47 70"/>' +
            '<circle cx="72" cy="64" r="1.2" class="dot"/><circle cx="80" cy="64" r="1.2" class="dot"/><path d="M73 70 Q76 72 79 70"/>') + '</g></svg>';
      case 'wctwinstars':
        h = '<svg class="dwcc-art dwcc-wc dwcc-wctwin" viewBox="10 10 100 100" width="132" height="132" aria-hidden="true">';
        [[44, 56, 24, '#f2d27a', 'a'], [76, 64, 18, '#e7a9bf', 'b']].forEach(function (s) {
          h += '<g class="tw2 ' + s[4] + '" style="transform-origin:' + s[0] + 'px ' + s[1] + 'px">' + wc('<polygon points="' + starPts(s[0], s[1], s[2], s[2] * 0.42, 5, 0) + '" fill="' + s[3] + '" opacity="0.9"/>') +
            ink('<polygon points="' + starPts(s[0], s[1], s[2], s[2] * 0.42, 5, 0) + '"/>') + '</g>';
        });
        return h + '</svg>';
      case 'wcotters':
        return '<svg class="dwcc-art dwcc-wc dwcc-wcotters" viewBox="6 30 112 72" width="156" height="100" aria-hidden="true">' +
          wc('<path d="M6 76 Q30 70 60 76 Q90 82 118 76 V102 H6 Z" fill="#7fa7c9" opacity="0.7"/>') + '<g class="float">' +
          wc('<ellipse cx="38" cy="72" rx="22" ry="10" fill="#8a5a3b" opacity="0.88"/><ellipse cx="82" cy="72" rx="22" ry="10" fill="#8a5a3b" opacity="0.88"/>' +
            '<circle cx="20" cy="66" r="9" fill="#8a5a3b" opacity="0.9"/><circle cx="100" cy="66" r="9" fill="#8a5a3b" opacity="0.9"/>' +
            '<ellipse cx="20" cy="69" rx="5" ry="3.6" fill="#e8d3b5"/><ellipse cx="100" cy="69" rx="5" ry="3.6" fill="#e8d3b5"/>' +
            '<ellipse cx="38" cy="70" rx="12" ry="5" fill="#c9a27a"/><ellipse cx="82" cy="70" rx="12" ry="5" fill="#c9a27a"/>' +
            '<path d="M50 70 Q60 64 70 70" stroke="#8a5a3b" stroke-width="5" stroke-linecap="round" fill="none"/>') +
          ink('<circle cx="18" cy="64" r="1" class="dot"/><circle cx="102" cy="64" r="1" class="dot"/><path d="M14 68 L8 66 M106 68 L112 66"/>') +
          '</g><path class="rise" d="' + heartPath(60, 54, 5) + '"/></svg>';
      case 'wcphotostrip':
        return '<svg class="dwcc-art dwcc-wc dwcc-wcstrip" viewBox="24 2 72 116" width="94" height="151" aria-hidden="true"><g class="tilt">' +
          wc('<rect x="36" y="6" width="48" height="108" fill="#fbf7f0"/><rect x="40" y="10" width="40" height="30" fill="#e7a9bf" opacity="0.8"/>' +
            '<rect x="40" y="44" width="40" height="30" fill="#9cc5e0" opacity="0.8"/><rect x="40" y="78" width="40" height="30" fill="#f2d27a" opacity="0.8"/>' +
            '<circle cx="54" cy="26" r="5" fill="#a6714a" opacity="0.8"/><circle cx="66" cy="27" r="5" fill="#7a5a3e" opacity="0.8"/>' +
            '<circle cx="54" cy="60" r="5" fill="#a6714a" opacity="0.8"/><circle cx="66" cy="58" r="5" fill="#7a5a3e" opacity="0.8"/>' +
            '<circle cx="56" cy="94" r="5" fill="#a6714a" opacity="0.8"/><circle cx="64" cy="94" r="5" fill="#7a5a3e" opacity="0.8"/>') +
          ink('<rect x="36" y="6" width="48" height="108"/><path d="M50 36 Q54 30 58 36 M62 37 Q66 31 70 37 M50 70 Q54 64 58 70 M62 68 Q66 62 70 68 M52 104 Q60 98 68 104"/>') + '</g></svg>';
      case 'wcmagpies':
        h = '<svg class="dwcc-art dwcc-wc dwcc-wcmag" viewBox="6 30 112 72" width="156" height="100" aria-hidden="true">' +
          wc('<path d="M6 86 Q60 76 118 82" stroke="#7a5a3e" stroke-width="4" fill="none" opacity="0.85"/>');
        [[40, 1], [80, -1]].forEach(function (b, k) {
          var x = b[0], m = b[1];
          h += '<g class="hop" style="animation-delay:' + (k * 1.4) + 's;transform-origin:' + x + 'px 84px">' +
            wc('<path d="M' + (x - m * 10) + ' 74 L' + (x - m * 30) + ' 66 L' + (x - m * 26) + ' 74 Z" fill="#2b3440" opacity="0.9"/>' +
              '<ellipse cx="' + x + '" cy="72" rx="12" ry="9" fill="#2b3440" opacity="0.9"/><ellipse cx="' + (x + m * 2) + '" cy="75" rx="8" ry="5" fill="#f6f4ef"/>' +
              '<ellipse cx="' + (x - m * 4) + '" cy="70" rx="6" ry="3" fill="#4f86c6" opacity="0.8"/><circle cx="' + (x + m * 10) + '" cy="63" r="6" fill="#2b3440" opacity="0.9"/>') +
            ink('<circle cx="' + (x + m * 11) + '" cy="62" r="1" fill="#ffffff" stroke="none"/><path d="M' + (x + m * 15) + ' 62 L' + (x + m * 20) + ' 63 L' + (x + m * 15) + ' 64"/>') + '</g>';
        });
        return h + '</svg>';
      case 'bffcat':
        return '<svg class="dwcc-art dwcc-pet" viewBox="14 14 92 112" width="118" height="144" aria-hidden="true">' +
          catFront({ fur: '#f2d6b0', dark: '#d9b38a', cream: '#fff3e3', eye: '#d4842a', ear: '#e8b4a0', whisker: '#c9a98f', paw: '#fff3e3',
            face: '<ellipse cx="60" cy="66" rx="9" ry="6" fill="#e8c09a"/>',
            front: '<path d="M46 80 Q60 90 74 80" stroke="#d4af55" stroke-width="1.4" fill="none"/><path d="M60 86 L60 100 L54 94 Q50 88 56 86 Z" fill="#f08aa0"/>' }) +
          '<polygon class="tw" points="' + starPts(24, 30, 5, 1.4, 4, 0) + '"/><polygon class="tw" points="' + starPts(100, 70, 4, 1.2, 4, 0) + '" style="animation-delay:1.1s"/></svg>';
      case 'boston':
        return '<svg class="dwcc-art dwcc-pet" viewBox="16 14 90 112" width="118" height="147" aria-hidden="true">' +
          dogFront({ fur: '#2b2b2b', ear: '#2b2b2b', ears: 'up', muzzle: '#ffffff', chest: '#ffffff', paw: '#ffffff', tongue: true, tail: '#2b2b2b',
            blaze: '<path d="M57 34 Q60 32 63 34 L66 60 H54 Z" fill="#ffffff"/>',
            front: '<path d="M46 80 Q60 90 74 80" stroke="#d4af55" stroke-width="1.4" fill="none"/><path d="M60 86 L60 100 L66 94 Q70 88 64 86 Z" fill="#f08aa0"/>' }) +
          '<polygon class="tw" points="' + starPts(26, 30, 5, 1.4, 4, 0) + '"/><polygon class="tw" points="' + starPts(98, 66, 4, 1.2, 4, 0) + '" style="animation-delay:1.2s"/></svg>';
      case 'matchjumpers':
        h = '<svg class="dwcc-art dwcc-mjump" viewBox="4 20 116 84" width="160" height="116" aria-hidden="true">';
        [[32, 0], [88, 1]].forEach(function (j) {
          var x = j[0];
          h += '<g class="jp" style="animation-delay:' + (j[1] * 0.5) + 's;transform-origin:' + x + 'px 30px"><path class="body" d="M' + (x - 18) + ' 34 L' + (x - 8) + ' 30 Q' + x + ' 36 ' + (x + 8) + ' 30 L' + (x + 18) + ' 34 L' + (x + 28) + ' 56 L' + (x + 20) + ' 60 L' + (x + 16) + ' 50 V96 H' + (x - 16) + ' V50 L' + (x - 20) + ' 60 L' + (x - 28) + ' 56 Z"/>' +
            '<path class="zig" d="M' + (x - 16) + ' 46 l4 -4 l4 4 l4 -4 l4 4 l4 -4 l4 4 l4 -4 l4 4"/><path class="tree" d="M' + x + ' 56 L' + (x + 8) + ' 76 H' + (x - 8) + ' Z"/><path class="zig" d="M' + (x - 16) + ' 88 H' + (x + 16) + '"/></g>';
        });
        return h + '<path class="rise" d="' + heartPath(60, 40, 5) + '"/></svg>';
      case 'bffbracelet':
        h = '<svg class="dwcc-art dwcc-brace" viewBox="10 20 100 80" width="140" height="112" aria-hidden="true"><g class="spin">' +
          '<ellipse class="cord" cx="60" cy="60" rx="42" ry="22"/>';
        var bl = [[18, 60, 'p'], [24, 72, 'y'], [36, 79, 'b'], [84, 79, 'p'], [96, 72, 'y'], [102, 60, 'b'], [24, 48, 'b'], [36, 41, 'p'], [84, 41, 'y'], [96, 48, 'p']];
        bl.forEach(function (b) { h += '<circle class="bead ' + b[2] + '" cx="' + b[0] + '" cy="' + b[1] + '" r="4.4"/>'; });
        [[48, 'B'], [60, 'F'], [72, 'F']].forEach(function (l) { h += '<rect class="cube" x="' + (l[0] - 6) + '" y="76" width="12" height="12" rx="2"/><text class="lt" x="' + l[0] + '" y="85.5">' + l[1] + '</text>'; });
        return h + '</g></svg>';
      case 'wcsunbreak':
        return '<svg class="dwcc-art dwcc-wc dwcc-wcsun" viewBox="4 10 116 92" width="156" height="124" aria-hidden="true">' +
          '<g class="rays"><path d="M70 40 L54 96 M70 40 L74 98 M70 40 L94 94 M70 40 L36 90" stroke="#f6d98a" stroke-width="6" opacity="0.35" stroke-linecap="round"/></g>' +
          wc('<circle cx="70" cy="40" r="12" fill="#f2c14e" opacity="0.9"/><path d="M30 46 Q30 30 48 32 Q56 20 72 26 Q88 22 92 36 Q104 38 102 50 H30 Z" fill="#c9d6e2" opacity="0.85"/>' +
            '<path d="M4 90 Q60 74 120 88 V102 H4 Z" fill="#dfe8f0" opacity="0.95"/>') + '</svg>';
      case 'wcblanketmug':
        h = '<svg class="dwcc-art dwcc-wc dwcc-wcblanket" viewBox="6 16 112 90" width="150" height="120" aria-hidden="true">';
        [76, 88].forEach(function (x, k) { h += '<path class="steam" d="M' + x + ' 46 q-4 -5 0 -10 q4 -5 0 -10" style="animation-delay:' + (k * 0.9) + 's"/>'; });
        return h + wc('<path d="M8 74 Q30 60 56 70 Q80 80 112 66 V104 H8 Z" fill="#b9a7e0" opacity="0.75"/><path d="M8 84 Q40 72 64 82 Q88 92 112 80" stroke="#f6eef2" stroke-width="3" fill="none" opacity="0.9"/>' +
          '<path d="M66 50 H98 L96 80 Q95 84 90 84 H74 Q69 84 68 80 Z" fill="#e7a9bf" opacity="0.9"/><path d="M98 58 Q108 58 106 68 Q104 76 96 74" stroke="#e7a9bf" stroke-width="4" fill="none"/>') +
          ink('<path d="M66 50 H98 L96 80 Q95 84 90 84 H74 Q69 84 68 80 Z"/><path d="M8 74 Q30 60 56 70 Q80 80 112 66"/>') + '</svg>';
      case 'wcribbon':
        return '<svg class="dwcc-art dwcc-wc dwcc-wcribbon" viewBox="20 6 80 108" width="104" height="141" aria-hidden="true"><g class="sway">' +
          wc('<path d="M60 64 Q40 40 46 22 Q52 8 60 20 Q68 8 74 22 Q80 40 60 64 Z" fill="#b9a7e0" opacity="0.9"/>' +
            '<path d="M58 60 L38 104 L50 100 L56 110 L64 66 Z" fill="#9b7ad8" opacity="0.85"/><path d="M62 60 L82 104 L70 100 L64 110 L56 66 Z" fill="#b9a7e0" opacity="0.88"/>') +
          ink('<path d="M60 64 Q40 40 46 22 Q52 8 60 20 Q68 8 74 22 Q80 40 60 64"/><path d="M58 60 L38 104 L50 100 L56 110 M62 60 L82 104 L70 100 L64 110"/>') + '</g></svg>';
      case 'wcumbrellasnow':
        h = '<svg class="dwcc-art dwcc-wc dwcc-wcumb" viewBox="10 6 100 104" width="132" height="137" aria-hidden="true"><g class="sway">' +
          wc('<path d="M20 50 Q24 18 60 16 Q96 18 100 50 Q92 44 84 50 Q76 44 68 50 Q60 44 52 50 Q44 44 36 50 Q28 44 20 50 Z" fill="#c8102e" opacity="0.82"/>' +
            '<path d="M60 16 Q46 30 44 48 M60 16 Q74 30 76 48" stroke="#f6eef2" stroke-width="2" fill="none" opacity="0.7"/>') +
          ink('<path d="M60 16 V96 Q60 104 52 104 Q46 104 46 98"/>') + '</g>' +
          wc('<path d="M28 104 Q60 92 92 104" stroke="#dfe8f0" stroke-width="5" fill="none"/>');
        [[22, 70, 0], [98, 72, 0.8], [30, 90, 1.6], [92, 92, 2.2]].forEach(function (p) { h += '<circle class="fl" cx="' + p[0] + '" cy="' + p[1] + '" r="2" style="animation-delay:' + p[2] + 's"/>'; });
        return h + '<path class="rise" d="' + heartPath(60, 74, 7) + '"/></svg>';
      case 'wcpenguinhug':
        h = '<svg class="dwcc-art dwcc-wc dwcc-wcphug" viewBox="16 30 88 80" width="122" height="111" aria-hidden="true">' + wc('<ellipse cx="60" cy="104" rx="40" ry="5" fill="#b9cbdc" opacity="0.8"/>') + '<g class="hug">';
        [[46, 1, 22], [74, -1, 18]].forEach(function (p) {
          var x = p[0], m = p[1], r = p[2];
          h += wc('<ellipse cx="' + x + '" cy="' + (104 - r) + '" rx="' + (r * 0.7) + '" ry="' + r + '" fill="#2b3440" opacity="0.88"/><ellipse cx="' + x + '" cy="' + (106 - r * 0.8) + '" rx="' + (r * 0.45) + '" ry="' + (r * 0.75) + '" fill="#f1ede6"/>' +
            '<circle cx="' + (x + m * 2) + '" cy="' + (104 - r * 2) + '" r="' + (r * 0.45) + '" fill="#2b3440" opacity="0.88"/><path d="M' + (x + m * 6) + ' ' + (104 - r * 2) + ' l' + (m * 6) + ' 2 l' + (-m * 6) + ' 2 Z" fill="#f2a541"/>' +
            '<path d="M' + (x + m * r * 0.6) + ' ' + (98 - r) + ' Q' + (x + m * r * 1.2) + ' ' + (104 - r * 0.6) + ' ' + (x + m * r * 0.9) + ' ' + (100 - r * 0.3) + '" stroke="#2b3440" stroke-width="5" fill="none" stroke-linecap="round"/>') +
            ink('<circle cx="' + (x + m * 4) + '" cy="' + (103 - r * 2) + '" r="1.1" class="dot"/>');
        });
        return h + '</g><path class="rise" d="' + heartPath(60, 44, 5) + '"/></svg>';
      case 'blanketcat':
        return '<svg class="dwcc-art dwcc-pet" viewBox="14 14 92 112" width="118" height="144" aria-hidden="true">' +
          catFront({ fur: '#a9a2a8', dark: '#857c84', cream: '#d6cfd4', eye: '#e0b64a', ear: '#e8b4b4', whisker: '#e6e0e4', paw: '#d6cfd4',
            front: '<path d="M30 84 Q60 74 90 84 L92 122 H28 Z" fill="#9cc5e0"/><path d="M30 84 Q60 74 90 84" stroke="#ffffff" stroke-width="4" fill="none"/>' +
              '<path d="M38 96 H82 M36 108 H84" stroke="#ffffff" stroke-width="1.6" stroke-dasharray="3 3"/>' }) + '</svg>';
      case 'blacklab':
        return '<svg class="dwcc-art dwcc-pet" viewBox="16 14 90 112" width="118" height="147" aria-hidden="true">' +
          dogFront({ fur: '#2b2b2b', ear: '#1f1f1f', muzzle: '#3a3a3a', chest: '#333333', paw: '#333333', eye: '#a6714a',
            front: '<path class="pet-heart" d="' + heartPath(60, 94, 11) + '" fill="#e08aa0"/>' }) + '</svg>';
      case 'carebox':
        h = '<svg class="dwcc-art dwcc-care" viewBox="8 14 104 92" width="140" height="124" aria-hidden="true">' +
          '<path class="flap l" d="M20 52 L8 40 L44 36 L56 52 Z"/><path class="flap r" d="M100 52 L112 40 L76 36 L64 52 Z"/>' +
          '<rect class="mug" x="30" y="30" width="16" height="24" rx="2"/><path class="tag" d="M46 34 Q54 30 52 42"/>' +
          '<rect class="book" x="52" y="28" width="22" height="26" rx="1"/><path class="sock" d="M78 24 H88 V44 Q88 50 94 52 Q98 56 92 58 H82 Q78 58 78 52 Z"/>';
        [[38, 22, 0], [62, 18, 0.8], [86, 16, 1.6]].forEach(function (p) { h += '<path class="rise" d="' + heartPath(p[0], p[1], 4) + '" style="animation-delay:' + p[2] + 's"/>'; });
        return h + '<rect class="box" x="20" y="52" width="80" height="48" rx="2"/><path class="tape" d="M20 64 H100"/><path class="heart" d="' + heartPath(60, 80, 9) + '"/></svg>';
      case 'starjar':
        h = '<svg class="dwcc-art dwcc-sjar" viewBox="20 4 80 112" width="100" height="140" aria-hidden="true">' +
          '<rect class="lid" x="38" y="18" width="44" height="10" rx="2"/><path class="glass" d="M36 28 H84 V102 Q84 110 76 110 H44 Q36 110 36 102 Z"/>';
        [[48, 96, 'g'], [60, 92, 'p'], [72, 98, 'g'], [52, 80, 'p'], [68, 82, 'w'], [58, 68, 'g'], [46, 62, 'w'], [72, 64, 'p'], [60, 50, 'g']].forEach(function (s, k) {
          h += '<polygon class="js ' + s[2] + '" points="' + starPts(s[0], s[1], 5, 2.2, 5, k * 20) + '" style="animation-delay:' + (k * 0.25).toFixed(2) + 's"/>';
        });
        return h + '<path class="shine" d="M42 40 V96"/><path class="label" d="M44 72 H76 V88 H44 Z"/><text class="lt" x="60" y="83">WISHES</text></svg>';
      case 'gentlestar':
        h = '<svg class="dwcc-art dwcc-gstar" viewBox="10 10 100 100" width="130" height="130" aria-hidden="true"><circle class="halo" cx="60" cy="60" r="32"/>' +
          '<polygon class="star" points="' + starPts(60, 60, 22, 9, 5, 0) + '"/>';
        [[24, 28, 0], [96, 30, 0.8], [94, 92, 1.6], [26, 90, 2.2], [60, 18, 1.2]].forEach(function (p) { h += '<circle class="dotst" cx="' + p[0] + '" cy="' + p[1] + '" r="1.6" style="animation-delay:' + p[2] + 's"/>'; });
        return h + '</svg>';
      case 'wcwindowheart':
        return '<svg class="dwcc-art dwcc-wc dwcc-wcwheart" viewBox="14 6 92 106" width="116" height="134" aria-hidden="true">' +
          wc('<rect x="24" y="14" width="72" height="86" fill="#c9dcec" opacity="0.75"/><path d="M24 80 Q50 70 70 80 Q86 88 96 80 V100 H24 Z" fill="#eef3f7" opacity="0.9"/>' +
            '<rect x="18" y="98" width="84" height="8" fill="#a6714a" opacity="0.85"/>') +
          ink('<rect x="24" y="14" width="72" height="86"/><path d="M60 14 V100 M24 56 H96"/>') +
          '<path class="draw" d="' + heartPath(42, 36, 10) + '"/><text class="ini" x="78" y="42">+</text></svg>';
      case 'wcmittenheart':
        return '<svg class="dwcc-art dwcc-wc dwcc-wcmheart" viewBox="10 14 100 92" width="136" height="125" aria-hidden="true"><g class="beat">' +
          wc('<path d="M60 96 Q30 76 26 54 Q24 36 34 30 Q40 18 52 24 V60 Q56 68 60 66 Z" fill="#c8102e" opacity="0.85"/>' +
            '<path d="M60 96 Q90 76 94 54 Q96 36 86 30 Q80 18 68 24 V60 Q64 68 60 66 Z" fill="#e7a9bf" opacity="0.88"/>' +
            '<rect x="26" y="84" width="26" height="8" fill="#f4efe6" opacity="0.95" transform="rotate(30 39 88)"/><rect x="68" y="84" width="26" height="8" fill="#f4efe6" opacity="0.95" transform="rotate(-30 81 88)"/>') +
          ink('<path d="M60 96 Q30 76 26 54 Q24 36 34 30 Q40 18 52 24 V60 Q56 68 60 66 Q64 68 68 60 V24 Q80 18 86 30 Q96 36 94 54 Q90 76 60 96"/>') + '</g></svg>';
      case 'wcdinner':
        h = '<svg class="dwcc-art dwcc-wc dwcc-wcdinner" viewBox="6 10 112 92" width="150" height="123" aria-hidden="true"><circle class="halo" cx="60" cy="40" r="14"/>' +
          wc('<ellipse cx="60" cy="92" rx="54" ry="8" fill="#7a1023" opacity="0.7"/>' +
            '<path d="M24 40 Q24 60 34 62 Q44 60 44 40 Z" fill="#c8102e" opacity="0.6"/><path d="M76 40 Q76 60 86 62 Q96 60 96 40 Z" fill="#c8102e" opacity="0.6"/>' +
            '<rect x="56" y="44" width="8" height="40" fill="#fffaf0" opacity="0.95"/>') +
          ink('<path d="M24 40 Q24 60 34 62 Q44 60 44 40 Z M34 62 V86 M28 86 H40 M76 40 Q76 60 86 62 Q96 60 96 40 Z M86 62 V86 M80 86 H92"/><rect x="56" y="44" width="8" height="40"/>') +
          flameSvg(60, 44, 0);
        return h + '</svg>';
      case 'wcroseinsnow':
        return '<svg class="dwcc-art dwcc-wc dwcc-wcrose" viewBox="20 6 80 108" width="104" height="140" aria-hidden="true"><g class="sway">' +
          wc('<path d="M60 104 V46" stroke="#2f6b48" stroke-width="3" opacity="0.9"/><ellipse cx="50" cy="72" rx="9" ry="4.4" fill="#3d8a55" opacity="0.88" transform="rotate(-30 50 72)"/><ellipse cx="70" cy="62" rx="9" ry="4.4" fill="#3d8a55" opacity="0.88" transform="rotate(30 70 62)"/>' +
            '<path d="M60 48 Q44 46 44 30 Q44 18 54 20 Q60 12 66 20 Q76 18 76 30 Q76 46 60 48 Z" fill="#c8102e" opacity="0.88"/><path d="M54 30 Q60 24 66 30 Q62 38 54 30 Z" fill="#9e0c24" opacity="0.9"/>') +
          ink('<path d="M60 48 Q44 46 44 30 Q44 18 54 20 Q60 12 66 20 Q76 18 76 30 Q76 46 60 48"/><path d="M50 26 Q56 34 60 30 Q64 26 70 32"/>') + '</g>' +
          wc('<path d="M26 104 Q60 94 94 104 V112 H26 Z" fill="#eef3f7"/>') + '</svg>';
      case 'wchometwo':
        return '<svg class="dwcc-art dwcc-wc dwcc-wchome" viewBox="6 10 108 96" width="146" height="130" aria-hidden="true">' +
          wc('<path d="M6 98 Q60 90 114 98 V106 H6 Z" fill="#dde7ef" opacity="0.95"/>' + pine(16, 98, 30, 18) +
            '<rect x="30" y="52" width="64" height="44" fill="#efe3cf" opacity="0.95"/><path d="M24 54 L62 28 L100 54 Z" fill="#7a3b2e" opacity="0.88"/>' +
            '<path d="M26 53 L62 28 L98 53" stroke="#eef3f7" stroke-width="3.4" fill="none" opacity="0.95"/><rect x="56" y="74" width="12" height="22" fill="#7a3b2e" opacity="0.88"/>') +
          '<rect class="glow" x="38" y="62" width="12" height="11"/><rect class="glow" x="74" y="62" width="12" height="11" style="animation-delay:1s"/>' +
          ink('<rect x="30" y="52" width="64" height="44"/>') + '<path class="rise" d="' + heartPath(62, 22, 5) + '"/></svg>';
      case 'mistlecat':
        return '<svg class="dwcc-art dwcc-pet" viewBox="14 0 92 126" width="112" height="153" aria-hidden="true">' +
          '<g class="mist"><path d="M60 0 V12" stroke="#c8102e" stroke-width="1.4"/><path d="M60 12 Q52 6 53 11 Q54 15 60 12 Q68 6 67 11 Q66 15 60 12 Z" fill="#c8102e"/>' +
          '<ellipse cx="54" cy="20" rx="4" ry="8" fill="#8db87a" transform="rotate(-25 54 20)"/><ellipse cx="66" cy="20" rx="4" ry="8" fill="#8db87a" transform="rotate(25 66 20)"/><circle cx="60" cy="18" r="2.4" fill="#f4f1ec"/></g>' +
          catFront({ fur: '#f3ece2', dark: '#6b5a4e', cream: '#ffffff', eye: '#4fa3d1', ear: '#d6a6a0', earc: '#6b5a4e', whisker: '#c9bcae', paw: '#ffffff', tail: '#6b5a4e',
            under: '<path d="M46 52 Q60 46 74 52 Q72 64 60 66 Q48 64 46 52 Z" fill="#8a7a6e" opacity="0.55"/>' }) +
          '<path class="rise" d="' + heartPath(88, 50, 5) + '"/></svg>';
      case 'samoyed':
        return '<svg class="dwcc-art dwcc-pet" viewBox="14 12 92 114" width="118" height="146" aria-hidden="true">' +
          dogFront({ fur: '#ffffff', ear: '#f2eee8', ears: 'up', muzzle: '#ffffff', chest: '#ffffff', paw: '#ffffff', tongue: true, tail: '#ffffff',
            back: '<circle cx="60" cy="64" r="28" fill="#ffffff"/>', front: '<path class="pet-heart" d="' + heartPath(60, 96, 10) + '" fill="#d7263d"/>' }) +
          '<polygon class="tw" points="' + starPts(26, 30, 5, 1.4, 4, 0) + '"/><polygon class="tw" points="' + starPts(98, 66, 4, 1.2, 4, 0) + '" style="animation-delay:1.2s"/></svg>';
      case 'mugsmeyou':
        h = '<svg class="dwcc-art dwcc-meyou" viewBox="4 20 116 84" width="160" height="116" aria-hidden="true">';
        [[30, 'ME', 'm0', 'l'], [80, 'YOU', 'm1', 'r']].forEach(function (m) {
          var x = m[0];
          h += '<g class="lean ' + m[3] + '" style="transform-origin:' + (x + 14) + 'px 96px"><path class="' + m[2] + '" d="M' + x + ' 44 H' + (x + 30) + ' L' + (x + 28) + ' 92 Q' + (x + 27) + ' 96 ' + (x + 22) + ' 96 H' + (x + 8) + ' Q' + (x + 3) + ' 96 ' + (x + 2) + ' 92 Z"/>' +
            '<text class="mt" x="' + (x + 15) + '" y="74">' + m[1] + '</text></g>';
        });
        return h + '<path class="handle h0" d="M28 56 Q18 58 20 70 Q22 80 30 78"/><path class="handle h1" d="M110 56 Q120 58 118 70 Q116 80 108 78"/><path class="rise" d="' + heartPath(60, 40, 6) + '"/></svg>';
      case 'cosytoes':
        return '<svg class="dwcc-art dwcc-toes" viewBox="4 30 116 74" width="160" height="102" aria-hidden="true">' +
          '<g class="wig l"><path class="s0" d="M18 50 H34 V80 Q34 92 22 92 H14 Q8 92 10 86 L18 80 Z"/><path class="s0" d="M38 52 H54 V82 Q54 94 42 94 H34 Q28 94 30 88 L38 82 Z"/><path class="band" d="M18 50 H34 V56 H18 Z M38 52 H54 V58 H38 Z"/></g>' +
          '<g class="wig r"><path class="s1" d="M66 52 H82 V82 Q82 94 94 94 H102 Q108 94 106 88 L98 82 V52 Z" transform="translate(-16 0)"/><path class="s1" d="M86 50 H102 V80 Q102 92 114 92 H122 Q128 92 126 86 L118 80 V50 Z" transform="translate(-16 0)"/>' +
          '<path class="band" d="M66 52 H82 V58 H66 Z M86 50 H102 V56 H86 Z" transform="translate(-16 0)"/></g></svg>';
      case 'wcgravyboat':
        return '<svg class="dwcc-art dwcc-wc dwcc-wcgravy" viewBox="8 18 104 84" width="146" height="118" aria-hidden="true">' +
          '<path class="steam" d="M48 52 Q44 45 48 39 Q52 33 48 27"/><path class="steam" d="M60 50 Q56 43 60 37 Q64 31 60 25" style="animation-delay:1s"/><path class="steam" d="M72 52 Q68 45 72 39 Q76 33 72 27" style="animation-delay:2s"/>' +
          wc('<ellipse cx="60" cy="92" rx="46" ry="7" fill="#efe4d3" opacity="0.95"/>' +
            '<path d="M32 62 Q14 62 18 74 Q22 84 34 78" stroke="#9cb6cc" stroke-width="4" fill="none" opacity="0.9"/>' +
            '<path d="M28 60 H90 L106 52 Q102 62 92 66 Q86 88 60 88 Q34 88 28 60 Z" fill="#dfe9f2" opacity="0.95"/>' +
            '<ellipse cx="60" cy="61" rx="31" ry="3.6" fill="#8a5a3b" opacity="0.85"/>' +
            '<ellipse cx="52" cy="74" rx="6" ry="2.6" fill="#2f7d4f" opacity="0.85" transform="rotate(-20 52 74)"/><ellipse cx="66" cy="74" rx="6" ry="2.6" fill="#2f7d4f" opacity="0.85" transform="rotate(20 66 74)"/>' +
            '<circle cx="59" cy="72" r="2.2" fill="#c8102e"/><circle cx="62" cy="75" r="2" fill="#c8102e"/>') +
          ink('<path d="M28 60 H90 L106 52 Q102 62 92 66 Q86 88 60 88 Q34 88 28 60 Z"/><path d="M32 62 Q14 62 18 74 Q22 84 34 78"/><ellipse cx="60" cy="92" rx="46" ry="7"/>') + '</svg>';
      case 'wcrecipecard':
        return '<svg class="dwcc-art dwcc-wc dwcc-wcrecipe" viewBox="8 14 104 92" width="146" height="129" aria-hidden="true"><g transform="rotate(-6 60 56)">' +
          wc('<rect x="20" y="26" width="80" height="60" fill="#fffaf0" opacity="0.98"/><rect x="20" y="26" width="80" height="12" fill="#c8102e" opacity="0.8"/>' +
            '<ellipse cx="90" cy="46" rx="7" ry="3" fill="#2f7d4f" opacity="0.85" transform="rotate(-35 90 46)"/><ellipse cx="94" cy="52" rx="7" ry="3" fill="#2f7d4f" opacity="0.85" transform="rotate(25 94 52)"/><circle cx="89" cy="51" r="2" fill="#c8102e"/>') +
          ink('<rect x="20" y="26" width="80" height="60"/>') +
          '<text class="rt" x="60" y="35">Family Recipe</text>' +
          '<path class="wl" d="M28 50 H78"/><path class="wl" d="M28 59 H72" style="animation-delay:0.5s"/><path class="wl" d="M28 68 H80" style="animation-delay:1s"/><path class="wl" d="M28 77 H62" style="animation-delay:1.5s"/>' +
          '<path class="rise" d="' + heartPath(72, 76, 4) + '"/></g>' +
          wc('<rect x="30" y="92" width="58" height="4" rx="2" fill="#c8955f" opacity="0.9"/><ellipse cx="96" cy="94" rx="9" ry="5" fill="#c8955f" opacity="0.9"/>') + '</svg>';
      case 'wcplacecard':
        return '<svg class="dwcc-art dwcc-wc dwcc-wcplace" viewBox="6 16 108 90" width="150" height="125" aria-hidden="true"><circle class="halo" cx="60" cy="58" r="22"/>' +
          wc('<path d="M6 96 H114 V106 H6 Z" fill="#c8102e" opacity="0.45"/>' +
            '<ellipse cx="60" cy="86" rx="42" ry="10" fill="#f4efe6" opacity="0.98"/><ellipse cx="60" cy="86" rx="34" ry="8" fill="none" stroke="#c8102e" stroke-width="1.4" opacity="0.7"/>' +
            '<polygon points="36,84 84,84 80,56 40,56" fill="#fffaf0" opacity="0.98"/>' +
            '<ellipse cx="44" cy="58" rx="6" ry="2.6" fill="#2f7d4f" opacity="0.85" transform="rotate(-30 44 58)"/><ellipse cx="50" cy="56" rx="6" ry="2.6" fill="#2f7d4f" opacity="0.85" transform="rotate(20 50 56)"/><circle cx="47" cy="59" r="1.8" fill="#c8102e"/>') +
          ink('<ellipse cx="60" cy="86" rx="42" ry="10"/><polygon points="36,84 84,84 80,56 40,56"/>') +
          '<text class="pt" x="61" y="74">Family</text><path class="rise" d="' + heartPath(60, 44, 5) + '"/>' +
          '<polygon class="twk" points="' + starPts(94, 40, 4, 1.4, 4, 0) + '"/><polygon class="twk" points="' + starPts(24, 50, 3, 1.1, 4, 0) + '" style="animation-delay:1.2s"/></svg>';
      case 'wcxmascactus':
        h = '<svg class="dwcc-art dwcc-wc dwcc-wccactus" viewBox="14 18 92 94" width="122" height="125" aria-hidden="true">' +
          wc('<ellipse cx="50" cy="70" rx="5" ry="7" fill="#3d8a55" opacity="0.9" transform="rotate(-30 50 70)"/><ellipse cx="42" cy="60" rx="5" ry="7" fill="#3d8a55" opacity="0.9" transform="rotate(-45 42 60)"/><ellipse cx="35" cy="50" rx="5" ry="7" fill="#3d8a55" opacity="0.9" transform="rotate(-30 35 50)"/>' +
            '<ellipse cx="60" cy="66" rx="5" ry="7" fill="#2f7d4f" opacity="0.9"/><ellipse cx="60" cy="54" rx="5" ry="7" fill="#2f7d4f" opacity="0.9"/><ellipse cx="60" cy="42" rx="5" ry="7" fill="#2f7d4f" opacity="0.9"/>' +
            '<ellipse cx="70" cy="70" rx="5" ry="7" fill="#3d8a55" opacity="0.9" transform="rotate(30 70 70)"/><ellipse cx="78" cy="60" rx="5" ry="7" fill="#3d8a55" opacity="0.9" transform="rotate(45 78 60)"/><ellipse cx="85" cy="50" rx="5" ry="7" fill="#3d8a55" opacity="0.9" transform="rotate(30 85 50)"/>' +
            '<path d="M40 80 H80 L76 108 H44 Z" fill="#b5603f" opacity="0.9"/><rect x="36" y="76" width="48" height="8" fill="#c46d49" opacity="0.95"/>') +
          ink('<path d="M40 84 L44 108 H76 L80 84"/><rect x="36" y="76" width="48" height="8"/>');
        [[31, 42, 0], [60, 33, 0.8], [89, 42, 1.6]].forEach(function (f) {
          var x = f[0], y = f[1];
          h += '<g class="bl" style="transform-origin:' + x + 'px ' + (y + 4) + 'px;animation-delay:' + f[2] + 's">' +
            wc('<ellipse cx="' + (x - 3) + '" cy="' + (y - 1) + '" rx="3" ry="6.5" fill="#e7537a" opacity="0.92" transform="rotate(-30 ' + (x - 3) + ' ' + (y - 1) + ')"/>' +
              '<ellipse cx="' + (x + 3) + '" cy="' + (y - 1) + '" rx="3" ry="6.5" fill="#e7537a" opacity="0.92" transform="rotate(30 ' + (x + 3) + ' ' + (y - 1) + ')"/>' +
              '<ellipse cx="' + x + '" cy="' + (y - 3) + '" rx="3" ry="6.5" fill="#d6336c" opacity="0.92"/>') +
            ink('<path d="M' + x + ' ' + (y + 3) + ' V' + (y + 9) + '"/>') + '</g>';
        });
        return h + '</svg>';
      case 'wcperfume':
        return '<svg class="dwcc-art dwcc-wc dwcc-wcperfume" viewBox="10 8 100 104" width="132" height="138" aria-hidden="true">' +
          '<circle class="ms" cx="44" cy="36" r="2.2"/><circle class="ms" cx="37" cy="30" r="1.8" style="animation-delay:0.4s"/><circle class="ms" cx="32" cy="38" r="1.6" style="animation-delay:0.8s"/><circle class="ms" cx="38" cy="22" r="1.4" style="animation-delay:1.2s"/>' +
          wc('<path d="M64 44 Q74 42 84 36" stroke="#d4af55" stroke-width="2" fill="none"/><ellipse cx="90" cy="34" rx="7" ry="9" fill="#c8102e" opacity="0.85"/>' +
            '<rect x="52" y="38" width="12" height="14" fill="#d4af55" opacity="0.95"/>' +
            '<rect x="34" y="50" width="48" height="54" rx="10" fill="#e7a9bf" opacity="0.85"/><rect x="38" y="68" width="40" height="32" rx="7" fill="#f6e1e6" opacity="0.7"/>' +
            '<ellipse cx="50" cy="52" rx="7" ry="4" fill="#c8102e" opacity="0.9" transform="rotate(-20 50 52)"/><ellipse cx="66" cy="52" rx="7" ry="4" fill="#c8102e" opacity="0.9" transform="rotate(20 66 52)"/>') +
          ink('<rect x="34" y="50" width="48" height="54" rx="10"/><rect x="52" y="38" width="12" height="14"/><path d="M90 43 V52"/>') +
          '<path class="shine" d="M42 60 V94"/><polygon class="twk" points="' + starPts(94, 70, 5, 1.6, 4, 0) + '"/><polygon class="twk" points="' + starPts(24, 74, 3.6, 1.2, 4, 0) + '" style="animation-delay:1.1s"/></svg>';
      case 'tortiebow':
        return '<svg class="dwcc-art dwcc-pet" viewBox="14 12 92 114" width="118" height="146" aria-hidden="true">' +
          catFront({ fur: '#3b2a22', dark: '#2a1d16', cream: '#f0d9bf', eye: '#e3b341', ear: '#d6a6a0', earc: '#3b2a22', whisker: '#e6d7c6', paw: '#f0d9bf', tail: '#d9822b',
            under: '<path d="M39 56 Q42 41 55 37 Q52 50 47 60 Z" fill="#d9822b"/><path d="M70 72 Q78 66 80 56 Q74 62 68 64 Z" fill="#d9822b" opacity="0.9"/>',
            top: '<g class="tbow"><path d="M60 37 L49 31 Q45 37 49 43 Z" fill="#c8102e"/><path d="M60 37 L71 31 Q75 37 71 43 Z" fill="#c8102e"/><circle cx="60" cy="37" r="3.4" fill="#9e0c24"/></g>',
            front: '<ellipse cx="78" cy="94" rx="6" ry="9" fill="#d9822b" opacity="0.9"/>' }) +
          '<path class="rise" d="' + heartPath(92, 52, 5) + '"/></svg>';
      case 'yorkie':
        return '<svg class="dwcc-art dwcc-pet" viewBox="14 12 92 114" width="118" height="146" aria-hidden="true">' +
          dogFront({ fur: '#c98a4b', ear: '#b07438', ears: 'up', muzzle: '#e2b27a', chest: '#e2b27a', paw: '#c98a4b', tongue: true, tail: '#4a5060',
            patch: '<path d="M42 50 Q46 36 60 35 Q74 36 78 50 Q70 42 60 42 Q50 42 42 50 Z" fill="#4a5060"/>',
            top: '<g class="ybow"><path d="M60 34 L52 29 Q49 34 52 38 Z" fill="#c8102e"/><path d="M60 34 L68 29 Q71 34 68 38 Z" fill="#c8102e"/><circle cx="60" cy="34" r="2.4" fill="#9e0c24"/></g>',
            front: '<path d="M38 94 Q40 80 60 80 Q80 80 82 94 L80 108 Q60 113 40 108 Z" fill="#c8102e"/><path d="M40 86 Q60 79 80 86" stroke="#ffffff" stroke-width="4" fill="none" stroke-linecap="round"/>' +
              '<circle cx="50" cy="96" r="1.6" fill="#ffffff"/><circle cx="60" cy="100" r="1.6" fill="#ffffff"/><circle cx="70" cy="96" r="1.6" fill="#ffffff"/><circle cx="55" cy="105" r="1.4" fill="#ffffff"/><circle cx="66" cy="105" r="1.4" fill="#ffffff"/>' }) +
          '<polygon class="tw" points="' + starPts(26, 34, 5, 1.4, 4, 0) + '"/><polygon class="tw" points="' + starPts(96, 60, 4, 1.2, 4, 0) + '" style="animation-delay:1.2s"/></svg>';
      case 'cakestand':
        h = '<svg class="dwcc-art dwcc-cakestand" viewBox="10 20 100 84" width="166" height="139" aria-hidden="true">' +
          '<rect class="st" x="58" y="40" width="4" height="52"/><circle class="fin" cx="60" cy="38" r="4.4"/>' +
          '<ellipse class="pl" cx="60" cy="92" rx="46" ry="6"/><ellipse class="pl" cx="60" cy="59" rx="31" ry="4.5"/>';
        [[30, 91], [50, 91], [70, 91], [90, 91], [46, 58], [74, 58]].forEach(function (p, i) {
          var x = p[0], y = p[1];
          h += '<path class="crust" d="M' + (x - 9) + ' ' + y + ' H' + (x + 9) + ' L' + (x + 7) + ' ' + (y - 7) + ' H' + (x - 7) + ' Z"/>' +
            '<ellipse class="top" cx="' + x + '" cy="' + (y - 7) + '" rx="8" ry="2.4"/><polygon class="sug" points="' + starPts(x, y - 7.6, 3.6, 1.5, 5, 0) + '"/>';
        });
        return h + '<path class="steam" d="M46 46 Q43 40 46 35 Q49 30 46 25"/><path class="steam" d="M74 46 Q71 40 74 35 Q77 30 74 25" style="animation-delay:1.4s"/>' +
          '<polygon class="tw2" points="' + starPts(20, 66, 4, 1.3, 4, 0) + '"/><polygon class="tw2" points="' + starPts(100, 70, 3.4, 1.1, 4, 0) + '" style="animation-delay:1s"/></svg>';
      case 'chocbox':
        h = '<svg class="dwcc-art dwcc-chocbox" viewBox="6 14 108 92" width="150" height="128" aria-hidden="true">' +
          '<g class="lidg"><rect class="lid" x="14" y="24" width="92" height="20" rx="4"/><rect class="rib" x="56" y="24" width="8" height="20"/>' +
          '<path class="rib" d="M60 24 Q48 14 46 22 Q48 28 60 24 Q72 14 74 22 Q72 28 60 24 Z"/></g>' +
          '<rect class="bx" x="18" y="54" width="84" height="46" rx="4"/><rect class="tray" x="22" y="58" width="76" height="38" rx="3"/>';
        [[32, 68, 'c0'], [50, 68, 'c2'], [86, 68, 'c1'], [32, 86, 'c1'], [50, 86, 'c0'], [68, 86, 'c2'], [86, 86, 'c0']].forEach(function (c) {
          h += '<circle class="' + c[2] + '" cx="' + c[0] + '" cy="' + c[1] + '" r="7"/><path class="sw" d="M' + (c[0] - 4) + ' ' + c[1] + ' Q' + (c[0] - 2) + ' ' + (c[1] - 3) + ' ' + c[0] + ' ' + c[1] + ' Q' + (c[0] + 2) + ' ' + (c[1] + 3) + ' ' + (c[0] + 4) + ' ' + c[1] + '"/>';
        });
        return h + '<path class="pop" d="' + heartPath(68, 68, 7.5) + '"/><polygon class="tw" points="' + starPts(104, 56, 4, 1.3, 4, 0) + '"/><polygon class="tw" points="' + starPts(14, 64, 3.4, 1.1, 4, 0) + '" style="animation-delay:1.3s"/></svg>';
      case 'wcfireplace':
        return '<svg class="dwcc-art dwcc-wc dwcc-wcfire" viewBox="6 16 108 94" width="146" height="127" aria-hidden="true">' +
          wc('<rect x="16" y="36" width="88" height="66" fill="#b5603f" opacity="0.85"/><rect x="10" y="30" width="100" height="8" fill="#6b4a33" opacity="0.92"/>' +
            '<path d="M36 102 V66 Q60 48 84 66 V102 Z" fill="#2a1d16" opacity="0.95"/><rect x="10" y="100" width="100" height="7" fill="#8a7a6e" opacity="0.9"/>' +
            '<ellipse cx="52" cy="97" rx="12" ry="3.6" fill="#7a4a2a"/><ellipse cx="68" cy="97" rx="12" ry="3.6" fill="#6b3f22"/>' +
            '<ellipse cx="22" cy="28" rx="7" ry="3" fill="#2f7d4f" opacity="0.85"/><ellipse cx="36" cy="28" rx="7" ry="3" fill="#3d8a55" opacity="0.85"/><ellipse cx="50" cy="28" rx="7" ry="3" fill="#2f7d4f" opacity="0.85"/>' +
            '<ellipse cx="70" cy="28" rx="7" ry="3" fill="#2f7d4f" opacity="0.85"/><ellipse cx="84" cy="28" rx="7" ry="3" fill="#3d8a55" opacity="0.85"/><ellipse cx="98" cy="28" rx="7" ry="3" fill="#2f7d4f" opacity="0.85"/>' +
            '<circle cx="29" cy="29" r="2" fill="#c8102e"/><circle cx="60" cy="27" r="3" fill="#c8102e"/><circle cx="91" cy="29" r="2" fill="#c8102e"/>') +
          ink('<rect x="16" y="36" width="88" height="66"/><path d="M36 102 V66 Q60 48 84 66 V102"/><rect x="10" y="30" width="100" height="8"/>' +
            '<path d="M16 52 H36 M84 52 H104 M16 68 H36 M84 68 H104 M16 84 H36 M84 84 H104 M26 38 V52 M94 38 V52 M22 52 V68 M98 52 V68 M26 68 V84 M94 68 V84"/>') +
          '<circle class="halo" cx="60" cy="86" r="18"/>' + flameSvg(52, 95, 0) + flameSvg(60, 93, 1) + flameSvg(68, 95, 2) + '</svg>';
      case 'wctiebox':
        return '<svg class="dwcc-art dwcc-wc dwcc-wctie" viewBox="12 14 96 98" width="128" height="131" aria-hidden="true">' +
          '<g class="tie">' + wc('<polygon points="54,22 66,22 64,32 56,32" fill="#9e0c24" opacity="0.95"/><path d="M56 32 H64 L70 72 L60 82 L50 72 Z" fill="#c8102e" opacity="0.9"/>' +
            '<polygon points="60,40 56,48 64,48" fill="#2f7d4f"/><polygon points="57,54 53,62 61,62" fill="#2f7d4f"/><polygon points="63,62 59,70 67,70" fill="#2f7d4f"/>') +
            ink('<polygon points="54,22 66,22 64,32 56,32"/><path d="M56 32 H64 L70 72 L60 82 L50 72 Z"/>') + '</g>' +
          wc('<path d="M24 72 L34 62 L46 72 L58 60 L70 72 L82 62 L96 72 Z" fill="#e7d3dc" opacity="0.95"/>' +
            '<rect x="24" y="72" width="72" height="34" fill="#2f6b8a" opacity="0.88"/><rect x="56" y="72" width="8" height="34" fill="#d4af55" opacity="0.95"/>') +
          ink('<rect x="24" y="72" width="72" height="34"/>') +
          '<polygon class="twk" points="' + starPts(92, 40, 5, 1.6, 4, 0) + '"/><polygon class="twk" points="' + starPts(28, 46, 3.8, 1.2, 4, 0) + '" style="animation-delay:1.1s"/></svg>';
      case 'wcwhisky':
        return '<svg class="dwcc-art dwcc-wc dwcc-wcwhisky" viewBox="14 24 96 84" width="128" height="112" aria-hidden="true">' +
          wc('<path d="M34 40 L38 100 H82 L86 40 Z" fill="#dde7ef" opacity="0.55"/><path d="M36.3 70 L38 100 H82 L83.7 70 Z" fill="#c57a2b" opacity="0.85"/>' +
            '<rect x="38" y="96" width="44" height="7" fill="#c9d6e2" opacity="0.8"/>' +
            '<ellipse cx="96" cy="96" rx="8" ry="3.4" fill="#2f7d4f" opacity="0.85" transform="rotate(-25 96 96)"/><ellipse cx="102" cy="100" rx="8" ry="3.4" fill="#3d8a55" opacity="0.85" transform="rotate(20 102 100)"/><circle cx="95" cy="101" r="2.4" fill="#c8102e"/><circle cx="99" cy="103" r="2" fill="#c8102e"/>') +
          '<g class="ice">' + wc('<rect x="44" y="58" width="15" height="15" fill="#ffffff" opacity="0.75" transform="rotate(-12 51 65)"/><rect x="62" y="60" width="13" height="13" fill="#ffffff" opacity="0.75" transform="rotate(14 68 66)"/>') +
            ink('<rect x="44" y="58" width="15" height="15" transform="rotate(-12 51 65)"/><rect x="62" y="60" width="13" height="13" transform="rotate(14 68 66)"/>') + '</g>' +
          ink('<path d="M34 40 L38 100 H82 L86 40"/><rect x="38" y="96" width="44" height="7"/>') +
          '<path class="shine" d="M41 46 L44 92"/><polygon class="twk" points="' + starPts(26, 50, 4, 1.3, 4, 0) + '"/></svg>';
      case 'wctractor':
        return '<svg class="dwcc-art dwcc-wc dwcc-wctractor" viewBox="2 14 118 90" width="160" height="122" aria-hidden="true">' +
          '<circle class="puff" cx="64" cy="42" r="3.4"/><circle class="puff" cx="61" cy="36" r="4" style="animation-delay:0.9s"/><circle class="puff" cx="57" cy="30" r="4.6" style="animation-delay:1.8s"/>' +
          wc('<path d="M2 96 Q60 90 120 96 V104 H2 Z" fill="#dde7ef" opacity="0.95"/>') +
          '<g class="chug">' +
          wc(pine(26, 74, 40, 30) + '<rect x="8" y="74" width="36" height="12" fill="#8a5a3b" opacity="0.9"/><path d="M44 82 H56" stroke="#3a3a3a" stroke-width="2.4"/>' +
            '<rect x="62" y="46" width="3" height="18" fill="#3a3a3a"/>' +
            '<rect x="76" y="42" width="22" height="4" fill="#9e0c24" opacity="0.9"/><rect x="78" y="46" width="18" height="22" fill="#c8102e" opacity="0.35"/>' +
            '<rect x="52" y="62" width="44" height="18" fill="#c8102e" opacity="0.9"/>' +
            '<circle cx="53" cy="70" r="4" fill="none" stroke="#2f7d4f" stroke-width="2.4"/><circle cx="53" cy="66" r="1.4" fill="#c8102e"/>') +
          ink('<rect x="52" y="62" width="44" height="18"/><path d="M78 46 V62 M96 46 V62"/><rect x="8" y="74" width="36" height="12"/>') + '</g>' +
          wc('<circle cx="88" cy="84" r="14" fill="#2a2a2a" opacity="0.92"/><circle cx="88" cy="84" r="5" fill="#d4af55"/>' +
            '<circle cx="60" cy="90" r="8" fill="#2a2a2a" opacity="0.92"/><circle cx="60" cy="90" r="3" fill="#d4af55"/><circle cx="26" cy="90" r="6" fill="#2a2a2a" opacity="0.92"/>') +
          ink('<circle cx="88" cy="84" r="14"/><circle cx="60" cy="90" r="8"/><circle cx="26" cy="90" r="6"/>') + '</svg>';
      case 'wcbinoculars':
        return '<svg class="dwcc-art dwcc-wc dwcc-wcbinos" viewBox="8 10 104 98" width="138" height="130" aria-hidden="true">' +
          '<circle class="trail" cx="40" cy="34" r="1.2"/><circle class="trail" cx="52" cy="28" r="1.2" style="animation-delay:0.3s"/><circle class="trail" cx="64" cy="24" r="1.2" style="animation-delay:0.6s"/><circle class="trail" cx="76" cy="22" r="1.2" style="animation-delay:0.9s"/>' +
          '<circle class="nose" cx="90" cy="22" r="3.4"/>' +
          wc('<path d="M28 80 Q12 92 26 106" stroke="#8a5a3b" stroke-width="3" fill="none" opacity="0.9"/>' +
            '<rect x="28" y="56" width="28" height="36" rx="9" fill="#3d3a36" opacity="0.92"/><rect x="64" y="56" width="28" height="36" rx="9" fill="#3d3a36" opacity="0.92"/>' +
            '<rect x="52" y="64" width="16" height="14" fill="#2a2725"/><circle cx="60" cy="62" r="5" fill="#6b5a4e"/>' +
            '<circle cx="42" cy="80" r="10" fill="#9cc5e0" opacity="0.9"/><circle cx="78" cy="80" r="10" fill="#9cc5e0" opacity="0.9"/>') +
          ink('<rect x="28" y="56" width="28" height="36" rx="9"/><rect x="64" y="56" width="28" height="36" rx="9"/><circle cx="42" cy="80" r="10"/><circle cx="78" cy="80" r="10"/><path d="M56 62 H64"/>') +
          '<path class="gl" d="M37 76 Q39 72 43 71"/><path class="gl" d="M73 76 Q75 72 79 71" style="animation-delay:0.6s"/></svg>';
      case 'bowtiecat':
        return '<svg class="dwcc-art dwcc-pet" viewBox="14 12 92 114" width="118" height="146" aria-hidden="true">' +
          catFront({ fur: '#8e9aa6', dark: '#6d7883', cream: '#a9b4be', eye: '#e8a33d', ear: '#d7a6a8', whisker: '#e3e8ec', paw: '#a9b4be', tail: '#7d8994',
            front: '<g class="btie"><path d="M60 81 L47 74 V88 Z" fill="#c8102e"/><path d="M60 81 L73 74 V88 Z" fill="#c8102e"/><circle cx="60" cy="81" r="3.4" fill="#9e0c24"/>' +
              '<circle cx="52" cy="78" r="1" fill="#ffffff"/><circle cx="51" cy="84" r="1" fill="#ffffff"/><circle cx="68" cy="78" r="1" fill="#ffffff"/><circle cx="69" cy="84" r="1" fill="#ffffff"/></g>' }) +
          '<polygon class="tw" points="' + starPts(26, 34, 5, 1.4, 4, 0) + '"/><polygon class="tw" points="' + starPts(96, 62, 4, 1.2, 4, 0) + '" style="animation-delay:1.2s"/></svg>';
      case 'beagle':
        return '<svg class="dwcc-art dwcc-pet" viewBox="14 12 92 114" width="118" height="146" aria-hidden="true">' +
          dogFront({ fur: '#c98a4b', ear: '#6b3f22', muzzle: '#ffffff', chest: '#ffffff', paw: '#ffffff', tongue: true, tail: '#ffffff',
            back: '<path d="M38 92 Q40 78 60 78 Q80 78 82 92 Z" fill="#2a1d16"/>',
            blaze: '<path d="M57 35 Q60 34 63 35 L63 58 H57 Z" fill="#ffffff"/>',
            front: '<path d="M50 100 H70 L68 92 H52 Z" fill="#d9a45f"/><ellipse cx="60" cy="92" rx="8" ry="2.4" fill="#e8b877"/><polygon points="' + starPts(60, 91.4, 3.6, 1.5, 5, 0) + '" fill="#ffffff"/>' }) +
          '<path class="sniff" d="M80 50 Q86 46 92 50"/><path class="sniff" d="M82 42 Q88 38 94 42" style="animation-delay:0.5s"/></svg>';
      case 'santagnome':
        return '<svg class="dwcc-art dwcc-gnome" viewBox="20 2 84 112" width="104" height="139" aria-hidden="true">' +
          '<ellipse class="snowg" cx="62" cy="108" rx="40" ry="5"/>' +
          '<path class="coat" d="M40 106 Q38 78 60 74 Q82 78 80 106 Z"/><rect class="belt" x="40" y="92" width="40" height="5"/><rect class="buckle" x="56" y="91" width="8" height="7" rx="1"/>' +
          '<ellipse class="boot" cx="48" cy="107" rx="9" ry="4"/><ellipse class="boot" cx="72" cy="107" rx="9" ry="4"/>' +
          '<path class="beard" d="M42 60 Q44 92 60 96 Q76 92 78 60 Z"/>' +
          '<path class="tache" d="M48 67 Q54 62 60 66 Q66 62 72 67 Q66 71 60 68 Q54 71 48 67 Z"/><circle class="nose" cx="60" cy="62" r="6"/>' +
          '<g class="hat"><path class="red" d="M38 58 Q46 22 84 8 Q72 30 82 58 Z"/><rect class="brim" x="36" y="52" width="48" height="9" rx="4.5"/><circle class="pom" cx="84" cy="8" r="5"/></g>' +
          '<rect class="gb" x="84" y="96" width="14" height="12"/><rect class="gr" x="89.5" y="96" width="3" height="12"/></svg>';
      case 'snowshovel':
        return '<svg class="dwcc-art dwcc-shovel" viewBox="6 30 110 76" width="150" height="104" aria-hidden="true">' +
          '<rect class="frame" x="70" y="40" width="24" height="42"/><rect class="door" x="73" y="44" width="18" height="38"/><circle class="wr" cx="82" cy="56" r="5"/><circle class="knob" cx="87.5" cy="66" r="1.2"/>' +
          '<circle class="lamp" cx="99" cy="48" r="3"/><path class="way" d="M64 102 L72 82 H92 L112 102 Z"/>' +
          '<path class="pile" d="M8 102 Q14 82 30 86 Q42 74 56 86 Q62 90 62 102 Z"/>' +
          '<circle class="chunk" cx="40" cy="84" r="3"/><circle class="chunk" cx="44" cy="82" r="2.2" style="animation-delay:0.3s"/><circle class="chunk" cx="37" cy="80" r="2" style="animation-delay:0.6s"/>' +
          '<g class="shov"><path class="handle" d="M30 38 L46 84"/><rect class="grip" x="22" y="34" width="16" height="5" rx="2.5" transform="rotate(-19 30 36)"/>' +
          '<polygon class="blade" points="36,86 54,80 58,94 42,100"/><ellipse class="bsnow" cx="47" cy="85" rx="8" ry="3" transform="rotate(-19 47 85)"/></g></svg>';
      // Sorry: I'm sorry
      case 'wctulipjar':
        h = '<svg class="dwcc-art dwcc-wc dwcc-wctulipjar" viewBox="8 8 104 104" width="134" height="134" aria-hidden="true"><g class="bq">' +
          wc('<path d="M52 72 Q48 52 40 36" stroke="#3d8a55" stroke-width="2.6" fill="none"/><path d="M60 72 V28" stroke="#3d8a55" stroke-width="2.6" fill="none"/><path d="M68 72 Q74 54 80 38" stroke="#3d8a55" stroke-width="2.6" fill="none"/>' +
            '<ellipse cx="46" cy="58" rx="10" ry="3.4" fill="#4f9a62" opacity="0.85" transform="rotate(-60 46 58)"/><ellipse cx="74" cy="60" rx="10" ry="3.4" fill="#4f9a62" opacity="0.85" transform="rotate(60 74 60)"/>');
        [[40, 36, '#e7537a'], [60, 28, '#f08a5d'], [80, 38, '#b38ad9']].forEach(function (t) {
          var x = t[0], y = t[1];
          var p = 'M' + (x - 7) + ' ' + y + ' Q' + (x - 8) + ' ' + (y - 12) + ' ' + (x - 4) + ' ' + (y - 14) + ' L' + x + ' ' + (y - 8) + ' L' + (x + 4) + ' ' + (y - 14) + ' Q' + (x + 8) + ' ' + (y - 12) + ' ' + (x + 7) + ' ' + y + ' Q' + x + ' ' + (y + 6) + ' ' + (x - 7) + ' ' + y + ' Z';
          h += wc('<path d="' + p + '" fill="' + t[2] + '" opacity="0.9"/>') + ink('<path d="' + p + '"/>');
        });
        return h + '</g>' +
          wc('<path d="M40 66 Q37 106 46 108 H74 Q83 106 80 66 Z" fill="#dde7ef" opacity="0.6"/><path d="M39.4 84 Q38 106 46 108 H74 Q82 106 80.6 84 Z" fill="#9cc5e0" opacity="0.55"/>' +
            '<rect x="38" y="62" width="44" height="6" rx="2" fill="#c9d6e2" opacity="0.9"/>') +
          ink('<path d="M40 66 Q37 106 46 108 H74 Q83 106 80 66"/><rect x="38" y="62" width="44" height="6" rx="2"/>') +
          '<g class="tag"><path class="str" d="M78 66 L88 76"/>' + wc('<rect x="80" y="76" width="26" height="12" rx="2" fill="#fffaf0" opacity="0.98"/>') + ink('<rect x="80" y="76" width="26" height="12" rx="2"/>') +
          '<text class="tt" x="93" y="85">sorry</text></g></svg>';
      case 'wcsorrynote':
        return '<svg class="dwcc-art dwcc-wc dwcc-wcsnote" viewBox="12 18 96 92" width="132" height="126" aria-hidden="true">' +
          wc('<rect x="22" y="58" width="76" height="46" fill="#dccab0" opacity="0.95"/><polygon points="22,58 60,36 98,58" fill="#e8d9c4" opacity="0.95"/>') +
          ink('<polygon points="22,58 60,36 98,58"/>') +
          '<g class="nt">' + wc('<rect x="32" y="30" width="56" height="52" fill="#fffaf0" opacity="0.98"/>') + ink('<rect x="32" y="30" width="56" height="52"/>') +
          '<text class="nx" x="60" y="47">I\'m sorry</text><path class="nl" d="M40 56 H80"/><path class="nl" d="M40 63 H76"/><path class="nl" d="M40 70 H66"/></g>' +
          wc('<polygon points="22,58 60,84 98,58 98,104 22,104" fill="#efe4d3" opacity="0.98"/>' +
            '<path d="' + heartPath(60, 84, 6) + '" fill="#b05a7a" opacity="0.9"/>') +
          ink('<polygon points="22,58 60,84 98,58 98,104 22,104"/>') +
          '<path class="rise" d="' + heartPath(92, 34, 5) + '"/><path class="rise" d="' + heartPath(26, 42, 4) + '" style="animation-delay:1.4s"/></svg>';
      case 'wcolivebranch':
        h = '<svg class="dwcc-art dwcc-wc dwcc-wcolive" viewBox="10 18 100 88" width="148" height="130" aria-hidden="true"><g class="br">' +
          wc('<path d="M18 98 Q50 62 104 34" stroke="#8a6a4a" stroke-width="3" fill="none"/>');
        var lv = '', li = '';
        [[31.6, 82, 0], [42.9, 72, 1], [55, 62.5, 0], [68, 53.4, 1], [82, 44.8, 0], [93.8, 38.2, 1], [101, 34, 2]].forEach(function (p) {
          var x = p[0], y = p[1];
          if (p[2] === 2) { lv += '<ellipse cx="' + (x + 6) + '" cy="' + (y - 3) + '" rx="9" ry="3.2" fill="#7d9a5a" opacity="0.9" transform="rotate(-25 ' + (x + 6) + ' ' + (y - 3) + ')"/>'; return; }
          var cx = p[2] ? x + 7 : x + 2, cy = p[2] ? y + 3 : y - 8, r = p[2] ? 18 : -62;
          lv += '<ellipse cx="' + cx + '" cy="' + cy + '" rx="10" ry="3.4" fill="' + (p[2] ? '#9cb07a' : '#7d9a5a') + '" opacity="0.9" transform="rotate(' + r + ' ' + cx + ' ' + cy + ')"/>';
          li += '<ellipse cx="' + cx + '" cy="' + cy + '" rx="10" ry="3.4" transform="rotate(' + r + ' ' + cx + ' ' + cy + ')"/>';
        });
        h += wc(lv + '<ellipse cx="46" cy="80" rx="3.6" ry="5" fill="#556b2f" opacity="0.95"/><ellipse cx="71" cy="62" rx="3.6" ry="5" fill="#6b7a3a" opacity="0.95"/><ellipse cx="86" cy="52" rx="3.2" ry="4.6" fill="#556b2f" opacity="0.95"/>') +
          ink('<path d="M18 98 Q50 62 104 34"/>' + li + '<ellipse cx="46" cy="80" rx="3.6" ry="5"/><ellipse cx="71" cy="62" rx="3.6" ry="5"/>') + '</g>' +
          '<path class="rise" d="' + heartPath(30, 50, 5) + '"/><path class="rise" d="' + heartPath(90, 82, 4) + '" style="animation-delay:1.6s"/></svg>';
        return h;
      case 'wcteapour':
        return '<svg class="dwcc-art dwcc-wc dwcc-wcteapour" viewBox="8 14 108 92" width="150" height="128" aria-hidden="true">' +
          '<path class="steam" d="M82 74 Q79 68 82 63 Q85 58 82 53" style="animation-delay:0.6s"/><path class="steam" d="M92 74 Q89 68 92 63 Q95 58 92 53" style="animation-delay:1.8s"/>' +
          '<g transform="rotate(24 44 56)">' +
          wc('<path d="M64 58 Q74 52 80 42" stroke="#e7a9bf" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M24 50 Q10 52 14 64 Q18 72 26 66" stroke="#b05a7a" stroke-width="4" fill="none" opacity="0.9"/>' +
            '<ellipse cx="44" cy="58" rx="22" ry="17" fill="#e7a9bf" opacity="0.92"/><ellipse cx="44" cy="42" rx="12" ry="3.6" fill="#b05a7a" opacity="0.9"/><circle cx="44" cy="37" r="3" fill="#b05a7a"/>' +
            '<circle cx="36" cy="60" r="3" fill="#ffffff" opacity="0.8"/><circle cx="48" cy="66" r="2.6" fill="#ffffff" opacity="0.8"/><circle cx="52" cy="54" r="2.2" fill="#ffffff" opacity="0.8"/>') +
          ink('<ellipse cx="44" cy="58" rx="22" ry="17"/><path d="M64 58 Q74 52 80 42"/><path d="M24 50 Q10 52 14 64 Q18 72 26 66"/>') + '</g>' +
          '<path class="pour" d="M82 60 Q86 70 86 84"/>' +
          wc('<ellipse cx="86" cy="100" rx="22" ry="4.6" fill="#f6e1e6" opacity="0.95"/><path d="M72 82 H100 Q100 98 86 98 Q72 98 72 82 Z" fill="#fffaf0" opacity="0.98"/>' +
            '<path d="M100 86 Q108 86 106 92 Q104 96 98 94" stroke="#e7a9bf" stroke-width="2.6" fill="none"/><ellipse cx="86" cy="83" rx="13" ry="2.4" fill="#c57a2b" opacity="0.8"/>') +
          ink('<path d="M72 82 H100 Q100 98 86 98 Q72 98 72 82 Z"/><ellipse cx="86" cy="100" rx="22" ry="4.6"/>') + '</svg>';
      case 'wcplasterheart':
        return '<svg class="dwcc-art dwcc-wc dwcc-wcplaster" viewBox="12 20 96 88" width="134" height="123" aria-hidden="true">' +
          wc('<path d="M60 100 C30 80 18 62 24 46 C30 32 50 30 60 46 C70 30 90 32 96 46 C102 62 90 80 60 100 Z" fill="#e98aa5" opacity="0.88"/>' +
            '<path d="M38 44 Q34 52 38 60" stroke="#ffffff" stroke-width="3" fill="none" opacity="0.6"/>') +
          ink('<path d="M60 100 C30 80 18 62 24 46 C30 32 50 30 60 46 C70 30 90 32 96 46 C102 62 90 80 60 100 Z"/><path d="M60 46 L54 58 L64 66 L56 78 L62 90"/>') +
          '<g class="pl"><g transform="rotate(-30 60 66)">' +
          wc('<rect x="32" y="58" width="56" height="16" rx="8" fill="#f2c9a0" opacity="0.98"/><rect x="50" y="59" width="20" height="14" rx="2" fill="#e3ad85"/>') +
          ink('<rect x="32" y="58" width="56" height="16" rx="8"/><rect x="50" y="59" width="20" height="14" rx="2"/><circle class="dot" cx="40" cy="64" r="0.8"/><circle class="dot" cx="40" cy="69" r="0.8"/><circle class="dot" cx="80" cy="64" r="0.8"/><circle class="dot" cx="80" cy="69" r="0.8"/>') +
          '</g></g><polygon class="twk" points="' + starPts(100, 30, 5, 1.6, 4, 0) + '"/><polygon class="twk" points="' + starPts(20, 82, 3.6, 1.2, 4, 0) + '" style="animation-delay:1.1s"/></svg>';
      case 'sorrycat':
        return '<svg class="dwcc-art dwcc-pet dwcc-sorrycat" viewBox="14 12 92 114" width="118" height="146" aria-hidden="true">' +
          catFront({ fur: '#e0954a', dark: '#b8712f', cream: '#f6dcc0', eye: '#5d9b5a', ear: '#f0a8a0', whisker: '#f4e6d6', paw: '#f6dcc0', tail: '#c97b36', marks: true,
            face: '<path d="M46 50.5 L54 47 M74 50.5 L66 47" stroke="#8a4f1e" stroke-width="1.6" stroke-linecap="round"/>',
            front: '<g class="dsy"><path d="M64 118 Q66 100 74 86" stroke="#3d8a55" stroke-width="2.4" fill="none"/><ellipse cx="70" cy="102" rx="5" ry="2" fill="#4f9a62" transform="rotate(-50 70 102)"/>' +
              '<g transform="translate(75 82)"><ellipse cx="0" cy="-6" rx="2.6" ry="5.4" fill="#ffffff"/><ellipse cx="0" cy="6" rx="2.6" ry="5.4" fill="#ffffff"/><ellipse cx="-6" cy="0" rx="5.4" ry="2.6" fill="#ffffff"/><ellipse cx="6" cy="0" rx="5.4" ry="2.6" fill="#ffffff"/>' +
              '<ellipse cx="-4.2" cy="-4.2" rx="2.4" ry="5" fill="#ffffff" transform="rotate(-45 -4.2 -4.2)"/><ellipse cx="4.2" cy="4.2" rx="2.4" ry="5" fill="#ffffff" transform="rotate(-45 4.2 4.2)"/><ellipse cx="4.2" cy="-4.2" rx="2.4" ry="5" fill="#ffffff" transform="rotate(45 4.2 -4.2)"/><ellipse cx="-4.2" cy="4.2" rx="2.4" ry="5" fill="#ffffff" transform="rotate(45 -4.2 4.2)"/>' +
              '<circle r="3.4" fill="#f2b544"/></g></g>' }) +
          '<path class="rise" d="' + heartPath(30, 46, 5) + '"/><path class="rise" d="' + heartPath(94, 40, 4) + '" style="animation-delay:1.5s"/></svg>';
      case 'whiteflag':
        return '<svg class="dwcc-art dwcc-wflag" viewBox="26 14 96 98" width="128" height="131" aria-hidden="true">' +
          '<ellipse class="mound" cx="62" cy="106" rx="30" ry="6"/><rect class="pole" x="59" y="22" width="3.6" height="86" rx="1.8"/><circle class="knob" cx="60.8" cy="21" r="3.6"/>' +
          '<g class="fl"><path class="cloth" d="M62.6 28 Q76 22 88 28 Q100 34 112 28 V56 Q100 62 88 56 Q76 50 62.6 56 Z"/>' +
          '<path class="crease" d="M76 32 Q78 42 76 52"/><path class="crease" d="M96 34 Q98 44 96 56"/></g>' +
          '<polygon class="tw" points="' + starPts(40, 40, 5, 1.5, 4, 0) + '"/><polygon class="tw" points="' + starPts(108, 80, 4, 1.2, 4, 0) + '" style="animation-delay:1.2s"/></svg>';
      case 'rainbowclear':
        h = '<svg class="dwcc-art dwcc-rainclear" viewBox="10 20 100 84" width="150" height="126" aria-hidden="true">' +
          '<circle class="sun" cx="46" cy="58" r="12"/>';
        [['#e5654e', 40], ['#f2b544', 34], ['#7fbf7f', 28], ['#6fa8dc', 22]].forEach(function (a, k) {
          var r = a[1];
          h += '<path class="arc" stroke="' + a[0] + '" d="M' + (60 - r) + ' 98 A' + r + ' ' + r + ' 0 0 1 ' + (60 + r) + ' 98" style="animation-delay:' + (k * 0.25) + 's"/>';
        });
        h += '<g class="cl"><path class="cloud" d="M34 56 Q34 44 46 44 Q50 32 64 34 Q76 32 80 44 Q92 44 92 56 Z"/>';
        [[44, 60, 0], [54, 62, 0.5], [64, 60, 1], [74, 62, 0.3], [84, 60, 0.8]].forEach(function (p) {
          h += '<path class="drop" d="M' + p[0] + ' ' + p[1] + ' l-1.4 4" style="animation-delay:' + p[2] + 's"/>';
        });
        return h + '</g></svg>';
      case 'sorrypuzzle':
        return '<svg class="dwcc-art dwcc-sorrypuz" viewBox="14 22 92 86" width="136" height="127" aria-hidden="true">' +
          '<g class="pzl"><path class="pa" d="M60 44 C50 28 30 30 24 44 C18 60 30 78 60 98 L60 80 C68 84 72 74 66 70 C72 66 68 56 60 60 Z"/></g>' +
          '<g class="pzr"><path class="pb" d="M60 44 C70 28 90 30 96 44 C102 60 90 78 60 98 L60 80 C68 84 72 74 66 70 C72 66 68 56 60 60 Z"/></g>' +
          '<path class="gl" d="M32 46 Q30 54 34 60"/>' +
          '<polygon class="sp" points="' + starPts(60, 32, 6, 1.8, 4, 0) + '"/><polygon class="tw" points="' + starPts(22, 88, 4, 1.2, 4, 0) + '"/><polygon class="tw" points="' + starPts(100, 84, 3.6, 1.1, 4, 0) + '" style="animation-delay:1.1s"/></svg>';
      // Sorry: I said something stupid
      case 'puddleboot':
        return '<svg class="dwcc-art dwcc-puddleboot" viewBox="16 18 96 88" width="134" height="123" aria-hidden="true">' +
          '<ellipse class="pud" cx="68" cy="96" rx="36" ry="6.4"/><ellipse class="ring" cx="68" cy="96" rx="22" ry="3.4"/>' +
          '<g class="bt"><path class="boot" d="M52 28 H72 V68 Q92 70 92 84 V90 H50 Q48 90 48 86 V32 Q48 28 52 28 Z"/><rect class="band" x="48" y="28" width="24" height="7" rx="2"/>' +
          '<rect class="sole" x="47" y="89" width="46" height="5" rx="2"/><path class="shine" d="M54 40 V64"/></g>' +
          '<circle class="spl l" cx="40" cy="92" r="2.6"/><circle class="spl l" cx="46" cy="88" r="2" style="animation-delay:0.05s"/>' +
          '<circle class="spl r" cx="96" cy="92" r="2.6"/><circle class="spl r" cx="90" cy="88" r="2" style="animation-delay:0.05s"/></svg>';
      case 'zipmouth':
        h = '<svg class="dwcc-art dwcc-zipface" viewBox="16 16 88 88" width="124" height="124" aria-hidden="true">' +
          '<circle class="face" cx="60" cy="60" r="38"/><circle class="blush" cx="38" cy="70" r="5"/><circle class="blush" cx="82" cy="70" r="5"/>' +
          '<path class="brow" d="M40 46 L52 41 M80 46 L68 41"/>' +
          '<g class="eyes"><ellipse class="eye" cx="47" cy="54" rx="4" ry="5.2"/><ellipse class="eye" cx="73" cy="54" rx="4" ry="5.2"/></g>' +
          '<path class="zl" d="M38 76 H82"/>';
        for (i = 0; i < 11; i++) h += '<rect class="zt" x="' + (39 + i * 4) + '" y="' + (i % 2 ? 76 : 73) + '" width="2.4" height="3"/>';
        return h + '<g class="pull"><rect class="pb" x="78" y="72" width="7" height="8" rx="1.6"/><path class="pr" d="M81.5 80 V88"/><circle class="pc" cx="81.5" cy="90" r="3"/></g></svg>';
      case 'wceraser':
        return '<svg class="dwcc-art dwcc-wc dwcc-wceraser" viewBox="10 12 100 96" width="134" height="129" aria-hidden="true">' +
          wc('<rect x="18" y="56" width="84" height="46" fill="#fffaf0" opacity="0.98" transform="rotate(-4 60 79)"/>') +
          ink('<rect x="18" y="56" width="84" height="46" transform="rotate(-4 60 79)"/>') +
          '<g class="scr"><path d="M28 72 Q32 66 36 72 T44 72 T52 72 T60 72 T68 72 T76 70"/><path d="M28 84 Q32 78 36 84 T44 84 T52 84 T60 83 T68 82 T76 82 T84 81"/><path d="M30 95 Q34 89 38 95 T46 95 T54 94"/></g>' +
          '<circle class="crumb" cx="70" cy="92" r="1.2"/><circle class="crumb" cx="76" cy="94" r="1" style="animation-delay:0.4s"/><circle class="crumb" cx="64" cy="95" r="1.1" style="animation-delay:0.8s"/>' +
          '<g class="pen"><g transform="rotate(32 64 78)">' +
          wc('<rect x="58" y="16" width="12" height="52" fill="#f2c14e" opacity="0.95"/><rect x="62" y="16" width="4" height="52" fill="#e0a92a" opacity="0.7"/>' +
            '<polygon points="58,16 70,16 64,4" fill="#e8c9a4" opacity="0.95"/><polygon points="62.2,8.4 65.8,8.4 64,4" fill="#3a3a3a"/>' +
            '<rect x="57" y="66" width="14" height="7" fill="#b8b8b8"/><rect x="58" y="72" width="12" height="9" rx="2.4" fill="#e7a9bf"/>') +
          ink('<rect x="58" y="16" width="12" height="52"/><polygon points="58,16 70,16 64,4"/><rect x="57" y="66" width="14" height="7"/><rect x="58" y="72" width="12" height="9" rx="2.4"/>') +
          '</g></g></svg>';
      case 'wcspeech':
        return '<svg class="dwcc-art dwcc-wc dwcc-wcspeech" viewBox="12 14 96 92" width="134" height="128" aria-hidden="true"><g class="bb">' +
          wc('<path d="M22 30 Q22 22 30 22 H90 Q98 22 98 30 V70 Q98 78 90 78 H50 L34 94 L38 78 H30 Q22 78 22 70 Z" fill="#e7a9bf" opacity="0.8"/>') +
          ink('<path d="M22 30 Q22 22 30 22 H90 Q98 22 98 30 V70 Q98 78 90 78 H50 L34 94 L38 78 H30 Q22 78 22 70 Z"/>') +
          '<g class="jm"><path d="M34 42 Q40 32 46 44 Q50 54 56 40 Q60 30 66 46 Q70 56 76 38 Q80 30 86 44"/><path d="M36 60 Q42 54 48 62 Q54 68 60 58 Q66 50 72 62 Q78 68 84 58"/></g>' +
          '<path class="hh" d="' + heartPath(60, 50, 13) + '"/></g>' +
          '<polygon class="twk" points="' + starPts(102, 90, 4.4, 1.4, 4, 0) + '"/><polygon class="twk" points="' + starPts(18, 18, 3.6, 1.1, 4, 0) + '" style="animation-delay:1.2s"/></svg>';
      case 'wchumblepie':
        h = '<svg class="dwcc-art dwcc-wc dwcc-wchpie" viewBox="8 12 104 92" width="146" height="129" aria-hidden="true">' +
          '<path class="steam" d="M48 50 Q45 43 48 37 Q51 31 48 25"/><path class="steam" d="M64 48 Q61 41 64 35 Q67 29 64 23" style="animation-delay:1.3s"/>' +
          wc('<ellipse cx="58" cy="86" rx="48" ry="12" fill="#f4efe6" opacity="0.98"/><ellipse cx="58" cy="86" rx="40" ry="9" fill="none" stroke="#9cc5e0" stroke-width="1.6" opacity="0.8"/>' +
            '<path d="M22 72 Q22 88 58 90 Q94 88 94 72 Z" fill="#c8955f" opacity="0.95"/><ellipse cx="58" cy="70" rx="36" ry="12" fill="#d9a45f" opacity="0.95"/>' +
            '<path d="M58 70 L94 70 Q92 78 84 81 Z" fill="#9e2a3a" opacity="0.9"/>');
        var lat = '';
        [[34, 62, 36, 80], [46, 59, 48, 81], [58, 58, 58, 82], [70, 59, 70, 70]].forEach(function (s) { lat += '<path d="M' + s[0] + ' ' + s[1] + ' L' + s[2] + ' ' + s[3] + '" stroke="#b07a40" stroke-width="3" opacity="0.85"/>'; });
        lat += '<path d="M26 66 H58" stroke="#b07a40" stroke-width="3" opacity="0.85"/><path d="M24 74 H58" stroke="#b07a40" stroke-width="3" opacity="0.85"/>';
        h += wc(lat) + ink('<path d="M22 72 Q22 88 58 90 Q94 88 94 72"/><ellipse cx="58" cy="70" rx="36" ry="12"/><path d="M58 70 L94 70"/><ellipse cx="58" cy="86" rx="48" ry="12"/>') +
          '<g class="pick"><path class="stk" d="M40 64 V44"/>' + wc('<path d="M40 44 H66 L62 50 L66 56 H40 Z" fill="#fffaf0" opacity="0.98"/>') + ink('<path d="M40 44 H66 L62 50 L66 56 H40 Z"/>') + '<text class="pt" x="51" y="52.6">humble</text></g>' +
          wc('<path d="M100 98 L112 66" stroke="#9aa4ad" stroke-width="3" fill="none"/><path d="M110 70 L114 58 M112.6 70.8 L116.6 58.8 M107.4 69.2 L111.4 57.2" stroke="#9aa4ad" stroke-width="1.6" fill="none"/>') + '</svg>';
        return h;
      case 'doghouse':
        return '<svg class="dwcc-art dwcc-sorrykennel" viewBox="6 6 108 120" width="124" height="138" aria-hidden="true">' +
          '<rect class="wall" x="18" y="50" width="84" height="68"/><path class="roof" d="M10 54 L60 16 L110 54 Z"/><path class="door" d="M40 118 V84 Q60 64 80 84 V118 Z"/>' +
          '<g class="sign"><rect x="38" y="36" width="44" height="12" rx="2"/><text x="60" y="45">DOGHOUSE</text></g>' +
          '<g class="dwcc-pet" transform="translate(22.8 40) scale(0.62)">' +
          dogFront({ fur: '#a0703f', ear: '#5a3a22', muzzle: '#ead2b0', chest: '#ead2b0', paw: '#ead2b0', tail: '#a0703f',
            face: '<path d="M46 49 L55 45.5 M74 49 L65 45.5" stroke="#3a2414" stroke-width="2" stroke-linecap="round"/>' }) + '</g></svg>';
      case 'rewindtape':
        return '<svg class="dwcc-art dwcc-rewind" viewBox="10 14 100 86" width="150" height="129" aria-hidden="true">' +
          '<g class="rw"><polygon points="50,22 38,30 50,38"/><polygon points="64,22 52,30 64,38"/><rect x="66" y="22" width="4" height="16" rx="1"/></g>' +
          '<rect class="body" x="16" y="44" width="88" height="54" rx="6"/><rect class="lab" x="24" y="50" width="72" height="30" rx="3"/>' +
          '<text class="lt" x="60" y="60">sorry, take two</text><rect class="win" x="38" y="64" width="44" height="13" rx="6.5"/>' +
          '<g class="reel" style="transform-origin:46px 70.5px"><circle cx="46" cy="70.5" r="5"/><path d="M46 66 V75 M41.5 70.5 H50.5"/></g>' +
          '<g class="reel" style="transform-origin:74px 70.5px"><circle cx="74" cy="70.5" r="5"/><path d="M74 66 V75 M69.5 70.5 H78.5"/></g>' +
          '<path class="base" d="M34 98 L38 86 H82 L86 98"/><circle class="hole" cx="46" cy="92" r="2"/><circle class="hole" cx="74" cy="92" r="2"/></svg>';
      case 'wccolander':
        h = '<svg class="dwcc-art dwcc-wc dwcc-wccolander" viewBox="10 12 100 96" width="134" height="129" aria-hidden="true">';
        [['b', 46, 0], ['l', 56, 0.5], ['a', 64, 1], ['h', 74, 1.5], ['!', 60, 2]].forEach(function (l) {
          h += '<text class="lt" x="' + l[1] + '" y="86" style="animation-delay:' + l[2] + 's">' + l[0] + '</text>';
        });
        h += wc('<path d="M20 40 H100 Q96 76 60 80 Q24 76 20 40 Z" fill="#6fa8dc" opacity="0.85"/><rect x="16" y="36" width="88" height="7" rx="3.5" fill="#c8102e" opacity="0.85"/>' +
            '<path d="M14 40 Q8 40 8 46" stroke="#c8102e" stroke-width="3" fill="none"/><path d="M106 40 Q112 40 112 46" stroke="#c8102e" stroke-width="3" fill="none"/>' +
            '<rect x="48" y="78" width="24" height="5" fill="#4f88bf" opacity="0.9"/>');
        var holes = '';
        [[36, 52], [48, 54], [60, 55], [72, 54], [84, 52], [42, 63], [54, 65], [66, 65], [78, 63], [52, 73], [60, 74], [68, 73]].forEach(function (p) { holes += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="1.8" fill="#f4efe6"/>'; });
        h += wc(holes) + ink('<path d="M20 40 H100 Q96 76 60 80 Q24 76 20 40 Z"/><rect x="16" y="36" width="88" height="7" rx="3.5"/><rect x="48" y="78" width="24" height="5"/>') +
          '<text class="lt top" x="40" y="32">w</text><text class="lt top" x="58" y="28" style="animation-delay:0.7s">o</text><text class="lt top" x="76" y="32" style="animation-delay:1.4s">r</text>';
        return h + '</svg>';
      case 'backspacekey':
        return '<svg class="dwcc-art dwcc-bkspace" viewBox="10 14 100 92" width="146" height="134" aria-hidden="true">' +
          '<rect class="scr" x="16" y="20" width="88" height="30" rx="5"/><rect class="txt" x="24" y="31" width="60" height="8" rx="2"/><g class="curg"><rect class="cur" x="86" y="29" width="2.4" height="12"/></g>' +
          '<rect class="kbase" x="26" y="64" width="68" height="36" rx="7"/>' +
          '<g class="key"><rect class="kcap" x="28" y="60" width="64" height="34" rx="6"/>' +
          '<path class="glyph" d="M46 77 L54 69 H76 V85 H54 Z"/><path class="glyph" d="M60 73 L68 81 M68 73 L60 81"/></g></svg>';
      // Sorry: I forgot your birthday
      case 'wcbelatedslice':
        return '<svg class="dwcc-art dwcc-wc dwcc-wcslice" viewBox="12 10 96 96" width="128" height="128" aria-hidden="true">' +
          wc('<ellipse cx="60" cy="92" rx="44" ry="9" fill="#f4efe6" opacity="0.98"/><ellipse cx="60" cy="92" rx="36" ry="6.6" fill="none" stroke="#e7a9bf" stroke-width="1.4" opacity="0.8"/>' +
            '<polygon points="26,88 92,88 92,58 26,80" fill="#f2d9a6" opacity="0.95"/>' +
            '<polygon points="26,84 92,84 92,72 26,82" fill="#e98aa5" opacity="0.85"/>' +
            '<polygon points="26,80 92,58 94,54 28,76" fill="#fbe3ea" opacity="0.98"/><path d="M92 58 Q90 66 92 70" stroke="#fbe3ea" stroke-width="3" fill="none"/>' +
            '<circle cx="44" cy="72" r="1.6" fill="#7b62c9"/><circle cx="56" cy="68" r="1.6" fill="#3f8f8a"/><circle cx="80" cy="60" r="1.6" fill="#f2a541"/>') +
          ink('<polygon points="26,88 92,88 92,58 26,80"/><path d="M26 80 L28 76 L94 54 L92 58"/><ellipse cx="60" cy="92" rx="44" ry="9"/>') +
          wc('<rect x="66" y="40" width="5" height="22" fill="#9cc5e0" opacity="0.95"/><path d="M66 46 L71 43 M66 52 L71 49 M66 58 L71 55" stroke="#ffffff" stroke-width="1.4"/>') +
          ink('<rect x="66" y="40" width="5" height="22"/><path d="M68.5 40 V36"/>') + flameSvg(68.5, 36, 0) +
          '<polygon class="twk" points="' + starPts(96, 30, 4.4, 1.4, 4, 0) + '"/><polygon class="twk" points="' + starPts(30, 46, 3.6, 1.1, 4, 0) + '" style="animation-delay:1s"/></svg>';
      case 'wcmissedday':
        h = '<svg class="dwcc-art dwcc-wc dwcc-wcmissed" viewBox="10 10 100 98" width="130" height="127" aria-hidden="true">' +
          wc('<rect x="20" y="22" width="76" height="76" fill="#fffaf0" opacity="0.98"/><rect x="20" y="22" width="76" height="16" fill="#b05a7a" opacity="0.85"/>') +
          ink('<rect x="20" y="22" width="76" height="76"/><path d="M34 18 V28 M82 18 V28"/>') + '<text class="mo" x="58" y="33.5">BIRTHDAYS</text>';
        var n = 1;
        for (var r = 0; r < 4; r++) for (var c = 0; c < 5; c++) { h += '<text class="dn" x="' + (30 + c * 14) + '" y="' + (50 + r * 13) + '">' + n + '</text>'; n++; }
        return h + '<path class="ring" d="M66 64 Q52 66 54 58 Q58 48 72 52 Q80 56 74 64 Q70 68 62 66"/>' +
          '<g class="stk">' + wc('<rect x="74" y="70" width="28" height="26" fill="#f2c14e" opacity="0.92" transform="rotate(8 88 83)"/>') + ink('<rect x="74" y="70" width="28" height="26" transform="rotate(8 88 83)"/>') +
          '<text class="oo" x="88" y="87" transform="rotate(8 88 83)">oops!</text></g></svg>';
      case 'wcsnailgift':
        return '<svg class="dwcc-art dwcc-wc dwcc-wcsnail" viewBox="4 20 112 86" width="156" height="120" aria-hidden="true">' +
          wc('<path d="M4 98 Q60 92 116 98 V106 H4 Z" fill="#a9c7a0" opacity="0.7"/>') +
          '<g class="sn">' +
          wc('<path d="M20 96 Q20 82 34 80 H86 Q96 80 98 70 Q100 60 92 58 Q86 58 86 66 V80" fill="#d8c3a5" opacity="0.92"/>' +
            '<path d="M18 96 H90 Q98 96 98 90 L96 86 H22 Z" fill="#d8c3a5" opacity="0.92"/>' +
            '<circle cx="54" cy="66" r="22" fill="#b5603f" opacity="0.85"/><path d="M54 66 m-14 0 a14 14 0 1 1 14 14 a9 9 0 1 1 -9 -9 a4 4 0 1 1 4 4" stroke="#8a3b2a" stroke-width="2" fill="none"/>' +
            '<rect x="42" y="32" width="24" height="16" fill="#7b62c9" opacity="0.9"/><rect x="51" y="32" width="6" height="16" fill="#f2c14e"/><rect x="40" y="29" width="28" height="5" fill="#9b84dc" opacity="0.95"/>' +
            '<ellipse cx="48" cy="26" rx="6" ry="3.4" fill="#f2c14e" transform="rotate(-25 48 26)"/><ellipse cx="60" cy="26" rx="6" ry="3.4" fill="#f2c14e" transform="rotate(25 60 26)"/>') +
          ink('<circle cx="54" cy="66" r="22"/><path d="M20 96 Q20 82 34 80"/><path d="M90 60 L94 48 M96 62 L104 52"/><circle class="dot" cx="94" cy="47" r="1.8"/><circle class="dot" cx="104.6" cy="51" r="1.8"/>' +
            '<rect x="42" y="32" width="24" height="16"/><circle class="dot" cx="93" cy="66" r="1.2"/><path d="M90 72 Q93 74 96 72"/>') + '</g>' +
          '<path class="tr" d="M8 96 H16"/><path class="tr" d="M0 96 H6" style="animation-delay:0.4s"/></svg>';
      case 'wcbelatedparcel':
        return '<svg class="dwcc-art dwcc-wc dwcc-wcparcel" viewBox="10 10 100 98" width="128" height="125" aria-hidden="true"><g class="pc">' +
          wc('<rect x="22" y="44" width="70" height="54" fill="#c8955f" opacity="0.92"/><rect x="18" y="36" width="78" height="12" fill="#b07a40" opacity="0.95"/>' +
            '<path d="M57 36 V98 M18 70 H92" stroke="#efe4d3" stroke-width="2.4"/>' +
            '<path d="M57 36 Q44 22 40 30 Q40 38 57 36 Q70 22 74 30 Q74 38 57 36 Z" fill="none" stroke="#efe4d3" stroke-width="2.4"/>') +
          ink('<rect x="22" y="44" width="70" height="54"/><rect x="18" y="36" width="78" height="12"/>') + '</g>' +
          '<g class="tg"><path class="str" d="M74 36 L90 54"/>' + wc('<path d="M86 52 H110 V66 H86 L82 59 Z" fill="#fffaf0" opacity="0.98"/>') + ink('<path d="M86 52 H110 V66 H86 L82 59 Z"/>') +
          '<text class="tt" x="97" y="61.6">belated</text></g>' +
          '<polygon class="twk" points="' + starPts(24, 26, 4.4, 1.4, 4, 0) + '"/></svg>';
      case 'wcpostbox':
        return '<svg class="dwcc-art dwcc-wc dwcc-wcpostbox" viewBox="16 6 92 108" width="118" height="138" aria-hidden="true">' +
          wc('<rect x="36" y="100" width="48" height="8" fill="#3a3a3a" opacity="0.85"/>' +
            '<path d="M40 100 V40 Q40 24 60 24 Q80 24 80 40 V100 Z" fill="#c8102e" opacity="0.9"/><rect x="36" y="36" width="48" height="6" fill="#9e0c24" opacity="0.95"/>' +
            '<rect x="48" y="50" width="24" height="5" fill="#2a1d16"/><rect x="50" y="64" width="20" height="14" fill="#f4efe6" opacity="0.9"/>') +
          ink('<path d="M40 100 V40 Q40 24 60 24 Q80 24 80 40 V100"/><rect x="36" y="36" width="48" height="6"/><rect x="50" y="64" width="20" height="14"/><rect x="36" y="100" width="48" height="8"/>') +
          '<g class="env">' + wc('<rect x="50" y="40" width="22" height="14" fill="#fffaf0" opacity="0.98" transform="rotate(-14 61 47)"/>') +
          ink('<rect x="50" y="40" width="22" height="14" transform="rotate(-14 61 47)"/><path d="M50.6 43 L60.4 49 L70.6 38" transform="rotate(-14 61 47)"/>') + '</g>' +
          '<text class="q" x="94" y="34">?</text><text class="q" x="26" y="52" style="animation-delay:0.9s">?</text></svg>';
      case 'latecat':
        return '<svg class="dwcc-art dwcc-pet dwcc-latecat" viewBox="14 2 92 124" width="112" height="151" aria-hidden="true">' +
          catFront({ fur: '#9a8f88', dark: '#7a706a', cream: '#f4efe9', eye: '#4f8fc0', ear: '#f4b0bf', whisker: '#e6e0da', paw: '#f4efe9', tail: '#8a807a',
            under: '<path d="M60 36 Q72 38 78 50 Q70 46 64 48 Z" fill="#3a3a3a"/>',
            top: '<g transform="rotate(-22 50 36)">' + partyHat(50, 10, 36) + '</g>',
            front: '<g class="lcw"><circle cx="60" cy="100" r="9" fill="#fffaf0" stroke="#5c2d4e" stroke-width="1.6"/><path class="hand" d="M60 100 V94"/><path class="hand2" d="M60 100 H64.5"/></g>' }) +
          '</svg>';
      case 'alarmring':
        return '<svg class="dwcc-art dwcc-alarm" viewBox="14 10 92 96" width="122" height="127" aria-hidden="true">' +
          '<path class="wave" d="M20 40 Q14 50 20 60"/><path class="wave" d="M100 40 Q106 50 100 60" style="animation-delay:0.3s"/>' +
          '<g class="shake"><path class="leg" d="M42 92 L34 102 M78 92 L86 102"/>' +
          '<circle class="bell" cx="38" cy="32" r="11"/><circle class="bell" cx="82" cy="32" r="11"/><rect class="ham" x="57" y="18" width="6" height="10" rx="2"/>' +
          '<circle class="rim" cx="60" cy="64" r="32"/><circle class="dial" cx="60" cy="64" r="26"/>' +
          '<path class="tk" d="M60 41 V45 M60 83 V87 M37 64 H41 M79 64 H83"/>' +
          '<path class="hh" d="M60 64 L60 48"/><path class="mm" d="M60 64 L72 70"/><circle class="pin" cx="60" cy="64" r="2.4"/></g></svg>';
      case 'stickynotes':
        return '<svg class="dwcc-art dwcc-sticky" viewBox="12 12 96 96" width="128" height="128" aria-hidden="true">' +
          '<rect class="n3" x="26" y="30" width="56" height="56" transform="rotate(-10 54 58)"/><rect class="n2" x="34" y="26" width="56" height="56" transform="rotate(6 62 54)"/>' +
          '<g class="top"><rect class="n1" x="30" y="34" width="58" height="58"/><path class="curl" d="M88 76 L88 92 L72 92 Z"/>' +
          '<text class="t1" x="58" y="54">Remember:</text><text class="t2" x="58" y="68">birthday!!</text><path class="ul" d="M38 74 H80"/></g>' +
          '<g class="pin"><circle cx="59" cy="34" r="4.4"/><path d="M59 38 V44"/></g></svg>';
      case 'deflated':
        return '<svg class="dwcc-art dwcc-deflate" viewBox="20 8 80 112" width="98" height="137" aria-hidden="true">' +
          '<path class="str" d="M60 82 Q54 96 62 106 Q68 114 60 120"/>' +
          '<g class="bal"><path class="skin" d="M60 18 C80 18 88 36 86 52 C84 68 70 78 60 80 C50 78 36 68 34 52 C32 36 40 18 60 18 Z"/>' +
          '<polygon class="knot" points="56,82 64,82 60,77"/><path class="sh" d="M46 32 Q42 40 44 50"/>' +
          '<path class="ey" d="M50 46 Q52 48 54 46 M66 46 Q68 48 70 46"/><path class="mo" d="M54 60 Q60 56 66 60"/></g>' +
          '<path class="ps" d="M74 70 q4 2 8 0"/><path class="ps" d="M78 76 q4 2 8 0" style="animation-delay:0.5s"/></svg>';
      // Sorry: I've been a bad friend
      case 'wcmissedcalls':
        return '<svg class="dwcc-art dwcc-wc dwcc-wcmcalls" viewBox="18 8 88 104" width="112" height="132" aria-hidden="true">' +
          wc('<rect x="36" y="16" width="48" height="90" rx="9" fill="#3d3a46" opacity="0.92"/><rect x="40" y="24" width="40" height="72" rx="3" fill="#dcebf5" opacity="0.95"/>') +
          ink('<rect x="36" y="16" width="48" height="90" rx="9"/><rect x="40" y="24" width="40" height="72" rx="3"/><path d="M54 20 H66"/>') +
          '<g class="msg"><rect x="44" y="32" width="28" height="9" rx="4"/><rect x="48" y="46" width="28" height="9" rx="4"/><rect x="44" y="60" width="24" height="9" rx="4"/></g>' +
          '<g class="badge"><circle cx="82" cy="20" r="9"/><text x="82" y="24">12</text></g>' +
          '<path class="bz" d="M28 40 Q24 48 28 56"/><path class="bz" d="M92 60 Q96 68 92 76" style="animation-delay:0.4s"/></svg>';
      case 'wccoffeetwo':
        h = '<svg class="dwcc-art dwcc-wc dwcc-wccoffee2" viewBox="12 14 96 92" width="134" height="128" aria-hidden="true">' +
          '<path class="steam" d="M42 38 Q38 30 44 24 Q50 18 46 12"/><path class="steam" d="M78 38 Q74 30 80 24 Q86 18 82 12" style="animation-delay:1.4s"/>';
        [[42, '#8a5a3b', '#e7a9bf'], [78, '#8a5a3b', '#9cc5e0']].forEach(function (c, k) {
          var x = c[0];
          h += '<g class="' + (k ? 'cr' : 'cl') + '">' +
            wc('<path d="M' + (x - 14) + ' 44 L' + (x - 11) + ' 100 H' + (x + 11) + ' L' + (x + 14) + ' 44 Z" fill="#fffaf0" opacity="0.98"/>' +
              '<path d="M' + (x - 13.4) + ' 60 L' + (x - 12.6) + ' 80 H' + (x + 12.6) + ' L' + (x + 13.4) + ' 60 Z" fill="' + c[2] + '" opacity="0.9"/>' +
              '<rect x="' + (x - 16) + '" y="38" width="32" height="7" rx="2" fill="' + c[1] + '" opacity="0.9"/>') +
            ink('<path d="M' + (x - 14) + ' 44 L' + (x - 11) + ' 100 H' + (x + 11) + ' L' + (x + 14) + ' 44"/><rect x="' + (x - 16) + '" y="38" width="32" height="7" rx="2"/>') +
            '<path class="hrt" d="' + heartPath(x, 70, 4.4) + '"/></g>';
        });
        return h + '</svg>';
      case 'wcparkbench':
        h = '<svg class="dwcc-art dwcc-wc dwcc-wcpbench" viewBox="6 14 108 92" width="150" height="128" aria-hidden="true">' +
          wc('<path d="M6 98 Q60 93 114 98 V106 H6 Z" fill="#a9c7a0" opacity="0.75"/>' +
            '<rect x="24" y="44" width="72" height="8" rx="2" fill="#8a5a3b" opacity="0.92"/><rect x="24" y="56" width="72" height="8" rx="2" fill="#8a5a3b" opacity="0.92"/>' +
            '<rect x="16" y="72" width="88" height="8" rx="2" fill="#a0703f" opacity="0.95"/>' +
            '<rect x="22" y="80" width="5" height="18" fill="#3a3a3a"/><rect x="93" y="80" width="5" height="18" fill="#3a3a3a"/>' +
            '<rect x="28" y="40" width="4" height="34" fill="#3a3a3a"/><rect x="88" y="40" width="4" height="34" fill="#3a3a3a"/>' +
            '<rect x="66" y="62" width="18" height="10" rx="2" fill="#e7a9bf" opacity="0.95"/>') +
          ink('<rect x="24" y="44" width="72" height="8" rx="2"/><rect x="24" y="56" width="72" height="8" rx="2"/><rect x="16" y="72" width="88" height="8" rx="2"/><rect x="66" y="62" width="18" height="10" rx="2"/>') +
          '<text class="rs" x="75" y="69.4">saved</text>';
        [[30, 0, '#e0703f'], [60, 1.6, '#f4b860'], [88, 3, '#c8102e'], [46, 4.2, '#d9a45f']].forEach(function (l) {
          h += '<g class="lf" style="animation-delay:' + l[1] + 's"><ellipse cx="' + l[0] + '" cy="22" rx="4.6" ry="2.4" fill="' + l[2] + '" opacity="0.9"/></g>';
        });
        return h + '</svg>';
      case 'wcbracelet':
        h = '<svg class="dwcc-art dwcc-wc dwcc-wcbrace" viewBox="10 18 100 84" width="140" height="118" aria-hidden="true"><g class="br">' +
          ink('<ellipse cx="60" cy="60" rx="40" ry="26"/>');
        var bead = '', letters = { 1: 'B', 0: 'F', 17: 'F' }, cols = ['#e7a9bf', '#9cc5e0', '#f2c14e', '#ffffff', '#ffffff', '#ffffff', '#a9c7a0', '#b38ad9', '#f08a5d'];
        for (i = 0; i < 18; i++) {
          var ang = Math.PI * 2 * i / 18 + Math.PI / 2, bx = 60 + 40 * Math.cos(ang), by = 60 + 26 * Math.sin(ang);
          bead += '<circle cx="' + bx.toFixed(1) + '" cy="' + by.toFixed(1) + '" r="' + (letters[i] ? 7 : 5) + '" fill="' + cols[i % 9] + '" opacity="0.95"/>';
        }
        h += wc(bead);
        Object.keys(letters).forEach(function (k) {
          var ang = Math.PI * 2 * k / 18 + Math.PI / 2;
          h += '<text class="bl" x="' + (60 + 40 * Math.cos(ang)).toFixed(1) + '" y="' + (60 + 26 * Math.sin(ang) + 3).toFixed(1) + '">' + letters[k] + '</text>';
        });
        return h + '</g><path class="rise" d="' + heartPath(60, 58, 8) + '"/></svg>';
      case 'wcwaterplant':
        return '<svg class="dwcc-art dwcc-wc dwcc-wcwater" viewBox="8 10 104 96" width="140" height="129" aria-hidden="true">' +
          '<g class="can"><g transform="rotate(28 34 40)">' +
          wc('<path d="M20 30 H44 V56 H20 Z" fill="#6fa8dc" opacity="0.9"/><path d="M44 36 L62 26 L64 30 L46 42 Z" fill="#4f88bf" opacity="0.9"/><path d="M22 30 Q32 14 42 30" stroke="#4f88bf" stroke-width="3" fill="none"/>') +
          ink('<path d="M20 30 H44 V56 H20 Z"/><path d="M44 36 L62 26 L64 30 L46 42"/>') + '</g></g>' +
          '<path class="drp" d="M66 46 l-1 4"/><path class="drp" d="M70 48 l-1 4" style="animation-delay:0.3s"/><path class="drp" d="M68 52 l-1 4" style="animation-delay:0.6s"/>' +
          wc('<path d="M60 84 H96 L92 104 H64 Z" fill="#b5603f" opacity="0.9"/><rect x="58" y="80" width="40" height="6" fill="#c46d49"/>') +
          '<g class="perk">' + wc('<path d="M78 80 Q78 66 80 58" stroke="#3d8a55" stroke-width="2.6" fill="none"/><ellipse cx="72" cy="70" rx="7" ry="3" fill="#4f9a62" transform="rotate(-30 72 70)"/><ellipse cx="86" cy="68" rx="7" ry="3" fill="#4f9a62" transform="rotate(30 86 68)"/>' +
            '<circle cx="80" cy="54" r="7" fill="#f2b544" opacity="0.95"/><circle cx="80" cy="54" r="3" fill="#b5603f"/>') + '</g>' +
          ink('<path d="M60 84 H96 L92 104 H64 Z"/><rect x="58" y="80" width="40" height="6"/>') + '</svg>';
      case 'balldog':
        return '<svg class="dwcc-art dwcc-pet dwcc-balldog" viewBox="14 12 92 114" width="118" height="146" aria-hidden="true">' +
          dogFront({ fur: '#f2d4a0', ear: '#d9a45f', muzzle: '#fff4e0', chest: '#fff4e0', paw: '#fff4e0', tongue: true, tail: '#f2d4a0',
            front: '<g class="bll"><circle cx="78" cy="112" r="8" fill="#c6e34a"/><path d="M71 108 Q78 112 85 108 M71 116 Q78 112 85 116" stroke="#ffffff" stroke-width="1.4" fill="none"/></g>' }) +
          '<path class="rise" d="' + heartPath(28, 44, 5) + '"/></svg>';
      case 'tincans':
        return '<svg class="dwcc-art dwcc-tincan" viewBox="4 24 112 76" width="160" height="109" aria-hidden="true">' +
          '<path class="wire" d="M28 66 Q60 84 92 66"/>' +
          '<g transform="rotate(-14 20 66)"><rect class="can" x="8" y="52" width="22" height="28" rx="2"/><ellipse class="lip" cx="30" cy="66" rx="3" ry="14"/><path class="rib" d="M8 58 H30 M8 74 H30"/></g>' +
          '<g transform="rotate(14 100 66)"><rect class="can b" x="90" y="52" width="22" height="28" rx="2"/><ellipse class="lip" cx="90" cy="66" rx="3" ry="14"/><path class="rib" d="M90 58 H112 M90 74 H112"/></g>' +
          '<path class="sw" d="M44 44 Q48 50 44 56"/><path class="sw" d="M50 40 Q56 50 50 60" style="animation-delay:0.3s"/><path class="sw" d="M56 36 Q64 50 56 64" style="animation-delay:0.6s"/>' +
          '<path class="hrt" d="' + heartPath(78, 44, 6) + '"/></svg>';
      case 'tumbleweed':
        h = '<svg class="dwcc-art dwcc-tumble" viewBox="4 24 112 82" width="160" height="117" aria-hidden="true">' +
          '<path class="gr" d="M4 96 Q60 90 116 96 V106 H4 Z"/>' +
          '<g class="cac"><path d="M94 96 V56 Q94 50 99 50 Q104 50 104 56 V96 Z"/><path d="M94 76 H88 Q84 76 84 72 V64 Q84 60 88 60 Q90 60 90 64 V70 H94 Z"/></g>' +
          '<g class="tw"><g class="tws">';
        for (i = 0; i < 7; i++) h += '<ellipse cx="0" cy="0" rx="13" ry="' + (5 + (i % 3) * 3) + '" transform="rotate(' + (i * 26) + ')"/>';
        return h + '</g></g><circle class="dust" cx="24" cy="94" r="2"/><circle class="dust" cx="18" cy="92" r="1.6" style="animation-delay:0.4s"/></svg>';
      case 'cobwebchat':
        return '<svg class="dwcc-art dwcc-cobweb" viewBox="10 10 100 96" width="134" height="128" aria-hidden="true">' +
          '<path class="bub" d="M20 30 Q20 20 30 20 H90 Q100 20 100 30 V66 Q100 76 90 76 H48 L32 92 L36 76 H30 Q20 76 20 66 Z"/>' +
          '<circle class="dt" cx="48" cy="48" r="4"/><circle class="dt" cx="60" cy="48" r="4" style="animation-delay:0.25s"/><circle class="dt" cx="72" cy="48" r="4" style="animation-delay:0.5s"/>' +
          '<g class="web"><path d="M100 20 L76 20 M100 20 L100 44 M100 20 L82 38 M100 20 L90 30"/><path d="M92 20 Q94 26 100 28 M84 20 Q88 32 100 36 M78 20 Q82 38 100 42"/></g>' +
          '<g class="spd"><path class="thr" d="M88 31 V52"/><circle class="bod" cx="88" cy="56" r="4"/><path class="lg" d="M84 54 L80 51 M84 57 L80 58 M92 54 L96 51 M92 57 L96 58"/></g></svg>';
      // Christmas: Husband
      case 'wcxmasgrill':
        return '<svg class="dwcc-art dwcc-wc dwcc-wcgrill" viewBox="10 4 100 108" width="124" height="134" aria-hidden="true">' +
          '<circle class="smk" cx="52" cy="40" r="4"/><circle class="smk" cx="60" cy="34" r="5" style="animation-delay:0.8s"/><circle class="smk" cx="68" cy="40" r="4" style="animation-delay:1.6s"/>' +
          wc('<path d="M44 82 L34 108 M76 82 L86 108 M60 84 V108" stroke="#3a3a3a" stroke-width="3" fill="none"/><circle cx="34" cy="106" r="3.4" fill="#3a3a3a"/><circle cx="86" cy="106" r="3.4" fill="#3a3a3a"/>' +
            '<path d="M28 62 H92 Q92 86 60 86 Q28 86 28 62 Z" fill="#2a2a2a" opacity="0.92"/>' +
            '<rect x="26" y="58" width="68" height="5" fill="#6b6b6b"/>' +
            '<ellipse cx="44" cy="58" rx="9" ry="3" fill="#8a3b2a"/><ellipse cx="62" cy="58" rx="9" ry="3" fill="#a0503a"/><ellipse cx="78" cy="58" rx="7" ry="3" fill="#8a3b2a"/>' +
            '<polygon points="74,54 96,54 102,30" fill="#c8102e" opacity="0.92"/><rect x="72" y="52" width="26" height="6" rx="3" fill="#ffffff"/><circle cx="102" cy="30" r="3.6" fill="#ffffff"/>') +
          ink('<path d="M28 62 H92 Q92 86 60 86 Q28 86 28 62 Z"/><rect x="26" y="58" width="68" height="5"/>') + '</svg>';
      case 'wcfairylights':
        h = '<svg class="dwcc-art dwcc-wc dwcc-wcfairy" viewBox="8 12 104 96" width="140" height="129" aria-hidden="true">' +
          wc('<path d="M18 96 Q40 70 60 80 Q80 90 86 66 Q92 44 70 40 Q48 36 44 56 Q40 76 62 70 Q84 64 78 50 Q72 38 58 48 Q46 58 60 62 Q74 64 102 30" stroke="#2f7d4f" stroke-width="2.4" fill="none"/>') +
          ink('<path d="M18 96 Q40 70 60 80 Q80 90 86 66 Q92 44 70 40 Q48 36 44 56 Q40 76 62 70 Q84 64 78 50 Q72 38 58 48 Q46 58 60 62 Q74 64 102 30"/>');
        [[30, 82, '#e5414f'], [52, 77, '#f2b544'], [74, 86, '#6fa8dc'], [86, 62, '#7fbf7f'], [74, 41, '#e5414f'], [50, 44, '#f2b544'], [46, 66, '#6fa8dc'], [70, 67, '#f08aa0'], [76, 47, '#7fbf7f'], [58, 50, '#e5414f'], [88, 44, '#f2b544'], [98, 34, '#6fa8dc']].forEach(function (b, k) {
          h += '<ellipse class="fb" cx="' + b[0] + '" cy="' + b[1] + '" rx="3" ry="4.4" fill="' + b[2] + '" style="animation-delay:' + (k * 0.22).toFixed(2) + 's"/>';
        });
        return h + '<rect x="12" y="94" width="10" height="7" rx="1.5" fill="#3a3a3a"/></svg>';
      case 'wctoolbox':
        return '<svg class="dwcc-art dwcc-wc dwcc-wctools" viewBox="8 16 104 90" width="144" height="125" aria-hidden="true">' +
          wc('<path d="M42 42 Q42 30 60 30 Q78 30 78 42" stroke="#3a3a3a" stroke-width="4" fill="none"/>' +
            '<rect x="20" y="52" width="80" height="44" rx="3" fill="#c8102e" opacity="0.9"/><rect x="16" y="42" width="88" height="12" rx="2" fill="#9e0c24" opacity="0.95"/>' +
            '<rect x="54" y="44" width="12" height="8" fill="#d4af55"/><path d="M28 64 H92" stroke="#9e0c24" stroke-width="2"/>' +
            '<path d="M60 52 V96 M20 74 H100" stroke="#2f7d4f" stroke-width="4" opacity="0.85"/>' +
            '<ellipse cx="52" cy="70" rx="9" ry="5" fill="#2f7d4f" opacity="0.9" transform="rotate(-25 52 70)"/><ellipse cx="68" cy="70" rx="9" ry="5" fill="#2f7d4f" opacity="0.9" transform="rotate(25 68 70)"/>') +
          ink('<rect x="20" y="52" width="80" height="44" rx="3"/><rect x="16" y="42" width="88" height="12" rx="2"/>') +
          '<g class="wr">' + wc('<path d="M86 22 L100 38" stroke="#8a8f96" stroke-width="4" stroke-linecap="round"/><circle cx="84" cy="20" r="6" fill="#8a8f96"/><circle cx="82" cy="18" r="2.6" fill="#fbf6ee"/>') + '</g>' +
          '<polygon class="twk" points="' + starPts(24, 30, 4.4, 1.4, 4, 0) + '"/></svg>';
      case 'wcladderlights':
        h = '<svg class="dwcc-art dwcc-wc dwcc-wcladder" viewBox="6 8 108 104" width="140" height="135" aria-hidden="true">' +
          wc('<path d="M14 30 L60 12 L106 30 V44 H14 Z" fill="#8a5a3b" opacity="0.6"/><rect x="20" y="44" width="80" height="62" fill="#efe4d3" opacity="0.9"/>' +
            '<rect x="52" y="74" width="18" height="32" fill="#2f7d4f" opacity="0.85"/><rect x="28" y="58" width="16" height="14" fill="#f6dc8a" opacity="0.9"/>' +
            '<path d="M86 108 L76 40 M102 108 L92 40" stroke="#c8955f" stroke-width="3" fill="none"/>' +
            '<path d="M84 96 H100 M82 82 H98 M80 68 H96 M78 54 H94" stroke="#c8955f" stroke-width="2.4" fill="none"/>') +
          ink('<path d="M14 30 L60 12 L106 30"/><rect x="20" y="44" width="80" height="62"/><path d="M14 44 Q30 52 46 44 Q62 52 78 44"/>');
        [[18, 46], [26, 48.6], [34, 49.4], [42, 47], [50, 46], [58, 48.6], [66, 49.4], [74, 47]].forEach(function (b, k) {
          h += '<circle class="lb" cx="' + b[0] + '" cy="' + (b[1] + 3) + '" r="2.6" fill="' + ['#e5414f', '#f2b544', '#6fa8dc', '#7fbf7f'][k % 4] + '" style="animation-delay:' + (k * 0.3).toFixed(1) + 's"/>';
        });
        return h + '<path class="loose" d="M78 44 Q84 30 92 38"/></svg>';
      case 'wcbestmug':
        return '<svg class="dwcc-art dwcc-wc dwcc-wcbmug" viewBox="14 10 92 98" width="122" height="130" aria-hidden="true">' +
          '<path class="steam" d="M48 34 Q44 26 48 20 Q52 14 48 8"/><path class="steam" d="M62 32 Q58 24 62 18 Q66 12 62 6" style="animation-delay:1.3s"/>' +
          wc('<ellipse cx="56" cy="102" rx="34" ry="5" fill="#dde7ef" opacity="0.9"/><path d="M82 50 Q100 50 98 66 Q96 80 82 80" stroke="#c8102e" stroke-width="5" fill="none"/>' +
            '<path d="M28 40 H84 V92 Q84 102 74 102 H38 Q28 102 28 92 Z" fill="#c8102e" opacity="0.9"/><ellipse cx="56" cy="41" rx="28" ry="4" fill="#6b3f22"/>' +
            '<rect x="34" y="54" width="44" height="30" rx="3" fill="#fffaf0" opacity="0.95"/>') +
          ink('<path d="M28 40 H84 V92 Q84 102 74 102 H38 Q28 102 28 92 Z"/><rect x="34" y="54" width="44" height="30" rx="3"/>') +
          '<text class="t1" x="56" y="64">WORLD\'S BEST</text><text class="t2" x="56" y="77">Husband</text></svg>';
      case 'beardcat':
        return '<svg class="dwcc-art dwcc-pet dwcc-beardcat" viewBox="14 2 92 124" width="112" height="151" aria-hidden="true">' +
          catFront({ fur: '#2a2a2a', dark: '#1a1a1a', cream: '#3a3a3a', eye: '#e3b341', ear: '#d98a98', whisker: '#bdbdbd', paw: '#ffffff', tail: '#2a2a2a',
            top: '<g class="shat"><path d="M38 40 Q46 10 74 6 Q68 22 82 40 Z" fill="#c8102e"/><rect x="36" y="36" width="48" height="8" rx="4" fill="#ffffff"/><circle cx="74" cy="6" r="4.4" fill="#ffffff"/></g>' +
              '<path class="bd" d="M44 66 Q42 90 60 92 Q78 90 76 66 Q68 74 60 70 Q52 74 44 66 Z" fill="#ffffff"/><path d="M52 66 Q56 62 60 65 Q64 62 68 66" stroke="#ffffff" stroke-width="4" fill="none" stroke-linecap="round"/>' }) +
          '<polygon class="tw" points="' + starPts(26, 34, 5, 1.4, 4, 0) + '"/><polygon class="tw" points="' + starPts(96, 62, 4, 1.2, 4, 0) + '" style="animation-delay:1.2s"/></svg>';
      case 'remotedog':
        return '<svg class="dwcc-art dwcc-pet dwcc-remotedog" viewBox="14 12 92 114" width="118" height="146" aria-hidden="true">' +
          dogFront({ fur: '#2b2b2b', ear: '#1f1f1f', muzzle: '#d9a45f', chest: '#d9a45f', paw: '#d9a45f', tail: '#2b2b2b',
            face: '<circle cx="50" cy="47" r="2" fill="#d9a45f"/><circle cx="70" cy="47" r="2" fill="#d9a45f"/>',
            top: '<g class="rm"><rect x="42" y="68" width="36" height="9" rx="3" fill="#4a4a4a"/><circle cx="48" cy="72.5" r="1.6" fill="#e5414f"/><rect x="54" y="71" width="4" height="3" fill="#9aa4ad"/><rect x="60" y="71" width="4" height="3" fill="#9aa4ad"/><rect x="66" y="71" width="4" height="3" fill="#9aa4ad"/></g>',
            front: '<path d="M40 86 Q60 94 80 86" stroke="#c8102e" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="60" cy="92" r="3.4" fill="#d4af55"/>' }) +
          '<text class="q" x="96" y="40">?</text></svg>';
      case 'wrapfail':
        return '<svg class="dwcc-art dwcc-wrapfail" viewBox="10 12 100 96" width="134" height="129" aria-hidden="true"><g class="bx">' +
          '<path class="paper" d="M22 46 L94 40 L98 98 L26 102 Z"/><path class="rip" d="M60 60 L70 66 L64 76 L74 84 L66 90 Z"/>' +
          '<path class="ribbon" d="M58 42 Q62 70 60 100 M24 70 Q60 64 96 70"/>' +
          '<rect class="tape" x="30" y="42" width="16" height="6" transform="rotate(-20 38 45)"/><rect class="tape" x="78" y="46" width="18" height="6" transform="rotate(30 87 49)"/>' +
          '<rect class="tape" x="40" y="86" width="20" height="6" transform="rotate(10 50 89)"/><rect class="tape" x="80" y="82" width="16" height="6" transform="rotate(-35 88 85)"/>' +
          '<rect class="tape" x="22" y="64" width="14" height="6" transform="rotate(70 29 67)"/>' +
          '<path class="bow" d="M58 42 Q44 26 40 36 Q44 44 58 42 Q60 24 70 30 Q72 40 58 42 Z"/></g>' +
          '<rect class="roll" x="96" y="20" width="12" height="12" rx="6"/></svg>';
      case 'santaheart':
        return '<svg class="dwcc-art dwcc-santaheart" viewBox="18 4 84 104" width="110" height="136" aria-hidden="true"><g class="hb">' +
          '<path class="hrt" d="M60 100 C30 80 20 62 26 48 C32 34 52 34 60 50 C68 34 88 34 94 48 C100 62 90 80 60 100 Z"/>' +
          '<path class="gl" d="M36 52 Q34 60 38 66"/></g>' +
          '<g class="hat"><path class="red" d="M34 46 Q42 14 80 6 Q70 26 86 46 Z"/><rect class="trim" x="30" y="40" width="58" height="10" rx="5"/><circle class="pom" cx="80" cy="6" r="5"/></g>' +
          '<polygon class="tw" points="' + starPts(24, 22, 5, 1.4, 4, 0) + '"/><polygon class="tw" points="' + starPts(98, 70, 4, 1.2, 4, 0) + '" style="animation-delay:1s"/></svg>';
      // Christmas: Wife
      case 'wcwinterbouquet':
        h = '<svg class="dwcc-art dwcc-wc dwcc-wcwbq" viewBox="10 6 100 106" width="126" height="134" aria-hidden="true"><g class="bq">' +
          wc('<ellipse cx="36" cy="40" rx="12" ry="4" fill="#2f7d4f" opacity="0.85" transform="rotate(-50 36 40)"/><ellipse cx="84" cy="40" rx="12" ry="4" fill="#2f7d4f" opacity="0.85" transform="rotate(50 84 40)"/>' +
            '<ellipse cx="60" cy="24" rx="4" ry="12" fill="#3d8a55" opacity="0.85"/><ellipse cx="46" cy="28" rx="3" ry="10" fill="#9cb6cc" opacity="0.8" transform="rotate(-20 46 28)"/><ellipse cx="74" cy="28" rx="3" ry="10" fill="#9cb6cc" opacity="0.8" transform="rotate(20 74 28)"/>');
        [[48, 46, '#c8102e'], [72, 46, '#e7a9bf'], [60, 38, '#ffffff'], [56, 56, '#e7a9bf'], [68, 58, '#c8102e']].forEach(function (r) {
          h += wc('<circle cx="' + r[0] + '" cy="' + r[1] + '" r="9" fill="' + r[2] + '" opacity="0.92"/>') +
            ink('<circle cx="' + r[0] + '" cy="' + r[1] + '" r="9"/><path d="M' + (r[0] - 4) + ' ' + r[1] + ' Q' + r[0] + ' ' + (r[1] - 5) + ' ' + (r[0] + 4) + ' ' + r[1] + ' Q' + r[0] + ' ' + (r[1] + 4) + ' ' + (r[0] - 2) + ' ' + (r[1] - 1) + '"/>');
        });
        h += wc('<circle cx="40" cy="56" r="2.4" fill="#c8102e"/><circle cx="43" cy="59" r="2.2" fill="#c8102e"/><circle cx="80" cy="56" r="2.4" fill="#c8102e"/><circle cx="77" cy="60" r="2.2" fill="#c8102e"/>') + '</g>' +
          wc('<polygon points="36,62 84,62 66,106 54,106" fill="#efe4d3" opacity="0.95"/><path d="M50 78 Q60 84 70 78" stroke="#c8102e" stroke-width="3" fill="none"/>' +
            '<ellipse cx="54" cy="84" rx="6" ry="3" fill="#c8102e" transform="rotate(-30 54 84)"/><ellipse cx="66" cy="84" rx="6" ry="3" fill="#c8102e" transform="rotate(30 66 84)"/>') +
          ink('<polygon points="36,62 84,62 66,106 54,106"/>');
        return h + '</svg>';
      case 'wcbubblebath':
        h = '<svg class="dwcc-art dwcc-wc dwcc-wcbath" viewBox="6 14 108 94" width="146" height="127" aria-hidden="true">';
        [[40, 52, 0], [52, 46, 0.6], [66, 50, 1.2], [80, 44, 1.8], [30, 46, 2.4]].forEach(function (b) {
          h += '<circle class="bub" cx="' + b[0] + '" cy="' + b[1] + '" r="' + (3 + (b[0] % 3)) + '" style="animation-delay:' + b[2] + 's"/>';
        });
        return h + wc('<path d="M22 66 V40 Q22 32 30 32" stroke="#d4af55" stroke-width="3" fill="none"/><path d="M30 32 Q36 32 36 38" stroke="#d4af55" stroke-width="3" fill="none"/>' +
            '<path d="M14 64 H106 Q104 92 84 96 H36 Q16 92 14 64 Z" fill="#fffaf0" opacity="0.98"/><rect x="12" y="60" width="96" height="7" rx="3.5" fill="#f6e1e6"/>' +
            '<circle cx="30" cy="60" r="7" fill="#ffffff"/><circle cx="42" cy="56" r="8" fill="#ffffff"/><circle cx="56" cy="58" r="7" fill="#ffffff"/><circle cx="70" cy="55" r="8" fill="#ffffff"/><circle cx="84" cy="58" r="7" fill="#ffffff"/><circle cx="96" cy="60" r="6" fill="#ffffff"/>' +
            '<path d="M30 96 L26 104 M90 96 L94 104" stroke="#d4af55" stroke-width="3"/>' +
            '<rect x="98" y="36" width="8" height="14" fill="#e7a9bf" opacity="0.95"/>') +
          ink('<path d="M14 64 H106 Q104 92 84 96 H36 Q16 92 14 64 Z"/><rect x="98" y="36" width="8" height="14"/><path d="M102 36 V32"/>') + flameSvg(102, 32, 0) + '</svg>';
      case 'wcpearls':
        h = '<svg class="dwcc-art dwcc-wc dwcc-wcpearls" viewBox="10 16 100 88" width="140" height="123" aria-hidden="true">' +
          wc('<path d="M20 50 L36 26 H84 L100 50 Z" fill="#1f3346" opacity="0.85"/><rect x="20" y="50" width="80" height="44" rx="4" fill="#2b4a8a" opacity="0.88"/>' +
            '<rect x="26" y="54" width="68" height="34" rx="3" fill="#f6e1e6" opacity="0.95"/>') +
          ink('<path d="M20 50 L36 26 H84 L100 50"/><rect x="20" y="50" width="80" height="44" rx="4"/>');
        for (i = 0; i < 15; i++) {
          var a = Math.PI * (0.1 + 0.8 * i / 14), px = 60 - 28 * Math.cos(a), py = 58 + 22 * Math.sin(a);
          h += '<circle class="prl" cx="' + px.toFixed(1) + '" cy="' + py.toFixed(1) + '" r="3.2" style="animation-delay:' + (i * 0.12).toFixed(2) + 's"/>';
        }
        return h + '<polygon class="twk" points="' + starPts(96, 26, 4.6, 1.4, 4, 0) + '"/><polygon class="twk" points="' + starPts(22, 36, 3.6, 1.1, 4, 0) + '" style="animation-delay:1s"/></svg>';
      case 'wcpyjamas':
        return '<svg class="dwcc-art dwcc-wc dwcc-wcpjs" viewBox="12 14 96 92" width="132" height="126" aria-hidden="true">' +
          wc('<rect x="22" y="72" width="76" height="26" rx="3" fill="#c8102e" opacity="0.88"/><path d="M22 80 H98 M22 90 H98 M40 72 V98 M60 72 V98 M80 72 V98" stroke="#2f7d4f" stroke-width="2" opacity="0.7"/>' +
            '<rect x="26" y="46" width="68" height="26" rx="3" fill="#fffaf0" opacity="0.98"/><path d="M26 54 H94 M26 64 H94 M44 46 V72 M62 46 V72 M80 46 V72" stroke="#c8102e" stroke-width="2" opacity="0.6"/>' +
            '<path d="M48 46 L60 56 L72 46" stroke="#c8102e" stroke-width="2.4" fill="none"/>' +
            '<path d="M60 46 V98" stroke="#d4af55" stroke-width="4"/>') +
          ink('<rect x="22" y="72" width="76" height="26" rx="3"/><rect x="26" y="46" width="68" height="26" rx="3"/>') +
          '<g class="bw">' + wc('<path d="M60 44 Q44 28 40 38 Q42 48 60 44 Q76 28 80 38 Q78 48 60 44 Z" fill="#d4af55" opacity="0.95"/><circle cx="60" cy="44" r="3.4" fill="#b8902e"/>') + '</g>' +
          '<polygon class="twk" points="' + starPts(98, 34, 4.6, 1.4, 4, 0) + '"/></svg>';
      case 'wccandlejar':
        return '<svg class="dwcc-art dwcc-wc dwcc-wccjar" viewBox="16 6 88 102" width="114" height="132" aria-hidden="true"><circle class="halo" cx="60" cy="40" r="20"/>' +
          wc('<ellipse cx="60" cy="102" rx="34" ry="5" fill="#efe4d3"/><path d="M36 56 V96 Q36 102 44 102 H76 Q84 102 84 96 V56 Z" fill="#dde7ef" opacity="0.6"/>' +
            '<path d="M37 64 V96 Q37 101 44 101 H76 Q83 101 83 96 V64 Z" fill="#f6e1e6" opacity="0.95"/>' +
            '<rect x="42" y="74" width="36" height="18" fill="#fffaf0"/>' +
            '<ellipse cx="26" cy="96" rx="7" ry="3" fill="#2f7d4f" transform="rotate(-30 26 96)"/><ellipse cx="94" cy="96" rx="7" ry="3" fill="#2f7d4f" transform="rotate(30 94 96)"/><circle cx="96" cy="99" r="2" fill="#c8102e"/>') +
          ink('<path d="M36 56 V96 Q36 102 44 102 H76 Q84 102 84 96 V56"/><ellipse cx="60" cy="56" rx="24" ry="3"/><rect x="42" y="74" width="36" height="18"/><path d="M60 64 V54"/>') +
          '<text class="cl" x="60" y="85.5">Cinnamon</text>' + flameSvg(60, 54, 0) + '</svg>';
      case 'scarfcat':
        return '<svg class="dwcc-art dwcc-pet dwcc-scarfcat" viewBox="14 12 92 114" width="118" height="146" aria-hidden="true">' +
          catFront({ fur: '#d8cbbb', dark: '#8a6a4a', cream: '#f4ede4', eye: '#4f8fc0', ear: '#e8b0b8', whisker: '#ffffff', paw: '#f4ede4', tail: '#8a6a4a', earc: '#8a6a4a',
            under: '<ellipse cx="60" cy="64" rx="13" ry="9" fill="#8a6a4a" opacity="0.55"/>',
            top: '<path d="M40 44 Q40 22 60 22 Q80 22 80 44" stroke="#7b62c9" stroke-width="3" fill="none"/><circle cx="39" cy="48" r="7" fill="#f4a7c0"/><circle cx="81" cy="48" r="7" fill="#f4a7c0"/>',
            front: '<g class="scf"><path d="M38 80 Q60 90 82 80 L82 88 Q60 98 38 88 Z" fill="#7b62c9"/><path d="M70 88 L74 110 L66 112 L64 90 Z" fill="#7b62c9"/>' +
              '<path d="M44 82 V90 M52 85 V93 M60 86 V94 M68 85 V93 M76 82 V90" stroke="#f4a7c0" stroke-width="2"/></g>' }) +
          '<path class="rise" d="' + heartPath(28, 42, 5) + '"/></svg>';
      case 'tinselpup':
        return '<svg class="dwcc-art dwcc-pet dwcc-tinselpup" viewBox="14 12 92 114" width="118" height="146" aria-hidden="true">' +
          dogFront({ fur: '#ffffff', ear: '#b5603f', muzzle: '#ffffff', chest: '#ffffff', paw: '#ffffff', tongue: true, tail: '#ffffff',
            patch: '<ellipse cx="50" cy="52" rx="8" ry="9" fill="#b5603f"/><ellipse cx="70" cy="52" rx="8" ry="9" fill="#b5603f"/>',
            blaze: '<path d="M56 34 Q60 32 64 34 L63 58 H57 Z" fill="#ffffff"/>',
            front: '<g class="tsl"><path d="M38 84 Q60 94 82 84" stroke="#d4af55" stroke-width="6" fill="none" stroke-linecap="round" stroke-dasharray="2 2"/>' +
              '<path d="M38 84 Q60 94 82 84" stroke="#e5414f" stroke-width="2" fill="none" stroke-linecap="round" stroke-dasharray="3 5"/></g>' }) +
          '<polygon class="tw" points="' + starPts(26, 34, 5, 1.4, 4, 0) + '"/><polygon class="tw" points="' + starPts(96, 60, 4, 1.2, 4, 0) + '" style="animation-delay:1.2s"/></svg>';
      case 'heartlights':
        h = '<svg class="dwcc-art dwcc-heartlights" viewBox="14 14 92 90" width="130" height="127" aria-hidden="true"><path class="wire" d="M60 100 C30 80 18 62 24 46 C30 32 50 30 60 46 C70 30 90 32 96 46 C102 62 90 80 60 100"/>';
        [[60, 100], [46, 89], [33, 76], [25, 61], [24, 46], [33, 36], [47, 35], [60, 46], [73, 35], [87, 36], [96, 46], [95, 61], [87, 76], [74, 89]].forEach(function (p, k) {
          h += '<circle class="hl c' + (k % 4) + '" cx="' + p[0] + '" cy="' + p[1] + '" r="3.6" style="animation-delay:' + (k * 0.18).toFixed(2) + 's"/>';
        });
        return h + '</svg>';
      case 'hearttree':
        h = '<svg class="dwcc-art dwcc-hearttree" viewBox="20 4 80 108" width="118" height="159" aria-hidden="true"><rect class="trunk" x="55" y="96" width="10" height="10" rx="2"/>';
        [[60, 84, 9, 0], [44, 86, 8, 1], [76, 86, 8, 2], [52, 70, 8, 3], [68, 70, 8, 0], [60, 56, 8, 1], [60, 30, 0, 0]].forEach(function (p, k) {
          if (!p[2]) return;
          h += '<path class="th c' + p[3] + '" d="' + heartPath(p[0], p[1], p[2]) + '" style="animation-delay:' + (k * 0.25) + 's"/>';
        });
        return h + '<polygon class="star" points="' + starPts(60, 40, 8, 3.4, 5, 0) + '"/></svg>';
      // Christmas: Cat lover
      case 'wccatcurl':
        return '<svg class="dwcc-art dwcc-wc dwcc-wccurl" viewBox="6 30 108 76" width="156" height="110" aria-hidden="true">' +
          '<text class="zz" x="20" y="54">z</text><text class="zz" x="26" y="46" style="animation-delay:1s">z</text>' +
          wc('<ellipse cx="60" cy="92" rx="48" ry="11" fill="#c8102e" opacity="0.85"/><path d="M20 90 H100 M24 96 H96 M40 82 V102 M60 81 V103 M80 82 V102" stroke="#2f7d4f" stroke-width="1.6" opacity="0.7"/>') +
          '<g class="bd">' + wc('<ellipse cx="64" cy="76" rx="30" ry="15" fill="#e0954a" opacity="0.95"/><path d="M52 64 Q54 72 50 80 M64 62 Q66 72 62 82 M76 64 Q78 72 74 82" stroke="#b8712f" stroke-width="2.4" fill="none"/>' +
            '<path d="M92 78 Q98 92 64 92 Q44 92 40 86" stroke="#d9822b" stroke-width="7" fill="none" stroke-linecap="round"/>' +
            '<circle cx="38" cy="76" r="13" fill="#e0954a"/><polygon points="28,70 28,57 37,66" fill="#e0954a"/><polygon points="40,64 48,56 48,70" fill="#e0954a"/>' +
            '<polygon points="30,67 30,61 34,65" fill="#f0a8a0"/><ellipse cx="38" cy="81" rx="6" ry="4" fill="#f6dcc0"/>') +
          ink('<ellipse cx="64" cy="76" rx="30" ry="15"/><circle cx="38" cy="76" r="13"/><path d="M31 75 Q33 77 35 75 M41 75 Q43 77 45 75"/><circle class="dot" cx="38" cy="80" r="1"/>') + '</g></svg>';
      case 'wccatbauble':
        return '<svg class="dwcc-art dwcc-wc dwcc-wccbauble" viewBox="8 6 104 102" width="134" height="131" aria-hidden="true">' +
          wc('<path d="M8 20 Q60 14 112 26" stroke="#6b4a33" stroke-width="3" fill="none"/>' +
            '<ellipse cx="22" cy="22" rx="9" ry="2.6" fill="#2f7d4f" transform="rotate(-30 22 22)"/><ellipse cx="34" cy="17" rx="9" ry="2.6" fill="#3d8a55" transform="rotate(30 34 17)"/><ellipse cx="48" cy="20" rx="9" ry="2.6" fill="#2f7d4f" transform="rotate(-25 48 20)"/>' +
            '<ellipse cx="86" cy="23" rx="9" ry="2.6" fill="#3d8a55" transform="rotate(25 86 23)"/><ellipse cx="100" cy="28" rx="9" ry="2.6" fill="#2f7d4f" transform="rotate(-30 100 28)"/>') +
          '<g class="bb">' + wc('<path d="M76 20 V42" stroke="#d4af55" stroke-width="1.2"/><rect x="72" y="41" width="8" height="5" fill="#d4af55"/><circle cx="76" cy="56" r="11" fill="#c8102e" opacity="0.92"/><path d="M66 56 Q76 52 86 56" stroke="#ffffff" stroke-width="1.6" fill="none" opacity="0.8"/>') +
          ink('<circle cx="76" cy="56" r="11"/>') + '</g>' +
          wc('<ellipse cx="40" cy="94" rx="17" ry="14" fill="#8e9aa6" opacity="0.95"/><path d="M56 100 Q72 102 70 88" stroke="#7d8994" stroke-width="5" fill="none" stroke-linecap="round"/>' +
            '<circle cx="38" cy="72" r="12" fill="#8e9aa6"/><polygon points="28,66 28,54 36,62" fill="#8e9aa6"/><polygon points="40,61 48,53 48,67" fill="#8e9aa6"/><ellipse cx="38" cy="77" rx="6" ry="4" fill="#c9d1d8"/>') +
          '<g class="pw">' + wc('<ellipse cx="54" cy="76" rx="4.4" ry="11" fill="#8e9aa6" transform="rotate(40 54 76)"/><ellipse cx="60" cy="70" rx="3.6" ry="3" fill="#c9d1d8"/>') + '</g>' +
          ink('<ellipse cx="40" cy="94" rx="17" ry="14"/><circle cx="38" cy="72" r="12"/><circle class="dot" cx="35" cy="69" r="1.8"/><circle class="dot" cx="43" cy="69" r="1.8"/><path d="M36 76 Q38 78 40 76"/>') + '</svg>';
      case 'wccatbox':
        return '<svg class="dwcc-art dwcc-wc dwcc-wccbox" viewBox="10 14 100 92" width="138" height="127" aria-hidden="true">' +
          '<g class="hd">' + wc('<circle cx="60" cy="62" r="16" fill="#3b2a22"/><polygon points="46,54 46,38 56,48" fill="#3b2a22"/><polygon points="74,54 74,38 64,48" fill="#3b2a22"/>' +
            '<polygon points="48,51 48,42 54,48" fill="#f0a8a0"/><polygon points="72,51 72,42 66,48" fill="#f0a8a0"/><path d="M50 52 Q56 44 62 50 Z" fill="#d9822b"/>') +
          '<ellipse class="eye" cx="54" cy="62" rx="3.4" ry="4.4"/><ellipse class="eye" cx="66" cy="62" rx="3.4" ry="4.4"/><circle cx="55" cy="60.6" r="1" fill="#ffffff"/><circle cx="67" cy="60.6" r="1" fill="#ffffff"/></g>' +
          '<g class="lid">' + wc('<rect x="18" y="56" width="50" height="10" fill="#9e0c24" opacity="0.95" transform="rotate(-24 18 66)"/>') + ink('<rect x="18" y="56" width="50" height="10" transform="rotate(-24 18 66)"/>') + '</g>' +
          wc('<rect x="24" y="68" width="72" height="34" fill="#c8102e" opacity="0.92"/><rect x="56" y="68" width="8" height="34" fill="#2f7d4f"/><rect x="24" y="80" width="72" height="7" fill="#2f7d4f" opacity="0.9"/>') +
          ink('<rect x="24" y="68" width="72" height="34"/>') +
          '<polygon class="twk" points="' + starPts(98, 40, 4.6, 1.4, 4, 0) + '"/><polygon class="twk" points="' + starPts(22, 40, 3.6, 1.1, 4, 0) + '" style="animation-delay:1s"/></svg>';
      case 'wccatstocking':
        return '<svg class="dwcc-art dwcc-wc dwcc-wccstock" viewBox="14 2 92 110" width="112" height="134" aria-hidden="true">' +
          wc('<path d="M14 10 H106" stroke="#6b4a33" stroke-width="4"/>') + '<g class="st">' +
          wc('<path d="M60 10 V22" stroke="#d4af55" stroke-width="1.6"/>' +
            '<circle cx="60" cy="34" r="13" fill="#ffffff"/><polygon points="49,30 48,18 57,26" fill="#ffffff"/><polygon points="71,30 72,18 63,26" fill="#ffffff"/>' +
            '<ellipse cx="54" cy="25" rx="6" ry="5" fill="#d9822b"/><ellipse cx="67" cy="28" rx="5" ry="4" fill="#3a3a3a"/>' +
            '<path d="M44 46 H76 V82 Q76 100 58 102 H40 Q28 102 28 90 Q28 80 42 78 L44 74 Z" fill="#c8102e" opacity="0.92"/>' +
            '<path d="M48 56 L56 64 L64 56 L72 64 M48 70 L56 78 L64 70 L72 78" stroke="#ffffff" stroke-width="1.6" fill="none" opacity="0.8"/>' +
            '<rect x="40" y="40" width="40" height="11" rx="3" fill="#fffaf0"/>') +
          ink('<circle cx="60" cy="34" r="13"/><path d="M44 51 V74 L42 78 Q28 80 28 90 Q28 102 40 102 H58 Q76 100 76 82 V51"/><rect x="40" y="40" width="40" height="11" rx="3"/>') +
          '<g class="bl"><circle class="ey" cx="55" cy="34" r="2"/><circle class="ey" cx="65" cy="34" r="2"/></g><polygon class="ns" points="58,38 62,38 60,40"/></g></svg>';
      case 'wcpawtrail':
        h = '<svg class="dwcc-art dwcc-wc dwcc-wcpaws" viewBox="4 16 112 92" width="150" height="123" aria-hidden="true">' +
          '';
        [[16, 96, -20], [30, 86, -10], [40, 94, -20], [54, 82, -5], [62, 90, -15], [76, 78, 0]].forEach(function (p, k) {
          var x = p[0], y = p[1];
          h += '<g class="pp" style="animation-delay:' + (k * 0.4).toFixed(1) + 's" transform="rotate(' + p[2] + ' ' + x + ' ' + y + ')">' +
            wc('<ellipse cx="' + x + '" cy="' + y + '" rx="3.4" ry="2.8" fill="#9cb6cc"/><circle cx="' + (x - 3.4) + '" cy="' + (y - 3.6) + '" r="1.3" fill="#9cb6cc"/><circle cx="' + (x - 1.1) + '" cy="' + (y - 4.8) + '" r="1.3" fill="#9cb6cc"/><circle cx="' + (x + 1.3) + '" cy="' + (y - 4.8) + '" r="1.3" fill="#9cb6cc"/><circle cx="' + (x + 3.6) + '" cy="' + (y - 3.6) + '" r="1.3" fill="#9cb6cc"/>') + '</g>';
        });
        return h + '<g class="fish">' + wc('<ellipse cx="96" cy="70" rx="12" ry="6" fill="#9cb6cc"/><polygon points="106,70 114,63 114,77" fill="#9cb6cc"/><path d="M92 64 V76" stroke="#c8102e" stroke-width="2.6"/><circle cx="88" cy="68" r="1.4" fill="#1f3346"/>') +
          ink('<ellipse cx="96" cy="70" rx="12" ry="6"/><polygon points="106,70 114,63 114,77"/>') +
          wc('<path d="M92 64 Q86 56 88 54 Q92 56 92 64 Q98 56 96 54 Q92 56 92 64 Z" fill="#c8102e"/>') + '</g></svg>';
      case 'reindeercat':
        return '<svg class="dwcc-art dwcc-pet dwcc-reincat" viewBox="14 2 92 124" width="112" height="151" aria-hidden="true">' +
          catFront({ fur: '#a59a8f', dark: '#7a6f64', cream: '#e8e0d6', eye: '#7cb342', ear: '#e8b0b8', whisker: '#f4efe9', paw: '#e8e0d6', tail: '#8a7f74', marks: true,
            top: '<g class="ant"><path d="M44 38 Q36 24 40 10 M40 22 Q32 20 28 12 M41 30 Q34 30 30 26" stroke="#8a5a3b" stroke-width="3.2" fill="none" stroke-linecap="round"/>' +
              '<path d="M76 38 Q84 24 80 10 M80 22 Q88 20 92 12 M79 30 Q86 30 90 26" stroke="#8a5a3b" stroke-width="3.2" fill="none" stroke-linecap="round"/></g>' +
              '<circle class="rn" cx="60" cy="64.6" r="3.4"/>' }) +
          '<polygon class="tw" points="' + starPts(26, 50, 5, 1.4, 4, 0) + '"/><polygon class="tw" points="' + starPts(96, 70, 4, 1.2, 4, 0) + '" style="animation-delay:1.2s"/></svg>';
      case 'treecat':
        return '<svg class="dwcc-art dwcc-treecat" viewBox="14 2 92 112" width="114" height="139" aria-hidden="true"><g class="tr">' +
          '<polygon class="t1" points="60,8 84,40 36,40"/><polygon class="t2" points="60,26 96,72 24,72"/><polygon class="t1" points="60,52 106,102 14,102"/><rect class="trunk" x="54" y="102" width="12" height="10"/>' +
          '<circle class="b0" cx="44" cy="90" r="4"/><circle class="b1" cx="80" cy="94" r="4"/><circle class="b2" cx="70" cy="34" r="3.4"/><circle class="b1" cx="38" cy="64" r="3.4"/><circle class="b0" cx="90" cy="64" r="3"/>' +
          '<g class="face"><circle class="fur" cx="60" cy="66" r="13"/><polygon class="fur" points="49,62 48,48 57,57"/><polygon class="fur" points="71,62 72,48 63,57"/>' +
          '<ellipse class="eye" cx="55" cy="65" rx="2.6" ry="3.4"/><ellipse class="eye" cx="65" cy="65" rx="2.6" ry="3.4"/><polygon class="nose" points="58.4,70 61.6,70 60,72"/>' +
          '<path class="wh" d="M50 71 L40 69 M50 73 L40 75 M70 71 L80 69 M70 73 L80 75"/></g>' +
          '<polygon class="star" points="' + starPts(60, 8, 7, 3, 5, 0) + '"/></g></svg>';
      case 'yarnbauble':
        return '<svg class="dwcc-art dwcc-yarnb" viewBox="10 0 100 112" width="122" height="137" aria-hidden="true">' +
          '<g class="sw"><path class="str" d="M56 0 V26"/><rect class="cap" x="50" y="25" width="12" height="7" rx="1.5"/>' +
          '<circle class="ball" cx="56" cy="58" r="26"/><path class="wrap" d="M34 46 Q56 38 78 50 M32 58 Q56 48 82 62 M34 70 Q56 60 78 76 M44 34 Q36 58 46 82 M60 32 Q48 58 62 84 M72 38 Q62 60 76 78"/>' +
          '<path class="loose" d="M62 84 Q66 98 54 100 Q42 102 48 110"/></g>' +
          '<g class="paw"><ellipse class="pf" cx="104" cy="74" rx="16" ry="9"/><ellipse class="pb" cx="94" cy="74" rx="4" ry="3.4"/><circle class="pb" cx="96" cy="66.6" r="1.8"/><circle class="pb" cx="91" cy="68" r="1.8"/><circle class="pb" cx="89" cy="73" r="1.8"/></g></svg>';
      case 'catletter':
        return '<svg class="dwcc-art dwcc-pet dwcc-catletter" viewBox="14 12 92 114" width="118" height="146" aria-hidden="true">' +
          catFront({ fur: '#f4ede4', dark: '#3a3a3a', cream: '#ffffff', eye: '#e3b341', ear: '#f0a8a0', whisker: '#bdb6ae', paw: '#ffffff', tail: '#d9822b',
            under: '<path d="M40 56 Q44 40 56 37 Q52 48 50 58 Z" fill="#d9822b"/><path d="M66 38 Q78 40 80 54 Q72 46 66 46 Z" fill="#3a3a3a"/>',
            front: '<g class="lt"><rect x="42" y="84" width="36" height="30" rx="1" fill="#fffaf0" stroke="#c9b8a8" stroke-width="1" transform="rotate(-6 60 99)"/>' +
              '<text x="60" y="95" transform="rotate(-6 60 99)">Dear Santa,</text><path d="M47 101 H73 M47 106 H69" stroke="#c9a3bf" stroke-width="1.2" transform="rotate(-6 60 99)"/>' +
              '<path d="' + heartPath(70, 108, 2.6) + '" fill="#c8102e" transform="rotate(-6 60 99)"/></g>' }) +
          '<polygon class="tw" points="' + starPts(26, 34, 5, 1.4, 4, 0) + '"/><polygon class="tw" points="' + starPts(96, 56, 4, 1.2, 4, 0) + '" style="animation-delay:1.2s"/></svg>';
      // Christmas: Dog lover
      case 'wcdogsleep':
        return '<svg class="dwcc-art dwcc-wc dwcc-wcdsleep" viewBox="6 30 108 76" width="156" height="110" aria-hidden="true">' +
          '<text class="zz" x="96" y="50">z</text><text class="zz" x="102" y="42" style="animation-delay:1s">z</text>' +
          wc('<ellipse cx="60" cy="88" rx="50" ry="14" fill="#2f6b8a" opacity="0.88"/><ellipse cx="60" cy="86" rx="40" ry="9" fill="#dde7ef" opacity="0.95"/>') +
          '<g class="bd">' + wc('<ellipse cx="56" cy="78" rx="30" ry="13" fill="#8a5a3b" opacity="0.95"/><ellipse cx="62" cy="82" rx="16" ry="6" fill="#e8c9a4"/>' +
            '<path d="M28 80 Q18 72 24 64" stroke="#8a5a3b" stroke-width="6" fill="none" stroke-linecap="round"/>' +
            '<ellipse cx="84" cy="76" rx="13" ry="11" fill="#8a5a3b"/><ellipse cx="94" cy="80" rx="8" ry="6" fill="#e8c9a4"/><ellipse cx="80" cy="80" rx="6" ry="11" fill="#5a3a22" transform="rotate(20 80 80)"/>') +
          ink('<ellipse cx="56" cy="78" rx="30" ry="13"/><ellipse cx="84" cy="76" rx="13" ry="11"/><path d="M86 73 Q89 75 92 73"/><circle class="dot" cx="100" cy="79" r="1.8"/>') + '</g>' +
          wc('<path d="M100 66 V46 M94 56 L100 46 L106 56 M92 66 L100 52 L108 66" stroke="#2f7d4f" stroke-width="2" fill="none"/>') + '</svg>';
      case 'wcdogjumper':
        h = '<svg class="dwcc-art dwcc-wc dwcc-wcdjump" viewBox="14 10 92 100" width="118" height="128" aria-hidden="true">' +
          wc('<path d="M28 110 Q28 78 60 76 Q92 78 92 110 Z" fill="#c8102e" opacity="0.92"/><rect x="40" y="74" width="40" height="8" rx="3" fill="#2f7d4f"/>' +
            '<path d="M32 92 L38 86 L44 92 L50 86 L56 92 L62 86 L68 92 L74 86 L80 92 L86 86" stroke="#ffffff" stroke-width="2" fill="none"/>') +
          ink('<path d="M28 110 Q28 78 60 76 Q92 78 92 110"/><rect x="40" y="74" width="40" height="8" rx="3"/>');
        [[40, 102], [52, 100], [64, 100], [76, 102]].forEach(function (p) { h += '<polygon class="sf" points="' + starPts(p[0], p[1], 3.4, 1.2, 4, 0) + '"/>'; });
        return h + '<g class="hd">' + wc('<ellipse cx="38" cy="48" rx="8" ry="16" fill="#b5603f" transform="rotate(18 38 48)"/><ellipse cx="82" cy="48" rx="8" ry="16" fill="#b5603f" transform="rotate(-18 82 48)"/>' +
            '<circle cx="60" cy="48" r="20" fill="#e0a868"/><ellipse cx="60" cy="58" rx="11" ry="8" fill="#f6dcc0"/>') +
          ink('<circle cx="60" cy="48" r="20"/><circle class="dot" cx="52" cy="45" r="2.4"/><circle class="dot" cx="68" cy="45" r="2.4"/><path d="M60 60 V63 M60 63 Q57 66 54 64 M60 63 Q63 66 66 64"/>') +
          wc('<ellipse cx="60" cy="56" rx="4.4" ry="3.2" fill="#2a1d16"/>') + '</g></svg>';
      case 'wcbonegift':
        return '<svg class="dwcc-art dwcc-wc dwcc-wcbone" viewBox="8 20 104 84" width="146" height="118" aria-hidden="true"><g class="bn">' +
          wc('<circle cx="22" cy="54" r="11" fill="#c8102e" opacity="0.92"/><circle cx="22" cy="74" r="11" fill="#c8102e" opacity="0.92"/><circle cx="98" cy="54" r="11" fill="#c8102e" opacity="0.92"/><circle cx="98" cy="74" r="11" fill="#c8102e" opacity="0.92"/>' +
            '<rect x="22" y="52" width="76" height="24" fill="#c8102e" opacity="0.92"/><rect x="56" y="44" width="8" height="40" fill="#d4af55"/>' +
            '<path d="M60 52 Q46 34 40 44 Q42 54 60 52 Q74 34 80 44 Q78 54 60 52 Z" fill="#d4af55"/>' +
            '<circle cx="34" cy="60" r="1.8" fill="#ffffff"/><circle cx="44" cy="70" r="1.8" fill="#ffffff"/><circle cx="80" cy="62" r="1.8" fill="#ffffff"/><circle cx="88" cy="70" r="1.8" fill="#ffffff"/>') +
          ink('<path d="M22 52 H98 M22 76 H98"/><circle cx="22" cy="54" r="11"/><circle cx="22" cy="74" r="11"/><circle cx="98" cy="54" r="11"/><circle cx="98" cy="74" r="11"/>') + '</g>' +
          '<g class="tg"><path class="str" d="M64 80 L72 92"/>' + wc('<rect x="66" y="90" width="38" height="12" rx="2" fill="#fffaf0"/>') + ink('<rect x="66" y="90" width="38" height="12" rx="2"/>') + '<text class="tt" x="85" y="98.6">good dog</text></g></svg>';
      case 'wcdognose':
        return '<svg class="dwcc-art dwcc-wc dwcc-wcdnose" viewBox="12 10 96 100" width="124" height="129" aria-hidden="true">' +
          wc('<rect x="22" y="16" width="76" height="70" fill="#dce8f2" opacity="0.95"/><path d="M22 72 Q40 64 60 70 Q80 76 98 66 V86 H22 Z" fill="#ffffff" opacity="0.95"/>' +
            '<circle cx="40" cy="34" r="1.6" fill="#ffffff"/><circle cx="74" cy="28" r="1.8" fill="#ffffff"/><circle cx="86" cy="46" r="1.4" fill="#ffffff"/><circle cx="54" cy="48" r="1.4" fill="#ffffff"/>') +
          '<ellipse class="smg" cx="46" cy="60" rx="7" ry="4"/><ellipse class="smg" cx="72" cy="56" rx="6" ry="3.4" style="animation-delay:1.2s"/>' +
          '<g class="pk">' + wc('<ellipse cx="42" cy="86" rx="7" ry="14" fill="#2a2a2a" transform="rotate(20 42 86)"/><ellipse cx="78" cy="86" rx="7" ry="14" fill="#2a2a2a" transform="rotate(-20 78 86)"/>' +
            '<circle cx="60" cy="90" r="18" fill="#3a3a3a"/><ellipse cx="60" cy="82" rx="6" ry="4" fill="#1a1a1a"/>') +
          '<circle cx="52" cy="92" r="2.4" fill="#ffffff"/><circle cx="68" cy="92" r="2.4" fill="#ffffff"/><circle cx="52" cy="92" r="1.2" fill="#1a1a1a"/><circle cx="68" cy="92" r="1.2" fill="#1a1a1a"/></g>' +
          wc('<rect x="16" y="96" width="88" height="10" fill="#8a5a3b" opacity="0.95"/><path d="M60 16 V86 M22 50 H98" stroke="#ffffff" stroke-width="3"/>') +
          ink('<rect x="22" y="16" width="76" height="70"/><rect x="16" y="96" width="88" height="10"/>') + '</svg>';
      case 'wcdogbowl':
        return '<svg class="dwcc-art dwcc-wc dwcc-wcdbowl" viewBox="10 20 100 84" width="140" height="118" aria-hidden="true">' +
          wc('<rect x="40" y="46" width="22" height="9" rx="4.5" fill="#e8c9a4" transform="rotate(-20 51 50)"/><rect x="56" y="44" width="22" height="9" rx="4.5" fill="#d9a45f" transform="rotate(15 67 48)"/>' +
            '<circle cx="48" cy="58" r="5" fill="#b07a40"/><circle cx="74" cy="56" r="4.6" fill="#8a5a3b"/><circle cx="62" cy="58" r="4" fill="#e8c9a4"/>' +
            '<ellipse cx="84" cy="50" rx="8" ry="3.4" fill="#2f7d4f" transform="rotate(-30 84 50)"/><ellipse cx="90" cy="56" rx="8" ry="3.4" fill="#3d8a55" transform="rotate(20 90 56)"/><circle cx="85" cy="56" r="2.4" fill="#c8102e"/>' +
            '<path d="M22 60 H98 L90 96 H30 Z" fill="#c8102e" opacity="0.92"/><ellipse cx="60" cy="60" rx="38" ry="6" fill="#9e0c24"/>') +
          ink('<path d="M22 60 H98 L90 96 H30 Z"/><ellipse cx="60" cy="60" rx="38" ry="6"/>') + '<text class="bt" x="60" y="84">DOG</text>' +
          '<polygon class="twk" points="' + starPts(24, 38, 4.6, 1.4, 4, 0) + '"/><polygon class="twk" points="' + starPts(100, 34, 3.6, 1.1, 4, 0) + '" style="animation-delay:1s"/></svg>';
      case 'elfpup':
        return '<svg class="dwcc-art dwcc-pet dwcc-elfpup" viewBox="14 0 92 126" width="112" height="153" aria-hidden="true">' +
          dogFront({ fur: '#f4f1ec', ear: '#a0703f', ears: 'up', muzzle: '#ffffff', chest: '#ffffff', paw: '#ffffff', tail: '#f4f1ec', tongue: true,
            patch: '<ellipse cx="69" cy="50" rx="8" ry="8" fill="#a0703f"/>',
            top: '<g class="eh"><path d="M40 40 Q48 12 84 6 Q72 22 80 40 Z" fill="#2f7d4f"/><rect x="38" y="36" width="44" height="7" rx="3.5" fill="#c8102e"/><circle class="bell" cx="86" cy="6" r="4.4" fill="#f2b544"/></g>',
            front: '<path d="M40 84 Q60 92 80 84" stroke="#2f7d4f" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="60" cy="90" r="3.6" fill="#f2b544"/>' }) +
          '<polygon class="tw" points="' + starPts(24, 50, 5, 1.4, 4, 0) + '"/></svg>';
      case 'leadgift':
        return '<svg class="dwcc-art dwcc-leadgift" viewBox="6 14 108 92" width="150" height="128" aria-hidden="true">' +
          '<path class="lead" d="M84 62 Q106 50 98 30 Q92 18 80 24 Q70 30 78 40"/><circle class="clip" cx="84" cy="62" r="3"/>' +
          '<ellipse class="col" cx="54" cy="64" rx="34" ry="14"/><ellipse class="colin" cx="54" cy="64" rx="27" ry="9"/><path class="stitch" d="M24 60 Q54 48 84 60"/>' +
          '<path class="bow" d="M30 56 Q18 44 16 54 Q18 62 30 56 Q32 42 42 46 Q42 56 30 56 Z"/>' +
          '<g class="tag"><path class="ring" d="M54 78 V84"/><path class="bone" d="M40 88 a4 4 0 1 1 4 -4 H64 a4 4 0 1 1 4 4 a4 4 0 1 1 -4 4 H44 a4 4 0 1 1 -4 -4 Z"/><text x="54" y="91">GOOD</text></g></svg>';
      case 'ballstocking':
        return '<svg class="dwcc-art dwcc-ballstock" viewBox="18 2 84 110" width="106" height="139" aria-hidden="true">' +
          '<g class="bls"><circle class="ball" cx="52" cy="26" r="9"/><path class="seam" d="M44 22 Q52 28 60 22 M44 30 Q52 24 60 30"/></g>' +
          '<g class="bls" style="animation-delay:0.4s"><circle class="ball" cx="68" cy="22" r="9"/><path class="seam" d="M60 18 Q68 24 76 18 M60 26 Q68 20 76 26"/></g>' +
          '<g class="bls" style="animation-delay:0.8s"><circle class="ball" cx="60" cy="14" r="8"/><path class="seam" d="M53 11 Q60 16 67 11 M53 17 Q60 12 67 17"/></g>' +
          '<path class="sock" d="M42 34 H78 V76 Q78 96 60 98 H40 Q26 98 26 86 Q26 74 42 72 Z"/>' +
          '<rect class="cuff" x="38" y="30" width="44" height="12" rx="4"/>' +
          '<ellipse class="pb" cx="60" cy="62" rx="6" ry="5"/><circle class="pb" cx="54" cy="55" r="2.2"/><circle class="pb" cx="58" cy="53" r="2.2"/><circle class="pb" cx="62" cy="53" r="2.2"/><circle class="pb" cx="66" cy="55" r="2.2"/></svg>';
      case 'dogsnowman':
        return '<svg class="dwcc-art dwcc-dogsnow" viewBox="18 4 84 108" width="104" height="134" aria-hidden="true">' +
          '<ellipse class="gnd" cx="60" cy="106" rx="38" ry="5"/><circle class="snow" cx="60" cy="82" r="24"/>' +
          '<circle class="btn" cx="60" cy="74" r="2.2"/><circle class="btn" cx="60" cy="84" r="2.2"/><circle class="btn" cx="60" cy="94" r="2.2"/>' +
          '<g class="hd"><ellipse class="ear l" cx="42" cy="44" rx="7" ry="15" transform="rotate(18 42 44)"/><ellipse class="ear r" cx="78" cy="44" rx="7" ry="15" transform="rotate(-18 78 44)"/>' +
          '<circle class="snow" cx="60" cy="42" r="18"/><circle class="eye" cx="53" cy="38" r="2.4"/><circle class="eye" cx="67" cy="38" r="2.4"/>' +
          '<ellipse class="nose" cx="60" cy="47" rx="4.4" ry="3.2"/><path class="tongue" d="M57.6 52 Q57.6 58 60 58 Q62.4 58 62.4 52 Z"/></g>' +
          '<path class="scarf" d="M44 60 Q60 68 76 60 L76 66 Q60 74 44 66 Z"/><path class="scarf" d="M68 66 L72 82 L64 82 L62 68 Z"/>' +
          '<path class="arm" d="M38 78 L22 66 M84 78 L100 66 M26 69 L22 62"/></svg>';
      // New chapter
      case 'wcchapterbook':
        return '<svg class="dwcc-art dwcc-wc dwcc-wcchbook" viewBox="6 20 108 84" width="150" height="117" aria-hidden="true">' +
          wc('<path d="M10 90 Q34 84 60 92 Q86 84 110 90 V98 Q86 92 60 100 Q34 92 10 98 Z" fill="#6b2760" opacity="0.85"/>' +
            '<path d="M14 40 Q36 32 60 42 V90 Q36 82 14 88 Z" fill="#fffaf0" opacity="0.98"/><path d="M106 40 Q84 32 60 42 V90 Q84 82 106 88 Z" fill="#fffaf0" opacity="0.98"/>') +
          ink('<path d="M14 40 Q36 32 60 42 V90 Q36 82 14 88 Z"/><path d="M106 40 Q84 32 60 42 V90 Q84 82 106 88 Z"/>') +
          '<path class="ln" d="M22 52 Q36 47 52 52 M22 60 Q36 55 52 60 M22 68 Q36 63 52 68 M22 76 Q36 71 46 74"/>' +
          '<text class="cn" x="83" y="58">Chapter</text><text class="cn2" x="83" y="72">Two</text>' +
          '<g class="pg"><path d="M60 42 Q78 30 100 36 V84 Q78 78 60 90 Z"/></g>' +
          '<path class="rb" d="M58 90 V104 L60 100 L62 104 V90"/></svg>';
      case 'wcdoorkey':
        return '<svg class="dwcc-art dwcc-wc dwcc-wcdkey" viewBox="10 8 100 100" width="132" height="132" aria-hidden="true">' +
          '<path class="lt" d="M54 26 L78 22 L104 108 H54 Z"/>' +
          wc('<rect x="30" y="20" width="50" height="86" fill="#8a5a3b" opacity="0.6"/><rect x="34" y="24" width="42" height="82" fill="#fff3c4" opacity="0.95"/>' +
            '<polygon points="34,24 54,30 54,104 34,106" fill="#2f6b8a" opacity="0.92"/><circle cx="49" cy="68" r="2" fill="#d4af55"/>') +
          ink('<rect x="30" y="20" width="50" height="86"/><polygon points="34,24 54,30 54,104 34,106"/>') +
          '<g class="ky">' + wc('<circle cx="94" cy="48" r="8" fill="none" stroke="#d4af55" stroke-width="4"/><path d="M94 56 V82 M94 70 H100 M94 78 H102" stroke="#d4af55" stroke-width="4" fill="none"/>') +
          '<path class="str" d="M94 40 L84 30"/>' + wc('<rect x="70" y="20" width="18" height="10" rx="2" fill="#fffaf0"/>') + ink('<rect x="70" y="20" width="18" height="10" rx="2"/>') + '<text class="kt" x="79" y="27.6">new</text></g></svg>';
      case 'wcsuitcase':
        return '<svg class="dwcc-art dwcc-wc dwcc-wcsuit" viewBox="12 14 96 92" width="128" height="123" aria-hidden="true"><g class="sc">' +
          wc('<path d="M48 40 V30 Q48 24 54 24 H66 Q72 24 72 30 V40" stroke="#6b4a33" stroke-width="4" fill="none"/>' +
            '<rect x="22" y="40" width="76" height="56" rx="6" fill="#e5654e" opacity="0.9"/><rect x="22" y="58" width="76" height="4" fill="#b84a36"/>' +
            '<circle cx="40" cy="76" r="8" fill="#f2b544" opacity="0.95"/><rect x="58" y="70" width="22" height="13" rx="2" fill="#9fd0ef" opacity="0.95" transform="rotate(-8 69 76)"/>' +
            '<polygon points="' + starPts(84, 50, 6, 2.6, 5, 0) + '" fill="#ffffff" opacity="0.9"/>' +
            '<circle cx="34" cy="100" r="4" fill="#3a3a3a"/><circle cx="86" cy="100" r="4" fill="#3a3a3a"/>') +
          ink('<rect x="22" y="40" width="76" height="56" rx="6"/><circle cx="40" cy="76" r="8"/>') + '</g>' +
          '<path class="trl" d="M10 100 H22"/><path class="trl" d="M4 94 H16" style="animation-delay:0.5s"/></svg>';
      case 'wcsproutpot':
        return '<svg class="dwcc-art dwcc-wc dwcc-wcsprout" viewBox="18 10 84 98" width="110" height="128" aria-hidden="true">' +
          '<circle class="halo" cx="60" cy="44" r="22"/>' +
          '<g class="gr">' + wc('<path d="M60 80 V40" stroke="#3d8a55" stroke-width="3" fill="none"/><ellipse cx="50" cy="44" rx="11" ry="5" fill="#7fbf7f" transform="rotate(-30 50 44)"/><ellipse cx="70" cy="38" rx="11" ry="5" fill="#4f9a62" transform="rotate(30 70 38)"/>') +
          ink('<ellipse cx="50" cy="44" rx="11" ry="5" transform="rotate(-30 50 44)"/><ellipse cx="70" cy="38" rx="11" ry="5" transform="rotate(30 70 38)"/>') + '</g>' +
          wc('<path d="M38 80 H82 L76 106 H44 Z" fill="#e0703f" opacity="0.9"/><rect x="34" y="74" width="52" height="9" fill="#c85a2f" opacity="0.95"/><ellipse cx="60" cy="76" rx="22" ry="3" fill="#6b4a33"/>') +
          ink('<path d="M38 83 L44 106 H76 L82 83"/><rect x="34" y="74" width="52" height="9"/>') + '</svg>';
      case 'wcroadahead':
        return '<svg class="dwcc-art dwcc-wc dwcc-wcroad" viewBox="6 14 108 92" width="150" height="128" aria-hidden="true">' +
          '<circle class="sun" cx="76" cy="48" r="14"/>' +
          wc('<path d="M6 64 Q30 50 54 60 Q80 48 114 58 V106 H6 Z" fill="#a9c7a0" opacity="0.9"/><path d="M6 80 Q40 66 70 76 Q94 70 114 74 V106 H6 Z" fill="#7d9a5a" opacity="0.9"/>' +
            '<path d="M40 106 Q58 90 62 80 Q66 70 74 62 L78 62 Q72 72 70 82 Q66 94 76 106 Z" fill="#efe4d3" opacity="0.98"/>') +
          ink('<path d="M6 64 Q30 50 54 60 Q80 48 114 58"/><path d="M40 106 Q58 90 62 80 Q66 70 74 62 M78 62 Q72 72 70 82 Q66 94 76 106"/>') +
          '<path class="dash" d="M58 104 Q64 92 66 82 Q68 72 76 62"/>' +
          '<path class="bird" d="M30 34 q4 -4 8 0 q4 -4 8 0"/><path class="bird" d="M44 26 q3 -3 6 0 q3 -3 6 0" style="animation-delay:0.6s"/></svg>';
      case 'movingcat':
        return '<svg class="dwcc-art dwcc-movingcat" viewBox="14 10 92 100" width="118" height="128" aria-hidden="true">' +
          '<g class="hd"><circle class="fur" cx="60" cy="58" r="16"/><polygon class="fur" points="46,52 45,36 56,46"/><polygon class="fur" points="74,52 75,36 64,46"/>' +
          '<polygon class="inr" points="48,49 48,40 54,46"/><polygon class="inr" points="72,49 72,40 66,46"/>' +
          '<ellipse class="eye" cx="54" cy="58" rx="2.8" ry="3.6"/><ellipse class="eye" cx="66" cy="58" rx="2.8" ry="3.6"/><polygon class="nose" points="58.4,63 61.6,63 60,65"/>' +
          '<path class="paw" d="M42 70 Q42 64 48 64 Q54 64 54 70 Z"/><path class="paw" d="M66 70 Q66 64 72 64 Q78 64 78 70 Z"/></g>' +
          '<polygon class="flap" points="22,70 40,58 40,70"/><polygon class="flap" points="98,70 80,58 80,70"/>' +
          '<rect class="box" x="22" y="70" width="76" height="36"/><rect class="tape" x="54" y="70" width="12" height="36"/>' +
          '<text class="lb" x="40" y="92">NEW</text><text class="lb" x="82" y="92">START</text><path class="arr" d="M76 78 L82 74 L88 78 M82 74 V84"/></svg>';
      case 'hotairrise':
        return '<svg class="dwcc-art dwcc-hotair" viewBox="18 6 84 106" width="108" height="136" aria-hidden="true">' +
          '<path class="cl" d="M20 92 Q20 84 30 84 Q32 76 42 78 Q50 74 54 82 Q62 82 62 92 Z"/><path class="cl" d="M70 34 Q70 28 78 28 Q80 22 88 24 Q96 22 98 30 Q104 30 102 36 Z"/>' +
          '<g class="up"><path class="env" d="M60 12 C82 12 88 32 84 46 C80 58 66 66 64 72 H56 C54 66 40 58 36 46 C32 32 38 12 60 12 Z"/>' +
          '<path class="st" d="M60 12 C68 24 70 50 64 72 M60 12 C52 24 50 50 56 72"/><path class="bnd" d="M38 40 Q60 48 82 40"/>' +
          '<path class="rope" d="M56 72 L54 84 M64 72 L66 84"/><rect class="bsk" x="52" y="84" width="16" height="12" rx="2"/></g></svg>';
      case 'stairsup':
        return '<svg class="dwcc-art dwcc-stairs" viewBox="10 10 100 96" width="134" height="128" aria-hidden="true">' +
          '<path class="step" d="M14 100 H34 V84 H54 V68 H74 V52 H94 V36 H106 V100 Z"/>' +
          '<path class="edge" d="M14 100 H34 V84 H54 V68 H74 V52 H94 V36 H106"/>' +
          '<rect class="pole" x="99" y="10" width="2.4" height="26"/><path class="flag" d="M101.4 11 L112 15 L101.4 20 Z"/>' +
          '<g class="climb"><circle class="dot" cx="0" cy="0" r="5"/></g></svg>';
      case 'compassrose':
        return '<svg class="dwcc-art dwcc-compass" viewBox="14 14 92 92" width="124" height="124" aria-hidden="true">' +
          '<circle class="rim" cx="60" cy="60" r="40"/><circle class="face" cx="60" cy="60" r="34"/>' +
          '<path class="tk" d="M60 28 V34 M60 86 V92 M28 60 H34 M86 60 H92"/>' +
          '<text class="ltr" x="60" y="42">N</text><text class="ltr" x="60" y="85">S</text><text class="ltr" x="80" y="63.5">E</text><text class="ltr" x="40" y="63.5">W</text>' +
          '<g class="ndl"><polygon class="n" points="60,30 66,60 54,60"/><polygon class="s" points="60,90 66,60 54,60"/></g><circle class="pin" cx="60" cy="60" r="3"/></svg>';
      // Christmas: Baby's first Christmas
      case 'wcbabystocking':
        return '<svg class="dwcc-art dwcc-wc dwcc-wcbstock" viewBox="16 4 88 104" width="112" height="132" aria-hidden="true"><g class="st">' +
          wc('<path d="M60 4 V20" stroke="#d4af55" stroke-width="1.6"/>' +
            '<path d="M46 30 H72 V70 Q72 88 56 90 H42 Q30 90 30 80 Q30 70 44 68 Z" fill="#9fd0ef" opacity="0.92"/>' +
            '<circle cx="52" cy="50" r="2" fill="#ffffff"/><circle cx="64" cy="58" r="2" fill="#ffffff"/><circle cx="54" cy="70" r="2" fill="#ffffff"/><circle cx="66" cy="42" r="2" fill="#ffffff"/>' +
            '<rect x="42" y="20" width="34" height="12" rx="3" fill="#ffffff"/>') +
          ink('<path d="M46 32 V68 Q30 70 30 80 Q30 90 42 90 H56 Q72 88 72 70 V32"/><rect x="42" y="20" width="34" height="12" rx="3"/>') +
          '<text class="nt" x="59" y="28.6">Baby\'s 1st</text></g>' +
          '<polygon class="twk" points="' + starPts(90, 36, 5, 1.6, 4, 0) + '"/><polygon class="twk" points="' + starPts(26, 50, 3.6, 1.1, 4, 0) + '" style="animation-delay:1s"/></svg>';
      case 'wcbabymobile':
        h = '<svg class="dwcc-art dwcc-wc dwcc-wcmobile" viewBox="10 2 100 104" width="134" height="139" aria-hidden="true">' +
          '<path class="thr" d="M60 2 V18"/><g class="spin"><path class="bar" d="M24 20 Q60 14 96 20"/>';
        [[26, 46, 'star', '#f2c14e'], [48, 58, 'moon', '#b38ad9'], [72, 52, 'heart', '#f4a7c0'], [94, 44, 'star', '#9fd0ef']].forEach(function (o, k) {
          var x = o[0], y = o[1], sh;
          if (o[2] === 'star') sh = '<polygon points="' + starPts(x, y, 9, 4, 5, 0) + '" fill="' + o[3] + '" opacity="0.95"/>';
          else if (o[2] === 'moon') sh = '<path d="M' + (x + 4) + ' ' + (y - 10) + ' A10 10 0 1 0 ' + (x + 4) + ' ' + (y + 10) + ' A13 13 0 0 1 ' + (x + 4) + ' ' + (y - 10) + ' Z" fill="' + o[3] + '" opacity="0.95"/>';
          else sh = '<path d="' + heartPath(x, y, 8) + '" fill="' + o[3] + '" opacity="0.95"/>';
          h += '<g class="dg" style="transform-origin:' + x + 'px 20px;animation-delay:-' + (k * 0.5) + 's"><path class="thr" d="M' + x + ' 19 V' + (y - 9) + '"/>' + wc(sh) + '</g>';
        });
        return h + '</g></svg>';
      case 'wcrockinghorse':
        return '<svg class="dwcc-art dwcc-wc dwcc-wcrock" viewBox="8 14 104 92" width="142" height="126" aria-hidden="true"><g class="rk">' +
          wc('<path d="M14 92 Q60 110 106 92" stroke="#8a3b2a" stroke-width="5" fill="none"/><path d="M34 74 L28 96 M46 76 L42 99 M78 76 L80 99 M88 74 L94 96" stroke="#c8955f" stroke-width="4"/>' +
            '<ellipse cx="62" cy="68" rx="30" ry="12" fill="#f4ede4" opacity="0.98"/><path d="M84 62 Q96 52 92 36 L84 30 Q78 40 80 52 Z" fill="#f4ede4"/>' +
            '<path d="M92 36 Q100 36 102 42 Q100 48 92 46 Z" fill="#f4ede4"/><path d="M86 28 Q76 36 78 52" stroke="#c8102e" stroke-width="5" fill="none"/>' +
            '<path d="M32 66 Q20 66 22 80" stroke="#c8102e" stroke-width="5" fill="none"/><rect x="52" y="54" width="18" height="10" rx="3" fill="#2f7d4f"/>') +
          ink('<ellipse cx="62" cy="68" rx="30" ry="12"/><path d="M84 62 Q96 52 92 36 Q100 36 102 42 Q100 48 92 46"/><path d="M14 92 Q60 110 106 92"/><circle class="dot" cx="94" cy="40" r="1.4"/>') + '</g>' +
          '<polygon class="twk" points="' + starPts(24, 36, 4.6, 1.4, 4, 0) + '"/></svg>';
      case 'wcbabybauble':
        return '<svg class="dwcc-art dwcc-wc dwcc-wcbbaub" viewBox="18 0 84 110" width="108" height="141" aria-hidden="true"><g class="sw">' +
          wc('<path d="M60 0 V24" stroke="#d4af55" stroke-width="1.4"/><rect x="53" y="22" width="14" height="9" rx="1.6" fill="#d4af55"/>' +
            '<circle cx="60" cy="66" r="34" fill="#f4a7c0" opacity="0.9"/><path d="M28 58 Q60 50 92 58 M28 76 Q60 84 92 76" stroke="#ffffff" stroke-width="2" fill="none" opacity="0.8"/>') +
          ink('<circle cx="60" cy="66" r="34"/>') +
          '<text class="t1" x="60" y="62">Baby\'s First</text><text class="t2" x="60" y="74">Christmas</text><text class="t3" x="60" y="86">2026</text>' +
          '<path class="gl" d="M40 46 Q36 54 38 60"/></g></svg>';
      case 'wcbabybooties':
        return '<svg class="dwcc-art dwcc-wc dwcc-wcboot" viewBox="10 22 100 80" width="140" height="112" aria-hidden="true">' +
          '<g class="b1">' + wc('<path d="M24 50 H48 V74 Q62 74 62 86 Q62 94 50 94 H28 Q20 94 20 84 V54 Q20 50 24 50 Z" fill="#ffffff" opacity="0.98"/><rect x="20" y="44" width="30" height="10" rx="3" fill="#c8102e" opacity="0.88"/>' +
            '<path d="M26 60 H44 M26 66 H44" stroke="#e7a9bf" stroke-width="1.6"/>') + ink('<path d="M24 50 H48 V74 Q62 74 62 86 Q62 94 50 94 H28 Q20 94 20 84 V54 Q20 50 24 50 Z"/><rect x="20" y="44" width="30" height="10" rx="3"/>') + '</g>' +
          '<g class="b2">' + wc('<path d="M66 46 H90 V70 Q104 70 104 82 Q104 90 92 90 H70 Q62 90 62 80 V50 Q62 46 66 46 Z" fill="#ffffff" opacity="0.98"/><rect x="62" y="40" width="30" height="10" rx="3" fill="#2f7d4f" opacity="0.88"/>' +
            '<path d="M68 56 H86 M68 62 H86" stroke="#9fd0ef" stroke-width="1.6"/>') + ink('<path d="M66 46 H90 V70 Q104 70 104 82 Q104 90 92 90 H70 Q62 90 62 80 V50 Q62 46 66 46 Z"/><rect x="62" y="40" width="30" height="10" rx="3"/>') + '</g>' +
          wc('<path d="M56 40 Q46 28 42 34 Q44 42 56 40 Q66 28 70 34 Q68 42 56 40 Z" fill="#d4af55"/>') + '<path class="rise" d="' + heartPath(96, 32, 5) + '"/></svg>';
      case 'rattlecat':
        return '<svg class="dwcc-art dwcc-pet dwcc-rattlecat" viewBox="14 12 92 114" width="118" height="146" aria-hidden="true">' +
          catFront({ fur: '#f2c79a', dark: '#d9a06a', cream: '#fff4e6', eye: '#5d9b5a', ear: '#f0a8a0', whisker: '#ffffff', paw: '#fff4e6', tail: '#e0a873', marks: true,
            top: '<path d="M40 42 Q40 24 60 22 Q80 24 80 42 Z" fill="#9fd0ef"/><rect x="38" y="38" width="44" height="6" rx="3" fill="#ffffff"/><circle cx="60" cy="20" r="4" fill="#ffffff"/>',
            front: '<g class="rt"><path d="M70 112 L80 92" stroke="#f4a7c0" stroke-width="4" stroke-linecap="round"/><circle cx="83" cy="86" r="8" fill="#f2c14e"/><circle cx="83" cy="86" r="3" fill="#ffffff"/></g>' }) +
          '<polygon class="tw" points="' + starPts(26, 40, 5, 1.4, 4, 0) + '"/></svg>';
      case 'bibpup':
        return '<svg class="dwcc-art dwcc-pet dwcc-bibpup" viewBox="14 12 92 114" width="118" height="146" aria-hidden="true">' +
          dogFront({ fur: '#c9c3bd', ear: '#8a807a', muzzle: '#f4efe9', chest: '#f4efe9', paw: '#f4efe9', tail: '#c9c3bd',
            patch: '<ellipse cx="51" cy="51" rx="7" ry="8" fill="#8a807a"/>',
            front: '<path d="M42 80 Q60 88 78 80 L74 104 Q60 110 46 104 Z" fill="#ffffff" stroke="#9fd0ef" stroke-width="2"/>' +
              '<text x="60" y="96" class="bt">guard</text><path d="M48 82 Q60 76 72 82" stroke="#9fd0ef" stroke-width="3" fill="none"/>' }) +
          '<polygon class="tw" points="' + starPts(96, 44, 4.4, 1.3, 4, 0) + '"/></svg>';
      case 'pram':
        return '<svg class="dwcc-art dwcc-pram" viewBox="10 14 100 92" width="134" height="123" aria-hidden="true"><g class="rk">' +
          '<path class="hood" d="M30 62 Q30 28 62 28 L62 62 Z"/><path class="body" d="M24 62 H92 Q92 84 70 86 H40 Q24 84 24 62 Z"/>' +
          '<path class="trim" d="M24 62 H92"/><path class="hb" d="M92 62 L100 40 H108"/>' +
          '<circle class="wh" cx="40" cy="96" r="8"/><circle class="wh" cx="78" cy="96" r="8"/><circle class="hub" cx="40" cy="96" r="2"/><circle class="hub" cx="78" cy="96" r="2"/>' +
          '<path class="stars" d="' + heartPath(60, 74, 5) + '"/></g><polygon class="star" points="' + starPts(84, 26, 7, 3, 5, 0) + '"/></svg>';
      case 'santateddy':
        return '<svg class="dwcc-art dwcc-steddy" viewBox="18 4 84 108" width="106" height="136" aria-hidden="true"><g class="bd">' +
          '<circle class="ear" cx="42" cy="40" r="9"/><circle class="ear" cx="78" cy="40" r="9"/><circle class="earin" cx="42" cy="40" r="4.4"/><circle class="earin" cx="78" cy="40" r="4.4"/>' +
          '<ellipse class="fur" cx="60" cy="88" rx="24" ry="20"/><ellipse class="belly" cx="60" cy="92" rx="13" ry="12"/>' +
          '<ellipse class="fur" cx="38" cy="104" rx="9" ry="7"/><ellipse class="fur" cx="82" cy="104" rx="9" ry="7"/><ellipse class="fur" cx="36" cy="80" rx="7" ry="10" transform="rotate(30 36 80)"/><ellipse class="fur" cx="84" cy="80" rx="7" ry="10" transform="rotate(-30 84 80)"/>' +
          '<circle class="fur" cx="60" cy="54" r="20"/><ellipse class="belly" cx="60" cy="61" rx="9" ry="7"/><ellipse class="nose" cx="60" cy="58" rx="3.4" ry="2.4"/>' +
          '<circle class="eye" cx="52" cy="50" r="2.2"/><circle class="eye" cx="68" cy="50" r="2.2"/><path class="mo" d="M60 60.4 V63 M56 64 Q60 66 64 64"/>' +
          '<g class="hat"><path class="red" d="M40 40 Q46 10 80 6 Q70 22 80 40 Z"/><rect class="trim" x="38" y="36" width="44" height="8" rx="4"/><circle class="trim" cx="80" cy="6" r="4.4"/></g></g></svg>';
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
    '.dwcc-wcsnowman .sway{transform-origin:60px 118px;animation:dwcc-sway 3s ease-in-out infinite alternate;}',
    '.dwcc-wcsnowman .arm{transform-origin:76px 62px;animation:dwcc-wave 1s ease-in-out infinite alternate;}',
    '.dwcc-wcsled .glide{animation:dwcc-drift 2.4s ease-in-out infinite alternate;}',
    '.dwcc-wcbeanie .wig{transform-origin:60px 98px;animation:dwcc-sway 2.6s ease-in-out infinite alternate;}',
    '.dwcc-wcbeanie .pom{transform-origin:60px 40px;animation:dwcc-wobble 0.9s ease-in-out infinite alternate;}',
    '.dwcc-wclantern .sway{transform-origin:60px 8px;animation:dwcc-sway 3.4s ease-in-out infinite alternate;}',
    '.dwcc-wclantern .halo{fill:#ffd166;animation:dwcc-halo 2.6s ease-in-out infinite;transform-origin:60px 72px;}',
    '.dwcc-wcfox .breathe{transform-origin:66px 100px;animation:dwcc-breath 3.6s ease-in-out infinite;}',
    '.dwcc-swipecat .shelf{fill:var(--a2);}',
    '.dwcc-swipecat .paw{transform-origin:76px 98px;animation:dwcc-swipe 3s ease-in-out infinite;}',
    '.dwcc-swipecat .drop{animation:dwcc-bfall 3s ease-in infinite;}',
    '@keyframes dwcc-swipe{0%,30%,100%{transform:rotate(0deg);}40%{transform:rotate(-8deg);}48%{transform:rotate(6deg);}58%{transform:rotate(0deg);}}',
    '@keyframes dwcc-bfall{0%,46%{transform:translate(0,0) rotate(0deg);opacity:1;}80%{transform:translate(8px,46px) rotate(120deg);opacity:1;}90%,100%{transform:translate(8px,46px) rotate(120deg);opacity:0;}}',
    '.dwcc-pet .pad{transform-origin:60px 98px;animation:dwcc-wobble 0.5s ease-in-out infinite alternate;}',
    '.dwcc-snowballs .ball{fill:#ffffff;}.dwcc-snowballs .shade{fill:#d6e2ec;}.dwcc-snowballs .drift{fill:#eef3f7;opacity:0.9;}',
    '.dwcc-snowballs .throw{opacity:0;animation:dwcc-throw 2.7s ease-out infinite;}',
    '.dwcc-snowballs .splat circle{fill:#ffffff;opacity:0;animation:dwcc-snippop 2.7s ease-out infinite;transform-box:fill-box;transform-origin:center;}',
    '@keyframes dwcc-throw{0%{transform:translate(0,0);opacity:0;}8%{opacity:1;}45%{transform:translate(88px,-38px);opacity:1;}50%,100%{transform:translate(90px,-38px) scale(0.3);opacity:0;}}',
    '.dwcc-sprouts .plate{fill:#ffffff;stroke:#cfc6b8;stroke-width:1.4;}.dwcc-sprouts .plate-in{fill:none;stroke:#e5e0d8;stroke-width:1.2;}',
    '.dwcc-sprouts .fork{fill:none;stroke:#9aa3ab;stroke-width:3;stroke-linecap:round;}',
    '.dwcc-sprouts .sprout{fill:#6a9e3f;}.dwcc-sprouts .vein{fill:none;stroke:#a9d07a;stroke-width:1.2;}',
    '.dwcc-sprouts .roll{animation:dwcc-roll 3.2s ease-in-out infinite;}',
    '@keyframes dwcc-roll{0%,30%{transform:translate(68px,70px) rotate(0deg);}70%,100%{transform:translate(104px,100px) rotate(320deg);opacity:1;}}',
    '.dwcc-hjumper .hang{transform-origin:66px 6px;animation:dwcc-swing 2.6s ease-in-out infinite alternate;}',
    '.dwcc-hjumper .hook,.dwcc-hjumper .hanger{fill:none;stroke:#9a8f88;stroke-width:2.4;stroke-linejoin:round;}',
    '.dwcc-hjumper .body{fill:#2f7d4f;}.dwcc-hjumper .band,.dwcc-hjumper .zig{fill:none;stroke:#ffffff;stroke-width:2.4;}',
    '.dwcc-hjumper .head{fill:#a6714a;}.dwcc-hjumper .antler{fill:none;stroke:#f2c14e;stroke-width:2.6;stroke-linecap:round;}',
    '.dwcc-hjumper .eye{fill:#2b2b2b;}.dwcc-hjumper .nose{fill:#e5414f;transform-box:fill-box;transform-origin:center;animation:dwcc-noseglow 1.6s ease-in-out infinite;}',
    '.dwcc-wcmistle .hang{transform-origin:60px 0px;animation:dwcc-swing 3.2s ease-in-out infinite alternate;}',
    '.dwcc-wcbells .ring.l{animation:dwcc-wobble 1.4s ease-in-out infinite alternate;}.dwcc-wcbells .ring.r{animation:dwcc-wobble 1.4s ease-in-out infinite alternate-reverse;}',
    '.dwcc-wcskates .sk.a{animation:dwcc-sway 2.4s ease-in-out infinite alternate;}.dwcc-wcskates .sk.b{animation:dwcc-sway 2.4s ease-in-out infinite alternate-reverse;}',
    '.dwcc-wcgifts .hop{transform-origin:60px 48px;animation:dwcc-toss 2.6s ease-in-out infinite;}',
    '.dwcc-wchell .sway{transform-origin:60px 110px;animation:dwcc-sway 4s ease-in-out infinite alternate;}',
    '.dwcc-mulled .steam{fill:none;stroke:var(--a3);stroke-width:3;stroke-linecap:round;opacity:0;animation:dwcc-steam 3s ease-out infinite;}',
    '.dwcc-mulled .glass{fill:rgba(255,255,255,0.22);stroke:#ffffff;stroke-width:2;}.dwcc-mulled .handle{fill:none;stroke:#ffffff;stroke-width:5;stroke-opacity:0.6;}',
    '.dwcc-mulled .wine{fill:#8b1e3f;}.dwcc-mulled .gleam{stroke:#ffffff;stroke-width:3;stroke-linecap:round;opacity:0.35;}',
    '.dwcc-mulled .rind{fill:#e08a00;}.dwcc-mulled .flesh{fill:#f2a541;}.dwcc-mulled .seg{stroke:#fde6cf;stroke-width:1;}',
    '.dwcc-mulled .slice{transform-origin:78px 44px;animation:dwcc-wobble 2s ease-in-out infinite alternate;}',
    '.dwcc-mulled .stick{fill:#8a5a3b;}.dwcc-mulled .anise{fill:#5a3a22;transform-origin:60px 52px;animation:dwcc-spin 10s linear infinite;}',
    '.dwcc-light .dwcc-mulled .glass{stroke:var(--a2);fill:rgba(255,255,255,0.6);}.dwcc-light .dwcc-mulled .handle{stroke:var(--a2);}',
    '.dwcc-diary .pages{fill:#fffaf2;stroke:#e5d9cc;stroke-width:1;}.dwcc-diary .cover{fill:var(--a2);}.dwcc-diary .spine{fill:var(--a1);}',
    '.dwcc-diary .deco{fill:none;stroke:#ffffff;stroke-width:1.2;stroke-dasharray:3 3;opacity:0.7;}',
    '.dwcc-diary .heart{fill:#e0b64a;transform-origin:64px 72px;animation:dwcc-beat 2.2s ease-in-out infinite;}',
    '.dwcc-diary .strap{fill:none;stroke:var(--a1);stroke-width:5;}.dwcc-diary .lock{fill:#e0b64a;}.dwcc-diary .shack{fill:none;stroke:#e0b64a;stroke-width:2;}',
    '.dwcc-ghouse .chim{fill:#a8652e;}.dwcc-ghouse .wall{fill:#c47a3d;}.dwcc-ghouse .roof{fill:#a8652e;}.dwcc-ghouse .icing{fill:#ffffff;}',
    '.dwcc-ghouse .win{fill:#ffd166;animation:dwcc-gleam 2.2s ease-in-out infinite;}.dwcc-ghouse .frame{stroke:#ffffff;stroke-width:1.6;}',
    '.dwcc-ghouse .door{fill:#7a3b1e;}.dwcc-ghouse .knob{fill:#f2c14e;}.dwcc-ghouse .snow{fill:#ffffff;}',
    '.dwcc-ghouse .c0{fill:#d7263d;}.dwcc-ghouse .c1{fill:#2f7d4f;}.dwcc-ghouse .c2{fill:#f08aa0;}',
    '.dwcc-ghouse .smoke{fill:#c9cfd6;opacity:0;transform-box:fill-box;transform-origin:center;animation:dwcc-chimney 2.1s ease-out infinite;}',
    '@keyframes dwcc-chimney{0%{transform:translate(0,0) scale(0.6);opacity:0.7;}100%{transform:translate(6px,-14px) scale(1.5);opacity:0;}}',
    '.dwcc-light .dwcc-ghouse .snow{fill:var(--a4);}',
    '.dwcc-wcpenguin .waddle{transform-origin:60px 110px;animation:dwcc-wobble 0.9s ease-in-out infinite alternate;}',
    '.dwcc-wctrain .bob{animation:dwcc-bob 0.5s ease-in-out infinite alternate;}',
    '.dwcc-wctrain .puff{fill:#c9cfd6;opacity:0;transform-box:fill-box;transform-origin:center;animation:dwcc-chimney 1.8s ease-out infinite;}',
    '.dwcc-wctrain .tstar{fill:#f2c14e;transform-box:fill-box;transform-origin:center;animation:dwcc-twinkle 2s ease-in-out infinite;}',
    '.dwcc-wcdrum .stick.l{transform-origin:60px 46px;animation:dwcc-tapl 0.8s ease-in-out infinite;}.dwcc-wcdrum .stick.r{transform-origin:60px 46px;animation:dwcc-tapr 0.8s ease-in-out infinite;}',
    '@keyframes dwcc-tapl{0%,50%,100%{transform:rotate(0deg);}25%{transform:rotate(-10deg) translateY(-4px);}}',
    '@keyframes dwcc-tapr{0%,50%,100%{transform:rotate(0deg);}75%{transform:rotate(10deg) translateY(-4px);}}',
    '.dwcc-wcstar .glowup{transform-origin:60px 62px;animation:dwcc-breathe 2.6s ease-in-out infinite alternate;}',
    '.dwcc-wcstar .tw,.dwcc-sleigh .tw,.dwcc-wandcat .tw{fill:var(--a3);transform-box:fill-box;transform-origin:center;animation:dwcc-twinkle 2.4s ease-in-out infinite;}',
    '.dwcc-dark .dwcc-wcstar .tw,.dwcc-dark .dwcc-sleigh .tw,.dwcc-dark .dwcc-wandcat .tw{fill:#ffffff;}',
    '.dwcc-wcpolar .tilt,.dwcc-wcowl .tilt,.dwcc-wcteddy .tilt{transform-origin:60px 100px;animation:dwcc-tilt 4s ease-in-out infinite;}',
    '.dwcc-pet .bell{transform-origin:100px 20px;animation:dwcc-wobble 0.6s ease-in-out infinite alternate;}',
    '.dwcc-robot .bob{animation:dwcc-bob 1.4s ease-in-out infinite alternate;}',
    '.dwcc-robot .ant{stroke:#7f97ab;stroke-width:2.4;}.dwcc-robot .led{fill:#e5414f;animation:dwcc-gleam 1s ease-in-out infinite;}',
    '.dwcc-robot .head,.dwcc-robot .limb{fill:#9fb3c4;}.dwcc-robot .body{fill:#7f97ab;}.dwcc-robot .neck,.dwcc-robot .foot{fill:#5d6f80;}',
    '.dwcc-robot .eye{fill:#4cc9f0;transform-box:fill-box;transform-origin:center;animation:dwcc-blink 3.6s ease-in-out infinite;}',
    '.dwcc-robot .grille{fill:none;stroke:#5d6f80;stroke-width:1.6;}.dwcc-robot .panel{fill:#dbe5ee;}',
    '.dwcc-robot .heart{fill:#e5414f;transform-origin:60px 77px;animation:dwcc-beat 1.6s ease-in-out infinite;}',
    '.dwcc-robot .bow{fill:#2f7d4f;}',
    '.dwcc-robot .arm.r{transform-origin:93px 64px;animation:dwcc-wave 0.8s ease-in-out infinite alternate;}',
    '.dwcc-dino .bob{animation:dwcc-bob 1.2s ease-in-out infinite alternate;}',
    '.dwcc-dino .skin{fill:#4caf6a;}.dwcc-dino .belly{fill:#a5d6a7;}.dwcc-dino .plate{fill:#2e7d4b;}',
    '.dwcc-dino .arm{fill:none;stroke:#4caf6a;stroke-width:5;stroke-linecap:round;}',
    '.dwcc-dino .eyew{fill:#ffffff;}.dwcc-dino .eyep{fill:#1d120a;}.dwcc-dino .smile{fill:none;stroke:#1d4d2c;stroke-width:2;stroke-linecap:round;}.dwcc-dino .nostril{fill:#1d4d2c;}',
    '.dwcc-dino .topstar{fill:#f2c14e;transform-origin:76px 24px;animation:dwcc-pulse 2.4s ease-in-out infinite;}',
    '.dwcc-dino .orn{transform-box:fill-box;transform-origin:center;animation:dwcc-twinkle 2s ease-in-out infinite;}.dwcc-dino .c0{fill:#d7263d;}.dwcc-dino .c1{fill:#f2c14e;}.dwcc-dino .c2{fill:#2f86c4;}',
    '.dwcc-advent .board{fill:#b3182f;}.dwcc-advent .door{fill:#f4e6cf;stroke:#d4af55;stroke-width:0.8;}',
    '.dwcc-advent .num{fill:#7a1023;font-family:"Libre Bodoni",Georgia,serif;font-size:7px;text-anchor:middle;}.dwcc-advent .num.big{font-size:11px;font-weight:700;}',
    '.dwcc-advent .behind{fill:#5e0c1b;}.dwcc-advent .prize{fill:#f2c14e;}',
    '.dwcc-advent .flap{transform-origin:44px 94px;animation:dwcc-advent 4s ease-in-out infinite;}',
    '@keyframes dwcc-advent{0%,25%,100%{transform:scaleX(1);}45%,80%{transform:scaleX(0.08);}}',
    '.dwcc-advent .holly{fill:#2f7d4f;}.dwcc-advent .berry{fill:#d7263d;}',
    '.dwcc-wcballoon .float{animation:dwcc-bob 2.4s ease-in-out infinite alternate;}',
    '.dwcc-wcwreath .ring{transform-origin:60px 60px;animation:dwcc-breathe 4s ease-in-out infinite alternate;}',
    '.dwcc-wcflakes .turn.a{animation:dwcc-spin 24s linear infinite;}.dwcc-wcflakes .turn.b{animation:dwcc-spin 16s linear infinite reverse;}.dwcc-wcflakes .turn.c{animation:dwcc-spin 20s linear infinite;}',
    '.dwcc-wandcat .wstar{fill:#f2c14e;transform-box:fill-box;transform-origin:center;animation:dwcc-pulse 1.8s ease-in-out infinite;}',
    '.dwcc-snowpup .flake{fill:#9cc5e0;animation:dwcc-flakeland 3.6s ease-in infinite;}',
    '@keyframes dwcc-flakeland{0%{transform:translate(-14px,-52px) rotate(0deg);opacity:0;}15%{opacity:1;}60%{transform:translate(0,0) rotate(120deg);opacity:1;}80%,100%{transform:translate(0,0) rotate(120deg);opacity:0;}}',
    '.dwcc-musicbox .lid{fill:#d98aa8;}.dwcc-musicbox .lidin{fill:#f6e1e6;}.dwcc-musicbox .box{fill:#e7a9bf;}',
    '.dwcc-musicbox .trim{stroke:#d4af55;stroke-width:2.4;}.dwcc-musicbox .key{fill:#d4af55;}.dwcc-musicbox .stage{fill:#d4af55;}',
    '.dwcc-musicbox .dancer{fill:#4a2235;transform-origin:60px 60px;animation:dwcc-spinx 1.6s ease-in-out infinite;}.dwcc-musicbox .limb{fill:none;stroke:#4a2235;stroke-width:2;stroke-linecap:round;}',
    '@keyframes dwcc-spinx{0%,100%{transform:scaleX(1);}50%{transform:scaleX(-1);}}',
    '.dwcc-musicbox .note{fill:var(--a2);stroke:var(--a2);stroke-width:1.6;opacity:0;animation:dwcc-note 2.4s ease-out infinite;}.dwcc-musicbox .note path{fill:none;}',
    '.dwcc-cookies .glass{fill:rgba(255,255,255,0.35);stroke:#cfd8de;stroke-width:1.6;}.dwcc-cookies .milk{fill:#ffffff;}',
    '.dwcc-cookies .plate{fill:#ffffff;stroke:#cfc6b8;stroke-width:1.4;}.dwcc-cookies .plate-in{fill:none;stroke:#e5e0d8;stroke-width:1.2;}',
    '.dwcc-cookies .round{fill:#c98a4b;}.dwcc-cookies .chip{fill:#4a2c1a;}.dwcc-cookies .tree{fill:#5f9e5c;}',
    '.dwcc-cookies .star{fill:#e0a35f;}.dwcc-cookies .ice{fill:none;stroke:#ffffff;stroke-width:1.6;}',
    '.dwcc-cookies .wig{transform-origin:38px 72px;animation:dwcc-wobble 1.6s ease-in-out infinite alternate;}',
    '.dwcc-cookies .spr{transform-box:fill-box;transform-origin:center;animation:dwcc-twinkle 2s ease-in-out infinite;}.dwcc-cookies .c0{fill:#d7263d;}.dwcc-cookies .c1{fill:#f2c14e;}.dwcc-cookies .c2{fill:#ffffff;}',
    '.dwcc-sleigh .moon{fill:#f6e3a8;}.dwcc-sleigh .crater{fill:#efd68e;}',
    '.dwcc-sleigh .sil{fill:var(--a1);}.dwcc-sleigh .rein,.dwcc-sleigh .leg{fill:none;stroke:var(--a1);stroke-width:1.5;stroke-linecap:round;}',
    '.dwcc-sleigh .fly{animation:dwcc-sleighfly 6s linear infinite;}',
    '@keyframes dwcc-sleighfly{0%{transform:translate(-70px,18px);}50%{transform:translate(20px,-4px);}100%{transform:translate(110px,-18px);}}',
    '.dwcc-wcmitts .sk.a{animation:dwcc-sway 2.2s ease-in-out infinite alternate;}.dwcc-wcmitts .sk.b{animation:dwcc-sway 2.2s ease-in-out infinite alternate-reverse;}',
    '.dwcc-wcdeer .tilt,.dwcc-wcbunny .tilt{transform-origin:60px 104px;animation:dwcc-tilt 4s ease-in-out infinite;}',
    '.dwcc-wccanes .sway{transform-origin:60px 104px;animation:dwcc-sway 3s ease-in-out infinite alternate;}',
    '.dwcc-wcptree .bb{transform-box:fill-box;transform-origin:center;animation:dwcc-twinkle 2.2s ease-in-out infinite;}.dwcc-wcptree .p{fill:#e08aa0;}.dwcc-wcptree .g{fill:#f2c14e;}.dwcc-wcptree .l{fill:#9b7ad8;}',
    '.dwcc-wcptree .topstar,.dwcc-blocks .topstar{fill:#f2c14e;transform-box:fill-box;transform-origin:center;animation:dwcc-pulse 2.4s ease-in-out infinite;}',
    '.dwcc-pet .pompom{transform-origin:60px 24px;animation:dwcc-wobble 0.8s ease-in-out infinite alternate;}',
    '.dwcc-pet .tinsel{fill:none;stroke:#f08aa0;stroke-width:5;stroke-linecap:round;}',
    '.dwcc-pet .tinsel2{fill:none;stroke:#ffffff;stroke-width:5;stroke-dasharray:1 5;stroke-linecap:round;animation:dwcc-dash 1s linear infinite;}',
    '.dwcc-carousel .cap{fill:#d7263d;}.dwcc-carousel .stripe{stroke:#ffffff;stroke-width:5;}.dwcc-carousel .valance{fill:#f2c14e;}',
    '.dwcc-carousel .flag{fill:#f2c14e;}.dwcc-carousel .base{fill:var(--a2);}.dwcc-carousel .pole{stroke:#d4af55;stroke-width:2.4;}',
    '.dwcc-carousel .horse{fill:#ffffff;stroke:#c9bcae;stroke-width:0.8;animation:dwcc-carhorse 1.4s ease-in-out infinite alternate;}',
    '.dwcc-carousel .horse .legs{fill:none;stroke:#ffffff;stroke-width:2.6;stroke-linecap:round;}.dwcc-carousel .horse .mane{fill:none;stroke:#e08aa0;stroke-width:3;stroke-linecap:round;}',
    '.dwcc-carousel .saddle{fill:#e08aa0;stroke:none;}',
    '@keyframes dwcc-carhorse{from{transform:translateY(-7px);}to{transform:translateY(7px);}}',
    '.dwcc-wish .tw,.dwcc-sangel .tw{fill:#ffffff;transform-box:fill-box;transform-origin:center;animation:dwcc-twinkle 2.4s ease-in-out infinite;}',
    '.dwcc-light .dwcc-wish .tw,.dwcc-light .dwcc-sangel .tw{fill:var(--a3);}',
    '.dwcc-wish .shoot{animation:dwcc-shoot 3.6s ease-in infinite;}.dwcc-wish .star{fill:#f2c14e;}',
    '.dwcc-wish .trail{fill:none;stroke:#f2c14e;stroke-width:3;stroke-linecap:round;opacity:0.55;stroke-dasharray:4 6;}.dwcc-wish .trail.t2{stroke:#ffffff;stroke-width:1.6;opacity:0.4;}',
    '@keyframes dwcc-shoot{0%{transform:translate(-40px,30px);opacity:0;}15%{opacity:1;}70%{transform:translate(10px,-6px);opacity:1;}100%{transform:translate(24px,-16px);opacity:0;}}',
    '.dwcc-sangel .snow{fill:#ffffff;}.dwcc-sangel .print{fill:#c9ddeb;animation:dwcc-gleam 3s ease-in-out infinite;}',
    '.dwcc-sangel .halo{fill:none;stroke:#f2c14e;stroke-width:3;stroke-linecap:round;animation:dwcc-gleam 2s ease-in-out infinite;}',
    '.dwcc-wcigloo .doorglow{fill:#ffd166;animation:dwcc-halo 2.4s ease-in-out infinite;transform-origin:86px 86px;}',
    '.dwcc-wccones .sway{transform-origin:60px 100px;animation:dwcc-sway 3.4s ease-in-out infinite alternate;}',
    '.dwcc-wchedge .sniff{transform-origin:54px 100px;animation:dwcc-breath 2.4s ease-in-out infinite;}',
    '.dwcc-wcplane .bob{animation:dwcc-bob 1.2s ease-in-out infinite alternate;}',
    '.dwcc-wcplane .prop{fill:#6b6b6b;opacity:0.7;transform-box:fill-box;transform-origin:center;animation:dwcc-propspin 0.18s linear infinite;}',
    '@keyframes dwcc-propspin{0%,100%{transform:scaleY(1);}50%{transform:scaleY(0.15);}}',
    '.dwcc-wcaurora .lights{animation:dwcc-drift 5s ease-in-out infinite alternate;}',
    '.dwcc-wcaurora .st{fill:#ffffff;animation:dwcc-gleam 2.4s ease-in-out infinite;}.dwcc-light .dwcc-wcaurora .st{fill:var(--a3);}',
    '.dwcc-pet .led{animation:dwcc-gleam 1s ease-in-out infinite;}',
    '.dwcc-boxer .ball{animation:dwcc-ballbounce 0.9s ease-in infinite alternate;}',
    '@keyframes dwcc-ballbounce{from{transform:translateY(-14px);}to{transform:translateY(0);}}',
    '.dwcc-skate .roll{animation:dwcc-drift 2s ease-in-out infinite alternate;}',
    '.dwcc-skate .deck{fill:#ffffff;stroke:#d7263d;stroke-width:1.4;}.dwcc-skate .stripes{stroke:#d7263d;stroke-width:4;}',
    '.dwcc-skate .truck{fill:#9aa3ab;}.dwcc-skate .wheel circle{fill:#2f7d4f;}.dwcc-skate .wheel path{stroke:#ffffff;stroke-width:1.6;}',
    '.dwcc-skate .wheel{animation:dwcc-spin 0.8s linear infinite;}.dwcc-skate .bow{fill:#f2c14e;}',
    '.dwcc-blocks .c0{fill:#d7263d;}.dwcc-blocks .c1{fill:#2f7d4f;}.dwcc-blocks .c2{fill:#2f86c4;}.dwcc-blocks .c3{fill:#e08a00;}',
    '.dwcc-blocks .inner{fill:none;stroke:#ffffff;stroke-width:1.4;opacity:0.7;}',
    '.dwcc-blocks .lt{fill:#ffffff;font-family:"Libre Bodoni",Georgia,serif;font-weight:700;font-size:16px;text-anchor:middle;}',
    '.dwcc-blocks .blk{animation:dwcc-hopblk 1.6s ease-in-out infinite;}@keyframes dwcc-hopblk{0%,40%,100%{transform:translateY(0);}20%{transform:translateY(-6px);}}',
    '.dwcc-yeti .bob{animation:dwcc-bob 1.4s ease-in-out infinite alternate;}',
    '.dwcc-yeti .fur{fill:#f4f7fa;stroke:#c9d6e2;stroke-width:1.2;}.dwcc-yeti .horn{fill:#b8c2cc;}',
    '.dwcc-yeti .face{fill:#9cc5e0;}.dwcc-yeti .eye{fill:#1c3a52;}.dwcc-yeti .mouth{fill:#1c3a52;}.dwcc-yeti .tooth{fill:#ffffff;}',
    '.dwcc-yeti .belly{fill:none;stroke:#c9d6e2;stroke-width:1.6;stroke-linecap:round;}',
    '.dwcc-yeti .arm{transform-origin:84px 58px;animation:dwcc-wave 0.8s ease-in-out infinite alternate;}',
    '.dwcc-wcstable .halo{fill:#ffd166;transform-origin:60px 24px;animation:dwcc-halo 2.6s ease-in-out infinite;}',
    '.dwcc-wclamb .tilt{transform-origin:60px 110px;animation:dwcc-tilt 4s ease-in-out infinite;}',
    '.dwcc-wccamel .walk{animation:dwcc-bob 0.9s ease-in-out infinite alternate;}',
    '.dwcc-wcchapel .glow{fill:#ffd166;animation:dwcc-gleam 2.4s ease-in-out infinite;}',
    '.dwcc-angelcat .wing.l{transform-origin:42px 74px;animation:dwcc-wingbeat 0.8s ease-in-out infinite alternate;}',
    '.dwcc-angelcat .wing.r{transform-origin:78px 74px;animation:dwcc-wingbeat 0.8s ease-in-out infinite alternate-reverse;}',
    '.dwcc-pet .halo{animation:dwcc-bob 1.6s ease-in-out infinite alternate;}',
    '.dwcc-pet .pet-bell{transform-origin:60px 84px;animation:dwcc-wobble 0.6s ease-in-out infinite alternate;}',
    '.dwcc-rocking .rock{transform-origin:60px 100px;animation:dwcc-wobble 1.4s ease-in-out infinite alternate;}',
    '.dwcc-rocking .rocker{fill:none;stroke:#8a5a3b;stroke-width:6;stroke-linecap:round;}.dwcc-rocking .leg{fill:none;stroke:#c9c1b5;stroke-width:6;stroke-linecap:round;}',
    '.dwcc-rocking .body{fill:#ffffff;stroke:#b8b0a6;stroke-width:1.4;}.dwcc-rocking .dap{fill:#b8c2cc;}.dwcc-rocking .tail{fill:#6f767d;}',
    '.dwcc-rocking .mane{fill:none;stroke:#6f767d;stroke-width:4;stroke-linecap:round;}.dwcc-rocking .saddle{fill:#d7263d;}',
    '.dwcc-rocking .rein{fill:none;stroke:#d4af55;stroke-width:1.6;}',
    '.dwcc-soldier .march{transform-origin:60px 118px;animation:dwcc-wobble 0.7s ease-in-out infinite alternate;}',
    '.dwcc-soldier .busby{fill:#1a1a1a;}.dwcc-soldier .plume{fill:none;stroke:#d7263d;stroke-width:4;stroke-linecap:round;}',
    '.dwcc-soldier .face{fill:#f1d3b8;}.dwcc-soldier .cheek{fill:#f08aa0;}.dwcc-soldier .eye{fill:#1d120a;}.dwcc-soldier .strap{fill:none;stroke:#d4af55;stroke-width:1.6;}',
    '.dwcc-soldier .coat{fill:#d7263d;}.dwcc-soldier .belt{stroke:#ffffff;stroke-width:3;}.dwcc-soldier .btn,.dwcc-soldier .sash{fill:#f2c14e;}',
    '.dwcc-soldier .trous{fill:#1f3466;}.dwcc-soldier .boot{fill:#1a1a1a;}',
    '.dwcc-soldier .salute{transform-origin:81px 56px;animation:dwcc-salute 3s ease-in-out infinite;}',
    '@keyframes dwcc-salute{0%,30%,100%{transform:rotate(0deg);}45%,75%{transform:rotate(-150deg);}}',
    '.dwcc-pstar .hang{transform-origin:60px 0px;animation:dwcc-swing 3s ease-in-out infinite alternate;}',
    '.dwcc-pstar .halo{fill:#ffd166;transform-origin:60px 62px;animation:dwcc-halo 2.4s ease-in-out infinite;}',
    '.dwcc-pstar .cord{stroke:var(--a3);stroke-width:1.4;}.dwcc-pstar .star{fill:#f6e3a8;}.dwcc-pstar .fold{fill:none;stroke:#e0b64a;stroke-width:1.2;}',
    '.dwcc-pstar .core{fill:#ffffff;animation:dwcc-gleam 1.8s ease-in-out infinite;}.dwcc-pstar .tassel{stroke:#f6e3a8;stroke-width:1.6;}',
    '.dwcc-wcangel .float{animation:dwcc-bob 2.2s ease-in-out infinite alternate;}',
    '.dwcc-wcswan .glide{animation:dwcc-drift 4s ease-in-out infinite alternate;}',
    '.dwcc-wcberries .sway{transform-origin:10px 100px;animation:dwcc-sway 4s ease-in-out infinite alternate;}',
    '.dwcc-wcberries .gleam{fill:#ffffff;animation:dwcc-gleam 2.4s ease-in-out infinite;}',
    '.dwcc-wcmoon .sway{transform-origin:60px 8px;animation:dwcc-sway 4s ease-in-out infinite alternate;}',
    '.dwcc-wcmoon .dangle,.dwcc-garland .dangle{animation:dwcc-swing 2.2s ease-in-out infinite alternate;}',
    '.dwcc-wchwreath .ring{transform-origin:60px 60px;animation:dwcc-breathe 3.6s ease-in-out infinite alternate;}',
    '.dwcc-vancat .ribbon{fill:none;stroke:#f08aa0;stroke-width:4;stroke-linecap:round;stroke-dasharray:90;animation:dwcc-unroll 3s ease-in-out infinite alternate;}',
    '@keyframes dwcc-unroll{from{stroke-dashoffset:90;}to{stroke-dashoffset:0;}}',
    '.dwcc-locket .chain{fill:none;stroke:#d4af55;stroke-width:1.6;stroke-dasharray:2 2.4;}.dwcc-locket .ring{fill:none;stroke:#d4af55;stroke-width:2;}',
    '.dwcc-locket .inside{fill:#f6e1e6;stroke:#d4af55;stroke-width:2;}.dwcc-locket .pink{fill:#e08aa0;transform-origin:60px 70px;animation:dwcc-beat 2s ease-in-out infinite;}',
    '.dwcc-locket .gold{fill:#e0b64a;}.dwcc-locket .engrave{fill:none;stroke:#f6e3a8;stroke-width:1.2;stroke-dasharray:2 2;}',
    '.dwcc-locket .door{transform-origin:30px 70px;animation:dwcc-locket 4s ease-in-out infinite;}',
    '@keyframes dwcc-locket{0%,25%,100%{transform:scaleX(1);}45%,80%{transform:scaleX(0.05);}}',
    '.dwcc-locket .tw,.dwcc-fdoor .tw{fill:#ffffff;transform-box:fill-box;transform-origin:center;animation:dwcc-twinkle 2.4s ease-in-out infinite;}',
    '.dwcc-light .dwcc-locket .tw{fill:var(--a3);}',
    '.dwcc-fdoor .trunk{fill:#6b4226;}.dwcc-fdoor .bark{fill:none;stroke:#4e2f1a;stroke-width:2;stroke-linecap:round;}',
    '.dwcc-fdoor .door{fill:#2f7d4f;}.dwcc-fdoor .plank{stroke:#1f5a3a;stroke-width:1.2;}.dwcc-fdoor .knob{fill:#f2c14e;}',
    '.dwcc-fdoor .win{fill:#ffd166;animation:dwcc-gleam 2s ease-in-out infinite;}.dwcc-fdoor .pane{stroke:#4e2f1a;stroke-width:1.4;}',
    '.dwcc-fdoor .cap{fill:#d7263d;}.dwcc-fdoor .stem{fill:#f4efe6;}.dwcc-fdoor .spot{fill:#ffffff;}',
    '.dwcc-fdoor .dust{fill:#f6e3a8;animation:dwcc-dustrise 3s ease-out infinite;}',
    '@keyframes dwcc-dustrise{0%{transform:translateY(6px);opacity:0;}25%{opacity:1;}100%{transform:translateY(-22px);opacity:0;}}',
    '.dwcc-garland .cord{fill:none;stroke:var(--a2);stroke-width:1.4;}.dwcc-garland .string{stroke:var(--a2);stroke-width:1;}',
    '.dwcc-garland .pst{transform-box:fill-box;transform-origin:center;animation:dwcc-pulse 2.6s ease-in-out infinite;}',
    '.dwcc-garland .g{fill:#e0b64a;}.dwcc-garland .p{fill:#e08aa0;}.dwcc-garland .w{fill:#ffffff;stroke:#e0b64a;stroke-width:1;}',
    '.dwcc-wcrpost .hop{transform-origin:60px 58px;animation:dwcc-robin 3.6s ease-in-out infinite;}',
    '.dwcc-wcwindow .halo{fill:#ffd166;transform-origin:60px 68px;animation:dwcc-halo 2.6s ease-in-out infinite;}',
    '.dwcc-wcdrops .sway{transform-origin:60px 104px;animation:dwcc-sway 4.4s ease-in-out infinite alternate;}',
    '.dwcc-wcstarhill .halo{fill:#ffd166;transform-origin:70px 34px;animation:dwcc-halo 3s ease-in-out infinite;}',
    '.dwcc-wcstarhill .st{fill:#ffffff;animation:dwcc-gleam 2.6s ease-in-out infinite;}.dwcc-light .dwcc-wcstarhill .st{fill:var(--a2);}',
    '.dwcc-wcbench .halo{fill:#ffd166;transform-origin:96px 28px;animation:dwcc-halo 2.6s ease-in-out infinite;}',
    '.dwcc-firecat .mantel{fill:#8a6a4a;}.dwcc-firecat .surround{fill:#c9c1b5;}.dwcc-firecat .hearth{fill:#2b2420;}',
    '.dwcc-firecat .glow{fill:#f4b860;transform-origin:62px 72px;animation:dwcc-halo 2s ease-in-out infinite;}',
    '.dwcc-firecat .log{stroke:#6b4226;stroke-width:5;stroke-linecap:round;}.dwcc-firecat .rug{fill:var(--a3);opacity:0.7;}',
    '.dwcc-firecat .cfur{fill:#9aa3ab;}.dwcc-firecat .cwhite{fill:#e9e6e1;}.dwcc-firecat .lid{fill:none;stroke:#3a3a40;stroke-width:1.4;stroke-linecap:round;}',
    '.dwcc-firecat .breathe{transform-origin:66px 104px;animation:dwcc-breath 3.6s ease-in-out infinite;}',
    '.dwcc-restdog .blanket{fill:var(--a3);opacity:0.8;}.dwcc-restdog .check{stroke:#ffffff;stroke-width:1.4;opacity:0.5;}',
    '.dwcc-restdog .liver{fill:#6b3a2a;}.dwcc-restdog .white{fill:#f6f1ea;}.dwcc-restdog .ear{fill:#5a2f22;}.dwcc-restdog .nose{fill:#2a170b;}',
    '.dwcc-restdog .eye{fill:#2a170b;}.dwcc-restdog .brow{fill:none;stroke:#f6f1ea;stroke-width:1.2;}',
    '.dwcc-restdog .tail{fill:none;stroke:#6b3a2a;stroke-width:5;stroke-linecap:round;transform-origin:96px 84px;animation:dwcc-sway 1.6s ease-in-out infinite alternate;}',
    '.dwcc-lanterns .tw{fill:#ffffff;transform-box:fill-box;transform-origin:center;animation:dwcc-twinkle 2.4s ease-in-out infinite;}',
    '.dwcc-lanterns .lrise{animation:dwcc-lanternrise 5s ease-in-out infinite alternate;}',
    '@keyframes dwcc-lanternrise{from{transform:translateY(6px);}to{transform:translateY(-8px);}}',
    '.dwcc-lanterns .lglow{fill:#f4b860;opacity:0.25;}.dwcc-lanterns .paper{fill:#f2a541;}.dwcc-lanterns .fold{stroke:#e08a00;stroke-width:1;}',
    '.dwcc-lanterns .flamey{fill:#fff3c4;animation:dwcc-gleam 1s ease-in-out infinite;}',
    '.dwcc-mbauble .hang{transform-origin:60px 0px;animation:dwcc-swing 3.2s ease-in-out infinite alternate;}',
    '.dwcc-mbauble .cord{stroke:var(--a2);stroke-width:1.2;}.dwcc-mbauble .cap{fill:#d4af55;}',
    '.dwcc-mbauble .glass{fill:rgba(255,255,255,0.45);stroke:var(--a2);stroke-width:1.6;}',
    '.dwcc-mbauble .vane{fill:#ffffff;stroke:#cfc6b8;stroke-width:0.8;}.dwcc-mbauble .shaft,.dwcc-mbauble .barbs{fill:none;stroke:#b8b0a6;stroke-width:1;}',
    '.dwcc-mbauble .feather{transform-origin:60px 76px;animation:dwcc-featherdrift 5s ease-in-out infinite;}',
    '.dwcc-mbauble .shine{fill:none;stroke:#ffffff;stroke-width:3;stroke-linecap:round;opacity:0.8;}',
    '.dwcc-mbauble .tw,.dwcc-suitcase .tw{fill:var(--a3);transform-box:fill-box;transform-origin:center;animation:dwcc-twinkle 2.4s ease-in-out infinite;}',
    '.dwcc-wheart .beat{transform-origin:60px 62px;animation:dwcc-beat 2.4s ease-in-out infinite;}',
    '.dwcc-wheart .heart{fill:#c8102e;}.dwcc-wheart .scarf{fill:#e3c27a;}.dwcc-wheart .knit{stroke:#c49b45;stroke-width:1.4;stroke-linecap:round;}',
    '.dwcc-wheart .fringe{stroke:#e3c27a;stroke-width:2;stroke-linecap:round;}',
    '.dwcc-wcfly .fly{animation:dwcc-flyaway 3s ease-in-out infinite alternate;}',
    '@keyframes dwcc-flyaway{from{transform:translate(-4px,6px);}to{transform:translate(6px,-8px);}}',
    '.dwcc-wcfly .wing.u{transform-origin:80px 48px;animation:dwcc-wingbeat 0.35s ease-in-out infinite alternate;}',
    '.dwcc-wcfly .wing.d{transform-origin:82px 54px;animation:dwcc-wingbeat 0.35s ease-in-out infinite alternate-reverse;}',
    '.dwcc-wcdoor .ring{transform-origin:60px 52px;animation:dwcc-breathe 3.6s ease-in-out infinite alternate;}',
    '.dwcc-wctree1 .topstar{fill:#f2c14e;transform-box:fill-box;transform-origin:center;animation:dwcc-pulse 2.4s ease-in-out infinite;}',
    '.dwcc-wctree1 .tag{fill:#4a3528;stroke:none;font-family:"DM Sans",Arial,sans-serif;font-size:5px;text-anchor:middle;}',
    '.dwcc-wcroad .sun{fill:#f4b860;animation:dwcc-sunup 3s ease-out both;}',
    '.dwcc-wcnook .steam{fill:none;stroke:var(--a2);stroke-width:2.4;stroke-linecap:round;opacity:0;animation:dwcc-steam 3s ease-out infinite;}',
    '.dwcc-sofacat .sofa{fill:#2f7d82;}.dwcc-sofacat .arm{fill:#256569;}.dwcc-sofacat .seat{fill:#3a9198;}.dwcc-sofacat .leg{fill:#3a2414;}',
    '.dwcc-sofacat .cfur{fill:#f2c99a;}.dwcc-sofacat .cbelly{fill:#fff3e3;}.dwcc-sofacat .paws{fill:none;stroke:#f2c99a;stroke-width:6;stroke-linecap:round;}',
    '.dwcc-sofacat .tail{fill:none;stroke:#f2c99a;stroke-width:6;stroke-linecap:round;transform-origin:98px 74px;animation:dwcc-swish 1.8s ease-in-out infinite alternate;}',
    '.dwcc-sofacat .lid,.dwcc-sofacat .smug{fill:none;stroke:#5a3a22;stroke-width:1.4;stroke-linecap:round;}',
    '.dwcc-sofacat .stretch{transform-origin:64px 76px;animation:dwcc-breath 3s ease-in-out infinite;}',
    '.dwcc-sofacat .remote{fill:#1a1a1a;}.dwcc-sofacat .rbtn{fill:#e5414f;}',
    '.dwcc-suitcase .plane{fill:var(--a2);animation:dwcc-planefly 5s linear infinite;}',
    '@keyframes dwcc-planefly{0%{transform:translate(0px,22px) rotate(-8deg);opacity:0;}10%{opacity:1;}90%{opacity:1;}100%{transform:translate(120px,4px) rotate(-8deg);opacity:0;}}',
    '.dwcc-suitcase .handle{fill:none;stroke:#3a2a20;stroke-width:4;}.dwcc-suitcase .case{fill:#c8102e;}.dwcc-suitcase .rib{stroke:#9e0c24;stroke-width:3;}',
    '.dwcc-suitcase .s0{fill:#f2c14e;}.dwcc-suitcase .s1{fill:#2f86c4;}.dwcc-suitcase .s2{fill:#ffffff;}.dwcc-suitcase .s3{fill:#06d6a0;}.dwcc-suitcase .wheel{fill:#2b2b2b;}',
    '.dwcc-karaoke .beam{fill:#ffffff;opacity:0.08;animation:dwcc-gleam 2.4s ease-in-out infinite;}',
    '.dwcc-karaoke .tilt{transform-origin:60px 100px;animation:dwcc-wobble 1.2s ease-in-out infinite alternate;}',
    '.dwcc-karaoke .handle{fill:#2b2b2b;}.dwcc-karaoke .band{fill:#d4af55;}.dwcc-karaoke .head{fill:#b8c2cc;}.dwcc-karaoke .mesh{stroke:#8a96a3;stroke-width:1;}',
    '.dwcc-karaoke .note{fill:#ffffff;stroke:#ffffff;stroke-width:1.6;opacity:0;animation:dwcc-note 2.4s ease-out infinite;}.dwcc-karaoke .note path{fill:none;}',
    '.dwcc-bath .tub{fill:#ffffff;stroke:#cfd8de;stroke-width:1.4;}.dwcc-bath .rim{stroke:#cfd8de;stroke-width:3;stroke-linecap:round;}',
    '.dwcc-bath .foot{stroke:#d4af55;stroke-width:4;stroke-linecap:round;}.dwcc-bath .foam{fill:#f6f4ef;}',
    '.dwcc-bath .bub{fill:rgba(255,255,255,0.7);stroke:#9cc5e0;stroke-width:1;animation:dwcc-fizz 3s ease-out infinite;}',
    '.dwcc-bath .duck{fill:#f2c14e;animation:dwcc-bob 1.2s ease-in-out infinite alternate;}.dwcc-bath .beak{fill:#e08a00;}.dwcc-bath .deye{fill:#1d120a;}',
    '.dwcc-bath .candle{fill:#fffaf0;stroke:#e5e0d8;stroke-width:0.8;}',
    '.dwcc-wcstall .bulb,.dwcc-wcbtree .bulb{transform-box:fill-box;transform-origin:center;animation:dwcc-twinkle 1.8s ease-in-out infinite;}',
    '.dwcc-wcstall .c0,.dwcc-wcbtree .c0{fill:#ffd166;}.dwcc-wcstall .c1,.dwcc-wcbtree .c1{fill:#ef476f;}.dwcc-wcstall .c2,.dwcc-wcbtree .c2{fill:#06d6a0;}.dwcc-wcstall .c3,.dwcc-wcbtree .c3{fill:#4cc9f0;}',
    '.dwcc-wcsign .swing{transform-origin:60px 4px;animation:dwcc-swing 2.4s ease-in-out infinite alternate;}',
    '.dwcc-wcsign .say{fill:#7a1023;font-family:"Libre Bodoni",Georgia,serif;font-weight:700;font-size:13px;letter-spacing:2px;text-anchor:middle;}',
    '.dwcc-wcsign .open{animation:dwcc-signa 6s ease-in-out infinite;}.dwcc-wcsign .closed{opacity:0;animation:dwcc-signb 6s ease-in-out infinite;}',
    '@keyframes dwcc-signa{0%,40%{opacity:1;}50%,90%{opacity:0;}100%{opacity:1;}}',
    '@keyframes dwcc-signb{0%,40%{opacity:0;}50%,90%{opacity:1;}100%{opacity:0;}}',
    '.dwcc-wcnote .steam,.dwcc-wcspecs .steam{fill:none;stroke:var(--a2);stroke-width:2.4;stroke-linecap:round;opacity:0;animation:dwcc-steam 3s ease-out infinite;}',
    '.dwcc-wcnote .note{fill:#2f6b48;stroke:none;font-family:"Libre Bodoni",Georgia,serif;font-size:7px;text-anchor:middle;}',
    '.dwcc-wcnote .tick{stroke:#c8102e;stroke-width:1.6;}',
    '.dwcc-wctag .swing{transform-origin:14px 8px;animation:dwcc-sway 2.6s ease-in-out infinite alternate;}',
    '.dwcc-wctag .say{fill:#7a3b2e;font-family:"Libre Bodoni",Georgia,serif;font-weight:700;font-size:8px;letter-spacing:1.5px;text-anchor:middle;}',
    '.dwcc-bosscat .badge{fill:#7a1023;font-family:"DM Sans",Arial,sans-serif;font-weight:700;font-size:5px;text-anchor:middle;}',
    '.dwcc-bosscat .tw{fill:var(--a3);}.dwcc-dark .dwcc-bosscat .tw{fill:#ffffff;}',
    '.dwcc-bulldog .box{fill:#c69c6d;}.dwcc-bulldog .b1{fill:#d4ae80;}.dwcc-bulldog .tape{stroke:#8a6a4a;stroke-width:1.6;}',
    '.dwcc-reader .tilt{transform-origin:60px 108px;animation:dwcc-wobble 1.6s ease-in-out infinite alternate;}',
    '.dwcc-reader .body{fill:#2b2b2b;}.dwcc-reader .screen{fill:#dff3e8;}.dwcc-reader .ok{fill:#06a66b;transform-origin:60px 43px;animation:dwcc-beat 2s ease-in-out infinite;}',
    '.dwcc-reader .tick{fill:none;stroke:#ffffff;stroke-width:3;stroke-linecap:round;stroke-linejoin:round;}',
    '.dwcc-reader .key{fill:#5d5d5d;}.dwcc-reader .go{fill:#06a66b;}',
    '.dwcc-reader .wave{fill:none;stroke:var(--a2);stroke-width:2.6;stroke-linecap:round;animation:dwcc-gleam 1.4s ease-in-out infinite;}.dwcc-reader .w2{animation-delay:0.4s;}',
    '.dwcc-reader .tw{fill:var(--a3);transform-box:fill-box;transform-origin:center;animation:dwcc-twinkle 2.4s ease-in-out infinite;}',
    '.dwcc-ooo .desk{fill:#a6714a;}.dwcc-ooo .lid{fill:#b8c2cc;}.dwcc-ooo .base{fill:#8a96a3;}',
    '.dwcc-ooo .hat{transform-origin:60px 82px;animation:dwcc-wobble 2s ease-in-out infinite alternate;}',
    '.dwcc-ooo .note{animation:dwcc-sway 2.4s ease-in-out infinite alternate;transform-origin:87px 34px;}',
    '.dwcc-ooo .txt{fill:#3a2a20;font-family:"DM Sans",Arial,sans-serif;font-weight:700;font-size:7px;text-anchor:middle;}',
    '.dwcc-van .road{stroke:var(--a2);stroke-width:3;opacity:0.5;}.dwcc-van .dash{stroke:#ffffff;stroke-width:1.4;stroke-dasharray:6 6;animation:dwcc-dash 0.6s linear infinite reverse;}',
    '.dwcc-van .bob{animation:dwcc-bob 0.4s ease-in-out infinite alternate;}',
    '.dwcc-van .vbody{fill:#ffffff;stroke:#cfd8de;stroke-width:1.2;}.dwcc-van .cab{fill:#c8102e;}.dwcc-van .win{fill:#bcd6e8;}',
    '.dwcc-van .parcel{fill:#c69c6d;}.dwcc-van .p2{fill:#2f7d4f;}.dwcc-van .wr{fill:none;stroke:#2f7d4f;stroke-width:3;}.dwcc-van .wrb{fill:#c8102e;}',
    '.dwcc-van .wheel circle{fill:#2b2b2b;}.dwcc-van .wheel path{stroke:#bbbbbb;stroke-width:1.6;}.dwcc-van .wheel{animation:dwcc-spin 0.8s linear infinite;}',
    '.dwcc-wcbooks .halo{fill:#ffd166;transform-origin:60px 34px;animation:dwcc-halo 2.4s ease-in-out infinite;}',
    '.dwcc-wcobook .rs{fill:#d4af55;opacity:0;transform-box:fill-box;transform-origin:center;animation:dwcc-dustrise 3.2s ease-out infinite;}',
    '.dwcc-wcbtree .topstar{fill:#f2c14e;transform-box:fill-box;transform-origin:center;animation:dwcc-pulse 2.4s ease-in-out infinite;}',
    '.dwcc-wcmark .mark{animation:dwcc-letter 3.6s ease-in-out infinite;}',
    '.dwcc-sphynx .page{transform-origin:60px 114px;animation:dwcc-breath 3s ease-in-out infinite;}',
    '.dwcc-sphynx .tw{fill:var(--a3);}.dwcc-dark .dwcc-sphynx .tw{fill:#ffffff;}',
    '.dwcc-bookgift .hop{transform-origin:60px 98px;animation:dwcc-toss 2.8s ease-in-out infinite;}',
    '.dwcc-bookgift .cover{fill:#2f6b48;}.dwcc-bookgift .pages{fill:#fbf7f0;}.dwcc-bookgift .pagel{stroke:#d9cdbb;stroke-width:0.8;}',
    '.dwcc-bookgift .rib,.dwcc-bookgift .bow{fill:#c8102e;}.dwcc-bookgift .knot{fill:#9e0c24;}',
    '.dwcc-bookgift .tag{fill:#f4e6cf;stroke:#c69c6d;stroke-width:1;}.dwcc-bookgift .tagt{fill:#7a3b2e;font-family:"DM Sans",Arial,sans-serif;font-weight:700;font-size:5px;text-anchor:middle;}',
    '.dwcc-bookgift .tagg{transform-origin:76px 70px;animation:dwcc-sway 2s ease-in-out infinite alternate;}',
    '.dwcc-bookgift .tw,.dwcc-bworm .tw{fill:var(--a3);transform-box:fill-box;transform-origin:center;animation:dwcc-twinkle 2.4s ease-in-out infinite;}',
    '.dwcc-dark .dwcc-bookgift .tw,.dwcc-dark .dwcc-bworm .tw{fill:#ffffff;}',
    '.dwcc-quill .paper{fill:#fbf7f0;stroke:#d9cdbb;stroke-width:1;}.dwcc-quill .line{stroke:#e5ddd0;stroke-width:1;}',
    '.dwcc-quill .ink{fill:none;stroke:#1f3346;stroke-width:1.4;stroke-linecap:round;stroke-dasharray:200;stroke-dashoffset:200;animation:dwcc-inkwrite 5s ease-in-out infinite;}',
    '@keyframes dwcc-inkwrite{0%{stroke-dashoffset:200;}70%,90%{stroke-dashoffset:0;}100%{stroke-dashoffset:0;opacity:0;}}',
    '.dwcc-quill .pot{fill:#1f3346;}.dwcc-quill .potneck{fill:#2f4a63;}',
    '.dwcc-quill .write{transform-origin:86px 52px;animation:dwcc-wobble 0.6s ease-in-out infinite alternate;}',
    '.dwcc-quill .feather{fill:#ffffff;stroke:#c9c1b5;stroke-width:1;}.dwcc-quill .spine,.dwcc-quill .barb{fill:none;stroke:#b8b0a6;stroke-width:1;}',
    '.dwcc-dark .dwcc-quill .feather{fill:#f4efe6;}',
    '.dwcc-bworm .cover{fill:#7a1023;}.dwcc-bworm .pages{fill:#fbf7f0;}.dwcc-bworm .hole{fill:#3a2a20;}',
    '.dwcc-bworm .peek{transform-origin:60px 66px;animation:dwcc-sway 1.8s ease-in-out infinite alternate;}',
    '.dwcc-bworm .worm{fill:none;stroke:#8cc46a;stroke-width:9;stroke-linecap:round;}.dwcc-bworm .head{fill:#8cc46a;}',
    '.dwcc-bworm .lens{fill:#ffffff;stroke:#3a2a20;stroke-width:1.2;}.dwcc-bworm .bridge{stroke:#3a2a20;stroke-width:1.2;}.dwcc-bworm .pupil{fill:#3a2a20;}',
    '.dwcc-bworm .smile{fill:none;stroke:#3a2a20;stroke-width:1.2;stroke-linecap:round;}.dwcc-bworm .scarf{fill:#c8102e;}',
    '.dwcc-wccabin .smoke{fill:#c9cfd6;opacity:0;transform-box:fill-box;transform-origin:center;animation:dwcc-chimney 2.1s ease-out infinite;}',
    '.dwcc-wccabin .glow{fill:#ffd166;animation:dwcc-gleam 2.4s ease-in-out infinite;}',
    '.dwcc-wcwell .stomp{animation:dwcc-hopblk 1.8s ease-in-out infinite;}',
    '.dwcc-wcguitar .sway{transform-origin:60px 110px;animation:dwcc-wobble 1.2s ease-in-out infinite alternate;}',
    '.dwcc-wcguitar .note,.dwcc-magic .note{fill:var(--a2);stroke:var(--a2);stroke-width:1.6;opacity:0;animation:dwcc-note 2.4s ease-out infinite;}.dwcc-wcguitar .note path{fill:none;}',
    '.dwcc-wcfish .bobbing{animation:dwcc-bob 1.2s ease-in-out infinite alternate;}',
    '.dwcc-wcfish .jump{transform-origin:50px 92px;animation:dwcc-fishjump 3.2s ease-in-out infinite;}',
    '@keyframes dwcc-fishjump{0%,50%,100%{transform:translate(0,8px) rotate(0deg);opacity:0;}60%{opacity:1;}70%{transform:translate(6px,-10px) rotate(-30deg);opacity:1;}85%{transform:translate(14px,6px) rotate(40deg);opacity:0;}}',
    '.dwcc-wccap .tilt{transform-origin:60px 90px;animation:dwcc-wobble 2.4s ease-in-out infinite alternate;}',
    '.dwcc-basset .zz{fill:var(--a2);font-family:"Libre Bodoni",Georgia,serif;font-weight:700;font-size:12px;opacity:0;animation:dwcc-zz 2.4s ease-out infinite;}',
    '.dwcc-basset .z2{animation-delay:0.6s;}.dwcc-basset .z3{animation-delay:1.2s;font-size:15px;}',
    '.dwcc-cheese .board{fill:#a6714a;}.dwcc-cheese .hole{fill:var(--a4);}.dwcc-cheese .wedge{fill:#f2c14e;}.dwcc-cheese .h{fill:#d9a42c;}',
    '.dwcc-cheese .blue{fill:#eef0f2;}.dwcc-cheese .vein{fill:none;stroke:#6f8fb0;stroke-width:1.4;}',
    '.dwcc-cheese .brie{fill:#f6f1e4;stroke:#e5d9bf;stroke-width:1.6;}.dwcc-cheese .brie-in{fill:#fffaf0;}',
    '.dwcc-cheese .grapes circle{fill:#7a3b6e;}.dwcc-cheese .grapes{transform-origin:76px 52px;animation:dwcc-sway 2s ease-in-out infinite alternate;}',
    '.dwcc-cheese .gstem{stroke:#5f8a4f;stroke-width:2;}.dwcc-cheese .cracker{fill:#e0b87a;}',
    '.dwcc-game .board{fill:#f4efe6;stroke:#a6714a;stroke-width:2;}.dwcc-game .grid{stroke:#d9cdbb;stroke-width:1;}',
    '.dwcc-game .p0{fill:#d7263d;}.dwcc-game .p1{fill:#2f86c4;}.dwcc-game .pawn{animation:dwcc-hopblk 1.6s ease-in-out infinite;}.dwcc-game .p1{animation-delay:0.8s;}',
    '.dwcc-game .die rect{fill:#ffffff;stroke:#cfd8de;stroke-width:1.2;}.dwcc-game .die circle{fill:#1a1a1a;}',
    '.dwcc-game .d0{transform-origin:32px 46px;animation:dwcc-dieroll 2.4s ease-in-out infinite;}.dwcc-game .d1{transform-origin:97px 43px;animation:dwcc-dieroll 2.4s ease-in-out infinite 1.2s;}',
    '@keyframes dwcc-dieroll{0%,60%,100%{transform:translate(0,0) rotate(0deg);}20%{transform:translate(0,-12px) rotate(180deg);}40%{transform:translate(0,0) rotate(360deg);}}',
    '.dwcc-magic .brim,.dwcc-magic .crown{fill:#1a1a1a;}.dwcc-magic .band{fill:#c8102e;}',
    '.dwcc-magic .ears{animation:dwcc-peek 3s ease-in-out infinite;}',
    '.dwcc-magic .wand{transform-origin:86px 52px;animation:dwcc-wave 0.8s ease-in-out infinite alternate;}',
    '.dwcc-magic .tw,.dwcc-heels .tw{fill:#f2c14e;transform-box:fill-box;transform-origin:center;animation:dwcc-twinkle 1.8s ease-in-out infinite;}',
    '.dwcc-wcpot .steam{fill:none;stroke:var(--a2);stroke-width:2.4;stroke-linecap:round;opacity:0;animation:dwcc-steam 3s ease-out infinite;}',
    '.dwcc-wcposy .sway{transform-origin:60px 112px;animation:dwcc-sway 3.6s ease-in-out infinite alternate;}',
    '.dwcc-wcknit .roll{transform-origin:88px 74px;animation:dwcc-wobble 1.6s ease-in-out infinite alternate;}',
    '.dwcc-wccake .tw{fill:var(--a3);transform-box:fill-box;transform-origin:center;animation:dwcc-twinkle 2.2s ease-in-out infinite;}',
    '.dwcc-wcglobe .gsnow{fill:#ffffff;stroke:#c9d6e2;stroke-width:0.4;animation:dwcc-globesnow 3.6s linear infinite;}',
    '.dwcc-chi .handles{fill:none;stroke:#c8557a;stroke-width:3;}.dwcc-chi .bag{fill:#f08aa0;}.dwcc-chi .clasp{fill:#d4af55;}',
    '.dwcc-flute .clink{transform-origin:60px 104px;animation:dwcc-wobble 1.4s ease-in-out infinite alternate;}',
    '.dwcc-flute .glass{fill:rgba(255,255,255,0.3);stroke:#ffffff;stroke-width:1.6;}.dwcc-flute .fizz-in{fill:#f6e3a8;opacity:0.9;}',
    '.dwcc-flute .stem{stroke:#ffffff;stroke-width:2.4;}.dwcc-flute .foot{fill:none;stroke:#ffffff;stroke-width:2;}',
    '.dwcc-light .dwcc-flute .glass,.dwcc-light .dwcc-flute .foot{stroke:var(--a2);}.dwcc-light .dwcc-flute .stem{stroke:var(--a2);}',
    '.dwcc-flute .berry{fill:#d7263d;}.dwcc-flute .leaf{fill:#2f7d4f;}.dwcc-flute .bub{fill:#ffffff;animation:dwcc-fizz 2s ease-out infinite;}',
    '.dwcc-wrap .sheet{fill:#c8102e;}.dwcc-wrap .pattern{fill:#f2c14e;}.dwcc-wrap .tube{fill:#c8102e;}.dwcc-wrap .end{fill:#e8d3b5;}',
    '.dwcc-wrap .roll{animation:dwcc-drift 2s ease-in-out infinite alternate;}',
    '.dwcc-wrap .snip{transform-origin:98px 51px;animation:dwcc-wobble 0.6s ease-in-out infinite alternate;}',
    '.dwcc-wrap .blade{stroke:#b8c2cc;stroke-width:4;stroke-linecap:round;}.dwcc-wrap .ring{fill:none;stroke:#2f86c4;stroke-width:3;}',
    '.dwcc-wrap .bow{fill:#f2c14e;}.dwcc-wrap .knot{fill:#d4af55;}',
    '.dwcc-heels .step{animation:dwcc-hopblk 1.2s ease-in-out infinite;}.dwcc-heels .floor{stroke:var(--a3);stroke-width:1.4;opacity:0.6;}',
    '.dwcc-heels .shoe{fill:#c8102e;}.dwcc-heels .heel{fill:#9e0c24;}.dwcc-heels .gem{fill:#ffffff;animation:dwcc-gleam 1.2s ease-in-out infinite;}',
    '.dwcc-wcguide .halo,.dwcc-wcwings .halo{fill:#ffd166;transform-box:fill-box;transform-origin:center;animation:dwcc-halo 2.6s ease-in-out infinite;}',
    '.dwcc-wcguide .print{fill:#4f7391;animation:dwcc-pawstep 3s ease-in-out infinite;}',
    '.dwcc-wcamary .sway{transform-origin:60px 112px;animation:dwcc-sway 3.6s ease-in-out infinite alternate;}',
    '.dwcc-wcletter .float{animation:dwcc-bob 2.2s ease-in-out infinite alternate;}',
    '.dwcc-wcbhouse .hop{transform-origin:30px 76px;animation:dwcc-robin 3.6s ease-in-out infinite;}.dwcc-wcbhouse .h2{transform-origin:90px 76px;animation-delay:1.8s;}',
    '.dwcc-wcwings .wing.l{transform-origin:60px 58px;animation:dwcc-wingbeat 1.6s ease-in-out infinite alternate;}.dwcc-wcwings .wing.r{transform-origin:60px 58px;animation:dwcc-wingbeat 1.6s ease-in-out infinite alternate-reverse;}',
    '.dwcc-pet .hstar{transform-box:fill-box;transform-origin:center;animation:dwcc-pulse 2s ease-in-out infinite;}',
    '.dwcc-hballoon .float{animation:dwcc-bob 2s ease-in-out infinite alternate;}',
    '.dwcc-hballoon .string{fill:none;stroke:var(--a2);stroke-width:1.2;}.dwcc-hballoon .bal,.dwcc-hballoon .knot{fill:#d7263d;}.dwcc-hballoon .shine{fill:#ffffff;opacity:0.5;}',
    '.dwcc-bake .tray{fill:#b8c2cc;stroke:#8a96a3;stroke-width:1.6;}.dwcc-bake .ck{fill:#e0a35f;stroke:#ffffff;stroke-width:1;}.dwcc-bake .g{fill:#5f9e5c;}.dwcc-bake .p{fill:#e08aa0;}',
    '.dwcc-bake .roll{fill:#d9b98a;}.dwcc-bake .handles{stroke:#a6714a;stroke-width:4;stroke-linecap:round;}',
    '.dwcc-bake .pin{transform-origin:105px 45px;animation:dwcc-drift 1.6s ease-in-out infinite alternate;}',
    '.dwcc-bake .steam{fill:none;stroke:var(--a2);stroke-width:2.4;stroke-linecap:round;opacity:0;animation:dwcc-steam 3s ease-out infinite;}',
    '.dwcc-gem .spin{transform-origin:60px 62px;animation:dwcc-spinx 3s ease-in-out infinite;}',
    '.dwcc-gem .f0{fill:#bfe6f5;}.dwcc-gem .f1{fill:#8fd0ec;}.dwcc-gem .f2{fill:#e6f6fc;}.dwcc-gem .f3{fill:#6cbfe3;}.dwcc-gem .edge{fill:none;stroke:#ffffff;stroke-width:1.2;}',
    '.dwcc-gem .tw{fill:#ffffff;transform-box:fill-box;transform-origin:center;animation:dwcc-twinkle 1.8s ease-in-out infinite;}.dwcc-light .dwcc-gem .tw{fill:var(--a3);}',
    '.dwcc-wcoak .sway{transform-origin:60px 100px;animation:dwcc-sway 5s ease-in-out infinite alternate;}',
    '.dwcc-wcwatch .swing{transform-origin:60px 0px;animation:dwcc-swing 2s ease-in-out infinite alternate;}',
    '.dwcc-wcwatch .hand path{stroke:#3a2a20;stroke-width:2;stroke-linecap:round;}.dwcc-wcwatch .hand{transform-origin:60px 76px;}',
    '.dwcc-wcwatch .hand.m{animation:dwcc-spin 6s linear infinite;}.dwcc-wcwatch .hand.h{animation:dwcc-spin 72s linear infinite;}.dwcc-wcwatch .pin{fill:#3a2a20;}',
    '.dwcc-wcsail .rock{transform-origin:60px 92px;animation:dwcc-wobble 1.8s ease-in-out infinite alternate;}',
    '.dwcc-wcchess .tilt{transform-origin:60px 78px;animation:dwcc-wobble 2.2s ease-in-out infinite alternate;}',
    '.dwcc-wcmap .cring{fill:#fbf7f0;stroke:#d4af55;stroke-width:2;}.dwcc-wcmap .nn{fill:#c8102e;}.dwcc-wcmap .ns{fill:#3a2a20;}',
    '.dwcc-wcmap .needle{transform-origin:88px 84px;animation:dwcc-wobble 1.4s ease-in-out infinite alternate;}',
    '.dwcc-pet .tophat{transform-origin:60px 38px;animation:dwcc-wobble 1.6s ease-in-out infinite alternate;}',
    '.dwcc-golf .green{fill:#5f9e5c;}.dwcc-golf .hole{fill:#1f3d2c;}.dwcc-golf .flagpole{stroke:#ffffff;stroke-width:2;}.dwcc-golf .flag{fill:#c8102e;transform-origin:90px 46px;animation:dwcc-flag 1s ease-in-out infinite alternate;}',
    '.dwcc-light .dwcc-golf .flagpole{stroke:var(--a2);}',
    '.dwcc-golf .ball{fill:#ffffff;stroke:#cfd8de;stroke-width:0.8;}.dwcc-golf .dimple{fill:#cfd8de;}',
    '.dwcc-golf .putt{animation:dwcc-putt 3s ease-in-out infinite;}',
    '@keyframes dwcc-putt{0%,20%{transform:translate(0,0);opacity:1;}70%{transform:translate(58px,4px);opacity:1;}78%,100%{transform:translate(60px,6px);opacity:0;}}',
    '.dwcc-golf .club{transform-origin:14px 30px;animation:dwcc-swingclub 3s ease-in-out infinite;}',
    '@keyframes dwcc-swingclub{0%,100%{transform:rotate(14deg);}15%{transform:rotate(0deg);}}',
    '.dwcc-golf .shaft{stroke:#9aa3ab;stroke-width:2.4;}.dwcc-golf .head{fill:#4a4a4a;}.dwcc-golf .snowcap{fill:none;stroke:#ffffff;stroke-width:3;stroke-linecap:round;opacity:0.8;}',
    '.dwcc-camp .glow{fill:#f4b860;opacity:0.25;transform-origin:56px 80px;animation:dwcc-halo 2s ease-in-out infinite;}',
    '.dwcc-camp .log{stroke:#6b4226;stroke-width:6;stroke-linecap:round;}',
    '.dwcc-camp .stick{stroke:#8a5a3b;stroke-width:2.4;stroke-linecap:round;}.dwcc-camp .mallow{fill:#fff6e6;stroke:#e0b87a;stroke-width:1;}',
    '.dwcc-camp .toast{transform-origin:108px 30px;animation:dwcc-wobble 2s ease-in-out infinite alternate;}',
    '.dwcc-camp .spark{fill:#ffd166;animation:dwcc-dustrise 2s ease-out infinite;}',
    '.dwcc-kite .line{fill:none;stroke:var(--a2);stroke-width:1;}.dwcc-kite .fly{transform-origin:70px 46px;animation:dwcc-wobble 1.6s ease-in-out infinite alternate;}',
    '.dwcc-kite .k0{fill:#d7263d;}.dwcc-kite .k1{fill:#f2c14e;}.dwcc-kite .spar{stroke:#7a3b2e;stroke-width:1.4;}',
    '.dwcc-kite .tail{fill:none;stroke:var(--a2);stroke-width:1.2;}.dwcc-kite .b0{fill:#2f86c4;}.dwcc-kite .b1{fill:#2f7d4f;}',
    '.dwcc-wcrocker .rock{transform-origin:60px 100px;animation:dwcc-wobble 2s ease-in-out infinite alternate;}',
    '.dwcc-wcbowl .stir{transform-origin:54px 56px;animation:dwcc-wobble 0.8s ease-in-out infinite alternate;}',
    '.dwcc-wcbowl .puff{fill:#ffffff;opacity:0;animation:dwcc-dustrise 2s ease-out infinite;}',
    '.dwcc-wcphoto .tilt{transform-origin:60px 10px;animation:dwcc-sway 3s ease-in-out infinite alternate;}',
    '.dwcc-wcquilt .wave{transform-origin:60px 60px;animation:dwcc-breathe 3.6s ease-in-out infinite alternate;}',
    '.dwcc-wcmince .sugar{fill:#ffffff;stroke:#d9cdbb;stroke-width:0.4;animation:dwcc-globesnow 2.4s linear infinite;}',
    '.dwcc-tin .lid{fill:#2f6b8a;transform-origin:20px 44px;animation:dwcc-wobble 2.6s ease-in-out infinite alternate;}.dwcc-tin .rim{fill:#3a86b0;}',
    '.dwcc-tin .body{fill:#2f6b8a;}.dwcc-tin .top{fill:#1f4f6a;}.dwcc-tin .s0{fill:#d7263d;}.dwcc-tin .s1{fill:#f2c14e;}.dwcc-tin .s2{fill:#5f9e5c;}',
    '.dwcc-tin .pins{stroke:#b8c2cc;stroke-width:1.4;}.dwcc-tin .pinhead{fill:#e08aa0;}.dwcc-tin .thread{fill:none;stroke:#d7263d;stroke-width:1.2;}',
    '.dwcc-hottie .squish{transform-origin:60px 108px;animation:dwcc-breath 2.4s ease-in-out infinite;}',
    '.dwcc-hottie .neck,.dwcc-hottie .cap{fill:#d7263d;}.dwcc-hottie .bottle{fill:#e8d3b5;}.dwcc-hottie .knit{stroke:#c9a46a;stroke-width:2;}',
    '.dwcc-hottie .heart{fill:#d7263d;transform-origin:60px 70px;animation:dwcc-beat 2s ease-in-out infinite;}',
    '.dwcc-trifle .glass{fill:rgba(255,255,255,0.3);stroke:var(--a2);stroke-width:1.6;}.dwcc-trifle .sponge{fill:#e0b87a;}.dwcc-trifle .jelly{fill:#c8102e;}',
    '.dwcc-trifle .custard{fill:#f2d27a;}.dwcc-trifle .cream{fill:#ffffff;stroke:#e5e0d8;stroke-width:0.8;}.dwcc-trifle .cherry{fill:#d7263d;transform-origin:60px 36px;animation:dwcc-wobble 1.2s ease-in-out infinite alternate;}',
    '.dwcc-trifle .cstem{fill:none;stroke:#2f7d4f;stroke-width:1.6;}.dwcc-trifle .foot{fill:none;stroke:var(--a2);stroke-width:1.6;}.dwcc-trifle .stem{stroke:var(--a2);stroke-width:3;}',
    '.dwcc-wcradio .tilt{transform-origin:60px 92px;animation:dwcc-wobble 0.9s ease-in-out infinite alternate;}',
    '.dwcc-wcradio .note{fill:var(--a2);stroke:var(--a2);stroke-width:1.6;opacity:0;animation:dwcc-note 2.4s ease-out infinite;}.dwcc-wcradio .note path{fill:none;}',
    '.dwcc-wccardi .swing{transform-origin:66px 6px;animation:dwcc-swing 2.6s ease-in-out infinite alternate;}',
    '.dwcc-wclogs .glow{fill:#f4b860;opacity:0.3;transform-origin:102px 80px;animation:dwcc-halo 2s ease-in-out infinite;}',
    '.dwcc-dom .dm{animation:dwcc-domino 4s ease-in-out infinite;}.dwcc-dom .dm rect{fill:#fbf7f0;stroke:#3a2a20;stroke-width:1.2;}',
    '.dwcc-dom .split{stroke:#3a2a20;stroke-width:1;}.dwcc-dom .pip{fill:#3a2a20;}.dwcc-dom .table{stroke:var(--a2);stroke-width:2;}',
    '@keyframes dwcc-domino{0%,20%,100%{transform:rotate(0deg);}40%,80%{transform:rotate(70deg);}}',
    '.dwcc-tv .ant{stroke:#3a2a20;stroke-width:2;stroke-linecap:round;}.dwcc-tv .box{fill:#a6714a;}.dwcc-tv .screen{fill:#cfe6e0;animation:dwcc-gleam 2.4s ease-in-out infinite;}',
    '.dwcc-tv .q{fill:#1f3346;font-family:"Libre Bodoni",Georgia,serif;font-weight:700;font-size:34px;text-anchor:middle;}',
    '.dwcc-tv .knob{fill:#3a2a20;}.dwcc-tv .leg{stroke:#3a2a20;stroke-width:3;stroke-linecap:round;}',
    '.dwcc-tv .tw{fill:#f2c14e;transform-box:fill-box;transform-origin:center;animation:dwcc-twinkle 1.8s ease-in-out infinite;}',
    '.dwcc-gmug .steam{fill:none;stroke:var(--a3);stroke-width:3;stroke-linecap:round;opacity:0;animation:dwcc-steam 3s ease-out infinite;}',
    '.dwcc-gmug .saucer{fill:var(--a4);}.dwcc-gmug .handle{fill:none;stroke:#2f6b8a;stroke-width:7;stroke-linecap:round;}',
    '.dwcc-gmug .mug{fill:#2f6b8a;}.dwcc-gmug .tea{fill:#8a5a3b;}.dwcc-gmug .band{fill:#ffffff;}',
    '.dwcc-gmug .word{fill:#2f6b8a;font-family:"Libre Bodoni",Georgia,serif;font-weight:700;font-size:8.5px;letter-spacing:0.5px;text-anchor:middle;}',
    '.dwcc-gmug .heart{fill:#d7263d;transform-origin:59px 88px;animation:dwcc-beat 2.2s ease-in-out infinite;}',
    '.dwcc-wcjoin .beat{transform-origin:60px 60px;animation:dwcc-beat 2.4s ease-in-out infinite;}',
    '.dwcc-wcnest .tw,.dwcc-ladder .tw{fill:var(--a3);transform-box:fill-box;transform-origin:center;animation:dwcc-twinkle 2.4s ease-in-out infinite;}',
    '.dwcc-wcbirds2 .hop{animation:dwcc-robin 3.2s ease-in-out infinite;}',
    '.dwcc-wclights .glowb{animation:dwcc-bulb 1.8s ease-in-out infinite;}',
    '.dwcc-wcjarf .sway{transform-origin:60px 112px;animation:dwcc-sway 3.4s ease-in-out infinite alternate;}',
    '.dwcc-hkey .swing{transform-origin:60px 10px;animation:dwcc-swing 2.6s ease-in-out infinite alternate;}',
    '.dwcc-hkey .ribbon{stroke:#c8102e;stroke-width:2;}.dwcc-hkey .bow{fill:#c8102e;}.dwcc-hkey .bowk{fill:#d4af55;}.dwcc-hkey .hole{fill:var(--a4);}',
    '.dwcc-hkey .shaft,.dwcc-hkey .teeth{fill:none;stroke:#d4af55;stroke-width:5;stroke-linecap:round;stroke-linejoin:round;}',
    '.dwcc-ftree .trunk{fill:none;stroke:#7a5a3e;stroke-width:4;stroke-linecap:round;}',
    '.dwcc-ftree .hleaf{transform-box:fill-box;transform-origin:center;animation:dwcc-pulse 2.6s ease-in-out infinite;}.dwcc-ftree .c0{fill:#d7263d;}.dwcc-ftree .c1{fill:#e08aa0;}.dwcc-ftree .c2{fill:#5f9e5c;}',
    '.dwcc-tagbox .hop{transform-origin:58px 100px;animation:dwcc-toss 2.6s ease-in-out infinite;}',
    '.dwcc-tagbox .box{fill:#2f6b8a;}.dwcc-tagbox .lid{fill:#1f4f6a;}.dwcc-tagbox .rib,.dwcc-tagbox .bow{fill:#f2c14e;}',
    '.dwcc-tagbox .tag{fill:#f4e6cf;stroke:#c69c6d;stroke-width:1;}.dwcc-tagbox .tagt{fill:#7a3b2e;font-family:"DM Sans",Arial,sans-serif;font-weight:700;font-size:6px;letter-spacing:0.5px;text-anchor:middle;}',
    '.dwcc-tagbox .tagg{transform-origin:70px 70px;animation:dwcc-sway 2s ease-in-out infinite alternate;}',
    '.dwcc-wcpuz .left{animation:dwcc-puzl 3s ease-in-out infinite;}.dwcc-wcpuz .right{animation:dwcc-puzr 3s ease-in-out infinite;}',
    '@keyframes dwcc-puzl{0%,100%{transform:translateX(-8px);}40%,80%{transform:translateX(0);}}',
    '@keyframes dwcc-puzr{0%,100%{transform:translateX(8px);}40%,80%{transform:translateX(0);}}',
    '.dwcc-wcsteps .step{animation:dwcc-pawstep 3s ease-in-out infinite;}',
    '.dwcc-wcpeaks2 .sun{fill:#f4b860;animation:dwcc-sunup 3s ease-out both;}',
    '.dwcc-wcgate .open{transform-origin:18px 76px;animation:dwcc-gateopen 4s ease-in-out infinite alternate;}',
    '@keyframes dwcc-gateopen{from{transform:scaleX(1);}to{transform:scaleX(0.35);}}',
    '.dwcc-ck .kit{animation:none;}.dwcc-ladder .rail,.dwcc-ladder .rung{stroke:#a6714a;stroke-width:4;stroke-linecap:round;}',
    '.dwcc-ladder .halo{fill:#ffd166;transform-origin:76px 18px;animation:dwcc-halo 2.4s ease-in-out infinite;}.dwcc-ladder .star{fill:#f2c14e;}',
    '.dwcc-bike .roll{animation:dwcc-drift 2.4s ease-in-out infinite alternate;}',
    '.dwcc-bike .wheel circle{fill:none;stroke:#2b2b2b;stroke-width:3;}.dwcc-bike .wheel path{stroke:#9aa3ab;stroke-width:1.2;}.dwcc-bike .wheel{animation:dwcc-spin 1.6s linear infinite;}',
    '.dwcc-bike .stab{fill:none;stroke:#2b2b2b;stroke-width:2;}.dwcc-bike .frame{fill:none;stroke:#c8102e;stroke-width:3.4;stroke-linecap:round;stroke-linejoin:round;}',
    '.dwcc-bike .basket{fill:#c69c6d;}.dwcc-bike .bell{fill:#f2c14e;}',
    '.dwcc-wcseed .grow{transform-origin:60px 88px;animation:dwcc-breathe 2.6s ease-in-out infinite alternate;}',
    '.dwcc-wcseed .tw{fill:var(--a3);transform-box:fill-box;transform-origin:center;animation:dwcc-twinkle 2.2s ease-in-out infinite;}',
    '.dwcc-wcsparrow .hop{transform-origin:56px 84px;animation:dwcc-robin 3.2s ease-in-out infinite;}',
    '.dwcc-wcsparrow .bub{fill:#ffffff;stroke:var(--a2);stroke-width:1;}.dwcc-wcsparrow .say{fill:var(--a1);font-family:"DM Sans",Arial,sans-serif;font-weight:700;font-size:8px;text-anchor:middle;}',
    '.dwcc-wcsparrow .hi{animation:dwcc-bubble 3.2s ease-out infinite;transform-box:fill-box;transform-origin:left bottom;}',
    '.dwcc-wccross .meet{fill:#c8102e;transform-origin:60px 60px;animation:dwcc-beat 2s ease-in-out infinite;}',
    '.dwcc-wccocoa .steam{fill:none;stroke:var(--a2);stroke-width:2.6;stroke-linecap:round;opacity:0;animation:dwcc-steam 3s ease-out infinite;}',
    '.dwcc-wcbunt .flagb{animation:dwcc-swing 1.8s ease-in-out infinite alternate;}',
    '.dwcc-wavek .wpaw{transform-origin:80px 96px;animation:dwcc-wave 0.6s ease-in-out infinite alternate;}',
    '.dwcc-tbaub .sw.l{transform-origin:40px 0px;animation:dwcc-clinkl 2.4s ease-in-out infinite;}.dwcc-tbaub .sw.r{transform-origin:80px 0px;animation:dwcc-clinkr 2.4s ease-in-out infinite;}',
    '@keyframes dwcc-clinkl{0%,100%{transform:rotate(6deg);}45%,55%{transform:rotate(-4deg);}}',
    '@keyframes dwcc-clinkr{0%,100%{transform:rotate(-6deg);}45%,55%{transform:rotate(4deg);}}',
    '.dwcc-tbaub .cord{stroke:var(--a3);stroke-width:1.2;}.dwcc-tbaub .cap{fill:#d4af55;}.dwcc-tbaub .b0{fill:#d7263d;}.dwcc-tbaub .b1{fill:#2f86c4;}.dwcc-tbaub .shine{fill:#ffffff;opacity:0.45;}',
    '.dwcc-tbaub .spark{fill:#f2c14e;opacity:0;transform-origin:60px 70px;animation:dwcc-clinkspark 2.4s ease-out infinite;}',
    '.dwcc-bubbles .bb0{fill:#ffffff;}.dwcc-bubbles .bb1{fill:#f2c14e;}.dwcc-light .dwcc-bubbles .bb0{fill:var(--a2);}',
    '.dwcc-bubbles .t0,.dwcc-bubbles .t1{font-family:"DM Sans",Arial,sans-serif;font-weight:700;font-size:10px;text-anchor:middle;}.dwcc-bubbles .t0{fill:var(--a1);}.dwcc-bubbles .t1{fill:#3a2a20;}',
    '.dwcc-light .dwcc-bubbles .t0{fill:#ffffff;}',
    '.dwcc-bubbles .b1{animation:dwcc-bubble 3s ease-out infinite;transform-box:fill-box;transform-origin:left bottom;}',
    '.dwcc-bubbles .b2{animation:dwcc-bubble 3s ease-out infinite 0.8s;transform-box:fill-box;transform-origin:right bottom;}',
    '.dwcc-wcpeas .sway{transform-origin:60px 66px;animation:dwcc-wobble 2.4s ease-in-out infinite alternate;}',
    '.dwcc-wctwin .tw2.a{animation:dwcc-pulse 2.4s ease-in-out infinite;}.dwcc-wctwin .tw2.b{animation:dwcc-pulse 2.4s ease-in-out infinite 1.2s;}',
    '.dwcc-wcotters .float{animation:dwcc-bob 1.8s ease-in-out infinite alternate;}',
    '.dwcc-wcstrip .tilt{transform-origin:60px 6px;animation:dwcc-sway 3s ease-in-out infinite alternate;}',
    '.dwcc-wcmag .hop{animation:dwcc-robin 3.2s ease-in-out infinite;}',
    '.dwcc-mjump .jp{animation:dwcc-swing 2.2s ease-in-out infinite alternate;}.dwcc-mjump .body{fill:#c8102e;}',
    '.dwcc-mjump .zig{fill:none;stroke:#ffffff;stroke-width:2.2;}.dwcc-mjump .tree{fill:#2f7d4f;}',
    '.dwcc-brace .spin{transform-origin:60px 60px;animation:dwcc-wobble 2s ease-in-out infinite alternate;}',
    '.dwcc-brace .cord{fill:none;stroke:var(--a2);stroke-width:1.4;}.dwcc-brace .p{fill:#e08aa0;}.dwcc-brace .y{fill:#f2c14e;}.dwcc-brace .b{fill:#6cbfe3;}',
    '.dwcc-brace .cube{fill:#ffffff;stroke:#cfd8de;stroke-width:1;}.dwcc-brace .lt{fill:#c8102e;font-family:"DM Sans",Arial,sans-serif;font-weight:700;font-size:8px;text-anchor:middle;}',
    '.dwcc-wcsun .rays{transform-origin:70px 40px;animation:dwcc-gleam 3.4s ease-in-out infinite;}',
    '.dwcc-wcblanket .steam{fill:none;stroke:var(--a2);stroke-width:2.4;stroke-linecap:round;opacity:0;animation:dwcc-steam 3s ease-out infinite;}',
    '.dwcc-wcribbon .sway,.dwcc-wcrose .sway{transform-origin:60px 110px;animation:dwcc-sway 4s ease-in-out infinite alternate;}',
    '.dwcc-wcumb .sway{transform-origin:60px 104px;animation:dwcc-sway 3.4s ease-in-out infinite alternate;}',
    '.dwcc-wcumb .fl{fill:#ffffff;stroke:#c9d6e2;stroke-width:0.4;animation:dwcc-globesnow 3.6s linear infinite;}',
    '.dwcc-wcphug .hug{transform-origin:60px 104px;animation:dwcc-breath 3s ease-in-out infinite;}',
    '.dwcc-care .flap{fill:#b88a5a;}.dwcc-care .box{fill:#d4ae80;}.dwcc-care .tape{stroke:#c69c6d;stroke-width:6;}.dwcc-care .heart{fill:#c8102e;}',
    '.dwcc-care .mug{fill:#e7a9bf;}.dwcc-care .tag{fill:none;stroke:#3a2a20;stroke-width:1;}.dwcc-care .book{fill:#2f6b8a;}.dwcc-care .sock{fill:#c8102e;}',
    '.dwcc-sjar .lid{fill:#d4af55;}.dwcc-sjar .glass{fill:rgba(255,255,255,0.35);stroke:var(--a2);stroke-width:1.6;}',
    '.dwcc-sjar .js{transform-box:fill-box;transform-origin:center;animation:dwcc-twinkle 2.2s ease-in-out infinite;}.dwcc-sjar .g{fill:#f2c14e;}.dwcc-sjar .p{fill:#e08aa0;}.dwcc-sjar .w{fill:#ffffff;stroke:#e0b64a;stroke-width:0.6;}',
    '.dwcc-sjar .shine{stroke:#ffffff;stroke-width:3;stroke-linecap:round;opacity:0.6;}.dwcc-sjar .label{fill:#fbf7f0;stroke:#d9cdbb;stroke-width:0.8;}',
    '.dwcc-sjar .lt{fill:#7a3b2e;font-family:"DM Sans",Arial,sans-serif;font-weight:700;font-size:6.5px;letter-spacing:1px;text-anchor:middle;}',
    '.dwcc-gstar .halo{fill:#ffd166;opacity:0.25;transform-origin:60px 60px;animation:dwcc-halo 3s ease-in-out infinite;}',
    '.dwcc-gstar .star{fill:#f2c14e;transform-origin:60px 60px;animation:dwcc-breathe 3s ease-in-out infinite alternate;}',
    '.dwcc-gstar .dotst{fill:#ffffff;animation:dwcc-gleam 2.6s ease-in-out infinite;}.dwcc-light .dwcc-gstar .dotst{fill:var(--a3);}',
    '.dwcc-wcwheart .draw{fill:none;stroke:#ffffff;stroke-width:2.4;stroke-linecap:round;stroke-dasharray:120;animation:dwcc-unroll 3s ease-in-out infinite alternate;}',
    '.dwcc-wcwheart .ini{fill:#ffffff;font-family:"Libre Bodoni",Georgia,serif;font-size:16px;opacity:0.9;}',
    '.dwcc-wcmheart .beat{transform-origin:60px 60px;animation:dwcc-beat 2.4s ease-in-out infinite;}',
    '.dwcc-wcdinner .halo,.dwcc-wchome .glow{fill:#ffd166;}.dwcc-wcdinner .halo{transform-origin:60px 40px;animation:dwcc-halo 2.4s ease-in-out infinite;}',
    '.dwcc-wchome .glow{animation:dwcc-gleam 2.4s ease-in-out infinite;}',
    '.dwcc-pet .mist{transform-origin:60px 0px;animation:dwcc-swing 2.4s ease-in-out infinite alternate;}',
    '.dwcc-meyou .m0{fill:#c8102e;}.dwcc-meyou .m1{fill:#2f6b8a;}.dwcc-meyou .handle{fill:none;stroke-width:5;stroke-linecap:round;}.dwcc-meyou .h0{stroke:#c8102e;}.dwcc-meyou .h1{stroke:#2f6b8a;}',
    '.dwcc-meyou .mt{fill:#ffffff;font-family:"Libre Bodoni",Georgia,serif;font-weight:700;font-size:10px;text-anchor:middle;}',
    '.dwcc-meyou .lean.l{animation:dwcc-cupl 3s ease-in-out infinite;}.dwcc-meyou .lean.r{animation:dwcc-cupr 3s ease-in-out infinite;}',
    '.dwcc-toes .glow{fill:#f4b860;opacity:0.22;}.dwcc-toes .s0{fill:#c8102e;}.dwcc-toes .s1{fill:#2f7d4f;}.dwcc-toes .band{fill:#ffffff;}',
    '.dwcc-toes .wig.l{transform-origin:34px 92px;animation:dwcc-wobble 1s ease-in-out infinite alternate;}.dwcc-toes .wig.r{transform-origin:86px 92px;animation:dwcc-wobble 1s ease-in-out infinite alternate-reverse;}',
    '.dwcc-wcgravy .steam{fill:none;stroke:var(--a2);stroke-width:2;stroke-linecap:round;opacity:0;animation:dwcc-steam 3s ease-out infinite;}',
    '.dwcc-wcrecipe .rt{fill:#ffffff;font-family:"Playfair Display",Georgia,serif;font-style:italic;font-size:7.5px;text-anchor:middle;}',
    '.dwcc-wcrecipe .wl{fill:none;stroke:#8a5a3b;stroke-width:1.4;stroke-linecap:round;stroke-dasharray:90;animation:dwcc-unroll 3s ease-in-out infinite alternate;}',
    '.dwcc-wcplace .halo{fill:#ffd166;transform-origin:60px 58px;animation:dwcc-halo 2.8s ease-in-out infinite;}',
    '.dwcc-wcplace .pt{fill:#4a2235;font-family:"Playfair Display",Georgia,serif;font-style:italic;font-size:11px;text-anchor:middle;}',
    '.dwcc-wcplace .twk,.dwcc-wcperfume .twk,.dwcc-wctie .twk,.dwcc-wcwhisky .twk{fill:#d4af55;opacity:0.6;transform-box:fill-box;transform-origin:center;animation:dwcc-twinkle 2.4s ease-in-out infinite;}',
    '.dwcc-wccactus .bl{animation:dwcc-breathe 2.6s ease-in-out infinite alternate;}',
    '.dwcc-wcperfume .ms{fill:#e7a9bf;opacity:0;animation:dwcc-gleam 2s ease-in-out infinite;}.dwcc-wcperfume .shine{fill:none;stroke:#ffffff;stroke-width:3;stroke-linecap:round;opacity:0.5;}',
    '.dwcc-pet .tbow,.dwcc-pet .ybow{transform-origin:60px 36px;animation:dwcc-wobble 1.2s ease-in-out infinite alternate;}',
    '.dwcc-cakestand .pl{fill:#ffffff;stroke:var(--a2);stroke-width:1.4;}.dwcc-cakestand .st{fill:#d4af55;}.dwcc-cakestand .fin{fill:#c8102e;}',
    '.dwcc-cakestand .crust{fill:#d9a45f;}.dwcc-cakestand .top{fill:#e8b877;}.dwcc-cakestand .sug{fill:#ffffff;}',
    '.dwcc-cakestand .steam{fill:none;stroke:var(--a2);stroke-width:1.6;stroke-linecap:round;opacity:0;animation:dwcc-steam 3s ease-out infinite;}',
    '.dwcc-cakestand .tw2{fill:var(--a3);opacity:0.6;transform-box:fill-box;transform-origin:center;animation:dwcc-twinkle 2.4s ease-in-out infinite;}',
    '.dwcc-chocbox .lid{fill:#c8102e;}.dwcc-chocbox .rib{fill:#d4af55;}.dwcc-chocbox .bx{fill:#d4af55;}.dwcc-chocbox .tray{fill:#3a1a10;}',
    '.dwcc-chocbox .c0{fill:#6b3a22;}.dwcc-chocbox .c1{fill:#2a140c;}.dwcc-chocbox .c2{fill:#f1e4c2;}.dwcc-chocbox .sw{fill:none;stroke:#d4af55;stroke-width:1;stroke-linecap:round;}',
    '.dwcc-chocbox .lidg{transform-origin:60px 44px;animation:dwcc-lid 4s ease-in-out infinite;}',
    '.dwcc-chocbox .pop{fill:#c8102e;transform-origin:68px 68px;animation:dwcc-beat 2.2s ease-in-out infinite;}',
    '.dwcc-chocbox .tw{fill:#ffffff;transform-box:fill-box;transform-origin:center;animation:dwcc-twinkle 2.4s ease-in-out infinite;}',
    '.dwcc-wcfire .halo{fill:#ffd166;transform-origin:60px 86px;animation:dwcc-halo 2.2s ease-in-out infinite;}',
    '.dwcc-wctie .tie{animation:dwcc-tiepop 3.6s ease-in-out infinite;}',
    '@keyframes dwcc-tiepop{0%,100%{transform:translateY(8px);}40%,70%{transform:translateY(-4px);}}',
    '.dwcc-wcwhisky .ice{animation:dwcc-bob 3s ease-in-out infinite alternate;}.dwcc-wcwhisky .shine{fill:none;stroke:#ffffff;stroke-width:3;stroke-linecap:round;animation:dwcc-gleam 2.8s ease-in-out infinite;}',
    '.dwcc-wctractor .chug{animation:dwcc-chug 0.35s ease-in-out infinite alternate;}',
    '@keyframes dwcc-chug{from{transform:translateY(0);}to{transform:translateY(-1.6px);}}',
    '.dwcc-wctractor .puff{fill:#c9d6e2;opacity:0;animation:dwcc-steam 2.7s ease-out infinite;}',
    '.dwcc-wcbinos .nose{fill:#e5414f;animation:dwcc-gleam 1.6s ease-in-out infinite;}.dwcc-wcbinos .trail{fill:#d4af55;animation:dwcc-gleam 1.6s ease-in-out infinite;}',
    '.dwcc-wcbinos .gl{fill:none;stroke:#ffffff;stroke-width:2;stroke-linecap:round;animation:dwcc-gleam 2.6s ease-in-out infinite;}',
    '.dwcc-pet .btie{transform-origin:60px 81px;animation:dwcc-beat 2.6s ease-in-out infinite;}',
    '.dwcc-pet .sniff{fill:none;stroke:#ffffff;stroke-width:1.6;stroke-linecap:round;animation:dwcc-gleam 1.4s ease-in-out infinite;}.dwcc-light .dwcc-pet .sniff{stroke:var(--a2);}',
    '.dwcc-gnome .snowg{fill:var(--a4);}.dwcc-gnome .coat{fill:#2f6b4f;}.dwcc-gnome .belt{fill:#3a2a20;}.dwcc-gnome .buckle{fill:none;stroke:#d4af55;stroke-width:1.6;}',
    '.dwcc-gnome .boot{fill:#3a2a20;}.dwcc-gnome .beard,.dwcc-gnome .tache{fill:#ffffff;stroke:#d9d2c8;stroke-width:0.8;}.dwcc-gnome .nose{fill:#f4b7a0;}',
    '.dwcc-gnome .red{fill:#c8102e;}.dwcc-gnome .brim,.dwcc-gnome .pom{fill:#ffffff;stroke:#d9d2c8;stroke-width:0.8;}.dwcc-gnome .gb{fill:#d4af55;}.dwcc-gnome .gr{fill:#c8102e;}',
    '.dwcc-gnome .hat{transform-origin:60px 56px;animation:dwcc-sway 1.8s ease-in-out infinite alternate;}',
    '.dwcc-shovel .frame{fill:#ffffff;stroke:var(--a2);stroke-width:1.2;}.dwcc-shovel .door{fill:#c8102e;}.dwcc-shovel .wr{fill:none;stroke:#2f7d4f;stroke-width:2.6;}.dwcc-shovel .knob{fill:#d4af55;}',
    '.dwcc-shovel .lamp{fill:#ffd166;animation:dwcc-gleam 2.4s ease-in-out infinite;}.dwcc-shovel .way{fill:var(--a4);}',
    '.dwcc-shovel .pile,.dwcc-shovel .bsnow{fill:#ffffff;stroke:var(--a3);stroke-width:1;}.dwcc-shovel .chunk{fill:#ffffff;stroke:var(--a3);stroke-width:0.6;opacity:0;animation:dwcc-snowtoss 1.8s ease-out infinite;}',
    '@keyframes dwcc-snowtoss{0%{transform:translate(0,0);opacity:0;}15%{opacity:1;}100%{transform:translate(-22px,-30px);opacity:0;}}',
    '.dwcc-shovel .handle{fill:none;stroke:#8a5a3b;stroke-width:3.4;stroke-linecap:round;}.dwcc-shovel .grip{fill:#3a2a20;}.dwcc-shovel .blade{fill:var(--a2);}',
    '.dwcc-shovel .shov{transform-origin:30px 38px;animation:dwcc-wobble 1.8s ease-in-out infinite alternate;}',
    '@keyframes dwcc-srcur{0%,50%{opacity:1;}51%,100%{opacity:0;}}',
    '@keyframes dwcc-srcurmove{0%,12%{transform:translateX(0);}70%,100%{transform:translateX(-62px);}}',
    '@keyframes dwcc-srnote{0%,15%{transform:translateY(18px);}60%,100%{transform:translateY(0);}}',
    '@keyframes dwcc-srpour{from{stroke-dashoffset:0;}to{stroke-dashoffset:-14;}}',
    '@keyframes dwcc-srstick{0%{transform:scale(1.3);opacity:0;}18%,100%{transform:scale(1);opacity:1;}}',
    '@keyframes dwcc-srarc{0%,8%{stroke-dashoffset:130;}45%,100%{stroke-dashoffset:0;}}',
    '@keyframes dwcc-srcloud{0%,20%{transform:translateX(0);opacity:1;}70%,100%{transform:translateX(30px);opacity:0.25;}}',
    '@keyframes dwcc-srsun{0%,20%{opacity:0.4;}70%,100%{opacity:1;}}',
    '@keyframes dwcc-srstomp{0%,100%{transform:translateY(-14px);}40%,62%{transform:translateY(0);}}',
    '@keyframes dwcc-srsplashl{0%,38%{opacity:0;transform:translate(0,0);}46%{opacity:1;}75%,100%{opacity:0;transform:translate(-10px,-14px);}}',
    '@keyframes dwcc-srsplashr{0%,38%{opacity:0;transform:translate(0,0);}46%{opacity:1;}75%,100%{opacity:0;transform:translate(10px,-14px);}}',
    '@keyframes dwcc-srzip{0%,15%{transform:translateX(0);}65%,100%{transform:translateX(-40px);}}',
    '@keyframes dwcc-sreyes{0%,40%{transform:translateX(0);}50%,90%{transform:translateX(3px);}}',
    '@keyframes dwcc-srrub{from{transform:translateX(-6px);}to{transform:translateX(6px);}}',
    '@keyframes dwcc-srfade{0%,20%{opacity:1;}80%,100%{opacity:0.12;}}',
    '@keyframes dwcc-srout{0%,40%{opacity:1;}55%,100%{opacity:0;}}',
    '@keyframes dwcc-srin{0%,40%{opacity:0;transform:scale(0.7);}55%,100%{opacity:1;transform:scale(1);}}',
    '@keyframes dwcc-srdrop{0%{transform:translateY(-10px);opacity:0;}20%{opacity:1;}100%{transform:translateY(18px);opacity:0;}}',
    '@keyframes dwcc-srdel{0%,12%{transform:scaleX(1);}70%,100%{transform:scaleX(0);}}',
    '@keyframes dwcc-srpress{0%,100%{transform:translateY(0);}50%{transform:translateY(3px);}}',
    '.dwcc-wctulipjar .bq{transform-origin:60px 70px;animation:dwcc-sway 3.4s ease-in-out infinite alternate;}',
    '.dwcc-wctulipjar .tag{transform-origin:78px 66px;animation:dwcc-sway 2.6s ease-in-out infinite alternate-reverse;}',
    '.dwcc-wctulipjar .str{fill:none;stroke:#8a5a3b;stroke-width:0.9;}.dwcc-wctulipjar .tt{fill:#b05a7a;font-family:"Playfair Display",Georgia,serif;font-style:italic;font-size:8.5px;text-anchor:middle;}',
    '.dwcc-wcsnote .nt{animation:dwcc-srnote 4s ease-in-out infinite alternate;}',
    '.dwcc-wcsnote .nx{fill:#6b2760;font-family:"Playfair Display",Georgia,serif;font-style:italic;font-size:10px;text-anchor:middle;}',
    '.dwcc-wcsnote .nl{fill:none;stroke:#c9a3bf;stroke-width:1.3;stroke-linecap:round;}',
    '.dwcc-wcolive .br{transform-origin:18px 98px;animation:dwcc-sway 3.6s ease-in-out infinite alternate;}',
    '.dwcc-wcteapour .pour{fill:none;stroke:#c57a2b;stroke-width:2.6;stroke-linecap:round;stroke-dasharray:4 3;opacity:0.85;animation:dwcc-srpour 0.6s linear infinite;}',
    '.dwcc-wcteapour .steam{fill:none;stroke:var(--a2);stroke-width:1.8;stroke-linecap:round;opacity:0;animation:dwcc-steam 3s ease-out infinite;}',
    '.dwcc-wcplaster .pl{transform-origin:60px 66px;animation:dwcc-srstick 4.5s ease-out infinite;}',
    '.dwcc-wcplaster .twk,.dwcc-wcspeech .twk{fill:#d4af55;opacity:0.6;transform-box:fill-box;transform-origin:center;animation:dwcc-twinkle 2.4s ease-in-out infinite;}',
    '.dwcc-sorrycat .dsy{transform-origin:64px 118px;animation:dwcc-sway 2.8s ease-in-out infinite alternate;}',
    '.dwcc-wflag .mound{fill:rgba(255,255,255,0.18);}.dwcc-wflag .pole{fill:#d8c7a8;}.dwcc-wflag .knob{fill:var(--a3);}',
    '.dwcc-wflag .fl{transform-origin:62px 42px;animation:dwcc-flag 1.3s ease-in-out infinite alternate;}',
    '.dwcc-wflag .cloth{fill:#ffffff;}.dwcc-wflag .crease{fill:none;stroke:#d4dde2;stroke-width:1.4;stroke-linecap:round;}',
    '.dwcc-wflag .tw,.dwcc-sorrypuz .tw{fill:var(--a3);opacity:0.6;transform-box:fill-box;transform-origin:center;animation:dwcc-twinkle 2.4s ease-in-out infinite;}',
    '.dwcc-rainclear .sun{fill:#f4b860;animation:dwcc-srsun 6s ease-in-out infinite alternate;}',
    '.dwcc-rainclear .arc{fill:none;stroke-width:5;stroke-linecap:round;stroke-dasharray:130;opacity:0.85;animation:dwcc-srarc 6s ease-in-out infinite alternate;}',
    '.dwcc-rainclear .cl{animation:dwcc-srcloud 6s ease-in-out infinite alternate;}.dwcc-rainclear .cloud{fill:#ffffff;stroke:#c9b8c4;stroke-width:1.4;}',
    '.dwcc-rainclear .drop{fill:none;stroke:#6fa8dc;stroke-width:1.8;stroke-linecap:round;animation:dwcc-rain-s 1.3s linear infinite;}',
    '.dwcc-sorrypuz .pzl{animation:dwcc-puzl 4s ease-in-out infinite;}.dwcc-sorrypuz .pzr{animation:dwcc-puzr 4s ease-in-out infinite;}',
    '.dwcc-sorrypuz .pa{fill:var(--a3);stroke:var(--a1);stroke-width:1.4;}.dwcc-sorrypuz .pb{fill:var(--a4);stroke:var(--a1);stroke-width:1.4;}',
    '.dwcc-sorrypuz .gl{fill:none;stroke:#ffffff;stroke-width:2.6;stroke-linecap:round;opacity:0.6;}',
    '.dwcc-sorrypuz .sp{fill:#ffffff;transform-box:fill-box;transform-origin:center;animation:dwcc-twinkle 4s ease-in-out infinite;}',
    '.dwcc-puddleboot .pud{fill:#6fa8dc;opacity:0.55;}.dwcc-puddleboot .ring{fill:none;stroke:#ffffff;stroke-width:1.4;opacity:0.7;}',
    '.dwcc-puddleboot .bt{animation:dwcc-srstomp 2.4s ease-in-out infinite;}.dwcc-puddleboot .boot{fill:#f2b544;}.dwcc-puddleboot .band{fill:#e08a00;}.dwcc-puddleboot .sole{fill:#5a3d00;}',
    '.dwcc-puddleboot .shine{fill:none;stroke:#ffffff;stroke-width:2.6;stroke-linecap:round;opacity:0.55;}',
    '.dwcc-puddleboot .spl{fill:#6fa8dc;opacity:0;}.dwcc-puddleboot .spl.l{animation:dwcc-srsplashl 2.4s ease-out infinite;}.dwcc-puddleboot .spl.r{animation:dwcc-srsplashr 2.4s ease-out infinite;}',
    '.dwcc-zipface .face{fill:#f2c14e;stroke:#e0a92a;stroke-width:1.6;}.dwcc-zipface .blush{fill:#f08a7a;opacity:0.45;}',
    '.dwcc-zipface .brow{fill:none;stroke:#5a3d00;stroke-width:2.4;stroke-linecap:round;}.dwcc-zipface .eye{fill:#3a2a1a;}',
    '.dwcc-zipface .eyes{animation:dwcc-sreyes 3.6s ease-in-out infinite;}',
    '.dwcc-zipface .zl{fill:none;stroke:#8a8f96;stroke-width:2;}.dwcc-zipface .zt{fill:#8a8f96;}',
    '.dwcc-zipface .pull{animation:dwcc-srzip 3.2s ease-in-out infinite alternate;}.dwcc-zipface .pb{fill:#b8bdc4;stroke:#6d7278;stroke-width:1;}',
    '.dwcc-zipface .pr{fill:none;stroke:#6d7278;stroke-width:1.6;}.dwcc-zipface .pc{fill:none;stroke:#6d7278;stroke-width:1.6;}',
    '.dwcc-wceraser .scr path{fill:none;stroke:#3a3a3a;stroke-width:1.5;stroke-linecap:round;}.dwcc-wceraser .scr{animation:dwcc-srfade 4s ease-in-out infinite alternate;}',
    '.dwcc-wceraser .pen{animation:dwcc-srrub 0.5s ease-in-out infinite alternate;}',
    '.dwcc-wceraser .crumb{fill:#e7a9bf;animation:dwcc-gleam 1.4s ease-in-out infinite;}',
    '.dwcc-wcspeech .bb{transform-origin:60px 60px;animation:dwcc-bob 2.8s ease-in-out infinite alternate;}',
    '.dwcc-wcspeech .jm path{fill:none;stroke:#4a2235;stroke-width:1.8;stroke-linecap:round;}.dwcc-wcspeech .jm{animation:dwcc-srout 5s ease-in-out infinite alternate;}',
    '.dwcc-wcspeech .hh{fill:#b05a7a;transform-box:fill-box;transform-origin:center;animation:dwcc-srin 5s ease-in-out infinite alternate;}',
    '.dwcc-wchpie .steam{fill:none;stroke:var(--a2);stroke-width:1.8;stroke-linecap:round;opacity:0;animation:dwcc-steam 3s ease-out infinite;}',
    '.dwcc-wchpie .stk{fill:none;stroke:#8a5a3b;stroke-width:1.4;}.dwcc-wchpie .pick{transform-origin:40px 64px;animation:dwcc-sway 2.4s ease-in-out infinite alternate;}',
    '.dwcc-wchpie .pt{fill:#8a5a3b;font-family:"Playfair Display",Georgia,serif;font-style:italic;font-size:6.6px;text-anchor:middle;}',
    '.dwcc-sorrykennel .wall{fill:#d9a45f;}.dwcc-sorrykennel .roof{fill:#8a3b2a;}.dwcc-sorrykennel .door{fill:#3a2420;}',
    '.dwcc-sorrykennel .sign rect{fill:#fffaf0;stroke:#8a3b2a;stroke-width:1;}.dwcc-sorrykennel .sign text{fill:#8a3b2a;font-family:"DM Sans",Arial,sans-serif;font-weight:700;font-size:6.4px;letter-spacing:0.6px;text-anchor:middle;}',
    '.dwcc-rewind .rw{fill:var(--a3);animation:dwcc-gleam 1.2s ease-in-out infinite;}',
    '.dwcc-rewind .body{fill:var(--a4);}.dwcc-rewind .lab{fill:#ffffff;}.dwcc-rewind .win{fill:#3a3226;}.dwcc-rewind .base{fill:#d9cba5;}.dwcc-rewind .hole{fill:#3a3226;}',
    '.dwcc-rewind .lt{fill:#3a3226;font-family:"Playfair Display",Georgia,serif;font-style:italic;font-size:7.5px;text-anchor:middle;}',
    '.dwcc-rewind .reel circle{fill:#f1e4c2;}.dwcc-rewind .reel path{fill:none;stroke:#3a3226;stroke-width:1.6;}.dwcc-rewind .reel{animation:dwcc-spin 1.4s linear infinite reverse;}',
    '.dwcc-wccolander .lt{fill:#3d2b22;font-family:"Playfair Display",Georgia,serif;font-style:italic;font-weight:700;font-size:13px;text-anchor:middle;opacity:0;animation:dwcc-srdrop 2.6s ease-in infinite;}',
    '.dwcc-wccolander .lt.top{font-size:10px;}',
    '.dwcc-bkspace .scr{fill:#ffffff;opacity:0.95;}.dwcc-bkspace .txt{fill:var(--a2);transform-box:fill-box;transform-origin:left center;animation:dwcc-srdel 3.2s ease-in-out infinite;}',
    '.dwcc-bkspace .cur{fill:var(--a3);animation:dwcc-srcur 1s linear infinite;}.dwcc-bkspace .curg{animation:dwcc-srcurmove 3.2s ease-in-out infinite;}',
    '.dwcc-bkspace .kbase{fill:#9fb0bd;}.dwcc-bkspace .kcap{fill:#e9eef2;stroke:#c6d1d9;stroke-width:1;}',
    '.dwcc-bkspace .key{animation:dwcc-srpress 0.53s ease-in-out infinite;}.dwcc-bkspace .glyph{fill:none;stroke:#2d3e4b;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round;}',
    '@keyframes dwcc-srcrawl{from{transform:translateX(-6px);}to{transform:translateX(6px);}}',
    '@keyframes dwcc-srtrail{0%{opacity:0;}40%{opacity:0.7;}100%{opacity:0;}}',
    '@keyframes dwcc-srshake{0%,100%{transform:rotate(0deg);}10%,30%,50%{transform:rotate(-6deg);}20%,40%{transform:rotate(6deg);}60%{transform:rotate(0deg);}}',
    '@keyframes dwcc-srflutter{0%,60%,100%{transform:rotate(0deg);}70%{transform:rotate(-4deg);}80%{transform:rotate(2deg);}}',
    '@keyframes dwcc-srdeflate{0%,25%{transform:scale(1) rotate(0deg);}70%,100%{transform:scale(0.82,0.74) rotate(8deg);}}',
    '@keyframes dwcc-srpssst{0%{opacity:0;transform:translate(0,0);}30%{opacity:0.8;}100%{opacity:0;transform:translate(8px,4px);}}',
    '@keyframes dwcc-srbadge{0%,70%,100%{transform:scale(1);}80%{transform:scale(1.25);}90%{transform:scale(0.95);}}',
    '@keyframes dwcc-srcupl{0%,30%{transform:translateX(-6px) rotate(-4deg);}60%,100%{transform:translateX(0) rotate(0deg);}}',
    '@keyframes dwcc-srcupr{0%,30%{transform:translateX(6px) rotate(4deg);}60%,100%{transform:translateX(0) rotate(0deg);}}',
    '@keyframes dwcc-srleaf{0%{transform:translate(0,0) rotate(0deg);opacity:0;}10%{opacity:1;}100%{transform:translate(14px,72px) rotate(200deg);opacity:0;}}',
    '@keyframes dwcc-srperk{0%,30%{transform:rotate(-38deg);}75%,100%{transform:rotate(0deg);}}',
    '@keyframes dwcc-srdrip{0%{transform:translateY(0);opacity:0;}20%{opacity:0.9;}100%{transform:translateY(26px);opacity:0;}}',
    '@keyframes dwcc-srtumble{0%{transform:translate(-10px,84px) rotate(0deg);}100%{transform:translate(130px,84px) rotate(540deg);}}',
    '@keyframes dwcc-srbounce{0%,100%{transform:translateY(0);}50%{transform:translateY(-10px);}}',
    '@keyframes dwcc-srdangle{from{transform:translateY(0);}to{transform:translateY(10px);}}',
    '@keyframes dwcc-srwrite{0%{stroke-dashoffset:200;}60%,100%{stroke-dashoffset:0;}}',
    '.dwcc-wcslice .twk,.dwcc-wcparcel .twk{fill:#d4af55;opacity:0.6;transform-box:fill-box;transform-origin:center;animation:dwcc-twinkle 2.4s ease-in-out infinite;}',
    '.dwcc-wcmissed .mo{fill:#ffffff;font-family:"DM Sans",Arial,sans-serif;font-weight:700;font-size:7px;letter-spacing:1.2px;text-anchor:middle;}',
    '.dwcc-wcmissed .dn{fill:#4a2235;font-family:"DM Sans",Arial,sans-serif;font-size:6.6px;text-anchor:middle;}',
    '.dwcc-wcmissed .ring{fill:none;stroke:#c8102e;stroke-width:1.8;stroke-linecap:round;stroke-dasharray:200;animation:dwcc-srwrite 3.6s ease-in-out infinite alternate;}',
    '.dwcc-wcmissed .stk{transform-origin:76px 70px;animation:dwcc-srflutter 3s ease-in-out infinite;}',
    '.dwcc-wcmissed .oo{fill:#5a3d00;font-family:"Playfair Display",Georgia,serif;font-style:italic;font-size:8.5px;text-anchor:middle;}',
    '.dwcc-wcsnail .sn{animation:dwcc-srcrawl 3.6s ease-in-out infinite alternate;}',
    '.dwcc-wcsnail .tr{fill:none;stroke:#ffffff;stroke-width:2;stroke-linecap:round;animation:dwcc-srtrail 2.4s ease-in-out infinite;}',
    '.dwcc-wcparcel .pc{transform-origin:57px 98px;animation:dwcc-wobble 2.6s ease-in-out infinite alternate;}',
    '.dwcc-wcparcel .tg{transform-origin:74px 36px;animation:dwcc-sway 2.2s ease-in-out infinite alternate;}',
    '.dwcc-wcparcel .str{fill:none;stroke:#8a5a3b;stroke-width:0.9;}.dwcc-wcparcel .tt{fill:#8a5a3b;font-family:"Playfair Display",Georgia,serif;font-style:italic;font-size:7px;text-anchor:middle;}',
    '.dwcc-wcpostbox .env{animation:dwcc-bob 2.4s ease-in-out infinite alternate;}',
    '.dwcc-wcpostbox .q{fill:var(--a2);font-family:"Playfair Display",Georgia,serif;font-size:16px;animation:dwcc-gleam 1.8s ease-in-out infinite;}',
    '.dwcc-latecat .lcw .hand,.dwcc-latecat .lcw .hand2{fill:none;stroke:#5c2d4e;stroke-width:1.6;stroke-linecap:round;}',
    '.dwcc-latecat .lcw .hand{transform-origin:60px 100px;animation:dwcc-spin 2s linear infinite;}',
    '.dwcc-alarm .shake{transform-origin:60px 64px;animation:dwcc-srshake 1.6s ease-in-out infinite;}',
    '.dwcc-alarm .bell,.dwcc-alarm .ham{fill:var(--a2);}.dwcc-alarm .leg{fill:none;stroke:var(--a1);stroke-width:4;stroke-linecap:round;}',
    '.dwcc-alarm .rim{fill:var(--a2);}.dwcc-alarm .dial{fill:#ffffff;}.dwcc-alarm .tk{fill:none;stroke:var(--a1);stroke-width:2;stroke-linecap:round;}',
    '.dwcc-alarm .hh,.dwcc-alarm .mm{fill:none;stroke:var(--a1);stroke-width:2.6;stroke-linecap:round;}.dwcc-alarm .pin{fill:var(--a3);}',
    '.dwcc-alarm .wave{fill:none;stroke:var(--a3);stroke-width:2.4;stroke-linecap:round;animation:dwcc-gleam 0.8s ease-in-out infinite;}',
    '.dwcc-sticky .n3{fill:#f4a7c0;}.dwcc-sticky .n2{fill:#9fd0ef;}.dwcc-sticky .n1{fill:#ffe27a;}.dwcc-sticky .curl{fill:#f2c14e;}',
    '.dwcc-sticky .top{transform-origin:59px 34px;animation:dwcc-srflutter 2.6s ease-in-out infinite;}',
    '.dwcc-sticky .t1,.dwcc-sticky .t2{fill:#3b2a63;font-family:"Playfair Display",Georgia,serif;font-style:italic;text-anchor:middle;}.dwcc-sticky .t1{font-size:8px;}.dwcc-sticky .t2{font-size:10px;}',
    '.dwcc-sticky .ul{fill:none;stroke:#e5654e;stroke-width:1.6;stroke-linecap:round;}.dwcc-sticky .pin circle{fill:#e5654e;}.dwcc-sticky .pin path{stroke:#8a8f96;stroke-width:1.4;}',
    '.dwcc-deflate .str{fill:none;stroke:#c9d6f2;stroke-width:1.4;}.dwcc-deflate .skin{fill:var(--a3);}.dwcc-deflate .knot{fill:var(--a3);}',
    '.dwcc-deflate .bal{transform-origin:60px 80px;animation:dwcc-srdeflate 4s ease-in-out infinite alternate;}',
    '.dwcc-deflate .sh{fill:none;stroke:#ffffff;stroke-width:3;stroke-linecap:round;opacity:0.5;}',
    '.dwcc-deflate .ey,.dwcc-deflate .mo{fill:none;stroke:var(--a1);stroke-width:2;stroke-linecap:round;}',
    '.dwcc-deflate .ps{fill:none;stroke:#ffffff;stroke-width:1.6;stroke-linecap:round;animation:dwcc-srpssst 1.4s ease-out infinite;}',
    '.dwcc-wcmcalls .msg rect{fill:#b38ad9;opacity:0.85;}.dwcc-wcmcalls .msg rect:nth-child(2){fill:#ffffff;}',
    '.dwcc-wcmcalls .badge{transform-origin:82px 20px;animation:dwcc-srbadge 2.4s ease-in-out infinite;}.dwcc-wcmcalls .badge circle{fill:#e5414f;}',
    '.dwcc-wcmcalls .badge text{fill:#ffffff;font-family:"DM Sans",Arial,sans-serif;font-weight:700;font-size:9px;text-anchor:middle;}',
    '.dwcc-wcmcalls .bz{fill:none;stroke:#7b62c9;stroke-width:2;stroke-linecap:round;animation:dwcc-gleam 0.9s ease-in-out infinite;}',
    '.dwcc-wccoffee2 .steam{fill:none;stroke:var(--a2);stroke-width:1.8;stroke-linecap:round;opacity:0;animation:dwcc-steam 3s ease-out infinite;}',
    '.dwcc-wccoffee2 .cl{transform-origin:42px 100px;animation:dwcc-srcupl 4s ease-in-out infinite alternate;}.dwcc-wccoffee2 .cr{transform-origin:78px 100px;animation:dwcc-srcupr 4s ease-in-out infinite alternate;}',
    '.dwcc-wccoffee2 .hrt{fill:#ffffff;opacity:0.9;}',
    '.dwcc-wcpbench .rs{fill:#4a2235;font-family:"Playfair Display",Georgia,serif;font-style:italic;font-size:6.4px;text-anchor:middle;}',
    '.dwcc-wcpbench .lf{opacity:0;animation:dwcc-srleaf 5.4s linear infinite;}',
    '.dwcc-wcbrace .br{transform-origin:60px 60px;animation:dwcc-sway 3s ease-in-out infinite alternate;}',
    '.dwcc-wcbrace .bl{fill:#4a2235;font-family:"DM Sans",Arial,sans-serif;font-weight:700;font-size:8.5px;text-anchor:middle;}',
    '.dwcc-wcwater .can{transform-origin:34px 56px;animation:dwcc-tilt 4s ease-in-out infinite;}',
    '.dwcc-wcwater .drp{fill:none;stroke:#6fa8dc;stroke-width:1.8;stroke-linecap:round;opacity:0;animation:dwcc-srdrip 1.2s linear infinite;}',
    '.dwcc-wcwater .perk{transform-origin:78px 80px;animation:dwcc-srperk 4s ease-in-out infinite alternate;}',
    '.dwcc-balldog .bll{animation:dwcc-srbounce 1s ease-in-out infinite;}',
    '.dwcc-tincan .wire{fill:none;stroke:#8a6a4a;stroke-width:1.4;}.dwcc-tincan .can{fill:#c9d1d8;stroke:#8a8f96;stroke-width:1.2;}.dwcc-tincan .can.b{fill:#e5654e;}',
    '.dwcc-tincan .lip{fill:#8a8f96;}.dwcc-tincan .rib{fill:none;stroke:#8a8f96;stroke-width:1;}',
    '.dwcc-tincan .sw{fill:none;stroke:var(--a2);stroke-width:2.2;stroke-linecap:round;animation:dwcc-soundwave 1.6s ease-out infinite;}',
    '.dwcc-tincan .hrt{fill:var(--a3);transform-box:fill-box;transform-origin:center;animation:dwcc-beat 1.8s ease-in-out infinite;}',
    '.dwcc-tumble .gr{fill:#e8d3a0;}.dwcc-tumble .cac path{fill:#7fa06a;}',
    '.dwcc-tumble .tw{animation:dwcc-srtumble 4.5s linear infinite;}.dwcc-tumble .tws ellipse{fill:none;stroke:#a07a4a;stroke-width:1.6;}',
    '.dwcc-tumble .dust{fill:#d9c08a;animation:dwcc-puff 2s ease-out infinite;}',
    '.dwcc-cobweb .bub{fill:#ffffff;opacity:0.92;}.dwcc-cobweb .dt{fill:#9aa4ad;animation:dwcc-typedot 1.2s ease-in-out infinite;}',
    '.dwcc-cobweb .web path{fill:none;stroke:#9aa4ad;stroke-width:0.8;}',
    '.dwcc-cobweb .spd{animation:dwcc-srdangle 2.2s ease-in-out infinite alternate;}.dwcc-cobweb .thr{fill:none;stroke:#9aa4ad;stroke-width:0.8;}',
    '.dwcc-cobweb .bod{fill:#2d3e4b;}.dwcc-cobweb .lg{fill:none;stroke:#2d3e4b;stroke-width:1.2;stroke-linecap:round;}',
    '@keyframes dwcc-xhsmoke{0%{transform:translateY(0) scale(0.6);opacity:0;}30%{opacity:0.6;}100%{transform:translateY(-26px) scale(1.4);opacity:0;}}',
    '@keyframes dwcc-xhbulb{0%,100%{opacity:0.35;}50%{opacity:1;}}',
    '@keyframes dwcc-xhturn{0%,100%{transform:rotate(-10deg);}50%{transform:rotate(18deg);}}',
    '@keyframes dwcc-xhjiggle{0%,100%{transform:rotate(-2deg);}50%{transform:rotate(2deg) translateY(-2px);}}',
    '@keyframes dwcc-xhbubble{0%{transform:translateY(0);opacity:0;}20%{opacity:0.9;}100%{transform:translateY(-30px);opacity:0;}}',
    '@keyframes dwcc-xhpearl{0%,100%{opacity:0.75;}50%{opacity:1;}}',
    '.dwcc-wcgrill .smk{fill:#c9c3bd;opacity:0;animation:dwcc-xhsmoke 2.4s ease-out infinite;}',
    '.dwcc-wcfairy .fb{animation:dwcc-xhbulb 1.6s ease-in-out infinite;}',
    '.dwcc-wctools .wr{transform-origin:92px 30px;animation:dwcc-xhturn 2.2s ease-in-out infinite;}',
    '.dwcc-wctools .twk,.dwcc-wcpearls .twk,.dwcc-wcpjs .twk{fill:#d4af55;opacity:0.6;transform-box:fill-box;transform-origin:center;animation:dwcc-twinkle 2.4s ease-in-out infinite;}',
    '.dwcc-wcladder .lb{animation:dwcc-xhbulb 1.8s ease-in-out infinite;}.dwcc-wcladder .loose{fill:none;stroke:#2f7d4f;stroke-width:1.4;}',
    '.dwcc-wcbmug .steam{fill:none;stroke:var(--a2);stroke-width:1.8;stroke-linecap:round;opacity:0;animation:dwcc-steam 3s ease-out infinite;}',
    '.dwcc-wcbmug .t1{fill:#9e0c24;font-family:"DM Sans",Arial,sans-serif;font-weight:700;font-size:5.6px;letter-spacing:0.6px;text-anchor:middle;}',
    '.dwcc-wcbmug .t2{fill:#9e0c24;font-family:"Playfair Display",Georgia,serif;font-style:italic;font-size:10.5px;text-anchor:middle;}',
    '.dwcc-beardcat .shat{transform-origin:60px 40px;animation:dwcc-wobble 2.6s ease-in-out infinite alternate;}',
    '.dwcc-beardcat .tw,.dwcc-tinselpup .tw,.dwcc-santaheart .tw{fill:var(--a3);opacity:0.6;transform-box:fill-box;transform-origin:center;animation:dwcc-twinkle 2.4s ease-in-out infinite;}',
    '.dwcc-remotedog .q{fill:var(--a3);font-family:"Playfair Display",Georgia,serif;font-size:18px;animation:dwcc-gleam 1.8s ease-in-out infinite;}',
    '.dwcc-wrapfail .bx{transform-origin:60px 100px;animation:dwcc-xhjiggle 1.4s ease-in-out infinite;}',
    '.dwcc-wrapfail .paper{fill:var(--a2);}.dwcc-wrapfail .rip{fill:#c8955f;}.dwcc-wrapfail .ribbon{fill:none;stroke:#d9a441;stroke-width:4;}',
    '.dwcc-wrapfail .tape{fill:#eef2f4;opacity:0.85;}.dwcc-wrapfail .bow{fill:#d9a441;}.dwcc-wrapfail .roll{fill:none;stroke:#cfd6db;stroke-width:4;}',
    '.dwcc-santaheart .hb{transform-origin:60px 70px;animation:dwcc-beat 1.8s ease-in-out infinite;}.dwcc-santaheart .hrt{fill:#c8102e;}',
    '.dwcc-santaheart .gl{fill:none;stroke:#ffffff;stroke-width:3;stroke-linecap:round;opacity:0.5;}',
    '.dwcc-santaheart .hat{transform-origin:60px 46px;animation:dwcc-wobble 2.6s ease-in-out infinite alternate;}',
    '.dwcc-santaheart .red{fill:#9e0c24;}.dwcc-santaheart .trim,.dwcc-santaheart .pom{fill:#ffffff;}',
    '.dwcc-wcwbq .bq{transform-origin:60px 64px;animation:dwcc-sway 3.2s ease-in-out infinite alternate;}',
    '.dwcc-wcbath .bub{fill:#ffffff;stroke:#c9b8c4;stroke-width:0.8;opacity:0;animation:dwcc-xhbubble 3s ease-out infinite;}',
    '.dwcc-wcpearls .prl{fill:#fbf6ee;stroke:#d9cdbb;stroke-width:0.8;animation:dwcc-xhpearl 2.4s ease-in-out infinite;}',
    '.dwcc-wcpjs .bw{transform-origin:60px 44px;animation:dwcc-pulse 2.4s ease-in-out infinite;}',
    '.dwcc-wccjar .halo{fill:#ffd166;transform-origin:60px 40px;animation:dwcc-halo 2.8s ease-in-out infinite;}',
    '.dwcc-wccjar .cl{fill:#4a2235;font-family:"Playfair Display",Georgia,serif;font-style:italic;font-size:7px;text-anchor:middle;}',
    '.dwcc-scarfcat .scf{transform-origin:60px 84px;animation:dwcc-sway 2.4s ease-in-out infinite alternate;}',
    '.dwcc-heartlights .wire{fill:none;stroke:#2f7d4f;stroke-width:1.4;}.dwcc-heartlights .hl{animation:dwcc-xhbulb 1.4s ease-in-out infinite;}',
    '.dwcc-heartlights .c0{fill:#e5414f;}.dwcc-heartlights .c1{fill:#f2b544;}.dwcc-heartlights .c2{fill:#9fd0ef;}.dwcc-heartlights .c3{fill:#f4a7c0;}',
    '.dwcc-hearttree .trunk{fill:#8a5a3b;}.dwcc-hearttree .th{transform-box:fill-box;transform-origin:center;animation:dwcc-beat 2.4s ease-in-out infinite;}',
    '.dwcc-hearttree .c0{fill:#2f7d4f;}.dwcc-hearttree .c1{fill:#3d8a55;}.dwcc-hearttree .c2{fill:#4f9a62;}.dwcc-hearttree .c3{fill:#e5414f;}',
    '.dwcc-hearttree .star{fill:#ffc861;transform-box:fill-box;transform-origin:center;animation:dwcc-pulse 2s ease-in-out infinite;}',
    '@keyframes dwcc-xpbat{0%,100%{transform:rotate(0deg);}40%{transform:rotate(-22deg);}55%{transform:rotate(4deg);}}',
    '@keyframes dwcc-xplid{0%,100%{transform:rotate(0deg);}50%{transform:rotate(-8deg);}}',
    '@keyframes dwcc-xpstep{0%,8%{opacity:0;}16%,80%{opacity:1;}100%{opacity:0;}}',
    '@keyframes dwcc-xpnose{0%,100%{opacity:0.75;}50%{opacity:1;filter:drop-shadow(0 0 3px #ff5a5a);}}',
    '@keyframes dwcc-xpswat{0%,55%,100%{transform:translateX(0);}70%{transform:translateX(-14px);}}',
    '@keyframes dwcc-xpsmudge{0%,100%{opacity:0.15;}50%{opacity:0.55;}}',
    '@keyframes dwcc-xpbounce{0%,100%{transform:translateY(0);}50%{transform:translateY(-6px);}}',
    '.dwcc-wccurl .bd{transform-origin:64px 90px;animation:dwcc-breathe 2.6s ease-in-out infinite alternate;}',
    '.dwcc-wccurl .zz,.dwcc-wcdsleep .zz{fill:var(--a2);font-family:"Playfair Display",Georgia,serif;font-style:italic;font-size:12px;opacity:0;animation:dwcc-zz 2.4s ease-out infinite;}',
    '.dwcc-wccbauble .bb{transform-origin:76px 20px;animation:dwcc-swing 1.6s ease-in-out infinite alternate;}',
    '.dwcc-wccbauble .pw{transform-origin:46px 86px;animation:dwcc-xpbat 1.6s ease-in-out infinite;}',
    '.dwcc-wccbox .hd{animation:dwcc-peek 3.2s ease-in-out infinite;}.dwcc-wccbox .eye{fill:#e3b341;}',
    '.dwcc-wccbox .lid{transform-origin:18px 66px;animation:dwcc-xplid 3.2s ease-in-out infinite;}',
    '.dwcc-wccbox .twk,.dwcc-wcdbowl .twk{fill:#d4af55;opacity:0.6;transform-box:fill-box;transform-origin:center;animation:dwcc-twinkle 2.4s ease-in-out infinite;}',
    '.dwcc-wccstock .st{transform-origin:60px 10px;animation:dwcc-sway 2.6s ease-in-out infinite alternate;}',
    '.dwcc-wccstock .ey{fill:#4f8fc0;}.dwcc-wccstock .bl{transform-box:fill-box;transform-origin:center;animation:dwcc-blink 4.4s ease-in-out infinite;}.dwcc-wccstock .ns{fill:#f08aa0;}',
    '.dwcc-wcpaws .pp{opacity:0;animation:dwcc-xpstep 4s ease-in-out infinite;}.dwcc-wcpaws .fish{transform-origin:96px 70px;animation:dwcc-bob 1.8s ease-in-out infinite alternate;}',
    '.dwcc-reincat .rn{fill:#e5414f;animation:dwcc-xpnose 1.4s ease-in-out infinite;}',
    '.dwcc-reincat .tw,.dwcc-catletter .tw,.dwcc-elfpup .tw{fill:var(--a3);opacity:0.6;transform-box:fill-box;transform-origin:center;animation:dwcc-twinkle 2.4s ease-in-out infinite;}',
    '.dwcc-treecat .tr{transform-origin:60px 110px;animation:dwcc-xhjiggle 2.2s ease-in-out infinite;}.dwcc-treecat .t1{fill:#2f7d4f;}.dwcc-treecat .t2{fill:#3d8a55;}.dwcc-treecat .trunk{fill:#6b4a33;}',
    '.dwcc-treecat .b0{fill:#e5414f;}.dwcc-treecat .b1{fill:#f2b544;}.dwcc-treecat .b2{fill:#9fd0ef;}.dwcc-treecat .star{fill:#ffc861;}',
    '.dwcc-treecat .fur{fill:#e0954a;}.dwcc-treecat .eye{fill:#2a2a2a;}.dwcc-treecat .nose{fill:#f08aa0;}.dwcc-treecat .wh{fill:none;stroke:#ffffff;stroke-width:1;}',
    '.dwcc-treecat .face{animation:dwcc-peek 3s ease-in-out infinite;}',
    '.dwcc-yarnb .sw{transform-origin:56px 0px;animation:dwcc-swing 2s ease-in-out infinite alternate;}.dwcc-yarnb .str{fill:none;stroke:#d4af55;stroke-width:1.2;}',
    '.dwcc-yarnb .cap{fill:#d4af55;}.dwcc-yarnb .ball{fill:#c8102e;}.dwcc-yarnb .wrap{fill:none;stroke:#9e0c24;stroke-width:1.6;stroke-linecap:round;}',
    '.dwcc-yarnb .loose{fill:none;stroke:#c8102e;stroke-width:2;stroke-linecap:round;}',
    '.dwcc-yarnb .paw{animation:dwcc-xpswat 2s ease-in-out infinite;}.dwcc-yarnb .pf{fill:#3a3a3a;}.dwcc-yarnb .pb{fill:#f08aa0;}',
    '.dwcc-catletter .lt text{fill:#6b2760;font-family:"Playfair Display",Georgia,serif;font-style:italic;font-size:6px;text-anchor:middle;}',
    '.dwcc-wcdsleep .bd{transform-origin:60px 90px;animation:dwcc-breathe 2.8s ease-in-out infinite alternate;}',
    '.dwcc-wcdjump .sf{fill:#ffffff;}.dwcc-wcdjump .hd{transform-origin:60px 70px;animation:dwcc-nod 2.6s ease-in-out infinite alternate;}',
    '.dwcc-wcbone .bn{transform-origin:60px 64px;animation:dwcc-xpbounce 1.6s ease-in-out infinite;}',
    '.dwcc-wcbone .tg{transform-origin:64px 80px;animation:dwcc-sway 2.2s ease-in-out infinite alternate;}',
    '.dwcc-wcbone .str{fill:none;stroke:#8a5a3b;stroke-width:0.9;}.dwcc-wcbone .tt{fill:#8a5a3b;font-family:"Playfair Display",Georgia,serif;font-style:italic;font-size:7.5px;text-anchor:middle;}',
    '.dwcc-wcdnose .smg{fill:#ffffff;animation:dwcc-xpsmudge 2.6s ease-in-out infinite;}.dwcc-wcdnose .pk{animation:dwcc-peek 3.4s ease-in-out infinite;}',
    '.dwcc-wcdbowl .bt{fill:#ffffff;font-family:"DM Sans",Arial,sans-serif;font-weight:700;font-size:11px;letter-spacing:2px;text-anchor:middle;}',
    '.dwcc-elfpup .eh{transform-origin:60px 40px;animation:dwcc-wobble 2.4s ease-in-out infinite alternate;}',
    '.dwcc-leadgift .lead{fill:none;stroke:#2f7d4f;stroke-width:5;stroke-linecap:round;}.dwcc-leadgift .clip{fill:#d4af55;}',
    '.dwcc-leadgift .col{fill:#c8102e;}.dwcc-leadgift .colin{fill:var(--a1);}.dwcc-leadgift .stitch{fill:none;stroke:#ffffff;stroke-width:1;stroke-dasharray:3 3;}',
    '.dwcc-leadgift .bow{fill:#d4af55;}.dwcc-leadgift .tag{transform-origin:54px 78px;animation:dwcc-swing 1.4s ease-in-out infinite alternate;}',
    '.dwcc-leadgift .ring{fill:none;stroke:#d4af55;stroke-width:1.6;}.dwcc-leadgift .bone{fill:#d4af55;}',
    '.dwcc-leadgift .tag text{fill:var(--a1);font-family:"DM Sans",Arial,sans-serif;font-weight:700;font-size:6px;letter-spacing:0.8px;text-anchor:middle;}',
    '.dwcc-ballstock .bls{animation:dwcc-xpbounce 1.2s ease-in-out infinite;}.dwcc-ballstock .ball{fill:#c6e34a;}.dwcc-ballstock .seam{fill:none;stroke:#ffffff;stroke-width:1.4;}',
    '.dwcc-ballstock .sock{fill:#c8102e;}.dwcc-ballstock .cuff{fill:#ffffff;}.dwcc-ballstock .pb{fill:#ffffff;}',
    '.dwcc-dogsnow .gnd{fill:#ffffff;opacity:0.9;}.dwcc-dogsnow .snow{fill:#ffffff;stroke:#c8dcea;stroke-width:1.4;}.dwcc-dogsnow .btn,.dwcc-dogsnow .eye{fill:#2a2a2a;}',
    '.dwcc-dogsnow .ear{fill:#8a5a3b;}.dwcc-dogsnow .ear.l{transform-origin:46px 32px;animation:dwcc-flop 2s ease-in-out infinite alternate;}.dwcc-dogsnow .ear.r{transform-origin:74px 32px;animation:dwcc-flop 2s ease-in-out infinite alternate-reverse;}',
    '.dwcc-dogsnow .nose{fill:#1a1a1a;}.dwcc-dogsnow .tongue{fill:#f08aa0;}.dwcc-dogsnow .scarf{fill:#c8102e;}.dwcc-dogsnow .arm{fill:none;stroke:#6b4a33;stroke-width:2.6;stroke-linecap:round;}',
    '@keyframes dwcc-ncroll{from{transform:translateX(-5px) rotate(-1deg);}to{transform:translateX(5px) rotate(1deg);}}',
    '@keyframes dwcc-ncsprout{0%,10%{transform:scale(0.4);}60%,100%{transform:scale(1);}}',
    '@keyframes dwcc-ncdash{from{stroke-dashoffset:0;}to{stroke-dashoffset:-20;}}',
    '@keyframes dwcc-ncfloat{from{transform:translateY(8px);}to{transform:translateY(-6px);}}',
    '@keyframes dwcc-ncclimb{0%,8%{transform:translate(24px,95px);}22%,28%{transform:translate(44px,79px);}42%,48%{transform:translate(64px,63px);}62%,68%{transform:translate(84px,47px);}82%,100%{transform:translate(100px,31px);}}',
    '@keyframes dwcc-ncneedle{0%{transform:rotate(0deg);}30%{transform:rotate(200deg);}50%{transform:rotate(150deg);}65%{transform:rotate(190deg);}80%,100%{transform:rotate(180deg);}}',
    '@keyframes dwcc-ncpage{0%,30%{transform:scaleX(1);}60%,100%{transform:scaleX(-1);}}',
    '@keyframes dwcc-ncrock{from{transform:rotate(-5deg);}to{transform:rotate(5deg);}}',
    '.dwcc-wcchbook .ln{fill:none;stroke:#c9a3bf;stroke-width:1.2;stroke-linecap:round;}',
    '.dwcc-wcchbook .cn{fill:#6b2760;font-family:"Playfair Display",Georgia,serif;font-style:italic;font-size:9px;text-anchor:middle;}.dwcc-wcchbook .cn2{fill:#6b2760;font-family:"Libre Bodoni",Georgia,serif;font-size:12px;text-anchor:middle;}',
    '.dwcc-wcchbook .pg{transform-origin:60px 60px;animation:dwcc-ncpage 4s ease-in-out infinite alternate;}.dwcc-wcchbook .pg path{fill:#fffdf6;stroke:#4a3528;stroke-opacity:0.6;stroke-width:0.8;}',
    '.dwcc-wcchbook .rb{fill:#c8102e;}',
    '.dwcc-wcdkey .lt{fill:#fff3c4;opacity:0.55;animation:dwcc-gleam 3s ease-in-out infinite;}',
    '.dwcc-wcdkey .ky{transform-origin:84px 28px;animation:dwcc-sway 2.4s ease-in-out infinite alternate;}.dwcc-wcdkey .str{fill:none;stroke:#8a5a3b;stroke-width:0.9;}',
    '.dwcc-wcdkey .kt{fill:#2f6b8a;font-family:"Playfair Display",Georgia,serif;font-style:italic;font-size:7px;text-anchor:middle;}',
    '.dwcc-wcsuit .sc{transform-origin:60px 100px;animation:dwcc-ncroll 1.6s ease-in-out infinite alternate;}',
    '.dwcc-wcsuit .trl{fill:none;stroke:var(--a2);stroke-width:2;stroke-linecap:round;animation:dwcc-srtrail 1.6s ease-in-out infinite;}',
    '.dwcc-wcsprout .halo{fill:#ffd166;transform-origin:60px 44px;animation:dwcc-halo 2.8s ease-in-out infinite;}',
    '.dwcc-wcsprout .gr{transform-origin:60px 80px;animation:dwcc-ncsprout 4s ease-out infinite alternate;}',
    '.dwcc-wcroad .sun{fill:#f4b860;opacity:0.9;transform-origin:76px 48px;animation:dwcc-halo 3s ease-in-out infinite;}',
    '.dwcc-wcroad .dash{fill:none;stroke:#d4af55;stroke-width:1.4;stroke-dasharray:4 6;animation:dwcc-ncdash 1.2s linear infinite;}',
    '.dwcc-wcroad .bird{fill:none;stroke:#4a3528;stroke-width:1.2;stroke-linecap:round;animation:dwcc-bob 1.4s ease-in-out infinite alternate;}',
    '.dwcc-movingcat .hd{animation:dwcc-peek 3s ease-in-out infinite;}.dwcc-movingcat .fur,.dwcc-movingcat .paw{fill:#5a5a5a;}.dwcc-movingcat .inr{fill:#f0a8a0;}',
    '.dwcc-movingcat .eye{fill:#e3b341;}.dwcc-movingcat .nose{fill:#f08aa0;}',
    '.dwcc-movingcat .box{fill:#c8955f;}.dwcc-movingcat .flap{fill:#b07a40;}.dwcc-movingcat .tape{fill:#e8d3a0;}',
    '.dwcc-movingcat .lb{fill:#4a2c1a;font-family:"DM Sans",Arial,sans-serif;font-weight:700;font-size:7px;letter-spacing:1px;text-anchor:middle;}.dwcc-movingcat .arr{fill:none;stroke:#4a2c1a;stroke-width:1.4;}',
    '.dwcc-hotair .cl{fill:#ffffff;opacity:0.85;}.dwcc-hotair .up{animation:dwcc-ncfloat 3s ease-in-out infinite alternate;}',
    '.dwcc-hotair .env{fill:var(--a2);}.dwcc-hotair .st{fill:none;stroke:#ffffff;stroke-width:1.6;opacity:0.7;}.dwcc-hotair .bnd{fill:none;stroke:var(--a3);stroke-width:4;}',
    '.dwcc-hotair .rope{fill:none;stroke:#8a6a4a;stroke-width:1.2;}.dwcc-hotair .bsk{fill:#c8955f;}',
    '.dwcc-stairs .step{fill:rgba(255,255,255,0.12);}.dwcc-stairs .edge{fill:none;stroke:var(--a3);stroke-width:2.4;stroke-linejoin:round;}',
    '.dwcc-stairs .pole{fill:#ffffff;}.dwcc-stairs .flag{fill:var(--a3);animation:dwcc-flag 1s ease-in-out infinite alternate;transform-origin:101px 15px;}',
    '.dwcc-stairs .climb{animation:dwcc-ncclimb 5s ease-in-out infinite;}.dwcc-stairs .dot{fill:#ffffff;}',
    '.dwcc-compass .rim{fill:var(--a3);}.dwcc-compass .face{fill:#fffaf0;}.dwcc-compass .tk{fill:none;stroke:var(--a1);stroke-width:2;}',
    '.dwcc-compass .ltr{fill:var(--a1);font-family:"Libre Bodoni",Georgia,serif;font-size:9px;text-anchor:middle;}',
    '.dwcc-compass .ndl{transform-origin:60px 60px;animation:dwcc-ncneedle 5s ease-in-out infinite;}.dwcc-compass .n{fill:#c8102e;}.dwcc-compass .s{fill:var(--a2);}.dwcc-compass .pin{fill:var(--a1);}',
    '.dwcc-wcbstock .st{transform-origin:60px 4px;animation:dwcc-sway 2.6s ease-in-out infinite alternate;}',
    '.dwcc-wcbstock .nt{fill:#2f6b8a;font-family:"Playfair Display",Georgia,serif;font-style:italic;font-size:7.5px;text-anchor:middle;}',
    '.dwcc-wcbstock .twk,.dwcc-wcrock .twk{fill:#d4af55;opacity:0.6;transform-box:fill-box;transform-origin:center;animation:dwcc-twinkle 2.4s ease-in-out infinite;}',
    '.dwcc-wcmobile .spin{transform-origin:60px 18px;animation:dwcc-sway 4s ease-in-out infinite alternate;}.dwcc-wcmobile .bar{fill:none;stroke:#d4af55;stroke-width:2;}',
    '.dwcc-wcmobile .dg{animation:dwcc-swing 2s ease-in-out infinite alternate;}.dwcc-wcmobile .thr{fill:none;stroke:#b8a08a;stroke-width:1;}',
    '.dwcc-wcrock .rk{transform-origin:60px 100px;animation:dwcc-ncrock 1.8s ease-in-out infinite alternate;}',
    '.dwcc-wcbbaub .sw{transform-origin:60px 0px;animation:dwcc-swing 2.4s ease-in-out infinite alternate;}',
    '.dwcc-wcbbaub .t1,.dwcc-wcbbaub .t2{fill:#6b2760;font-family:"Playfair Display",Georgia,serif;font-style:italic;text-anchor:middle;}.dwcc-wcbbaub .t1{font-size:7.5px;}.dwcc-wcbbaub .t2{font-size:9.5px;}',
    '.dwcc-wcbbaub .t3{fill:#6b2760;font-family:"DM Sans",Arial,sans-serif;font-weight:700;font-size:7px;letter-spacing:1.4px;text-anchor:middle;}.dwcc-wcbbaub .gl{fill:none;stroke:#ffffff;stroke-width:3;stroke-linecap:round;opacity:0.6;}',
    '.dwcc-wcboot .b1{transform-origin:40px 94px;animation:dwcc-sway 1.6s ease-in-out infinite alternate;}.dwcc-wcboot .b2{transform-origin:82px 90px;animation:dwcc-sway 1.6s ease-in-out infinite alternate-reverse;}',
    '.dwcc-rattlecat .rt{transform-origin:70px 112px;animation:dwcc-wobble 0.5s ease-in-out infinite alternate;}',
    '.dwcc-rattlecat .tw,.dwcc-bibpup .tw{fill:var(--a3);opacity:0.6;transform-box:fill-box;transform-origin:center;animation:dwcc-twinkle 2.4s ease-in-out infinite;}',
    '.dwcc-bibpup .bt{fill:#2f6b8a;font-family:"Playfair Display",Georgia,serif;font-style:italic;font-size:8px;text-anchor:middle;}',
    '.dwcc-pram .rk{transform-origin:60px 100px;animation:dwcc-ncrock 2s ease-in-out infinite alternate;}',
    '.dwcc-pram .hood{fill:var(--a3);}.dwcc-pram .body{fill:#ffffff;}.dwcc-pram .trim{fill:none;stroke:var(--a3);stroke-width:3;}.dwcc-pram .hb{fill:none;stroke:#c9d1d8;stroke-width:3;stroke-linecap:round;}',
    '.dwcc-pram .wh{fill:none;stroke:#c9d1d8;stroke-width:3;}.dwcc-pram .hub{fill:#c9d1d8;}.dwcc-pram .stars{fill:#f4a7c0;}',
    '.dwcc-pram .star{fill:#ffc861;transform-box:fill-box;transform-origin:center;animation:dwcc-pulse 2s ease-in-out infinite;}',
    '.dwcc-steddy .bd{transform-origin:60px 108px;animation:dwcc-wobble 2.6s ease-in-out infinite alternate;}',
    '.dwcc-steddy .fur,.dwcc-steddy .ear{fill:#b5803f;}.dwcc-steddy .earin,.dwcc-steddy .belly{fill:#e8c9a4;}.dwcc-steddy .nose,.dwcc-steddy .eye{fill:#2a1d16;}',
    '.dwcc-steddy .mo{fill:none;stroke:#2a1d16;stroke-width:1.2;stroke-linecap:round;}.dwcc-steddy .red{fill:#c8102e;}.dwcc-steddy .trim{fill:#ffffff;}',
    '@media (prefers-reduced-motion: reduce){.dwcc-decor span,.dwcc-ray,.dwcc-art *,.dwcc-burst i,.dwcc-headline-xl,.dwcc-numerals{animation:none !important;}.dwcc-confetti span,.dwcc-petals span,.dwcc-snow span{top:auto;bottom:8px;}.dwcc-burst i{opacity:0.8;}.dwcc-cocoa .steam,.dwcc-globe .flake{opacity:0.7;}.dwcc-countdown .yr{opacity:1;}.dwcc-calendar .old{opacity:0;}.dwcc-glasses .fizz{opacity:0.6;}.dwcc-hourglass .bottom,.dwcc-hourglass .stream{opacity:0;}.dwcc-popper .streamer{opacity:1;}.dwcc-vinyl .note{opacity:0.8;}.dwcc-chart .tip,.dwcc-plant .bud{opacity:1;}.dwcc-lapcat .zz,.dwcc-bed .zz,.dwcc-soup .steam{opacity:0.8;}.dwcc-paws .print{opacity:0.7;}.dwcc-kiss .stamp{opacity:1;}.dwcc-phone .sent{opacity:1;}.dwcc-phone .typing{opacity:0;}.dwcc-mega .wave{opacity:0.8;}.dwcc-pudding .steam{opacity:0.7;}.dwcc-cracker .crown{opacity:1;}.dwcc-turkey .steam{opacity:0.7;}.dwcc-lightscat .bulb{opacity:1;}.dwcc-mulled .steam{opacity:0.7;}.dwcc-snowballs .throw{opacity:0;}.dwcc-snowballs .splat circle{opacity:0;}.dwcc-ghouse .smoke{opacity:0.5;}.dwcc-sprouts .roll{transform:translate(100px,96px);}.dwcc-wcblanket .steam{opacity:0.7;}.dwcc-wcwheart .draw{stroke-dasharray:none;}.dwcc-wccocoa .steam{opacity:0.7;}.dwcc-gmug .steam{opacity:0.7;}.dwcc-bake .steam{opacity:0.7;}.dwcc-wcpot .steam{opacity:0.7;}.dwcc-basset .zz{opacity:0.8;}.dwcc-quill .ink{stroke-dashoffset:0;}.dwcc-wcobook .rs{opacity:0.8;}.dwcc-wcnote .steam,.dwcc-wcspecs .steam{opacity:0.7;}.dwcc-wcnook .steam{opacity:0.7;}.dwcc-wish .shoot{opacity:1;}.dwcc-wcgravy .steam,.dwcc-cakestand .steam{opacity:0.7;}.dwcc-wcperfume .ms,.dwcc-wctractor .puff{opacity:0.6;}.dwcc-wcrecipe .wl{stroke-dashoffset:0;}.dwcc-wctie .tie{transform:translateY(-4px);}.dwcc-wcplaster .pl,.dwcc-wcspeech .hh{opacity:1;}.dwcc-wcspeech .jm{opacity:0;}.dwcc-rainclear .arc{stroke-dashoffset:0;}.dwcc-rainclear .sun{opacity:1;}.dwcc-puddleboot .spl{opacity:0;}.dwcc-wceraser .crumb{opacity:0.7;}.dwcc-wccolander .lt{opacity:0.8;}.dwcc-wcteapour .steam,.dwcc-wchpie .steam{opacity:0.7;}.dwcc-bkspace .cur{opacity:1;}.dwcc-wcmissed .ring{stroke-dashoffset:0;}.dwcc-wcpbench .lf{opacity:0;}.dwcc-wcwater .drp{opacity:0;}.dwcc-tumble .tw{transform:translate(50px,84px);}.dwcc-wccoffee2 .steam{opacity:0.7;}.dwcc-deflate .ps{opacity:0;}.dwcc-wcgrill .smk{opacity:0.5;}.dwcc-wcbath .bub{opacity:0.7;}.dwcc-wcbmug .steam{opacity:0.7;}.dwcc-wcpaws .pp{opacity:1;}.dwcc-wccurl .zz,.dwcc-wcdsleep .zz{opacity:0.7;}.dwcc-stairs .climb{transform:translate(100px,31px);}.dwcc-compass .ndl{transform:rotate(180deg);}.dwcc-wcsprout .gr{transform:none;}}',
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
