import fs from 'fs'
import path from 'path'

/**
 * Local JSON inbox for contact-form submissions.
 *
 * This is a convenience for local development and for hosts with a writable
 * disk. Serverless platforms (Vercel, Netlify) give each invocation a fresh,
 * read-only filesystem, so in production email is the durable sink — these
 * writes are best-effort and never block a response.
 */
const FILE = path.join(process.cwd(), 'data', 'messages.json')

export function readMessages() {
  try {
    if (!fs.existsSync(FILE)) return []
    const raw = fs.readFileSync(FILE, 'utf8')
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch (err) {
    console.error('Could not read message store:', err.message)
    return []
  }
}

export function saveMessage(entry) {
  try {
    fs.mkdirSync(path.dirname(FILE), { recursive: true })
    const all = readMessages()
    all.unshift(entry)
    fs.writeFileSync(FILE, JSON.stringify(all.slice(0, 500), null, 2), 'utf8')
    return true
  } catch (err) {
    // Read-only filesystem in production — expected, not an error worth failing on.
    console.warn('Could not persist message to disk:', err.message)
    return false
  }
}
