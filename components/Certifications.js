import { useState } from 'react'
import Reveal from './Reveal'
import CertModal from './CertModal'
import { certifications } from '../lib/data'

export default function Certifications() {
  const [open, setOpen] = useState(null)

  return (
    <section className="section" id="certs">
      <div className="shell">
        <Reveal>
          <span className="eyebrow">05 — Credentials</span>
          <h2 className="h-section">
            Paper<br />
            <span className="acid">trail</span>
          </h2>
          <p className="dim" style={{ marginTop: '1.25rem' }}>
            Click any card to view the certificate.
          </p>
        </Reveal>

        <div className="cert-grid">
          {certifications.map((c, i) => (
            <Reveal key={c.name} delay={Math.min(i, 8) * 45}>
              <button className="cert" type="button" onClick={() => setOpen(c)}>
                <div className="cert-issuer">{c.issuer}</div>
                <p className="cert-name">{c.name}</p>
                <div className="cert-foot">
                  <span className="cert-date">{c.date}</span>
                  <span className="cert-view" aria-hidden="true">
                    {c.file ? 'View ↗' : 'Verify ↗'}
                  </span>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <CertModal cert={open} onClose={() => setOpen(null)} />
    </section>
  )
}
