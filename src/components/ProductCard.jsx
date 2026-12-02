import { Link } from 'react-router-dom'
import { ShoppingBag } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { formatINR } from '../data/business'
import { getCategory } from '../data/products'

export default function ProductCard({ product }) {
  const { add } = useCart()
  const off = product.mrp ? Math.round((1 - product.price / product.mrp) * 100) : 0
  return (
    <article className="pcard reveal">
      <Link to={`/product/${product.id}`} className="pcard__media">
        <img src={product.images[0]} alt={product.name} loading="lazy" />
        {product.badge && <span className="pcard__badge">{product.badge}</span>}
        {off > 0 && <span className="pcard__off">{off}% off</span>}
      </Link>
      <div className="pcard__body">
        <span className="pcard__cat">{getCategory(product.category)?.name}</span>
        <h3 className="pcard__name">
          <Link to={`/product/${product.id}`}>{product.name}</Link>
        </h3>
        <div className="pcard__row">
          <span className="price">
            {formatINR(product.price)}
            {product.mrp && <s>{formatINR(product.mrp)}</s>}
          </span>
          <button className="pcard__add" onClick={() => add(product.id)} aria-label={`Add ${product.name} to cart`}>
            <ShoppingBag size={17} />
            <span>Add</span>
          </button>
        </div>
      </div>
    </article>
  )
}
