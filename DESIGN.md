---
name: Cozy Whiskers Romance
colors:
  surface: '#fef8f5'
  surface-dim: '#ded9d6'
  surface-bright: '#fef8f5'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f8f2ef'
  surface-container: '#f2edea'
  surface-container-high: '#ede7e4'
  surface-container-highest: '#e7e1de'
  on-surface: '#1d1b1a'
  on-surface-variant: '#564244'
  inverse-surface: '#32302e'
  inverse-on-surface: '#f5f0ed'
  outline: '#897174'
  outline-variant: '#dcc0c2'
  surface-tint: '#a23a50'
  primary: '#a23a50'
  on-primary: '#ffffff'
  primary-container: '#f47a8f'
  on-primary-container: '#6d112a'
  inverse-primary: '#ffb2bc'
  secondary: '#70518d'
  on-secondary: '#ffffff'
  secondary-container: '#dfbbff'
  on-secondary-container: '#654782'
  tertiary: '#8a4b5a'
  on-tertiary: '#ffffff'
  tertiary-container: '#d68b9b'
  on-tertiary-container: '#5b2533'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffd9dd'
  primary-fixed-dim: '#ffb2bc'
  on-primary-fixed: '#400012'
  on-primary-fixed-variant: '#822239'
  secondary-fixed: '#f0dbff'
  secondary-fixed-dim: '#dcb8fc'
  on-secondary-fixed: '#290a45'
  on-secondary-fixed-variant: '#573974'
  tertiary-fixed: '#ffd9df'
  tertiary-fixed-dim: '#ffb1c1'
  on-tertiary-fixed: '#390918'
  on-tertiary-fixed-variant: '#6e3443'
  background: '#fef8f5'
  on-background: '#1d1b1a'
  surface-variant: '#e7e1de'
typography:
  display-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 38px
    fontWeight: '700'
    lineHeight: 46px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 30px
    fontWeight: '700'
    lineHeight: 38px
    letterSpacing: -0.015em
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 26px
    fontWeight: '600'
    lineHeight: 34px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 22px
    fontWeight: '600'
    lineHeight: 28px
  headline-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 24px
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  body-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 18px
  label-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 18px
    letterSpacing: 0.01em
  label-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.02em
  label-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 10px
    fontWeight: '700'
    lineHeight: 14px
    letterSpacing: 0.04em
rounded:
  sm: 0.5rem
  DEFAULT: 1rem
  md: 1.5rem
  lg: 2rem
  xl: 3rem
  full: 9999px
spacing:
  gutter: 1rem
  gutter-mobile: 0.75rem
  margin: 1.5rem
  margin-mobile: 1.25rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.25rem
---

## Brand & Style
The design system establishes a warm, intimate, and enchanting romantic atmosphere anchored by feline charm. Built around themes of affectionate companionship, cozy nostalgia, and playful delight, the interface balances tender sentimentality with clean, uncluttered visual discipline.

### Design Aesthetic: Soft Frosted Neomorphism
The visual identity harmonizes minimalist airy whitespace with tactile softness, utilizing delicate dual-tone highlights, frosted glass cards (glassmorphism), and pill-form contours. Micro-details—such as subtle whisker line-motifs, rounded paw silhouette markers, and heart-shaped ear hints—infuse playful cat energy without overwhelming layout clarity. The aesthetic evokes a warm blanket on a sunlit afternoon, purring contentment, and sweet love notes.

## Colors
The palette evokes warmth, sweetness, and emotional softness through pastry and floral tones:

- **Primary (`#F47A8F` - Warm Strawberry):** Vibrant yet soft berry tone applied to high-priority interactive states, active love actions, favorite badges, and primary call-to-actions.
- **Secondary (`#D8B4F8` - Lavender Mist):** Dreamy, reflective pastel accent reserved for magical moments, notifications, subtle pill chips, and secondary toggles.
- **Tertiary (`#F7A8B8` - Rose Quartz / Blush Pink):** Romantic blush base for soft button glows, gentle borders, and state indicators.
- **Neutral (`#FFF9F6` - Creamy Warm Vanilla):** Cozy, parchment-cream canvas foundation that avoids sterile cool whites, providing a comforting, welcoming canvas for dark raspberry text (`#3F262B`).

## Typography
Plus Jakarta Sans delivers soft, approachable geometry with friendly circular counters and terminals that naturally complement feline curves. 

Headings carry intentional weight without harshness; display weights leverage slight negative tracking to preserve intimacy. Body copy emphasizes generous line heights for calm readability. Micro-labels and button text maintain a subtle positive tracking for crisp readability on pill surfaces.

## Layout & Spacing
A fluid 4-column layout on mobile devices expands to an 8-column configuration on small tablets. Content prioritizes expansive, relaxed white space over compact information density, allowing interface cards to float gracefully like fluffy clouds.

Containers utilize dynamic internal padding to establish organic rhythm. The horizontal margin ensures interactive targets sit naturally within comfortable thumb reach while maintaining clean gutters for side-by-side elements like dual image frames and feline reaction chips.

## Elevation & Depth
Elevation is realized through a fusion of frosted translucence and soft dual-light ambient shadow sculpting:

- **Soft Base Surface:** Cards feature an 80% translucent backdrop over the warm vanilla foundation, accompanied by a 20px blur filter and a 1px border tinted in semi-transparent Rose Quartz (`rgba(247, 168, 184, 0.35)`).
- **Soft Neomorphic Extrusions:** Floating buttons and raised controls rely on layered dual shadows: an upper light halo (`rgba(255, 255, 255, 0.95)` offset -4px -4px, blur 10px) paired with a bottom tinted warmth shadow (`rgba(244, 122, 143, 0.12)` offset 6px 10px, blur 18px).
- **Modal Depth:** Deep overlay components drop a generous diffused shadow (`rgba(63, 38, 43, 0.08)` blur 32px, offset 0 16px) across a softly blurred vanilla background.

## Shapes
A fully rounded pill-shape philosophy governs interactive components, icons, and badges. Corner radii scale from complete capsule pills for active action chips and buttons (`9999px`) to softened continuous pebble curves on card surfaces (`2rem` / `3rem`). Form fields and modal sheets echo these rounded continuous arcs, eliminating rigid geometric corners across every touchpoint.

## Components

### Buttons
- **Primary:** Full capsule pill form filled with warm strawberry (`#F47A8F`), soft white label, and a gentle inset top reflection highlight. Features an ambient strawberry-tinted drop glow.
- **Secondary / Ghost:** Translucent frosted vanilla container with a hairline rose quartz outline (`#F7A8B8`) and strawberry typography. Micro-accent: subtle mini paw-print icon leading or trailing action labels.

### Chips & Badges
- Pill-shaped labels utilizing lavender mist or warm blush pastels at 20% opacity. Selected states toggle to solid strawberry or lavender fills with white text and an energetic heart-paw micro-icon.

### Cards & Glass Panels
- Built with backdrop blur filters, warm vanilla tinting, and delicate rose borders. Content is organized with generous whitespace. Profile or romantic prompt cards feature subtle rounded decorative ear notches at top container vertices.

### Input Fields
- Fully rounded pill troughs using soft warm-tinted white with an inset shadow (`rgba(63, 38, 43, 0.04)` blur 4px, offset 2px 2px). Focused states transition the border to solid strawberry with a diffused blush aura. Whisker-line watermarks subtly anchor placeholder text.

### Checkboxes & Radio Buttons
- Circular and pebble outlines that fill with soft warm strawberry upon selection. Toggled checkboxes display a custom rounded paw-pad mark instead of a standard checkmark.

### Additional Product Components
- **Whisker Progress Bar:** Track is a thin pill-shaped channel; the progress indicator ends in a tiny rounded paw-head scrubber node.
- **Purr Floating Action Button (FAB):** Circular floating trigger holding an elevated dual-tint neomorphic shadow, containing an embossed heart-nose cat face glyph.