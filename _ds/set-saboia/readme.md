# SET Saboia Design System

**SET Saboia Engenharia e Tecnologia** — engineering & construction company (infrastructure, civil works, energy, project management). This system defines the brand's web presence: tokens, components, and a corporate-website UI kit.

## Sources
- `uploads/Style Guides - Nomade Chile Web.jpg` (copied to `assets/reference-style-guide.jpg`) — a web style guide used as the visual reference: IBM Plex Sans specimen + H1–H6 scale, 5-colour palette, primary/secondary button states, two vertical tab styles, and a row of icons (Font Awesome–style solid glyphs, plus circular orange badges). Its copy is Spanish (Chile) — treat it as structural reference only.
- `uploads/logo_carimbo_SETl.png` → `assets/logo-set.png` — the SET wordmark (orange, transparent PNG, 458×158).
- Written brief from the user (colour, type, spacing, radius, shadow, motion, personality tokens) — the authoritative values.
- No codebase, Figma, or slide decks were provided.

## Content fundamentals
- **Language:** Brazilian Portuguese. Institutional, direct, technical-but-readable.
- **Voice:** first-person plural ("Planejamos, construímos e operamos…", "Agregamos valor ao negócio"). Address the client as *você* only in CTAs/forms ("Fale com a equipe", "Envie os dados do seu projeto").
- **Casing:** H1–H4 and buttons in UPPERCASE with positive tracking (CSS `text-transform`, author copy in sentence case). H5 / body in sentence case. Overlines uppercase, small, accent orange.
- **Keyword emphasis:** one word per heading in accent orange (`<span class="set-kw">`), e.g. "Contamos com o **portfólio**". In body, SemiBold 600 for key phrases ("**projetos chave na mão**").
- **Tone words:** Estruturada · Dinâmica · Pragmática. Short sentences, concrete verbs (planejar, executar, entregar). No hype, no exclamation marks, **no emoji**.
- **CTAs:** imperative verb + object: "Solicitar orçamento", "Ver projetos", "Fale com a equipe".

## Visual foundations
- **Colour:** neutral graphite world (#262A2B → #D0D0D0, white/#F8F9FA surfaces) broken by one orange. Primary #F18536 for CTAs and large fills; accent #D76822 for small orange things — tab indicators, icon badges, keywords, links, focus ring. Orange is spot colour: never more than ~10% of a view except a deliberate CTA band. Status colours are an intentional addition.
- **Type:** IBM Plex Sans only (Mono for code/tokens). Headings 700/600 uppercase +0.04–0.06em; body 400 at 16/1.55 in #4D4E4E; titles #262A2B.
- **Spacing:** 8px harmonic grid (4, 8, 12, 16, 24, 32, 48, 64, 96). Sections 64–96px vertical; cards 24px padding; title→content 24px. Container 1200px.
- **Backgrounds:** flat white, alternating `--bg-surface-subtle` bands with 1px borders top/bottom, graphite (#262A2B) for hero/footer, a solid orange band for the closing CTA. No gradients, textures, or patterns. Imagery: full-bleed construction/engineering photography (none supplied — placeholders used); expect neutral, daylight, slightly cool-industrial tones.
- **Borders over shadows:** the default separator is `1px solid #D0D0D0`. Cards are flat (border, 4px radius, no shadow); `shadow-sm` only on hover; `shadow-md` for menus/tooltips/modals.
- **Radius:** 0 for list dividers/tabs/sections, 4px for buttons/inputs/cards, 8px modals/popovers, pill for status badges & circular icon badges.
- **Hover:** colour swap, not opacity — primary orange → graphite, secondary graphite → outlined, outline → filled graphite, links accent → graphite. Cards: border darkens + shadow-sm + title turns accent. **Press:** 1px translateY. **Focus:** 3px orange ring (`--shadow-focus`).
- **Motion:** `cubic-bezier(0.2,0,0,1)`; 180–220ms for hover; entry = fade + translateY(16px→0) over ~420ms, 60ms stagger in groups; tab indicator slides via transform. No bounces or springs. Respect reduced motion.
- **Transparency/blur:** none, except the modal scrim (graphite 56%).
- **Layout:** orthogonal grid, sticky white header with a thin graphite contact bar, generous whitespace, left-aligned text.

## Iconography
- The reference uses solid, filled glyphs that match **Font Awesome Free (Solid)** — comment-dollar, users, clipboard-check, circle-check, check, clipboard-list, tractor, user-check, campground, bell-concierge, list-check. Linked from CDN via `tokens/icons.css` (FA 6.5.2). ⚠️ This is a closest-match substitution; no icon files were supplied.
- Two treatments: (1) bare glyph in graphite #4D4E4E or accent orange; (2) **circular badge** — white glyph on #D76822 circle (`IconBadge`).
- Use `<Icon name="…">` or `<i class="fa-solid fa-…">`. Brand icons (social) via `fa-brands`. No emoji, no unicode-as-icon except `›` in breadcrumbs.

## Logo
`assets/logo-set.png` — orange wordmark. Use on white or graphite. On orange, use a white version (the thumbnail uses a CSS white-out filter; request an official white/vector file).

## Index
- `styles.css` — entry; imports `tokens/*` (fonts, colors, typography, spacing, radius-elevation, motion, icons, base).
- `guidelines/` — foundation specimen cards (Colors, Type, Spacing, Brand).
- `components/` — React primitives (each with `.jsx`, `.d.ts`, `.prompt.md` and a card per directory).
- `ui_kits/website/` — corporate website click-through (Home, Projetos, Contato).
- `assets/` — logo, reference style guide.
- `SKILL.md` — agent skill entry.

## Components
- actions: **Button**, **IconButton**
- forms: **Input**, **Select**, **Checkbox**, **Radio**, **Switch**
- navigation: **Tabs** (list / underline / horizontal)
- display: **Card**, **Badge**, **Tag**, **Icon**, **IconBadge**
- feedback: **Dialog**, **Toast**, **Tooltip**

Button and Tabs are drawn from the reference guide; the rest are a standard set authored because no component source exists.

### Intentional additions
- `Icon` — thin wrapper over Font Awesome so glyph usage is consistent.
- Status colours (`--status-*`) — needed for Badge/Toast; not in the brief.
