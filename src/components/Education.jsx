import React from 'react'
import site from '../data/site.js'

const formatRange = (start, end) => {
  const fmt = (d) => new Date(d + '-01').toLocaleString(undefined, { month: 'short', year: 'numeric' })
  return `${fmt(start)} — ${fmt(end)}`
}

export default function Education() {
  return (
    <div className="timeline">
      {site.education.map((ed, idx) => (
        <article key={idx} className="timeline-item">
          <header className="timeline-header">
            <h3>{ed.credential}</h3>
            <span className="muted">{ed.school} • {formatRange(ed.start, ed.end)}</span>
          </header>
          <ul className="bullets">
            {ed.details?.map((d, i) => <li key={i}>{d}</li>)}
          </ul>
        </article>
      ))}
    </div>
  )
}