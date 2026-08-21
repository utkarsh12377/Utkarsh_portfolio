import { profile } from '../lib/data'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="shell">
        <p className="footer-word">Utkarsh Vats</p>
        <div className="footer-bar">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <span>Next.js · Deployed on Vercel</span>
          <a className="to-top" href="#top">
            Back to top <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
    </footer>
  )
}
