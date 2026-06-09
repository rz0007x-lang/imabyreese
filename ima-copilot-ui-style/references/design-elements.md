# Ima Design Elements

This reference extracts the design language visible in the two supplied ima screenshots. Color values are approximate and inferred from the images, so treat them as guidance rather than strict brand tokens.

## Product Mood

- Calm, pale, and high-trust
- Tool-like rather than campaign-like
- Spacious and premium without looking luxurious
- Friendly through softness, not through bright color
- Minimal chrome with light enterprise productivity cues

## Visual DNA

- Large white canvas with very low visual noise
- Off-white side navigation surfaces
- Rounded cards and composer panels
- Thin neutral borders instead of strong dividers
- Mostly monochrome icons with one soft mint accent family
- Dark compact CTA only for the "desktop/open" utility action

## Suggested Tokens

### Core neutrals

- App background: `#F7F7F4`
- Side rail background: `#F3F3F0`
- Surface white: `#FFFFFF`
- Soft border: `#E9E8E3`
- Hover wash: `#F6F7F4`

### Text

- Primary text: `#2A2A27`
- Secondary text: `#6F6F69`
- Placeholder text: `#C8C7C1`
- Disabled/faint text: `#D7D5CF`

### Accent family

- Mint surface: `#DDEFE7`
- Mint border: `#CFE6DB`
- Mint text/active hint: `#63B57A`
- Subtle aqua highlight: `#EAF6F2`

### Utility dark

- Dark CTA surface: `#262522`
- Dark CTA text/icon: `#FFFFFF`

## Typography

- Use a clean sans serif with good Chinese rendering.
- Prefer medium and semibold weights over many weight changes.
- Headline tone is quiet and functional, not expressive.
- Avoid oversized bold marketing typography.

### Suggested sizing

- Page title: `34-44px`, semibold
- Section title: `22-28px`, semibold
- Nav item: `16-18px`, medium
- Body text: `15-17px`, regular
- Secondary/meta text: `13-15px`, regular
- Placeholder text: `15-16px`, medium-light appearance

## Spacing System

- Use roomy outer margins: `24-40px`
- Main section gaps: `24-32px`
- Card padding: `16-24px`
- Composer padding: `20-28px`
- Pill/button horizontal padding: `14-18px`
- Keep vertical rhythm even and avoid cramped stacks

## Radius And Shadow

- Small pill radius: `18-20px`
- Card radius: `14-18px`
- Large composer radius: `28-32px`
- Rail promo/banner radius: `16-20px`

### Shadow guidance

- Use extremely subtle shadows only
- Preferred pattern: `0 6px 18px rgba(0,0,0,0.04)` or lighter
- Borders do most of the separation work

## Layout Grammar

### 1. Left rail

- Fixed, tall, quiet, and pale
- Brand at top-left with generous breathing room
- Primary nav uses icon + label rows with large hit areas
- Promo block can sit near the bottom in a tinted mint tile
- Low-priority footer/about row belongs at the bottom edge

### 2. Main canvas

- Mostly white and open
- Center major hero elements rather than pinning everything to the top
- Let the page breathe horizontally
- Keep top-right utilities compact and detached

### 3. Composer

- Large rounded white panel centered in the main area
- Placeholder text is faint and oversized enough to anchor the scene
- Bottom row contains small pill controls on the left and action icons on the right
- The send action should stay visually light until input is present

### 4. Cards

- White cards with thin border and mild rounding
- Content feels framed but never heavy
- Example cards may sit in a soft blurred strip with lots of surrounding air
- Thumbnail previews should remain quiet and lightly elevated

## Component Recipes

### Navigation row

- Height: `48-56px`
- Inner padding: `16-20px`
- Use left icon, text label, optional right chevron
- Selected state uses a pale mint fill, not a saturated brand block

### Top utility icon button

- Circular or rounded-square
- Neutral fill or transparent background
- Dark icon stroke
- Increase contrast on hover without adding heavy shadows

### Dark utility CTA

- Compact black-ish rounded rectangle
- Reserved for environmental actions such as opening desktop mode
- Do not reuse as a primary content button everywhere

### Selector pill

- White surface with soft border
- Medium text, subtle icon
- Minimal drop shadow or none

### Knowledge/document card

- Width should feel modest relative to the wide canvas
- Preview area on top, title under it, metadata on the bottom line
- Use thin borders and very small accent touches only

## Content Tone

- Short labels
- Functional nouns and verbs
- Low emotional pressure
- Avoid aggressive prompts, noisy helper text, or over-explaining
- Empty states should feel gentle, not alarming

## Do

- Keep compositions asymmetrically spacious
- Use pale neutrals and one restrained accent family
- Build a strong visual hierarchy with position and whitespace
- Let large blank areas support focus
- Keep interactions visually soft and predictable

## Do Not

- Do not introduce bright blue, purple, or neon accent systems
- Do not fill large regions with strong color
- Do not use glassmorphism, heavy blur, or loud gradients
- Do not make cards or panels too dense
- Do not turn the interface into a generic SaaS dashboard
- Do not overuse dark buttons

## Good Fits

- AI chat home
- Knowledge library
- Search workspace
- Upload-and-ask flow
- Document exploration
- Quiet assistant dashboard

## Less Suitable

- Gaming UI
- High-energy social feed
- Marketing landing page
- Data-dense trading or monitoring screens
