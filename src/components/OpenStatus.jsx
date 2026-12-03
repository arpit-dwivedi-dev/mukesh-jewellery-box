import { useEffect, useState } from 'react'
import { getOpenStatus } from '../utils/hours'

// Live open/closed badge (IST). Renders the fixed timings until mounted, so prerendered HTML stays stable.
export default function OpenStatus({ light = false }) {
  const [s, setS] = useState(null)
  useEffect(() => {
    setS(getOpenStatus())
    const t = setInterval(() => setS(getOpenStatus()), 60_000)
    return () => clearInterval(t)
  }, [])
  const state = s ? (s.open ? 'is-open' : 'is-closed') : 'is-pending'
  return (
    <span className={`open-status ${state} ${light ? 'is-light' : ''}`}>
      <span className="open-status__dot" />
      <strong>{s ? s.label : 'Open 11 AM – 10 PM'}</strong>
      <span className="open-status__detail">· {s ? s.detail : 'Thursday closed'}</span>
    </span>
  )
}
