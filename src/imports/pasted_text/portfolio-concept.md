Build an interactive single-page portfolio prototype with an astrophotography / stargazing concept. Navigation is a night sky: each portfolio section is a constellation, and clicking a constellation opens a detail panel for that section. Use the attached screens as the exact visual reference — match the layout, type, color, and spacing shown. This brief specifies the content and interactions.

Concept & tone

A field-notes-from-an-observatory feel: a real night sky photographed, with the portfolio framed as a star catalog. Everything is monospace, calm, and precise. Treat the astronomy framing as authentic — coordinates should look like real star-catalog values (they do below), not decorative gibberish.

Visual system


Background: deep near-black (#0A0B0D). The landing screen uses a full-bleed night-sky photograph (Milky Way, a dark treeline silhouette along the bottom, and a small telescope silhouette near the bottom center). Panels sit on the solid near-black.
Typeface: a monospace family throughout (e.g. Space Mono or JetBrains Mono). Section titles are large, uppercase, bold.
Accent colors:

Teal / spring-green (#5EEAD4) — section headings, dates, active state, the top-right index, coordinate readouts, and link arrows.
Amber / gold (#E0A458) — proper nouns only: company names, schools, degree names.
White (#F5F5F5) — role titles and the name.
Muted grey (#A8A8A8) — body/description text. (Use this lighter grey, not a dim #777, so body copy clears WCAG AA contrast on the dark background.)



Iconography: a small star glyph (✦/✩) before contact links and around the "View more" label; an up-right arrow (↗) on links; left/right chevrons on the pager.
Generous line-height on body text; thin hairline dividers under each panel's subtitle.


Landing screen (the sky)


Top-left header block:

ROHIT SINGH — large, bold, white.
PRODUCT DESIGNER · 4+ YEARS — teal.
WINDSOR, ON, CANADA · LAT 42.31 · LON -83.03 — small, muted.



Top-right index, headed Quickly navigate the stars: then a numbered list, each row with a trailing →:

01 EXPERIENCE
02 SKILLS
03 EDUCATION
04 SUMMARY
05 CONTACT
Each row is a clickable link that opens the matching panel.



Constellations on the sky — drawn as connected star nodes with thin lines, each with a label. Map sections to constellations:

Orion (center, drawn brightest, with one amber star) → label Orion / Experience, plus a teal ✩ View more ✩ affordance. This is the focused/active constellation on load.
Cassiopeia (left) → label Cassiopeia / Skills, dimmer.
Cygnus (right) → label Cygnus / Education, dimmer.
Also wire Summary and Contact to be reachable via the index and the bottom pager (they don't need prominent constellations on the first view, but the pager cycles through all five).
Constellation labels are faint by default and brighten on hover; the constellation lines get a subtle glow on hover to signal they're clickable.



Bottom control strip (pager): a centered pill showing the focused section's name and coordinates, flanked by ‹ and › chevrons that cycle the focused constellation through all five sections. Example pill on load: ORION over RA 05H 35M · DEC -05° 23′.
Bottom-left footer: ISO 3200 · f/1.9 · 16s · tracked in muted teal — decorative EXIF-style metadata.


Interaction model


Clicking a constellation, its label, the View more affordance, or its index row → the matching section panel slides/fades in over the sky.
The bottom pager ‹ › changes which constellation is focused (updates the pill name + coordinates and highlights that constellation); pressing the focused pill or View more opens it.
Each panel has a CLOSE control (top-right) that returns to the sky.
Transitions are smooth and quiet: a short fade + slide (~250ms). Optional subtle star-twinkle (low-opacity pulsing) on the sky, respecting prefers-reduced-motion.
A panel taller than the viewport scrolls internally; panel height should hug its content rather than always filling the screen, so lighter panels don't look empty (see Summary/Contact below — center their content vertically).


Panel shell (shared by all five)

Each panel uses the same header: section coordinates top-left in teal (e.g. RA 05H 35M · DEC -05° 23′), CLOSE top-right in teal (give it an underline or an × so it reads as interactive). Below: the large uppercase section title, a one-line teal/muted subtitle, then a hairline divider, then the content.

01 · EXPERIENCE — RA 05H 35M · DEC -05° 23′

Subtitle: The brightest chain in the sky — six roles, four+ years.
(Note: only four roles are listed below. Either add the two missing roles or change "six" to match.)

Each entry: role title (white, bold) with the date range right-aligned in teal on the same line, the company in amber on the next line, then a muted description paragraph. Newest first.


Product Design Consultant — Mar 2025 – Now — Open Minds Circle — Gettysburg, PA
Lead full-cycle design for digital learning platforms supporting people with schizophrenia and I/DD — UX strategy through dev handoff — lifting user engagement 22% and speeding deployment across 6+ client projects.
Lead Product Designer — May 2023 – Now — Rax — Toronto
Sole designer on a four-person team across iOS & Android. Built and maintained the design system (~40% design time) and the MVP, reels, and pitch assets that helped secure $50K in funding.
Web Designer — Feb 2023 – Aug 2023 — Tech to the Rescue — Uganda
Re-architected the site's information architecture for rural users, consolidating redundant pages, speeding load times, and standardizing type for readability and accessibility.
Product Designer — Aug 2022 – Dec 2022 — Fandemand Inc. — Toronto
Audited and reworked an internal no-code tool, standardizing 20+ UI patterns and advising engineering on best practices — improving usability ~30%.


02 · EDUCATION — RA 20H 41M · DEC +45° 17′

Subtitle: The foundations — where the instruments were calibrated.
Each entry: institution (white, bold), then program in amber.


University of Windsor — MEng in Mechanical (Automotive Option) — Windsor, ON
Career Foundry Bootcamp — UX and UI Design — Remote


Center the content vertically in the panel so the sparse list doesn't leave dead space.

03 · SKILLS — RA 00H 56M · DEC +60° 43′

Subtitle: A cluster — the craft and the toolset.
Two labeled groups. Each skill is an outlined rounded chip (thin border, no fill, white label, comfortable padding), wrapping across rows.


DESIGN: UX Research · Interaction Design · Information Architecture · Wireframing · Prototyping · Usability & A/B Testing · Design System Design · Responsive Design
TOOLS: Figma · Adobe XD · Illustrator · After Effects · Framer · Spline · Webflow · Lottie


The two group headers (DESIGN, TOOLS) are small and teal.

04 · SUMMARY — RA 08H 08M · DEC +28° 00′

Subtitle: The observer behind the lens.
A single paragraph, set at a comfortable reading width and vertically centered in the panel (this panel is text-light, so give the paragraph room and consider a slightly larger type size or a pull-quote treatment so it doesn't float in emptiness):


Product designer with 4+ years taking early-stage startups from concept to launch across B2B and B2C — with a soft spot for health tech and mission-driven products where accessibility and real impact matter. I think about interfaces the way I think about astrophotography: it's mostly patience and framing — finding the signal in the noise and giving it room to be seen.



05 · CONTACT — RA 02H 31M · DEC +89° 16′

Subtitle: Polaris. The fixed star — you can always find your way to me here.
(These are the real coordinates of Polaris, to match the copy.)

This is the conversion screen, so make the links large and prominent — vertically centered, generous spacing, each a clear tappable row with a leading star glyph and a trailing ↗:


✦ LinkedIn ↗
✦ Portfolio ↗
✦ Email me ↗ (link to a mailto:)


Responsive behavior

Design desktop-first to match the attached screens, but make it work on mobile:


On narrow viewports the sky scales down and stays the backdrop; the top-right index collapses into a compact menu.
Panels become full-screen sheets that slide up from the bottom, with CLOSE pinned top-right and the content scrolling.
The bottom pager stays usable with large tap targets (≥44px).
Keep the monospace, the teal/amber/white/grey roles, and all copy identical across breakpoints.


Accessibility


Body grey must clear 4.5:1 contrast on the near-black background (hence the lighter #A8A8A8).
All interactive elements (constellations, index rows, pager, CLOSE, links) need visible focus states and accessible labels.
All motion (twinkle, transitions) respects prefers-reduced-motion.


Build it as a working, clickable prototype with all five panels reachable from the sky and the pager.