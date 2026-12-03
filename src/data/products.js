import ringVelvet from '../assets/img/p-ring-velvet.jpg'
import necklaceCase from '../assets/img/p-necklace-case.jpg'
import bangleDouble from '../assets/img/p-bangle-double.jpg'
import travelCompact from '../assets/img/p-travel-compact.jpg'
import woodGlass from '../assets/img/p-wood-glass.jpg'
import pinkLarge from '../assets/img/p-pink-large.jpg'
import black12 from '../assets/img/p-black-12.jpg'
import creamClassic from '../assets/img/p-cream-classic.jpg'
import royalNecklace from '../assets/img/p-royal-necklace.jpg'
import greenTravel from '../assets/img/p-green-travel.jpg'
import rollTravel from '../assets/img/p-roll-travel.jpg'
import wood9 from '../assets/img/p-wood-9slot.jpg'
import woodMain from '../assets/img/wood-main.jpg'
import woodClosed from '../assets/img/wood-closed.jpg'
import woodOpen2 from '../assets/img/wood-open2.jpg'
import woodDetail from '../assets/img/wood-detail.jpg'
import catRing from '../assets/img/cat-ring.jpg'
import catNecklace from '../assets/img/cat-necklace.jpg'
import catBangle from '../assets/img/cat-bangle.jpg'
import catOrganizer from '../assets/img/cat-organizer.jpg'
import catCustom from '../assets/img/cat-custom.jpg'

// Each category is also an SEO landing page at /<slug> (see src/seo/meta.js).
export const CATEGORIES = [
  {
    id: 'ring',
    slug: 'ring-boxes',
    name: 'Ring Boxes',
    blurb: 'Single, couple & custom ring boxes',
    image: catRing,
    h1: 'Ring Boxes & Custom Ring Boxes',
    title: 'Ring Boxes & Custom Ring Boxes, Lucknow | Mukesh Jewellery Box',
    description:
      'Velvet ring boxes for engagements and gifting, plus custom ring boxes with your shop logo. Retail & wholesale from Chowk, Lucknow.',
    intro:
      'From a single engagement ring to couple rings and full ring collections — our velvet ring boxes keep every ring upright and safe. Jewellers order them as custom ring boxes with their shop name or logo foil-printed on the lid.',
  },
  {
    id: 'necklace',
    slug: 'necklace-boxes',
    name: 'Necklace Boxes',
    blurb: 'Sets, chains & bridal necklaces',
    image: catNecklace,
    h1: 'Necklace Boxes – Velvet & Bridal',
    title: 'Velvet & Bridal Necklace Boxes | Mukesh Jewellery Box',
    description:
      'Velvet necklace boxes for chains, sets and heavy bridal necklaces. Flat, long and royal styles in Chowk, Lucknow — retail and wholesale.',
    intro:
      'Flat boxes for heavy bridal sets, slim cases for chains and long necklaces, and rich velvet finishes that make gold and diamonds stand out — for your own collection or your showroom counter.',
  },
  {
    id: 'bangle',
    slug: 'bridal-bangle-boxes',
    name: 'Bangle Boxes',
    blurb: 'Roll boxes for bridal bangles',
    image: catBangle,
    h1: 'Bridal Bangle Boxes',
    title: 'Bridal Bangle Boxes – Velvet Roll Boxes | Mukesh Jewellery Box',
    description:
      'Bridal bangle boxes with velvet rolls that keep bangles and kadas upright and scratch-free. Single and double roll, from Chowk, Lucknow.',
    intro:
      'A bridal bangle box keeps every bangle and kada on a soft velvet roll — no scratches, no tangles, easy to carry to the wedding. Choose a single roll for everyday sets or a double roll for a full bridal trousseau.',
  },
  {
    id: 'organizer',
    slug: 'velvet-jewellery-boxes',
    name: 'Velvet Jewellery Boxes',
    blurb: 'Multi-compartment velvet storage',
    image: catOrganizer,
    h1: 'Velvet Jewellery Boxes & Organisers',
    title: 'Velvet Jewellery Boxes & Organisers | Mukesh Jewellery Box',
    description:
      'Velvet jewellery boxes with multiple compartments for rings, earrings and chains. Maroon, black, blush and ivory finishes. Shop in Chowk, Lucknow.',
    intro:
      'Soft velvet, neat compartments and a lid that closes firmly — a velvet jewellery box keeps your everyday pieces sorted and dust-free. Pick a 12-slot organiser for earrings and rings, or a large box for a growing collection.',
  },
  {
    id: 'wooden',
    slug: 'wooden-jewellery-boxes',
    name: 'Wooden Jewellery Boxes',
    blurb: 'Wooden ornament storage',
    image: woodMain,
    h1: 'Wooden Jewellery Boxes – Wooden Ornament Storage',
    title: 'Wooden Ornament Storage & Jewellery Boxes | Mukesh Jewellery Box',
    description:
      'Hand-finished wooden jewellery boxes and wooden ornament storage with velvet-lined compartments, ring rolls and glass tops. Chowk, Lucknow.',
    intro:
      'Wooden ornament storage that lasts for years: hand-finished wooden boxes with velvet-lined compartments, ring rolls and glass-top lids. A lasting gift for weddings and anniversaries.',
  },
  {
    id: 'travel',
    slug: 'travel-jewellery-cases',
    name: 'Travel Cases',
    blurb: 'Zip cases for jewellery on the go',
    image: travelCompact,
    h1: 'Travel Jewellery Cases',
    title: 'Travel Jewellery Cases & Organisers | Mukesh Jewellery Box',
    description:
      'Compact zip-around travel jewellery cases with ring rolls, earring slots and necklace hooks. Shop in Chowk, Lucknow.',
    intro:
      'Zip-around cases with ring rolls, earring panels and necklace hooks — so your jewellery travels safely to weddings, trips and functions.',
  },
  {
    id: 'custom',
    slug: 'custom-jewellery-boxes',
    name: 'Custom Boxes',
    blurb: 'Your logo, size & colour',
    image: catCustom,
    h1: 'Custom Jewellery Boxes with Your Logo',
    title: 'Custom Jewellery Boxes with Logo | Mukesh Jewellery Box',
    description:
      'Custom jewellery boxes with your logo, size and colour for jewellers, retailers and weddings. Bulk orders from Chowk, Lucknow.',
    intro:
      'Your shop name in gold foil, your colours, your sizes. We make custom jewellery boxes, custom ring boxes and display boxes in bulk for jewellers, retailers and wedding gifting.',
  },
]

export const MATERIALS = ['Velvet', 'Wood', 'Leatherette', 'Fabric']
export const COLORS = [
  { id: 'Maroon', hex: '#7A1730' },
  { id: 'Brown', hex: '#7B4A2A' },
  { id: 'Black', hex: '#1E1B1B' },
  { id: 'Cream', hex: '#E9DFCF' },
  { id: 'Pink', hex: '#E7A9B2' },
  { id: 'Blue', hex: '#1F3B8F' },
  { id: 'Green', hex: '#1C4D40' },
]

// NOTE: products, prices and specs are sample data taken from the design mockups.
// Replace them with the real catalogue before going live.
export const PRODUCTS = [
  {
    id: 'premium-wooden-jewellery-box',
    name: 'Premium Wooden Jewellery Box with Compartments',
    category: 'wooden',
    material: 'Wood',
    color: 'Brown',
    price: 2499,
    mrp: 3199,
    images: [woodMain, woodClosed, woodOpen2, woodDetail],
    badge: 'Bestseller',
    featured: true,
    description:
      'A hand-finished wooden jewellery box with ring rolls and multiple velvet-lined compartments — wooden ornament storage that keeps rings, earrings and chains organised, safe and dust-free. A lasting gift for weddings and anniversaries.',
    specs: {
      Material: 'High-quality wood',
      'Outer size': '25 × 18 × 9 cm (L × W × H)',
      Compartments: 'Ring rolls + multiple sections',
      Lining: 'Soft velvet',
      Closure: 'Metal lock',
      Weight: 'Approx. 750 g',
    },
  },
  {
    id: 'classic-velvet-ring-box',
    name: 'Classic Velvet Ring Box',
    category: 'ring',
    material: 'Velvet',
    color: 'Maroon',
    price: 299,
    images: [ringVelvet],
    featured: true,
    description:
      'A rounded maroon velvet ring box with a cushioned slot — made for engagements, proposals and gifting. Available as a custom ring box with your logo for bulk orders.',
    specs: { Material: 'Velvet', Insert: 'Single ring slot', Use: 'Engagement & gifting' },
  },
  {
    id: 'multi-ring-velvet-box',
    name: 'Multi-Ring Velvet Box',
    category: 'ring',
    material: 'Velvet',
    color: 'Maroon',
    price: 449,
    images: [catRing],
    description:
      'Velvet ring box with ring rolls that hold several rings neatly — ideal for couple rings, a small collection or a jeweller’s counter.',
    specs: { Material: 'Velvet', Insert: 'Ring rolls', Use: 'Storage & display' },
  },
  {
    id: 'premium-necklace-case',
    name: 'Premium Necklace Case',
    category: 'necklace',
    material: 'Velvet',
    color: 'Maroon',
    price: 899,
    images: [necklaceCase],
    description: 'Slim, long velvet case for chains and long necklaces, with a brass clasp and a soft cream interior.',
    specs: { Material: 'Velvet', Lining: 'Cream suede-touch', Closure: 'Brass clasp' },
  },
  {
    id: 'flat-necklace-box',
    name: 'Flat Bridal Necklace Box',
    category: 'necklace',
    material: 'Velvet',
    color: 'Maroon',
    price: 799,
    images: [catNecklace],
    featured: true,
    description: 'A wide, flat velvet box sized for bridal necklace sets — keeps heavy sets flat and protected.',
    specs: { Material: 'Velvet', Use: 'Bridal & heavy sets', Finish: 'Rich maroon' },
  },
  {
    id: 'royal-necklace-box',
    name: 'Royal Blue Necklace Box',
    category: 'necklace',
    material: 'Velvet',
    color: 'Blue',
    price: 1099,
    images: [royalNecklace],
    description: 'A royal-blue velvet necklace box with a dark insert that makes gold and diamonds stand out.',
    specs: { Material: 'Velvet', Insert: 'Necklace + earring hooks', Finish: 'Royal blue' },
  },
  {
    id: 'bangle-box-roll',
    name: 'Velvet Bangle Box with Roll',
    category: 'bangle',
    material: 'Velvet',
    color: 'Maroon',
    price: 649,
    images: [catBangle],
    featured: true,
    description: 'A velvet bridal bangle box with a single roll that keeps bangles upright and scratch-free.',
    specs: { Material: 'Velvet', Insert: 'Single bangle roll', Use: 'Bridal bangles' },
  },
  {
    id: 'bangle-box-double-roll',
    name: 'Bridal Bangle Box – Double Roll',
    category: 'bangle',
    material: 'Velvet',
    color: 'Maroon',
    price: 1199,
    images: [bangleDouble],
    description: 'Two velvet rolls in one deep bridal bangle box — room for a full bridal set of bangles and kadas.',
    specs: { Material: 'Velvet', Insert: 'Two bangle rolls', Use: 'Bridal sets' },
  },
  {
    id: 'multi-compartment-organizer',
    name: 'Velvet Jewellery Box – 12 Compartments',
    category: 'organizer',
    material: 'Velvet',
    color: 'Maroon',
    price: 999,
    images: [catOrganizer],
    featured: true,
    description: 'A velvet jewellery box with twelve neat sections for earrings, rings and small pieces — your everyday jewellery, sorted.',
    specs: { Material: 'Velvet', Compartments: '12', Lining: 'Cream' },
  },
  {
    id: 'large-velvet-jewellery-box-pink',
    name: 'Large Velvet Jewellery Box – Blush',
    category: 'organizer',
    material: 'Velvet',
    color: 'Pink',
    price: 1799,
    images: [pinkLarge],
    description: 'A soft blush-pink velvet box with a roomy tray of compartments. A favourite for gifting.',
    specs: { Material: 'Velvet', Compartments: 'Multiple', Finish: 'Blush pink' },
  },
  {
    id: 'premium-organizer-12-slot',
    name: 'Premium 12-Slot Organiser – Black',
    category: 'organizer',
    material: 'Velvet',
    color: 'Black',
    price: 1999,
    images: [black12],
    description: 'Matte black velvet with twelve slots and a brass catch. Also works well for counter display.',
    specs: { Material: 'Velvet', Compartments: '12', Closure: 'Brass catch' },
  },
  {
    id: 'classic-storage-box-cream',
    name: 'Classic Storage Box – Ivory',
    category: 'organizer',
    material: 'Leatherette',
    color: 'Cream',
    price: 1299,
    images: [creamClassic],
    description: 'Textured ivory leatherette box with a gold-tone lock — understated and elegant on any dresser.',
    specs: { Material: 'Leatherette', Closure: 'Gold-tone lock', Finish: 'Ivory' },
  },
  {
    id: 'lock-top-storage-box',
    name: 'Custom Logo Jewellery Box – Lock Top',
    category: 'custom',
    material: 'Velvet',
    color: 'Maroon',
    price: 1299,
    images: [catCustom],
    featured: true,
    description: 'A sturdy maroon velvet jewellery box with a gold lock — made with your shop logo, colour and size for bulk orders.',
    specs: { Material: 'Velvet', Closure: 'Gold lock', Customisable: 'Logo, size & colour' },
  },
  {
    id: 'wooden-glass-top-organizer',
    name: 'Wooden Glass-Top Organiser',
    category: 'wooden',
    material: 'Wood',
    color: 'Brown',
    price: 2499,
    images: [woodGlass],
    description: 'Glass-top wooden display box with eight velvet sections — wooden ornament storage that shows your collection at a glance. Also used as a jewellery display box on shop counters.',
    specs: { Material: 'Wood + glass', Compartments: '8', Lining: 'Velvet' },
  },
  {
    id: 'wooden-jewellery-box-9-slot',
    name: 'Wooden Jewellery Box – 9 Slot',
    category: 'wooden',
    material: 'Wood',
    color: 'Brown',
    price: 2799,
    images: [wood9],
    description: 'Walnut-finish wooden jewellery box with a glass lid and nine sections — wooden ornament storage for watches, bangles and sets.',
    specs: { Material: 'Wood + glass', Compartments: '9', Finish: 'Walnut' },
  },
  {
    id: 'travel-jewellery-case-compact',
    name: 'Compact Travel Jewellery Case',
    category: 'travel',
    material: 'Fabric',
    color: 'Blue',
    price: 699,
    images: [travelCompact],
    description: 'Zip-around navy travel case with ring rolls, earring slots and a mirror-friendly lid.',
    specs: { Material: 'Fabric', Closure: 'Zip', Use: 'Travel' },
  },
  {
    id: 'travel-organiser-multi-slot',
    name: 'Travel Organiser – Multi Slot',
    category: 'travel',
    material: 'Velvet',
    color: 'Green',
    price: 899,
    images: [greenTravel],
    description: 'Emerald velvet zip organiser with hooks for necklaces and a tray of compartments.',
    specs: { Material: 'Velvet', Closure: 'Zip', Use: 'Travel' },
  },
  {
    id: 'roll-travel-case-premium',
    name: 'Premium Roll Travel Case',
    category: 'travel',
    material: 'Velvet',
    color: 'Maroon',
    price: 1499,
    images: [rollTravel],
    description: 'Maroon velvet travel case with a press-stud flap, earring panel and sectioned tray.',
    specs: { Material: 'Velvet', Closure: 'Zip + stud', Use: 'Travel' },
  },
]

export const getProduct = (id) => PRODUCTS.find((p) => p.id === id)
export const getCategory = (id) => CATEGORIES.find((c) => c.id === id)
export const getCategoryBySlug = (slug) => CATEGORIES.find((c) => c.slug === slug)
export const categoryPath = (id) => '/' + (getCategory(id)?.slug || 'collection')
