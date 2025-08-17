import React from 'react'
import site from '../data/site.js'

const formatRange = (start, end) => {
  const fmt = (d) => new Date(d + '-01').toLocaleString(undefined, { month: 'short', year: 'numeric' })
  const e = end?.toLowerCase() === 'present' ? 'Present' : fmt(end)
  return `${fmt(start)} — ${e}`
}

export default function Experience() {
  return (
    <div className="timeline">
      {site.experience.map((job, idx) => (
        <article key={idx} className="timeline-item">
          <header className="timeline-header">
            <h3>{job.role}</h3>
            <span className="muted">{job.company} • {formatRange(job.start, job.end)}</span>
          </header>
          <ul className="bullets">
            {job.points.map((p, i) => <li key={i}>{p}</li>)}
          </ul>
        </article>
      ))}
    </div>
  )
}