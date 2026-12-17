import { useEffect, useRef, useState } from 'react'
import { profile, stats } from '../lib/data'

export default function Hero() {
  const glow = useRef(null)
  const [clock, setClock] = useState('')
  const [avatarOk, setAvatarOk] = useState(false)
  const avatarRef = useRef(null)

  // The browser usually finishes loading the portrait before React hydrates,
  // so the onLoad handler attaches too late to ever fire. Check the element
  // directly on mount instead of waiting for an event that already happened.
  useEffect(() => {
    const img = avatarRef.current
    if (img && img.complete && img.naturalWidth > 0) setAvatarOk(true)
  }, [])

  useEffect(() => {
    function tick() {
      setClock(
        new Intl.DateTimeFormat('en-GB', {
          hour: '2-digit',
          minute: '2-digit',
          timeZone: 'Asia/Kolkata',
        }).format(new Date())
      )
    }
    tick()
    const id = setInterval(tick, 30000)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = null

    function update() {
      raf = null
      if (glow.current) {
        glow.current.style.transform = `translateY(${window.scrollY * 0.28}px)`
      }
    }
    function onScroll() {
      if (raf === null) raf = requestAnimationFrame(update)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (raf !== null) cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <header className="hero" id="top">
      <div className="hero-grid-bg" aria-hidden="true" />
      <div ref={glow} className="hero-glow" aria-hidden="true" />

      <div className="shell hero-body">
        <div className="hero-top">
          <span className="status-pill">
            <span className="status-led" aria-hidden="true" />
            {profile.status}
          </span>
          <span className="mono dim">
            {profile.location} — {clock || '--:--'} IST
          </span>
        </div>

        <h1 className="h-display hero-name">{profile.first}</h1>

        <div className="hero-row">
          {/* The placeholder is painted by CSS underneath, so a missing or
              broken photo degrades to artwork instead of a broken-image icon. */}
          <div className={`hero-portrait ${avatarOk ? 'has-photo' : ''}`.trim()}>
            <img
              ref={avatarRef}
              src="/avatar.jpg"
              alt={profile.name}
              onError={() => setAvatarOk(false)}
              onLoad={() => setAvatarOk(true)}
            />
          </div>
          <h1 className="h-display hero-name outline-text">{profile.last}</h1>
        </div>

        <p className="hero-lede" style={{ marginTop: 'clamp(1.5rem, 3vw, 2.25rem)' }}>
          <strong>{profile.role}</strong> working across{' '}
          <strong>backend systems, API security and machine learning</strong>. Studying CSE at
          PES University, Technical Head at Weal, and most recently a full-stack intern at
          SellerApp.
        </p>

        <div className="hero-cta">
          <a className="btn btn-solid" href="#work">
            <span>See the work</span>
            <span className="btn-arrow" aria-hidden="true">↗</span>
          </a>
          <a className="btn" href={profile.github} target="_blank" rel="noreferrer">
            <span>GitHub</span>
            <span className="btn-arrow" aria-hidden="true">↗</span>
          </a>
          <a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer">
            <span>LinkedIn</span>
            <span className="btn-arrow" aria-hidden="true">↗</span>
          </a>
        </div>

        <div className="hero-stats">
          {stats.map(s => (
            <div className="stat" key={s.label}>
              <div className="stat-num">{s.num}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </header>
  )
}
