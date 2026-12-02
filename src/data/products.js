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

export const CATEGORIES = [
  { id: 'ring', name: 'Ring Boxes', blurb: 'Single & multi-ring velvet boxes', image: catRing },
  { id: 'necklace', name: 'Necklace Boxes', blurb: 'Sets, chains & bridal necklaces', image: catNecklace },
  { id: 'bangle', name: 'Bangle Boxes', blurb: 'Roll boxes for bridal bangles', image: catBangle },
  { id: 'organizer', name: 'Organisers', blurb: 'Multi-compartment storage', image: catOrganizer },
  { id: 'wooden', name: 'Wooden Boxes', blurb: 'Hand-finished wooden storage', image: woodMain },
  { id: 'travel', name: 'Travel Cases', blurb: 'Zip cases for jewellery on the go', image: travelCompact },
  { id: 'custom', name: 'Custom Boxes', blurb: 'Your logo, size & colour', image: catCustom },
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
      'A hand-finished wooden jewellery box with ring rolls and multiple velvet-lined compartments — keeps rings, earrings and chains organised, safe and dust-free. A lasting gift for weddings and anniversaries.',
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
    description: 'A rounded maroon velvet ring box with a cushioned slot — made for engagements, proposals and gifting.',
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
    description: 'Velvet box with ring rolls that hold several rings neatly — ideal for couple rings or a small collection.',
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
    name: 'Bangle Box with Roll',
    category: 'bangle',
    material: 'Velvet',
    color: 'Maroon',
    price: 649,
    images: [catBangle],
    featured: true,
    description: 'Velvet roll box that keeps bangles upright and scratch-free. A classic for bridal bangles.',
    specs: { Material: 'Velvet', Insert: 'Single bangle roll', Use: 'Bridal bangles' },
  },
  {
    id: 'bangle-box-double-roll',
    name: 'Double-Roll Bangle Box',
    category: 'bangle',
    material: 'Velvet',
    color: 'Maroon',
    price: 1199,
    images: [bangleDouble],
    description: 'Two velvet rolls in one deep box for a full bridal set of bangles and kadas.',
    specs: { Material: 'Velvet', Insert: 'Two bangle rolls', Use: 'Bridal sets' },
  },
  {
    id: 'multi-compartment-organizer',
    name: 'Multi-Compartment Organiser',
    category: 'organizer',
    material: 'Velvet',
    color: 'Maroon',
    price: 999,
    images: [catOrganizer],
    featured: true,
    description: 'Twelve neat sections for earrings, rings and small pieces — your everyday jewellery, sorted.',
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
    name: 'Lock-Top Jewellery Storage Box',
    category: 'custom',
    material: 'Velvet',
    color: 'Maroon',
    price: 1299,
    images: [catCustom],
    featured: true,
    description: 'A sturdy maroon velvet storage box with a gold lock — available with your shop logo for bulk orders.',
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
    description: 'Glass-top wooden display box with eight velvet sections — see your collection at a glance.',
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
    description: 'Walnut-finish wooden box with a glass lid and nine sections. Good for watches, bangles and sets.',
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
