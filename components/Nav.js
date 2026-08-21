import { useEffect, useRef, useState } from 'react'
import { navItems, profile } from '../lib/data'

export default function Nav() {
  const [stuck, setStuck] = useState(false)
  const bar = useRef(null)

  useEffect(() => {
    let raf = null

    function update() {
      raf = null
      const y = window.scrollY
      setStuck(y > 40)

      const max = document.documentElement.scrollHeight - window.innerHeight
      const pct = max > 0 ? y / max : 0
      if (bar.current) bar.current.style.transform = `scaleX(${pct})`
    }

    function onScroll() {
      if (raf === null) raf = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf !== null) cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <>
      <div ref={bar} className="progress" aria-hidden="true" />
      <nav className={`nav ${stuck ? 'stuck' : ''}`.trim()}>
        <div className="shell nav-inner">
          <a href="#top" className="nav-mark" aria-label={`${profile.name} — back to top`}>
            <span className="nav-dot" aria-hidden="true" />
            Portfolio<span className="acid">.</span>
          </a>

          <ul className="nav-links">
            {navItems.map(item => (
              <li key={item.href}>
                <a className="nav-link" href={item.href}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <a className="btn btn-solid" href="#contact">
            <span>Let&apos;s talk</span>
            <span className="btn-arrow" aria-hidden="true">↗</span>
          </a>
        </div>
      </nav>
    </>
  )
}
