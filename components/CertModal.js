import { useEffect, useState } from 'react'

const isImage = f => /\.(png|jpe?g|webp|gif|svg)$/i.test(f || '')
const isPdf = f => /\.pdf$/i.test(f || '')

/**
 * Lightbox for a single certificate.
 * Probes the file with a HEAD request first so a not-yet-uploaded certificate
 * shows a proper "not attached" panel instead of an empty PDF frame.
 */
export default function CertModal({ cert, onClose }) {
  const [state, setState] = useState('probing') // probing | ready | missing

  const src = cert?.file ? `/certs/${cert.file}` : null

  useEffect(() => {
    if (!cert) return

    function onKey(e) {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [cert, onClose])

  useEffect(() => {
    if (!cert) return
    if (!src) {
      setState('missing')
      return
    }

    let cancelled = false
    setState('probing')

    fetch(src, { method: 'HEAD' })
      .then(res => {
        if (cancelled) return
        setState(res.ok ? 'ready' : 'missing')
      })
      .catch(() => {
        if (!cancelled) setState('missing')
      })

    return () => {
      cancelled = true
    }
  }, [cert, src])

  if (!cert) return null

  return (
    <div className="modal-backdrop" onClick={onClose} role="presentation">
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-label={cert.name}
        onClick={e => e.stopPropagation()}
      >
        <header className="modal-head">
          <div>
            <div className="cert-issuer">{cert.issuer}</div>
            <h3 className="modal-title">{cert.name}</h3>
            {cert.detail && <p className="modal-detail">{cert.detail}</p>}
            <div className="modal-sub">
              {cert.date}
              {cert.credentialId && <> · ID {cert.credentialId}</>}
            </div>
          </div>
          <button className="modal-x" onClick={onClose} aria-label="Close certificate">
            ✕
          </button>
        </header>

        <div className="modal-body">
          {state === 'probing' && <div className="modal-loading">Loading certificate…</div>}

          {state === 'ready' && isImage(cert.file) && (
            <img className="modal-img" src={src} alt={cert.name} />
          )}

          {state === 'ready' && isPdf(cert.file) && (
            <iframe className="modal-frame" src={src} title={cert.name} />
          )}

          {state === 'missing' && (
            <div className="modal-missing">
              <div className="modal-missing-mark">✳</div>
              <p className="modal-missing-title">
                {cert.url ? 'Verify this credential with the issuer' : 'Certificate file not attached yet'}
              </p>
              <p className="modal-missing-note">
                {cert.url ? (
                  <>
                    The scan isn&apos;t stored in this repo yet — use the verify link below to see
                    it on {cert.issuer}. To show it inline, save the file as{' '}
                    <code>public/certs/{cert.file}</code>.
                  </>
                ) : (
                  <>
                    Save the file as <code>public/certs/{cert.file}</code> and it will appear here
                    automatically.
                  </>
                )}
              </p>
            </div>
          )}
        </div>

        <footer className="modal-foot">
          {cert.url && (
            <a className="btn" href={cert.url} target="_blank" rel="noreferrer">
              <span>Verify credential</span>
              <span className="btn-arrow" aria-hidden="true">↗</span>
            </a>
          )}
          {state === 'ready' && (
            <a className="btn" href={src} target="_blank" rel="noreferrer">
              <span>Open full size</span>
              <span className="btn-arrow" aria-hidden="true">↗</span>
            </a>
          )}
          <button className="btn btn-solid" onClick={onClose}>
            <span>Close</span>
          </button>
        </footer>
      </div>
    </div>
  )
}
