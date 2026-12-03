import { useMemo, useState } from 'react'
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router-dom'
import { ChevronRight, Search, SlidersHorizontal, X } from 'lucide-react'
import bannerImg from '../assets/img/collection-hero.jpg'
import ProductCard from '../components/ProductCard'
import { CATEGORIES, COLORS, MATERIALS, PRODUCTS, categoryPath, getCategory } from '../data/products'

const SORTS = {
  featured: { label: 'Featured', fn: (a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0) },
  low: { label: 'Price: Low to High', fn: (a, b) => a.price - b.price },
  high: { label: 'Price: High to Low', fn: (a, b) => b.price - a.price },
  name: { label: 'Name A–Z', fn: (a, b) => a.name.localeCompare(b.name) },
}
const MAX = 3000

// `categoryId` is set when this renders as a category landing page (e.g. /bridal-bangle-boxes).
export default function Collection({ categoryId = '' }) {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const category = categoryId
  const [q, setQ] = useState('')
  const [materials, setMaterials] = useState([])
  const [colors, setColors] = useState([])
  const [maxPrice, setMaxPrice] = useState(MAX)
  const [sort, setSort] = useState('featured')
  const [showFilters, setShowFilters] = useState(false)

  const cat = getCategory(category)

  const toggle = (list, set, v) => set(list.includes(v) ? list.filter((x) => x !== v) : [...list, v])
  const clearAll = () => {
    if (category) navigate('/collection')
    setMaterials([])
    setColors([])
    setMaxPrice(MAX)
    setQ('')
  }

  const results = useMemo(() => {
    const term = q.trim().toLowerCase()
    return PRODUCTS.filter(
      (p) =>
        (!category || p.category === category) &&
        (!materials.length || materials.includes(p.material)) &&
        (!colors.length || colors.includes(p.color)) &&
        p.price <= maxPrice &&
        (!term || `${p.name} ${p.description}`.toLowerCase().includes(term)),
    ).sort(SORTS[sort].fn)
  }, [category, materials, colors, maxPrice, q, sort])

  const countFor = (id) => PRODUCTS.filter((p) => p.category === id).length
  const activeCount = (category ? 1 : 0) + materials.length + colors.length + (maxPrice < MAX ? 1 : 0)

  // Old links like /collection?category=bangle move to the keyword URL
  const legacy = params.get('category')
  if (!categoryId && legacy && getCategory(legacy)) return <Navigate to={categoryPath(legacy)} replace />

  return (
    <>
      <section className="page-hero">
        <img src={bannerImg} alt="" className="page-hero__img" />
        <div className="container page-hero__inner">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link> <ChevronRight size={14} />
            {cat ? (
              <>
                <Link to="/collection">All Jewellery Boxes</Link> <ChevronRight size={14} /> <span>{cat.name}</span>
              </>
            ) : (
              <span>All Jewellery Boxes</span>
            )}
          </nav>
          <h1>{cat ? cat.h1 : 'All Jewellery Boxes'}</h1>
          <p>{cat ? cat.blurb : 'Velvet · Wooden · Bridal · Custom'}</p>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <p className="cat-intro">
            {cat
              ? cat.intro
              : 'Every jewellery box we stock at our Chowk, Lucknow shop — velvet jewellery boxes, bridal bangle boxes, necklace and ring boxes, wooden ornament storage and travel cases.'}{' '}
            <Link to="/bulk-orders">Need them in bulk or with your logo?</Link>
          </p>
          <nav className="chips" aria-label="Jewellery box categories">
            <Link to="/collection" className={`chip ${!category ? 'is-active' : ''}`} aria-current={!category ? 'page' : undefined}>
              All <span>{PRODUCTS.length}</span>
            </Link>
            {CATEGORIES.map((c) => (
              <Link
                key={c.id}
                to={`/${c.slug}`}
                className={`chip ${category === c.id ? 'is-active' : ''}`}
                aria-current={category === c.id ? 'page' : undefined}
              >
                {c.name} <span>{countFor(c.id)}</span>
              </Link>
            ))}
          </nav>

          <div className="shop">
            <aside className={`filters ${showFilters ? 'is-open' : ''}`}>
              <div className="filters__head">
                <h3>Filters</h3>
                <button className="icon-btn filters__close" onClick={() => setShowFilters(false)} aria-label="Close filters">
                  <X size={20} />
                </button>
              </div>
              <div className="filters__group">
                <h4>Material</h4>
                {MATERIALS.map((m) => (
                  <label key={m} className="check">
                    <input type="checkbox" checked={materials.includes(m)} onChange={() => toggle(materials, setMaterials, m)} />
                    <span>{m}</span>
                    <em>{PRODUCTS.filter((p) => p.material === m).length}</em>
                  </label>
                ))}
              </div>
              <div className="filters__group">
                <h4>Colour</h4>
                <div className="swatches">
                  {COLORS.map((c) => (
                    <button
                      key={c.id}
                      className={`swatch ${colors.includes(c.id) ? 'is-active' : ''}`}
                      style={{ '--sw': c.hex }}
                      onClick={() => toggle(colors, setColors, c.id)}
                      title={c.id}
                      aria-pressed={colors.includes(c.id)}
                    >
                      <span className="sr-only">{c.id}</span>
                    </button>
                  ))}
                </div>
              </div>
              <div className="filters__group">
                <h4>Max price</h4>
                <input
                  type="range"
                  min="300"
                  max={MAX}
                  step="100"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="range"
                />
                <div className="range__val">Up to ₹{maxPrice.toLocaleString('en-IN')}</div>
              </div>
              <button className="btn btn--ghost btn--block" onClick={clearAll}>
                Clear all
              </button>
              <button className="btn btn--primary btn--block filters__apply" onClick={() => setShowFilters(false)}>
                Show {results.length} products
              </button>
            </aside>

            <div className="shop__main">
              <div className="toolbar">
                <div className="search">
                  <Search size={18} />
                  <input
                    type="search"
                    placeholder="Search boxes, organisers, travel cases…"
                    value={q}
                    onChange={(e) => setQ(e.target.value)}
                    aria-label="Search products"
                  />
                </div>
                <button className="btn btn--ghost btn--sm toolbar__filter" onClick={() => setShowFilters(true)}>
                  <SlidersHorizontal size={16} /> Filters{activeCount ? ` (${activeCount})` : ''}
                </button>
                <label className="select">
                  <span>Sort</span>
                  <select value={sort} onChange={(e) => setSort(e.target.value)}>
                    {Object.entries(SORTS).map(([k, v]) => (
                      <option key={k} value={k}>{v.label}</option>
                    ))}
                  </select>
                </label>
              </div>
              <p className="shop__count">
                Showing <strong>{results.length}</strong> of {PRODUCTS.length} products
              </p>
              {results.length ? (
                <div className="grid-products">
                  {results.map((p) => (
                    <ProductCard key={p.id} product={p} />
                  ))}
                </div>
              ) : (
                <div className="empty">
                  <p>No boxes match these filters.</p>
                  <button className="btn btn--primary" onClick={clearAll}>Clear filters</button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
