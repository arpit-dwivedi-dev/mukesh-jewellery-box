import { Link } from 'react-router-dom'
import { useSeo } from '../hooks/useSeo'

export default function NotFound() {
  useSeo('Page not found – Mukesh Jewellery Box')
  return (
    <section className="section">
      <div className="container container--narrow notfound">
        <span className="notfound__code">404</span>
        <h1>This box seems to be empty.</h1>
        <p>The page you’re looking for doesn’t exist or has moved.</p>
        <div className="hero__cta" style={{ justifyContent: 'center' }}>
          <Link to="/" className="btn btn--primary">Go home</Link>
          <Link to="/collection" className="btn btn--ghost">Browse collection</Link>
        </div>
      </div>
    </section>
  )
}
