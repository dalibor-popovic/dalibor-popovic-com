# Dalibor Popovic — portfolio

Install dependencies with `npm ci` and run `npm run dev`. Open [localhost:3000](http://localhost:3000).

`npm run lint` checks the source. `npm run build` type-checks and builds the site for `npm start`.

For future changes, use the [portfolio development skill](./.github/skills/portfolio-development/SKILL.md) for design conventions, implementation guidance, and browser checks.

## Content and animation

- [app/page.tsx](./app/page.tsx) renders the introduction, projects, experience and contact links. Edit shared profile and project data in [app/site.ts](./app/site.ts).
- [app/portfolio-frame.tsx](./app/portfolio-frame.tsx) uses Motion for the navigation and mobile page tilt. Escape, the close button, or tapping the tilted page dismisses the menu without changing sections.
- The **DP** home link, **Get in touch** and **View work** links, sticker arrows, and project numbers share a mechanical keycap style in [app/globals.css](./app/globals.css). The [favicon](./app/icon.svg) echoes the pine D and rust P keys. The contact key and project numbers stay pressed while active.
- The hero name uses two transparent embroidery prints, [Dalibor](./public/dalibor.webp) and [Popovic](./public/popovic.webp). The heading also contains the name as text for screen readers.
- [app/sheets.ts](./app/sheets.ts) prints the [mountain cover](./public/summit.webp) followed by the technology groups. Each group uses a 1000 × 520 row of [stickers.svg](./public/stickers.svg) in sheet order.
- [app/paper-stack.tsx](./app/paper-stack.tsx) connects scrolling and the sheet controls to the [Three.js renderer](./app/paper-renderer.ts). With reduced motion enabled, sheets change without curling. Browsers without WebGL 2 use the flat canvas artwork.

To check the interaction, scroll through all six stickers or drag left and right across the stack. A short pull should spring back. Try the arrows, progress markers and reduced motion setting. The **View work** link skips the stack.

## Search and AI discovery

The canonical homepage is `https://daliborpopovic.com/`. The homepage metadata and Schema.org `ProfilePage` use the same profile, projects and technology data as the site. Open Graph and Twitter cards use [portfolio.jpg](./public/portfolio.jpg) (1200 × 630).

`npm run build` prerenders [robots.txt](./app/robots.ts), [sitemap.xml](./app/sitemap.ts) and [llms.txt](./app/llms.txt/route.ts). The sitemap lists pages, not section anchors. The public `/llms.txt` summarizes the portfolio for AI agents without requiring JavaScript.
