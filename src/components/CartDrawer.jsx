import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Minus, Phone, Plus, ShoppingBag, Trash2, X } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { BUSINESS, formatINR } from '../data/business'
import { WhatsAppIcon } from './Brand'

export default function CartDrawer() {
  const { lines, total, open, setOpen, setQty, remove, whatsappOrderLink } = useCart()

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = open ? 'hidden' : ''
    return () => window.removeEventListener('keydown', onKey)
  }, [open, setOpen])

  const freeShipLeft = BUSINESS.freeShippingAbove - total

  return (
    <div className={`drawer ${open ? 'is-open' : ''}`} aria-hidden={!open}>
      <div className="drawer__backdrop" onClick={() => setOpen(false)} />
      <aside className="drawer__panel" role="dialog" aria-label="Your cart">
        <div className="drawer__head">
          <h3>Your Selection</h3>
          <button className="icon-btn" onClick={() => setOpen(false)} aria-label="Close cart">
            <X size={22} />
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="drawer__empty">
            <ShoppingBag size={40} strokeWidth={1.2} />
            <p>Your cart is empty.</p>
            <Link to="/collection" className="btn btn--primary" onClick={() => setOpen(false)}>
              Browse the collection
            </Link>
          </div>
        ) : (
          <>
            {total > 0 && (
              <div className="drawer__ship">
                {freeShipLeft > 0
                  ? <>Add <strong>{formatINR(freeShipLeft)}</strong> more for free shipping</>
                  : <>You’ve unlocked <strong>free shipping</strong></>}
                <span className="drawer__ship-bar">
                  <i style={{ width: `${Math.min(100, (total / BUSINESS.freeShippingAbove) * 100)}%` }} />
                </span>
              </div>
            )}
            <ul className="drawer__list">
              {lines.map(({ id, qty, product }) => (
                <li key={id} className="drawer__item">
                  <img src={product.images[0]} alt="" />
                  <div>
                    <Link to={`/product/${id}`} onClick={() => setOpen(false)} className="drawer__name">
                      {product.name}
                    </Link>
                    <span className="drawer__price">{formatINR(product.price)}</span>
                    <div className="qty qty--sm">
                      <button onClick={() => setQty(id, qty - 1)} aria-label="Decrease"><Minus size={14} /></button>
                      <span>{qty}</span>
                      <button onClick={() => setQty(id, qty + 1)} aria-label="Increase"><Plus size={14} /></button>
                    </div>
                  </div>
                  <button className="icon-btn icon-btn--muted" onClick={() => remove(id)} aria-label="Remove">
                    <Trash2 size={18} />
                  </button>
                </li>
              ))}
            </ul>
            <div className="drawer__foot">
              <div className="drawer__total">
                <span>Subtotal</span>
                <strong>{formatINR(total)}</strong>
              </div>
              <a className="btn btn--wa btn--block" href={whatsappOrderLink()} target="_blank" rel="noreferrer">
                <WhatsAppIcon size={20} /> Order on WhatsApp
              </a>
              <a className="btn btn--ghost btn--block" href={BUSINESS.phoneHref}>
                <Phone size={18} /> Call to order
              </a>
              <p className="drawer__note">We’ll confirm stock, delivery and payment with you directly.</p>
            </div>
          </>
        )}
      </aside>
    </div>
  )
}
