import React, { useEffect, useState } from 'react'
import site from '../data/site.js'

export default function Projects() {
  const [repos, setRepos] = useState([])
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch(`https://api.github.com/users/${site.github}/repos?sort=updated&per_page=12`)
        if (!res.ok) throw new Error(`GitHub API error: ${res.status}`)
        const data = await res.json()
        const filtered = data
          .filter(r => !r.fork && !r.private)
          .sort((a,b) => new Date(b.pushed_at) - new Date(a.pushed_at))
        setRepos(filtered)
      } catch (e) {
        setError(e.message)
      } finally {
        setLoading(false)
      }
    }
    if (site.github && site.github !== 'your-github-username') load()
    else setLoading(false)
  }, [])

  if (!site.github || site.github === 'your-github-username') {
    return <p className="muted">Set your GitHub username in <code>src/data/site.js</code> to load your latest repositories.</p>
  }

  if (loading) return <p className="muted">Loading projects…</p>
  if (error) return <p className="error">Couldn’t load projects: {error}</p>

  return (
    <div className="grid">
      {repos.map(repo => (
        <a key={repo.id} className="card project" href={repo.homepage || repo.html_url} target="_blank" rel="noreferrer">
          <h3>{repo.name}</h3>
          <p className="muted">{repo.description || 'No description provided.'}</p>
          <div className="meta">
            <span>{repo.language || '—'}</span>
            <span>★ {repo.stargazers_count}</span>
            <span>Updated {new Date(repo.pushed_at).toLocaleDateString()}</span>
          </div>
        </a>
      ))}
    </div>
  )
}