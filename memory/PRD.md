# Retro CRT Terminal — PRD

## Original Problem Statement
Build a retro terminal that looks like an old CRT glass screen including subtle barrel distortion that can have text changed programmatically.

## Architecture
- **Frontend**: React (CRA + Tailwind + custom CSS)
- **Backend**: FastAPI (minimal, health check only)
- **Database**: MongoDB (not used yet — local state only)

## User Persona
Creative developer / retro computing enthusiast who wants an authentic CRT display for personal branding / portfolio content.

## Core Requirements (Static)
- Full-screen CRT terminal simulation
- Green phosphor on black (#33ff33 on #000)
- Barrel distortion (via border-radius + inset shadows + vignette)
- Scanlines, phosphor glow, flicker, vignette, chromatic aberration
- Blinking cursor
- Power-on CRT animation
- Hardcoded ASCII art content (robot face + "Colin Wilson" banner)

## What's Been Implemented (Feb 2026)
- [x] CRT screen container with barrel distortion illusion
- [x] Multi-layer scanlines overlay + animated scan beam
- [x] Phosphor glow text-shadow with chromatic aberration
- [x] Heavy vignette for edge darkening / curvature feel
- [x] Screen reflection / glass glare overlay
- [x] RGB sub-pixel simulation overlay
- [x] Power-on CRT animation (horizontal line → expand)
- [x] Subtle screen flicker animation
- [x] Blinking cursor block
- [x] Responsive layout (desktop, tablet, mobile)
- [x] All content rendered in `<pre>` with String.raw for special chars
- [x] 100% test pass rate (backend + frontend)

## Prioritized Backlog
### P0 — None remaining
### P1
- API endpoint to change terminal text programmatically (`POST /api/terminal/text`)
- Admin panel UI for editing content
### P2
- Amber color scheme option (toggle green/amber)
- Typing animation (text appears character by character)
- Sound effects (CRT hum, key clicks)
- Multiple "screens" / pages with navigation
- Embeddable widget version (iframe/web component)

## Iteration 2 — Monitor Bezel Frame (Feb 2026)
- [x] Dingy beige plastic monitor housing (#bfae8e)
- [x] Curved inner bezel edges (concave shadows creating depth illusion)
- [x] 3D plastic texture with top-lit bevel highlight/shadow
- [x] Green power LED indicator in bottom-right of bezel
- [x] Glass-to-bezel dark ring transition
- [x] Responsive bezel scaling for tablet and mobile
- [x] 100% test pass rate

## Iteration 3 — Barrel-Curved Edges + Aged Bezel (Feb 2026)
- [x] SVG clip-path barrel shape for screen edges (edges bow outward, not just rounded corners)
- [x] Two clip-paths: crt-barrel (screen) and crt-barrel-bevel (larger, for dark bevel ring)
- [x] Darker aged beige bezel (#a89878→#7a6c50 gradient, top-lit bevel)
- [x] Plastic aging texture: micro grain, yellowed patches, darker wear spots
- [x] Dark bevel ring between bezel and glass (thickest at corners, thinnest at edge midpoints)
- [x] Proper z-index layering: bevel(5) < screen(10) < overlays(20+)
- [x] 100% test pass rate
