# Design System

<!-- impeccable:design-schema 1 -->

## Direction & Aesthetic World
- **Direction:** Minimal Developer Portfolio
- **Mode:** Experience / Persuade
- **Philosophy:** Straightforward typography, crisp hairline dividers, and real software screenshots — keeping project specifics inside the Projects section rather than repeating them across hero/about copy.

## Color Tokens
- **Background (`--bg`):** `#09090b` (Dark) / `#fafaf9` (Light)
- **Surface (`--surface`):** `#111114` (Dark) / `#f2f2ef` (Light)
- **Surface Raised (`--surface-raised`):** `#16161b` (Dark) / `#ffffff` (Light)
- **Surface Hover (`--surface-hover`):** `#1d1d24` (Dark) / `#e8e8e4` (Light)
- **Border (`--border-color`):** `rgba(245, 245, 244, 0.09)` (Dark) / `rgba(17, 17, 19, 0.1)` (Light)
- **Border Strong (`--border-strong`):** `rgba(245, 245, 244, 0.2)` (Dark) / `rgba(17, 17, 19, 0.18)` (Light)
- **Text Primary (`--text`):** `#f5f5f4` (Dark) / `#111113` (Light)
- **Text Muted (`--muted`):** `#a6a6b0` (Dark) / `#4b4b53` (Light)
- **Accent (`--accent`):** `#10b981` (Dark Emerald) / `#047857` (Light Forest Emerald)

## Typography
- **Display Font:** `Bricolage Grotesque` (`font-display`)
- **Body Font:** `Geist` (`font-body`)
- **Mono Font:** `JetBrains Mono` (`font-mono`) — reserved for URLs, category tags, and technical labels.

## Layout & Spatial Rhythm
- **Page Container:** `max-w-[1120px]` with responsive gutters (`px-5 sm:px-8 lg:px-12`).
- **Navigation:** Sticky top bar with section anchors, Resume link, theme toggle, and mobile drawer.
- **Hero:** Clean left-aligned introduction with availability indicator, name, role, short bio, and direct contact/social actions.
- **Projects:** Alternating 12-column showcases with browser-framed screenshots (native `<dialog>` zoom lightbox) and a 4-stage request flow diagram for DisQueue.
- **Tech Stack:** 3-column hairline-topped grid (`Frontend`, `Backend & Data`, `Tools & Services`).
- **About & Footer:** Concise 2-column About paragraph followed by a minimal contact footer.
