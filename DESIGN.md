# Design Brief

## Direction
Evergreen Academy School Showcase — Professional educational institution website conveying trust, accessibility, and modern pedagogy through vibrant green institutional identity with welcoming orange accents.

## Tone
Institutional professionalism with accessible warmth; confident but never corporate, emphasizing community and student-centered mission.

## Differentiation
Gradient header transitions between primary and light green, elevated card system with consistent shadow hierarchy, and fixed action buttons (WhatsApp/call) for immediate family engagement.

## Color Palette

| Token      | OKLCH            | Role                          |
| ---------- | ---------------- | ----------------------------- |
| background | 0.98 0.02 0      | Light off-white body           |
| foreground | 0.15 0.02 0      | Dark text on light backgrounds |
| card       | 0.99 0.01 0      | Elevated facility/feature cards |
| primary    | 0.52 0.20 142    | Primary green institutional    |
| secondary  | 0.70 0.15 140    | Light green accents            |
| accent     | 0.60 0.20 77     | Orange CTA/highlights          |
| muted      | 0.92 0.04 0      | Neutral section backgrounds    |

## Typography
- Display: Space Grotesk 600 — headings, hero text, institutional confidence
- Body: Satoshi 300-400 — paragraphs, labels, description text
- Scale: Hero `text-5xl md:text-7xl font-bold`, H2 `text-3xl md:text-4xl font-bold`, Labels `text-sm font-semibold uppercase`, Body `text-base`

## Elevation & Depth
Card-based elevation system using shadow hierarchy: `shadow-card` (8px offset, subtle) for content cards, `shadow-elevated` (12px offset, stronger) for modals/hero. Gradient header provides visual entry point and depth perception.

## Structural Zones

| Zone    | Background          | Border            | Notes                                    |
| ------- | ------------------- | ----------------- | ---------------------------------------- |
| Header  | gradient-primary    | none              | Dark green to light green gradient       |
| Nav     | primary (dark)      | none              | Dark green bar, white text               |
| Hero    | image + overlay     | none              | Educational photo with dark overlay     |
| Content | alternating bg      | border-muted      | bg-background and bg-muted alternating  |
| Cards   | card                | shadow-card       | Rounded corners, subtle shadows          |
| Footer  | primary             | border-t primary  | Dark green footer, white text            |

## Spacing & Rhythm
Section padding `50px` mobile / `80px` desktop; card gaps `20px`; internal card padding `20px`; heading margins `20px bottom`. Alternating section backgrounds (white/muted) create visual rhythm and prevent monotony.

## Component Patterns
- Buttons: Orange accent background, rounded-full, white text, hover darkens orange, font-600
- Cards: White background, rounded-lg, shadow-card, 20px padding, 250px fixed width
- Badges: Muted background, primary text, uppercase tracking, smaller font-size
- Fixed Actions: Orange accent gradient, rounded-full, shadow-elevated, positioned bottom-right

## Motion
- Entrance: Cards fade in on scroll via opacity transition-smooth (0.3s ease)
- Hover: Buttons/cards scale 1.02 and deepen shadow via transition-smooth
- Decorative: Subtle gradient animation on hero section (2-3s loop)

## Constraints
- Use only Space Grotesk and Satoshi fonts; no system fallbacks
- Orange accent (#ff9800) reserved for CTA buttons and highlights — never overuse
- Green palette primary for structural zones (header, nav, footer) — secondary/muted for content sections
- Fixed action buttons remain visible on all viewport sizes; test mobile responsiveness

## Signature Detail
Dual-gradient header (primary → secondary green) reflecting institutional solidity while light green signals educational innovation and accessibility; reinforced by orange accent warmth on CTAs.
