// Single source of truth for every page's <title>, description, canonical URL and structured data.
// Used in the browser (on navigation) and at build time by scripts/prerender.mjs.
import { BUSINESS } from '../data/business'
import { CATEGORIES, PRODUCTS, getCategory, getCategoryBySlug, getProduct } from '../data/products'
import { BULK_FAQ, HOME_FAQ, LOCAL_FAQ } from '../data/faqs'

export const SITE_URL = 'https://mukeshjewellerybox.com'
export const LOCAL_PATH = '/jewellery-box-shop-chowk-lucknow'
const OG_IMAGE = `${SITE_URL}/og-image.jpg`
// Absolute URL for an imported asset (inlined data: URIs in the preview build fall back to the OG image)
const abs = (u) => (u.startsWith('data:') ? OG_IMAGE : u.startsWith('http') ? u : SITE_URL + u)
export const urlFor = (path) => (path === '/' ? `${SITE_URL}/` : SITE_URL + path)

const BUSINESS_ID = `${SITE_URL}/#store`

// Product snippet that fits Google's ~160-character limit, ending with price and place.
function productDescription(p) {
  const tail = ` ₹${p.price.toLocaleString('en-IN')} at Mukesh Jewellery Box, Chowk, Lucknow.`
  const room = 158 - tail.length
  const text = p.description.length <= room ? p.description : p.description.slice(0, room - 1).replace(/[\s,—–-]+\S*$/, '') + '…'
  return text + tail
}

const breadcrumbs = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name,
    item: urlFor(path),
  })),
})

const faqSchema = (faqs) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
})

const productSchema = (p) => ({
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: p.name,
  description: p.description,
  image: p.images.map(abs),
  sku: p.id,
  category: getCategory(p.category)?.name,
  material: p.material,
  color: p.color,
  brand: { '@type': 'Brand', name: BUSINESS.name },
  offers: {
    '@type': 'Offer',
    url: urlFor(`/product/${p.id}`),
    priceCurrency: 'INR',
    price: p.price,
    itemCondition: 'https://schema.org/NewCondition',
    seller: { '@id': BUSINESS_ID },
  },
})

const itemList = (products) => ({
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  itemListElement: products.map((p, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    url: urlFor(`/product/${p.id}`),
    name: p.name,
  })),
})

const STATIC = {
  '/': {
    title: 'Jewellery Box Shop in Chowk, Lucknow | Mukesh Jewellery Box',
    description:
      'Mukesh Jewellery Box, Chowk Lucknow: velvet jewellery boxes, bridal bangle boxes, wooden ornament storage, custom ring boxes & wholesale boxes since 1998.',
    jsonLd: [faqSchema(HOME_FAQ)],
  },
  '/collection': {
    title: 'All Jewellery Boxes | Mukesh Jewellery Box, Lucknow',
    description:
      'Every jewellery box at our Chowk, Lucknow shop: ring boxes, necklace boxes, bridal bangle boxes, velvet organisers, wooden boxes and travel cases.',
    jsonLd: [breadcrumbs([['Home', '/'], ['All Jewellery Boxes', '/collection']]), itemList(PRODUCTS)],
  },
  '/bulk-orders': {
    title: 'Bulk Jewellery Packaging Suppliers Lucknow | Mukesh Jewellery Box',
    description:
      'Bulk jewellery packaging suppliers in Lucknow: wholesale jewellery boxes in Chowk, custom logo boxes, wedding return-gift boxes and jewellery display boxes.',
    jsonLd: [breadcrumbs([['Home', '/'], ['Bulk & Wholesale', '/bulk-orders']]), faqSchema(BULK_FAQ)],
  },
  '/about': {
    title: 'About Mukesh Jewellery Box Lucknow – Chowk, Since 1998',
    description:
      'Mukesh Jewellery Box Lucknow has served Chowk since 1998 with jewellery boxes, cases, trays and packaging for families, jewellers and retailers.',
    jsonLd: [breadcrumbs([['Home', '/'], ['About', '/about']])],
  },
  '/contact': {
    title: 'Contact Mukesh Jewellery Box – Kamla Nehru Marg, Chowk, Lucknow',
    description:
      'Visit Mukesh Jewellery Box on Kamla Nehru Marg, above Kotak Mahindra Bank, Chowk, Lucknow 226003. Open 11 AM – 10 PM, closed Thursdays. Call +91 94151 50970.',
    jsonLd: [breadcrumbs([['Home', '/'], ['Contact', '/contact']])],
  },
  [LOCAL_PATH]: {
    title: 'Jewellery Box Shop in Chowk Lucknow – Directions & Timings',
    description:
      'Jewellery box shop in Chowk, Lucknow: Mukesh Jewellery Box, Kamla Nehru Marg, above Kotak Mahindra Bank. Retail & wholesale. Open daily except Thursday.',
    jsonLd: [breadcrumbs([['Home', '/'], ['Jewellery Box Shop in Chowk', LOCAL_PATH]]), faqSchema(LOCAL_FAQ)],
  },
}

const NOT_FOUND = {
  title: 'Page not found – Mukesh Jewellery Box',
  description: 'This page could not be found. Browse jewellery boxes from Mukesh Jewellery Box, Chowk, Lucknow.',
  noindex: true,
  jsonLd: [],
}

export function getMeta(pathname) {
  const path = pathname.replace(/\/+$/, '') || '/'
  let m = STATIC[path]
  if (!m) {
    const prod = path.startsWith('/product/') && getProduct(path.slice(9))
    const cat = !prod && getCategoryBySlug(path.slice(1))
    if (prod) {
      const c = getCategory(prod.category)
      m = {
        title: `${prod.name} | Mukesh Jewellery Box`,
        description: productDescription(prod),
        image: abs(prod.images[0]),
        jsonLd: [
          productSchema(prod),
          breadcrumbs([['Home', '/'], [c.name, `/${c.slug}`], [prod.name, `/product/${prod.id}`]]),
        ],
      }
    } else if (cat) {
      const list = PRODUCTS.filter((p) => p.category === cat.id)
      m = {
        title: cat.title,
        description: cat.description,
        image: abs(cat.image),
        jsonLd: [breadcrumbs([['Home', '/'], [cat.h1, `/${cat.slug}`]]), itemList(list)],
      }
    } else {
      return { ...NOT_FOUND, canonical: null }
    }
  }
  return { image: OG_IMAGE, ...m, canonical: urlFor(path) }
}

// Every URL that gets its own prerendered HTML file + sitemap entry.
export const ROUTES = [
  '/',
  '/collection',
  ...CATEGORIES.map((c) => `/${c.slug}`),
  ...PRODUCTS.map((p) => `/product/${p.id}`),
  '/bulk-orders',
  LOCAL_PATH,
  '/about',
  '/contact',
]
