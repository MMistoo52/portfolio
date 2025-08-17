import React from 'react'
import site from '../data/site.js'

export default function Skills() {
  return (
    <ul className="skills">
      {site.skills.map((s, i) => (
        <li key={i} className="skill">{s}</li>
      ))}
    </ul>
  )
}