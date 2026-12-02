import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ChevronRight, Search, SlidersHorizontal, X } from 'lucide-react'
import bannerImg from '../assets/img/collection-hero.jpg'
import ProductCard from '../components/ProductCard'
import { CATEGORIES, COLORS, MATERIALS, PRODUCTS, getCategory } from '../data/products'
import { useSeo } from '../hooks/useSeo'

const SORTS = {
  featured: { label: 'Featured', fn: (a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0) },
  low: { label: 'Price: Low to High', fn: (a, b) => a.price - b.price },
  high: { label: 'Price: High to Low', fn: (a, b) => b.price - a.price },
  name: { label: 'Name A–Z', fn: (a, b) => a.name.localeCompare(b.name) },
}
const MAX = 3000

export default function Collection() {
  const [params, setParams] = useSearchParams()
  const category = params.get('category') || ''
  const [q, setQ] = useState('')
  const [materials, setMaterials] = useState([])
  const [colors, setColors] = useState([])
  const [maxPrice, setMaxPrice] = useState(MAX)
  const [sort, setSort] = useState('featured')
  const [showFilters, setShowFilters] = useState(false)

  const cat = getCategory(category)
  useSeo(
    cat
      ? `${cat.name} – Mukesh Jewellery Box, Chowk Lucknow`
      : 'Jewellery Box Collection – Velvet, Wooden & Custom Boxes | Mukesh Jewellery Box',
    'Browse ring boxes, necklace boxes, bridal bangle boxes, velvet organisers, wooden ornament storage and travel cases from Mukesh Jewellery Box, Chowk, Lucknow.',
  )

  const toggle = (list, set, v) => set(list.includes(v) ? list.filter((x) => x !== v) : [...list, v])
  const setCategory = (id) => {
    const next = new URLSearchParams(params)
    id ? next.set('category', id) : next.delete('category')
    setParams(next, { replace: true })
  }
  const clearAll = () => {
    setCategory('')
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

  return (
    <>
      <section className="page-hero">
        <img src={bannerImg} alt="" className="page-hero__img" />
        <div className="container page-hero__inner">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link> <ChevronRight size={14} />
            {cat ? (
              <>
                <Link to="/collection">Collection</Link> <ChevronRight size={14} /> <span>{cat.name}</span>
              </>
            ) : (
              <span>Collection</span>
            )}
          </nav>
          <h1>{cat ? cat.name : 'Jewellery Box Collection'}</h1>
          <p>{cat ? cat.blurb : 'Elegant · Durable · Customisable'}</p>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <div className="chips" role="tablist" aria-label="Categories">
            <button className={`chip ${!category ? 'is-active' : ''}`} onClick={() => setCategory('')}>
              All <span>{PRODUCTS.length}</span>
            </button>
            {CATEGORIES.map((c) => (
              <button key={c.id} className={`chip ${category === c.id ? 'is-active' : ''}`} onClick={() => setCategory(c.id)}>
                {c.name} <span>{countFor(c.id)}</span>
              </button>
            ))}
          </div>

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
