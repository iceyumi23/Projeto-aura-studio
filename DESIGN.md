---
name: Studio Aura
colors:
  surface: '#121414'
  surface-dim: '#121414'
  surface-bright: '#38393a'
  surface-container-lowest: '#0c0f0f'
  surface-container-low: '#1a1c1c'
  surface-container: '#1e2020'
  surface-container-high: '#282a2b'
  surface-container-highest: '#333535'
  on-surface: '#e2e2e2'
  on-surface-variant: '#c4c7c7'
  inverse-surface: '#e2e2e2'
  inverse-on-surface: '#2f3131'
  outline: '#8e9192'
  outline-variant: '#444748'
  surface-tint: '#c9c6c5'
  primary: '#c9c6c5'
  on-primary: '#313030'
  primary-container: '#0a0a0a'
  on-primary-container: '#7b7979'
  inverse-primary: '#5f5e5e'
  secondary: '#e9c176'
  on-secondary: '#412d00'
  secondary-container: '#604403'
  on-secondary-container: '#dab36a'
  tertiary: '#c8c6c5'
  on-tertiary: '#313030'
  tertiary-container: '#0a0a0a'
  on-tertiary-container: '#7a7979'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#e5e2e1'
  primary-fixed-dim: '#c9c6c5'
  on-primary-fixed: '#1c1b1b'
  on-primary-fixed-variant: '#474646'
  secondary-fixed: '#ffdea5'
  secondary-fixed-dim: '#e9c176'
  on-secondary-fixed: '#261900'
  on-secondary-fixed-variant: '#5d4201'
  tertiary-fixed: '#e5e2e1'
  tertiary-fixed-dim: '#c8c6c5'
  on-tertiary-fixed: '#1c1b1b'
  on-tertiary-fixed-variant: '#474746'
  background: '#121414'
  on-background: '#e2e2e2'
  surface-variant: '#333535'
typography:
  display-lg:
    fontFamily: Bodoni Moda
    fontSize: 72px
    fontWeight: '400'
    lineHeight: 80px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Bodoni Moda
    fontSize: 48px
    fontWeight: '400'
    lineHeight: 56px
  headline-md:
    fontFamily: Bodoni Moda
    fontSize: 32px
    fontWeight: '400'
    lineHeight: 40px
  headline-sm:
    fontFamily: Bodoni Moda
    fontSize: 24px
    fontWeight: '500'
    lineHeight: 32px
  headline-lg-mobile:
    fontFamily: Bodoni Moda
    fontSize: 36px
    fontWeight: '400'
    lineHeight: 44px
  body-lg:
    fontFamily: Manrope
    fontSize: 18px
    fontWeight: '300'
    lineHeight: 28px
    letterSpacing: 0.01em
  body-md:
    fontFamily: Manrope
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-md:
    fontFamily: Manrope
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.1em
spacing:
  unit: 8px
  container-max-width: 1440px
  gutter: 32px
  margin-desktop: 80px
  margin-tablet: 40px
  margin-mobile: 24px
  section-padding: 120px
---

## Brand & Style

The brand identity is rooted in the concept of "Luxo Silencioso" (Quiet Luxury). This design system avoids the loud and the ostentatious, focusing instead on the atmospheric qualities of a high-end boutique hotel. The emotional response should be one of immediate calm, exclusivity, and architectural precision.

The style is a blend of **Minimalism** and **High-End Editorial**. It leverages vast amounts of negative space to allow high-quality interior photography to breathe. Every element serves a purpose; there is no decorative clutter. The visual language is disciplined, favoring structured layouts and a restrained palette that whispers sophistication rather than shouting for attention. The target audience is a discerning clientele that values heritage, craftsmanship, and the art of the "curated space."

## Colors

This design system utilizes a dark-mode-first approach to replicate the intimate lighting of luxury environments. 

*   **Preto Absoluto (#0A0A0A):** The primary canvas. It provides a deep, infinite backdrop that makes visual content pop.
*   **Ouro Mate (#C5A059):** A muted, sophisticated gold used sparingly for accents, calls to action, and interactive states. It should never feel gaudy.
*   **Carvão Profundo (#1A1A1A):** Used for UI containers and section differentiation to create subtle depth without breaking the dark aesthetic.
*   **Alvo Suave (#F4F4F4):** Reserved exclusively for high-contrast typography and essential icons, ensuring perfect legibility against the dark void.

The relationship between the deep charcoals and the gold accents should mimic the interplay of shadow and soft metallic hardware in a well-designed interior.

## Typography

The typography strategy relies on the high-contrast elegance of **Bodoni Moda** for all display and heading roles. This serif typeface brings an editorial, fashion-forward authority to the Portuguese copy. For body text, **Manrope** provides a clean, geometric counterpoint that ensures technical information is readable and modern.

**Key Rules:**
*   **Hierarchy:** Use large scale differences to separate headlines from body text. 
*   **Letter Spacing:** Apply generous tracking (0.1em) to labels and buttons in uppercase to enhance the "boutique" feel.
*   **Portuguese Precision:** Pay close attention to kerning around diacritics (á, ç, õ) to maintain the clean, architectural line of the text blocks.
*   **Negative Space:** Always provide ample line-height for body copy to avoid dense "text blocks" that contradict the airy brand feel.

## Layout & Spacing

This design system employs a **Fixed Grid** philosophy on desktop to ensure that compositions remain balanced and "photographic." 

*   **Grid System:** A 12-column grid with wide 32px gutters. Content should often be intentionally offset or centered within specific column spans (e.g., a 6-column text block centered on the page) to create a gallery-like experience.
*   **The "Aura" Space:** Sections are separated by significant vertical padding (120px+). This "white space" (rendered in charcoal) is essential to the brand’s feeling of exclusivity.
*   **Responsive Flow:** On mobile, the grid collapses to 4 columns. Margins tighten but the generous vertical rhythm is preserved to ensure the experience never feels crowded.
*   **Alignment:** Text and images should follow a strict baseline to maintain architectural rigor.

## Elevation & Depth

In a "Quiet Luxury" aesthetic, shadows are almost never used. Instead, depth is communicated through **Tonal Layering** and **Subtle Outlines**.

*   **Tonal Tiers:** The base background is `Preto Absoluto`. Secondary surfaces (cards, modals) use `Carvão Profundo`. A third tier for hovering states or active inputs uses a slightly lighter grey (#2D2D2D).
*   **Ghost Outlines:** Elements like buttons or input fields utilize 1px solid borders in `Ouro Mate` or low-opacity white. This creates a "glass-like" structure without the clutter of heavy blurs or drop shadows.
*   **Interatividade:** Depth is felt through motion—subtle fades and slight translations—rather than visual stacking. When a modal appears, the background should dim further rather than applying a shadow to the container.

## Shapes

The shape language of this design system is **Sharp (0px radius)**. 

Mirroring the precision of interior floor plans and high-end cabinetry, the use of hard 90-degree angles conveys strength, luxury, and professional architectural standards. This applies to buttons, image containers, cards, and input fields. 

Softness is introduced through imagery and typography (the curves of Bodoni Moda), while the UI "shell" remains strictly geometric and structured.

## Components

*   **Buttons:** Rectangular with 0px radius. Use a "Ghost" style for secondary actions (Ouro Mate border and text) and a solid "Ouro Mate" fill with "Preto Absoluto" text for primary calls to action.
*   **Inputs:** Minimalist bottom-border only (1px). The label sits above the line in uppercase `label-md` typography. On focus, the border transitions from grey to Ouro Mate.
*   **Cards:** Borderless or with a very subtle 1px border in `Carvão Profundo`. Typography and imagery do the heavy lifting. Avoid boxes where possible; let the grid define the boundaries.
*   **Navigation:** Minimalist top bar. Links are `label-md` with a subtle gold underline appearing on hover. 
*   **Images:** High-resolution photography is a core component. Use subtle zoom-on-hover effects to suggest depth. Images should always occupy fixed aspect ratios (16:9 or 4:5).
*   **Chips/Labels:** Small, all-caps text with a 1px border. Used for project categories (e.g., "RESIDENCIAL", "COMERCIAL").
*   **Language Specifics:** All CTAs should be in Portuguese (e.g., "Solicitar Orçamento", "Ver Portfólio").