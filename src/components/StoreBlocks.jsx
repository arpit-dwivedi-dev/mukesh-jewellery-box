import { useEffect, useState } from 'react'
import { MapPin, Navigation } from 'lucide-react'
import { BUSINESS } from '../data/business'
import { WEEK, todayIndexIST } from '../utils/hours'

export function MapCard() {
  return (
    <div className="map-card">
      <div className="map-card__fallback" aria-hidden="true">
        <MapPin size={36} />
        <span>Kamla Nehru Marg, Chowk</span>
      </div>
      <iframe
        title="Map: Mukesh Jewellery Box, Kamla Nehru Marg, Chowk, Lucknow"
        src={BUSINESS.mapsEmbed}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
      <a className="map-card__btn btn btn--primary btn--sm" href={BUSINESS.mapsLink} target="_blank" rel="noreferrer">
        <Navigation size={16} /> Get directions
      </a>
    </div>
  )
}

export function HoursTable() {
  const [today, setToday] = useState(-1) // set after mount (keeps prerendered HTML stable)
  useEffect(() => setToday(todayIndexIST()), [])
  return (
    <ul className="hours">
      {WEEK.map((d) => (
        <li key={d.day} className={`${d.closed ? 'is-closed' : ''} ${d.index === today ? 'is-today' : ''}`}>
          <span>
            {d.day}
            {d.index === today && <em>Today</em>}
          </span>
          <span>{d.closed ? 'Closed' : '11:00 AM – 10:00 PM'}</span>
        </li>
      ))}
    </ul>
  )
}
