# TyDesign

TyDesign is a general design system and UI/UX standard that applies to any
app. It is not per-app features. It combines our own product rules, the full
UI/UX Pro Max skill set (core plus ui-styling, design, design-system, brand,
banner-design, and slides bundles) adopted into those rules, and Humanizer's
plain-language rules for interface text. Our rules win on conflict. The
complete standard is `DESIGN.md` at the root of this repository (41
chapters, v3.2.2 with an interactive gallery and automated tests): design tokens, device definitions (phone native mobile, tablet
portrait = big phone, tablet landscape = compact desktop), table vs list vs
card, pagination and server-side with data-size thresholds, the input
decision tree (select/combo/radio/toggle/chip/segmented/checkbox/stepper/
slider), forms that do not punish the user, component by component, sticky
header, no duplicate labels, scroll/collapse, motion, screen states, PWA and
splash screen, human interface language, three-layer tokens and technical
styling, brand and logo, banners and posters, slides, applied identity, app types with mandatory/default/exception rule
levels, security UX, data transactions and edit conflicts, import/export,
real device interaction, measured performance, page patterns, localization,
AI interaction, and a final checklist. The accent token changes per product; the rules stay the
same.

For any UI/UX work: read `DESIGN.md` first, then apply it. When another
design guideline conflicts with `DESIGN.md`, `DESIGN.md` wins. The user's
instruction in the moment wins over everything.

## Core rules that must not be broken

- Not cramped; breathing room visible in the screenshot.
- Human language, no decorative subtext.
- One function in one place, no duplicates. One door per job.
- Fewest inputs, the rest automatic. Fewest taps.
- A layout per device, never a shrunk desktop. For operator apps on
  phones the list is on the first screen, at most two control rows; other
  app types follow their own pattern (chapter 31).
- Scrollbars hidden where scrolling is obvious, visible indicators on wide
  tables and hard-to-discover scroll areas; long sections collapse;
  important controls stick; search shrinks to an icon.
- One card language across all menus; no cramped card-per-item packing.
- Light, white/grey, one accent. Status colors only for status.
- Filled field thick accent border, empty normal; wrong field red border
  plus icon and a short message. Status text uses status-text tokens that
  pass 4.5:1, never raw status colors.
- Full motion with native direction and reduced motion, no glitch.
- Empty, loading, error, and offline states always designed.
- Numbers from real data; what is unproven is stated plainly.
- Touch targets at least 44px, WCAG 2.2 AA, full keyboard use, color-blind
  safe, 320px reflow, visible focus.
- Rules are mandatory, default, or exception; never force a dashboard layout
  onto landing pages, editors, analytics, or public pages.
- Expired sessions never lose input; edit conflicts show a comparison, never
  a silent overwrite; transactions cannot double-submit; undo where possible.
- Import previews first with duplicates decided by the user and partial
  results reported; AI results are sourced suggestions with a manual path.
- Performance measured: LCP ≤2.5s, INP ≤200ms, CLS ≤0.1 at p75.
- Interface text sounds human: no stage-openers, empty praise, or repeated
  labels; errors name the failure, the cause, and the next step; facts and
  numbers never change in rewriting.
- Tokens in three layers, no raw values in components; brand before tokens,
  tokens before implementation, logo before applied identity.

## Short per-page checklist

- [ ] Title only in the top bar; no subtext; nothing duplicated
- [ ] Operator app phone: list on first screen, title + meta + status
      rows, full sheet. Other app types: their chapter 31 pattern
- [ ] Operator app desktop: collapsible sidebar, no awkward empty holes
- [ ] Scroll indicators where discovery is hard; long panels collapse;
      key controls stick
- [ ] One card language; same row same height; no empty holes
- [ ] Human labels; no raw codes, internal IDs, or empty dashes
- [ ] Form: required fields + core action only; the rest folded or automatic
- [ ] Floating button and bottom nav never cover content
- [ ] Motion smooth, reduced motion respected
- [ ] Empty/loading/error/offline states have a way out
- [ ] Desktop and phone screenshots viewed one by one; real flow clicked
- [ ] Interface text human; form forgiving (no premature validation, input
      kept on failure, paste allowed); contrast measured, focus not hidden
      under the sticky header
- [ ] Brand/logo, banner, slides, applied identity follow chapters 27-30
      when the work touches them
- [ ] App type named; mandatory/default/exception respected; security,
      transaction conflict, import/export, device, performance, page
      pattern, localization, and AI rules checked (chapters 31-39)
- [ ] QA passes the chapter 24 criteria, not a fixed number of rounds
