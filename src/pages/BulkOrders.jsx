import { useState } from 'react'
import { Link } from 'react-router-dom'
import { BadgeCheck, Building2, ChevronRight, Gift, Gem, Layers, Palette, Phone, Ruler, Stamp, Store } from 'lucide-react'
import shelves from '../assets/img/shop-shelves.jpg'
import catCustom from '../assets/img/cat-custom.jpg'
import black12 from '../assets/img/p-black-12.jpg'
import woodGlass from '../assets/img/p-wood-glass.jpg'
import catNecklace from '../assets/img/cat-necklace.jpg'
import { SectionTitle, WhatsAppIcon } from '../components/Brand'
import { BUSINESS, waLink } from '../data/business'
import { useSeo } from '../hooks/useSeo'

const AUDIENCES = [
  { icon: Gem, t: 'Jewellers & showrooms', s: 'Branded boxes your customers take home, in every size you sell.' },
  { icon: Store, t: 'Retailers & resellers', s: 'Wholesale rates on ring, necklace, bangle and organiser boxes.' },
  { icon: Gift, t: 'Weddings & return gifts', s: 'Elegant boxes for shagun, return gifts and trousseau packing.' },
  { icon: Building2, t: 'Corporate gifting', s: 'Premium presentation boxes with your company name.' },
]
const OPTIONS = [
  { icon: Stamp, t: 'Logo printing', s: 'Gold or silver foil on the lid or inside.' },
  { icon: Palette, t: 'Colours & materials', s: 'Velvet, leatherette, wood — maroon to navy to ivory.' },
  { icon: Ruler, t: 'Sizes & inserts', s: 'Ring, earring, pendant, set, bangle — or your own layout.' },
  { icon: Layers, t: 'Display boxes', s: 'Counter trays and glass-top boxes for showcases.' },
]
const STEPS = [
  ['Share your requirement', 'Box type, size, quantity and logo — on WhatsApp, call, or the form below.'],
  ['Sample & quote', 'We suggest the right box, show samples and share a clear quote.'],
  ['Production', 'Your boxes are made and checked for finish and fit.'],
  ['Pickup or delivery', 'Collect from our Chowk store or have them delivered.'],
]

export default function BulkOrders() {
  useSeo(
    'Bulk Jewellery Packaging Suppliers in Lucknow | Wholesale & Custom Boxes – Mukesh Jewellery Box',
    'Wholesale jewellery boxes in Chowk, Lucknow: custom logo boxes for jewellers, jewellery display boxes and wedding return-gift boxes in bulk. Get a quote on WhatsApp.',
  )
  const [f, setF] = useState({ name: '', business: '', phone: '', type: 'Ring boxes', qty: '', logo: 'Yes', notes: '' })
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    const msg =
      `Bulk enquiry – ${BUSINESS.name}\n\n` +
      `Name: ${f.name}\nBusiness: ${f.business || '-'}\nPhone: ${f.phone}\n` +
      `Box type: ${f.type}\nQuantity: ${f.qty}\nLogo printing: ${f.logo}\n` +
      (f.notes ? `Notes: ${f.notes}` : '')
    window.open(waLink(msg), '_blank', 'noopener')
  }

  return (
    <>
      <section className="page-hero page-hero--tall">
        <img src={shelves} alt="" className="page-hero__img" />
        <div className="container page-hero__inner">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link> <ChevronRight size={14} /> <span>Bulk & Custom</span>
          </nav>
          <span className="eyebrow eyebrow--gold">Wholesale · Custom · Display</span>
          <h1>Bulk jewellery packaging, from Chowk, Lucknow</h1>
          <p>Custom logo boxes for jewellers, display boxes for showrooms and return-gift boxes for weddings.</p>
          <div className="hero__cta">
            <a href="#quote" className="btn btn--gold btn--lg">Request a quote</a>
            <a href={BUSINESS.phoneHref} className="btn btn--outline-light btn--lg"><Phone size={18} /> Call now</a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionTitle eyebrow="Who we work with" title="Packaging for every kind of jewellery business" />
          <div className="feature-grid">
            {AUDIENCES.map(({ icon: Icon, t, s }) => (
              <div key={t} className="feature reveal">
                <span className="feature__icon"><Icon size={24} strokeWidth={1.5} /></span>
                <h3>{t}</h3>
                <p>{s}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container split">
          <div className="mosaic reveal">
            <img src={catCustom} alt="Custom maroon velvet box with gold lock" loading="lazy" />
            <img src={woodGlass} alt="Wooden glass-top display box" loading="lazy" />
            <img src={black12} alt="Black velvet 12-slot organiser" loading="lazy" />
            <img src={catNecklace} alt="Flat necklace box" loading="lazy" />
          </div>
          <div className="reveal">
            <SectionTitle eyebrow="Make it yours" title="Customisation options" center={false} />
            <div className="option-list">
              {OPTIONS.map(({ icon: Icon, t, s }) => (
                <div key={t} className="option">
                  <span className="option__icon"><Icon size={20} /></span>
                  <div>
                    <strong>{t}</strong>
                    <p>{s}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionTitle eyebrow="How it works" title="From enquiry to delivery" />
          <ol className="steps">
            {STEPS.map(([t, s], i) => (
              <li key={t} className="step reveal">
                <span className="step__n">{String(i + 1).padStart(2, '0')}</span>
                <h3>{t}</h3>
                <p>{s}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--maroon" id="quote">
        <div className="container split split--form">
          <div className="reveal">
            <SectionTitle light eyebrow="Get a quote" title="Tell us what you need" center={false} />
            <p className="on-dark">
              Fill this in and it opens WhatsApp with your details ready to send. Minimum quantities and pricing depend on
              the box and finish — we’ll guide you.
            </p>
            <ul className="ticks ticks--light">
              <li>Quick reply during shop hours (11 AM – 10 PM, closed Thursdays)</li>
              <li>Visit the store to see samples in person</li>
              <li>Retail and wholesale under one roof since {BUSINESS.since}</li>
            </ul>
          </div>
          <form className="form card reveal" onSubmit={submit}>
            <div className="form__row">
              <label>Your name *<input required value={f.name} onChange={set('name')} /></label>
              <label>Business / shop name<input value={f.business} onChange={set('business')} /></label>
            </div>
            <div className="form__row">
              <label>Phone *<input required type="tel" value={f.phone} onChange={set('phone')} /></label>
              <label>
                Approx. quantity *
                <input required value={f.qty} onChange={set('qty')} placeholder="e.g. 200" />
              </label>
            </div>
            <div className="form__row">
              <label>
                Box type
                <select value={f.type} onChange={set('type')}>
                  {['Ring boxes', 'Necklace / set boxes', 'Bangle boxes', 'Organisers', 'Display boxes', 'Wedding return-gift boxes', 'Mixed / not sure'].map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              </label>
              <label>
                Logo printing?
                <select value={f.logo} onChange={set('logo')}>
                  <option>Yes</option>
                  <option>No</option>
                  <option>Not sure</option>
                </select>
              </label>
            </div>
            <label>
              Anything else?
              <textarea rows="3" value={f.notes} onChange={set('notes')} placeholder="Colour, size, deadline…" />
            </label>
            <button className="btn btn--wa btn--lg btn--block" type="submit">
              <WhatsAppIcon size={20} /> Send enquiry on WhatsApp
            </button>
            <p className="form__note"><BadgeCheck size={14} /> Your details go only to {BUSINESS.name}.</p>
          </form>
        </div>
      </section>
    </>
  )
}
