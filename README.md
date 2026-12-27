# DWC Cards - project notes

VERSION: 27 December 2026, 23:40 (Kuala Lumpur, UTC+8). Check this line against File versions below before uploading.

Live at https://cards.dwcmagazine.com (GitHub Pages, repo `lecamillesocmed-coder/dwc-cards`, custom subdomain).
Firebase project `dwc-cards` (Realtime Database, Belgium europe-west1). Codes are sold on Shopify and emailed by Make.

## File versions (check before every upload)

Every file carries a VERSION line at the top: the date and time (Kuala Lumpur, UTC+8) that version was received or made. The table below is the master record. Added 15 December 2026, after an old `index.html` nearly went live while the Meta pixel was being fixed. On 16 December 2026, 13:21, Cami uploaded `index.html`, `cards-core.js`, `README.md`, the master prompt and the 18:27 zip again; all matched this table, so the unchanged files keep their 15 December VERSION lines.

Rules:

- When Cami uploads a file, Claude records the date and time it was received in this table and in the file's VERSION line.
- When Claude changes a file, Claude gives it a new VERSION line with the date and time it was delivered, and updates this table in the same delivery.
- Before uploading to GitHub (or publishing rules in Firebase), check that the file's VERSION line matches this table. If a file has an older date than the table, or has no VERSION line, stop: it is an old copy.
- Always work from the newest version listed here. Ask Cami for any file that is missing.
- New session logs go at the top, under "Latest updates", newest first.
- Every zip is named with its date and time: `DWC_Cards_YYYY-MM-DD_HHMM.zip`, Kuala Lumpur time (27 December 2026).
- `database.rules.json` has no VERSION line, because JSON does not allow comments. Its version is recorded here only.

| File | Version (Kuala Lumpur, UTC+8) | Where it lives | Contains |
|---|---|---|---|
| `index.html` | 27 December 2026, 23:40 | GitHub | New and Full Moons and Mercury Retrograde in the Inspire group and in `PAGES`; Christmas season starts 1 November (was 1 December); Valentine's Day: long-distance love, family and pets added to the tile and the page list; Valentine's Day: for him, for her, marriage and long-term love added to the tile, the page list and (for him, for her) the main page rows from 4 January; Valentine's Day pages in `PAGES` and the footer list (20:30); Main page: New Year first until 3 January, Valentine's Day first from 4 January to 14 February, Christmas and Santa off the page until 1 December; Valentine's Day tile with six sections (27 December); Design count under the hero text; pass bonuses in the pass boxes and the FAQ (22 December, 17:30); Two New Year categories in the menu, the seasons and the New Year main page (20 December, 22:58); Buy links carry the creator code to the Shopify order (20 December, 20:45); Buy links carry the cookie choice to Shopify checkout (19 December, 13:56); Code box folded for first-timers, a line under the Create button, free gifts first (19 December, 13:24); Ad tags carried to the occasion pages (19 December, 12:53); free Christmas row first on the main page, Letters from Santa second; Santa ad link opens on a Santa heading (19 December, 12:42); Shorter write step on phones for first-timers (19 December, 06:12); Passes with Buy buttons inside the write step and the sent screen (19 December, 06:03); Browser Back works between the menu, the write step and the occasion pages; a draft is offered in a bar ("Continue it") instead of opening by itself; "Back to designs" link at the top of the write step (18 December, 04:28); Tiles, category buttons, View all and More occasions open the occasion pages; Choose a different design goes back to the occasion page (16 December, 16:50); Arrows re-checked after load and on resize (16 December, 15:15); occasion page links above the footer and the Seasonal tile renamed "Christmas and New Year" (16 December, 14:05); Far from home or alone, Cousin, Carer or nurse in `GROUPS` (15 December, 18:20); Teacher, Neighbour and An ex, still friends (18:07); menu tiles centred (15 December); category buttons (15 December); Shopify consent link (Customer Privacy API, 15 December), 1 GBP single greeting and passes from 6 GBP |
| `cards-core.js` | 27 December 2026, 23:40 | GitHub | New and Full Moons (72 designs) and Mercury Retrograde (10 designs): 131 categories, 1,257 designs; Valentine's Day: Long-distance love, Family, From the pets, 129 categories, 1,175 designs; Valentine's Day: For him, For her, Marriage and long-term love, 126 categories, 1,145 designs; Valentine's Day: Romantic love, New love and crushes, Funny and cheeky, For friends, Spicy and naughty, Breakups and moving on, 123 categories, 1,115 designs (27 December); Pass bonuses in `CONFIG.bundles` (`detail`, new `perk`), 22 December; 117 categories, 1,055 designs (New Year's resolutions, New Year after a hard year, defined watercolour `wcd()`, 20 December; Carer or nurse, Cousin, Far from home or alone, 18:20, seven drawings redrawn flat 18:27; Teacher, Neighbour, An ex, still friends, and the No hard feelings tone, 18:07); prices 1 / 6 / 15 / 27 GBP; gift `detail` lines; 38 Christmas and Santa drawings redrawn, four-letter capital big words at 88px (15 December) |
| `card.html` | 27 December 2026, 22:16 | GitHub | VERSION line added; Gift prompt for recipients, expired-card message, Santa print |
| `admin.html` | 27 December 2026, 22:16 | GitHub | VERSION line added; Codes, sign-ups CSV, Recent free cards, 6-month clean-up |
| `database.rules.json` | 15 December 2026, 03:28 | Firebase console (Rules > Publish) | Admin read and delete, `access` and `created` indexes, free gift list |
| `README.md` | 27 December 2026, 23:40 | GitHub | This file |
| `valentines-day/` occasion pages (13) | 27 December 2026, 21:27 | GitHub (1 folder) | The Valentine's Day page and one page per section |
| `christmas-and-new-year/` occasion pages (9) | 27 December 2026, 22:01 | GitHub (1 folder) | Valentine's Day added to "More occasions". Two new pages; the other seven rebuilt so their category row lists them |
| The other 117 occasion pages (`<group>/index.html`, `<group>/<category>/index.html`) | 27 December 2026, 22:01 | GitHub (11 folders) | Valentine's Day added to "More occasions". Links carry ad tags to the card maker (19 December, 12:53). The free button scrolls to the designs on the same page (19 December). Search pages made by `build.js` and `bake.py`, one per group and category. Big one-word designs show their word again; "Choose a category" row with arrows at the top (17 December). Each holds its own VERSION line |
| `inspire/` occasion pages (6) | 27 December 2026, 23:40 | GitHub (1 folder) | Two new pages: `new-and-full-moons/` (grouped by sign, 12 sign buttons) and `mercury-retrograde/`. The other four rebuilt so their category row lists both |
| `sitemap.xml` | 27 December 2026, 23:40 | GitHub (top level) | The main page and 145 occasion pages |
| `robots.txt` | 16 December 2026, 14:05 | GitHub (top level) | Points to the sitemap and keeps `admin.html` out of search |
| `site-tools/` (`build.js`, `bake.py`, `content.js`) | `build.js` 27 December 2026, 23:40; `bake.py` 17 December 2026, 19:06; `content.js` 27 December 2026, 23:40 | Cami's computer, not GitHub | Builds the occasion pages. `content.js` holds every page's words |
| `dwc-cards-product-description.html` | 15 December 2026, 03:28 | Shopify product Description (Show HTML) | Product description at 1 / 6 / 15 / 27 GBP, instant delivery wording |
| `DWC Cards master prompt.md` | 27 December 2026, 23:40 | Cami's computer, pasted into new chats | Everything a new conversation needs, including the Meta tracking handoff |
| `DWC Cards design handoff.md` | 27 December 2026, 23:40 | Cami's computer, pasted into new design chats | Design rules, what to build next |
| `dwc-cards-creators.html` | 20 December 2026, 20:56 | Shopify page (HTML view) | Creator page: fees, terms and application form |

## Latest updates (newest first)

New session logs go here, at the top, newest first (Cami's rule from 15 December 2026). Older logs further down stay in date order.

### Session log: 27 December 2026, 23:40 (Mercury Retrograde, and one upload for both sections)

- Round 4 and the moon page approved by Cami. **Mercury Retrograde** (`mercury`, ids `mr-`): 10 designs, 5 watercolour, in Inspire after New and Full Moons. Headlines, lines, one-liners and page words all approved.
- **No names on Mercury Retrograde (Cami's decision):** Michelle's Moon Phases guide covers the moons only.
- Ragdoll cat (`mr-cat`), bearded collie (`mr-dog`). Big word: Undo. `wide: true` on a big-word design gives it the 88px size, because "Undo" at 104px lost the edge of its last letter.
- Page `/inspire/mercury-retrograde/`. `sitemap.xml` now has 146 addresses. Totals: 131 categories, 1,257 designs, 565 watercolour.
- In 2027 Mercury is retrograde from about 9 February to 3 March, 10 June to 5 July, and 7 to 28 October. The designs carry no dates.
- Tested on a full copy of the live site at phone and desktop width: every sitemap address has a page, no dead links on the main page or in Inspire, every season, ad tags carried through, the four tones, Back returning to the page, reduced motion, and all 82 new designs opened from the envelope. No script errors. The 1,175 live designs are unchanged.
- **Upload in one go (10 files):** `cards-core.js`, `index.html`, `sitemap.xml`, `README.md` and the `inspire` folder, dragged closed.

### Session log: 27 December 2026, 23:05 (Moon Phases complete, round 4 of 4)

- Round 3 and the page words approved by Cami. Round 4 (18 designs, 9 watercolour): Capricorn, Aquarius, Pisces. All 72 done, 36 watercolour.
- **Order set by Cami: Mercury Retrograde next, then one upload for everything.**
- New page `/inspire/new-and-full-moons/`: grouped by sign, 12 sign buttons, "All signs" link on each sign. Built by `moonBody()` in `build.js`. 558 KB, 87 KB when compressed for sending; the browser draws each sign as the visitor reaches it.
- Tested at phone and desktop width: 72 designs, 12 buttons, a design opened in the card maker with its ad tags, no script errors. All 72 opened from the envelope across the four rounds. All one-liners fit on all 72. The 1,175 live designs are unchanged.

### Session log: 27 December 2026, 22:57 (Moon Phases, round 3 of 4)

- Round 2 approved by Cami. Round 3 (18 designs, 9 watercolour): Libra, Scorpio, Sagittarius. 54 of 72 done. **Still upload only when all 72 are done.**
- Next: round 4, Capricorn, Aquarius, Pisces, with the page and the sign buttons. Then Mercury Retrograde (propose first).
- Breeds used for Moon Phases: Burmese cat (`mn-lib-door`), border collie (`mn-sag-van`).
- All 12 one-liners fit on all 54 designs. Rounds 1 and 2 and the 1,175 live designs are unchanged.

### Session log: 27 December 2026, 22:50 (Moon Phases, round 2 of 4)

- Round 1 approved by Cami. Round 2 (18 designs, 9 watercolour): Cancer, Leo, Virgo. 36 of 72 done. **Still upload only when all 72 are done.**
- Next: Libra, Scorpio, Sagittarius; then Capricorn, Aquarius, Pisces with the page and sign buttons.
- Issue 111 (Michelle's Moon Phases page) stays as it is, 2026 dates included (Cami's decision).
- All 12 one-liners fit on all 36 designs. Round 1 and the 1,175 live designs are unchanged.

### Session log: 27 December 2026, 22:42 (Moon Phases, round 1 of 4)

- New section New and Full Moons (`moons`, ids `mn-`), one section in the Inspire group, 72 designs: three for each New Moon and Full Moon in the 12 signs. Approved by Cami, 18 per round. **Upload only when all 72 are done.**
- Round 1 (18 designs, 9 watercolour): Aries, Taurus, Gemini. Next: Cancer, Leo, Virgo; then Libra, Scorpio, Sagittarius; then Capricorn, Aquarius, Pisces.
- **Every design carries the credit "Moon Phases with Michelle Wollaston" (Cami's decision)** above the DWC mark: the moon phases exist with or without her, and these are her interpretations. "Moon Phases" is Playfair Display italic at 17px, "with Michelle Wollaston" is DM Sans at 11px. Use this wording on the page and in posts too, and a label such as "New Moon in Aries" above the drawing. Both come from the `moon` field in `frontHtml()`.
- A New Moon is always a dark disc with a thin bright rim (`mnNew()`); a Full Moon is always whole and glowing (`mnFull()`). `mnArch()` draws the gold window. No dates on any design. Art names start `wcmn` or `mn`.
- One set of 12 one-liners for the whole section. All fit on all 18 designs with the real fonts. The 1,175 live designs are unchanged.
- Uploads of 27 December, 22:26 received and checked: every file matched the File versions table.
- Still to do after round 4: `GROUPS` in `index.html` (Inspire), the 12 sign buttons and page in `build.js`, page words in `content.js`, `sitemap.xml`. Then Mercury Retrograde (Cami's order), then Mother's Day and International Women's Day.

### Session log: 27 December 2026, 22:16 (Christmas from 1 November, version lines)

- **Christmas season now starts on 1 November (Cami's decision, was 1 December).** From that date the whole main page changes over: Letters from Santa and the Christmas tiles come first, Christmas fills the top and the rows, and the Love season ends on 31 October. It repeats every year by itself.
- **Before 1 November 2027:** change "New Year 2027" to the new year in the words, because the New Year row now shows from November.
- `card.html` and `admin.html` now carry a VERSION line. That line is the only change in each file.
- Cami's order: Michelle's Moon Phases first, then Mother's Day and International Women's Day. Valentine's Day ads (images and copy) agreed, using the eight ad-safe sections. Cami is submitting the sitemap in Search Console.
- Tested on 30 and 31 October, 1 and 30 November, 1, 25 and 26 December, 3 and 4 January, and 14 and 15 February.
- Upload: `index.html`, `card.html`, `admin.html` and `README.md`, together.

### Session log: 27 December 2026, 22:12 (upload checked, handoff written)

- Both 22:01 uploads checked at 22:11: the live repo matches the delivered files exactly, and the website shows all 12 Valentine's sections and the new "More occasions" link.
- Cami approved all the Valentine's one-liners and page introductions.
- `DWC Cards design handoff.md` rewritten for the next conversation: Valentine's Day table, what to design next, open decisions, upload layout, and the build order (`GROUPS` in `index.html` before `build.js`).
- Upload `README.md` only.

### Session log: 27 December 2026, 22:01 (Valentine's Day added to "More occasions")

- Cami approved adding Valentine's Day to the "More occasions" list on the other 130 occasion pages. It is first in the list, matching the Valentine's pages.
- The link was added straight to the live pages. In each file two lines changed: the VERSION line and the "More occasions" list. The designs, words and addresses are untouched, and `build.js` will write the same list at the next rebuild.
- `cards-core.js`, `index.html`, `sitemap.xml` and the `valentines-day` folder stay at 21:27.
- Upload in two goes, because GitHub takes at most 100 files at a time. First: `cards-core.js`, `index.html`, `sitemap.xml` and the `valentines-day`, `christmas-and-new-year`, `christmas-for-family`, `christmas-for-friends` and `letters-from-santa` folders. Second: `README.md` and the `anniversaries`, `birthdays`, `birthdays-for-family`, `birthdays-for-friends`, `care`, `celebrate`, `inspire`, `love` and `sorry` folders. Drag every folder closed.

### Session log: 27 December 2026, 21:27 (Valentine's Day complete: long-distance love, family, pets)

- Last 30 designs, approved by Cami: Long-distance love (`valdistance`, ids `vld-`), Family (`valfamily`, ids `vfa-`), From the pets (`valpets`, ids `vpe-`). All three are safe for Meta ads. New art names start `wcvn` or `vn`. Totals: 129 categories, 1,175 designs, 524 watercolour. Valentine's Day has 12 sections and 120 designs.
- **From the pets is written from the pet to its human (Cami's decision)**, because a pet cannot open a greeting. Keep new lines in the pet's voice, and make them fit any animal.
- Three new pages: `/valentines-day/long-distance-love/`, `/valentines-day/family/`, `/valentines-day/pets/`. All 13 Valentine's pages rebuilt. The three introductions are new: Cami to approve.
- `index.html`: the three sections added to the Valentine's Day tile and to `PAGES`. They are not main page rows (Cami's decision). `sitemap.xml`: 144 addresses.
- "Love You Fur-ever" is already live in I love you, so the pets section uses "Fur Ever Yours".
- LGBTQ+ love and Self-love stay on hold until there is enough interest.
- This upload replaces the 21:00 and 21:05 ones: `cards-core.js`, `index.html`, `sitemap.xml`, `README.md` and the closed `valentines-day` folder, together. Every line in GitHub's list for the pages must start `valentines-day/`.

### Session log: 27 December 2026, 21:05 (cheese drawing)

- Cami asked for the red flag to come off "Love Gets Better With Time" (`vma-cheese`). Flag and its stick removed. Changed: `cards-core.js` and the `valentines-day` pages (rebuilt). `index.html` and `sitemap.xml` stay at 21:00.
- This upload replaces the 21:00 one: `cards-core.js`, `index.html`, `sitemap.xml`, `README.md` and the closed `valentines-day` folder, together.

### Session log: 27 December 2026, 21:00 (Valentine's Day: for him, for her, marriage and long-term love)

- 30 new designs, approved by Cami: For him (`valhim`, ids `vhi-`), For her (`valher`, ids `vhe-`), Marriage and long-term love (`valmarriage`, ids `vma-`). All three are safe for Meta ads. New art names start `wcvm` or `vm`. Totals: 126 categories, 1,145 designs, 509 watercolour.
- Three new pages: `/valentines-day/for-him/`, `/valentines-day/for-her/`, `/valentines-day/marriage-and-long-term-love/`. All ten Valentine's pages rebuilt so each one lists the new sections. The three introductions are new: Cami to approve.
- `index.html`: the three sections added to the Valentine's Day tile and to `PAGES`. For him and For her are main page rows from 4 January to 14 February, under Romantic love and New love and crushes. `sitemap.xml`: 141 addresses.
- **Plan changed (Cami):** Valentine's Day is now 12 sections. LGBTQ+ love and Self-love are on hold until there is enough interest. Last round: Family, Long-distance love, Pets.
- Upload: `cards-core.js`, `index.html`, `sitemap.xml`, `README.md` and the closed `valentines-day` folder, together. Drag the folder closed: every line in GitHub's list must start `valentines-day/`.

### Session log: 27 December 2026, 20:30 (Valentine's Day pages)

Received from Cami at 20:13: `build.js`, `bake.py` and `content.js`, all matching this table. The live pages were read from the public GitHub repo.

- Cami spotted that Valentine's Day had no folder, so no link of its own. Seven pages built with `build.js` and `bake.py`: `/valentines-day/` and, under it, `romantic-love/`, `new-love-and-crushes/`, `funny-and-cheeky/`, `for-friends/`, `spicy-and-naughty/`, `breakups-and-moving-on/`. Never rename a live address.
- The four adult sets say so in their introductions. The seven introductions are new: Cami to approve.
- `index.html`: the seven addresses added to `PAGES`, so the tile and buttons open the pages, and Valentine's Day added to the footer list "Greeting cards by occasion". `sitemap.xml`: 138 addresses. `cards-core.js` is unchanged since 20:10.
- The pages stay live all year. The tile hides from 15 February.
- The other 130 occasion pages do not list Valentine's Day under "More occasions" until they are rebuilt.
- Tested on a copy of the live site: every link on the seven pages, big words, animations, ad tags carried, tile > page > design > back to the page, and all 60 Valentine's designs opened on the recipient page (`card.html`). No script errors. Nothing was sent.
- Found: the live `card.html` and `admin.html` have no VERSION line, although this table gives them one. They hold the December features. Cami to decide on re-stamping them.
- **Zip names carry the date and time from now on (Cami's rule):** `DWC_Cards_YYYY-MM-DD_HHMM.zip`, Kuala Lumpur time, matching the VERSION lines inside.
- Upload: `cards-core.js`, `index.html`, `sitemap.xml`, `README.md` and the `valentines-day` folder, together.

### Session log: 27 December 2026, 20:10 (Valentine's: friends, spicy, breakups; main page order)

- **For friends** (`valfriends`, ids `vfr-`): 10 designs, 5 watercolour, 4 flat and the xl word Cow. Own cat (white Angora with ice cream) and dog (St Bernard).
- **Spicy and naughty** (`valspicy`, ids `vsp-`): 10 designs, 5 watercolour, 4 flat and the xl word Phwoar. Own cat (Bengal on satin) and dog (Dobermann in devil horns). "Kiss Me" became "Kiss Me Properly" (a song title).
- **Breakups and moving on** (`valbreakup`, ids `vbr-`): 10 designs, 5 watercolour and 5 flat, no big word. Own cat (Scottish Fold with a pizza) and dog (Saluki in a convertible). Written to the person going through it, so lines say "you" and "them". `vbr-flowers` (buying your own flowers) and `vbr-dog` (the ex who realised too late) cover Cami's two song themes in original words.
- All three carry adult humour: **keep them out of Meta ads**, with Funny and cheeky. Spicy and Breakups have six Funny and six Snarky lines each. 28 new drawings. No existing design, line or drawing changed.
- **Main page (`index.html`, Cami's decision):**
  - 26 December to 3 January: New Year on top (its own tile, group id `newyears`, first in the row, and the first three rows). Valentine's Day is the second tile, and its Romantic love and New love rows close the page.
  - From 4 January (previously 8 January): the Love season starts. Valentine's Day is the first tile and the first two rows until 14 February, and New Year leaves the page.
  - Christmas and Letters from Santa are off the main page (tiles and More occasions) from 26 December to 30 November (`offMain` in `SEASONS`). They still open from the footer links, their own pages and `?tab=`. They return by themselves on 1 December.
  - The hero text says "from birthdays to" instead of "from Christmas to".
- The rude sections open from the Valentine's Day tile only; none is a main page row.
- Tested in a browser at phone and desktop width, on seven dates from 27 December 2026 to 26 December 2027, with the `?tab=`, `?card=` and `?season=` links, and every one-liner on every new design. No script errors. Nothing was sent. The recipient page (`card.html`) was not in the chat, so it was not tested.
- Upload: `cards-core.js`, `index.html` and `README.md`, together. This replaces the 19:56 versions.

### Session log: 27 December 2026, 19:56 (Valentine's Day, first three sections)

Received from Cami on 27 December 2026 at 19:35: `index.html`, `cards-core.js`, `README.md`, the master prompt and the design handoff. All matched the 22 December, 21:30 versions (the handoff was 23 December, 19:20).

- **Valentine's Day (group id `valentines`):** 14 sections planned from Cami's list, built three at a time (Cami's decision). Order: Romantic love, New love and crushes, Funny and cheeky (built today); then Valentine's for her, for him, for friends; self-love, long-distance love, marriage and long-term; LGBTQ+ love, family, pets; spicy and naughty, breakups and moving on.
- **Romantic love** (`valromantic`, ids `vro-`): 10 designs, 5 watercolour, 4 flat and the big words Forever Yours. Own cats (ginger and grey, seen from behind) and dog (greyhound in a red jumper).
- **New love and crushes** (`valnew`, ids `vnw-`): 10 designs, 5 watercolour, 4 flat and the xl word Crush. Own cat (tuxedo, behind a bouquet) and dog (chow chow puppy).
- **Funny and cheeky** (`valcheeky`, ids `vfn-`): 10 designs, 4 watercolour (devices are always flat), 5 flat and the xl word Idiot. Own cat (grey Persian) and dog (Airedale). Six Funny and six Snarky lines. Adult humour and swearing at Cami's request: **keep this section out of Meta ads.** Strong swearing sits in the one-liners only; the strongest word on a front is "arse".
- "Endless Love" became "No End in Sight" (a song title). "Better Together" is also a headline on `xsm-birds`; the drawings differ.
- 27 new drawings, art names `wcvl...` and `vl...`, classes `dwcc-wcvl...` and `dwcc-vl...`. Every watercolour uses `wcd()` and `inkd()`. No existing design, line or drawing changed.
- **`index.html`:** Valentine's Day is its own tile, always first, from 26 December to 14 February, and hidden on other dates (rule above the season code). Preview with `?season=newyear` or `?season=love`. From 26 December, Letters from Santa, Christmas for Family and Christmas for Friends & More now sit at the end of the tiles; Christmas and New Year follows on 8 January. The tile picture is `vro-hearts`.
- The three sections have no occasion pages yet, so the tile opens inside the main page. The main page's featured rows are unchanged.
- Tested in a browser at phone and desktop width, on six dates from 27 December 2026 to 26 December 2027: tile order, counts, the group view, a category, a design opened, tones, Back, every one-liner on every new design, and reduced motion. No script errors. Nothing was sent.
- Upload: `cards-core.js`, `index.html` and `README.md`, together.

### Session log: 22 December 2026, 21:30 (pass bonuses, design count)

Received from Cami at 17:12: `index.html` and `cards-core.js`, both matching the 20 December 22:58 versions.

- **Pass bonuses (Cami's decision):** 1 month (6 GBP) has none. 3 months (15 GBP): a Life Direction Report for the buyer, written by Michelle Wollaston, three a week in order of purchase. 1 year (27 GBP): the printed DWC Calendar & Journal (460 pages, undated, worth 55 GBP), posted free worldwide (sponsors cover postage; up to 3 weeks). The gift-pass idea was dropped. Wording lives in `CONFIG.bundles` (`detail` for the Passes section, `perk` for the pass boxes in the write and sent steps); the FAQ "How much is it after that?" names both bonuses.
- **Design count (Cami's request):** under the hero text, "1,055 animated designs for 117 occasions", counted from `cards-core.js`, so it updates itself. Designs hidden by the season are left out (1,025 and 114 in the Love season). Hidden on `?tab=santa`.
- **Before uploading:** the Make email for the 3-month pass needs the report line (Michelle's form link; the buyer enters the same pass code), and the 1-year Shopify variant needs "physical product" turned on with a free shipping rate for every country. The site terms need the bonus wording with the two [X] times filled in.
- Tested at phone and desktop width: all three seasons, `?tab=santa`, the Passes section, the pass box and the FAQ. No script errors.
- Upload: `index.html`, `cards-core.js` and `README.md`. No occasion page changes.

### Session log: 20 December 2026, 23:08 (New Year ad images and captions)

Documents only: no site file changed after 22:58. Received the 20:56 master prompt from Cami at 22:53 and updated it.

- Cami approved both page introductions and the defined watercolours.
- Six 9:16 ad images, three from each new category, in a bolder format (see Marketing > New Year ads). The drawing is shown about a third larger on the ad than on the greeting card.
- Six captions, with "Your first greeting is free" inside the first 80 characters.

### Session log: 20 December 2026, 22:58 (two New Year categories, defined watercolour)

Received from Cami on 20 December 2026 at 22:22 (`index.html`, README, master prompt, 19 December 06:12 zip) and 22:38 (`build.js`, `bake.py`, `content.js`, `cards-core.js`). `cards-core.js` and `index.html` matched the live GitHub copies. An older `build.js` (17 December, 19:06) also came in: delete it, the 19 December 12:53 copy is the current one.

- **New Year's resolutions** (`nyresolutions`, ids `nyr-`): 10 designs, 4 watercolour, 5 flat and the xl word Soon. Tones Classic, Funny, Snarky, Inspiring. The joke is always the resolution, never anyone's weight. Own cat (brown, on a yoga mat) and dog (brown and white, with a slipper).
- **New Year after a hard year** (`nyhardyear`, ids `nyh-`): 10 designs, 5 watercolour, 4 flat and the xl word Onward. Tones Heartfelt, Comforting, Hopeful, Inspiring. No confetti, no "Happy" headlines, and a better year is a wish, never a promise. Own cat (grey and white, under a blanket) and dog (black and tan, by a gate).
- No drawing carries a year. For next year, change 2026 and 2027 in the `sub` text of the `nyh-` designs only.
- **Defined watercolour (Cami's request):** the watercolour filter bent every edge by up to 7.5 units on a 120-unit drawing, which looked distorted when shown large. New helpers `wcd()` and `inkd()` bend the paint by 1.3 units, keep lines clean and put the paint on white paper so nothing shows through. Use them for every new watercolour. `wc()` and `ink()` are unchanged, so the earlier 456 watercolours look as they did.
- **Seasons (`index.html`):** from 26 December the New Year main page opens with three rows of 10: New Year 2027, New Year's resolutions, New Year after a hard year. Every other row stays, so that list now has 12. All three are hidden from 8 January with `hide`. `firstKey` became `firstKeys` and takes a list. The Christmas main page is unchanged.
- **Occasion pages:** `/christmas-and-new-year/new-years-resolutions/` and `/christmas-and-new-year/new-year-after-a-hard-year/`. Both introductions approved by Cami on 20 December 2026, 22:53.
- Tested in a browser at phone and desktop width: all three seasons, the menu row, both new pages, a design opened from each, tones, preview, Back, the recipient page, every one-liner on every new design, and reduced motion. No script errors. Nothing was sent.
- Upload: `cards-core.js`, `index.html`, `sitemap.xml`, `README.md` and the `christmas-and-new-year` folder, all together.

### Session log: 20 December 2026, 20:45 (creators)

Cami is paying creators to post about DWC Cards: nothing upfront, a fee per platform plus 30% commission on passes, paid on day 30.

- **Creator page (`dwc-cards-creators.html`, Shopify):** Facebook and Instagram feed posts only. Fee per platform by followers: 1,000 to 4,999 50 GBP, 5,000 to 15,000 100 GBP, 15,001 to 30,000 150 GBP. Payment by PayPal or the creator's Stripe payment link. No email within 7 days means no.
- **Applications:** one click sends an email to the Shopify Sender email address and a row to the Google Sheet "DWC Cards creator applications" (Make webhook "DWC Card Creators" > Google Sheets Add a Row). Tested by Cami on 20 December: page message, Sheet row and email all arrived. Keep the first seven Sheet headings as they are.
- **Instagram link (20:52):** creators choose DM or bio (Cami's decision: a bio link for 30 days could clash with their other brand work).
- **Creator links:** `https://cards.dwcmagazine.com/?utm_source=creator&utm_campaign=CODE`. Codes use lower-case letters, numbers and hyphens only.
- **`index.html`:** `CREATOR` reads the code from the link, and `tagBuyLink()` adds it to every Buy link as `attributes[creator]`, so the Shopify order shows "creator: CODE". Visits without a creator link are unchanged. Nothing is stored on the device, so a sale counts only in the same visit.
- **Counting commission on day 30:** Shopify > Orders > Export, then the Note Attributes column. Count the 6, 15 and 27 GBP passes only (1.80, 4.50 and 8.10 GBP each). Leave out single greetings, gifts and refunds.
- Tested with a stand-in shop. Still to confirm once live: one 1 GBP order through a test creator link, refunded afterwards, showing the code on the order. Publish the creator page after that.
- Upload: `index.html` and `README.md`.

### Session log: 19 December 2026, 13:56 (cookie choice reaches checkout)

Cami saw no pixel at checkout after pressing Accept on the card site. Checked in her Chrome: the card site had the choice as "yes", `dwcmagazine.com` had it as blank, and checkout loaded only the one app pixel that needs no consent, so the Facebook pixel was held back. The pixel itself is set up correctly (`839068327507839`). The consent code had not changed since 15 December; why it passed that day is unknown.

- `index.html` only: after Accept or Decline (and on a returning visit), the page asks Shopify for its consent tag, and every Buy link carries it to checkout as `_cs` (`getCheckoutTag()` and `tagBuyLink()`). This is Shopify's documented way for a site outside the shop (`visitorConsent` in the Storefront API). Prices, products and steps are unchanged.
- It asks with an empty basket, so it makes no abandoned checkouts. It takes about half a second.
- No choice made: nothing is added. Shopify does not answer: the plain Buy link opens, so no sale is blocked.
- Tested against the live shop in Chrome before building: a Buy link with the Decline tag set the shop to "no" and the Facebook pixel stayed off; with the Accept tag the shop was set to "yes" and the pixel loaded. The finished page was then tested with stand-ins for Accept, Decline, no choice, a changed choice and Shopify not answering.
- `setTrackingConsent` stays as it was.
- Still to confirm once live: one 1 GBP order in a new incognito window, refunded afterwards, with a Purchase in Events Manager.
- Upload: `index.html` and `README.md`.

### Session log: 19 December 2026, 13:24 (clearer write step)

Cami approved the three remaining suggestions from today's walk through the site. `index.html` only.

- **Code box:** first-timers see one link, "Have a code?", which opens the box. The box shows at once for Letters from Santa, when the free greeting is used, when a code is already filled in, when the passes are opened and when a saved draft is continued.
- **Under the Create button:** "Next, you'll get a link to share by WhatsApp, email or text."
- **Gifts:** the free gifts come first and the Life Direction Report last. The page sorts them, so `cards-core.js` is untouched and a new free gift also lands before the paid one.
- Upload: `index.html` and `README.md`. The occasion pages stay at 12:53.

### Session log: 19 December 2026, 12:53 (ad tags carried through the occasion pages)

Cami asked for a check that Meta tracking survived the SEO work. The pixel and consent code is identical to the 15 December version, and every event fires as it should. One gap was found, caused by the 16 December change that made the tiles open separate occasion pages: the tags from the ad link (`utm_...` and Meta's `fbclid`) were dropped on the way. Those sign-ups saved no `source`, and a visitor who pressed Accept later had no click tag left for Meta.

- `index.html`, `build.js` and all 128 occasion pages: when a page is opened from a tagged link, its links to the rest of the site carry the same tags (`TAG_SCRIPT` in `build.js`, the same code in `index.html` above the pixel). Nothing is stored on the visitor's device. A visit with no tags keeps clean addresses, and the links search engines read are unchanged.
- Sign-ups between 16 December and this upload that came through a tile have a blank `source`, which cannot be recovered.
- Ad goal (Cami's decision): Purchase only from now on. Lead and InitiateCheckout were both tried. The events still fire, for reporting.
- **Upload this version instead of the 12:42 one** (it includes all of those changes): `index.html`, `README.md` and all 13 group folders, in two batches.

### Session log: 19 December 2026, 12:42 (the free button leads to free designs)

Free greetings went from zero to 35 sign-ups after the passes were moved into the sending steps. A walk through the live site as a first-time visitor found three places where a button or ad link led somewhere other than it promised. On 19 December 2026, 12:38, Cami uploaded `index.html`, `build.js`, `README.md`, the master prompt and the 06:12 zip; all matched the table, and the live GitHub copy matched too.

- **Main page (`index.html`):** "Your first greeting is free" led to Letters from Santa (1 GBP) as the first row of designs. The Christmas row now comes first and Letters from Santa second. This replaces the 13 December decision that Santa stays first on the main page. Santa is still the first Browse by occasion tile. To reverse it, swap the first two entries of `featured` under `christmas` in `SEASONS`.
- **Occasion pages (125 pages, `build.js`):** "Your first greeting is free" went to the main page, away from the occasion she had chosen. It now scrolls down to the category row and designs on the same page (`#designs`). The designs, words and addresses are unchanged. The 3 Letters from Santa pages are unchanged.
- **Santa ad link (`?tab=santa`, `index.html`):** the top of the page now reads "Letters from Santa, written to your child", with three Santa designs and a "Send a letter from Santa" button that scrolls to the letters. The words come from the approved Letters from Santa page. While this view is open, the "First greeting free" label, the "Free gifts" line and the "See how a greeting card opens" link (its sample says free) are hidden, so the top never says free. Pressing Home brings the general heading back. Code: `dwccHero()` under the promise strip (runs before the designs load) and `renderHero()`.
- Unchanged: pixel, cookie consent, codes, checkout links, the write and sent steps, `cards-core.js`, the New Year and Love seasons.
- Tested at 390 x 760 and 1280 x 800: each button, a design opened from a sample of pages, Back, "Choose a different design" and Home. No script errors. Nothing was sent. Every one of the 125 pages was checked for the new button target.
- Suggested here and built later the same day (see above): fold the Code box for first-timers, say under the Create button that she gets a link to share, and list the free gifts before the 15 GBP report.
- Upload: `index.html`, `README.md` and 12 group folders, in two batches.

### Session log: 19 December 2026, 06:12 (shorter write step for first-timers)

The ads are now optimised for sales (Purchase), so the free greeting is the way in and the sent screen's passes are where she buys. A walk through the site as a first-time visitor on a phone showed the "To" box about two screens down and the Create button about four screens down.

- `index.html` only. First greeting: the passes are folded behind one link inside the free note, "Sending to more than one person? See passes from 1 GBP", which opens the box in place. Unchanged: the box leads once the free greeting is used, shows for Letters from Santa, opens when a code is refused, and shows on the sent screen. "No code yet? Choose a pass" under the Code box is hidden for first-timers (it could suggest a code is needed).
- The promise strip (Animated, Free gifts, Share) shows on the choose step only, not on the write and send steps.
- Phones: the preview is shown at three-quarters size (225 x 300); desktop unchanged.
- Gifts stay as they are (Cami's decision: folding them adds upkeep as gifts are added).
- Result on a 390 x 760 phone screen: "To" moved from 1,419px to 761px down the page, and the Create button from 3,062px to 2,404px.
- Tested: the 14 sending paths from the 06:03 session, the folded link, desktop preview size and the promise strip returning on the main page. No script errors.
- Upload: `index.html` and `README.md`.

### Session log: 19 December 2026, 06:03 (passes in the sending steps)

Ads are running and free greetings are going out. Cami found the passes hard to find while sending: the write step said "choose a pass" with no link, and every route to the passes scrolled down to the Passes section at the bottom of the page, away from the greeting card.

- `index.html` only. A pass box with the four options (1 greeting, 1 month, 3 months, 1 year, "Best value" on the year) and a Buy button each, read from `CONFIG.bundles` in `cards-core.js`, so prices and Shopify links stay in one place. Buy opens checkout in a new tab and fires InitiateCheckout as before. Two columns on a phone, four on desktop.
- Write step, first greeting: "Your first greeting is free. No code needed." then the pass box headed "Sending to more than one person? Unlimited greetings from 6 GBP a month."
- Write step, free greeting used: the pass box leads ("You have used your free greeting. Choose a pass and keep sending."). Letters from Santa: "Letters from Santa need a code. One letter is 1 GBP, or send as many as you like with any pass." (replaces the old Santa note and its See prices link).
- The box hides once a code is typed; a "No code yet? Choose a pass" link under the Code box brings it back. When the free greeting is already used, a code is refused or a Santa letter has no code, the error shows at the button and the box opens and scrolls into view, instead of scrolling to the bottom of the page. A refused code's message now says "Choose an option above".
- Sent screen: after a free greeting, a single code or a gift, the same box ("Keep sending.") sits under the credit note. Hidden after a send with a pass.
- Pressing Buy saves the draft first, so if the Facebook or Instagram app's browser replaces the page, the "Continue it" bar brings the greeting card back.
- The Passes section, FAQ, codes, checkout links, pixel and consent are unchanged. `cards-core.js` is untouched.
- Tested in a browser (demo mode, phone width): first greeting, free greeting sent, free used on the same device and on a new device, single code sent, used code refused, pass sent, Santa letter, paid gift, Buy (new tab and draft bar). No script errors.
- Upload: `index.html` and `README.md`.

### Session log: 18 December 2026, 04:28 (Back button and drafts)

Cami found that the browser's Back button did not take visitors back to the page they had been on, and that visitors had to know to click the header to get back to the menu.

Causes: the write and send steps were shown inside the page without browser history, so Back left the site or skipped the menu. And every visit to the main page opened a saved draft straight on the write step, so a visitor returning from an occasion page (or days later) landed on an old unfinished greeting card.

- `index.html` only. The write step now has its own address (`?card=DESIGN-ID`). The browser's Back button returns to the menu (at the row she was browsing) or to the occasion page she came from; Forward reopens the write step. A reload on the write step keeps what she wrote.
- After sending, Back goes to where she was before the write step, never to the filled-in form, so nobody sends the same greeting twice and uses a second code by mistake.
- Drafts: still saved on this device for 14 days while she buys a code in another tab (checkout opens in a new tab, so the form stays open). The main page no longer opens a draft by itself: a plum bar at the top says "You have a greeting card in progress: [design] (to [name])" with "Continue it" and "Discard". The bar shows only once she has written something (opening a design, or a Santa letter's own text, does not count).
- "&lsaquo; Back to designs" link at the top of the write step, above the preview. It and "Choose a different design" act like the browser's Back button when the page before was the menu or an occasion page, otherwise they open the menu.
- Unchanged: `?tab=santa`, `?season=`, the pixel, consent, codes, checkout, `PAGES`. `cards-core.js` and the occasion pages are untouched.
- Tested in a browser (demo mode, phone and desktop): main page > design > Back > draft bar > Continue it > Back to designs > Forward > reload > header link; a free greeting sent, then Back, Forward and Send another; occasion page > design > Back, Forward, Back to designs and Choose a different design; `?tab=santa`; the See prices link on the write step. No script errors.
- Upload: `index.html` and `README.md`.

### Session log: 17 December 2026, 19:11 (big words and category row on the occasion pages)

Cami found two faults on the occasion pages made on 16 December.

- **Big one-word designs showed no word** (for example "Mum" on `/christmas-for-family/mum/`), on 80 of the 128 pages, about 60 designs, plus the 2 big-number designs. The main page was fine. Cause: `bake.py` copied each style rule as Chrome writes it back, and Chrome writes the big-word gradient (a `background` shorthand using `var()`) as empty values (`background-image: ;`). The word is see-through so the gradient can show through it, so with no gradient it vanished. Fix: `bake.py` now copies any such rule exactly as written in `cards-core.js`, and stops the build if an empty CSS value is ever left in a page.
- **No category list at the top of the group pages** (for example `/christmas-for-family/`, 26 sections): visitors had to scroll to the bottom. `build.js` now puts a "Choose a category" row under the free-greeting note on every group and category page: one row that swipes sideways, round arrows either side (same look as the card maker), the current category highlighted and slid into view on category pages. The "More in [group]" list at the bottom of category pages was removed, because the row replaces it. "More occasions" stays at the bottom.
- All 128 pages rebuilt. Checked: no other change on any page (compared line by line with the 16 December pages), no empty CSS values left, ASCII only, px only; at desktop and phone width the big word shows, the arrows scroll the row and the page shows no script errors. `PAGES` in `index.html` is unchanged, so `index.html` does not need uploading.
- Upload: the 13 group folders (two batches, as before) and `README.md`.

### Session log: 16 December 2026, 16:50 (one way to browse)

Cami tested the occasion pages and flagged that a first-time visitor would be confused: the card maker browsed inside one page (the address never changed), while visitors from Google landed on separate occasion pages. Her choice: the card maker opens the occasion pages.

- `index.html`: the Browse by occasion tiles, the "View all" links on the main page, the More occasions buttons, the category buttons and the See also links are now real links to the occasion pages (`PAGES`, `catLink()`, `grpLink()`). A category with no occasion page falls back to the old in-page view.
- Tapping a design on an occasion page opens the card maker (`/?card=ID`). "Choose a different design" now goes back to the occasion page the visitor came from (`BACK_TO`, read from the previous page's address); with no occasion page behind it, it opens the menu as before.
- `?tab=santa` (the Santa ad link) still opens the Letters from Santa view inside the card maker, so the ad landing page keeps the pixel. Its category buttons now link to the occasion pages.
- When a new category or group gets an occasion page, add its address to `PAGES` in `index.html` (`build.js` prints the list; see Occasion pages).
- Tested in a browser: tile > group page > View all > category page > design > card maker > Choose a different design > back on the category page. No errors; arrows show.

### Session log: 16 December 2026, 15:20 (occasion page eyebrow font)

The "DWC Magazine &middot; Animated Greeting Cards" line on the occasion pages showed in Playfair Display, because it sits inside the heading. `.lp-eyebrow` in `build.js` now sets DM Sans, weight 400, matching `.hero-eyebrow` on the main page (checked in a browser: same font, weight, size and spacing). All 128 pages updated; nothing else changed.

### Session log: 16 December 2026, 15:15 (missing arrows)

Cami saw every rail arrow missing on the live main page, in normal and incognito Chrome; a fresh browser showed them. The arrows are checked once while the page loads, and on her browser that check ran before the rows were laid out, so every arrow was hidden. `index.html` now checks again on page load, after one second and whenever the page changes size (ResizeObserver). Nothing else changed.

### Session log: 16 December 2026, 14:05 (occasion pages for search)

Google Search Console showed cards.dwcmagazine.com indexed as a single page, with an old title ("DWC Magazine: Send a Card"), 5 impressions and no clicks in three months. Every category opened with a button and the canonical tag pointed every `?tab=` link back to the home page, so Google could only ever see one page. Cami asked for search pages for everything that is built.

- 128 occasion pages: 13 group pages (`/birthdays/`, `/christmas-for-family/` and so on) and 115 category pages (`/birthdays-for-family/mum/`). Each has its own title, heading, Google description, an introduction of about 100 words (approved by Cami in five batches), every design in the category, links to the other categories in its group and to all 13 groups, BreadcrumbList and CollectionPage structured data, and the house footer.
- Tapping a design opens it in the card maker (`/?card=DESIGN-ID`). `index.html` stays the only card maker.
- The pages hold their designs as plain HTML with only the CSS those designs use (`bake.py`), so they never load `cards-core.js`. Category pages are 60 to 90 KB (about 13 KB compressed) instead of 1.7 MB. Ads traffic was the reason: a visitor from an ad leaves if the page is slow.
- No Meta pixel and no cookie bar on the occasion pages, so they need no consent and the privacy promises are unchanged. Visitors count in Meta once they reach the card maker.
- Santa pages never say free and show the 1 GBP price note. Sad categories follow the sad-category rules.
- `index.html`: a "Greeting cards by occasion" list of 13 plain links above the footer, so Google can find the pages; the Seasonal tile is now "Christmas and New Year" (Cami's decision, so the tile matches its search page; the group id is still `seasonal`, so `?tab=seasonal` still works).
- `sitemap.xml` and `robots.txt` added at the top level of the repo.
- Upload: the 13 group folders, `sitemap.xml`, `robots.txt` and `index.html`. Then in Search Console: Sitemaps > add `https://cards.dwcmagazine.com/sitemap.xml` > Submit, and URL Inspection > the home page > Request indexing.

### Session log: 15 December 2026, 18:27 (seven drawings redrawn from Cami's screenshots)

Cami circled seven designs as unclear. Each is now a crisp flat drawing (watercolour blurred them), following the rule "if watercolour won't read clearly, use flat". Words and themes unchanged except where noted.

| Design | Was | Now |
|---|---|---|
| `xcn-lights` Lighting the Way (was `xcn-lamp`) | Oil lamp | A heart of twinkling fairy lights with a little plug, on midnight. New image at Cami's request; id changed before going live |
| `xcn-socks` Feet Up for Christmas | Watercolour socks | Red and teal Christmas socks with ribbed cuffs, zigzag band, heel and toe patches, snowflake, holly |
| `xcn-tea` Your Tea Break Is Overdue | Watercolour cup | White china cup with gold rim and holly, saucer, spoon, mince pie, steam |
| `xcs-sledge` Race You to the Bottom | Watercolour sledge | Wooden sledge with red runners and a rope on a rounded snow slope, two snowy pines, snow spray |
| `xcs-ginger` Cut from the Same Dough | Watercolour gingerbread | Two iced gingerbread people holding hands, gumdrop buttons, rosy cheeks |
| `xcs-roastie` Dibs on the Last Roastie | Watercolour dish | Blue-rimmed enamel dish, one golden roast potato, rosemary, two forks |
| `xal-globe` Far Away, Close at Heart | Watercolour globe | Globe on a brass stand, continents, two heart pins joined by a moving dotted line |

Watercolour per category is now below the usual 5: Carer or nurse 2, Cousin 2, Far from home or alone 4 (Cami asked for clearer, more polished images).

### Session log: 15 December 2026, 18:20 (Carer or nurse, Cousin, Far from home or alone)

Built the last three Christmas categories, 30 designs (15 watercolour) and 27 new drawings. From the pet is dropped (Cami's decision), so the Christmas list is complete. The featured lists are unchanged (Cami's decision).

- Carer or nurse (`xmascarer`, ids `xcn-`), in Christmas for Friends & More after Teacher: fob watch with a moving hand, stethoscope curled into a heart, a heart of fairy lights, a pair of Christmas socks ("Feet Up for Christmas"), tea and a biscuit, a lanyard badge ("Christmas Shift Hero"), a December rota with the 25th circled and ON SHIFT, a cream tabby in a bobble hat with a stethoscope, a spaniel with a bandaged paw ("Thank You for Looking After Us"). xl word Care. Lines suit nurses and paid or family carers. No red cross anywhere: it is a protected emblem.
- Cousin (`xmascousin`, ids `xcs-`), in Christmas for Family after Nephew: tree with two baubles ("Branches of the Same Tree"), sledge on a slope, two gingerbread people holding hands ("Cut from the Same Dough"), ice skates, one roast potato and two forks ("Dibs on the Last Roastie"), the kids' table, a board game with dice, a tabby with a plate of pigs in blankets, a black-and-tan dog with antlers and a red nose. xl word Fam. Lines work for any age and never assume who is older.
- Far from home or alone (`xmasalone`, ids `xal-`), in Seasonal after Christmas after divorce, with the other hard-Christmas categories: candle in a window, the same moon over two houses, an airmail envelope, a knitted scarf, a globe with two hearts joined by a dotted line, a phone "Calling you", a map with two pins, a blue-grey cat in a scarf, a golden dog carrying an envelope. xl word Here. Sad-category rules: muted themes, no confetti, no "Happy" headlines, tones Heartfelt, Comforting, Hopeful, Inspiring. Lines never pity the reader and work for far from home and for spending Christmas alone.
- Redrawn after the first check: the stethoscope (read as a U, now a heart), the clogs (read as slugs, replaced by socks; design id `xcn-socks`, art `wcxcnsocks`), the sledge slope (was a floating block), the roast potato (too small), the cousin cat (the sausage read as teeth, now a plate) and the moon hills (looked like islands).
- Checked in a browser at card size and about twice card size with the real fonts. Big words keep 40px (Care), 47px (Fam) and 34px (Here) each side. The write step shows the right tones for each, and each group page lists the new category button.

### Session log: 15 December 2026 (Teacher, Neighbour, An ex, still friends)

Built three categories in one round (Cami's choice: three per round to finish the Christmas list today), 30 designs (15 watercolour) and 27 new drawings, all at the end of Christmas for Friends & More in `GROUPS` (`index.html`, nothing else on the page changed).

- Teacher (`xmasteacher`, ids `xtc-`): apple with a gold star, stacked books tied as a present, pencil pot with a candy cane, school hand bell, two paper chains, chalkboard, Christmas report (A+ circled), tortoiseshell cat in glasses and a mortarboard ("Teacher's Pet"), Jack Russell with the homework in its mouth. xl word A+.
- Neighbour (`xmasneighbour`, ids `xnb-`): mince pies on a plate, waving snowman, poinsettia with a "Hello!" tag, lantern on a pine branch, parcel ("Thanks for Taking In My Parcels"), two terraced houses under fairy lights, wheelie bin in a Santa hat, ginger and white cat on a garden wall, black Labrador over the fence. xl word Hiya.
- An ex, still friends (`xmasex`, ids `xex-`): Christmas jumper tagged MINE, paper cracker crown ("Still the Bigger Person"), cracker pulled in two with a prize in the middle ("No Hard Feelings"), two candles in separate holders ("Both Still Shining"), mistletoe with a NOPE tag, gift tag with "Love" crossed out for "best wishes", white flag on a candy cane ("A Christmas Truce"), smug white cat ("I Got the Cat"), corgi with a 26 DEC calendar ("Your Turn on Boxing Day"). xl word Ex.
- New tone in `TONES`: `nohard` ("No hard feelings"). A category shows a tone only when it has lines for it, so no other category changes. The ex category has 6 Snarky lines; the page shows every line in a tone, so more than three works.
- Art keys `wcxt*`, `wcxnb*`, `wcxex*`, `xt*`, `nb*`, `ex*`; class names were checked first (`dwcc-tccat` was already taken, so Teacher classes use `xt`).
- Redrawn after the first check: the pencil pot (a pencil poked through the side), the paper chains (the first version, with a hanging star, read as a necklace), the mince pies and the snowman (both too small), the candle glows (read as balloons), and the gift tag text and holly (ran off the tag). The Jack Russell moved to the ocean theme because the white dog disappeared on the pale sky theme.
- Checked in a browser at card size and at about twice card size with the real fonts. The three big words keep 40px (Hiya), 84px (A+) and 88px (Ex) each side.
- None of the three is in a season's `featured` list. Christmas for Friends & More now has 11 category buttons.

## Occasion pages (search pages, 16 December 2026)

One page per group and per category, made by `site-tools/build.js` and `site-tools/bake.py`. They exist so Google can find and rank each occasion; the card maker stays in `index.html`.

- Words for every page live in `site-tools/content.js` (title, heading, Google description, two-paragraph introduction, address). The group list and category order come from `GROUPS` in `index.html`; the designs come from `cards-core.js`.
- Addresses: `/<group>/` and `/<group>/<category>/`, for example `/christmas-for-friends/an-ex-still-friends/`. Never rename a live address: Google and any links would lose it.
- Each group and category page has a "Choose a category" row at the top with arrows (17 December 2026); category pages no longer list their sister categories at the bottom.
- The pages hold a copy of each design. **Rebuild the pages for a category whenever one of its designs is redrawn, a design is added, or its words change.** Greeting cards already sent are unaffected.
- A new category: add its words to `content.js` (copy an existing entry), add it to `GROUPS` as usual, rebuild its page and its group page, add its address to `sitemap.xml`, and upload.
- To rebuild (a Claude session can run this): put `index.html` and `cards-core.js` in one folder, serve the output folder at localhost:8765 with `cards-core.js` in it, then `STAMP="<date, time>" node build.js <folder> out [group ids or category keys]` followed by `python3 bake.py out <page paths>`. `bake.py` needs Playwright and Chrome. Every page gets the VERSION stamp.
- Sizes: category pages 60 to 90 KB; the largest group page (Christmas for Family) is 513 KB, about 56 KB compressed.
- No pixel, no cookie bar, no Firebase on these pages.
- The card maker links to these pages from its tiles, View all links and category buttons (`PAGES` in `index.html`, 16 December 2026). Add every new page's address there.
- Season changes do not touch these pages. The New Year page says "New Year" with no year; its designs say 2027 until they are relabelled.

## Start here (state at the end of 12 December 2026)

- 16 December 2026: 128 occasion pages for search are live (see "Occasion pages"), the card maker's tiles and buttons open them, and the Seasonal group is now called "Christmas and New Year". The latest session logs are under "Latest updates".

- Live build: 131 categories, 1,257 designs (updated 27 December 2026, 23:40). The latest upload is six files: `index.html`, `cards-core.js`, `card.html`, `admin.html`, `database.rules.json`, `README.md`. Always work from the newest of these, not from older copies.
- Built on 12 December: a Blue Mountain-style main page (round watercolour picture tiles as the menu, 10 featured categories per season, one card at a time with arrows, a Menu button, an FAQ), a buy consent tick box before every Buy button, terms and cookie settings links, the 6-month clean-up in `admin.html` (with new database rules), and a new message in `card.html` for expired greeting cards. Combined privacy, terms and refund policies for dwcmagazine.com and DWC Cards are on Shopify (a solicitor will polish them). Details are in the 12 December session log.
- Meta: every greeting sent fires Lead (Santa included). Santa ads link to `cards.dwcmagazine.com/?tab=santa`. The five Santa ad images (`santa-letter`, `santa-sleigh`, `santa-chimney`, `santa-cookies`, `santa-key`) and their captions say the letter can be printed and never say "free". Pixel checked on 12 December: one Lead per send, none for refused sends.
- Next: see "Still to do". Check first with Cami before changing anything outside `cards-core.js`.

House rules for every file: px only (no rem), ASCII-only files (use HTML entities or \u escapes), brand plum #320f2c / #5c2d4e / #6b2760 on white, fonts Libre Bodoni, Playfair Display and DM Sans.

## Wording standard (greeting cards)

Meta's ad review read "card" next to "free", prices, codes and passes as a credit-card offer and rejected the ads as financial services. Every page and ad now uses this wording:

- **Animated greeting cards**: the main phrase for headings, page titles, descriptions and SEO.
- **Greeting card**: the product, singular, everywhere a visitor sees it (buttons, notes, messages, share text).
- **Greeting**: the free offer and ad headlines. "Your first greeting is free", "Send a Christmas greeting".
- **Design**: what she picks in step 1 ("Choose a different design").
- **Code**: the field label is "Code", never "card code".
- Never put a bare "card" next to free, a price, a code or a pass. "DWC Cards" stays as the brand name.

SEO in `index.html`: main keyword "animated greeting cards". Title and og:title "Animated Greeting Cards | DWC Magazine" (13 December 2026, previously "Send a Greeting Card | DWC Magazine"); the H1 holds the eyebrow "DWC Magazine &middot; Animated Greeting Cards" above "Say it beautifully.", meta description, canonical URL, Open Graph tags with `share.jpg`, and WebSite structured data (JSON-LD). `card.html` is `noindex`, so personal cards stay out of search results.

## Files

| File | What it does | Edit often? |
|---|---|---|
| `cards-core.js` | Settings, prices, gifts, colour themes, categories, every card design, one-liners, and the drawing code. Used by all three pages. | Yes |
| `index.html` | The card maker: DWC header, hero, browse by group, write, send, passes, DWC footer. | Sometimes |
| `card.html` | What the recipient opens: envelope, animated front, message inside, gift panel. | Rarely |
| `admin.html` | Your page for creating card codes, downloading free-card sign-ups, reading free cards and deleting greeting cards older than 6 months. | Rarely |
| `share.jpg` | 1200 x 630 link preview image for Facebook, WhatsApp and Meta ads (the `og:image` in `index.html` and `card.html`). | Rarely |
| `share-square.jpg` | 1080 x 1080 version of the same image, for feed posts and square ad slots. Not used by the pages. | Rarely |
| `database.rules.json` | Firebase security rules. Published in the Firebase console, not on GitHub. | For a new free gift or admin feature |
| `promo/` | Ad image templates (`tpl.html` 9:16, `share.html` 1200 x 630, `square.html` 1080 x 1080), `render.py`, and the five Christmas and New Year 9:16 images. Not uploaded to GitHub. | When making new ads |

Upload changed files in the GitHub web editor (Add file > Upload files, or open the file > pencil > paste). When `index.html` and `cards-core.js` both change, upload both together. When `database.rules.json` changes, publish the rules in Firebase (Realtime Database > Rules > Publish) before uploading the pages that need them.

## What is built (December 2026)

131 categories, 1,257 designs (565 of them watercolour). Every category has 10 designs except New and Full Moons (72), DWC Women (7: Julie 2, Michelle 5) and the anniversary milestones (3 each).

| Group on the page | Categories (key in `cards-core.js`) |
|---|---|
| Seasonal | Christmas (`christmas`), Christmas after a loss (`xmasgrief`), Christmas for someone facing cancer (`xmascancer`), Christmas after divorce (`xmasdivorce`), Far from home or alone (`xmasalone`), New Year 2027 (`newyear`), New Year's resolutions (`nyresolutions`), New Year after a hard year (`nyhardyear`) |
| Christmas for Family | Partner (`xmaspartner`), Our first Christmas together (`xmasfirst`), Husband (`xmashusband`), Wife (`xmaswife`), Mum (`xmasmum`), Dad (`xmasdad`), Stepmum (`xmasstepmum`), Stepdad (`xmasstepdad`), Mother-in-law (`xmasmil`), Father-in-law (`xmasfil`), Brother (`xmasbro`), Sister (`xmassis`), Son (`xmasson`), Daughter (`xmasdau`), Grandma (`xmasgrandma`), Grandad (`xmasgrandad`), Uncle (`xmasuncle`), Auntie (`xmasauntie`), Niece (`xmasniece`), Nephew (`xmasnephew`), Cousin (`xmascousin`), Godmother (`xmasgodmother`), Godfather (`xmasgodfather`), Godson (`xmasgodson`), Goddaughter (`xmasgoddau`), Baby's first Christmas (`xmasbaby`) |
| Christmas for Friends & More | Small business owner (`xmasbizowner`), Book lover (`xmasbooks`), Cat lover (`xmascats`), Dog lover (`xmasdogs`), New friend (`xmasnewfriend`), Close friend (`xmasclosefriend`), Colleague (`xmascolleague`), Boss (`xmasboss`), Teacher (`xmasteacher`), Carer or nurse (`xmascarer`), Neighbour (`xmasneighbour`), An ex, still friends (`xmasex`) |
| Letters from Santa | Personalised letter (`santaletter`), Greetings from Santa (`santa`). Paid: a single greeting code or any pass, never the free greeting. |
| Birthdays | Birthdays (`birthday`), Birthdays for him (`birthdayhim`), Birthdays for her (`birthdayher`), Birthday after a loss (`bdaygrief`), Birthday after divorce (`bdaydivorce`) |
| Birthdays for Family | My partner (`bdaypartner`), Husband (`bdayhusband`), Wife (`bdaywife`), Mum (`bdaymum`), Dad (`bdaydad`), Stepmum (`bdaystepmum`), Stepdad (`bdaystepdad`), Mother-in-law (`bdaymil`), Father-in-law (`bdayfil`), Brother (`bdaybro`), Sister (`bdaysis`), Son (`bdayson`), Daughter (`bdaydau`), Grandma (`bdaygrandma`), Grandad (`bdaygrandad`), Uncle (`bdayuncle`), Auntie (`bdayauntie`), Niece (`bdayniece`), Nephew (`bdaynephew`), Godmother (`bdaygodmother`), Godfather (`bdaygodfather`), Godson (`bdaygodson`), Goddaughter (`bdaygoddau`), Baby's first birthday (`bdaybaby`) |
| Birthdays for Friends & More | Small business owner (`bdaybizowner`), Book lover (`bdaybooks`), Cat lover (`bdaycats`), Dog lover (`bdaydogs`), New friend (`bdaynewfriend`), Close friend (`bdayclosefriend`) |
| Valentine's Day | Romantic love (`valromantic`), New love and crushes (`valnew`), For him (`valhim`), For her (`valher`), Marriage and long-term love (`valmarriage`), Long-distance love (`valdistance`), Family (`valfamily`), From the pets (`valpets`), Funny and cheeky (`valcheeky`), For friends (`valfriends`), Spicy and naughty (`valspicy`), Breakups and moving on (`valbreakup`) |
| Love | I love you (`loveyou`), Not quite a couple yet (`dating`) |
| Anniversaries | For a couple (`annicouple`), For my partner (`annipartner`), 1st Paper (`anni1`), 2nd Cotton (`anni2`), 3rd Leather (`anni3`), 5th Wood (`anni5`), 10th Tin (`anni10`), 15th Crystal (`anni15`), 20th China (`anni20`), 25th Silver (`anni25`), 30th Pearl (`anni30`), 35th Coral (`anni35`), 40th Ruby (`anni40`), 45th Sapphire (`anni45`), 50th Gold (`anni50`), 55th Emerald (`anni55`), 60th Diamond (`anni60`), 70th Platinum (`anni70`), Anniversary after a loss (`annigrief`) |
| Celebrate | Congratulations (`congrats`), Thank you (`thankyou`), New chapter (`newchapter`) |
| Care | Thinking of you (`thinking`), Get well soon (`getwell`), With sympathy (`sympathy`) |
| Inspire | Empowerment (`empowerment`), New and Full Moons (`moons`), Mercury Retrograde (`mercury`), DWC Women (`dwcwomen`), Small business thoughts (`smallbiz`) |
| Sorry | I'm sorry (`sorry`), Sorry I said something stupid (`sorrysaid`), Sorry I forgot your birthday (`sorrybday`), Sorry I've been a bad friend (`sorryfriend`) |

Standing design decisions:

- Christmas categories need not be plum. Each Christmas-for category has 5 watercolour and 5 flat cards (Mum: all flat; Dad: 4 watercolour).
- Never reuse a drawing in another category. Each category has its own cat and its own dog.
- Sad categories (With sympathy, Christmas after a loss, Christmas for someone facing cancer, Birthday after a loss) use muted colours and no confetti, and replace Funny and Snarky with heartfelt tones.
- Tones: With sympathy, Christmas after a loss and Birthday after a loss use Heartfelt, Comforting, Remembering, Inspiring. Cancer uses Heartfelt, Comforting, Hopeful, Inspiring (no recovery promises, no fight or battle words). Sorry categories use Classic, Heartfelt, Funny, Inspiring (no Snarky: snark undercuts an apology). Every other category uses Classic, Funny, Snarky, Inspiring.
- Funny lines about divorce are about freedom and fresh starts, never about the ex. Stepmum and Stepdad lines are about thanks and choosing each other, never replacement.
- DWC Women shares the Empowerment one-liners.
- Sorry cards are about apologies only. Condolence wording stays in With sympathy. Pets are optional in Sorry categories.
- Build new categories two at a time: build, check, send, then the next pair. Valentine's Day is built three at a time.
- Valentine's Funny and cheeky, For friends, Spicy and naughty and Breakups and moving on are adult humour (swearing allowed). Keep them out of Meta ads and off the main page rows.
- Keep every page straightforward for newcomers. Before building, flag anything a first-time visitor could find confusing (for example two rows both called Mum) and let Cami decide.
- Birthdays for Family categories have 5 watercolour and 5 flat designs each. Mum has no cat or dog (reading glasses and a ringing phone instead); every other category has its own cat and dog.
- Sibling lines never assume who is older.
- In-law lines are warm and never mock the in-law. They refer to "my other half" or "the person I married", so they work for any couple.
- Niece and Nephew lines and designs work for a child or a grown-up. So do Godson and Goddaughter.
- Godfather wording carries no film references.
- Birthdays for Friends & More categories have 5 watercolour and 5 flat designs each, with their own cat and dog. Every Cat lover and Dog lover design features a cat or a dog.
- Birthday after a loss is for the grieving person's own birthday, the first since their loss. Its headlines never say "Happy".
- The sad birthday categories sit at the end of the Birthdays tab, the same way the sad Christmas categories follow Christmas in Seasonal.
- Anniversaries: For a couple (to a couple you know) and For my partner (your own anniversary). For my partner wording suits married and unmarried couples, so it says "partner", never husband or wife.
- Anniversary milestones each get their own category, so their one-liners can name the year: 3 designs each, art from the traditional gift. 1st to 35th use Classic, Funny, Snarky, Inspiring; 40th to 70th use Classic, Heartfelt, Funny, Inspiring (no Snarky on cards to grandparents).
- Milestones are built six categories at a time (18 designs per batch), an agreed exception to the two-at-a-time rule.
- An ex, still friends (`xmasex`) is for exes on good terms. It is not a sad category: lines are playful snark or "we didn't work out, but I'm happy for you", never bitter and never about getting back together. Tones: Classic, Funny, Snarky (6 lines, Cami's choice) and No hard feelings (`nohard`, a tone only this category uses). It sits apart from Christmas after divorce, which is written for the person going through the divorce.
- Far from home or alone (`xmasalone`) follows the sad-category rules (muted colours, no confetti, no "Happy" headlines) with tones Heartfelt, Comforting, Hopeful, Inspiring. It sits in Seasonal after Christmas after divorce. Lines never pity the reader.
- Carer or nurse lines suit nurses and paid or family carers. Never use a red cross on a design: it is a protected emblem.
- Cousin lines work for any age and never assume who is older.
- Teacher lines and designs work for any teacher (nursery to secondary, or a tutor), sent by a child or a parent.
- Anniversary after a loss is for someone whose partner has died, on their anniversary. It follows the sad-category rules: muted colours, no confetti, headlines never say "Happy", tones Heartfelt, Comforting, Remembering, Inspiring. Lines say "them", so they suit married and unmarried couples. It sits at the end of the Anniversaries row.

## cards-core.js, section by section

### Section 1: settings

`CONFIG.firebase` (live keys), `CONFIG.bundles` (prices and Shopify direct-checkout links), `CONFIG.gifts`, `PASS_DAYS`.

| Option | Price | Shopify variant |
|---|---|---|
| First card | Free (one per email) | - |
| One Card | 1 GBP | 68940695437533 |
| 1 Month | 6 GBP | 68940695470301 |
| 3 Months | 15 GBP | 68940695503069 |
| 1 Year | 27 GBP | 68940695535837 |
| Life Direction Report (gift, card included) | 15 GBP | 68948469579997 |

Passes start on the day the first card is sent, not on the day of purchase.

Gifts: Potato Possibilities (Mike Devlin), Moon Phases (Michelle Wollaston) and the 2027 DWC Journal are free. The Life Direction Report is paid; the recipient sees her gift code to enter on Michelle's Google Form.

### Section 2: designs

**THEMES.** Each theme sets the background, text colour, four art colours (`a1` deepest, `a2` mid, `a3` accent, `a4` pale), four decor colours, and snow/sparkle colours for light themes. `dark: true` means white text.

Plum family: `plum` (dark), `blush`, `mist`.
Paper (for watercolour cards): `paper` (warm cream), `snowpaper` (cool blue-white), `rosepaper` (pale pink).
Colour: `midnight`, `forest`, `noir`, `slate`, `ocean`, `berry` (dark); `scarlet`, `frost`, `caramel`, `champagne`, `coral`, `sage`, `dawn`, `lilac`, `sky`, `sunshine`, `stone` (light).

To add a theme, copy one of the same kind (dark or light) and change the colours. The art picks them up automatically.

**WOMEN.** Julie Hayes and Michelle Wollaston. Each holds a name, initials, a fallback `photo` and `quote`, and an author page `url`. Michelle is complete (author page: `https://dwcmagazine.com/blogs/dwc-voices/tagged/michelle-wollaston`). Julie's photo, quote and author page link are still placeholders.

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
- `photo`, `quote`: DWC Women only. Override the woman's WOMEN photo and quote for this one card. Photo is a bare Shopify CDN link with no `?v=`. The portrait is 116px on every card. Quotes over 120 characters get a smaller headline (22px) and quote (11px) automatically so the front fits.
- `photoPos`: DWC Women only, optional. Moves the crop inside the photo circle, as a CSS object-position (for example `'50% 20%'` to show higher up the image). Blank crops to the centre.
- `article`: DWC Women only. The source article title for the quote. For reference; it does not show on the card.

Changing a design's theme or art changes how cards already sent with it look. Their words stay the same.

**TONES and LINES.** One-liners per category and tone, three per tone. A category shows only the tones it has lines for, in TONES order. Each sent card stores its own words, so editing a line never changes cards already sent. Lines must be 160 characters or fewer (Firebase rule).

### Sections 3 onwards: drawing code

**Watercolour.** For every new drawing use `wcd(inner)` and `inkd(inner)`, the defined version (20 December 2026). The earlier drawings use these two: `wc(inner)` paints soft washes and `ink(inner)` adds fine hand-drawn lines on top. Both use SVG filters (`dwcc-wc`, `dwcc-ink`) that `injectStyles()` adds once per page in a hidden `dwcc-defs` element, so never replace `document.body.innerHTML` on a page that shows cards. Watercolour art keys start with `wc`. `pine()` and `hollyLeaf()` are watercolour helpers. Watercolour takes more work for a phone to draw: if a grid stutters on older phones, keep the watercolour cards still in the grid and animate only the opened card.

Class names inside art must be unique to that art (prefix them with the art's own class, for example `.dwcc-lanterns .lrise`). `.dwcc-art .rise` is a shared rising-heart style.


Art names must be unique: if two `case` lines share a name, the first one wins and the second drawing never shows. Search the file for `case 'name':` before adding one.

Every art piece is a `case` in `artHtml()`, with its styles in the `CSS` list. Reusable helpers:

- `catFront(options)` and `dogFront(options)` draw a front-facing sitting cat or dog in any colours, with optional extras (held heart, cape, rose, mask, podium, medal). Use these for new pets.
- `heartPath`, `starPts`, `flameSvg`, `partyHat`, `rosettePetals`.

Every animation stops for visitors who turn on reduced motion.

## index.html (card maker)

- DWC footer is the house standard (from DWC Weekly Issue 116), converted to px, with a DWC Magazine button first in its row of buttons. The DWC site header was removed on 13 December 2026, so the page opens on the DWC Cards bar.
- Browse groups are set in `GROUPS` near the top of the script. A new category not listed there appears under More. Hero sample cards are set in `HERO`.
- **Menu (12 December 2026, replaces the sticky tab bar and category buttons):** "Browse by occasion" is a row of round picture tiles, one per group, with a light left arrow and a plum right arrow (2 tiles at a time on a phone, 4 on a tablet, 6 on desktop). Each tile shows the drawing from one design in that group, with its words hidden (`TILE_ART` in `index.html`). Watercolour designs are used wherever the group has one: Santa's workshop (`npl-shop`), the door wreath (`xdv-door`), stacked gifts (`xsis-gifts`), the cat with a bauble (`xcl-bauble`), the cake slice (`bdv-slice`), Mum's cake (`bmu-cake`), the dog with balloons (`bdl-balloons`), the ring box (`anc-rings`), the suitcase (`nc-case`) and the tulip jar (`sr-tulips`). Love (`ly-roses`), Care (`ty-tulip`) and Inspire (`em-rocket`) use flat designs until they have watercolour ones; a group not in `TILE_ART` uses its first watercolour design automatically. The menu is not sticky; a small plum "Menu" button appears at the bottom right once the tiles scroll up out of view.
- **Rails:** every row of greeting cards shows one card at a time on a phone, three on a tablet and four on desktop, with arrows either side. Swiping works too and stops on a whole card. The tile row uses the same rail code (`rail()`, `railArrows()`).
- **Choose a category** (15 December 2026): on a group page, every category as a wrapped list of buttons under the heading; on a category page, one swipeable row with arrows (`rail('catrow')`), current category highlighted. One tap opens the category (`catJump()`, `showCatOn()`).
- Inside a group, category names are short (Mum, Dad, Book lover). The group heading already says Christmas or Birthdays. A breadcrumb (Home &rsaquo; group &rsaquo; category) sits above every view except the main page.
- `MILESTONES` adds a gift note under each anniversary milestone heading ("The 1st anniversary is paper. Gift ideas: ..."), in both the category view and the All cards rows. Entries for milestones not yet built stay hidden until the category has designs.
- `SEE_ALSO` adds a cross-link line under a category heading. Small business thoughts points to both Small business owner categories (Christmas and Birthday), and each of them points back. A second link uses `occ2` and `text2`.
- **Main page:** only the categories in the current season's `featured` list (in `SEASONS`; 10, or 12 at New Year), each as a rail with "View all", then a "More occasions" list of every group. Featured rows use full names ("Christmas for Mum"), so two rows called Mum never appear. The old All cards page (all 109 rows) is gone.
  - Christmas (1 November to 25 December since 27 December 2026), approved by Cami (first two swapped 19 December 2026): Christmas, Personalised letter from Santa, Christmas for my partner, Christmas for Mum, Christmas for Dad, Christmas for a close friend, Christmas for a colleague, Christmas after a loss, New Year 2027, Birthdays.
  - New Year (26 December to 3 January; two Valentine's Day rows added at the end, 27 December 2026): New Year 2027, New Year's resolutions, New Year after a hard year, Birthdays, Birthdays for her, Birthdays for him, Thank you, Thinking of you, I love you, Congratulations, New chapter, With sympathy.
  - Love (4 January to 31 October; four Valentine's Day rows first until 14 February, 27 December 2026): I love you, Not quite a couple yet, Anniversary for my partner, Birthdays, Birthdays for her, Birthdays for him, Thank you, Thinking of you, Congratulations, DWC Women.
- **Group view:** a tile opens its group: one rail per category. **View all:** the full grid of one category.
- Only cards and tiles on screen animate; those out of view (above, below or slid sideways) stay still. This keeps scrolling smooth on phones.
- Step 2 (write) and step 3 (send) are unchanged from the original build: one-liners, gifts, codes, free card, drafts saved while she pays in another tab, link to a design with `index.html?card=DESIGN-ID`.
- **The dates and tile order in the next line were replaced on 27 December 2026: see that session log.**
- Seasons (`SEASONS` in `index.html`) switch by the visitor's date every year, with no upload needed (Christmas from 1 November since 27 December 2026): 1 November to 25 December the page as built; 26 December to 3 January New Year leads the Seasonal tab and the hero; 4 January to 31 October Love is the first tile, Love greeting cards fill the hero, the three Christmas tabs move to the end of the row and the three New Year categories are hidden (their designs stay in `cards-core.js` for next year: relabel to 2028 and change the `year` values). Preview any season with `?season=christmas`, `?season=newyear` or `?season=love`.
- The footer newsletter sign-up is a link to dwcmagazine.com, because the PushOwl form only works on Shopify pages.
- **Hero:** the white button reads "Your first greeting is free" (matching the ad images) and goes to the menu tiles; the first row under them is always one the free greeting covers. On `?tab=santa` the hero is about Letters from Santa (`dwccHero()`, `renderHero()`). The outlined button is "Unlimited greetings from &pound;6".
- **FAQ** at the bottom of the page: 11 questions (`renderFaq()`), with prices and gifts read from `cards-core.js`, and FAQPage structured data for search. The answers on 6 months and refunds follow the policies: update them if the solicitor changes either. Contact in the FAQ: camille@dwcmagazine.com (Cami's choice).
- **Buy consent:** removed from the cards page on 13 December 2026 (Cami's decision). Consent to immediate delivery and the end of the 14-day right to cancel moves to the Shopify product pages for DWC Cards codes and the Life Direction Report. Until those pages carry it, buyers keep their 14-day right to cancel. Buy buttons work straight away; InitiateCheckout fires on click.
- **Policy links:** "By creating a greeting card you agree to our terms and privacy policy" above the Create button, and Terms &middot; Privacy &middot; Refunds &middot; Cookie settings in the footer (`TERMS_URL`, `REFUND_URL` and `CONFIG.privacyUrl`). Cookie settings brings the cookie bar back; Decline also deletes Meta's `_fbp` cookie.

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
- **Where free senders came from:** each free greeting's sign-up saves `source` from the visit's link (`utm_source/utm_campaign/utm_content`, for example `meta/xmas/Xmas tree`, `dwc-card/send-back`, `code-email`). It shows in the CSV's `source` column and as "Came from" in Recent free cards. Visits with no tag save nothing. Read from the link of the current visit only; nothing is stored on the visitor's device. Paid passes are not tagged.
- The CSV has no recipient or message. To count free cards, the CSV is quicker.
- **Recent free cards** (admin.html > Show free cards): every free card, newest first, 25 at a time, with sender email, To, From, design, one-liner, message, gift and an Open card link. It needs the admin read rules on `cards` and `cardAccess` and the `.indexOn` on `access` in `database.rules.json` (published December 2026).
- The console has no filter for free cards only, so use the Recent free cards list instead.
- **Delete greeting cards older than 6 months** (admin.html, bottom panel): press once a month. "Find old greeting cards" counts cards sent more than 6 months ago and shows the cut-off date; "Delete them" removes each card and its `cardAccess` record, 100 at a time. Sign-ups (`leads`), codes and `freeUsed` are kept, so nobody gets a second free greeting. Needs the 12 December rules: admin may delete `cards/$cardId` and `cardAccess/$cardId` (nobody else can change or delete), and `cards` is indexed on `created`. The privacy policy and terms promise this deletion, so it must keep happening.
- A recipient who opens a deleted or broken link sees "This greeting card can no longer be opened" with the 6-month explanation and a "Send a greeting card" button (`card.html`).

## Marketing

### Ad images (promo/)

- Five 1080 x 1920 (9:16) images: `xmas-tree`, `xmas-gift`, `xmas-globe`, `ny-countdown`, `ny-champagne`.
- Same text on every image: eyebrow "DWC Cards", caption "Forgot the Christmas cards? / We've got you." (second line italic plum), a "Your first greeting is free" button and cards.dwcmagazine.com. Files end in `greeting.png` (re-rendered December 2026 after the financial-services rejection).
- Layout rule: all text and the card sit inside the centre 4:5 area (1080 x 1350, from 285px to 1635px down), so nothing is cut when Meta crops to 4:5. Measured positions: eyebrow 372px, caption 414-557px, card 596-1356px, button 1392-1467px, URL 1485-1522px.
- Background: soft cream radial (#ffffff to #f9f4ee to #efe3ea). Card scaled 1.9x with a 24px radius and a soft shadow.
- Made by rendering the real card designs from `cards-core.js` with `promo/tpl.html` (`?d=DESIGN-ID`) and `promo/render.py` in a headless browser with the brand fonts. To make images for another card, change the design ids and the caption in the template. A Claude session can re-run this; it does not run on a Chromebook.

### New Year ads (20 December 2026)

Six 1080 x 1920 images, files `DWC_Cards_9x16_NY27_...png`: treadmill (yellow), cat (teal), chocolates (pink), gold bowl (navy), wellies (plum), dog (terracotta). Text runs from 318px to 1579px, inside the centre 4:5. Each link opens the design in the ad, and "Back to designs" shows the three New Year rows. The links need the 20 December, 22:58 upload to be live first.

1. TREADMILL (1_treadmill, yellow)
We all know someone who just joined a gym. Your first greeting is free, so send them this one.
An animated New Year greeting that opens in an envelope on their phone. Choose a design, add your message and share the link by WhatsApp, email or text. It takes minutes.
Send yours: https://cards.dwcmagazine.com/?season=newyear&card=nyr-treadmill&utm_source=meta&utm_campaign=newyear&utm_content=treadmill

2. CAT (2_cat, teal)
New year, same magnificent you. Your first greeting is free: send this cat to a friend who needs no improving.
Ten funny resolution designs, with ready-made lines from classic to snarky. Pick one, sign it and share the link before midnight. Sending to the whole group chat? Unlimited greetings start at &pound;6 for a month.
Send yours: https://cards.dwcmagazine.com/?season=newyear&card=nyr-cat&utm_source=meta&utm_campaign=newyear&utm_content=cat

3. CHOCOLATES (3_chocolates, pink)
One chocolate left. Zero resolutions started. Your first greeting is free, so share the feeling with a friend.
Animated New Year greetings for people who plan to begin on Monday. Write your own message or use one of ours. No stamps and no app: they tap the link and it opens.
Send yours: https://cards.dwcmagazine.com/?season=newyear&card=nyr-choc&utm_source=meta&utm_campaign=newyear&utm_content=chocolates

4. GOLD BOWL (4_gold-bowl, navy)
Know someone who had a hard 2026? Your first greeting is free. Send them a few kind words for the new year.
A bowl mended with gold, with your message inside. Ten gentle New Year designs with heartfelt, comforting and hopeful lines, for when the right words are hard to find. It opens on their phone in an envelope.
Send yours: https://cards.dwcmagazine.com/?season=newyear&card=nyh-bowl&utm_source=meta&utm_campaign=newyear&utm_content=bowl

5. WELLIES (5_wellies, plum)
Think of the friend who kept going all year. Your first greeting is free. Send her this: "You Made It."
Muddy boots, a warm front door and your own message inside. Choose your design, write a line or two and share the link. It arrives the moment you send it, wherever she lives.
Send yours: https://cards.dwcmagazine.com/?season=newyear&card=nyh-wellies&utm_source=meta&utm_campaign=newyear&utm_content=wellies

6. DOG (6_dog, terracotta)
For the friend you'd walk beside through anything. Your first greeting is free. Send it before the new year.
An animated greeting with your message inside, ready in minutes and shared by WhatsApp, email or text. More than one friend to thank? Unlimited greetings start at &pound;6 for a month.
Send yours: https://cards.dwcmagazine.com/?season=newyear&card=nyh-dog&utm_source=meta&utm_campaign=newyear&utm_content=dog

### Post captions (Christmas and New Year)

Five variants, written to the wording standard. Lead with the problem, explain the greeting, end on "Your first greeting is free" and the URL. Ad headline: "Send a Christmas greeting". Button: Learn More or Send Message.

1. Forgot the Christmas cards? We've got you. Send an animated Christmas greeting by link. Pick a design, write your message and it lands on their phone in minutes, by WhatsApp or email. Your first greeting is free. cards.dwcmagazine.com
2. No stamps. No queue at the post office. No "it'll arrive after Boxing Day." Send an animated Christmas or New Year greeting that opens on their phone. Choose a design, add a message, share the link. Your first greeting is on us. cards.dwcmagazine.com
3. Still owe someone a Christmas greeting? There's time. Choose from over 300 animated Christmas and New Year 2027 designs, write your message and send it in minutes. Your first greeting is free. cards.dwcmagazine.com
4. A greeting that moves. Snow falls, gifts open, glasses clink. Animated greeting cards from DWC Magazine for Christmas, New Year and every occasion after. Send by link, WhatsApp or email. Your first greeting is free. cards.dwcmagazine.com
5. Christmas is in [X] days. Your greetings don't need to be in the post. Send an animated greeting in under five minutes, with your own message and a free gift attached if you like. Your first greeting is free. cards.dwcmagazine.com (update the day count daily)

### 7-day plan (13 to 19 December 2026)

Awareness and sales run together, because Christmas buying ends on 24 December; the week builds the audience to sell to from 20 to 24 December. Hooks: Royal Mail's last 2nd Class posting day (18 December) and international post already closed for Europe and Australia (11 December).

- Ads: greetings campaign (Sales objective, optimised for Lead, RM40 a day, five greeting images, `utm_campaign=xmas`) and a Santa campaign (optimised for Lead, RM20 a day, five Santa images, `?tab=santa&utm_campaign=santa`). From day 4, retarget visitors who sent nothing with the &pound;6 pass. Pause anything above RM15 per greeting; raise winners about 20%.
- Threads: one multi-post thread a day, with the link in the last post.

| Day | Theme | Also |
|---|---|---|
| Sun 13 | "Forgot the Christmas cards?" | Send greetings to every contributor and Cornerstone Partner |
| Mon 14 | Too late to post overseas | Short post in Women Helping Women Entrepreneurs ("comment CARD") |
| Tue 15 | The range (109 categories) | DWC Weekly house ad, push and email |
| Wed 16 | Letters from Santa (print it) | Stories: screen recording of a letter opening; first ad checkpoint |
| Thu 17 | Christmas when it's hard (no sales push) | Michelle shares her DWC Women designs |
| Fri 18 | Last 2nd Class post day | Start pass retargeting |
| Sat 19 | 6 days to go | Review the week, set the budget for 20 to 24 December |

Each morning: free greetings by source in the admin CSV (send-back shows whether recipients become senders), Meta cost per Lead, Shopify orders. 20 to 24 December: sales only (retargeting, last 1st Class post day on 21 December, Christmas Eve).

### Meta ads on the subdomain

- **Decision (11 December 2026, replaces "no pixel"):** Meta pixel `839068327507839` (DWC Magazine Pixel, the same one the Shopify Facebook & Instagram app uses) on `index.html`. It loads only after the visitor presses Accept on the cookie bar ("We use cookies to measure our ads."); the choice is remembered in `dwcc_consent`. Events: PageView; Lead whenever any greeting is sent (free, code, pass, gift or Letters from Santa; changed 11 December 2026, previously free greetings only), with `content_name` (design id), `content_category` (category) and `access` (free, code or gift); InitiateCheckout (value and GBP) when a pass Buy button or the paid gift Buy button is clicked. Purchase comes from Shopify's app (data sharing at Maximum). `card.html` has no pixel.
- **Ad links:** `cards.dwcmagazine.com/?tab=santa` opens the Letters from Santa group with its tile selected. Any group id in GROUPS works (`xmasfamily`, `xmasfriends`, `seasonal`). `?card=DESIGN-ID` still opens a design directly.
- **Pixel check (12 December 2026):** free, single code, pass, Santa and paid gift sends each fire one Lead; refused sends fire none; Buy fires InitiateCheckout only after the buy consent tick. Cami's own test sends count as Leads: press Decline on her own devices, or use Test Events. Meta shows fewer Leads than the admin CSV, because visitors who decline are invisible to Meta.
- **Campaign plan:** Sales objective, conversion event Purchase only (Cami's decision, 19 December 2026; Lead and InitiateCheckout were tried first). Judge on ad spend divided by card orders. Older Lead and Traffic notes in this section are history.
- **Campaign:** Traffic objective, conversion location Website, performance goal Maximise number of link clicks (Landing page views needs a pixel).
- **Placements:** choose Manual placements, devices All, then tick only these:
  - Feeds: Facebook Feed, Instagram feed, Instagram Explore.
  - Stories and Reels: Facebook Stories, Instagram Stories, Facebook Reels, Instagram Reels.
  - Untick everything else: Audience Network, Messenger (inbox and Stories), Facebook right column, Marketplace, Facebook business Explore, video feeds, in-stream, search results, Threads.
  - The 9:16 images suit Stories and Reels as they are. Feeds crop them to 4:5, which is why all text sits in the centre 4:5 area.
- **Ad set:** RM40 a day for the first three days, judged on cost per extra free greeting (target under RM8, pause above RM15). Then raise about 20% every two days, up to RM80 to RM100 a day, until 23 December. Switch to the two New Year images from 26 to 31 December. Targeting: women only, same excluded countries as the podcast guide.
- **Link:** `https://cards.dwcmagazine.com/?utm_source=meta&utm_campaign=xmas`
- **Measuring:** compare daily free-card sign-ups (admin.html CSV) before and during the ads. Paid passes still show as Shopify orders.
- **Domain verification:** verifying dwcmagazine.com covers cards.dwcmagazine.com.
- **Rejection (December 2026):** the first ads were rejected as financial services because of the "card" wording. Fixed with the wording standard above. Never tick the Financial products and services special ad category.
- **Sharing Debugger:** after changing titles, descriptions or `share.jpg`, paste the URL into developers.facebook.com/tools/debug and press Scrape Again. Response code 206 and the fb:app_id warning are both fine.

## Session log: 10 December 2026

- Built Mother-in-law (`xmasmil`) and Father-in-law (`xmasfil`): 20 designs (10 watercolour), one-liners and 16 new drawings, added to Christmas for Family.
- `admin.html`: Recent free cards list. `database.rules.json`: admin read on `cards` and `cardAccess`, index on `access`. Publish the rules in Firebase before uploading admin.html.
- Meta ads rejected as financial services because of the "card" wording; the review request was refused. Fix: the wording standard (greeting card, greeting) on every page, the five ad images re-rendered with "Your first greeting is free", and greeting captions.
- `share.jpg` (1200 x 630) made and set as `og:image` in `index.html` and `card.html`. `share-square.jpg` (1080 x 1080) for posts.
- SEO on `index.html`: title "Send a Greeting Card | DWC Magazine", description, canonical, Open Graph, X card and JSON-LD. `card.html` set to noindex.
- Hero buttons fixed: "Browse greeting cards" white, "Unlimited greetings from 7 GBP" outlined (a later `.btn` rule was overriding them).
- Sharing Debugger: the image reads; response 206 and the fb:app_id warning are both fine.

## Session log: 10 December 2026 (Sorry)

- New Sorry group in `GROUPS` (`index.html`).
- Built I'm sorry (`sorry`, ids `sr-`) and Sorry I said something stupid (`sorrysaid`, ids `ss-`): 20 designs (9 watercolour), one-liners and 18 new drawings.
- Built Sorry I forgot your birthday (`sorrybday`, ids `sbd-`) and Sorry I've been a bad friend (`sorryfriend`, ids `sf-`): 20 designs (10 watercolour), one-liners and 18 new drawings. The Sorry group is complete.
- A new park bench was first named `wcbench`, which a Christmas card already uses. Renamed to `wcparkbench`.
- Built Christmas Husband (`xmashusband`, ids `xhu-`) and Wife (`xmaswife`, ids `xwi-`) in Christmas for Family, after Partner: 20 designs (10 watercolour), each with its own cat and dog, one-liners and 18 new drawings.
- Built Christmas Cat lover (`xmascats`, ids `xcl-`) and Dog lover (`xmasdogs`, ids `xdl-`) in Christmas for Friends & More: 20 designs (10 watercolour), every one featuring a cat or a dog, and 18 new drawings. Chosen over the year-round versions because Christmas traffic comes first; year-round Cat lovers and Dog lovers stay on the to-do list.
- Built New chapter (`newchapter`, ids `nc-`) in Celebrate, and Baby's first Christmas (`xmasbaby`, ids `xbb-`) at the end of Christmas for Family: 20 designs (10 watercolour) and 18 new drawings. Baby's first Christmas has its own cat and dog.
- Headlines and lines avoid echoing song titles and lyrics ("Rocking Around the Tree" became "Giddy Up, Little One").
- An xl word must fit the card: "Meow" was too wide at full size, so the cat card uses "Purr".

## Session log: 10 December 2026 (Birthdays for Family)

- New group "Birthdays for Family" in `GROUPS` (`index.html`), after Birthdays, with all eight keys.
- Built in four pairs, 80 designs (40 watercolour) and 72 new drawings: Mum (`bdaymum`, ids `bmu-`) and Dad (`bdaydad`, `bdd-`); Husband (`bdayhusband`, `bhu-`) and Wife (`bdaywife`, `bwi-`); Brother (`bdaybro`, `bbr-`) and Sister (`bdaysis`, `bsi-`); Son (`bdayson`, `bso-`) and Daughter (`bdaydau`, `bda-`).
- Mum's cat and dog were swapped for reading glasses (`mumspecs`) and a ringing phone (`mumcalling`). The sun hat (`wcsunhat`) now rests on a beach towel.
- `index.html`: group names added to the All cards row headings (`.row-grp`).

## Session log: 10 December 2026 (Birthdays for Family, part 2)

- Built in four pairs, 80 designs (40 watercolour) and 72 new drawings, all added to Birthdays for Family in `GROUPS` (`index.html`): Grandma (`bdaygrandma`, ids `bgm-`) and Grandad (`bdaygrandad`, `bgd-`); Auntie (`bdayauntie`, `bau-`) and Uncle (`bdayuncle`, `bun-`); Mother-in-law (`bdaymil`, `bml-`) and Father-in-law (`bdayfil`, `bfl-`); Niece (`bdayniece`, `bni-`) and Nephew (`bdaynephew`, `bne-`).
- Order in the Birthdays for Family row: Husband, Wife, Mum, Dad, Mother-in-law, Father-in-law, Brother, Sister, Son, Daughter, Grandma, Grandad, Uncle, Auntie, Niece, Nephew (the same order as Christmas for Family).
- Each category has 5 watercolour and 5 flat designs, its own cat and its own dog, and one xl word (Gran, Legend, Icon, Hero, Joy, Ace, Star, Epic).
- Fixed the reduced-motion rule in `cards-core.js`: a missing `}` after `.dwcc-wcsprout .gr{transform:none;` had swallowed every Birthdays for Family rule after it.
- The Mother-in-law silk scarf read as trousers on screen, so that card is a folding fan (`wcfoldingfan`, id `bml-fan`).

## Session log: 10 December 2026 (Birthdays for Family, part 3)

- Built in four pairs, 80 designs (40 watercolour) and 72 new drawings, so Birthdays for Family now matches Christmas for Family: My partner (`bdaypartner`, ids `bpt-`) and Baby's first birthday (`bdaybaby`, `bbb-`); Stepmum (`bdaystepmum`, `bsm-`) and Stepdad (`bdaystepdad`, `bsd-`); Godmother (`bdaygodmother`, `bgo-`) and Godfather (`bdaygodfather`, `bgf-`); Godson (`bdaygodson`, `bgs-`) and Goddaughter (`bdaygoddau`, `bgdau-`).
- Order in the Birthdays for Family row: My partner, Husband, Wife, Mum, Dad, Stepmum, Stepdad, Mother-in-law, Father-in-law, Brother, Sister, Son, Daughter, Grandma, Grandad, Uncle, Auntie, Niece, Nephew, Godmother, Godfather, Godson, Goddaughter, Baby's first birthday (the same order as Christmas for Family).
- Each category has 5 watercolour and 5 flat designs, its own cat and its own dog, and one xl word (Love, One, Gem, Champ, Fab, Rock, Cool, Wow).
- `index.html`: the eight keys added to `bdayfamily` in `GROUPS`. Nothing else on the page changed.
- Redrawn after the first check: the lemonade jug, the canoe, the keys on the keyring, the jewellery box lid, the baby socks and the balloon dog.

## Session log: 10 December 2026 (Birthdays for Friends & More, sad birthdays)

- New group "Birthdays for Friends & More" in `GROUPS` (`index.html`), after Birthdays for Family, with six keys. The browse bar now has 11 group tabs plus All cards.
- Built in four pairs, 80 designs (40 watercolour) and 72 new drawings: Small business owner (`bdaybizowner`, ids `bbz-`) and Book lover (`bdaybooks`, `bbk-`); Cat lover (`bdaycats`, `bcl-`) and Dog lover (`bdaydogs`, `bdl-`); New friend (`bdaynewfriend`, `bnf-`) and Close friend (`bdayclosefriend`, `bcf-`); Birthday after a loss (`bdaygrief`, `bgr-`) and Birthday after divorce (`bdaydivorce`, `bdv-`).
- Birthday after a loss and Birthday after divorce added to the end of the Birthdays group in `GROUPS`.
- xl words: Boss, Read, Paws, Wag, Yay, Fave, Hugs, Free.
- `index.html`: `SEE_ALSO` now links Small business thoughts and Birthday Small business owner both ways; `seeAlso()` shows an optional second link (`occ2`, `text2`).
- Redrawn after the first check: the till receipt, the pop-up book, the bone cake, the treats jar, the twin party hats, the daisies and the front door (the first version read as a headstone).

## Session log: 10 December 2026 (Anniversaries)

- New group "Anniversaries" in `GROUPS` (`index.html`), after Love.
- Built For a couple (`annicouple`, ids `anc-`, all 10 watercolour) and For my partner (`annipartner`, ids `anp-`, 5 watercolour and 5 flat, with its own cat and dog and the xl word Us): 20 designs and 19 new drawings.
- Redrawn after the first check: the swans, the bouquet (the flowers read as faces), the love lock (read as a cage), the dance shoes and the breakfast tray. The slippers were replaced by two mugs (`wcanmugs`, id `anc-mugs`).
- Group tabs now sit on one line that scrolls sideways on every screen (they had wrapped onto three lines on a wide screen). They stay centred when they all fit, and the selected tab scrolls into view. A white fade marks whichever end has more tabs off screen; on desktop the fade carries an arrow button that scrolls the row (`groupArrows()` in `index.html`). Phones show the fade only, since they swipe.

## Session log: 10 December 2026 (Anniversary milestones, batch 1)

- Built 1st Paper (`anni1`, ids `am1-`), 2nd Cotton (`anni2`, `am2-`), 3rd Leather (`anni3`, `am3-`), 5th Wood (`anni5`, `am5-`), 10th Tin (`anni10`, `am10-`) and 15th Crystal (`anni15`, `am15-`): 18 designs (12 watercolour, 6 flat) and 18 new drawings, each based on the traditional gift. Keys added to `anniversaries` in `GROUPS`.
- Milestone one-liners: Classic and Inspiring lines work from either sender (a partner or a friend). Funny and Snarky may address the couple ("you two"). Keep this rule for every milestone.
- Gift notes under each milestone heading (`MILESTONES` in `index.html`), because not everyone knows which year is which material.
- Redrawn after the first check: the tin lantern (darker body, brighter holes) and the tin can phone (larger).

## Session log: 10 December 2026 (seasons, SEO)

- `index.html`: date-based seasons (see the index.html section). JSON-LD description now lists anniversaries.

## Session log: 11 December 2026 (pixel, consent, sample greeting card)

- `index.html`: cookie consent bar, Meta pixel after Accept, Lead and InitiateCheckout events, and a "See how a greeting card opens" link in the hero. The link opens `card.html` with a sample greeting card carried in the link itself (`#d=`), so nothing is saved; its design is the centre hero card of the current season.
- `card.html`: footer "Sent with DWC Cards &middot; Send your own animated greeting, free", and UTM tags on every link back to the maker (`utm_source=dwc-card`, campaigns `send-back`, `footer`, `sample`). The sample greeting card shows "Ready to send your own?" instead of "Send a greeting card back".
- Still to do: the privacy policy needs a line about the pixel and the greeting card data; the Make code email should link back to cards.dwcmagazine.com.

## Session log: 11 December 2026 (free greeting source)

- `cards-core.js`, `index.html`, `admin.html` and `database.rules.json`: free greetings record where the sender came from. Publish the rules before uploading the other three files.

## Session log: 11 December 2026 (Anniversaries complete)

- Built the remaining milestones in two batches, 30 designs (20 watercolour, 10 flat) and 30 new drawings, each based on the traditional gift: 20th China (`anni20`, ids `am20-`), 25th Silver (`anni25`, `am25-`), 30th Pearl (`anni30`, `am30-`), 35th Coral (`anni35`, `am35-`), 40th Ruby (`anni40`, `am40-`), 45th Sapphire (`anni45`, `am45-`), 50th Gold (`anni50`, `am50-`), 55th Emerald (`anni55`, `am55-`), 60th Diamond (`anni60`, `am60-`) and 70th Platinum (`anni70`, `am70-`). 40th to 70th use Classic, Heartfelt, Funny, Inspiring.
- Built Anniversary after a loss (`annigrief`, ids `agr-`): 10 designs (5 watercolour), its own cat and dog, the xl word Always, and 9 new drawings.
- `index.html`: the 11 keys added to `anniversaries` in `GROUPS`. The gift notes in `MILESTONES` were already there and now show. Nothing else on the page changed.
- A new teacup drawing was first named `teacupstack`, which another card already uses. Renamed to `twoteacups`.
- The Anniversaries group is complete.

## Session log: 11 December 2026 (Christmas: first together, colleague, boss)

- Built Our first Christmas together (`xmasfirst`, ids `xft-`) in Christmas for Family after My partner, and Colleague (`xmascolleague`, ids `xco-`) and Boss (`xmasboss`, ids `xbs-`) at the end of Christmas for Friends & More: 30 designs (21 watercolour), one-liners in Classic, Funny, Snarky and Inspiring, and 27 new drawings.
- Colleague and Boss allow for online workplaces: video call, mute button, team chat, wifi, logging off and a host tile, alongside office designs.
- The first-together bauble (`wcftbauble`) carries a heart on its band, with no year, so it works every Christmas.
- Colleague ids use `xco-` because `xcl-` already belongs to Christmas Cat lover.

## Session log: 11 December 2026 (Letters from Santa)

- New tab, Letters from Santa: the first tab after All cards, so its rows lead the All cards page. From 26 December it moves to the end of the row (and stays there through the Love season).
- Personalised letter (`santaletter`, ids `npl-`): 10 designs. The parent fills in the child's first name, something good they did ("I heard that you...") and what they wished for. Santa's letter writes itself in the message box from the design's `letter` template (`LETTERS` in `cards-core.js`: `nice`, `workshop`, `sleigh`, `reindeer`, `post`, `key`, `cocoa`), and she can change any of it. The inside is cream letter paper in a vintage red frame with corner flourishes, headed "From the desk of" (IM Fell English SC) and "Santa Claus" (Pinyon Script), and signed "With love, Santa Claus" in script beside a red wax seal with gold trim (SANTA CLAUS, THE NORTH POLE around an SC monogram, `santaSeal()` in `cards-core.js`). Greetings from Santa use the same signature and seal, headed "The North Pole". The fonts are loaded in the Google Fonts link of `index.html` and `card.html`.
- Greetings from Santa (`santa`, ids `snt-`): 10 designs with Classic, Funny and Inspiring one-liners. The parent writes the message as Santa.
- Signed by Santa only: the From box is hidden and every Santa greeting is saved with from "Santa". The child's first name is the only detail about the child that is saved.
- Paid, never free: Santa designs hide the free greeting and the gift list, and need a code: a single greeting code (&pound;1 since 13 December 2026, previously &pound;3) or any pass. Pass holders send as many as they like. No new Shopify product, Make route or Firebase rule.
- `card.html`: Santa greetings arrive in a red envelope with a gold NP seal ("From Santa, The North Pole"). The button reads "Read your letter" or "Read Santa's message", and the closing box speaks to grown-ups ("Grown-ups: send a letter from Santa").
- Demo mode: test with `DEMO1` (single) or `DEMOMONTH` (pass).
- Print: every Santa greeting has a "Print the letter" button, on `card.html` beside "Read your letter" and on the sent screen in `index.html`. It prints an A4 page of the letter (`santaPrintHtml()`), with nothing else from the page.
- Redrawn: Ho Ho Ho! (`wcnpsanta`, beard outlined and shaded, now on the scarlet theme) and Don't Forget the Cookies (`wcnpcookies`: stacked cookies, milk with a straw, a FOR SANTA note).
- Santa ad images (`promo/`, 1080 x 1920, text inside the centre 4:5): `santa-letter` (the inside of a personalised letter), `santa-sleigh`, `santa-chimney`, `santa-cookies`, `santa-key`. Button: "Send a letter from Santa", never "free". `tpl.html` takes `btn`, and `side=inside` with `to`, `deed` and `wish` to show a letter.

## Session log: 12 December 2026 (mobile, main page, policies)

- Mobile: group tab arrows were hidden on touch screens; scrolling was jumpy because all 513 cards on All cards animated at once. Fixed by pausing cards out of view (then replaced by the new main page below).
- `index.html`: Blue Mountain-style main page: watercolour picture tiles (`TILE_ART`), 10 featured categories per season (`featured` in `SEASONS`), rails with arrows (`rail()`), breadcrumb, More occasions, Menu button (shows only once the tiles scroll up out of view), FAQ (`renderFaq()`), promise lines centred, hero button "Your first greeting is free".
- `index.html`: buy consent tick boxes (passes and paid gift), terms link, footer Terms, Privacy, Refunds and Cookie settings.
- `admin.html` and `database.rules.json`: Delete greeting cards older than 6 months. Publish the rules before uploading admin.html. The rules were checked line by line, not in the Firebase emulator (blocked in the workspace): after publishing, send one greeting with a code to confirm sending still works.
- `card.html`: message for expired or broken links ("This greeting card can no longer be opened").
- Policies written for Shopify (see "Policies"). Make code email: add the line "You asked for your code to be delivered straight away and confirmed that your 14-day right to cancel ends once it is delivered." with a link to the refund policy.
- `cards-core.js`: unchanged.
- 13 December: page title and og:title changed to "Animated Greeting Cards | DWC Magazine"; the eyebrow moved inside the H1 (looks the same) so the H1 carries the keyword.

## Session log: 13 December 2026 (first-time visitor fixes)

- `index.html`: DWC site header removed (Community, Directory, Reading Room, Podcasts and Buy Us a Coffee stay in the footer where listed; Directory, Reading Room and Podcasts are not in the footer). DWC Magazine button added to the footer row. Demo banner and its test codes removed from the page (demo mode stays in `cards-core.js` for local testing only; live codes come from Firebase).
- `index.html`: buy consent tick boxes removed from the passes and the paid gift (see Buy consent).
- `index.html`: price note under Letters from Santa headings (main page row, the Letters from Santa group and View all): "Letters from Santa are 1 GBP each, or unlimited with any pass. Your free greeting covers every other design." Santa stays first in Browse by occasion and first on the main page.
- `card.html`: gift prompt for recipients. A greeting card with a gift shows a pulsing "There's a gift inside" pill above the envelope, then a plum "You have a gift: [gift name] See it" button above the card; tapping it shows the gift panel and scrolls to it. Santa greetings carry no gift, so they never show it. The pulse stops for visitors who turn on reduced motion.
- Prices (Cami's decision, matched to Jacquie Lawson): single greeting 1 GBP (previously 3), 1 month 6 GBP (previously 7), 1 year 27 GBP (previously 29); 3 months unchanged at 15 GBP. Letters from Santa use the same single code, so they are 1 GBP too. The Shopify variant prices must match: change them in Shopify admin before uploading.
- `index.html` and `cards-core.js`: gift tiles show each gift's `detail` line. Details: Life Direction Report "A personalised report written for them.", Potato Possibilities "A cookbook of potato recipes.", Moon Phases "A guide to the phases of the moon.", 2027 DWC Journal "A journal and calendar for 2027."

## Session log: 15 December 2026 (file versions)

- VERSION lines added to `index.html`, `card.html`, `admin.html`, `cards-core.js`, `README.md` and the product description. Nothing else in them changed.
- New "File versions" section at the top of this README, with the rules for every upload.
- `DWC Cards master prompt.md` written: one prompt holding the project, the house rules, the Meta tracking handoff and the to-do list. It replaces `DWC Cards Meta tracking handoff.md`.

## Session log: 15 December 2026 (Christmas artwork redraws, batch 1)

Drawings that looked fine small but made no sense large were redrawn. Design ids, words and themes are unchanged, so greeting cards already sent show the new drawing. Each drawing is used by one design only.

| Design | Art | Was | Now |
|---|---|---|---|
| `snt-boots` Santa Was Here | `npboots` (flat) | A black "L" boot, grey dots | Red Santa boot with fur cuff, belt and buckle in a snowdrift; boot prints appear one by one |
| `snt-elf` The Elves Say Hi | `wcnpelf` | Flat triangle ears, collar floating | Curved ears, collar at the neck, waving arm, swinging bell |
| `snt-cookies` Don't Forget the Cookies | `wcnpcookies` | Stacked discs read as a pie | Three chocolate chip cookies (one bitten), milk with straw, note, carrot on the table |
| `snt-rudolph` Rudolph Says Hello | `wcnprudolph` | Carrot hanging from a stick | Front-facing Rudolph, branched antlers, glowing nose, bell collar |
| `npl-stamp` Official North Pole Post | `wcnpstamp` | Stamp with a white blob, postmark over the text | Envelope with red and green border, "To you", tree stamp, North Pole postmark |
| `xpt-mittens` Hand in Hand | `wcmittenheart` | Two half-hearts read as a "U" | Two knitted mittens, thumbs linked, a beating heart above |
| `xdv-nook` Peace and Quiet at Last | `wcreadingnook` | Unclear chair shape | Armchair with cushion and open book; tea steaming on a side table |
| `xdv-cat` The Whole Sofa Is Mine Now | `sofacat` (flat) | Cat on its back, legs as lines | Ginger cat in a Santa hat asleep along the sofa, remote on the seat |
| `xca-ribbon` You're Not Alone | `wcribbon` | Heart-shaped loop on stalks | Two sets of footprints climbing a snowy hill side by side to a heart ("every step"). No ribbon: every ribbon colour stands for one cause, and purple reads as domestic violence |
| `xca-sun` Light Through the Clouds | `wcsunbreak` | Cloud and rays hard to read | Sun peeking from a fluffy cloud, rays onto snowy hills with pines |
| `xgr-star` Shining On | `wcstarhill` | Star in a dark disc over a floating island | Twinkling star above a snowy hill, cottage with a lit window, pines |

Batch 2 (same day, from Cami's screenshots):

| Design | Art | Was | Now |
|---|---|---|---|
| `xaun-wrap` Chief Present Wrapper | `giftwrap` (flat) | Loose sheet, roll and floating bow | Wrapped present with gold ribbon and bow, a roll of paper and snipping scissors |
| `xgd-swan` Grace and Joy | `wcswan` | Body and neck did not read | White swan with an S neck and a red bow, gliding between reeds |
| `xnie-mittens` Merry Christmas, Niece | `wcmittens` | Mittens on a line, unclear cuffs | Replaced in batch 3 by two Christmas stockings (see below) |
| `xml-gravy` Queen of Christmas Dinner | `wcgravyboat` (now flat) | Gravy boat read as a teacup | Roast turkey on a platter with drumsticks, garnish and a gold crown. Watercolour version read as a blob, so it is flat |
| `xwi-pearls` A Gem of a Wife | `wcpearls` | Dark box with a roof-like lid | Open plum jewellery box, mirror in the lid, pearl necklace spilling over the front, ring with a gem |
| `xwi-bath` You Deserve a Long Soak | `wcbubblebath` | Tap read as a hook | Clawfoot bath heaped with foam, rubber duck, gold tap, red striped towel over the front, candle |

The art key `wcgravyboat` now draws a flat turkey; the key was kept so the design id and sent cards still work.

Batch 3 (same day):

| Design | Art | Was | Now |
|---|---|---|---|
| `npl-sleigh` Santa Is on His Way | `wcnpsleigh` | Reindeer faced back towards the sleigh; sleigh front pointed the other way | Reindeer lead on the left, heads forward; sleigh front curls the same way; reins join them. The whole team moves left, the way the animation drifts |
| `xnie-mittens` Merry Christmas, Niece | `wcmittens` | Mittens, pointed middle | Two Christmas stockings (pink and lilac) pegged on a gently curved line, toes facing each other, fur cuffs, stripes, snowflakes |
| `xcf-otters` Never Letting Go | `wcotters` (now flat) | Otters (twice: the floating-otters redraw also did not work) | Two red and white candy canes hooked together into a heart, tied with a green bow |
| `xcf-peas` Two Peas in a Pod | `wcpeas` | Closed leaf-like pod | Open pod, two smiling rosy-cheeked peas, one in a Santa hat, tendril and leaf |
| `xbiz-stall` Merry Christmas, Boss | `wcmarketstall` | Roof shape, unclear stall | Christmas market stall: red and cream striped scalloped awning with snow, fairy lights, shelves of gifts, a little tree, OPEN sign |
| `xco-mute` You're on Mute | `wcclmute` (now flat) | Headset with a floating hat | Big red muted-microphone button in a Santa hat, speech bubble with dots |
| `xco-mug` Merry Christmas, Teammate | `wcclmug` (now flat) | One mug in a hat | Two mugs (TEAM and a Christmas jumper pattern) clinking, steam, a heart |
| `xco-video` See You on the Next Call | `wcclvideo` (now flat) | Blurry laptop | Crisp laptop, four people in Santa hats with faces, the speaker framed in green |
| `xbs-video` Best Boss on Any Screen | `wcbsvideo` (now flat) | Hat floating off the head | Monitor on a stand, the boss in a Santa hat, HOST tag, gold star badge, hearts rising |
| `xbs-logoff` Time to Log Off | `wcbslaptop` (now flat) | Dark blurred screen | Laptop screen with a moon, LOGGING OFF and a filling progress bar, then the lid closes; cocoa steaming beside it |
| `xbs-chair` Boss of the Season | `wcbschair` (now flat) | Dark blurred chair | Plum executive chair, gold star badge, Santa hat over the corner, five-leg base with castors |

Screens, devices and chairs read better flat than watercolour: the watercolour filter blurs straight edges. Art keys were kept, so design ids and sent cards still work, even where the key name no longer matches the drawing (`wcotters`, `wcmittens`, `wcgravyboat`).

Batch 4 (same day): Christmas Cat lover and Dog lover, flat, drawn with `catFront()` and `dogFront()` like the approved Rudolph Who? and Dear Santa. Kept as they were: Rudolph Who?, Purr, Dear Santa (cats); Jumper Season, Pawsitively Festive, Christmas Dinner Is Served, Santa's Little Helper, Walkies Then Mince Pies, All the Balls, Woof, Snow Dog (dogs).

| Design | Art | Now | Cat or dog |
|---|---|---|---|
| `xcl-curl` All Is Calm | `wccatcurl` | Curled up asleep on a red cushion with gold tassels and holly, z z floating | Ginger tabby |
| `xcl-bauble` Decorating, Cat Style | `wccatbauble` | Paw raised to swat a red bauble swinging from a pine branch; a gold bauble already on the floor | Blue-grey, amber eyes |
| `xcl-box` The Box Was the Present | `wccatbox` | Sitting in an open red gift box with gold ribbon, the gold bow on its head | Black, green eyes |
| `xcl-stocking` Look What Santa Left | `wccatstocking` | Kitten peeking over the cuff of a striped red stocking, holly on the cuff | Brown tabby kitten |
| `xcl-paws` Following the Fish | `wcpawtrail` | Watching a fish toy swing from a wand, paw prints behind | Siamese, blue eyes |
| `xcl-tree` Found the Cat | `treecat` | Peeking out of the decorated tree, paws over a branch; gold star, baubles, tinsel, presents | Ginger with dark patches |
| `xcl-yarn` Irresistible | `yarnbauble` | Tangled in blinking fairy lights, a bauble rolling away | Black and white tuxedo |
| `xdl-sleep` Silent Night | `wcdogsleep` | Asleep in a round red dog bed, Santa hat slipping, z z floating | Sandy spaniel |
| `xdl-window` Waiting for Santa | `wcdognose` | Seen through a lit window, paws on the glass, breath fogging; snow on the sill, wreath above | Beagle |

Every cat in Cat lover is now a different cat (no repeats with Rudolph Who?, a grey-brown tabby, or Dear Santa, a white calico). New class names (`dwcc-calm`, `dwcc-catdec`, `dwcc-catgift`, `dwcc-catstk`, `dwcc-fish`, `dwcc-cattree`, `dwcc-tangle`, `dwcc-snight`, `dwcc-dwin`) were checked against the file first: `dwcc-decor`, `dwcc-catbox` and `dwcc-treecat` were already taken by other designs.

Never use awareness ribbons on greeting cards: each colour belongs to one cause (purple domestic violence, pink breast cancer, lavender all cancers) and readers take the wrong meaning.

`index.html`: "Choose a category" buttons. On a group page (for example Christmas for Family) every category shows as a wrapped list under the heading. On a category page they sit in one row that swipes sideways, with arrows, the current category highlighted and slid into view (Cami's choice: the full list would push the designs off a phone screen). One tap opens a category, so nobody has to scroll through 25 rows (`catJump()`, `showCatOn()`; any `.chip` with `data-occ` opens a category). Groups with one category show no buttons.

Rule from this session: check every new drawing rendered large (about twice card size) as well as at thumbnail size before sending. Snow and ground taper into long slopes, so scenes never look like floating islands on dark themes.

## Shopify cookie consent (15 December 2026): never remove

Consent given on `cards.dwcmagazine.com` stayed on the subdomain, so Shopify checkout held back the browser Purchase event. `index.html` now passes the visitor's choice to Shopify's Customer Privacy API with `setTrackingConsent` (`SHOP_CONSENT` and `shareConsent()`).

- Settings sent: `headlessStorefront: true`, `checkoutRootDomain` and `storefrontRootDomain` `'dwcmagazine.com'`, and the public Storefront API token from Shopify's Headless channel.
- Accept sends true, Decline sends false. A returning visitor's earlier choice is re-sent on page load. A Buy click never grants consent.
- The script loads from `dwcmagazine.com/cdn/shopifycloud/consent-tracking-api/v0.1/consent-tracking-api.js`, falling back to `cdn.shopify.com`.
- **Buy links carry the choice too (19 December 2026):** `setTrackingConsent` alone did not reach checkout, so each Buy link carries Shopify's consent tag, `_cs` (`getCheckoutTag()`, `tagBuyLink()`). Keep both parts.
- How to check, in a new incognito window: press Accept on the card site, click Buy, and look for `_cs=` in the checkout address. Then DevTools > Network, filter `facebook`, tick Keep log, reload: `tr/` lines should show id `839068327507839`. Do not look for a `_tracking_consent` cookie: Shopify retired it in September 2025.
- The Storefront API version is in the address (`/api/2026-10/`). Shopify supports each version for about a year: move it to a current one by October 2027.
- Keep this block in every later build of `index.html`. Never put the Admin API token (`shpat_...`) or any private token in page code; the Storefront token is public by design.

## Session log: 15 December 2026 (big words, menu tiles)

`cards-core.js`: BOSS ran off the right edge of its greeting card. The big one-word cards use 104px, or 66px for words over four letters. Four capital letters are wider than four mixed-case letters, so a four-letter word in all capitals (BOSS, NICE) now gets the class `dwcc-xl-caps` at 88px. All 67 big-word designs were measured in a browser with the real Libre Bodoni font: none run past the text area, and the tightest (Woof, Mum, OOO) keep about 10px each side.

`index.html`: Browse by occasion tiles.

- Each tile picture is centred on its drawing and scaled so the drawing fills the same share of the circle (`fitTiles()`, run after the menu is drawn and again when the circle size changes between phone and desktop). Before, every tile showed the same crop of its greeting card, so small drawings sat small and high.
- Seasonal: the green wreath with a bow (`xdau-wreath`) replaces the front door, which read as a panel.
- Christmas for Friends & More: the clinking mugs (`xco-mug`) replace the cat, whose garland was cut off by the circle.
- Anniversaries: the lovebirds on a branch (`anc-birds`) replace the ring box, which read as a purple blob. The swans were tried and were too pale at tile size.

To change a tile picture, change its id in `TILE_ART`. The fit is automatic, so no sizes need setting.

## Policies (12 December 2026)

Combined privacy policy, terms of service and refund policy for dwcmagazine.com (DWC Weekly, DWC Voices, the shop, advertising and directory listings) and DWC Cards, published under Shopify > Settings > Policies (`/policies/privacy-policy`, `/policies/terms-of-service`, `/policies/refund-policy`). The company's solicitor will polish them. Contact in the policies: hello@dwcmagazine.com.

Promises the site must keep, because the policies state them:

- Greeting cards are deleted 6 months after they are sent (monthly clean-up in `admin.html`).
- Digital products are non-refundable once delivered only because buyers tick the buy consent box first. Since 13 December 2026 this sits on the Shopify product pages only (DWC Cards codes, the Life Direction Report, guides and bundles); Cami is adding it.
- The DWC Cards Meta pixel loads only after Accept, never on `card.html`, and never receives messages, emails or recipients' names.
- A single greeting code stays valid until used; a pass runs for its period from the first greeting sent with it. There is no separate expiry for unused codes (Cami's decision).

## Adding things

- **A card:** add one line to DESIGNS.
- **A category:** add it to OCCASIONS, add three lines per tone to LINES, add 10 designs (new art cases go before `case 'trophy':`, their styles before the reduced-motion rule), add the art names to the comment above DESIGNS, and add its key to a group in `GROUPS` in `index.html`.
- **A tone:** add it to TONES. A category shows only the tones it has lines for, in TONES order.
- **A free gift:** add it to `CONFIG.gifts` with `free: true`, and add its id to the free gift list in `database.rules.json`, then publish the rules in Firebase.
- **A DWC woman:** add her to WOMEN only once her written permission is on file.

## DWC Women

**Michelle Wollaston (done, December 2026).** 5 designs, each with its own photo (Jan-Mar 2026 cover images 69 to 73) and a quote from one of her DWC Voices articles:

| id | Headline | Theme | Photo | Article |
|---|---|---|---|---|
| `mw-empower-1` | You Already Have Permission | plum | _69 | The Body Keeps the Receipts |
| `mw-empower-3` | Close the Door | midnight | _73 | The Signals That Tell You It's Time to Go |
| `mw-empower-4` | Trust Your Own Knowing | champagne | _71 | The Cost of Looking Away: Why Silence Is Never Neutral |
| `mw-empower-5` | Learn to Receive | berry | _72 | Why Women Stay Too Long in Toxic Dynamics |
| `mw-empower-2` | Rise | dawn | _70 | 'Let Them' Went Viral, But Here's Why 'Let Me' Changes Everything |

`mw-empower-1` and `mw-empower-2` kept their ids (previously "Back Yourself" and "Rise" on plum), so cards already sent still open. Themes were chosen without seeing the photos; check them against the photos and the crop in the circle (use `photoPos` if a face is cut off).

**Advertising note.** The DWC Women category shows "Want your brand included here? Sign up for website advertising" under its heading. It lives in `index.html` (`ADVERTISE_URL` and `brandNote()`, next to `SEE_ALSO`) and links to `https://dwcmagazine.com/products/dwc-advertising-promotions` (`ADVERTISE_URL`). Clearing `ADVERTISE_URL` hides the note.

**Julie Hayes (to do).** 2 designs (`jh-empower-1` "Keep Going", `jh-empower-2` "Your Voice Matters"), plum, with placeholder quote and author page link. Same pattern as Michelle: per-design `photo` and `quote`. Bio photo on the CDN: `https://cdn.shopify.com/s/files/1/0703/3022/0765/files/rn-image_picker_lib_temp_98a7c061-3303-46b2-a65e-82a3aa45af6c.png`.

## Still to do

1. Christmas categories: all built (15 December 2026). From the pet was dropped (Cami's decision).
2. Other categories not yet built: Support small business (fun, quirky), and year-round Husband, Wife, Cat lovers and Dog lovers (the Christmas versions are built).
3. Birthday categories still to match Christmas: Birthday for someone facing cancer (the Christmas version exists).
4. DWC Women: Michelle done (5 designs), advertising note live. Julie still to do (see "DWC Women").
5. Newsletter sign-up URL for the footer link in `index.html`.
6. Optional: give `card.html` the same DWC header and footer as `index.html`.
7. Optional: `makeWebhook` in CONFIG, to email cards to recipients through Make.
8. Check the watercolour cards on an older phone. Ask viewers for feedback on mobile scrolling.
9. Make code email: add the consent confirmation line and refund policy link (see the 12 December session log).
10. Shopify product pages for digital products (guides, bundles, downloads, DWC Cards codes): add the buy consent sentence or tick box (Cami revising).
11. Approve or change the featured lists for the New Year and Love seasons (see "index.html").
12. Tiles: Seasonal uses the door wreath from Christmas after divorce and Birthdays uses the cake slice from Birthday after divorce, because Christmas, New Year and Birthdays have no watercolour designs. Love, Care and Inspire use flat designs. Swap when watercolour designs are built for those groups.
13. Solicitor to polish the policies; if retention or refund wording changes, update the FAQ in `index.html` to match.
14. Run the 6-month clean-up in `admin.html` once a month.
15. Decide: cross-link lines between Birthdays for her and Wife / Sister, and Birthdays for him and Husband / Brother (uses `SEE_ALSO` in `index.html`).
16. Decide: the Brother walkie-talkie card (`bbr-radio`) headline "Come In, Brother" may be unclear to newcomers. Options: "Calling My Brother" or "Brother, Can You Hear Me?".
17. Decide: a category for the birthday of someone who has died ("Thinking of you on their birthday"). Birthday after a loss covers the grieving person's own birthday only.
18. Letters from Santa: test a print from a phone and a home printer (A4), and a real single code and pass on the live site.
19. Michelle's cards as individual images: needs her 5 photos attached in the chat (the sandbox cannot reach cdn.shopify.com), or cdn.shopify.com allowed in Claude's settings.
20. If Meta rejects the greeting ads again: a landing page on dwcmagazine.com (Shopify) with greeting card wording and a button to the card maker.
21. Occasion pages: sitemap submitted in Search Console on 16 December 2026 (Domain property `dwcmagazine.com`; Success, 129 pages). Request indexing for the home page and key group pages, about 10 a day; check Indexing > Pages in a week.
22. DWC Women occasion page shows Julie Hayes's two placeholder designs, as the card maker does. Rebuild the DWC Women page (and the Inspire group page) once Julie's photo and quotes are in.
23. Valentine's Day: all 12 sections built, with their pages (27 December 2026). Ads start mid-January. LGBTQ+ love and Self-love are on hold until there is enough interest.
24. Next designs: Mother's Day (UK: 7 March 2027) and International Women's Day (8 March 2027). Both need to be live by mid-February.
25. Before 1 November 2027: change "New Year 2027" to the new year in the words.
26. Valentine's Day ads: images and copy, using the eight ad-safe sections, ready for mid-January.

## Known limits

- Sender emails are unverified, so someone can claim a second free card with a different email address.
- Sharing is by link (WhatsApp, email app, copy and paste) until `makeWebhook` is set.
- No scheduled sending yet.
- Buyers who go straight to the Shopify product pages skip the buy consent tick box until those pages are updated.
