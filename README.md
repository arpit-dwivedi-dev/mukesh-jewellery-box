# Mukesh Jewellery Box — Website (React + Vite)

Premium website for **Mukesh Jewellery Box**, Kamla Nehru Marg (above Kotak Mahindra Bank), Chowk, Lucknow – 226003.

## Run it

```bash
npm install
npm run dev        # local dev server → http://localhost:5173
npm run build      # production build + prerender → dist/  (deploy this folder)
npm run preview    # preview the production build
```

## SEO

- **Prerendered pages:** `npm run build` renders every route to its own HTML file (`scripts/prerender.mjs`), so search engines get the full content, title, description, canonical URL and structured data without running JavaScript. It also writes `404.html` and `sitemap.xml`.
- **Page titles, descriptions & schema** live in `src/seo/meta.js` (one place for every page). Category landing pages (`/ring-boxes`, `/bridal-bangle-boxes`, `/velvet-jewellery-boxes`, `/wooden-jewellery-boxes`, …) take their copy from `CATEGORIES` in `src/data/products.js`; FAQs are in `src/data/faqs.js`.
- **Keyword map:** local (“jewellery box shop in Chowk Lucknow”, “Mukesh Jewellery Box Lucknow”) → home, `/jewellery-box-shop-chowk-lucknow`, contact · product (“velvet jewellery box”, “bridal bangle box”, “wooden ornament storage”, “custom ring box”) → category & product pages · B2B (“bulk jewellery packaging suppliers Lucknow”, “wholesale jewellery boxes Chowk”, “wedding return-gift boxes”, “jewellery display boxes”) → `/bulk-orders`.
- **Structured data:** Store + WebSite (every page), Product, BreadcrumbList, ItemList and FAQPage where relevant.
- Adding a product or category: add it to `src/data/products.js` and rebuild — its page, meta, schema and sitemap entry are generated automatically.

`npm run build:single` makes one self-contained `dist-single/index.html` (hash URLs). Use it only for quick previews.

## Pages

| Route | Page | Target keywords (from the SEO plan) |
|---|---|---|
| `/` | Home: hero, categories, featured, wooden spotlight, bulk band, store + map, FAQ | jewellery box shop in Chowk Lucknow, Mukesh Jewellery Box Lucknow |
| `/collection` | Collection with category chips, search, material/colour/price filters, sort (`?category=ring`) | velvet jewellery box, bridal bangle box, custom ring box |
| `/product/:id` | Product detail: gallery, qty, add to cart, WhatsApp buy, specs tabs | wooden ornament storage, etc. |
| `/bulk-orders` | Wholesale / custom / display boxes + enquiry form | bulk jewellery packaging suppliers Lucknow, wedding return-gift boxes, jewellery display boxes |
| `/about` | Story since 1998 | — |
| `/contact` | Address, call, WhatsApp, live open/closed status, hours, map, message form | local intent |

## How ordering works

There is no payment gateway yet. The cart (saved in the browser) builds a pre-filled **WhatsApp order** to +91 94151 50970. The contact and bulk forms also open WhatsApp with the details filled in. To take online payments later, add Razorpay/Cashfree checkout in `src/components/CartDrawer.jsx`.

## Where to edit

- **Shop details** (phone, address, hours, map link, free-shipping limit): `src/data/business.js`
- **Products, prices, categories**: `src/data/products.js`. ⚠️ Prices, products and specs are **sample data from the design mockups**. Replace them with the real catalogue.
- **Images**: `src/assets/img/`. These are cut from the design mockups and are low-resolution. Replace them with real product photos (square, ≥ 1000px) and a real storefront photo.
- **Colours & fonts**: CSS variables at the top of `src/styles.css`
- **Hours logic** (Thursday closed, IST "Open now" badge): `src/utils/hours.js`

## Hosting on GitHub Pages

Live at **https://mukeshjewellerybox.com** (custom domain, HTTPS). Every push to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it. Repo **Settings → Pages**: Source = GitHub Actions, Custom domain = `mukeshjewellerybox.com`.

DNS (Spaceship, Spaceship nameservers): four `A` records on `@` → 185.199.108–111.153, four `AAAA` on `@` → 2606:50c0:8000–8003::153, `CNAME www` → `arpit-dwivedi-dev.github.io`, plus the `_github-pages-challenge-arpit-dwivedi-dev` TXT that keeps the domain verified on the GitHub account (don't delete it).

If you later move to another host, set `BASE_PATH` in the workflow to match the URL path.

Note: GitHub Pages' terms don't allow using it to run an online business, so treat this as a demo/preview link. For the real shop site, connect this repo to **Cloudflare Pages** (free, commercial use allowed): build command `npm run build`, output folder `dist`.

## Before going live

2. Hosting: on Netlify/Vercel, add an SPA rewrite so deep links work:
   - Netlify `public/_redirects`: `/*  /index.html  200`
   - Vercel `vercel.json`: `{ "rewrites": [{ "source": "/(.*)", "destination": "/" }] }`
3. Create or claim the **Google Business Profile** with the same name, address, phone and hours (this matters most for "jewellery box shop in Chowk Lucknow").
4. Optional: add `vite-plugin-prerender` or migrate to Next.js for prerendered HTML. This SPA sets titles and meta tags per page, but prerendering helps search engines further.
