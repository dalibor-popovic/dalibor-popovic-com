# Dalibor Popovic — portfolio

Install dependencies with `npm ci` and run `npm run dev`. Open [localhost:3000](http://localhost:3000).

`npm run lint` checks the source. `npm run build` type-checks and builds the site for `npm start`.

For future changes, use the [portfolio development skill](./.github/skills/portfolio-development/SKILL.md) for design conventions, implementation guidance, and browser checks.

## Content and animation

- [app/page.tsx](./app/page.tsx) renders the introduction, projects, experience and contact links. Edit shared profile and project data in [app/site.ts](./app/site.ts).
- Selected work pairs each technology name with an icon from `technologyIcons` in [app/page.tsx](./app/page.tsx). MustHave Upsell links to its listing through the [Shopify App Store badge](./public/badge-shopify-app-store-dark.svg).
- [app/portfolio-frame.tsx](./app/portfolio-frame.tsx) uses Motion for the navigation and mobile page tilt. Escape, the close button, or tapping the tilted page dismisses the menu without changing sections.
- The page uses a white background, a solid blue mobile menu and footer, and blue, yellow and red accents. [app/globals.css](./app/globals.css) defines the palette used by the page and the sticker prints.
- The **DP** home link, **Get in touch** and **View work** links, sticker arrows, and project numbers share a mechanical keycap style. The [favicon](./app/icon.svg) echoes the blue D and red P keys. The contact key and project numbers stay pressed while active.
- The hero name uses two transparent crochet images, [Dalibor](./public/dalibor.webp) and [Popovic](./public/popovic.webp), with alternating letter tilts, yellow dots over the i's and a red period. The heading also contains the name as text for screen readers.
- At 760px and below, the hero hides **View work** and **GitHub**. Work remains in the menu and GitHub in the footer.
- [app/sheets.ts](./app/sheets.ts) prints the [mountain cover](./public/summit.webp) followed by white technology notes with colorful brick markers. Each group uses a 1000 × 520 row of [stickers.svg](./public/stickers.svg) in sheet order.
- [app/paper-stack.tsx](./app/paper-stack.tsx) connects scrolling and the sheet controls to the [Three.js renderer](./app/paper-renderer.ts). With reduced motion enabled, sheets change without curling. Browsers without WebGL 2 use the flat canvas artwork.

While the stack is pinned, one vertical wheel gesture or swipe peels one note, even for a small scroll. Pause between gestures to advance again. At either end, scrolling outward resumes normal page scrolling. A short horizontal drag springs back. Try all six stickers, the arrows, progress markers and reduced motion setting. The paper beneath the curled corner should stay white throughout each peel, including when it settles. Section links jump directly to their destinations; **View work** skips the stack.

## Search and AI discovery

The canonical homepage is `https://daliborpopovic.com/`. The homepage metadata and Schema.org `ProfilePage` use the same profile, projects and technology data as the site. Open Graph and Twitter cards use [portfolio.jpg](./public/portfolio.jpg) (1200 × 630).

`npm run build` prerenders [robots.txt](./app/robots.ts), [sitemap.xml](./app/sitemap.ts) and [llms.txt](./app/llms.txt/route.ts). The sitemap lists pages, not section anchors. The public `/llms.txt` summarizes the portfolio for AI agents without requiring JavaScript.
