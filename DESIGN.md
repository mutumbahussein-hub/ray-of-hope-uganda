# Design Brief

## Direction
Warm Hopeful Editorial — An inspiring nonprofit brochure celebrating youth empowerment with nature-inspired warmth, professional editorial typography, and depth through surface layering.

## Tone
Warm, optimistic, editorial, youth-centered—open and inviting without being clinical. Rich emerald greens embody hope and growth; warm golds suggest sunshine and positive action; calm ocean blues anchor trust and reflection.

## Differentiation
Alternating section background surfaces (cream, green-tinted, blue-tinted, white cards) create visual rhythm and emotional journey without chaotic layering. Serif headlines paired with refined sans-serif body creates editorial authority and accessibility.

## Color Palette

| Token       | OKLCH          | Role                          |
| ----------- | -------------- | ----------------------------- |
| background  | 0.97 0.008 75  | Warm off-white cream base     |
| foreground  | 0.18 0.02 50   | Rich warm brown text          |
| primary     | 0.45 0.16 155  | Emerald green — hope, growth  |
| accent      | 0.65 0.18 70   | Warm gold — optimism, action  |
| secondary   | 0.92 0.012 230 | Calm trust blue tint          |
| card        | 1.0 0 0        | Pure white elevated surfaces  |

## Typography

- Display: Fraunces — warm serif headings for hero and section titles, distinctive editorial voice
- Body: DM Sans — professional sans-serif for copy and UI, clean readability
- Scale: hero `text-6xl md:text-7xl`, h2 `text-4xl md:text-5xl`, label `text-sm uppercase tracking-widest`, body `text-base`

## Elevation & Depth

Layered surfaces with intentional background tints: warm cream base, alternating light green (0.3 opacity) and light blue (0.25 opacity) zones, white card surfaces. Subtle shadows (`shadow-subtle` for cards, `shadow-elevated` for modals) create gentle depth without drama.

## Structural Zones

| Zone    | Background           | Border              | Notes                                  |
| ------- | -------------------- | ------------------- | -------------------------------------- |
| Header  | White / bg-background | Subtle warm border  | Navigation, minimal, stays visible     |
| Hero    | Warm cream + imagery | None                | Bold typography, warm imagery         |
| Sections| Alternating tints    | None                | Green wash, blue wash, white cards    |
| Footer  | Primary (emerald)    | None                | Cream text, trust anchoring            |

## Spacing & Rhythm

Spacious rhythm with section gaps of 6rem (desktop), 4rem (mobile). Content grouping via card surfaces and colored backgrounds; micro-spacing uses `gap-4`, `gap-6` for balanced breathing room. Sections feel distinct yet connected.

## Component Patterns

- Buttons: Emerald green primary with cream text, gold accent variants for secondary actions, rounded-lg with smooth transitions
- Cards: White background with `shadow-subtle`, rounded-lg, hover lifts to `shadow-elevated` with mild scale (1.02)
- Service cards: Emerald left border accent, expandable with smooth height animation, gold accent highlight on hover
- Badges: Warm gold background, dark text, rounded-full for pill-shaped

## Motion

- Entrance: `fade-in` (0.4s ease-out) for sections on scroll, staggered by 0.1s per child
- Hover: Service cards scale 1.02, shadow elevation, border accent animates from muted to vibrant gold (0.3s)
- Decorative: Subtle pulsing on CTA buttons (opacity 0.8–1.0, 2s), smooth scrolling behavior site-wide

## Constraints

- No vibrant neons or high-saturation colors — warmth must feel natural, not artificial
- All interactive elements must maintain AA+ contrast against backgrounds
- Serif headings limited to display tier only; body always sans-serif for web readability
- Hover states always indicate interactivity; no silent changes

## Signature Detail

Warm gradient underline accents on hero text and section labels shift from emerald to gold, signaling hope transitioning to action. Used sparingly to mark moments of emphasis without overwhelming the design.
