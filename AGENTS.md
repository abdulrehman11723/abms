<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## About this project

Storefront of ABMS (Abdul Rehman Auto & Shock Specialist), Lahore. There is no database or payment: an order opens in WhatsApp as a ready-written message. The only server code is `src/app/api/verify/route.ts`, which checks the sticker codes of the Beat silencer. README.md lists which file to edit for each change.

Commands: `npm run dev`, `npm run lint`, `npm run build`. There is no test suite, so run lint and build before you call a change finished.

### Rules

- Products and prices live only in `src/lib/products.ts`. Never type a price anywhere else. In blog posts use `{price:slug}` or `{prices:slug,slug}`.
- `price: null` means the owner has not given a price. Do not invent one.
- Do not invent facts about the shop: address, opening hours, warranty, reviews, delivery times or part specifications.
- Write site text in plain English. Lahore is the target area for SEO.
- Every page needs its own title (60 characters or fewer), description (155 or fewer), canonical and one h1. Use `pageMetadata` in `src/lib/seo.ts`.
- Never repeat an FAQ question on another page that has FAQ schema.
- Put an image file in `public/` before you add code that uses it.
- The repository is public. Never commit sticker codes, `VERIFY_SECRET` or the Google Sheet address.
- Check layouts at 320, 390, 1024 and 1280 pixels.

### Adding a blog post

1. Create `src/content/blog/<slug>.ts`. The markup is explained in `types.ts`. Give it 15 FAQs.
2. Add its panels and alt text to `src/content/blog/covers.json`, then run `node scripts/make-blog-covers.mjs`.
3. In `src/content/blog/index.ts`, import it and add it to `posts` and to `shopGuides`.
4. Link to it from the text of at least two other posts.

`/agents.md` on the website is a different file: it is for AI assistants that help customers, and it comes from `src/app/agents.md/route.ts`.
