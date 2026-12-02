import { Link } from 'react-router-dom'
import { BUSINESS } from '../data/business'

export function Monogram({ size = 52 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="monogram">
      <defs>
        <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#E8CC8E" />
          <stop offset="0.5" stopColor="#B88A44" />
          <stop offset="1" stopColor="#8E6526" />
        </linearGradient>
      </defs>
      <circle cx="32" cy="32" r="30" fill="none" stroke="url(#gold)" strokeWidth="1.6" />
      <circle cx="32" cy="32" r="25.5" fill="none" stroke="url(#gold)" strokeWidth="0.8" strokeDasharray="1.5 2.5" />
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <circle
          key={a}
          cx={32 + 30 * Math.cos((a * Math.PI) / 180)}
          cy={32 + 30 * Math.sin((a * Math.PI) / 180)}
          r="1.6"
          fill="url(#gold)"
        />
      ))}
      <text x="32" y="42.5" textAnchor="middle" fontFamily="'Playfair Display', Georgia, serif" fontSize="29" fontWeight="700" fill="url(#gold)">
        M
      </text>
    </svg>
  )
}

export function Logo({ light = false }) {
  return (
    <Link to="/" className={`logo ${light ? 'logo--light' : ''}`} aria-label={`${BUSINESS.name} – home`}>
      <Monogram />
      <span className="logo__text">
        <span className="logo__name">{BUSINESS.name}</span>
        <span className="logo__sub">Since {BUSINESS.since} · Chowk, Lucknow</span>
      </span>
    </Link>
  )
}

export function WhatsAppIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.76-1.65-2.05-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.6-.92-2.2-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.08.15.2 2.1 3.2 5.08 4.49.71.3 1.27.49 1.7.63.71.23 1.36.2 1.88.12.57-.09 1.75-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.56-.35zM12.04 21.5h-.01a9.45 9.45 0 0 1-4.82-1.32l-.35-.2-3.58.93.96-3.49-.23-.36A9.43 9.43 0 0 1 2.56 12C2.56 6.78 6.8 2.53 12.05 2.53c2.54 0 4.92.99 6.71 2.78a9.42 9.42 0 0 1 2.78 6.7c0 5.23-4.25 9.48-9.5 9.48zm8.08-17.56A11.35 11.35 0 0 0 12.04.6C5.75.6.63 5.72.63 12c0 2.01.52 3.97 1.52 5.7L.54 23.4l5.86-1.54a11.38 11.38 0 0 0 5.63 1.43h.01c6.29 0 11.4-5.12 11.41-11.4 0-3.05-1.19-5.91-3.33-8.06z" />
    </svg>
  )
}

export function SectionTitle({ eyebrow, title, sub, center = true, light = false }) {
  return (
    <div className={`section-title ${center ? 'is-center' : ''} ${light ? 'is-light' : ''} reveal`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2>{title}</h2>
      <span className="ornament" aria-hidden="true">
        <i />
        <b>◆</b>
        <i />
      </span>
      {sub && <p>{sub}</p>}
    </div>
  )
}
