# Design showcase: direction

Creative director: Fable. Cris approves. This file keeps Fable's decisions for the
interactive "Design" section (Nook, Loft, Puwesto, Bahin).

Figma direction file: https://www.figma.com/design/QpSnCRUbP7al4JR630HHuE
(Cris's personal team; pages: Read me, A Deck, B Before/after, C Assembly, Assets).

Status: **waiting on Cris's pick** (2026-12-09). No code until he approves.

## Concepts

- **A. Deck (lead).** A `#design` view in the one-pager. Pick an app from a list on
  the left, then flick through its screens like a deck of cards in the middle. The
  caption column on the right shows the counter, screen name, a one-line note, facts
  and links.
- **B. Before / after (Nook).** Drag an orange line across a Nook screen to wipe the
  old design (v2) into the new one (v3). It lives in the Nook case panel (a
  "Screens / Before → after" switch in the figure caption) and as a "Redesign" mode
  in the Design view when Nook is active.
- **C. Assembly (not chosen).** A slider that builds a screen from tokens, then
  components, then the finished screen. Dropped: it needs each screen cut into 5-6
  slices and tokens rebuilt in HTML, which is the most work and the easiest to look
  fake. (A "System" card at the end of each deck was considered and dropped from
  v1; counters show the real screen count.)

Review rounds: Fable reviewed the Figma file twice (2026-12-09); all fixes applied.
Cards keep each app's real ratio at one width (286 desktop), deck centred on y 440.

Recommendation: A and B together.

## Site decisions

- Nav gets "Design" between Index and Experience (second item in the phone menu).
  Deep links: `#design/nook`, `#design/loft`, `#design/puwesto`, `#design/bahin`.
- Puwesto and Bahin are not added to the index (it is full at eight rows). They live
  only in the Design view, as a separate `design` array in `work.ts`.
- Nook and Loft case panels get "Design →" (to `#design/<slug>`) and
  "See the full design in Figma ↗".
- Figma links: Nook and Loft only. Puwesto none (beta, not public). Bahin never.
- Status labels, used exactly:
  - Nook: "Live — App Store, Google Play"
  - Loft: "Personal tool — in daily use"
  - Puwesto: "Beta — not public"
  - Bahin: "Personal app — not published"
- No numbers anywhere except screen counters.

## Art direction

1. Site tokens only: paper #F1F0EB, ink #0F0F0F, muted #8A8984, signal #FF4D00,
   card #DAD8D1, rule ink at 14%, grid ink at 6%.
2. Signal orange marks only things you can act on: the active marker, the slider
   handle, the one main button. Never decoration, never a fill behind screens.
   (Case panel: the App Store button and the handle are orange; the Figma link
   there is underlined mono text.)
3. Archivo for names and copy (700, tight tracking for names); JetBrains Mono 12/20
   for every label, counter, status and hint. Sizes: 44, 22, 15, 12.
4. 12 column lines on desktop, 4 on mobile; blocks start on column lines; the stage
   has no background tile.
5. Screens are flat cards: radius 28, 1px rule border. No device mockups, shadows,
   gradients or glass. Never recolour or redraw an app screen.
6. Plain, short copy. No metrics, no company or client names.
7. One screen, no scroll, at 1440x900 and 390x844.

## Motion

Eases from the site: `--ease` cubic-bezier(0.16, 1, 0.3, 1), `--wipe`
cubic-bezier(0.77, 0, 0.18, 1).

Deck:
- Drag the top card: it follows the pointer and turns `dx * 0.05deg`. Release past
  80px or faster than 0.5px/ms: it flies off (280ms), goes to the back and settles
  (520ms, `--ease`); the others step forward (450ms, `--ease`, 40ms stagger). Short of
  that it springs back (400ms, `--ease`).
- Click the top card = next; ← → = prev/next; Prev/Next buttons.
- Switch app: click a name, 1-4, or ↑ ↓. Old deck wipes up (clip-path inset, 450ms,
  `--wipe`, 50ms stagger); new deck deals in from 40px below (700ms, `--ease`, 60ms
  stagger); the name rises in its mask like the index. Esc returns to the index.
- Touch: horizontal swipe on the card, `touch-action: pan-y`.
- The deck is a list with a polite live region ("Screen 3 of 6: Café page").
- Only the active deck's images load; others lazy-load on switch.
- Reduced motion: no fly-off, no turn, back cards straight, 150ms crossfade.

Before / after:
- Plays once on first open: 50% → 20% → 80% → 50% over 1.4s (`--ease`).
- Drag the line or anywhere on the phone; ← → move 5%, Home/End jump to 0/100%.
  `role="slider"` with `aria-valuetext` "Before 40%, after 60%".
- Each note fades in (250ms) when the line uncovers its region.
- Reduced motion: no auto-play; "Before" / "After" buttons with a 150ms crossfade.

## Screens used

Exported from the Showcase page of each file (node ids):

- Nook `yKirT1JTohWLNxGNFXDTz7`: Home 3004:604, Map 3004:962, Café page v3
  3004:1463, Ranking 3004:3389, Crawl 3004:4390, Crawl complete 3004:4727.
  Before/after: v2 3004:5941, v3 3004:6188.
- Loft `OhYLSLYpRKQGQCuqzaxvbn`: Inbox 2006:2148, Chat working 2006:2287, Chat needs
  you 2006:2404, Voice reply 2006:2488, New task 2006:2566, Terminal 2006:2635
  (grey caption bar cropped off).
- Puwesto `FWdMwVn9qUVcxmPY2yUVuZ`: Welcome 2005:1962, Sell 2005:2878, Keypad
  2005:3047, Sales list 2005:3937, Event summary 2005:4409, This year 2005:5290
  (full-scroll frames cropped to the top 844px).
- Bahin (file never linked publicly): Welcome 2009:943, Spend 2009:1133, Close the
  period 2009:1353, Moves to make 2009:1415, Gym 2009:1479.

Privacy: every export was read at full size. Do not use: Loft "Pair", "Inbox ·
grouped by account", "Account switch"; Puwesto proof-photo screens, 09 Brand
identity, 10 Marketing assets; anything from Bahin outside the Showcase page.

Open with Cris:
- Bahin "Today" (2009:993) shows a dollar payout line and a salary amount. Left
  out until Cris edits the frame or says yes. Until then the Bahin deck opens on
  Spend: Spend, Moves, Close period, Gym, Welcome.
- Nook profile old → new pair shows a real-looking handle and name. Left out until
  he says yes.
- Puwesto Sell screen has a "3 QR TO CHECK" badge: confirm QR checking is a shipped
  feature, not part of the cut proof-photo feature.
