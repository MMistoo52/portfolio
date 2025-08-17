import React from 'react'
import site from '../data/site.js'

export default function About() {
  return (
    <div className="card about">
      <div className="about-text">
        <h1 className="hero">{site.name}</h1>
        <p className="muted">{site.role} • {site.location}</p>
        <p className="lead">{site.summary}</p>

        <div className="cta-row">
          <a className="btn" href={`mailto:${site.email}`}>Email Me</a>
          <a className="btn btn-secondary" href={`https://github.com/${site.github}`} target="_blank" rel="noreferrer">GitHub</a>
          <a className="btn btn-secondary" href={`https://www.linkedin.com/in/${site.linkedin}`} target="_blank" rel="noreferrer">LinkedIn</a>
        </div>
      </div>
    </div>
  )
}