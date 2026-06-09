---
name: ima-copilot-ui-style
description: Use when designing, rebuilding, or extending this project's UI in the calm ima copilot style shown in the provided screenshots, especially for knowledge-base views, chat surfaces, left-rail navigation, soft-card dashboards, and large centered input workflows with airy spacing and restrained mint accents.
---

# Ima Copilot UI Style

## Overview

Use this skill when the user wants a screen to feel native to the ima product shown in the screenshots: bright, quiet, spacious, lightly editorial, and product-focused rather than flashy.

This style is best for knowledge bases, AI chat homepages, document browsing, library management, search-first workspaces, and low-stress productivity tools.

## Workflow

1. Start from the product mood, not from individual components. The UI should feel calm, trustworthy, and almost paper-like.
2. Build the layout with large empty areas and a clear left-rail + main-canvas split.
3. Use the shared surfaces, spacing, and component rules in [references/design-elements.md](references/design-elements.md).
4. Preserve restraint. This design language relies on soft contrast, sparse accent color, and very few decorative effects.
5. If the task is a redesign, keep existing product structure but restyle it toward this visual system instead of inventing a new interaction model.

## Core Rules

- Prioritize whitespace over density. Empty space is an intentional part of the design.
- Keep the canvas bright and low-noise. Avoid heavy gradients, saturated fills, and dark blocks except for compact utility CTAs.
- Use rounded rectangles almost everywhere, with gentle borders and barely-there shadows.
- Make the primary working area feel centered and breathable rather than edge-to-edge.
- Treat accent green as a supportive signal, not the dominant brand field.
- Use iconography sparingly and keep strokes thin, simple, and monochrome.
- Favor short Chinese labels and plain wording over marketing-heavy copy.

## Layout Pattern

- Left rail: a soft off-white vertical navigation area with clear section grouping.
- Main canvas: wide white workspace with very light chrome.
- Hero state: centered logo or title with a large rounded composer beneath it.
- Knowledge/library state: slim top utility row, breadcrumb-like title zone, content cards aligned to a loose grid, and an anchored bottom question box.

## Component Priorities

- Large composer/input panel
- Soft navigation rail
- Document or example cards
- Compact pill selectors
- Small utility icon buttons
- Dark desktop/open button in the top-right corner

## When To Push Harder

Read [references/design-elements.md](references/design-elements.md) when you need exact guidance for:

- color and tone choices
- spacing and radius ranges
- card, rail, and composer construction
- content hierarchy
- dos and don'ts for staying on-style

## Example Requests

- "Use $ima-copilot-ui-style to redesign this chat homepage so it matches the ima screenshots."
- "Apply $ima-copilot-ui-style to our knowledge base dashboard and keep the current IA."
- "Restyle this search-and-upload flow with $ima-copilot-ui-style and preserve the calm left navigation pattern."
