---
name: portfolio-development
description: Use when building, editing, or reviewing Dalibor Popovic's Next.js portfolio, including its DP keycap logo, crochet hero, Three.js sticker stack, Motion navigation, responsive layout, projects, experience, and contact links.
---

# Develop Dalibor Popovic's portfolio

Preserve the current design and behavior unless the requested change explicitly replaces them. Start with the relevant files below, make the smallest coherent change, then run the checks for the affected features. Paths are relative to the repository root.

## Start with the right source

- Read `AGENTS.md` and the relevant installed Next.js guide under `node_modules/next/dist/docs/` before changing code. Use the project's npm scripts and existing TypeScript, React, and App Router conventions.
- Keep `app/page.tsx` server-rendered. Pass content as children to the interactive client components `PortfolioFrame` and `PaperStack`. Keep browser APIs, event listeners, and WebGL initialization on the client.
- Use `app/layout.tsx` for English document metadata and Geist fonts. Use `app/globals.css` for shared tokens, layout, responsive rules, and reduced-motion styles. Reuse existing components and classes before introducing another pattern.
- Treat the current page and user-provided CV or updates as the source for professional facts. Write concise English copy in the first person. Do not invent employers, dates, metrics, technologies, or project URLs.

## Preserve the visual identity

- Use a clean white `--paper` background, dark `--ink` text and toy-brick colors `--blue`, `--yellow` and `--red`. Keep fabric and grain textures off the page backgrounds. Use yellow accents on blue, not yellow text on white.
- Use Geist Sans for body copy and headings, Geist Mono for uppercase labels, numbering, and time. Keep labels plain, without paired decorative circles.
- Reserve the mechanical `.keycap` treatment for pressable controls: the logo, Get in touch, View work, sticker arrows, and project numbers. Keep hit areas fixed as the face moves. View work uses red even at rest. The active contact key and open project's number stay depressed and red; the whole summary remains clickable.
- Keep the header logo as one accessible home link with two tilted keys: **blue D on the left, red P on the right**. Keep the browser icon in `app/icon.svg` recognizable at small sizes. The mountain illustration remains on the Full Stack cover.
- `public/dalibor.webp` and `public/popovic.webp` are transparent, chunky blue crochet letters with alternating left/right tilts, yellow dots over the i's and a red period. Preserve their aspect ratios, two-line arrangement, and preload behavior. Keep a single readable name in the `h1` via `sr-only` text and empty image alt attributes.
- On desktop, place the introduction left and paper stack right. On phones and tall portrait tablets, center the introduction above the stack. Keep the sticker controls visible in short landscape layouts. Retain the responsive Belgrade location and `Europe/Belgrade` clock.

## Edit content and links

- Keep the single-page flow: `#overview`, `#work`, `#experience`, `#contact`. **View work** skips the entire sticky stack. **Back to top** returns to the overview.
- Add projects to `projects` in `app/site.ts` with a name, category, stack array, description, and optional verified URL. Pair each technology name with an icon in `technologyIcons` in `app/page.tsx`. Keep the numbered, keyboard-operable `details`/`summary` rows grouped by `name='projects'`. Use the Shopify App Store badge only for Shopify listings.
- Preserve the dated experience entries, roles, and descriptions. Keep the email action and social profiles in the solid blue footer. Its decorative mountain reuses `public/summit.webp` beside the contact details on desktop and below them on mobile.
- Hide the hero's **View work** and **GitHub** links at 760px and below. Keep GitHub in the footer at every width. **LinkedIn appears only in the footer.** Reuse `GitHubLink`, `LinkedInLink`, and the existing `newTab` props for outbound links (`target="_blank"` and `rel="noopener noreferrer"`). Internal anchors stay in the same tab. Icon-only links need accessible names.

## Maintain search and AI discovery

- Keep the header, main content, and footer as sibling landmarks. Use one `h1` for the name and role, `h2` for sections, and `h3` for projects and employers. Preserve the HTML text equivalent of the canvas technology stack.
- Share the canonical URL and public profile via `app/site.ts`. Keep the homepage metadata, Schema.org `ProfilePage` and `Person` in `app/page.tsx`, and the public `/llms.txt` summary in `app/llms.txt/route.ts` consistent with visible content. Escape `<` when serializing JSON-LD. Refresh `public/portfolio.jpg` if branding or the role changes.
- Give new indexable pages their own title, description, and canonical URL. Update `app/sitemap.ts` for real pages, not hash anchors. Check the built HTML and the served `/robots.txt`, `/sitemap.xml`, and `/llms.txt` without relying on hydration.

## Change navigation and motion

- In `app/portfolio-frame.tsx`, keep the compact sticky header outside the sticker track, with the logo left and desktop links and contact key right. Keep `--header-height`, anchor scroll padding, and the sticky stage offset aligned.
- Both menus use the same ordered `links` array. For a new destination, add a matching unique section ID and `tabIndex={-1}`. Verify active-section tracking, `aria-current`, the desktop marker, and the contact state at the document bottom.
- At `760px` and below, the hamburger reveals a solid blue panel with staggered, numbered links **behind the real page**. Keep the CSS breakpoint and `matchMedia` query synchronized. Do not replace the interaction with a dropdown or overlay drawer.
- Preserve the `closed` / `open` / `closing` sequence. Pivot the page at the visible top-left using the current scroll position, shift it right, and tilt it clockwise. Lock scrolling and make the foreground inert while displaced. Hide inactive menu controls from keyboard navigation.
- Focus the close button on open. Escape, the close button, or tapping the tilted page must restore the same scroll position and return focus to the toggle. On link selection, restore the page before updating the hash, focusing the destination, and scrolling. Close on a switch to desktop.
- Keep section navigation and sheet-control scrolling instant, without hero or project slide-in reveals. Use Motion sparingly for the active marker, hover/tap feedback, and menu. Respect reduced motion: no animated page tilt or interpolated paper curl. All controls must still work.

## Extend the technology stickers

1. Edit `sheets` in `app/sheets.ts`. The current sequence is the Full Stack mountain cover, Backend (C# / .NET, Node.js, NestJS), Frontend (React, Vue.js, Angular), Databases (SQL Server, PostgreSQL, SQLite), BaaS (Convex, Firebase, Supabase), and Cloud (Azure, Cloudflare).
2. Keep `public/summit.webp` for the cover. Each non-cover sheet uses one 1000 x 520 row of `public/stickers.svg`, starting at `520 * (index - 1)`. Add or reorder the artwork with the data and update the strip dimensions when necessary. Check tool text against the seam and footer; the current print layout fits two or three tools.
3. Preserve the 1200 x 1440 white print, bold proportionally scaled poster type, brick list markers, rounded edges, stitched border, layered paper, and sheet counter. Derive controls and scroll steps from the sheet list, not a hard-coded count.
4. Keep scroll and input logic in `app/paper-stack.tsx`. Use native window scrolling, the sticky `.stage`, and `.track::after` for scroll distance. Do not substitute track padding or a nested scroller. Use layout offsets for progress so the menu transform cannot change the selected sheet.
5. While pinned, advance one sheet per vertical wheel gesture or swipe, absorbing momentum and releasing outward gestures at the ends. Preserve bidirectional drag, pointer capture, hover lift, and click-to-advance. A drag below 30% springs back; a committed drag moves one sheet and synchronizes scroll. Keep previous/next buttons, pressed progress markers, and the polite text announcement. On the last sheet, clicking the stack returns to the cover; the scroll hint goes to work.
6. Keep the Three.js curl in `app/paper-renderer.ts`, separate from Motion. Retain the bent corner, faint reverse print, moving shadow, and grain. Load the renderer dynamically after artwork and fonts are ready. Keep the flat canvas usable without WebGL 2, render on demand, and dispose of GPU resources, timers, frames, and listeners on cleanup.

## Verify the change

- For code changes, run `npm run lint` and `npm run build`. Use `npm run dev` for browser checks. On a fresh checkout, install locked dependencies with `npm ci`.
- For visual changes, inspect desktop, a narrow phone, short landscape, and both sides of the 760px breakpoint. Check legibility, overflow, focus indicators, and sticky-header clearance.
- For navigation changes, open and dismiss the menu at the top, midway through the stickers, and near the footer. Compare scroll position and selected sheet before and after. Test each destination, Escape, keyboard focus, and resizing while open.
- For sticker changes, scroll through every sheet, drag both ways, release a short pull, and try every control. Repeat with reduced motion and WebGL 2 unavailable. Confirm **View work** still bypasses the stack.
- For content changes, check project expansion, link placement, destinations, and new-tab behavior. Keep the README and this skill aligned when an intentional change establishes a new convention.
