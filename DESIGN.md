# Design notes

How this portfolio is designed and built, and why. Written so I can explain any choice in an interview.

## The idea: an engineering drawing

I build systems, so the site looks like a technical drawing: graph paper, a title block, scale rulers, crop marks, margin notes in handwriting and caution tape. The drawing idea is used everywhere, so the page feels like one designed thing rather than a template.

| Drawing element | Where it appears | What it does |
| --- | --- | --- |
| Graph paper (16px and 80px grid) | Page background | Sets the "engineering" tone without images |
| Title block | Beside the name, and the footer | Puts key facts (status, studies, location) where a recruiter looks first |
| Scale ruler | Under every section title, and as the reading-progress bar | Rhythm between sections; shows how far you have read |
| Crop marks | Around every demo | Frames the live demos as the "printed" work |
| Margin notes with drawn arrows | One per section | Points at the single result worth remembering |
| Caution tape | Below the hero | The one moving element on load: open to roles from 2027 |
| Exploded view | "How I build" 3D stack | The picked layer slides out, like an exploded engineering drawing |

## Colour and type

- **Ink green `#0e3b2e`** for text and lines, **paper `#f1f3ee`** for the background, and **one accent, marker yellow `#f2c230`**, used only for things that matter (active state, key numbers, highlights). Dark mode is the same drawing as a blueprint.
- **Archivo** at its widest setting (`wdth 125`) for headings: wide, heavy lettering like drawing titles. **Geist** for body text, **Geist Mono** for code, **Kalam** for handwritten notes.
- Contrast is checked: Lighthouse accessibility is 100.

## How the 3D works (no 3D library)

Everything is CSS 3D transforms, so there is no WebGL bundle to download and it works on low-end phones.

- **Hero cube**: six faces, each `rotateY/rotateX(...) translateZ(half the size)`, inside a parent with `transform-style: preserve-3d`. A second, smaller cube is the glowing core. It spins with a CSS animation and leans toward the pointer: a `pointermove` listener writes two CSS variables (`--lean-x`, `--lean-y`) once per animation frame.
- **3D lettering**: stacked `text-shadow` layers (yellow, then ink) read as the side of a solid block.
- **Tilting cards**: on mouse move, a card gets `perspective(900px) rotateX(..) rotateY(..)` based on where the pointer is. Wide cards tilt less so their edges never travel far.
- **Exploded stack**: five slabs with increasing `translateZ`; the selected one also translates sideways.
- **3D floor**: a grid plane with `perspective(500px) rotateX(64deg)`, faded with a mask, moving slowly by animating `background-position`.

## How the scroll motion works

Apple-style pages are built as scenes: a visual stays pinned while the story scrolls past. Two techniques:

1. **Pinned scene ("Inside Recura")**: the diagram is `position: sticky`; an `IntersectionObserver` with `rootMargin: -45% 0px -45% 0px` marks the step crossing the middle of the screen as active.
2. **CSS scroll-driven animations** (`animation-timeline: scroll()` / `view()`): the hero name easing back, the demo tilting up into place, titles wiping in, cards swinging up. These run off the main thread, so scrolling stays smooth. They sit inside `@supports (animation-timeline: view())`, so browsers without support simply show the final state.

Deliberately not used: scroll-hijacking "smooth scroll" libraries. They make scrolling feel slow and break keyboard and screen-reader use.

## Respecting the reader

- Every animation is switched off for `prefers-reduced-motion: reduce`.
- Pointer-driven 3D only runs on devices that can hover (`(hover: hover)`), so phones never jitter.
- Numbers count up only once, the first time they are seen.
- `⌘K / Ctrl+K` opens a command menu for keyboard users.

## Performance

- The AI chat loads when the browser is idle, and the contact form loads when you scroll near it, so their animation library is not on the first load.
- Fonts are self-hosted with `font-display: swap`.
- Hashed assets are cached for a year on Vercel (`vercel.json`).
- No images in the design itself: the grid, tape, ruler, cube and floor are all CSS.

## Honesty rules for content

Every number on the page is either computed from the page's own data (projects, tools, merged PRs) or quoted from a project's benchmark or README. No skill bars or self-ratings: each tool links to where it was actually used.

## 3D viewport and finale deck (Nov 2026)
- The hero's right side is a CAD-style viewport with a live three.js model of the stack: five slabs (Interface, Services, Data, AI, Ops) with request packets falling through them. Hover a slab, or a layer name under it, and it slides out like a drawer; drag to turn; scrolling pulls the layers apart.
- three.js loads in its own chunk after the first paint. It only renders while on screen. With reduced motion it draws still frames. With no GPU (software WebGL) it keeps the still picture `public/stack-poster.webp`, which is also shown while the model loads.
- The Munim card fans three finale slides in 3D behind the demo video; hovering spreads them out.
- Section titles use the same marker-and-ink extruded lettering as the hero name. Tiles get a soft shadow under the crisp offset edge for depth.
