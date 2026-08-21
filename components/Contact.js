import { useState } from 'react'
import Reveal from './Reveal'
import { profile } from '../lib/data'

const links = [
  { label: 'GitHub', handle: `@${profile.githubUser}`, href: profile.github },
  { label: 'LinkedIn', handle: 'utkarsh-vats', href: profile.linkedin },
  { label: 'Email', handle: profile.email, href: `mailto:${profile.email}` },
]

const NOTES = {
  sending: { cls: 'wait', text: 'Sending…' },
  sent: { cls: 'ok', text: '✓ Message sent — I usually reply within a day.' },
  invalid: { cls: 'bad', text: 'Please fill in every field with a valid email.' },
  error: { cls: 'bad', text: 'Something broke on the way out. Email me directly instead.' },
}

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState(null)

  function set(key) {
    return e => setForm(f => ({ ...f, [key]: e.target.value }))
  }

  async function submit(e) {
    e.preventDefault()

    const valid =
      form.name.trim() && form.message.trim() && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)
    if (!valid) {
      setStatus('invalid')
      return
    }

    setStatus('sending')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) throw new Error(`Server responded ${res.status}`)
      setStatus('sent')
      setForm({ name: '', email: '', message: '' })
    } catch (err) {
      console.error(err)
      setStatus('error')
    }
  }

  const note = status ? NOTES[status] : null

  return (
    <section className="section contact" id="contact">
      <div className="contact-glow" aria-hidden="true" />
      <div className="shell">
        <Reveal>
          <span className="eyebrow">06 — Contact</span>
          <h2 className="contact-shout">
            Let&apos;s build<br />
            <span className="acid">something</span>
          </h2>
        </Reveal>

        <div className="contact-grid">
          <Reveal delay={80}>
            <div className="links-stack">
              {links.map(l => (
                <a
                  className="link-row"
                  key={l.label}
                  href={l.href}
                  target={l.href.startsWith('mailto') ? undefined : '_blank'}
                  rel="noreferrer"
                >
                  <span className="link-label">{l.label}</span>
                  <span className="link-handle">{l.handle}</span>
                </a>
              ))}
              <div className="link-row">
                <span className="link-label">Location</span>
                <span className="link-handle">{profile.location}</span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={160}>
            <form onSubmit={submit} noValidate>
              <div className="field">
                <label htmlFor="cf-name">Your name</label>
                <input
                  id="cf-name"
                  name="name"
                  placeholder="Ada Lovelace"
                  value={form.name}
                  onChange={set('name')}
                />
              </div>
              <div className="field">
                <label htmlFor="cf-email">Email</label>
                <input
                  id="cf-email"
                  name="email"
                  type="email"
                  placeholder="you@company.com"
                  value={form.email}
                  onChange={set('email')}
                />
              </div>
              <div className="field">
                <label htmlFor="cf-message">Message</label>
                <textarea
                  id="cf-message"
                  name="message"
                  rows={5}
                  placeholder="What are you building?"
                  value={form.message}
                  onChange={set('message')}
                />
              </div>

              <button className="btn btn-solid" type="submit" disabled={status === 'sending'}>
                <span>{status === 'sending' ? 'Sending' : 'Send message'}</span>
                <span className="btn-arrow" aria-hidden="true">↗</span>
              </button>

              {note && (
                <p className={`form-note ${note.cls}`} role="status">
                  {note.text}
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
