import Head from 'next/head'
import Nav from '../components/Nav'
import Cursor from '../components/Cursor'
import Hero from '../components/Hero'
import Marquee from '../components/Marquee'
import About from '../components/About'
import Stack from '../components/Stack'
import Projects from '../components/Projects'
import Experience from '../components/Experience'
import Certifications from '../components/Certifications'
import Contact from '../components/Contact'
import Footer from '../components/Footer'
import { marqueeWords, profile } from '../lib/data'

const description =
  'Utkarsh Vats — software engineer working in computer vision, machine learning and full-stack systems. CSE at PES University, currently interning at SellerApp.'

export default function Home() {
  return (
    <>
      <Head>
        <title>Utkarsh Vats — Software Engineer</title>
        <meta name="description" content={description} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#08080a" />

        <meta property="og:title" content="Utkarsh Vats — Software Engineer" />
        <meta property="og:description" content={description} />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />

        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      </Head>

      <Cursor />
      <div className="grain" aria-hidden="true" />
      <Nav />

      <main>
        <Hero />
        <Marquee words={marqueeWords} />
        <About />
        <Marquee words={['Open to work', 'Internships', 'AI / ML', 'Backend', 'Bengaluru']} alt />
        <Stack />
        <Projects />
        <Experience />
        <Certifications />
        <Contact />
      </main>

      <Footer />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Person',
            name: profile.name,
            jobTitle: profile.role,
            email: `mailto:${profile.email}`,
            url: profile.github,
            sameAs: [profile.github, profile.linkedin],
            address: { '@type': 'PostalAddress', addressLocality: 'Bengaluru', addressCountry: 'IN' },
            alumniOf: { '@type': 'CollegeOrUniversity', name: 'PES University' },
          }),
        }}
      />
    </>
  )
}
