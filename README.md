<div align="center">

<img src="public/logo.webp" alt="ABMS logo" width="140">

# ABMS

### Bike shocks in Lahore that take the road

The online shop of **Abdul Rehman Auto & Shock Specialist**.<br>
Shocks, silencers, locks and tuning for CD 70, CG 125 and China bikes, ordered on WhatsApp.

[**Visit the shop**](https://www.abmsmotorcycleparts.com) · [**Order on WhatsApp**](https://wa.me/923144712975) · [**Watch us on TikTok**](https://www.tiktok.com/@abdulrehman.abms.beat) · [**Find the workshop**](https://www.google.com/maps/search/?api=1&query=Sultan%20Mehmood%20Road%2C%20Bijli%20Ghar%2C%20near%20Hascol%20petrol%20pump%2C%20Sukh%20Nehar%20stop%2C%20Shalimar%20Bagh%2C%20Lahore)

<img src="docs/home.webp" alt="ABMS home page with the chrome Beat silencer" width="100%">

</div>

## Fix the ride, not just the noise

Lahore's speed breakers and broken roads wear out a bike's shocks first. Most riders are told to buy a full new set. Often, one part is enough.

ABMS sells the full shock **and** the parts inside it: pumps, springs, oil seals and nozzles. You see the price, send a photo if you are not sure, and talk to the people who do the work.

## What you will find

| | |
| --- | --- |
| **Shocks and shock parts** | Front and rear shocks, pumps, springs, oil seals and nozzles |
| **Beat silencer** | Our own chrome silencer, with the Beat heart stamped into the metal |
| **ABMS locks and CDI units** | Small parts that carry our name |
| **Workshop service** | Fitting, shock work, tuning for CD 70 and CG 125, and CG 125 engine repair |

## Order in three steps

1. **Pick your part.** Choose your bike and see the parts made for it.
2. **Fill in one short form.** No account and no online payment.
3. **Press send on WhatsApp.** The message is already written. We confirm the price, stock and delivery before you pay.

<img src="docs/product.webp" alt="CG 125 rear shock page with its price and order form" width="100%">

## More than a price list

- **21 bike care guides** on shocks, petrol average, used bikes, theft and more, each with 15 answered questions
- **Search and categories** to find a part or a guide quickly
- **Workshop videos** straight from our TikTok
- **Made for the phone**, because that is where most riders will open it

<img src="docs/mobile.webp" alt="Home, product and blog pages on a phone" width="100%">

<table>
<tr>
<td width="50%"><img src="docs/blog.webp" alt="Blog page with categories and a search bar"></td>
<td width="50%"><img src="docs/videos.webp" alt="Row of workshop videos from TikTok"></td>
</tr>
<tr>
<td align="center">Guides for riders</td>
<td align="center">Videos from the workshop</td>
</tr>
</table>

## Visit or call

**Abdul Rehman Auto & Shock Specialist**<br>
Sultan Mehmood Road, Bijli Ghar, near Hascol petrol pump, Sukh Nehar stop, Shalimar Bagh, Lahore

WhatsApp and phone: [0314-4712975](https://wa.me/923144712975)

**Not sure which part you need?** [Send us a photo of the old one.](https://wa.me/923144712975)

---

## For developers

Built with Next.js 16, React 19, Tailwind CSS 4 and TypeScript. There is no backend: orders open in WhatsApp as a ready-written message. Pages are built in advance, with product, FAQ, article and local business schema, a sitemap, and `/llms.txt`, `/pricing.md` and `/agents.md` for AI assistants.

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build
```

### Where to change things

| To change | Edit |
| --- | --- |
| Live address, WhatsApp number, order email, shop name, address, TikTok | `src/lib/site.ts` |
| Google Search Console and Tag Manager codes | `src/lib/site.ts` |
| Products and prices | `src/lib/products.ts` |
| Product photos (4:5) | `public/parts/<name>.webp`, with the name in `images` in `src/lib/products.ts` (not needed when it is the slug) |
| Tuning prices | `src/lib/products.ts`, **and** the posters `public/tuning-*.webp` and `public/parts/*-tuning-poster.webp`, which have the prices drawn on them |
| Home page TikTok videos | `src/lib/videos.ts`, with a cover for each in `public/videos/<id>.webp` |
| Page text, FAQs | `src/lib/content.ts` |
| Text and SEO of the shop pages | `src/lib/collections.ts` |
| Verify page behind the silencer QR code (`/verify`, never change this address) | `src/app/verify/page.tsx`, box in `src/components/beat-box.tsx` |
| Sticker codes for `/verify` | `issuedCodes` in `src/lib/verify-code.mjs`, then `node scripts/make-verify-codes.mjs <folder outside the project> <first new number>`. Vercel needs `VERIFY_SECRET` (same as in `.env.local`, never change it) and `VERIFY_SHEET_URL` (the Google Sheet that remembers used codes) |
| Blog posts | `src/content/blog/` (steps are in `AGENTS.md`) |
| `robots.txt` | `src/app/robots.ts` |
| `/llms.txt`, `/pricing.md`, `/agents.md` | `src/app/<file name>/route.ts` (built from the product list) |

Products with `price: null` show "Price on WhatsApp". Replace null with the price in rupees. After any change to products, set `catalogUpdated` in the same file to that day.

### Images

- To replace a photo that is already live, save the new one under a **new name**. Vercel can keep showing the old picture for weeks when the name stays the same. For blog covers, raise `version` in `covers.json`.
- `node scripts/make-blog-covers.mjs` makes the blog covers from the product photos. Every post needs an entry in `src/content/blog/covers.json` first.
- `scripts/make-silencer-art.mjs` draws the silencer pictures used in the blog.
- `scripts/prepare-images.mjs` crops the original photos, turns the green mat charcoal and compresses them.
- The pictures in this file are in `docs/`. They are not used by the website.

### Going live

The project is ready for Vercel (`vercel.json`). The live address is `url` in `src/lib/site.ts`. Links, schema, the sitemap, `robots.txt` and `llms.txt` all follow it. In Vercel, `www.abmsmotorcycleparts.com` is the main domain and the address without `www` redirects to it. Keep `url` the same as the main domain.

---

<div align="center">

© 2026 ABMS. All rights reserved.

</div>
