import Reveal from './Reveal'
import { stack } from '../lib/data'

export default function Stack() {
  return (
    <section className="section" id="stack">
      <div className="shell">
        <Reveal>
          <span className="eyebrow">02 — Stack</span>
          <h2 className="h-section">
            Tools of<br />
            the <span className="outline-text">trade</span>
          </h2>
        </Reveal>

        <div className="stack-grid">
          {stack.map((group, i) => (
            <Reveal className="stack-card" key={group.title} delay={i * 90}>
              <div className="stack-idx">{String(i + 1).padStart(2, '0')}</div>
              <h3 className="stack-title">{group.title}</h3>
              <div className="tags">
                {group.items.map(item => (
                  <span className="tag" key={item}>
                    {item}
                  </span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
