import { Link } from 'react-router-dom'
import { ArrowRight, ChevronRight, Clock, MapPin, Navigation, Phone, Store } from 'lucide-react'
import storefront from '../assets/img/storefront.jpg'
import storeInterior from '../assets/img/store-interior.jpg'
import { SectionTitle, WhatsAppIcon } from '../components/Brand'
import OpenStatus from '../components/OpenStatus'
import { HoursTable, MapCard } from '../components/StoreBlocks'
import { BUSINESS, waLink } from '../data/business'
import { CATEGORIES } from '../data/products'
import { LOCAL_FAQ } from '../data/faqs'

// Local landing page for "jewellery box shop in Chowk Lucknow" / "Mukesh Jewellery Box Lucknow" searches.
export default function LocalShop() {
  return (
    <>
      <section className="page-hero page-hero--tall">
        <img src={storefront} alt="" className="page-hero__img" />
        <div className="container page-hero__inner">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link> <ChevronRight size={14} /> <span>Jewellery Box Shop in Chowk</span>
          </nav>
          <span className="eyebrow eyebrow--gold">Mukesh Jewellery Box Lucknow · Since {BUSINESS.since}</span>
          <h1>Jewellery Box Shop in Chowk, Lucknow</h1>
          <p>
            Velvet, wooden, bridal and custom jewellery boxes under one roof — on Kamla Nehru Marg, above Kotak Mahindra
            Bank.
          </p>
          <div className="hero__cta">
            <a href={BUSINESS.mapsLink} target="_blank" rel="noreferrer" className="btn btn--gold btn--lg">
              <Navigation size={18} /> Get directions
            </a>
            <a href={BUSINESS.phoneHref} className="btn btn--outline-light btn--lg">
              <Phone size={18} /> {BUSINESS.phoneDisplay}
            </a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container local">
          <div className="local__info reveal">
            <SectionTitle eyebrow="Find us" title="Address & landmark" center={false} />
            <div className="local__card">
              <MapPin size={22} />
              <address>
                <strong>{BUSINESS.name}</strong>
                {BUSINESS.addressLines.map((l) => (
                  <span key={l}>{l}</span>
                ))}
              </address>
            </div>
            <p className="local__note">
              <strong>Landmark:</strong> the shop is directly above <strong>Kotak Mahindra Bank</strong> on Kamla Nehru
              Marg, Chowk. Open Google Maps with the button below for turn-by-turn directions.
            </p>
            <div className="local__card">
              <Clock size={22} />
              <div className="local__hours">
                <strong>Shop timings</strong>
                <OpenStatus />
                <HoursTable />
              </div>
            </div>
            <div className="visit__btns">
              <a href={BUSINESS.mapsLink} target="_blank" rel="noreferrer" className="btn btn--primary">
                <Navigation size={18} /> Open in Google Maps
              </a>
              <a href={waLink('Hello Mukesh Jewellery Box, I want to visit the shop.')} target="_blank" rel="noreferrer" className="btn btn--ghost">
                <WhatsAppIcon size={18} /> WhatsApp
              </a>
            </div>
          </div>
          <div className="local__map reveal">
            <MapCard />
          </div>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container split">
          <div className="reveal">
            <SectionTitle eyebrow="Inside the shop" title="What you’ll find at our Chowk store" center={false} />
            <div className="prose">
              <p>
                Since {BUSINESS.since}, Mukesh Jewellery Box has been the place in Chowk where families pick out bridal
                bangle boxes before a wedding, where couples choose a velvet ring box for an engagement, and where jewellers
                stock up on packaging for their counters.
              </p>
              <p>
                Everything is on display, so you can open the boxes, feel the velvet and compare sizes before you buy.
              </p>
            </div>
            <ul className="local__cats">
              {CATEGORIES.map((c) => (
                <li key={c.id}>
                  <Link to={`/${c.slug}`}>
                    {c.h1.split(' – ')[0]} <ArrowRight size={15} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="about-photos reveal">
            <img src={storeInterior} alt="Jewellery boxes on display inside Mukesh Jewellery Box, Chowk, Lucknow" loading="lazy" />
            <img src={storefront} alt="Mukesh Jewellery Box shop front on Kamla Nehru Marg, Chowk" loading="lazy" />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="local__b2b reveal">
            <Store size={30} strokeWidth={1.5} />
            <div>
              <h2>Wholesale jewellery boxes for Chowk jewellers</h2>
              <p>
                Running a jewellery shop in Chowk or anywhere in Lucknow? Buy wholesale jewellery boxes, custom logo boxes
                and jewellery display boxes directly from our store.
              </p>
            </div>
            <Link to="/bulk-orders" className="btn btn--gold">
              Bulk & wholesale <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container container--narrow">
          <SectionTitle eyebrow="Visiting us" title="Good to know before you come" />
          <div className="faq">
            {LOCAL_FAQ.map((f) => (
              <details key={f.q} className="faq__item reveal">
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
