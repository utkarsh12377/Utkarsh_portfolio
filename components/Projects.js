import { useEffect, useState } from 'react'
import Reveal from './Reveal'
import { featuredProjects, profile } from '../lib/data'

/** Curated copy stays authoritative; GitHub only tops it up with live signal. */
function merge(curated, repos) {
  const byName = new Map(repos.map(r => [r.name.toLowerCase(), r]))

  return curated.map(p => {
    const live = byName.get(p.name.toLowerCase())
    if (!live) return p
    return {
      ...p,
      language: live.language || p.language,
      stars: live.stargazers_count || 0,
      updated: live.pushed_at || live.updated_at,
      url: live.html_url || p.url,
    }
  })
}

function freshness(iso) {
  if (!iso) return null
  const days = Math.floor((Date.now() - new Date(iso).getTime()) / 86400000)
  if (Number.isNaN(days)) return null
  if (days <= 1) return 'Updated today'
  if (days < 30) return `Updated ${days}d ago`
  if (days < 365) return `Updated ${Math.floor(days / 30)}mo ago`
  return `Updated ${Math.floor(days / 365)}y ago`
}

export default function Projects() {
  const [projects, setProjects] = useState(featuredProjects)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const controller = new AbortController()

    async function load() {
      try {
        const res = await fetch(
          `https://api.github.com/users/${profile.githubUser}/repos?sort=pushed&per_page=100`,
          { signal: controller.signal }
        )
        if (!res.ok) throw new Error(`GitHub responded ${res.status}`)
        const data = await res.json()
        if (Array.isArray(data)) setProjects(merge(featuredProjects, data))
      } catch (err) {
        if (err.name !== 'AbortError') {
          // Rate-limited or offline — the curated list already stands on its own.
          console.warn('GitHub enrichment skipped:', err.message)
        }
      } finally {
        setLoading(false)
      }
    }

    load()
    return () => controller.abort()
  }, [])

  return (
    <section className="section" id="work">
      <div className="shell">
        <Reveal>
          <div className="proj-head">
            <div>
              <span className="eyebrow">03 — Selected work</span>
              <h2 className="h-section">
                Things<br />
                I&apos;ve <span className="acid">shipped</span>
              </h2>
            </div>
            <a className="btn" href={profile.github} target="_blank" rel="noreferrer">
              <span>All repos</span>
              <span className="btn-arrow" aria-hidden="true">↗</span>
            </a>
          </div>
        </Reveal>

        <div className="proj-list">
          {loading && projects.length === 0 && (
            <>
              <div className="proj-skeleton" />
              <div className="proj-skeleton" />
              <div className="proj-skeleton" />
            </>
          )}

          {projects.map((p, i) => (
            <Reveal key={p.name} delay={Math.min(i, 5) * 60}>
              <a className="proj" href={p.url} target="_blank" rel="noreferrer">
                <span className="proj-idx">{String(i + 1).padStart(2, '0')}</span>

                <div>
                  <h3 className="proj-name">{p.title || p.name}</h3>
                  <p className="proj-desc">{p.description}</p>
                  <div className="proj-meta">
                    {p.language && <span className="chip chip-lang">{p.language}</span>}
                    {p.topics?.map(t => (
                      <span className="chip" key={t}>
                        {t}
                      </span>
                    ))}
                    {p.stars > 0 && <span className="chip chip-star">★ {p.stars}</span>}
                    {freshness(p.updated) && <span className="chip">{freshness(p.updated)}</span>}
                  </div>
                </div>

                <span className="proj-go" aria-hidden="true">↗</span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
