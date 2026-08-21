import Head from 'next/head'
import { readMessages } from '../lib/messages'

/**
 * Private inbox viewer for contact-form submissions.
 *
 * Open by default in development. In production it stays locked unless you set
 * MESSAGES_TOKEN and visit /messages?token=<that value>, so the page can never
 * leak submissions on a public deploy.
 */
export async function getServerSideProps({ query }) {
  const isDev = process.env.NODE_ENV !== 'production'
  const token = process.env.MESSAGES_TOKEN

  const allowed = isDev || (token && query.token === token)
  if (!allowed) return { notFound: true }

  return { props: { messages: readMessages(), isDev } }
}

export default function Messages({ messages, isDev }) {
  return (
    <>
      <Head>
        <title>Inbox — Portfolio</title>
        <meta name="robots" content="noindex, nofollow" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <main className="shell" style={{ paddingBlock: '4rem' }}>
        <span className="eyebrow">Private — Contact inbox</span>
        <h1 className="h-section" style={{ marginBottom: '2rem' }}>
          Inbox <span className="acid">({messages.length})</span>
        </h1>

        {isDev && (
          <p className="dim" style={{ marginBottom: '2rem', maxWidth: '62ch' }}>
            Reading <code className="acid">data/messages.json</code>. On a serverless host
            (Vercel) this file resets on every deploy — configure SMTP so messages also land in
            your email, which is the durable copy.
          </p>
        )}

        {messages.length === 0 && (
          <p className="dim">No messages yet. Submit the contact form to see one land here.</p>
        )}

        <div className="links-stack">
          {messages.map(m => (
            <article key={m.id} style={{ padding: '1.5rem 0', borderBottom: '1px solid var(--line-2)' }}>
              <div className="cert-issuer">
                {new Date(m.at).toLocaleString()}
              </div>
              <h2 className="tl-role" style={{ fontSize: '1.4rem', marginTop: '.6rem' }}>
                {m.name}
              </h2>
              <p style={{ margin: '.35rem 0 0' }}>
                <a className="acid" href={`mailto:${m.email}`}>{m.email}</a>
              </p>
              <p style={{ margin: '.9rem 0 0', whiteSpace: 'pre-wrap', color: 'var(--dim)' }}>
                {m.message}
              </p>
            </article>
          ))}
        </div>
      </main>
    </>
  )
}
