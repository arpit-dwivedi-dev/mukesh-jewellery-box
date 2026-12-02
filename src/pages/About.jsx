import { Link } from 'react-router-dom'
import { ArrowRight, Award, ChevronRight, Gem, Handshake, Layers } from 'lucide-react'
import shelves from '../assets/img/shop-shelves.jpg'
import storefront from '../assets/img/storefront.jpg'
import storeInterior from '../assets/img/store-interior.jpg'
import { SectionTitle } from '../components/Brand'
import { BUSINESS } from '../data/business'
import { useSeo } from '../hooks/useSeo'

export default function About() {
  useSeo(
    'About Mukesh Jewellery Box – Jewellery Box Shop in Chowk, Lucknow Since 1998',
    'Mukesh Jewellery Box has served Chowk, Lucknow since 1998 with jewellery boxes, cases, trays and storage – for families, jewellers and retailers.',
  )
  const years = new Date().getFullYear() - BUSINESS.since
  return (
    <>
      <section className="page-hero">
        <img src={shelves} alt="" className="page-hero__img" />
        <div className="container page-hero__inner">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link> <ChevronRight size={14} /> <span>About</span>
          </nav>
          <h1>About Us</h1>
          <p>A Chowk institution for jewellery boxes since {BUSINESS.since}.</p>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div className="reveal">
            <SectionTitle eyebrow="Our story" title="Boxes worthy of the jewels they hold" center={false} />
            <div className="prose">
              <p>
                In the heart of Chowk — Lucknow’s old jewellery quarter — <strong>{BUSINESS.name}</strong> has been the
                go-to shop for jewellery boxes, cases, trays and storage since {BUSINESS.since}.
              </p>
              <p>
                Jewellers come to us for packaging that makes their pieces look their best. Families come for bridal
                bangle boxes, necklace boxes and trousseau storage. And everyone leaves with something that keeps their
                valuables organised, protected and beautifully presented.
              </p>
              <p>
                From a single velvet ring box to bulk orders with your shop’s logo, we serve retail and wholesale
                customers under one roof.
              </p>
            </div>
            <div className="stats">
              <div><strong>{years}+</strong><span>years in Chowk</span></div>
              <div><strong>7</strong><span>box categories</span></div>
              <div><strong>Retail</strong><span>& wholesale</span></div>
            </div>
          </div>
          <div className="about-photos reveal">
            <img src={storefront} alt="Mukesh Jewellery Box storefront in Chowk, Lucknow" loading="lazy" />
            <img src={storeInterior} alt="Inside the shop" loading="lazy" />
          </div>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container">
          <SectionTitle eyebrow="What we stand for" title="Why customers keep coming back" />
          <div className="feature-grid">
            {[
              { icon: Award, t: `Trusted since ${BUSINESS.since}`, s: 'Generations of Lucknow families and jewellers have shopped with us.' },
              { icon: Layers, t: 'Wide range of boxes', s: 'Ring, necklace, bangle, organiser, wooden, travel and custom.' },
              { icon: Gem, t: 'Premium quality', s: 'Rich velvet, sturdy builds and finishes that last.' },
              { icon: Handshake, t: 'Retail & wholesale', s: 'Fair prices whether you need one box or a thousand.' },
            ].map(({ icon: Icon, t, s }) => (
              <div key={t} className="feature reveal">
                <span className="feature__icon"><Icon size={24} strokeWidth={1.5} /></span>
                <h3>{t}</h3>
                <p>{s}</p>
              </div>
            ))}
          </div>
          <div className="center-cta reveal">
            <Link to="/contact" className="btn btn--primary btn--lg">
              Visit the store <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
