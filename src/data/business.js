// Single source of truth for shop details. Edit here and the whole site updates.
export const BUSINESS = {
  name: 'Mukesh Jewellery Box',
  tagline: 'Premium Jewellery Boxes & Packaging',
  since: 1998,
  phoneDisplay: '+91 94151 50970',
  phoneHref: 'tel:+919415150970',
  whatsappNumber: '919415150970',
  addressLines: ['Kamla Nehru Marg, above Kotak Mahindra Bank', 'Chowk, Lucknow', 'Uttar Pradesh – 226003'],
  addressShort: 'Chowk, Lucknow',
  mapsLink: 'https://maps.app.goo.gl/gXKg4S94AE8VPfzBA',
  mapsEmbed:
    'https://www.google.com/maps?q=' +
    encodeURIComponent('Mukesh Jewellery Box, Kamla Nehru Marg, Chowk, Lucknow, Uttar Pradesh 226003') +
    '&output=embed',
  // Shop hours (IST). Thursday is the weekly off.
  hours: { open: 11, close: 22, closedDay: 4 /* 0=Sun … 4=Thu */ },
  hoursText: 'Mon – Sun: 11:00 AM – 10:00 PM',
  closedText: 'Thursday: Closed',
  // Shown in the trust bar — change if your shipping terms differ.
  freeShippingAbove: 1999,
}

export const waLink = (text = '') =>
  `https://wa.me/${BUSINESS.whatsappNumber}${text ? `?text=${encodeURIComponent(text)}` : ''}`

export const formatINR = (n) => '₹' + n.toLocaleString('en-IN')
