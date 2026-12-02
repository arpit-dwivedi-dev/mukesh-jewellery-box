import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight, Clock, MapPin, Phone } from 'lucide-react'
import shelves from '../assets/img/shop-shelves.jpg'
import { WhatsAppIcon } from '../components/Brand'
import OpenStatus from '../components/OpenStatus'
import { HoursTable, MapCard } from '../components/StoreBlocks'
import { BUSINESS, waLink } from '../data/business'
import { useSeo } from '../hooks/useSeo'

export default function Contact() {
  useSeo(
    'Contact Mukesh Jewellery Box – Kamla Nehru Marg, Chowk, Lucknow',
    'Visit Mukesh Jewellery Box on Kamla Nehru Marg, above Kotak Mahindra Bank, Chowk, Lucknow 226003. Open 11 AM – 10 PM, closed Thursdays. Call +91 94151 50970.',
  )
  const [f, setF] = useState({ name: '', phone: '', subject: '', message: '' })
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const submit = (e) => {
    e.preventDefault()
    const msg = `Hello ${BUSINESS.name},\n\nName: ${f.name}\nPhone: ${f.phone}${f.subject ? `\nSubject: ${f.subject}` : ''}\n\n${f.message}`
    window.open(waLink(msg), '_blank', 'noopener')
  }

  return (
    <>
      <section className="page-hero">
        <img src={shelves} alt="" className="page-hero__img" />
        <div className="container page-hero__inner">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link> <ChevronRight size={14} /> <span>Contact</span>
          </nav>
          <h1>Contact & Directions</h1>
          <p>Drop by the shop, call, or message us on WhatsApp.</p>
        </div>
      </section>

      <section className="section">
        <div className="container contact">
          <div className="contact__cards">
            <a href={BUSINESS.mapsLink} target="_blank" rel="noreferrer" className="ccard reveal">
              <span className="ccard__icon"><MapPin size={22} /></span>
              <div>
                <h3>Visit our store</h3>
                <address>
                  {BUSINESS.addressLines.map((l) => (
                    <span key={l}>{l}</span>
                  ))}
                </address>
                <span className="link-arrow">Open in Google Maps →</span>
              </div>
            </a>
            <a href={BUSINESS.phoneHref} className="ccard reveal">
              <span className="ccard__icon"><Phone size={22} /></span>
              <div>
                <h3>Call us</h3>
                <p className="ccard__big">{BUSINESS.phoneDisplay}</p>
                <span className="link-arrow">Tap to call →</span>
              </div>
            </a>
            <a href={waLink('Hello Mukesh Jewellery Box, I have an enquiry.')} target="_blank" rel="noreferrer" className="ccard ccard--wide reveal">
              <span className="ccard__icon ccard__icon--wa"><WhatsAppIcon size={22} /></span>
              <div>
                <h3>WhatsApp</h3>
                <p>Photos, prices and orders — chat with us directly.</p>
                <span className="link-arrow">Start chat →</span>
              </div>
            </a>
            <div className="ccard ccard--hours reveal">
              <span className="ccard__icon"><Clock size={22} /></span>
              <div className="ccard__grow">
                <h3>Business hours</h3>
                <OpenStatus />
                <HoursTable />
              </div>
            </div>
          </div>

          <div className="contact__right">
            <form className="form card reveal" onSubmit={submit}>
              <h2>Send us a message</h2>
              <p className="form__sub">Your message opens in WhatsApp, ready to send.</p>
              <div className="form__row">
                <label>Your name *<input required value={f.name} onChange={set('name')} /></label>
                <label>Phone *<input required type="tel" value={f.phone} onChange={set('phone')} /></label>
              </div>
              <label>Subject<input value={f.subject} onChange={set('subject')} /></label>
              <label>
                Message *
                <textarea required rows="4" value={f.message} onChange={set('message')} />
              </label>
              <button className="btn btn--primary btn--lg btn--block" type="submit">
                <WhatsAppIcon size={18} /> Send message
              </button>
            </form>
            <div className="reveal">
              <MapCard />
              <p className="landmark">
                <MapPin size={15} /> <span>Landmark: <strong>above Kotak Mahindra Bank</strong>, Kamla Nehru Marg, Chowk</span>
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
