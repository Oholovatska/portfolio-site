# Portfolio site — Oksana Holovatska

Personal portfolio of a product designer (B2B, design systems). Built with Astro, static output.
Owner is a designer, not a developer: explain changes in plain Ukrainian, keep the structure simple,
prefer editing content files over adding code.

## Where things live
- `src/site.ts` — name, menu, email, LinkedIn, resume link.
- `src/styles/tokens.css` — ALL colors, fonts, spacing. Never hardcode colors elsewhere; use tokens.
- `src/content/work/*.md` — one file per case study. Card on home page is generated from it.
- `src/pages/work/[slug].astro` — single template for every case study page.
- `src/pages/about.astro`, `side-quest.astro`, `index.astro` — other pages (text is inline).
- `public/images/<case>/` — images exported from the Figma `→ Images` page (UI frames as PNG ≤1600px wide, photos as JPG).
- `public/videos/` — case cover videos (`coverVideo` in frontmatter, `cover` is the poster) and `side-quest/*.mp4`.
  Originals live in `~/Desktop/CV-2026/Video/`. `src/components/Media.astro` renders video-or-image.

## Case study markdown conventions
- `## Section` → small uppercase label with a hairline to its right + entry in the sticky side nav (scroll-spy).
- `### Heading` → sub heading. `#### Sub` → small heading.
- Bullet list `- ![](/icons/name.svg) **Title** text` → left-aligned blocks: icon + bold title, muted text below (icons in `public/icons/`, Feather style, stroke 1.75). Plain `- text` stays a normal bullet list.
- Numbered list `1. **Title** text` → connected steps; use ONLY when order matters (process steps).
- `> quote` → soft orange example box.
- `<div class="split">` (blank lines inside) around `#### heading` + text + image → text left, image right on ≥720px (tablet and up).

## Style rules (impeccable pass, Dec 2026)
- No small uppercase "eyebrow" labels above headings, no 01/02/03 cards, no scroll-reveal on every block.
- Icons are SVG via `src/components/Icon.astro` (Feather style), never unicode arrows.
- `draft: true` in frontmatter hides a case; `order` sets position on home page.

## Brand / design system
- Source of truth for tokens: Figma UI kit, file key `nKkwESGe9laNahHAmiXYzE` (pages → Tokens, → Text,
  components: Button, Link, Badge, Tabs, Logo; → Images holds case-study images/videos).
- Tokens mirrored in `src/styles/tokens.css` (slate + orange ramps, semantic aliases, text scale, shadows).
- Accent `orange/500 #E65F2E`; hover and small accent text `orange/600 #B84C25`.
- Font: Inter. Background `slate/100`, body text `slate/1000`, headings `slate/1100`, muted `slate/800`.
- Buttons: `.btn` (brand) and `.btn--secondary` in `global.css`.

## Dev
- Node is managed by nvm; `.nvmrc` pins 22. Run `source ~/.nvm/nvm.sh && nvm use` before npm commands.
- `npm run dev` (port 4321), `npm run build` to check for errors.

## Copy
- No em dashes (—) or en dashes (–) in visible text: use a colon, comma or full stop instead.
