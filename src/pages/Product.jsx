import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ChevronRight, Gift, Minus, Phone, Plus, ShieldCheck, ShoppingBag, Store, Truck } from 'lucide-react'
import { WhatsAppIcon, SectionTitle } from '../components/Brand'
import ProductCard from '../components/ProductCard'
import { PRODUCTS, getCategory, getProduct } from '../data/products'
import { BUSINESS, formatINR, waLink } from '../data/business'
import { useCart } from '../context/CartContext'
import { useSeo } from '../hooks/useSeo'
import NotFound from './NotFound'

export default function Product() {
  const { id } = useParams()
  const product = getProduct(id)
  const { add } = useCart()
  const [active, setActive] = useState(0)
  const [qty, setQty] = useState(1)
  const [tab, setTab] = useState('details')

  useEffect(() => {
    setActive(0)
    setQty(1)
    setTab('details')
  }, [id])

  useSeo(
    product ? `${product.name} – Mukesh Jewellery Box, Lucknow` : 'Product not found – Mukesh Jewellery Box',
    product?.description,
  )
  if (!product) return <NotFound />

  const cat = getCategory(product.category)
  const off = product.mrp ? Math.round((1 - product.price / product.mrp) * 100) : 0
  const related = PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id)
    .concat(PRODUCTS.filter((p) => p.category !== product.category && p.featured))
    .slice(0, 4)

  return (
    <>
      <section className="section section--tight">
        <div className="container">
          <nav className="crumbs crumbs--dark" aria-label="Breadcrumb">
            <Link to="/">Home</Link> <ChevronRight size={14} />
            <Link to={`/collection?category=${product.category}`}>{cat?.name}</Link> <ChevronRight size={14} />
            <span>{product.name}</span>
          </nav>

          <div className="pdp">
            <div className="pdp__gallery">
              {product.images.length > 1 && (
                <div className="pdp__thumbs">
                  {product.images.map((src, i) => (
                    <button
                      key={src}
                      className={`pdp__thumb ${i === active ? 'is-active' : ''}`}
                      onClick={() => setActive(i)}
                      aria-label={`View image ${i + 1}`}
                    >
                      <img src={src} alt="" />
                    </button>
                  ))}
                </div>
              )}
              <div className="pdp__main">
                <img src={product.images[active]} alt={product.name} />
                {off > 0 && <span className="pcard__off">{off}% off</span>}
              </div>
            </div>

            <div className="pdp__info">
              <span className="eyebrow">{cat?.name}</span>
              <h1>{product.name}</h1>
              <div className="pdp__price">
                <span className="price price--xl">{formatINR(product.price)}</span>
                {product.mrp && <s>{formatINR(product.mrp)}</s>}
                {off > 0 && <span className="tag">{off}% OFF</span>}
              </div>
              <p className="pdp__desc">{product.description}</p>

              <div className="pdp__buy">
                <div className="qty">
                  <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity"><Minus size={16} /></button>
                  <span>{qty}</span>
                  <button onClick={() => setQty((q) => q + 1)} aria-label="Increase quantity"><Plus size={16} /></button>
                </div>
                <button className="btn btn--primary btn--lg pdp__add" onClick={() => add(product.id, qty)}>
                  <ShoppingBag size={19} /> Add to cart
                </button>
              </div>
              <a
                className="btn btn--wa btn--lg btn--block"
                href={waLink(`Hello, I'm interested in "${product.name}" (${formatINR(product.price)}) × ${qty}. Is it available?`)}
                target="_blank"
                rel="noreferrer"
              >
                <WhatsAppIcon size={20} /> Buy now on WhatsApp
              </a>

              <ul className="pdp__perks">
                <li><Truck size={18} /> Free shipping above {formatINR(BUSINESS.freeShippingAbove)}</li>
                <li><ShieldCheck size={18} /> Securely packed for delivery</li>
                <li><Store size={18} /> Also available at our Chowk store</li>
                <li><Gift size={18} /> Bulk & logo printing on request</li>
              </ul>

              <div className="tabs">
                <div className="tabs__bar" role="tablist">
                  {[
                    ['details', 'Specifications'],
                    ['shipping', 'Shipping & Pickup'],
                    ['bulk', 'Bulk Orders'],
                  ].map(([k, l]) => (
                    <button key={k} role="tab" aria-selected={tab === k} className={tab === k ? 'is-active' : ''} onClick={() => setTab(k)}>
                      {l}
                    </button>
                  ))}
                </div>
                <div className="tabs__panel">
                  {tab === 'details' && (
                    <table className="specs">
                      <tbody>
                        {Object.entries(product.specs).map(([k, v]) => (
                          <tr key={k}>
                            <th>{k}</th>
                            <td>{v}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                  {tab === 'shipping' && (
                    <p>
                      We deliver across India — free on orders above {formatINR(BUSINESS.freeShippingAbove)}. Prefer to see it
                      first? Pick it up from our shop on Kamla Nehru Marg, Chowk (open daily 11 AM – 10 PM, closed
                      Thursdays). We’ll confirm delivery timelines when you order.
                    </p>
                  )}
                  {tab === 'bulk' && (
                    <p>
                      Need this box in quantity, in a different colour, or with your shop’s logo? We make it for jewellers,
                      retailers and weddings. <Link to="/bulk-orders">Request a bulk quote →</Link>
                    </p>
                  )}
                </div>
              </div>

              <a href={BUSINESS.phoneHref} className="pdp__call">
                <Phone size={16} /> Questions? Call {BUSINESS.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container">
          <SectionTitle eyebrow="You may also like" title="More from the collection" />
          <div className="grid-products grid-products--4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
