import { useEffect, useState } from 'react'
import { getOpenStatus } from '../utils/hours'

export default function OpenStatus({ light = false }) {
  const [s, setS] = useState(getOpenStatus)
  useEffect(() => {
    const t = setInterval(() => setS(getOpenStatus()), 60_000)
    return () => clearInterval(t)
  }, [])
  return (
    <span className={`open-status ${s.open ? 'is-open' : 'is-closed'} ${light ? 'is-light' : ''}`}>
      <span className="open-status__dot" />
      <strong>{s.label}</strong>
      <span className="open-status__detail">· {s.detail}</span>
    </span>
  )
}
