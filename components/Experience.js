import Reveal from './Reveal'
import { experience } from '../lib/data'

export default function Experience() {
  return (
    <section className="section" id="path">
      <div className="shell">
        <Reveal>
          <span className="eyebrow">04 — Experience</span>
          <h2 className="h-section">
            The<br />
            <span className="outline-text">road</span> so far
          </h2>
        </Reveal>

        <div className="tl">
          {experience.map((job, i) => (
            <Reveal className="tl-item" key={`${job.org}-${job.role}`} delay={Math.min(i, 5) * 70}>
              <div className="tl-when">
                {job.when}
                {job.current && <span className="tl-now">NOW</span>}
              </div>
              <div>
                <h3 className="tl-role">{job.role}</h3>
                <p className="tl-org">
                  {job.org} <span className="sep">— {job.kind} · {job.place}</span>
                </p>
                <p className="tl-note">{job.note}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
