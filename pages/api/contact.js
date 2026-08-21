import nodemailer from 'nodemailer'
import { saveMessage } from '../../lib/messages'

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end()

  const { name, email, message } = req.body || {}
  if (!name || !email || !message) return res.status(400).json({ error: 'Missing fields' })
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ error: 'Invalid email' })
  if (String(message).length > 5000) return res.status(400).json({ error: 'Message too long' })

  const entry = {
    id: Date.now().toString(36),
    at: new Date().toISOString(),
    name: String(name).slice(0, 200),
    email: String(email).slice(0, 200),
    message: String(message),
  }

  // Sink 1 — local JSON inbox, viewable at /messages.
  const stored = saveMessage(entry)

  // Sink 2 — email, the one that survives serverless deploys.
  const smtpHost = process.env.SMTP_HOST
  const smtpUser = process.env.SMTP_USER
  const smtpPass = process.env.SMTP_PASS
  const smtpPort = process.env.SMTP_PORT || 587
  const mailTo = process.env.CONTACT_TO || smtpUser

  if (!smtpHost || !smtpUser || !smtpPass) {
    console.log('[contact] SMTP not configured — message stored locally only:', entry)
    return res.status(200).json({ ok: true, stored, emailed: false })
  }

  try {
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: Number(smtpPort),
      secure: Number(smtpPort) === 465,
      auth: { user: smtpUser, pass: smtpPass },
    })

    await transporter.sendMail({
      // Most providers reject a spoofed From, so send as the account and reply to the visitor.
      from: `Portfolio <${smtpUser}>`,
      replyTo: `${entry.name} <${entry.email}>`,
      to: mailTo,
      subject: `Portfolio contact from ${entry.name}`,
      text: `${entry.message}\n\n— ${entry.name} <${entry.email}>\nReceived ${entry.at}`,
    })

    return res.status(200).json({ ok: true, stored, emailed: true })
  } catch (err) {
    console.error('[contact] Email failed:', err.message)
    // The message is not lost if it made it to the local inbox.
    if (stored) return res.status(200).json({ ok: true, stored: true, emailed: false })
    return res.status(500).json({ error: 'Failed to send' })
  }
}
