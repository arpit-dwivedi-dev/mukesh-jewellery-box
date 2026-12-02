# Mukesh Jewellery Box — Website (React + Vite)

Premium website for **Mukesh Jewellery Box**, Kamla Nehru Marg (above Kotak Mahindra Bank), Chowk, Lucknow – 226003.

## Run it

```bash
npm install
npm run dev        # local dev server → http://localhost:5173
npm run build      # production build → dist/  (deploy this folder)
npm run preview    # preview the production build
```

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

## Hosting on GitHub Pages (demo)

Every push to `main` runs `.github/workflows/deploy.yml`, which builds the site with the repo name as base path and publishes it to `https://<username>.github.io/<repo-name>/`. In the repo: **Settings → Pages → Source: GitHub Actions**.

Note: GitHub Pages' terms don't allow using it to run an online business, so treat this as a demo/preview link. For the real shop site, connect this repo to **Cloudflare Pages** (free, commercial use allowed): build command `npm run build`, output folder `dist`.

## Before going live

1. Replace the domain `www.mukeshjewellerybox.com` in `index.html`, `public/robots.txt`, `public/sitemap.xml` with the real one.
2. Hosting: on Netlify/Vercel, add an SPA rewrite so deep links work:
   - Netlify `public/_redirects`: `/*  /index.html  200`
   - Vercel `vercel.json`: `{ "rewrites": [{ "source": "/(.*)", "destination": "/" }] }`
3. Create or claim the **Google Business Profile** with the same name, address, phone and hours (this matters most for "jewellery box shop in Chowk Lucknow").
4. Optional: add `vite-plugin-prerender` or migrate to Next.js for prerendered HTML. This SPA sets titles and meta tags per page, but prerendering helps search engines further.
