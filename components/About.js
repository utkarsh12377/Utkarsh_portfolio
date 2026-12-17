import Reveal from './Reveal'
import { profile } from '../lib/data'

const facts = [
  { k: 'Based', v: profile.location },
  { k: 'Study', v: profile.education },
  { k: 'Focus', v: 'Backend · Security · CV · ML' },
  { k: 'Pronouns', v: profile.pronouns },
]

export default function About() {
  return (
    <section className="section" id="about">
      <div className="shell">
        <Reveal>
          <span className="eyebrow">01 — About</span>
          <h2 className="h-section">
            Building things
            <br />
            that <span className="acid">see</span> &amp; <span className="acid">think</span>
          </h2>
        </Reveal>

        <div className="about-grid">
          <Reveal delay={80}>
            <p className="about-statement">
              I&apos;m a CSE undergrad at PES University who likes the messy end of software —
              <em> camera frames, model weights, and the API that has to serve them at speed.</em>
            </p>

            <div className="about-body">
              <p>
                Most recently I built SentinelGate, a security gateway that sits in front of an
                API and checks every request. I wrote an attack simulator to test it, and it
                blocked all 14 attacks. Before that I shipped full-stack features at SellerApp in
                Go and AngularJS, and built Glossa, a real-time sign language translator using
                MediaPipe landmarks.
              </p>
              <p>
                Along the way I&apos;ve written a blockchain from scratch in Go, an ATS resume
                analyzer with OCR parsing, and enough OpenCV pipelines to have opinions about
                morphological operators. Thirteen AWS training modules gave me the cloud half of
                the picture.
              </p>
              <p>
                I&apos;m actively looking for software engineering, AI/ML and backend roles where
                I can ship real things with people who are better than me.
              </p>
            </div>
          </Reveal>

          <Reveal delay={160}>
            <div className="facts">
              {facts.map(f => (
                <div className="fact" key={f.k}>
                  <span className="fact-k">{f.k}</span>
                  <span className="fact-v">{f.v}</span>
                </div>
              ))}
              <div className="fact">
                <span className="fact-k">Email</span>
                <span className="fact-v">
                  <a href={`mailto:${profile.email}`}>{profile.email}</a>
                </span>
              </div>
              <div className="fact">
                <span className="fact-k">GitHub</span>
                <span className="fact-v">
                  <a href={profile.github} target="_blank" rel="noreferrer">
                    @{profile.githubUser}
                  </a>
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
