# AGENTS.md — ktg-scaff02 (Nameless / Affordable Audio)

## SKILL + MCP MANDATE — NON-NEGOTIABLE

**MCP + skill = ~60% quality increase (verified). Use both or don't start.**

Before ANY task:
1. **Skill first** — invoke the right skill via `/skill-name`. Global skills: `C:/Users/kevin/.claude/skills/`. If unsure: `/skill-lookup`.
2. **MCP tools** — use project MCP servers, not raw LLM knowledge. Specialized up-to-date info > cutoff knowledge.
3. **Announce:** "Using [skill-name] + [MCP-tool] for [task]."

### MCP Servers Available
| Server | Use For |
|--------|---------|
| `jcodemunch` | Symbol-level code reads — saves 90% tokens. Use `get_file_outline` and `get_symbol`, NOT full file reads. |
| `context7` | Query up-to-date docs for Next.js, React, styled-components, framer-motion |
| `gsap-master` | GSAP animation patterns (if needed post-migration) |
| `next-devtools` | Build diagnostics, cache inspection |
| `pal` | Code analysis, review, debugging |
| `serena` | Find symbols, navigate codebase, refactor |
| `vercel` | Deploy, deployment logs |
| `mem0` | Cross-session memory |

### Skill Routing
| Task | Skill | MCP |
|------|-------|-----|
| Next.js upgrade | `/next-upgrade` (PRIMARY) | context7, next-devtools |
| Post-upgrade check | `/skill-lookup "post-upgrade checks"` | context7 |
| styled-components compat | `/skill-lookup "styled-components"` | context7 |
| Any UI changes | `/react-doctor` | context7 |
| Lint/format | `/fix` | — |
| Before any completion claim | `/verification-before-completion` | — |
| Debugging | `/systematic-debugging` | pal, jcodemunch |

### Quality Gates
```
PRE-WORK:   Invoke skill + announce MCP tools
PER-CHANGE: /fix (lint/format)
PRE-CLAIM:  npm run build → exit 0 → /react-doctor → /verification-before-completion
NO EXCEPTIONS.
```

---

## Project Identity

**Brand:** Nameless (Canva brand kit) / Affordable Audio
**Domain:** TBD — subdomain of ktg.one
**Purpose:** Creative audio studio portfolio — Perth-based, equipment rental + studio services
**Status:** Template from Furrow Awwwards rebuild. Needs Next 16 migration, then rebrand.

---

## Tech Stack (CURRENT — BROKEN)

| Layer | Technology | Issue |
|-------|-----------|-------|
| Framework | Next.js 10 (Pages Router) | OpenSSL error on Node 25. MUST migrate first. |
| Styling | styled-components | Tokens in JS, not CSS |
| Animation | Framer Motion ^2.9.4 | Old version |
| Interaction | Canvas API (CanvasEraser) | Custom cursor, erase-to-reveal |
| Language | JavaScript (JSX) |  |

---

## CRITICAL: MIGRATION FIRST

Before any branding or content work, upgrade to Next.js 16 + React 19.
Use the upgrade skill or manual migration. The build is completely broken on current Node.

Steps:
1. Run Next.js upgrade (codemod or manual)
2. Migrate Pages Router → App Router
3. Update styled-components to v6+ (React 19 compatible)
4. Update framer-motion to latest
5. Verify `npm run build` passes clean

---

## Project Structure

```
pages/
  index.js               # Root — assembles Banner, Content, Featured, About, Contact, Footer
  _app.js                # App wrapper — theme, cursor, menu providers
  _document.js           # HTML document
components/
  Home/
    Banner/              # Video + canvas erase reveal + headline
    Content/             # Storytelling text block
    FeaturedProject/     # Single project spotlight
    About/               # Services accordion ("Affordable Audio" copy)
    Contact/             # Phone, email, address, socials
    Footer.jsx           # Footer
  AppBar/                # Top navigation
  CanvasEraser/          # Canvas erase-to-reveal interaction
  Cursor/                # Custom cursor component
  StickyCursor/          # Sticky cursor wrapper
  Icons/                 # Arrow, Facebook, Instagram, Logo, Vimeo SVGs
  Menu/                  # Fullscreen slide-out menu
  MenuButton/            # Hamburger toggle
  SiteOfTheDay/          # Awwwards badge (REMOVE)
  SocialMedia/           # Social links bar
  AnimateOnScreen/       # Intersection observer animation wrapper
context/
  cursor.js              # Cursor state context
  menu.js                # Menu open/close context
  theme.js               # Dark/light theme context
hooks/                   # useCursorStyle, useForkRef, useMediaQuery, useStyledTheme, useWindowSize
styles/
  colors.js              # { white: '#fff', black: '#000', accent: '#00C9A7' }
  themes/dark.js         # Dark theme
  themes/light.js        # Light theme
  themes/base.js         # Shared theme values
  global.js              # Global styles
  media.js               # Breakpoints
  zIndex.js              # Z-index scale
public/
  brand-1.svg → brand-7.svg  # Client/partner logos (REPLACE)
  favicon.png                 # Favicon (REPLACE)
  fonts/                      # Custom fonts
  videos/banner.mp4           # Hero banner video (REPLACE)
```

---

## Brand (from Canva — "Nameless" brand kit)

- **Name:** Nameless (or Affordable Audio)
- **Tagline:** TBD — export from Canva
- **Colors:** Update `styles/colors.js` — pull hex values from Canva brand kit
- **Logo:** Export icon + wordmark SVGs from Canva → replace `components/Icons/Logo.jsx`
- **Favicon:** Export from Canva → `public/favicon.png`

---

## Content Map — What to Replace

| Component | Current Content | Replace With |
|-----------|----------------|-------------|
| Banner headline | "YOUR SOUND" | Brand headline from Canva kit |
| Banner video | `public/videos/banner.mp4` | Audio studio / equipment footage (source from owner) |
| Content text | Placeholder storytelling | Brand story / ethos |
| Featured Project | Placeholder project | Best audio project showcase |
| About heading | "Affordable Audio is a Perth-based..." | Updated studio description |
| About services | Services accordion items in `utils/constants/services-items.js` | Real service categories |
| Contact | Phone, email, address | Real contact details |
| Brand SVGs | `public/brand-1.svg` through `brand-7.svg` | Client logos or remove |
| Social links | Placeholder hrefs | Real social URLs |
| SiteOfTheDay | Awwwards badge | REMOVE entirely |

---

## Rules for Agents

- **MIGRATE FIRST.** Do not attempt branding until Next 16 migration passes build.
- **Do not** remove the CanvasEraser or StickyCursor — they are the scaffold's signature interaction.
- **Do not** change the canvas erase mechanic — it's the differentiator.
- **Do** remove the SiteOfTheDay component and all references to it.
- **Do** update all `React.memo` wrappers if migration changes component patterns.
- Colors live in `styles/colors.js` — single source of truth.
- Theme tokens flow through styled-components ThemeProvider in `context/theme.js`.
- Run `npm run build` after every change. Zero errors before commit.
