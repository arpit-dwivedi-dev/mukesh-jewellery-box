import { Link } from 'react-router-dom'
import { ArrowRight, Award, Gem, Gift, MapPin, Package, Phone, ShieldCheck, Sparkles, Store, Truck } from 'lucide-react'
import heroImg from '../assets/img/hero.jpg'
import storefront from '../assets/img/storefront.jpg'
import storeInterior from '../assets/img/store-interior.jpg'
import { SectionTitle, WhatsAppIcon } from '../components/Brand'
import ProductCard from '../components/ProductCard'
import OpenStatus from '../components/OpenStatus'
import { HoursTable, MapCard } from '../components/StoreBlocks'
import { CATEGORIES, PRODUCTS, getProduct } from '../data/products'
import { BUSINESS, formatINR, waLink } from '../data/business'
import { useCart } from '../context/CartContext'
import { HOME_FAQ } from '../data/faqs'
import { LOCAL_PATH } from '../seo/meta'

export default function Home() {
  const { add } = useCart()
  const featured = PRODUCTS.filter((p) => p.featured && p.category !== 'wooden').slice(0, 5)
  const spotlight = getProduct('premium-wooden-jewellery-box')

  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="hero__pattern" aria-hidden="true" />
        <div className="container hero__inner">
          <div className="hero__copy">
            <h1 className="eyebrow eyebrow--gold hero__kicker">
              Jewellery box shop in Chowk, Lucknow · Since {BUSINESS.since}
            </h1>
            <p className="hero__title">
              Where every jewel <em>finds its home.</em>
            </p>
            <p className="hero__lead">
              Velvet jewellery boxes, bridal bangle boxes, wooden ornament storage and custom ring boxes — crafted to
              protect what matters. For your dresser, your shop counter, and every wedding in between.
            </p>
            <div className="hero__cta">
              <Link to="/collection" className="btn btn--gold btn--lg">
                Shop the collection <ArrowRight size={18} />
              </Link>
              <Link to="/bulk-orders" className="btn btn--outline-light btn--lg">
                Bulk & custom orders
              </Link>
            </div>
            <div className="hero__meta">
              <OpenStatus light />
            </div>
          </div>
          <div className="hero__visual">
            <div className="hero__frame">
              <img src={heroImg} alt="Maroon velvet jewellery boxes – ring, necklace and organiser boxes" />
            </div>
            <div className="hero__chip hero__chip--a">
              <Award size={18} />
              <span>
                <strong>{new Date().getFullYear() - BUSINESS.since}+ years</strong> in Chowk
              </span>
            </div>
            <div className="hero__chip hero__chip--b">
              <Sparkles size={18} />
              <span>
                <strong>Custom logo</strong> boxes for jewellers
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="trust">
        <div className="container trust__grid">
          {[
            { icon: Store, t: 'Retail & Wholesale', s: 'One box or a thousand' },
            { icon: Gem, t: 'Premium Finish', s: 'Velvet, wood & leatherette' },
            { icon: Package, t: 'Custom Branding', s: 'Your logo, size & colour' },
            { icon: Truck, t: 'Free Shipping', s: `On orders above ${formatINR(BUSINESS.freeShippingAbove)}` },
          ].map(({ icon: Icon, t, s }) => (
            <div key={t} className="trust__item">
              <span className="trust__icon"><Icon size={22} strokeWidth={1.6} /></span>
              <div>
                <strong>{t}</strong>
                <span>{s}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="section">
        <div className="container">
          <SectionTitle eyebrow="Shop by category" title="A box for every jewel" sub="From a single engagement ring to a full bridal trousseau." />
          <div className="cats">
            {[...CATEGORIES].sort((a, b) => (b.id === 'wooden') - (a.id === 'wooden')).map((c, i) => (
              <Link key={c.id} to={`/${c.slug}`} className={`cat reveal ${i === 0 ? 'cat--wide' : ''}`}>
                <img src={c.image} alt={`${c.h1.split(' – ')[0]} – Mukesh Jewellery Box, Lucknow`} loading="lazy" />
                <span className="cat__label">
                  <strong>{c.name}</strong>
                  <small>{c.blurb}</small>
                </span>
                <span className="cat__arrow"><ArrowRight size={16} /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED */}
      <section className="section section--tint">
        <div className="container">
          <div className="section-head">
            <SectionTitle eyebrow="Featured" title="Customer favourites" center={false} />
            <Link to="/collection" className="link-arrow reveal">
              View all <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid-products grid-products--5">
            {featured.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* SPOTLIGHT */}
      <section className="section">
        <div className="container spotlight">
          <div className="spotlight__media reveal">
            <img src={spotlight.images[0]} alt={spotlight.name} loading="lazy" />
            <span className="spotlight__tag">Signature piece</span>
          </div>
          <div className="spotlight__copy reveal">
            <span className="eyebrow">Wooden ornament storage</span>
            <h2>{spotlight.name}</h2>
            <p>{spotlight.description}</p>
            <ul className="ticks">
              <li>Ring rolls + multiple velvet-lined sections</li>
              <li>25 × 18 × 9 cm — fits a full everyday collection</li>
              <li>Metal lock, hand-finished wooden body</li>
            </ul>
            <div className="spotlight__buy">
              <span className="price price--lg">
                {formatINR(spotlight.price)} <s>{formatINR(spotlight.mrp)}</s>
              </span>
              <button className="btn btn--primary" onClick={() => add(spotlight.id)}>
                Add to cart
              </button>
              <Link to={`/product/${spotlight.id}`} className="link-arrow">
                Details <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* BULK BAND */}
      <section className="bulk-band">
        <div className="container bulk-band__inner">
          <div className="bulk-band__copy reveal">
            <span className="eyebrow eyebrow--gold">Wholesale jewellery boxes in Chowk</span>
            <h2>Bulk jewellery packaging, made in your name.</h2>
            <p>
              Jewellery display boxes for your counter, custom logo boxes for your customers, and wedding return-gift
              boxes — from Lucknow’s trusted bulk jewellery packaging suppliers, in the quantities, colours and sizes you need.
            </p>
            <div className="bulk-band__points">
              <span><Package size={18} /> Logo printing & foil</span>
              <span><Gift size={18} /> Wedding return gifts</span>
              <span><ShieldCheck size={18} /> Consistent quality</span>
            </div>
            <div className="hero__cta">
              <Link to="/bulk-orders" className="btn btn--gold">
                Get a bulk quote <ArrowRight size={18} />
              </Link>
              <a
                className="btn btn--outline-light"
                href={waLink('Hello, I want a quote for bulk jewellery boxes.')}
                target="_blank"
                rel="noreferrer"
              >
                <WhatsAppIcon size={18} /> WhatsApp us
              </a>
            </div>
          </div>
          <div className="bulk-band__media reveal">
            <img src={storeInterior} alt="Jewellery boxes on display inside the Mukesh Jewellery Box shop" loading="lazy" />
          </div>
        </div>
      </section>

      {/* VISIT */}
      <section className="section">
        <div className="container">
          <SectionTitle
            eyebrow="Visit our store"
            title="Jewellery box shop in Chowk, Lucknow"
            sub="See, touch and choose in person — our full range is on display at the shop on Kamla Nehru Marg."
          />
          <div className="visit">
            <div className="visit__left">
            <div className="visit__photo reveal">
              <img src={storefront} alt="Mukesh Jewellery Box storefront, Chowk, Lucknow" loading="lazy" />
            </div>
            <div className="visit__info reveal">
              <div className="visit__addr">
                <MapPin size={20} />
                <address>
                  <strong>{BUSINESS.name}</strong>
                  {BUSINESS.addressLines.map((l) => (
                    <span key={l}>{l}</span>
                  ))}
                </address>
              </div>
              <OpenStatus />
              <HoursTable />
              <div className="visit__btns">
                <a href={BUSINESS.phoneHref} className="btn btn--primary">
                  <Phone size={18} /> {BUSINESS.phoneDisplay}
                </a>
                <Link to={LOCAL_PATH} className="btn btn--ghost">
                  How to reach <ArrowRight size={16} />
                </Link>
              </div>
            </div>
            </div>
            <div className="visit__map reveal">
              <MapCard />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section section--tint">
        <div className="container container--narrow">
          <SectionTitle eyebrow="Good to know" title="Frequently asked questions" />
          <div className="faq">
            {HOME_FAQ.map((f) => (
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
